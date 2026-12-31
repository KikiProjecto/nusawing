import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, access, mkdir, copyFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const databaseModule = import('../lib/database.js');

test('production builds reject missing database settings before generating any public files', async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-build-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const file of ['scripts/build.mjs', 'lib/database.js', 'package.json']) {
    const target = path.join(directory, file);
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(new URL(`../${file}`, import.meta.url), target);
  }
  const build = spawnSync(process.execPath, ['scripts/build.mjs'], {
    cwd: directory, encoding: 'utf8', env: { VERCEL: '1', VERCEL_ENV: 'production', TURSO_AUTH_TOKEN: 'test-private-value' }
  });
  assert.equal(build.status, 1);
  assert.match(build.stderr, /TURSO_DATABASE_URL/);
  assert.doesNotMatch(build.stderr, /test-private-value/);
  await assert.rejects(access(path.join(directory, 'public')), { code: 'ENOENT' });
});

test('local SQLite data survives closing/reopening the explicit temporary file', async t => {
  const { createDatabase, isUniqueConstraintError } = await databaseModule;
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-adapter-'));
  let connection;
  t.after(async () => { await connection?.close(); await rm(directory, { recursive: true, force: true }); });
  const env = { DATABASE_PATH: path.join(directory, 'local.db') };
  const db = connection = await createDatabase({ env });
  const inserted = await db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', ['Local traveler', 'local@example.test', 'test-only']);
  assert.equal(Number(inserted.lastInsertRowid), 1);
  assert.equal((await db.get('SELECT email FROM users WHERE id = ?', [inserted.lastInsertRowid])).email, 'local@example.test');
  await assert.rejects(db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', ['Duplicate', 'local@example.test', 'test-only']), isUniqueConstraintError);
  await assert.rejects(db.batch([
    { sql: 'INSERT INTO support_tickets (message) VALUES (?)', args: ['must roll back'] },
    { sql: 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)', args: ['Duplicate', 'local@example.test', 'test-only'] }
  ]));
  assert.equal((await db.all('SELECT * FROM support_tickets')).length, 0);
  await db.close();
  connection = null;
  const reopened = connection = await createDatabase({ env });
  assert.equal((await reopened.get('SELECT name FROM users WHERE email = ?', ['local@example.test'])).name, 'Local traveler');
  assert.equal((await reopened.all("SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('users', 'bookings', 'sessions', 'support_tickets', 'booking_requests')")).length, 5);
});

test('remote adapter follows web client execute/batch contracts without importing local SQLite', async () => {
  const { createDatabase } = await databaseModule;
  const calls = [];
  let closed = false;
  const row = { id: 7, email: 'remote-fixture@example.test' };
  const db = await createDatabase({
    env: { VERCEL: '1', TURSO_DATABASE_URL: 'libsql://contract.example.test', TURSO_AUTH_TOKEN: 'fixture-token' },
    loadLocal: () => { throw new Error('Remote path must not import node:sqlite'); },
    createRemoteClient(config) {
      assert.deepEqual(config, { url: 'libsql://contract.example.test', authToken: 'fixture-token', intMode: 'number' });
      return {
        async batch(statements, mode) { calls.push({ statements, mode }); return statements.map(() => ({ rows: [], rowsAffected: 0 })); },
        async execute(statement) { calls.push(statement); return { rows: [row], rowsAffected: 1, lastInsertRowid: 7n }; },
        close() { closed = true; }
      };
    }
  });
  assert.equal(db.kind, 'libsql');
  assert.equal(calls[0].mode, 'write');
  assert.equal(calls[0].statements.length, 7);
  const schema = calls[0].statements.map(statement => statement.sql);
  assert.ok(schema.every(sql => /^CREATE (?:TABLE|INDEX) IF NOT EXISTS/.test(sql)));
  assert.ok(calls[0].statements.every(statement => statement.args.length === 0));
  assert.ok(schema.some(sql => sql.includes('booking_requests') && sql.includes('PRIMARY KEY (email, checkout_id)')));
  assert.ok(schema.some(sql => sql.includes('bookings_history')));
  assert.ok(schema.some(sql => sql.includes('sessions_expiration')));
  assert.equal(await db.get('SELECT id, email FROM users WHERE id = ?', [7]), row);
  assert.deepEqual(await db.all('SELECT * FROM users'), [row]);
  assert.equal((await db.run('UPDATE users SET name = ? WHERE id = ?', ['Remote fixture', 7])).lastInsertRowid, 7n);
  await db.batch([{ sql: 'DELETE FROM sessions WHERE token = ?', args: ['old-fixture-token'] }]);
  assert.equal(calls.at(-1).mode, 'write');
  assert.deepEqual(calls[1], { sql: 'SELECT id, email FROM users WHERE id = ?', args: [7] });
  await db.close();
  assert.equal(closed, true);
});

test('Vercel and partial/unsafe remote configuration never fall back to local files', async t => {
  const { createDatabase } = await databaseModule;
  const directory = await mkdtemp(path.join(tmpdir(), 'nusawing-fail-closed-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const filename = path.join(directory, 'must-not-exist.db');
  const invalid = [
    { VERCEL: '1' },
    { VERCEL_ENV: 'production' },
    { VERCEL: '1', DATABASE_PATH: filename },
    { TURSO_DATABASE_URL: 'libsql://contract.example.test' },
    { TURSO_AUTH_TOKEN: 'fixture-token' },
    ...['file:/tmp/unsafe.db', 'http://contract.example.test', 'libsql://contract.example.test?tls=0', 'https://user:fixture-token@contract.example.test', 'not-a-url'].map(url => ({ TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: 'fixture-token' }))
  ];
  for (const env of invalid) {
    await assert.rejects(createDatabase({ env, loadLocal() { assert.fail('Invalid remote configuration loaded SQLite'); }, createRemoteClient() { assert.fail('Invalid configuration created a remote client'); } }), /TURSO_/);
  }
  await assert.rejects(access(filename), { code: 'ENOENT' });
});

test('remote initialization failure closes its client without a local fallback', async () => {
  const { createDatabase } = await databaseModule;
  let closed = false;
  await assert.rejects(createDatabase({
    env: { TURSO_DATABASE_URL: 'https://contract.example.test', TURSO_AUTH_TOKEN: 'fixture-token' },
    loadLocal() { assert.fail('Remote error must not fall back locally'); },
    createRemoteClient: () => ({ async batch() { throw new Error('Fixture connection failure'); }, close() { closed = true; } })
  }), /Fixture connection failure/);
  assert.equal(closed, true);
});

test('installed web SDK constructs and closes without a native database or network request', async () => {
  const { createClient } = await import('@libsql/client/web');
  let calls = 0;
  const client = createClient({ url: 'https://contract.example.test', authToken: 'fixture-token',
    fetch() { calls++; throw new Error('This test must not make a network request'); } });
  assert.equal(typeof client.execute, 'function');
  assert.equal(typeof client.batch, 'function');
  client.close();
  assert.equal(calls, 0);
});

test('only uniqueness constraints are classified as conflicts for both database clients', async () => {
  const { isUniqueConstraintError } = await databaseModule;
  for (const error of [
    { code: 'SQLITE_CONSTRAINT_UNIQUE' }, { code: 'SQLITE_CONSTRAINT_PRIMARYKEY' },
    { code: 'SQLITE_CONSTRAINT', extendedCode: 'SQLITE_CONSTRAINT_UNIQUE' },
    { code: 'SQLITE_CONSTRAINT', rawCode: 2067 }, { code: 'ERR_SQLITE_ERROR', errcode: 1555 },
    new Error('SQLITE_CONSTRAINT: UNIQUE constraint failed: users.email')
  ]) assert.equal(isUniqueConstraintError(error), true);
  for (const error of [null, new Error('UNIQUE gateway is unavailable'), { code: 'SQLITE_CONSTRAINT_NOTNULL' }, { code: 'SQLITE_CONSTRAINT_FOREIGNKEY' }, { code: 'SERVER_ERROR' }]) assert.equal(isUniqueConstraintError(error), false);
});
