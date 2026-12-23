# NusaWing frontend redesign

## Current cinematic / liquid-glass delivery — December 23, 2026

The actual root frontend now uses the staged cinematic design: Padar Island photography, warm canvas `#FFFCF6`, ink `#202A26`, Nusa red `#AD3C2B`, and one semantic material system. Previously white **menu exteriors** share semi-transparent warm frost, backdrop blur where supported, separation shadow, and a complete inset specular rim. Functional surfaces include discovery/search, results/task workspaces, account/auth, gallery, explore/help/detail, booking/e-ticket/reschedule shells, mobile navigation, and desktop/compact passenger choosers.

**Content is intentionally not all transparent.** Search fields, passenger rows, cabin controls, private account values, dense transaction panels, prices, validation, payment records and tickets retain stable opaque backing. No-support, reduced-transparency, increased-contrast, forced-colors and explicit solid-surface modes remove glass effects as appropriate; printed ticket content stays opaque.

Desktop passenger menus remain nonmodal and temporarily move the same live controls outside the frosted search parent. Compact layouts use a modal sheet. Escape, outside click, resize, and opening another dialog restore the original DOM placement; outside clicks retain their own focus. Successful logout restores focus only after the final header render and does not revive a stale identity or steal focus from a surviving dialog.

Active local fonts are **Plus Jakarta Sans** and **IBM Plex Mono Regular**. `assets/discovery.js` and `assets/profile.js` are admitted companion scripts; Tailwind scans them and the build copies them. `assets/padar-{landscape,portrait}.webp` use the existing approved **natural** media derivatives, not a new download. Older unused art/fonts are preserved in source and excluded from `public/`.

The requested native master is synchronized, freshly reopened, and protected by an exact native/token fixture. See [current delivery, evidence and limits](redesign-20261223/liquid-glass-delivery.md). The following Atlas description and screenshots are historical, not current layout or browser-verification claims.

---

## Historical Atlas direction — December 22, 2026

NusaWing now uses an editorial travel system built around the original
three-feather wing mark. It is not a letterform or an “N” monogram. The mark,
wordmark, route artwork, and aircraft illustration are shared by the runtime,
README preview, and FigCraft reference.

The visual language is intentionally open instead of box-heavy:

- parchment canvas `#E9E3D7`
- paper surface `#FFFCF5`
- island sage `#DDE3D6`
- forest ink `#24352E`
- muted forest `#555F51`
- functional boundary `#737D6C`
- Nusa red `#AF352B`
- deep red `#922B24`

Syne carries display headlines, Plus Jakarta Sans carries interface copy, and
IBM Plex Mono is reserved for airport codes and other compact travel metadata.
The route contours in `assets/nusawing-routes.svg` provide the background texture;
the hero uses `assets/nusawing-aircraft-2d.svg`. There is no
`assets/nusawing-atlas.svg` file and no WebGL aircraft dependency in the current
build.

## What changed

- `index.html` keeps the existing search, promo, booking, modal, and ticket IDs
  while applying the wing mark to the masthead, footer, auth surface, and
  generated ticket content.
- `redesign.css` defines the shared Atlas tokens, route-led hero, ruled search
  fields, editorial destination stories, responsive result rows, quiet dialogs,
  44px interaction targets, and reduced-motion behavior.
- `project.js` preserves the booking simulation and adds resilient recent-route
  and favorite-destination preferences, comparison state, focus restoration, and
  the mobile Search action that returns to the booking form and focuses origin.
- `scripts/build.mjs` copies only the current local assets and generates the
  production Tailwind stylesheet and vendored Lucide bundle.

## FigCraft reference

`NusaWing.figcraft` is the editable native reference. Its six pages now contain
10,991 serialized nodes and 216 journey roots (54 each for EN/ID × desktop/mobile),
plus nine library/design-system roots. The December 22 refinement was made through
the FigCraft 0.20.0 headless MCP server, with writes restricted to a staging folder
until native reopen and render comparison passed. The original is retained in
`NusaWing.figcraft.before-upgrade-2026-12-22.bak`.

The shared 32px wing badge is no longer cropped. Seat-column labels use one native
auto-layout component and align with every seat column. Ordinary December 3 tickets
and rescheduled December 5 tickets/print previews have separate fixture roots;
locale switches and booking return links preserve the appropriate ticket branch.
These dates are historical simulation data, not upcoming travel.

All 225 native roots were re-exported at scale 1 and compared pixel-for-pixel after
a same-name no-op save/reopen. See [native design details](figcraft-prototype.md)
and [verification](verification.md) for the exact delivered identity and limits.
Native typography remains Geist 1.800; the runtime's three-family system is
intentional, so exact cross-tool typography is not claimed.

## Run the frontend

```sh
npm ci --include=dev --ignore-scripts --omit=optional
npm run dev
```

Open `http://localhost:3000`. For an isolated preview database:

```sh
PORT=4173 DATABASE_PATH=/tmp/nusawing-preview.db node server.js
```

## Verification

The current source passes:

```sh
npm run check
npm run build
npm test
```

Earlier browser QA, before the final native/token refinement, covered desktop,
mobile, and 320px layouts; search, passenger/cabin controls, offers, empty
bookings, account dialog/Escape, language switching, and mobile Search navigation.
Those checks and saved screenshots are historical, not a fresh browser acceptance
of this revision. No browser was launched for the final continuation.

The unauthenticated `GET /api/auth/me` request returns the intentional `401` API
response on first load; the client treats it as a signed-out state.
Screen-reader testing, physical devices, 200% zoom, printer hardware, and a
complete browser/OS matrix remain outside the verified scope. See the
[current evidence and runtime limits](verification.md).
