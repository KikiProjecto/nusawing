import express from 'express';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);
const db = new DatabaseSync(process.env.DATABASE_PATH || path.join(__dirname, 'nusawing.db'));

db.exec('PRAGMA journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL DEFAULT '',
    password TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_code TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'CONFIRMED',
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS support_tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL DEFAULT '',
    booking_code TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

app.use(express.json({ limit: '1mb' }));
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.path.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'no-store');
    if (!['GET', 'HEAD'].includes(req.method) && req.headers.origin && req.headers.origin !== `${req.protocol}://${req.get('host')}`) {
      return res.status(403).json({ error: 'Asal permintaan tidak diizinkan.' });
    }
  }
  next();
});
const sessionDuration = 7 * 24 * 60 * 60 * 1000;
const sessionToken = req => (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('nw_session='))?.slice(11);
const issueSession = (req, res, user) => {
  const token = randomBytes(32).toString('hex');
  db.prepare('DELETE FROM sessions WHERE token = ? OR expires_at < ?').run(sessionToken(req) || '', Date.now());
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, user.id, Date.now() + sessionDuration);
  res.cookie('nw_session', token, { httpOnly: true, sameSite: 'strict', secure: req.secure, maxAge: sessionDuration, path: '/' });
};
const requireUser = (req, res, next) => {
  req.user = db.prepare('SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires_at > ?').get(sessionToken(req) || '', Date.now());
  if (!req.user) return res.status(401).json({ error: 'Silakan masuk untuk mengakses pesanan.' });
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

app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body || {};
  const normalizedEmail = normalizeEmail(email);
  if (typeof name !== 'string' || !name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || typeof password !== 'string' || password.length < 6 || password.length > 256) {
    return res.status(400).json({ error: 'Nama, email, dan kata sandi minimal 6 karakter wajib diisi.' });
  }
  try {
    const result = db.prepare('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)')
      .run(String(name).trim(), normalizedEmail, String(phone || '').trim(), hashPassword(password));
    const user = db.prepare('SELECT id, name, email, phone FROM users WHERE id = ?').get(result.lastInsertRowid);
    issueSession(req, res, user);
    return res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) return res.status(409).json({ error: 'Email sudah terdaftar.' });
    return res.status(500).json({ error: 'Registrasi gagal.' });
  }
});

app.post('/api/auth/login', (req, res) => {
  if (typeof req.body?.password !== 'string' || req.body.password.length > 256) return res.status(400).json({ error: 'Data login tidak valid.' });
  const normalizedEmail = normalizeEmail(req.body?.email);
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(normalizedEmail);
  if (!user || !verifyPassword(req.body?.password, user.password)) return res.status(401).json({ error: 'Email atau kata sandi tidak sesuai.' });
  if (!user.password.startsWith('scrypt$')) {
    db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hashPassword(req.body?.password), user.id);
  }
  issueSession(req, res, user);
  res.json({ user: publicUser(user) });
});

app.get('/api/auth/me', requireUser, (req, res) => res.json({ user: publicUser(req.user) }));
app.post('/api/auth/logout', (req, res) => {
  db.prepare('DELETE FROM sessions WHERE token = ?').run(sessionToken(req) || '');
  res.clearCookie('nw_session', { path: '/' });
  res.json({ ok: true });
});

app.get('/api/bookings', requireUser, (req, res) => {
  const email = req.user.email;
  const rows = db.prepare('SELECT payload FROM bookings WHERE email = ? ORDER BY id DESC').all(email);
  res.json({ bookings: rows.map(row => safeJson(row.payload)).filter(Boolean) });
});

app.post('/api/bookings', requireUser, (req, res) => {
  const booking = { ...req.body, bookingCode: `NW-${randomBytes(6).toString('hex').toUpperCase()}`, pnr: randomBytes(3).toString('hex').toUpperCase(), status: 'CONFIRMED', createdAt: new Date().toISOString(), simulation: true };
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  if (!booking.contact || !['name', 'email', 'phone'].every(key => typeof booking.contact[key] === 'string' && booking.contact[key].trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.contact.email) || !booking.flight || !validDate(booking.departDate) || booking.departDate < today || !['oneway', 'roundtrip'].includes(booking.tripType) || (booking.tripType === 'roundtrip' && (!validDate(booking.returnDate) || booking.returnDate < booking.departDate)) || !Array.isArray(booking.paxList) || !booking.paxList.length || booking.paxList.length > 14 || booking.paxList.some(p => typeof p?.name !== 'string' || !p.name.trim()) || !Array.isArray(booking.seats) || !Number.isFinite(booking.totalPaid) || booking.totalPaid < 0) return res.status(400).json({ error: 'Data booking belum lengkap atau tidak valid.' });
  try {
    db.prepare('INSERT INTO bookings (booking_code, email, status, payload) VALUES (?, ?, ?, ?)')
      .run(booking.bookingCode, req.user.email, booking.status || 'CONFIRMED', JSON.stringify(booking));
    res.status(201).json({ booking });
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) return res.status(409).json({ error: 'Kode booking sudah digunakan.' });
    res.status(500).json({ error: 'Booking gagal disimpan.' });
  }
});

app.patch('/api/bookings/:code', requireUser, (req, res) => {
  const row = db.prepare('SELECT id, payload FROM bookings WHERE booking_code = ? AND email = ?').get(req.params.code, req.user.email);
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
  db.prepare('UPDATE bookings SET status = ?, payload = ? WHERE id = ?').run(booking.status, JSON.stringify(booking), row.id);
  res.json({ booking });
});

app.post('/api/support', (req, res) => {
  const { email, bookingCode, message } = req.body || {};
  if (typeof message !== 'string' || !message.trim() || message.length > 5000) return res.status(400).json({ error: 'Pesan bantuan wajib diisi.' });
  db.prepare('INSERT INTO support_tickets (email, booking_code, message) VALUES (?, ?, ?)')
    .run(normalizeEmail(email), String(bookingCode || ''), String(message).trim());
  res.status(201).json({ ok: true });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan.' }));
app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'deny', index: false, redirect: false }));
for (const file of ['index.html', 'project.js', 'redesign.css']) {
  app.get(file === 'index.html' ? ['/', '/index.html'] : `/${file}`, (_req, res) => res.sendFile(path.join(__dirname, file)));
}
app.use((_req, res) => res.status(404).send('Tidak ditemukan.'));
app.use((error, _req, res, _next) => res.status(error.status || 500).json({ error: error.status === 400 ? 'JSON tidak valid.' : 'Permintaan tidak dapat diproses.' }));
app.listen(port, () => console.log(`NusaWing running at http://localhost:${port}`));
