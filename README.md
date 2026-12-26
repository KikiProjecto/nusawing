<p align="center">
  <img src="assets/nusawing-mark.svg" alt="NusaWing three-feather wing logo" width="80">
</p>

<h1 align="center">NusaWing</h1>

<p align="center">Many islands. One direction.</p>

NusaWing is a flight-booking prototype for exploring routes around Indonesia. Search flights, compare options, choose seats, and follow a sample booking through checkout and an e-ticket—in English or Indonesian.

Bookings, fares, payments, and tickets are simulated. The app is not connected to an airline or payment provider.

## Previews

**Desktop**

![NusaWing desktop home screen](docs/previews/nusawing-desktop.jpg)

**Mobile**

<p>
  <img src="docs/previews/nusawing-mobile.jpg" alt="NusaWing mobile home screen" width="31%">
  <img src="docs/previews/nusawing-search.jpg" alt="NusaWing mobile flight search" width="31%">
  <img src="docs/previews/nusawing-results.jpg" alt="NusaWing mobile flight results" width="31%">
</p>

## Run locally

Requires Node.js 26.

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open <http://localhost:3000>.

## Project

- `index.html`, `redesign.css`, and `project.js` — interface and booking experience
- `server.js` and `lib/` — local API and database
- `assets/` — NusaWing logo, fonts, and destination images
- `NusaWing.figcraft` — editable design prototype
- [`BRAND_GUIDELINES.md`](BRAND_GUIDELINES.md) — logo and visual identity

The app builds from the root files into `public/` with `npm run build`.
