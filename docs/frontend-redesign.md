# NusaWing frontend redesign

## English / Indonesian update — December 1, 2026

The current app defaults to English, remembers an explicit EN/ID navbar choice, and localizes generated booking, account, help, validation and date copy. The aircraft has no visible rotation guide or helper toolbar; hold-drag, arrows and Home remain. The global academic notice is removed. Simulation context remains in payment/ticket flows. After scrolling, navigation uses a translucent20px backdrop blur with opaque accessibility fallbacks.

The native file now contains208 linked states across EN/ID desktop/mobile pages, including four scrolled-header states. All208 rendered; all416 language buttons and2420 prototype interactions were structurally checked. Use `artifacts/design/FINAL-QA-20261201.json` for current source identities, browser evidence and limitations. Historical screenshots/notes below predate this update.

## Current implementation — December 1, 2026

This section supersedes the November 25 blue/photo-plane description below. The current app is the warm ivory editorial redesign with restrained vermilion accents, a real Nile-owned red-white WebGL aircraft mount at `#aircraft-viewer`, guarded local recent-route/favorite preferences, and an accessible max-two flight comparison drawer. The current verification preview is `http://127.0.0.1:4173/`. Native layout/state authority is `/home/kiki/Prototypes/NusaWing.figcraft`; this app owns only `/home/kiki/Projects/projectKelompok` source and docs.

- `index.html`: current search, destination, aircraft, comparison, promo, booking, and modal shell.
- `project.js`: current search/booking behavior plus resilient local preferences and comparison state.
- `redesign.css`: current ivory/ink/vermilion tokens, responsive layout, 44px targets, and reduced-motion/hover guards.
- `assets/aircraft-viewer.js`: Nile-owned 3D module; this app only provides the mount container and fallback surface.

The November 25 notes that follow are retained as historical implementation context only; claims about the blue palette, old aircraft cutout, 88 native screens, and port 3097 are not the current delivery state.

Implemented November 25, 2026. This remains an academic simulation.

## Design and structure

- `index.html`: light editorial landing page; oversized Indonesian headline; pale photographic sky, curved panels, plane cutout, floating search dock; destination stories for Bali, Labuan Bajo, and Raja Ampat through Sorong. Existing search, promo, bookings, and modal IDs are preserved.
- `redesign.css`: centralized blue `#1769D3`, ink `#152C43`, muted `#51667D`, canvas `#F4F8FC`, line `#DCE6F0`, white surfaces. The legacy utility aliases are mapped consistently for dynamically rendered booking, payment, promo, ticket, auth, and support states. Geist is preferred when installed, followed by system fonts.
- `project.js`: functional destination shortcuts and airport definitions for LBJ/SOQ, motion-aware result navigation, passenger popover Escape/outside-click handling, associated form labels, selected-state semantics, dialog focus restoration and background isolation, booking-step focus continuity, in-flight payment button state, truthful clipboard failure feedback. Booking/API calculations and persistence contract are preserved.
- `server.js`: explicit `/redesign.css` file route and `/assets` directory route; no repository-wide static serving. Existing database initialization, schema, queries, and API routes were not changed.

Airline rows and detail panels use their existing inline SVG airline marks rather than failing remote Wikimedia thumbnails. No new runtime dependency was added.

## Interaction and accessibility

Hover/press responses are immediate; view/dialog entrances use a short 220ms transition. There is no artificial loading delay or perpetual hero animation. Reduced-motion mode disables transitions, animation, and animated result scrolling. Reduced-transparency/high-contrast preferences make navigation and overlays opaque.

Native inputs retain visible labels. Icon-only passenger controls have explicit names. Dialogs lock background scrolling and mark background sections inert; Escape closes and returns focus. Seat buttons expose selection and stay 44×44px. At narrow widths, the cabin map scrolls horizontally inside its own labeled keyboard-focusable region instead of shrinking touch targets or overflowing the page.

## Verification

- `npm run check`: passed (`node --check server.js` and `node --check project.js`).
- `npm test`: passed, 1 test / 0 failures. The existing integration test covers sessions, login/logout, booking ownership, mutations, cancellation, support validation, and private file denial with an isolated temporary database.
- OpenBot browser, desktop: hero and destination images load; no document horizontal overflow; the desktop composition was inspected visually.
- OpenBot browser, 320px requested viewport (305px content width due to browser scrollbar): no document horizontal overflow in search, promo, empty bookings, auth, passenger details, seats, payment, ticket, bookings, reschedule, support, or flight detail.
- Browser exercised: Jakarta→Labuan Bajo shortcut, roundtrip toggle, passenger popover + Escape, promo tab, empty bookings, synthetic registration, passenger details, seat 2A, payment promo NUSAWING50, simulated e-ticket, persisted bookings after reload, reschedule to November 27, 2026, and support message submission. Test records exist only in the preview database.
- Verified seat button dimensions: 44×44px; horizontal scrolling confined to the cabin region. Verified `aria-pressed=true` after selection, reduced-motion animation `none`, background inert state, and focus returning to the help trigger.
- All five supplied public assets returned successfully. `/server.js`, `/nusawing.db`, and other private files remain denied by existing tests.

The browser's ordinary text typing did not correctly edit a native date field; the reschedule verification assigned its native value and dispatched change before clicking the real submit control. This was a verification-tool limitation, not a shipped input workaround.

## Preview and boundaries

Preview: `http://127.0.0.1:4173` (current verification preview; the older 3097 process note is historical)

The running preview was started with:

```sh
PORT=4173 DATABASE_PATH=/tmp/nusawing-preview.db node server.js
```

Preview logs for the current verification run: `/tmp/nusawing-preview.log`. The preview process is intentionally left running for visual review. It uses an isolated database and no user data. The user's default database was not used. No commit, publication, or deployment was performed.

## Session recovery verification

The saved Codex session was read from its latest turn back to the original request, including user steering inside large turns. During recovery, syntax checks and the integration test passed again; the saved FigCraft file was reopened through MCP and desktop/mobile renders were inspected. All 88 linked state screens rendered again and the archive, destination, flow-start, target-size, and sampled contrast checks passed. The preview page, stylesheet, script, and five image assets returned HTTP 200.

The earlier browser interaction results above come from the saved work and were not repeated during recovery. Browser/OS accessibility limitations listed below still apply.

The updated skill review identified two mobile refinements: native form fields now use 16px text at widths up to 767px, and destination-image hover scaling runs only for a fine pointer with hover and normal motion enabled. The final stylesheet parsed without errors and the preview served the exact file from disk; these refinements have not been retested on a physical iPhone.

The editable native copy is saved at `artifacts/design/NusaWing.figcraft`, identical to `/home/kiki/Prototypes/NusaWing.figcraft`. A delivery folder with previews and reports is at `/home/kiki/OpenBot/Shared/NusaWing-delivery`.

## Remaining review considerations

- Tailwind CDN and Lucide CDN dependencies are inherited and remain online dependencies. This prototype has not been verified offline; a production build should package these locally.
- Image licensing and attribution are recorded in `assets/ATTRIBUTION.md`. The aircraft cutout visibly carries ESTONIAN AIR lettering; its alt text identifies it as an illustration, not a NusaWing aircraft or partner. The local Bali photo shows a Balinese temple and the Labuan Bajo photo shows Padar Island; Raja Ampat shows its characteristic island group. The aircraft PNG is CC BY-NC 4.0, suitable for this academic prototype but not commercial use without a replacement or additional rights.
- FigCraft visual QA: `/home/kiki/Prototypes/NusaWing.figcraft` has 88 screens and 3,932 nodes; the verification script checked 860 interactions, found no missing destinations/flow starts or undersized targets, and confirmed archive integrity. Sampled text/background contrast ratios were 14.25:1, 5.55:1, and 5.25:1. Contact sheets are in `/home/kiki/Prototypes/NusaWing-review/desktop-states-overview.png` and `mobile-states-overview.png`.
- Screen-reader testing, real devices, 200% text zoom, printer hardware, and a full browser/OS matrix were not tested. Browser ticket rendering was exercised; the print/PDF dialog was not invoked.
- Existing browser-native cancel confirmation is preserved; cancellation behavior is covered by the API integration test rather than an additional browser cancellation.
