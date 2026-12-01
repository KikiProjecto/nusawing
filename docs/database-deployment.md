# Database deployment readiness

Prepared December 2, 2026. No hosted database, credentials, project link or deployment is created by this change. Existing `nusawing.db` was not opened, copied or migrated during implementation or tests.

## Storage selection

| Environment | Configuration | Storage |
| --- | --- | --- |
| Local development | Neither remote variable is set | `node:sqlite`, using `DATABASE_PATH` or the existing project-root `nusawing.db` default |
| Local or hosted remote mode | Both `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` | Remote libSQL through `@libsql/client/web` |
| Vercel (`VERCEL=1`) | Either remote variable is missing | Fails closed; no local, temporary or in-memory SQLite fallback |
| Any environment | Partial or unsafe remote configuration | Fails closed; no local fallback |

Use a **libSQL-compatible remote database** for this adapter. Current Turso documentation distinguishes the libSQL service, which uses `@libsql/client`, from the newer Turso engine, which has a different serverless SDK and can use `turso://` URLs. A `turso://` endpoint is intentionally rejected here; changing engines is a separate migration, not a configuration shortcut.

Required server-only settings for a future authorized deployment:

```dotenv
TURSO_DATABASE_URL=libsql://<libsql-database-host>
TURSO_AUTH_TOKEN=<server-side-database-token>
```

These are placeholders, not working credentials. The URL may also use HTTPS. Plain HTTP, local-file URLs, embedded credentials, query strings (including `tls=0`) and fragments are rejected. `DATABASE_PATH` cannot override remote mode or the Vercel requirement. The token must permit the four existing tables and their normal reads/writes. Keep it in server environment settings, never source, public assets, client-side variables or test fixtures.

Use distinct remote databases/credentials for preview and production. Choosing/provisioning the database, obtaining a token, setting the deployment environment and any data migration still require the deployment owner's authorized work; none was performed here. Do not point preview tests at a production database.

## Initialization and existing data

`lib/database.js` imports `node:sqlite` only in its local branch. The remote branch imports the web client without loading local SQLite bindings. Both expose asynchronous `get`, `all`, `run`, `batch` and `close` methods; SQL parameters stay bound values. Remote calls use `execute({sql,args})` and `batch(statements,"write")`; the local batch uses an immediate transaction with rollback on failure.

Initialization creates the existing `users`, `bookings`, `sessions` and `support_tickets` tables only if missing, in one transaction. It does not copy local records, export data, alter existing table definitions or silently repair an incompatible schema. Use a compatible existing schema or a separately approved clean database. Session rotation is transactional. Booking updates compare the original payload before writing so an overlapping reschedule cannot revive an already cancelled ticket.

Importing the default Express app performs no database I/O; concurrent API requests share one initialization attempt. The local `node server.js` entry initializes storage before listening. With missing remote settings, that entry exits, while an imported Vercel app returns the existing generic JSON 500 response for API requests. Static files can remain available independently. `/api/health` waits for initialization before returning the unchanged `{ok:true,service:"nusawing",database:"sqlite"}` payload; `sqlite` names the compatible data model, not a promise that hosted storage is local. This is an initialization check, not a continuous remote-availability probe. A failed attempt is cleared so the next request can initialize again after a transient database outage. Every new attempt revalidates remote configuration; it never falls back to local storage on Vercel. Redeploy after changing Vercel environment settings.

All asynchronous middleware and route failures are forwarded to the Express 4 JSON error handler. Database internals are not returned to clients. Unique/primary-key violations use driver metadata (including libSQL extended codes) or the SQLite constraint message to preserve the existing 409 responses.

## HTTPS and origin boundary

The app does not globally trust arbitrary proxy headers. Outside Vercel, origin and cookie decisions use the actual request transport and Host; spoofed forwarded headers are ignored. Under `VERCEL=1`, it uses Vercel's forwarded protocol and checks any forwarded Host agrees with the routed Host. Invalid/ambiguous protocol values and mismatched hosts are rejected. Browser mutation origins must match the resulting request origin. HTTPS sessions and logout cookies carry Secure; local HTTP stays usable without Secure. HttpOnly, SameSite=Strict, root path and the seven-day session lifetime remain.

This trust boundary assumes the app is running behind Vercel's documented header handling. Do not set `VERCEL=1` on a directly exposed local/custom-proxy server to opt into trusting client-supplied headers. A different proxy topology needs its own explicit reviewed configuration.

## Static/build integration

The server exports the Express app for Vercel and retains `app.listen` for direct local execution. Local static serving is restricted to the generated `public/` directory, matching the deployment artifact. There is no fallback that exposes project source or the root SQLite file. The frontend/build owner generates that directory; see [Vercel deployment preparation](vercel-deployment.md). Builds/imports must not depend on a live database. Runtime API requests still require storage configuration.

## Verification and remaining limits

- API tests explicitly clear inherited Turso/Vercel selection and use disposable temporary SQLite files. They cover sessions/bookings surviving a server restart, ownership, conflict responses, anonymous support, private-file protection and unchanged response envelopes.
- Injected client contracts verify schema batches, parameterized calls, result metadata, cleanup and no local import/fallback. The installed web SDK is constructed and closed with a fetch trap that proves no network request occurs in that smoke test.
- Proxy tests use temporary local fixtures, synthetic forwarded headers and no real account. A controlled concurrent cancel/reschedule test verifies cancellation stays terminal. Missing/partial/unsafe remote configuration is tested without touching a remote database.
- No live remote authentication, hosted persistence, Vercel invocation, billing/account action or production migration was tested. Local/contracts passing is preparation evidence; deployment verification remains separate.

## Primary references checked

- [Turso TypeScript quickstart: remote libSQL versus Turso engine](https://docs.turso.tech/sdk/ts/quickstart)
- [Turso TypeScript reference: web client, parameters and batches](https://docs.turso.tech/sdk/ts/reference)
- [libSQL client API types: result and error metadata](https://github.com/tursodatabase/libsql-client-ts/blob/main/packages/libsql-core/src/api.ts)
- [Express 4 asynchronous error handling](https://expressjs.com/en/4x/guide/error-handling/)
- [Vercel Express integration: app exports/listening and public assets](https://vercel.com/docs/frameworks/backend/express)
- [Vercel request headers: routed Host and forwarded protocol/Host](https://vercel.com/docs/headers/request-headers)
