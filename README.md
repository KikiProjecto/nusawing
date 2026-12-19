# NusaWing

Explore Indonesia and book a simulated domestic flight. NusaWing is a responsive prototype with English and Indonesian interfaces.

![Animated preview of the NusaWing design system, desktop search, and mobile booking](docs/ui-preview.svg)

## Run it

Requires Node.js 26.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first run builds the local browser assets and starts the app with a local SQLite database.

## What’s included

- Search domestic routes, compare flights, and filter results.
- Try passenger details, seat selection, simulated payment, and e-tickets.
- Save bookings, view offers, and try account and support flows.
- Switch between English and Indonesian.

All flights, fares, bookings, payments, and tickets are demonstrations. No airline or payment provider is connected.

## Check the project

```sh
npm run check
npm test
```

## Configuration

`PORT` changes the server port; `DATABASE_PATH` changes the local SQLite file. For Vercel, configure both `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` as server-side environment variables. See [the deployment guide](docs/vercel-deployment.md).

## Main files

- `index.html`, `redesign.css`, and `project.js` — interface, visual system, and booking interactions.
- `assets/` — NusaWing mark, destination photography, localization, and aircraft viewer.
- `server.js` and `lib/database.js` — app server and database adapter.
- `docs/` — deployment notes, image credits, and the animated preview.
