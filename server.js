import express from 'express';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDatabase, isUniqueConstraintError } from './lib/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const asyncRoute = handler => (req, res, next) => Promise.resolve().then(() => handler(req, res, next)).catch(next);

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
  app.use('/api', asyncRoute(async (_req, _res, next) => { await app.locals.databaseReady(); next(); }));
  const sessionDuration = 7 * 24 * 60 * 60 * 1000;
  const sessionToken = req => (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('nw_session='))?.slice(11);
  const cookieOptions = req => ({ httpOnly: true, sameSite: 'strict', secure: req.externalOrigin.startsWith('https://'), path: '/' });
  const issueSession = async (req, res, user) => {
    const token = randomBytes(32).toString('hex');
    await db.batch([
      { sql: 'DELETE FROM sessions WHERE token = ? OR expires_at < ?', args: [sessionToken(req) || '', Date.now()] },
      { sql: 'INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)', args: [token, user.id, Date.now() + sessionDuration] }
    ]);
    res.cookie('nw_session', token, { ...cookieOptions(req), maxAge: sessionDuration });
  };
  const requireUser = asyncRoute(async (req, res, next) => {
    req.user = await db.get('SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires_at > ?', [sessionToken(req) || '', Date.now()]);
    if (!req.user) return res.status(401).json({ error: 'Silakan masuk untuk mengakses pesanan.' });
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

  const normalizeEmail = email => String(email || '').trim().toLowerCase();
  const publicUser = user => ({ name: user.name, email: user.email, phone: user.phone });
  const safeJson = value => { try { return JSON.parse(value); } catch { return null; } };
  const hashPassword = password => {
    const salt = randomBytes(16);
    const hash = scryptSync(String(password), salt, 64);
    return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
  };
  const verifyPassword = (password, storedPassword) => {
    const plainPassword = String(password || '');
    if (!storedPassword.startsWith('scrypt$')) return storedPassword === plainPassword;
    const [, saltHex, hashHex] = storedPassword.split('$');
    if (!saltHex || !hashHex) return false;
    const expectedHash = Buffer.from(hashHex, 'hex');
    const actualHash = scryptSync(plainPassword, Buffer.from(saltHex, 'hex'), expectedHash.length);
    return expectedHash.length === actualHash.length && timingSafeEqual(expectedHash, actualHash);
  };

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'nusawing', database: 'sqlite' }));

  app.post('/api/auth/register', authThrottle, asyncRoute(async (req, res) => {
    const { name, email, phone, password } = req.body || {};
    const normalizedEmail = normalizeEmail(email);
    if (typeof name !== 'string' || !name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || typeof password !== 'string' || password.length < 6 || password.length > 256) {
      return res.status(400).json({ error: 'Nama, email, dan kata sandi minimal 6 karakter wajib diisi.' });
    }
    try {
      const result = await db.run('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
        [String(name).trim(), normalizedEmail, String(phone || '').trim(), hashPassword(password)]);
      const user = await db.get('SELECT id, name, email, phone FROM users WHERE id = ?', [result.lastInsertRowid]);
      await issueSession(req, res, user);
      return res.status(201).json({ user: publicUser(user) });
    } catch (error) {
      if (isUniqueConstraintError(error)) return res.status(409).json({ error: 'Email sudah terdaftar.' });
      return res.status(500).json({ error: 'Registrasi gagal.' });
    }
  }));

  app.post('/api/auth/login', authThrottle, asyncRoute(async (req, res) => {
    if (typeof req.body?.password !== 'string' || req.body.password.length > 256) return res.status(400).json({ error: 'Data login tidak valid.' });
    const normalizedEmail = normalizeEmail(req.body?.email);
    const user = await db.get('SELECT * FROM users WHERE email = ?', [normalizedEmail]);
    if (!user || !verifyPassword(req.body?.password, user.password)) return res.status(401).json({ error: 'Email atau kata sandi tidak sesuai.' });
    if (!user.password.startsWith('scrypt$')) {
      await db.run('UPDATE users SET password = ? WHERE id = ?', [hashPassword(req.body?.password), user.id]);
    }
    await issueSession(req, res, user);
    res.json({ user: publicUser(user) });
  }));

  app.get('/api/auth/me', requireUser, (req, res) => res.json({ user: publicUser(req.user) }));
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
    const booking = { ...req.body, bookingCode: `NW-${randomBytes(6).toString('hex').toUpperCase()}`, pnr: randomBytes(3).toString('hex').toUpperCase(), status: 'CONFIRMED', createdAt: new Date().toISOString(), simulation: true };
    const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    if (!booking.contact || !['name', 'email', 'phone'].every(key => typeof booking.contact[key] === 'string' && booking.contact[key].trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.contact.email) || !booking.flight || !validDate(booking.departDate) || booking.departDate < today || !['oneway', 'roundtrip'].includes(booking.tripType) || (booking.tripType === 'roundtrip' && (!validDate(booking.returnDate) || booking.returnDate < booking.departDate)) || !Array.isArray(booking.paxList) || !booking.paxList.length || booking.paxList.length > 14 || booking.paxList.some(p => typeof p?.name !== 'string' || !p.name.trim()) || !Array.isArray(booking.seats) || !Number.isFinite(booking.totalPaid) || booking.totalPaid < 0) return res.status(400).json({ error: 'Data booking belum lengkap atau tidak valid.' });
    try {
      await db.run('INSERT INTO bookings (booking_code, email, status, payload) VALUES (?, ?, ?, ?)',
        [booking.bookingCode, req.user.email, booking.status || 'CONFIRMED', JSON.stringify(booking)]);
      res.status(201).json({ booking });
    } catch (error) {
      if (isUniqueConstraintError(error)) return res.status(409).json({ error: 'Kode booking sudah digunakan.' });
      res.status(500).json({ error: 'Booking gagal disimpan.' });
    }
  }));

  app.patch('/api/bookings/:code', requireUser, asyncRoute(async (req, res) => {
    const row = await db.get('SELECT id, payload FROM bookings WHERE booking_code = ? AND email = ?', [req.params.code, req.user.email]);
    if (!row) return res.status(404).json({ error: 'Booking tidak ditemukan.' });
    const booking = safeJson(row.payload);
    if (booking.status === 'CANCELLED') return res.status(409).json({ error: 'Pesanan yang dibatalkan tidak dapat diubah.' });
    const changes = req.body || {};
    if (!Object.keys(changes).length || Object.keys(changes).some(key => !['departDate', 'status'].includes(key)) || (changes.status !== undefined && changes.status !== 'CANCELLED')) return res.status(400).json({ error: 'Perubahan pesanan tidak valid.' });
    if (changes.departDate !== undefined) {
      const date = changes.departDate;
      const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
      if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date || date < today || (booking.tripType === 'roundtrip' && date > booking.returnDate)) return res.status(400).json({ error: 'Tanggal keberangkatan tidak valid.' });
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
