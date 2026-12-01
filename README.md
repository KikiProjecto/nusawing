<h1 align="center">NusaWing</h1>

<p align="center">
  <img src="docs/nusawing-aircraft.png" alt="NusaWing red-and-white aircraft, rendered in 3D" width="880" />
</p>

## Vercel deployment preparation — December 2, 2026

The app now builds its CSS, icons and browser assets into `public/` for Vercel's Express integration. Node.js 26 is pinned. Vercel requires a remote libSQL-compatible database configured with `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`; local development keeps SQLite support. No existing local accounts or bookings are automatically uploaded.

Follow [the Vercel deployment guide](docs/vercel-deployment.md) for build settings, environment variables and the hosted acceptance checklist. A passing local build is not a claim that an unconfigured Vercel project or remote database has been tested. The desktop/mobile visual design, bilingual UI and aircraft pointer-outline correction remain in place; the FigCraft design is unchanged by this hosting adaptation.

Local preparation is checked: 46 automated tests pass, a clean lockfile installation builds identical public assets, and desktop/mobile browser checks pass. Database startup can recover on a later request after a transient initialization failure while still rejecting missing or unsafe Vercel configuration. Current evidence: [`VERCEL-PREPARATION-QA-20261202.json`](artifacts/design/VERCEL-PREPARATION-QA-20261202.json). Cloud database connectivity, the actual Vercel build/invocation, and hosted performance remain unverified.

## Aircraft drag outline fix — December 2, 2026

Removed the rectangular focus outline during pointer drag while preserving keyboard focus visibility, arrow rotation and Home reset. Verified trusted desktop/mobile-viewport dragging and real WebGL context-loss fallback; 28 automated tests passed. FigCraft geometry/screens are unchanged. Current evidence: `artifacts/design/AIRCRAFT-FOCUS-QA-20261202.json`.

## English / Indonesian update — December 1, 2026

The current app defaults to English, remembers an explicit EN/ID navbar choice, and localizes generated booking, account, help, validation and date copy. The aircraft has no visible rotation guide or helper toolbar; hold-drag, arrows and Home remain. The global academic notice is removed. Simulation context remains in payment/ticket flows. After scrolling, navigation uses a translucent20px backdrop blur with opaque accessibility fallbacks.

The native file now contains208 linked states across EN/ID desktop/mobile pages, including four scrolled-header states. All208 rendered; all416 language buttons and2420 prototype interactions were structurally checked. Use `artifacts/design/FINAL-QA-20261201.json` for current source identities, browser evidence and limitations. Historical screenshots/notes below predate this update.

NusaWing is a local flight-booking prototype for domestic trips in Indonesia. It includes a responsive search experience, simulated checkout, member accounts, saved bookings, promos, rescheduling, cancellation, and support messages.

## Current redesign — December 1, 2026

The current local app uses the warm ivory/editorial redesign, the red-white interactive aircraft mount, guarded local travel preferences, and an accessible two-flight comparison drawer. The running verification preview is [http://127.0.0.1:4173/](http://127.0.0.1:4173/). The native design authority is `/home/kiki/Prototypes/NusaWing.figcraft`; the older November 25 blue/photo-plane notes below are historical and are superseded by the December 1 implementation.

![Animated NusaWing UI preview](docs/ui-preview.svg)

The preview cycles through the design system, desktop search view, and mobile layout. The full screenshots are available in [`docs/`](docs/).

## Run locally

Requirements: Node.js 26.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run build
npm start
```

Open <http://localhost:3000> for the default local server, or use the current verification preview at <http://127.0.0.1:4173/> when it is running.

For automatic restarts during development:

```sh
npm run dev
```

Useful environment variables:

- `PORT` changes the server port.
- `DATABASE_PATH` changes the SQLite database location.
- `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` select a remote libSQL-compatible database. Both are required on Vercel and stay server-side.

## Test

```sh
npm run check
npm test
```

The API tests use a temporary SQLite database and cover authentication, sessions, booking ownership, booking changes, cancellation, support validation, and private-file access.

## Project map

| File | Purpose |
| --- | --- |
| `index.html` | Main responsive UI shell |
| `project.js` | Search, booking flow, dialogs, and client state |
| `redesign.css` | NusaWing design tokens and responsive styling |
| `server.js` | Express server, API routes, and sessions |
| `lib/database.js` | Local SQLite / remote libSQL adapter |
| `scripts/build.mjs` | Builds the public-only deployment output |
| `vercel.json` | Express hosting, build, and response-header settings |
| `tests/api.test.js` | Integration tests |
| `docs/` | Screenshots, verification notes, and design preview |
| `assets/` | Product images and attribution notes |

## Prototype scope

Flights, inventory, pricing, payments, refunds, and e-tickets are simulated. The app is intended for local academic/demo use and does not connect to airline systems, payment providers, email, or production refund services.

The production build serves compiled Tailwind CSS, pinned Lucide icons, the Three.js renderer and destination photography locally from `public/`; it does not load the former development CDNs. Account, booking and support actions require the configured backend and database.

Image licenses and credits are listed in [`assets/ATTRIBUTION.md`](assets/ATTRIBUTION.md).
