# NusaWing on Vercel

This project uses Vercel's Express integration, generated `public/` assets, and a remote libSQL-compatible database. The cinematic desktop/mobile layouts and editable FigCraft file use the shared liquid-glass material system. Flights, fares, payment and tickets remain simulations.

## Local verification

Use Node.js 26, matching `package.json` and the configured Vercel runtime:

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run check
npm test
npm run build
npm start
```

`npm test` builds the static output first and runs API tests against temporary databases. `npm run build` never opens a database or requires cloud credentials. `npm run dev` builds first and then watches the server; rebuild after editing browser source files. Edit the root `index.html`, `project.js`, `redesign.css`, and `assets/` files, not generated `public/` files.

## Persistent storage

Use an existing or separately provisioned **libSQL-compatible** remote database. New Turso engine products are distinct: the configured `@libsql/client/web` adapter expects the libSQL remote protocol. See [database-deployment.md](database-deployment.md) for the adapter and schema contract.

Set both of these server-side environment variables in the intended Vercel environment:

| Variable | Value |
| --- | --- |
| `TURSO_DATABASE_URL` | Remote `libsql://…` or `https://…` database URL |
| `TURSO_AUTH_TOKEN` | Database-scoped read/write token |

Never add either value to HTML, browser JavaScript, `public/`, source control, or a shared report. `.env.example` contains names and empty values only. Vercel requires the remote configuration and must not silently fall back to a local file or `/tmp` database.

Local SQLite data is **not automatically uploaded or migrated**. Existing local accounts/bookings remain local until a separately reviewed migration is requested. A fresh remote database starts with the application's tables and no existing users. Prefer a separate database for preview testing so sample bookings cannot affect production data.

## Vercel project settings

1. Use the directory containing `package.json`, `server.js`, and `vercel.json` as the project root. For the supplied ZIP, this is the inner `NusaWing/` directory.
2. Select **Express**. `vercel.json` pins the framework and the build/install commands.
3. Leave Output Directory override **unset**. Express remains the function entrypoint; `public/` is served by Vercel's CDN.
4. Set the two database variables for Preview before preview validation and for Production before a production deployment. Redeploy after changing environment variables.
5. Do not set `DATABASE_PATH` as a substitute for remote storage on Vercel.

The install command includes development dependencies because Tailwind and Lucide are build inputs. Package lifecycle scripts are disabled. Node 26 is pinned rather than relying on a moving default. Source databases, credentials, native design artifacts, browser reports, tests, and unused historical images are excluded from the deployment upload.

## Acceptance on the real deployment

Local checks do not prove hosted-database connectivity, provider limits, deployed latency, or physical-phone performance. Before approving a production deployment, check a Vercel preview with the configured remote database:

- `/` and `/index.html` display the same complete UI.
- `/assets/tailwind.css`, `/assets/vendor/lucide-0.468.0.min.js`, `/assets/padar-landscape.webp`, `/assets/padar-portrait.webp`, `/assets/discovery.js`, `/assets/profile.js`, the two active font files, and all three destination photos return 200 with correct content types.
- `/server.js`, `/nusawing.db`, `/.env`, and `/package.json` return 404.
- `/api/health` confirms database initialization; a bad/missing database configuration must not appear healthy. It is not a continuous availability probe: verify live reads and writes below too.
- Register a designated test account, inspect `Secure`, `HttpOnly` and `SameSite` on its session cookie, and verify login/logout and session restoration on HTTPS. Use only a separate preview/test database or explicitly approved test account.
- Create, reload, reschedule and cancel a simulated test booking; another test account must not read or change it. Confirm persistence through separate backend instances, not just one warm process.
- An unrelated request origin must receive 403 on a modifying API call; normal same-origin calls must succeed.
- Check desktop and 320px/mobile layouts, both languages, remembered language choice, all menus, the cinematic photographic hero, and solid-surface/accessibility fallbacks. Keyboard focus must remain visible and the hero must not introduce horizontal overflow.

The project can be prepared and verified locally without creating an account, provisioning a paid service, uploading existing data, committing, or deploying. Those actions are separate from the build. Live Vercel and remote-database acceptance remains unverified until performed with the intended account and environment.
