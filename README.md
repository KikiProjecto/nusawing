# NusaWing

A responsive prototype for booking domestic flights around Indonesia. Search, compare routes, choose seats, and try the simulated payment and e-ticket flow in English or Indonesian.

The cinematic interface pairs the original wing identity and Padar Island photography with warm, semi-transparent liquid-glass menu shells and restrained light-catching outlines. Fields, passenger rows, personal details, prices, payment records, and tickets keep opaque reading surfaces. English and Indonesian, solid-surface preferences, reduced motion, and system contrast fallbacks remain supported.

The editable design is in `NusaWing.figcraft`; the actual application source and generated `public/` output use the same material system. See the [December 23 delivery and verification record](docs/redesign-20261223/liquid-glass-delivery.md).

![Cinematic desktop design rendered from the delivered FigCraft master, not a browser screenshot](docs/redesign-20261223/liquid-glass-discovery.png)

*Native visual specification; web behavior is tested separately. The [earlier animated Atlas preview](docs/ui-preview.svg) is retained as historical artwork, not the current interface.*

## Run

Requires Node.js 26.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open `http://localhost:3000`.

## Project files

- `index.html`, `redesign.css`, `project.js` — interface, brand system, and booking flows.
- `assets/nusawing-mark.svg`, `assets/nusawing-mark-badge.svg`, and `assets/nusawing-routes.svg` — the original wing mark and route artwork from the FigCraft brand library.
- `assets/locale.js`, `assets/discovery.js`, `assets/profile.js`, local fonts, and destination photography — active supporting interface assets. Historical artwork remains in source but is excluded from the build.
- `server.js`, `lib/` — local API and database adapter.
- `NusaWing.figcraft` — editable cinematic design, preserved Atlas library, and EN/ID desktop/mobile prototype; see [native design verification](docs/figcraft-prototype.md).
- `docs/` — animated preview, credits, and deployment notes.

Bookings, fares, payments, and tickets are simulations; no airline or payment provider is connected.

## Configuration

`PORT` sets the local server port. `DATABASE_PATH` sets the SQLite file. Vercel uses `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`; see [deployment notes](docs/vercel-deployment.md).
