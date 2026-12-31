import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, mkdir, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { createApp } from '../server.js';
import { createDatabase } from '../lib/database.js';

// An isolated database keeps verification out of the user's bookings.
test('persistent sessions, booking ownership, mutations, and private files', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-test-'));
  const port = 20000 + Math.floor(Math.random() * 30000);
  let server;
  const stop = async () => { if (server && server.exitCode === null) { server.kill(); await once(server, 'exit'); } };
  const start = async () => {
    server = spawn(process.execPath, ['server.js'], {
      // Never inherit remote/Vercel selection into an isolated test database.
      env: { ...process.env, TURSO_DATABASE_URL: '', TURSO_AUTH_TOKEN: '', VERCEL: '', VERCEL_ENV: '', PORT: String(port), DATABASE_PATH: path.join(directory, 'test.db') },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    await Promise.race([
      new Promise(resolve => server.stdout.on('data', data => { if (String(data).includes('NusaWing running')) resolve(); })),
      once(server, 'exit').then(() => { throw new Error('Server exited before startup'); }),
      new Promise((_, reject) => { const timer = setTimeout(() => reject(new Error('Server startup timeout')), 5000); timer.unref(); })
    ]);
  };
  t.after(async () => { await stop(); await rm(directory, { recursive: true, force: true }); });
  await start();
  const request = (route, { cookie, body, method = 'GET', headers = {} } = {}) => fetch(`http://localhost:${port}${route}`, {
    method, headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}), ...headers }, ...(body ? { body: JSON.stringify(body) } : {})
  });
  assert.equal((await request('/api/health')).status, 200);
  for (const file of ['/server.js', '/nusawing.db', '/package.json', '/lib/database.js', '/node_modules/express/package.json']) assert.equal((await request(file)).status, 404);
  assert.equal((await request('/api/bookings')).status, 401);
  const register = async email => {
    const response = await request('/api/auth/register', { method: 'POST', body: { name: 'Test User', email, password: 'test-only-password' } });
    assert.equal(response.status, 201);
    assert.match(response.headers.get('set-cookie'), /HttpOnly/i);
    return response.headers.get('set-cookie').split(';')[0];
  };
  const owner = await register('owner@example.test');
  const other = await register('other@example.test');
  assert.equal((await request('/api/auth/me', { cookie: owner })).status, 200);
  const date = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const created = await request('/api/bookings', { cookie: owner, method: 'POST', body: {
    checkoutId: randomUUID(),
    contact: { name: 'Traveler', email: 'contact@example.test', phone: '081234567890' }, flight: { airline: { id: 'GA' }, origin: { code: 'CGK' }, dest: { code: 'DPS' } },
    departDate: date, tripType: 'oneway', paxList: [{ name: 'Traveler' }], seats: ['2A'], totalPaid: 1000000
  } });
  assert.equal(created.status, 201);
  const { booking } = await created.json();
  assert.equal(booking.simulation, true);
  assert.equal((await (await request('/api/bookings?email=contact@example.test', { cookie: owner })).json()).bookings.length, 1);
  assert.equal((await (await request('/api/bookings?email=owner@example.test', { cookie: other })).json()).bookings.length, 0);
  const patch = (cookie, body) => request(`/api/bookings/${booking.bookingCode}`, { method: 'PATCH', cookie, body });
  assert.equal((await patch(other, { status: 'CANCELLED' })).status, 404);
  assert.equal((await patch(owner, { totalPaid: 0 })).status, 400);
  assert.equal((await patch(owner, { departDate: '2026-02-30' })).status, 400);
  assert.equal((await patch(owner, { departDate: date })).status, 200);
  assert.equal((await patch(owner, { status: 'CANCELLED' })).status, 200);
  assert.equal((await patch(owner, { departDate: date })).status, 409);
  assert.equal((await request('/api/support', { method: 'POST', body: { message: '   ' } })).status, 400);
  assert.equal((await request('/api/support', { method: 'POST', body: { message: 'Test assistance request' } })).status, 201);
  assert.equal((await request('/api/auth/logout', { method: 'POST', cookie: owner, headers: { Origin: 'https://untrusted.example' } })).status, 403);
  assert.equal((await request('/api/auth/logout', { method: 'POST', cookie: owner })).status, 200);
  assert.equal((await request('/api/auth/me', { cookie: owner })).status, 401);
  assert.equal((await request('/api/auth/login', { method: 'POST', body: { email: 'owner@example.test', password: 'wrong' } })).status, 401);
  const login = await request('/api/auth/login', { method: 'POST', body: { email: 'owner@example.test', password: 'test-only-password' } });
  assert.equal(login.status, 200);
  const restoredCookie = login.headers.get('set-cookie').split(';')[0];
  assert.equal((await (await request('/api/bookings', { cookie: restoredCookie })).json()).bookings[0].status, 'CANCELLED');
  await stop();
  await start();
  assert.equal((await request('/api/auth/me', { cookie: restoredCookie })).status, 200);
  assert.equal((await (await request('/api/bookings', { cookie: restoredCookie })).json()).bookings[0].status, 'CANCELLED');
});

async function isolatedApp(t, { database, env = {}, publicDirectory } = {}) {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-api-fixture-'));
  const db = database || await createDatabase({ env: { DATABASE_PATH: path.join(directory, 'test.db') } });
  const app = createApp({ database: db, env, publicDirectory: publicDirectory || path.join(directory, 'public') });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    await db.close?.();
    await rm(directory, { recursive: true, force: true });
  });
  const request = (route, { method = 'GET', body, headers = {}, cookie } = {}) => new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port: server.address().port, path: route, method,
      headers: { 'Content-Type': 'application/json', ...headers, ...(cookie ? { Cookie: cookie } : {}) } }, res => {
      let text = '';
      res.setEncoding('utf8'); res.on('data', chunk => { text += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, text, json: () => JSON.parse(text) }));
    });
    req.on('error', reject);
    req.end(body === undefined ? undefined : JSON.stringify(body));
  });
  return { request, db, directory };
}

test('authenticated profile updates validate fields and remain scoped to the current session', async t => {
  const { request, db } = await isolatedApp(t);
  const register = async (email, name) => {
    const response = await request('/api/auth/register', {
      method: 'POST',
      body: { name, email, phone: '081200000001', password: 'test-only-password' }
    });
    assert.equal(response.status, 201);
    return response.headers['set-cookie'][0].split(';')[0];
  };
  const owner = await register('profile-owner@example.test', 'Profile owner');
  const other = await register('profile-other@example.test', 'Other profile');
  const update = (cookie, body, headers = {}) => request('/api/auth/me', { method: 'PATCH', cookie, body, headers });

  const saved = await update(owner, { name: 'Updated traveler', phone: '081233344455' }, {
    'X-NusaWing-Account': encodeURIComponent('profile-owner@example.test')
  });
  assert.equal(saved.status, 200);
  assert.deepEqual(saved.json(), { user: { name: 'Updated traveler', email: 'profile-owner@example.test', phone: '081233344455' } });
  assert.deepEqual((await request('/api/auth/me', { cookie: owner })).json(), saved.json());

  assert.equal((await update(owner, { name: 'Changed by another identity', phone: '' }, {
    'X-NusaWing-Account': encodeURIComponent('profile-other@example.test')
  })).status, 401);
  assert.equal((await request('/api/auth/me', { cookie: other })).json().user.name, 'Other profile');

  for (const body of [
    {}, { name: '   ', phone: '' }, { name: 'x'.repeat(121), phone: '' },
    { name: 'Valid name', phone: 'x'.repeat(33) }, { name: 'Valid name', phone: '', email: 'other@example.test' }
  ]) assert.equal((await update(owner, body)).status, 400, JSON.stringify(body));
  assert.equal((await update(owner, { name: 'x'.repeat(120), phone: 'x'.repeat(32) })).status, 200);
  assert.equal((await db.get('SELECT name, phone FROM users WHERE email = ?', ['profile-owner@example.test'])).name, 'x'.repeat(120));
  assert.equal((await db.get('SELECT name FROM users WHERE email = ?', ['profile-other@example.test'])).name, 'Other profile');
});

test('repeating one checkout ID returns its original booking without duplicate storage', async t => {
  const { db, booking, create, createRaw, list } = await bookingClient(t);
  const checkoutId = 'a821d454-e420-4d4d-ae90-b4b5938054a3';
  assert.equal((await createRaw(booking)).status, 400, 'checkout ID is required');
  assert.equal((await create({ checkoutId: 'not-a-uuid' })).status, 400, 'checkout ID must be a UUID');
  assert.deepEqual(await list(), []);
  const first = await create({ checkoutId });
  assert.equal(first.status, 201);
  assert.equal(first.json().booking.checkoutId, checkoutId);

  const retry = await create({ checkoutId });
  assert.equal(retry.status, 200);
  assert.deepEqual(retry.json(), first.json());
  assert.equal((await create({ checkoutId, totalPaid: booking.totalPaid + 1 })).status, 409);
  assert.deepEqual(await list(), [first.json().booking]);
  assert.equal((await db.get('SELECT COUNT(*) AS count FROM booking_requests')).count, 1);
});

test('Vercel HTTPS proxy uses Secure cookies and validates the routed origin', async t => {
  const { request } = await isolatedApp(t, { env: { VERCEL: '1' } });
  const headers = { Host: 'preview.example.test', 'X-Forwarded-Host': 'preview.example.test', 'X-Forwarded-Proto': 'https', Origin: 'https://preview.example.test' };
  const response = await request('/api/auth/register', { method: 'POST', headers, body: { name: 'Proxy fixture', email: 'proxy@example.test', password: 'test-password' } });
  assert.equal(response.status, 201);
  const cookie = response.headers['set-cookie'][0];
  for (const attribute of ['HttpOnly', 'Secure', 'SameSite=Strict', 'Path=/']) assert.ok(cookie.includes(attribute), attribute);
  assert.match(cookie, /Max-Age=604800/);
  for (const override of [
    { Origin: 'https://hostile.example.test' }, { 'X-Forwarded-Host': 'hostile.example.test', Origin: 'https://hostile.example.test' },
    { 'X-Forwarded-Proto': 'https, http' }, { Origin: 'null' }
  ]) assert.equal((await request('/api/auth/logout', { method: 'POST', headers: { ...headers, ...override } })).status, 403);
  const logout = await request('/api/auth/logout', { method: 'POST', headers, cookie: cookie.split(';')[0] });
  assert.equal(logout.status, 200);
  assert.match(logout.headers['set-cookie'][0], /Secure/);
});

test('local HTTP ignores spoofed proxy headers and retains usable non-Secure cookies', async t => {
  const { request } = await isolatedApp(t);
  const headers = { Host: 'local.example.test', 'X-Forwarded-Host': 'hostile.example.test', 'X-Forwarded-Proto': 'https', Origin: 'http://local.example.test' };
  const response = await request('/api/auth/register', { method: 'POST', headers, body: { name: 'Local fixture', email: 'plain@example.test', password: 'test-password' } });
  assert.equal(response.status, 201);
  assert.doesNotMatch(response.headers['set-cookie'][0], /; Secure/);
  assert.equal((await request('/api/auth/logout', { method: 'POST', headers: { ...headers, Origin: 'https://local.example.test' } })).status, 403);
});

test('origin checks cover case-insensitive API paths before any database mutation', async t => {
  let writes = 0;
  const { request } = await isolatedApp(t, { database: { async run() { writes++; } } });
  for (const route of ['/api/auth/logout', '/API/auth/logout', '/Api/auth/logout/']) {
    const response = await request(route, { method: 'POST', headers: { Host: 'same.example.test', Origin: 'https://hostile.example.test' } });
    assert.equal(response.status, 403, route);
    assert.equal(writes, 0, route);
  }
  assert.equal((await request('/API/auth/logout', { method: 'POST', headers: { Host: 'same.example.test', Origin: 'http://same.example.test' } })).status, 200);
  assert.equal(writes, 1);
});

test('legacy passwords upgrade, sessions rotate/expire, and support is stored in the isolated database', async t => {
  const { request, db } = await isolatedApp(t);
  await db.run('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)', ['Legacy fixture', 'legacy@example.test', '', 'fixture-password']);
  const login = cookie => request('/api/auth/login', { method: 'POST', cookie, body: { email: 'LEGACY@example.test', password: 'fixture-password' } });
  const first = await login();
  assert.equal(first.status, 200);
  assert.deepEqual(first.json(), { user: { name: 'Legacy fixture', email: 'legacy@example.test', phone: '' } });
  assert.match((await db.get('SELECT password FROM users WHERE email = ?', ['legacy@example.test'])).password, /^scrypt\$/);
  const oldCookie = first.headers['set-cookie'][0].split(';')[0];
  const second = await login(oldCookie);
  const newCookie = second.headers['set-cookie'][0].split(';')[0];
  assert.notEqual(oldCookie, newCookie);
  assert.equal((await request('/api/auth/me', { cookie: oldCookie })).status, 401);
  assert.equal((await request('/api/auth/me', { cookie: newCookie })).status, 200);
  await db.run('UPDATE sessions SET expires_at = 0 WHERE token = ?', [newCookie.slice('nw_session='.length)]);
  assert.equal((await request('/api/auth/me', { cookie: newCookie })).status, 401);
  assert.equal((await request('/api/support', { method: 'POST', body: { email: ' SUPPORT@example.test ', bookingCode: 'NW-FIXTURE', message: '  Isolated support fixture  ' } })).status, 201);
  const ticket = await db.get('SELECT email, booking_code, message FROM support_tickets');
  assert.deepEqual({ ...ticket }, { email: 'support@example.test', booking_code: 'NW-FIXTURE', message: 'Isolated support fixture' });
});

test('asynchronous database rejections reach the Express 4 JSON error handler', async t => {
  const error = new Error('Fixture upstream failure: do not expose internal details');
  const database = { async get() { throw error; }, async run() { throw error; }, async all() { throw error; }, async batch() { throw error; } };
  const { request } = await isolatedApp(t, { database });
  for (const [route, method, body] of [
    ['/api/auth/me', 'GET'], ['/api/auth/login', 'POST', { email: 'fixture@example.test', password: 'test-password' }],
    ['/api/auth/logout', 'POST'], ['/api/support', 'POST', { message: 'A test message' }]
  ]) {
    const response = await request(route, { method, body });
    assert.equal(response.status, 500);
    assert.deepEqual(response.json(), { error: 'Permintaan tidak dapat diproses.' });
    assert.doesNotMatch(response.text, /Fixture upstream/);
  }
});

test('remote service failures after startup are not reported as rejected credentials or duplicate accounts', async t => {
  const offline = async () => { throw Object.assign(new Error('Private upstream details'), { code: 'SERVER_ERROR' }); };
  const { request } = await isolatedApp(t, { database: { kind: 'libsql', get: offline, batch: offline } });
  for (const route of ['login', 'register']) {
    const response = await request(`/api/auth/${route}`, { method: 'POST', body: {
      name: 'Fixture', email: 'outage@example.test', password: 'test-only'
    } });
    assert.equal(response.status, 503);
    assert.equal(response.headers['set-cookie'], undefined);
    assert.doesNotMatch(response.text, /Private upstream/);
  }
});

test('remote uniqueness error metadata keeps registration and booking conflict responses', async t => {
  const error = Object.assign(new Error('Fixture constraint'), { code: 'SQLITE_CONSTRAINT', extendedCode: 'SQLITE_CONSTRAINT_UNIQUE', rawCode: 2067 });
  const { request } = await isolatedApp(t, { database: {
    async get() { return { id: 1, name: 'Remote fixture', email: 'fixture@example.test', phone: '' }; },
    async run() { throw error; },
    async batch() { throw error; }
  } });
  const registered = await request('/api/auth/register', { method: 'POST', body: { name: 'Fixture', email: 'fixture@example.test', password: 'test-password' } });
  assert.equal(registered.status, 409);
  assert.deepEqual(registered.json(), { error: 'Email sudah terdaftar.' });
  const booked = await request('/api/bookings', { method: 'POST', body: {
    checkoutId: randomUUID(),
    contact: { name: 'Fixture', email: 'fixture@example.test', phone: '123' },
    flight: { airline: { id: 'GA' }, origin: { code: 'CGK' }, dest: { code: 'DPS' } },
    departDate: '2099-12-01', tripType: 'oneway', paxList: [{ name: 'Fixture' }], seats: ['2A'], totalPaid: 1
  } });
  assert.equal(booked.status, 409);
  assert.deepEqual(booked.json(), { error: 'Kode booking sudah digunakan.' });
});

test('concurrent rescheduling cannot overwrite an already successful cancellation', async t => {
  let signalBoth, signalCancelled;
  const bothRead = new Promise(resolve => { signalBoth = resolve; });
  const cancelled = new Promise(resolve => { signalCancelled = resolve; });
  const original = { status: 'CONFIRMED', departDate: '2099-12-01', tripType: 'oneway' };
  let payload = JSON.stringify(original), reads = 0;
  const database = {
    async get(sql) {
      if (!sql.includes('FROM bookings')) return { id: 1, email: 'fixture@example.test' };
      const snapshot = payload;
      if (++reads <= 2) { if (reads === 2) signalBoth(); await bothRead; }
      return { id: 1, payload: snapshot };
    },
    async run(sql, args) {
      if (args[0] !== 'CANCELLED') await cancelled;
      const matches = !sql.includes('AND payload = ?') || args[3] === payload;
      if (matches) payload = args[1];
      if (args[0] === 'CANCELLED') signalCancelled();
      return { changes: Number(matches) };
    }
  };
  const { request } = await isolatedApp(t, { database });
  const [cancel, reschedule] = await Promise.all([
    request('/api/bookings/NW-FIXTURE', { method: 'PATCH', body: { status: 'CANCELLED' } }),
    request('/api/bookings/NW-FIXTURE', { method: 'PATCH', body: { departDate: '2099-12-02' } })
  ]);
  assert.equal(cancel.status, 200);
  assert.equal(reschedule.status, 409);
  assert.equal(JSON.parse(payload).status, 'CANCELLED');
});

test('Vercel API fails closed without remote configuration and creates no local database', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-vercel-closed-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const filename = path.join(directory, 'must-not-exist.db');
  const app = createApp({ env: { VERCEL: '1', DATABASE_PATH: filename } });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  for (const route of ['health', 'auth/me', 'auth/register', 'auth/login', 'bookings', 'support']) {
    const post = ['auth/register', 'auth/login', 'support'].includes(route);
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/${route}`, post ? {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Fixture', email: 'outage@example.test', password: 'test-only', message: 'Test' })
    } : {});
    assert.equal(response.status, 503, route);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal(response.headers.get('set-cookie'), null);
    assert.deepEqual(await response.json(), { error: 'Layanan NusaWing sementara tidak tersedia. Coba lagi nanti.' });
  }
  await assert.rejects(access(filename), { code: 'ENOENT' });
});

test('failed initialization can recover on the next request while concurrent calls share an attempt', async t => {
  let attempts = 0;
  const recovered = { kind: 'libsql', async get() { return { ok: 1 }; } };
  const app = createApp({ env: { VERCEL: '1' }, databaseFactory: async () => {
    attempts++;
    if (attempts === 1) throw new Error('Temporary database initialization failure');
    return recovered;
  } });
  const first = await Promise.allSettled([app.locals.databaseReady(), app.locals.databaseReady()]);
  assert.equal(attempts, 1);
  assert.ok(first.every(result => result.status === 'rejected'));

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
  assert.equal(response.status, 200);
  assert.equal(attempts, 2);
  assert.equal(await app.locals.databaseReady(), recovered);
  assert.equal(attempts, 2);
});

test('health checks live reads after initialization and recovers without restarting', async t => {
  let online = true;
  const { request } = await isolatedApp(t, { database: {
    kind: 'libsql', async get() {
      if (!online) throw new Error('Private upstream details');
      return { ok: 1 };
    }
  } });
  assert.equal((await request('/api/health')).status, 200);
  online = false;
  const outage = await request('/api/health');
  assert.equal(outage.status, 503);
  assert.doesNotMatch(outage.text, /Private upstream/);
  online = true;
  assert.deepEqual((await request('/api/health')).json(), { ok: true, service: 'nusawing', database: 'libsql' });
});

test('only generated public files are served; backend source and SQLite stay private', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-public-fixture-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const publicDirectory = path.join(directory, 'public');
  await mkdir(publicDirectory);
  await writeFile(path.join(publicDirectory, 'index.html'), '<!doctype html><title>Generated public fixture</title>');
  await writeFile(path.join(directory, 'private.txt'), 'fixture must stay private');
  const { request } = await isolatedApp(t, { publicDirectory });
  assert.match((await request('/')).text, /Generated public fixture/);
  for (const file of ['/server.js', '/lib/database.js', '/nusawing.db', '/package.json', '/private.txt', '/.env']) assert.equal((await request(file)).status, 404);
});

async function bookingClient(t) {
  const { request, db } = await isolatedApp(t);
  const registration = await request('/api/auth/register', { method: 'POST', body: {
    name: 'Booking fixture', email: 'dates@example.test', password: 'test-only-password'
  } });
  assert.equal(registration.status, 201);
  const cookie = registration.headers['set-cookie'][0].split(';')[0];
  const flight = {
    airline: { id: 'GA' }, origin: { code: 'CGK' }, dest: { code: 'DJJ' },
    depTime: '20:50', durationMins: 340, arrTime: '04:30', arrivalDayOffset: 1
  };
  const booking = {
    flight, contact: { name: 'Fixture', email: 'dates@example.test', phone: '123' },
    departDate: '2099-12-31', returnDate: '2100-01-01', tripType: 'roundtrip', totalPaid: 1000000,
    paxList: [{ name: 'Traveler', type: 'Dewasa' }, { name: 'Child', type: 'Anak' }, { name: 'Infant', type: 'Bayi' }],
    seats: ['1B', '2A']
  };
  return {
    db, flight, booking,
    create: (changes = {}) => request('/api/bookings', { cookie, method: 'POST', body: { ...booking, checkoutId: randomUUID(), ...changes } }),
    createRaw: body => request('/api/bookings', { cookie, method: 'POST', body }),
    change: (code, departDate) => request(`/api/bookings/${code}`, { cookie, method: 'PATCH', body: { departDate } }),
    list: async () => (await request('/api/bookings', { cookie })).json().bookings
  };
}

test('overnight limits apply on both create and reschedule, including older saved flight data', async t => {
  const { db, flight, booking, create, change, list } = await bookingClient(t);
  const sameDay = { returnDate: booking.departDate };
  const legacy = { ...flight };
  delete legacy.arrivalDayOffset;
  for (const changes of [sameDay, { ...sameDay, flight: legacy },
    { ...sameDay, flight: { ...flight, arrivalDayOffset: 0, dest: { code: 'DJJ', offset: 7 } } },
    { flight: { ...flight, arrivalDayOffset: -1 } }, { flight: { ...flight, arrTime: '25:15' } },
    { returnDate: '2100-02-29' }, { departDate: '2099-02-30' }]) {
    assert.equal((await create(changes)).status, 400);
  }
  assert.deepEqual(await list(), []);
  const created = await create({});
  assert.equal(created.status, 201);
  const saved = created.json().booking;
  assert.equal((await change(saved.bookingCode, booking.returnDate)).status, 400);
  assert.deepEqual(await list(), [saved]);
  await db.run('UPDATE bookings SET payload = ? WHERE booking_code = ?', [JSON.stringify({ ...saved, flight: legacy }), saved.bookingCode]);
  assert.equal((await change(saved.bookingCode, booking.returnDate)).status, 400);
  assert.equal((await change(saved.bookingCode, '2099-12-30')).status, 200);
  assert.equal((await list())[0].returnDate, booking.returnDate);
  assert.equal((await create({ ...sameDay, flight: { ...flight, depTime: '06:15', arrTime: '13:55', arrivalDayOffset: 0 } })).status, 201);
  assert.equal((await create({ ...sameDay, tripType: 'oneway' })).status, 201);
});

test('new airport UTC offsets are accepted consistently at checkout and reschedule', async t => {
  const { booking, create, change } = await bookingClient(t);
  const airports = [
    { code: 'TJQ', arrTime: '23:30', arrivalDayOffset: 0 },
    { code: 'BWX', arrTime: '23:30', arrivalDayOffset: 0 },
    { code: 'LOP', arrTime: '00:30', arrivalDayOffset: 1 },
    { code: 'WNI', arrTime: '00:30', arrivalDayOffset: 1 },
    { code: 'TTE', arrTime: '01:30', arrivalDayOffset: 1 },
    { code: 'PDG', arrTime: '23:30', arrivalDayOffset: 0 },
    { code: 'MDC', arrTime: '00:30', arrivalDayOffset: 1 },
    { code: 'MLG', arrTime: '23:30', arrivalDayOffset: 0 },
    { code: 'PLM', arrTime: '23:30', arrivalDayOffset: 0 },
    { code: 'SRG', arrTime: '23:30', arrivalDayOffset: 0 }
  ];

  for (const { code, arrTime, arrivalDayOffset } of airports) {
    const flight = {
      airline: booking.flight.airline,
      origin: { code: 'CGK' },
      dest: { code },
      depTime: '22:30',
      durationMins: 60,
      arrTime,
      arrivalDayOffset
    };
    const latestDeparture = arrivalDayOffset ? booking.departDate : booking.returnDate;
    const tooLate = arrivalDayOffset ? booking.returnDate : '2100-01-02';
    assert.equal((await create({ flight, departDate: tooLate })).status, 400, `${code} checkout after the limit`);
    assert.equal((await create({ flight, departDate: latestDeparture })).status, 201, `${code} checkout at the limit`);

    const created = await create({ flight, departDate: '2099-12-30' });
    assert.equal(created.status, 201, `${code} initial checkout`);
    const saved = created.json().booking;
    assert.equal((await change(saved.bookingCode, tooLate)).status, 400, `${code} reschedule after the limit`);
    const changed = await change(saved.bookingCode, latestDeparture);
    assert.equal(changed.status, 200, `${code} reschedule at the limit`);
    assert.deepEqual(changed.json().booking, { ...saved, departDate: latestDeparture });
  }
});

test('only usable routes, passenger groups and unique available seats reach storage', async t => {
  const { flight, booking, create, list } = await bookingClient(t);
  for (const changes of [
    { flight: {} }, { flight: { ...flight, airline: { id: 'XX' } } },
    { flight: { ...flight, dest: flight.origin } }, { flight: { ...flight, origin: { code: 'XYZ' } } },
    { seats: ['2A', '2A'] }, { seats: ['1A', '2A'] }, { seats: ['13B', '2A'] },
    { seats: ['1B'] }, { seats: ['1B', '2A', '2B'] }, { seats: ['1B', ['2A']] },
    { paxList: [{ name: 'Unaccompanied', type: 'Anak' }], seats: ['2A'] },
    { paxList: [...booking.paxList, booking.paxList[2]] }, { paxList: [null] }
  ]) assert.equal((await create(changes)).status, 400, JSON.stringify(changes));
  assert.deepEqual(await list(), []);
  const result = await create({});
  assert.equal(result.status, 201);
  assert.deepEqual((await list())[0].seats, booking.seats);
});

test('legacy local clocks use destination time for both booking and rescheduling', async t => {
  const { flight, booking, create, change, list } = await bookingClient(t);
  const west = { airline: flight.airline, origin: { code: 'DPS' }, dest: { code: 'SUB' }, depTime: '09:10', arrTime: '09:00' };
  const east = { airline: flight.airline, origin: flight.origin, dest: flight.dest, depTime: '20:50', arrTime: '04:30' };
  const sameDay = { returnDate: booking.departDate };
  assert.equal((await create({ flight: west, ...sameDay })).status, 201);
  assert.equal((await create({ flight: east, ...sameDay })).status, 400);
  assert.equal((await create({ flight: { ...west, arrTime: '08:10' } })).status, 400);
  assert.equal((await create({ flight: { ...west, arrivalDayOffset: 1 } })).status, 400);
  const overnight = await create({ flight: east });
  assert.equal(overnight.status, 201);
  assert.equal((await change(overnight.json().booking.bookingCode, booking.returnDate)).status, 400);
  assert.equal((await list()).length, 2);
});

test('rescheduling leaves malformed historical payloads untouched', async t => {
  const { db, create, change } = await bookingClient(t);
  const saved = (await create({})).json().booking;
  for (const payload of ['{broken', 'null', '[]', '{}', '"text"', JSON.stringify({ ...saved, flight: null })]) {
    await db.run('UPDATE bookings SET payload = ? WHERE booking_code = ?', [payload, saved.bookingCode]);
    assert.equal((await change(saved.bookingCode, '2099-12-30')).status, 400, payload);
    assert.equal((await db.get('SELECT payload FROM bookings WHERE booking_code = ?', [saved.bookingCode])).payload, payload);
  }
});
