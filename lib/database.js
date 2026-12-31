import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const schema = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL DEFAULT '',
    password TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_code TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'CONFIRMED',
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    expires_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS support_tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL DEFAULT '',
    booking_code TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS booking_requests (
    email TEXT NOT NULL,
    checkout_id TEXT NOT NULL,
    request_hash TEXT NOT NULL,
    booking_code TEXT NOT NULL REFERENCES bookings(booking_code),
    PRIMARY KEY (email, checkout_id)
  )`,
  'CREATE INDEX IF NOT EXISTS bookings_history ON bookings(email, id DESC)',
  'CREATE INDEX IF NOT EXISTS sessions_expiration ON sessions(expires_at)'
];

export function isUniqueConstraintError(error) {
  if (!error) return false;
  return [error.code, error.extendedCode].some(code => ['SQLITE_CONSTRAINT_UNIQUE', 'SQLITE_CONSTRAINT_PRIMARYKEY'].includes(code))
    || [error.rawCode, error.errcode].some(code => [2067, 1555].includes(Number(code)))
    || /\b(?:UNIQUE|PRIMARY KEY) constraint failed(?:[:\s]|$)/i.test(String(error.message || ''));
}

export function remoteDatabaseConfig(env) {
  const url = env.TURSO_DATABASE_URL?.trim();
  const authToken = env.TURSO_AUTH_TOKEN?.trim();
  if (!url || !authToken) throw new Error('TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are required for remote storage and on Vercel.');
  const parsed = URL.parse(url);
  if (!parsed || !['libsql:', 'https:'].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password || parsed.search || parsed.hash) {
    throw new Error('TURSO_DATABASE_URL must be a secure libsql:// or https:// database URL without credentials, query or fragment.');
  }
  return { url, authToken, intMode: 'number' };
}

// Both adapters expose Promise-based get/all/run/batch, keeping callers independent of the driver.
export async function createDatabase({ env = process.env, createRemoteClient, loadLocal = () => import('node:sqlite') } = {}) {
  let adapter;
  if (env.TURSO_DATABASE_URL?.trim() || env.TURSO_AUTH_TOKEN?.trim() || env.VERCEL === '1' || env.VERCEL_ENV === 'production') {
    const config = remoteDatabaseConfig(env);
    const createClient = createRemoteClient || (await import('@libsql/client/web')).createClient;
    const client = createClient(config);
    adapter = {
      kind: 'libsql',
      async get(sql, args = []) { return (await client.execute({ sql, args })).rows[0]; },
      async all(sql, args = []) { return (await client.execute({ sql, args })).rows; },
      async run(sql, args = []) {
        const result = await client.execute({ sql, args });
        return { changes: result.rowsAffected, lastInsertRowid: result.lastInsertRowid };
      },
      async batch(statements) { return client.batch(statements, 'write'); },
      async close() { client.close(); }
    };
  } else {
    const { DatabaseSync } = await loadLocal();
    const db = new DatabaseSync(env.DATABASE_PATH || path.join(root, 'nusawing.db'));
    adapter = {
      kind: 'sqlite',
      async get(sql, args = []) { return db.prepare(sql).get(...args); },
      async all(sql, args = []) { return db.prepare(sql).all(...args); },
      async run(sql, args = []) { return db.prepare(sql).run(...args); },
      async batch(statements) {
        db.exec('BEGIN IMMEDIATE');
        try {
          const results = statements.map(({ sql, args = [] }) => db.prepare(sql).run(...args));
          db.exec('COMMIT');
          return results;
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      },
      async close() { db.close(); }
    };
    try { db.exec('PRAGMA journal_mode = WAL'); } catch (error) { await adapter.close(); throw error; }
  }
  try {
    await adapter.batch(schema.map(sql => ({ sql, args: [] })));
    return adapter;
  } catch (error) {
    await adapter.close();
    throw error;
  }
}
