# NusaWing

A responsive prototype for booking domestic flights around Indonesia. Search, compare routes, choose seats, and try the simulated payment and e-ticket flow in English or Indonesian.

The interface pairs the wing identity and Padar Island photography with translucent forest-green controls. Search opens over the scene, then becomes an inline editor beside the results. The checkout and ticket panels use solid reading surfaces. The site supports English and Indonesian, reduced motion, reduced transparency and increased contrast. Booking dates follow the Jakarta calendar used by the API.

The editable design is in `NusaWing.figcraft`. The application is built from the root sources into `public/`. For historical context, see the [December 23 delivery and verification record](docs/redesign-20261223/liquid-glass-delivery.md).

![Cinematic desktop design rendered from the delivered FigCraft master, not a browser screenshot](docs/redesign-20261223/liquid-glass-discovery.png)

*Native visual specification; web behavior is tested separately. The [earlier animated Atlas preview](docs/ui-preview.svg) is retained as historical artwork, not the current interface.*

## Run

Requires Node.js 26.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open `http://localhost:3000`.

## Verification

Run `npm run check` for syntax checks and `npm test` for the build, API, controller, locale and design tests. For browser coverage, install the Chromium headless shell once, then run:

```sh
npx playwright install --only-shell chromium
npm run test:browser
```

Alternatively, set `CHROMIUM_PATH` to a compatible local Chromium executable. The browser suite starts a loopback server on a free port with an in-memory SQLite database. It uses synthetic passenger details and never connects to your configured database. It checks English and Indonesian layouts from 320px phones through desktop, including keyboard focus, dialog scrolling and unobstructed controls on short landscape screens. It also follows a guest from flight selection through registration, checkout, seat assignment, e-ticket printing, reload, rescheduling and cancellation.

The API tests use temporary databases or test doubles. Schedule checks cover all 110 directed routes, seven departure slots per route, local arrival dates and the 72-seat map. Controller tests also cover late responses after an account switch and interrupted saves.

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
