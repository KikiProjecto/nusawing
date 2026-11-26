# NusaWing

NusaWing is a local flight-booking prototype for domestic trips in Indonesia. It includes a responsive search experience, simulated checkout, member accounts, saved bookings, promos, rescheduling, cancellation, and support messages.

![Animated NusaWing UI preview](docs/ui-preview.svg)

The preview cycles through the design system, desktop search view, and mobile layout. The full screenshots are available in [`docs/`](docs/).

## Run locally

Requirements: Node.js 22.5 or newer.

```sh
npm install
npm start
```

Open <http://localhost:3000>.

For automatic restarts during development:

```sh
npm run dev
```

Useful environment variables:

- `PORT` changes the server port.
- `DATABASE_PATH` changes the SQLite database location.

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
| `server.js` | Express server, API routes, sessions, and SQLite setup |
| `tests/api.test.js` | Integration tests |
| `docs/` | Screenshots, verification notes, and design preview |
| `assets/` | Product images and attribution notes |

## Prototype scope

Flights, inventory, pricing, payments, refunds, and e-tickets are simulated. The app is intended for local academic/demo use and does not connect to airline systems, payment providers, email, or production refund services.

External Tailwind, Lucide, Google Fonts, and image resources are loaded from CDNs, so the complete visual experience requires an internet connection.

Image licenses and credits are listed in [`assets/ATTRIBUTION.md`](assets/ATTRIBUTION.md).
