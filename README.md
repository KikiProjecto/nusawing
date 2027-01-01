<p align="center">
  <img src="assets/nusawing-mark.svg" alt="NusaWing three-feather wing logo" width="80">
</p>

<h1 align="center">NusaWing</h1>

<p align="center">Many islands. One direction.</p>

NusaWing is a flight-booking prototype for exploring routes around Indonesia. Search flights, compare options, choose seats, and follow a sample booking through checkout and an e-ticket—in English or Indonesian.

**Bookings, fares, payments, and tickets are simulated.** The app is not connected to an airline or payment provider. Accounts, saved bookings, and support requests use the configured database; use test information only.

## Features

- Responsive desktop and mobile layouts with destination photography, glass-style panels, and SVG flight-path decorations across menus.
- English and Indonesian interfaces.
- Flight search, filters, fare comparison, passenger details, and seat selection.
- Simulated checkout, e-tickets, booking history, cancellation, and rescheduling.
- Account registration, login, profile settings, and a support form.

## Previews

Reference screenshots of the desktop home screen and the mobile **home → search → results** flow. These snapshots predate the latest menu-decoration updates.

### Desktop

![NusaWing desktop home screen](docs/previews/nusawing-desktop.jpg)

### Mobile

<p>
  <img src="docs/previews/nusawing-mobile.jpg" alt="NusaWing mobile home screen" width="31%">
  <img src="docs/previews/nusawing-search.jpg" alt="NusaWing mobile flight search" width="31%">
  <img src="docs/previews/nusawing-results.jpg" alt="NusaWing mobile flight results" width="31%">
</p>

The desktop reference is 1440 × 900. Mobile references were captured at a 390 × 844 viewport and saved at 2× resolution. Preview images live in [`docs/previews/`](docs/previews/); keep them in version control.

## Run locally

Requires **Node.js 26.x**, as specified in `package.json`.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open <http://localhost:3000>.

With both Turso variables unset or empty, the server creates or reuses `nusawing.db` in the project root. No cloud credentials are needed for local development.

`npm run dev` builds the frontend once, then starts the server in watch mode. **Rebuild after changing browser source files**; the server serves generated `public/` files, not the root source files.

To build and run without watch mode:

```sh
npm run build
npm start
```

### Environment settings

Optionally copy `.env.example` to `.env` and configure these server-side settings. Both `npm run dev` and `npm start` load `.env` when it exists.

| Variable | Purpose |
| --- | --- |
| `PORT` | Local server port; defaults to `3000`. |
| `DATABASE_PATH` | Local SQLite path; defaults to project-root `nusawing.db`. Use `:memory:` for disposable data. |
| `TURSO_DATABASE_URL` | Secure `libsql://` or `https://` URL for a remote libSQL-compatible database. |
| `TURSO_AUTH_TOKEN` | Database-scoped token with schema and read/write access; required together with the remote URL. |

Setting either Turso variable selects remote storage and requires **both** values. `DATABASE_PATH` does not override remote mode. Never commit `.env`, database files, credentials, or real customer information; `.env.example` is the shareable template.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Build once and run the local server in watch mode. |
| `npm run build` | Generate `public/`, including local fonts, media, Tailwind CSS, and Lucide icons. |
| `npm start` | Serve the existing build without watch mode. |
| `npm run check` | Check JavaScript syntax. |
| `npm test` | Build and run the non-browser test suite, using disposable databases for API tests. |
| `npm run test:browser` | Build and run the Playwright browser suite. Requires Playwright's Chromium or an installed browser selected with `CHROMIUM_PATH`. |

## Deployment

The project includes `vercel.json` for the Express app and its generated static assets. Vercel requires **both** Turso settings; there is no local SQLite fallback there. A local database is **not** automatically migrated to the remote database.

- [Vercel setup, environment settings, and troubleshooting](docs/vercel-deployment.md)
- [Database configuration and persistence](docs/database-deployment.md)

A successful static build does not verify a live database connection. The app's `/api/health` endpoint checks database reads; use a separate preview database for account and booking tests.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html`, `redesign.css`, `project.js` | Interface and booking experience. |
| `assets/` | Logo, local fonts, destination images, and locale/discovery/profile modules. |
| `server.js`, `lib/` | Express API, booking validation, and SQLite/libSQL adapters. |
| `styles/`, `tailwind.config.cjs` | Tailwind CSS source and configuration. |
| `scripts/build.mjs` | Frontend build into generated `public/`. |
| `tests/` | API, application, and browser tests. |
| `docs/` | Preview images, design notes, and deployment guides. |
| `.env.example` | Environment template without credentials. |

Edit source files, **not `public/`**. Dependencies, build output, local databases, test reports, temporary captures, secrets, and native design documents/backups are ignored by Git. Intentional documentation previews remain tracked.

## Design resources

- [Brand guidelines](BRAND_GUIDELINES.md)
- [Asset and photography attribution](assets/ATTRIBUTION.md)
- [FigCraft prototype notes](docs/figcraft-prototype.md)

`NusaWing.figcraft` is an optional local design file and is ignored by Git; it is not included in a fresh clone or required to run the app.
