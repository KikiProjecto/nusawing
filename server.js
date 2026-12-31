import { validBooking, validDeparture } from './lib/booking.js';
import express from 'express';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDatabase, isUniqueConstraintError } from './lib/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const derivePassword = promisify(scrypt);
const asyncRoute = handler => (req, res, next) => Promise.resolve().then(() => handler(req, res, next)).catch(next);
const storageUnavailable = res => res.status(503).json({ error: 'Layanan NusaWing sementara tidak tersedia. Coba lagi nanti.' });
const remoteUnavailable = error => ['SERVER_ERROR', 'HRANA_CLOSED_ERROR', 'HRANA_WEBSOCKET_ERROR'].includes(error.code);

function externalOrigin(req, env) {
  const host = req.get('host');
  if (typeof host !== 'string' || !host || /[\s,\\/?#@]/.test(host)) return null;
  let protocol = req.socket.encrypted ? 'https' : 'http';
  // Vercel owns and rewrites these headers. Arbitrary local proxies are not trusted.
  if (env.VERCEL === '1') {
    const forwardedHost = req.get('x-forwarded-host');
    if (forwardedHost && forwardedHost.toLowerCase() !== host.toLowerCase()) return null;
    protocol = req.get('x-forwarded-proto') || protocol;
    if (!['http', 'https'].includes(protocol)) return null;
  }
  try { return new URL(`${protocol}://${host}`).origin; } catch { return null; }
}

export function createApp({ database, databaseFactory = createDatabase, env = process.env, publicDirectory = path.join(__dirname, 'public') } = {}) {
  const app = express();
  let db = database;
  let initialization;
  app.locals.databaseReady = async () => {
    if (!db) db = await (initialization ||= databaseFactory({ env }).catch(error => {
      initialization = undefined;
      throw error;
    }));
    return db;
  };

  app.use(express.json({ limit: '1mb' }));
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    // The UI is a static page whose controls use inline onclick handlers, so
    // script-src must allow inline. Everything else stays locked to self.
    res.setHeader('Content-Security-Policy', "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'");
    if (/^\/api(?:\/|$)/i.test(req.path)) {
      res.setHeader('Cache-Control', 'no-store');
      req.externalOrigin = externalOrigin(req, env);
      if (!req.externalOrigin || (!['GET', 'HEAD'].includes(req.method) && req.headers.origin && req.headers.origin !== req.externalOrigin)) {
        return res.status(403).json({ error: 'Asal permintaan tidak diizinkan.' });
      }
    }
    next();
  });
  app.use('/api', asyncRoute(async (_req, res, next) => {
    try {
      await app.locals.databaseReady();
    } catch {
      return storageUnavailable(res);
    }
    next();
  }));
  const sessionDuration = 7 * 24 * 60 * 60 * 1000;
  const sessionToken = req => (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('nw_session='))?.slice(11);
  const cookieOptions = req => ({ httpOnly: true, sameSite: 'strict', secure: req.externalOrigin.startsWith('https://'), path: '/' });
  const issueSession = async (req, res, user, registration = []) => {
    const token = randomBytes(32).toString('hex');
    // A failed first session must not leave a registered but unusable account.
    await db.batch([
      ...registration,
      { sql: 'DELETE FROM sessions WHERE token = ? OR expires_at < ?', args: [sessionToken(req) || '', Date.now()] },
      { sql: 'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, (SELECT id FROM users WHERE email = ?), ?)', args: [token, user.email, Date.now() + sessionDuration] }
    ]);
    res.cookie('nw_session', token, { ...cookieOptions(req), maxAge: sessionDuration });
  };
  const requireUser = asyncRoute(async (req, res, next) => {
    req.user = await db.get('SELECT users.name, users.email, users.phone FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires_at > ?', [sessionToken(req) || '', Date.now()]);
    // Another tab may have switched the browser's session since checkout opened.
    // This optional precondition can only reject a request, never select its owner.
    const expected = req.get('X-NusaWing-Account');
    if (!req.user || (expected !== undefined && expected !== encodeURIComponent(req.user.email))) {
      return res.status(401).json({ error: 'Silakan masuk untuk mengakses pesanan.' });
    }
    next();
  });

  // Bounded in-memory throttle for credential endpoints. Keyed by client IP;
  // resets on restart, which is acceptable for a single-process deployment.
  const authAttempts = new Map();
  const AUTH_WINDOW_MS = 15 * 60 * 1000;
  const AUTH_MAX_ATTEMPTS = 20;
  const authThrottle = (req, res, next) => {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const entry = authAttempts.get(key);
    if (!entry || now - entry.start > AUTH_WINDOW_MS) {
      authAttempts.set(key, { start: now, count: 1 });
      if (authAttempts.size > 5000) authAttempts.clear();
      return next();
    }
    entry.count += 1;
    if (entry.count > AUTH_MAX_ATTEMPTS) {
      res.setHeader('Retry-After', String(Math.ceil((AUTH_WINDOW_MS - (now - entry.start)) / 1000)));
      return res.status(429).json({ error: 'Terlalu banyak percobaan. Coba lagi nanti.' });
    }
    next();
  };

  const normalizeEmail = email => typeof email === 'string' ? email.trim().toLowerCase() : '';
  const validProfile = (name, phone) => typeof name === 'string' && name.trim().length > 0 && name.length <= 120 &&
    typeof phone === 'string' && phone.length <= 32;
  const publicUser = user => ({ name: user.name, email: user.email, phone: user.phone });
  const safeJson = value => { try { return JSON.parse(value); } catch { return null; } };
  const hashPassword = async password => {
    const salt = randomBytes(16);
    const hash = await derivePassword(password, salt, 64);
    return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
  };
  const verifyPassword = async (password, storedPassword) => {
    const plainPassword = String(password || '');
    if (typeof storedPassword !== 'string') return false;
    if (!storedPassword.startsWith('scrypt$')) return storedPassword === plainPassword;
    if (!/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/i.test(storedPassword)) return false;
    const [, saltHex, hashHex] = storedPassword.split('$');
    const expectedHash = Buffer.from(hashHex, 'hex');
    const actualHash = await derivePassword(plainPassword, Buffer.from(saltHex, 'hex'), expectedHash.length);
    return expectedHash.length === actualHash.length && timingSafeEqual(expectedHash, actualHash);
  };

  app.get('/api/health', asyncRoute(async (_req, res) => {
    // Initialization is cached, but storage can become unavailable on a warm instance.
    try {
      await db.get('SELECT 1 AS ok');
    } catch {
      return storageUnavailable(res);
    }
    res.json({ ok: true, service: 'nusawing', database: db.kind });
  }));

  app.post('/api/auth/register', authThrottle, asyncRoute(async (req, res) => {
    const { name, email, phone = '', password } = req.body || {};
    const normalizedEmail = normalizeEmail(email);
    if (!validProfile(name, phone) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
      !normalizedEmail.isWellFormed() || normalizedEmail.length > 254 ||
      typeof password !== 'string' || password.length < 6 || password.length > 256) {
      return res.status(400).json({ error: 'Nama, email, dan kata sandi minimal 6 karakter wajib diisi.' });
    }
    try {
      const user = { name: name.trim(), email: normalizedEmail, phone: phone.trim() };
      await issueSession(req, res, user, [{
        sql: 'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
        args: [user.name, user.email, user.phone, await hashPassword(password)]
      }]);
      return res.status(201).json({ user });
    } catch (error) {
      if (isUniqueConstraintError(error)) return res.status(409).json({ error: 'Email sudah terdaftar.' });
      if (remoteUnavailable(error)) throw error;
      return res.status(500).json({ error: 'Registrasi gagal.' });
    }
  }));

  app.post('/api/auth/login', authThrottle, asyncRoute(async (req, res) => {
    if (typeof req.body?.password !== 'string' || req.body.password.length > 256) return res.status(400).json({ error: 'Data login tidak valid.' });
    const normalizedEmail = normalizeEmail(req.body?.email);
    const user = await db.get('SELECT * FROM users WHERE email = ?', [normalizedEmail]);
    if (!user || !await verifyPassword(req.body.password, user.password)) return res.status(401).json({ error: 'Email atau kata sandi tidak sesuai.' });
    if (!user.password.startsWith('scrypt$')) {
      await db.run('UPDATE users SET password = ? WHERE id = ?', [await hashPassword(req.body.password), user.id]);
    }
    await issueSession(req, res, user);
    res.json({ user: publicUser(user) });
  }));

  app.get('/api/auth/me', requireUser, (req, res) => res.json({ user: publicUser(req.user) }));
  app.patch('/api/auth/me', requireUser, asyncRoute(async (req, res) => {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    const { name, phone } = body;
    if (!validProfile(name, phone) || Object.keys(body).some(key => !['name', 'phone'].includes(key))) {
      return res.status(400).json({ error: 'Periksa nama dan nomor telepon.' });
    }
    const user = { name: name.trim(), phone: phone.trim(), email: req.user.email };
    const result = await db.run('UPDATE users SET name = ?, phone = ? WHERE email = ?', [user.name, user.phone, user.email]);
    if (!result.changes) return res.status(401).json({ error: 'Silakan masuk untuk mengakses pesanan.' });
    res.json({ user });
  }));
  app.post('/api/auth/logout', asyncRoute(async (req, res) => {
    await db.run('DELETE FROM sessions WHERE token = ?', [sessionToken(req) || '']);
    res.clearCookie('nw_session', cookieOptions(req));
    res.json({ ok: true });
  }));

  app.get('/api/bookings', requireUser, asyncRoute(async (req, res) => {
    const email = req.user.email;
    const rows = await db.all('SELECT payload FROM bookings WHERE email = ? ORDER BY id DESC', [email]);
    res.json({ bookings: rows.map(row => safeJson(row.payload)).filter(Boolean) });
  }));

  app.post('/api/bookings', requireUser, asyncRoute(async (req, res) => {
    const { checkoutId, ...input } = req.body || {};
    const booking = { ...input, bookingCode: `NW-${randomBytes(6).toString('hex').toUpperCase()}`, pnr: randomBytes(3).toString('hex').toUpperCase(), status: 'CONFIRMED', createdAt: new Date().toISOString(), simulation: true };
    const validCheckoutId = typeof checkoutId === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(checkoutId);
    if (!validCheckoutId || !validBooking(booking)) {
      return res.status(400).json({ error: 'Data booking belum lengkap atau tidak valid.' });
    }
    booking.checkoutId = checkoutId;
    const requestHash = createHash('sha256').update(JSON.stringify(input)).digest('hex');
    try {
      const insert = {
        sql: 'INSERT INTO bookings (booking_code, email, status, payload) VALUES (?, ?, ?, ?)',
        args: [booking.bookingCode, req.user.email, booking.status, JSON.stringify(booking)]
      };
      // A concurrent retry loses the unique claim and rolls back its booking.
      await db.batch([insert, {
        sql: 'INSERT INTO booking_requests (email, checkout_id, request_hash, booking_code) VALUES (?, ?, ?, ?)',
        args: [req.user.email, checkoutId, requestHash, booking.bookingCode]
      }]);
      res.status(201).json({ booking });
    } catch (error) {
      if (remoteUnavailable(error)) throw error;
      if (!isUniqueConstraintError(error)) return res.status(500).json({ error: 'Booking gagal disimpan.' });
      const row = await db.get(`SELECT request_hash, payload FROM booking_requests JOIN bookings USING (email, booking_code)
        WHERE email = ? AND checkout_id = ?`, [req.user.email, checkoutId]);
      if (row?.request_hash === requestHash) {
        const saved = safeJson(row.payload);
        if (saved) return res.json({ booking: saved });
      }
      return res.status(409).json({ error: 'Kode booking sudah digunakan.' });
    }
  }));

  app.patch('/api/bookings/:code', requireUser, asyncRoute(async (req, res) => {
    const row = await db.get('SELECT id, payload FROM bookings WHERE booking_code = ? AND email = ?', [req.params.code, req.user.email]);
    if (!row) return res.status(404).json({ error: 'Booking tidak ditemukan.' });
    const booking = safeJson(row.payload);
    if (!['CONFIRMED', 'CANCELLED'].includes(booking?.status)) return res.status(400).json({ error: 'Perubahan pesanan tidak valid.' });
    if (booking.status === 'CANCELLED') return res.status(409).json({ error: 'Pesanan yang dibatalkan tidak dapat diubah.' });
    const changes = req.body || {};
    if (!Object.keys(changes).length || Object.keys(changes).some(key => !['departDate', 'status'].includes(key)) || (changes.status !== undefined && changes.status !== 'CANCELLED')) return res.status(400).json({ error: 'Perubahan pesanan tidak valid.' });
    if (changes.departDate !== undefined) {
      const date = changes.departDate;
      if (!validDeparture(booking, date)) return res.status(400).json({ error: 'Tanggal keberangkatan tidak valid.' });
      booking.departDate = date;
    }
    if (changes.status) booking.status = changes.status;
    const result = await db.run('UPDATE bookings SET status = ?, payload = ? WHERE id = ? AND payload = ?', [booking.status, JSON.stringify(booking), row.id, row.payload]);
    if (!Number(result.changes)) {
      const current = await db.get('SELECT id, payload FROM bookings WHERE booking_code = ? AND email = ?', [req.params.code, req.user.email]);
      if (safeJson(current?.payload)?.status === 'CANCELLED') return res.status(409).json({ error: 'Pesanan yang dibatalkan tidak dapat diubah.' });
      return res.status(400).json({ error: 'Perubahan pesanan tidak valid.' });
    }
    res.json({ booking });
  }));

  app.post('/api/support', asyncRoute(async (req, res) => {
    const { email, bookingCode, message } = req.body || {};
    if (typeof message !== 'string' || !message.trim() || message.length > 5000) return res.status(400).json({ error: 'Pesan bantuan wajib diisi.' });
    const supportEmail = normalizeEmail(email);
    if (supportEmail && (supportEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail))) return res.status(400).json({ error: 'Alamat email tidak valid.' });
    if (typeof bookingCode === 'string' && bookingCode.length > 64) return res.status(400).json({ error: 'Kode booking tidak valid.' });
    await db.run('INSERT INTO support_tickets (email, booking_code, message) VALUES (?, ?, ?)',
      [normalizeEmail(email), String(bookingCode || ''), String(message).trim()]);
    res.status(201).json({ ok: true });
  }));

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan.' }));
  app.use(express.static(publicDirectory, { dotfiles: 'deny', index: 'index.html', redirect: false }));
  app.use((_req, res) => res.status(404).send('Tidak ditemukan.'));
  app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (remoteUnavailable(error)) return storageUnavailable(res);
    res.status(error.status || 500).json({ error: error.status === 400 ? 'JSON tidak valid.' : 'Permintaan tidak dapat diproses.' });
  });
  return app;
}

// Importing the Express app for Vercel/tests performs no database I/O. API initialization is shared.
const app = createApp();
export default app;
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await app.locals.databaseReady();
  const server = app.listen(Number(process.env.PORT || 3000), () => console.log(`NusaWing running at http://localhost:${server.address().port}`));
}
