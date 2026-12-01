import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, mkdir, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import http from 'node:http';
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
      env: { ...process.env, TURSO_DATABASE_URL: '', TURSO_AUTH_TOKEN: '', VERCEL: '', PORT: String(port), DATABASE_PATH: path.join(directory, 'test.db') },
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

test('remote uniqueness error metadata keeps registration and booking conflict responses', async t => {
  const error = Object.assign(new Error('Fixture constraint'), { code: 'SQLITE_CONSTRAINT', extendedCode: 'SQLITE_CONSTRAINT_UNIQUE', rawCode: 2067 });
  const { request } = await isolatedApp(t, { database: {
    async get() { return { id: 1, name: 'Remote fixture', email: 'fixture@example.test', phone: '' }; },
    async run() { throw error; }
  } });
  const registered = await request('/api/auth/register', { method: 'POST', body: { name: 'Fixture', email: 'fixture@example.test', password: 'test-password' } });
  assert.equal(registered.status, 409);
  assert.deepEqual(registered.json(), { error: 'Email sudah terdaftar.' });
  const booked = await request('/api/bookings', { method: 'POST', body: {
    contact: { name: 'Fixture', email: 'fixture@example.test', phone: '123' }, flight: {},
    departDate: '2099-12-01', tripType: 'oneway', paxList: [{ name: 'Fixture' }], seats: [], totalPaid: 1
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
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { error: 'Permintaan tidak dapat diproses.' });
  }
  await assert.rejects(access(filename), { code: 'ENOENT' });
});

test('failed initialization can recover on the next request while concurrent calls share an attempt', async t => {
  let attempts = 0;
  const recovered = { kind: 'libsql' };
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
