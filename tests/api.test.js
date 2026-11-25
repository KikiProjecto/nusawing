import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { once } from 'node:events';

// An isolated database keeps verification out of the user's bookings.
test('persistent sessions, booking ownership, mutations, and private files', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-test-'));
  const port = 20000 + Math.floor(Math.random() * 30000);
  const server = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, PORT: String(port), DATABASE_PATH: path.join(directory, 'test.db') },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  t.after(async () => { server.kill(); if (server.exitCode === null) await once(server, 'exit'); await rm(directory, { recursive: true, force: true }); });
  await Promise.race([
    new Promise(resolve => server.stdout.on('data', data => { if (String(data).includes('NusaWing running')) resolve(); })),
    once(server, 'exit').then(() => { throw new Error('Server exited before startup'); }),
    new Promise((_, reject) => { const timer = setTimeout(() => reject(new Error('Server startup timeout')), 5000); timer.unref(); })
  ]);
  const request = (route, { cookie, body, method = 'GET', headers = {} } = {}) => fetch(`http://localhost:${port}${route}`, {
    method, headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}), ...headers }, ...(body ? { body: JSON.stringify(body) } : {})
  });
  assert.equal((await request('/api/health')).status, 200);
  for (const file of ['/server.js', '/nusawing.db', '/package.json', '/node_modules/express/package.json']) assert.equal((await request(file)).status, 404);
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
});
