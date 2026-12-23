# NusaWing — native Atlas design and prototype

## Current native delivery — December 23, 2026

The delivered `NusaWing.figcraft` is revision **11-liquid-glass-menus**, SHA-256 `d1c658fab3871f49e4c770bf36f24fa4b7273c8f9a72ab68a5c8996cd98cf2f9`: **13 pages, 26,334 serialized nodes, 37 variables, 18 text styles and 13 image members**. It was authored and inspected through FigCraft MCP, then byte-verified into the root filename and freshly reopened from that root path.

The design adds cinematic EN/ID desktop/mobile journeys, floating gallery/tools/account overlays and matched warm-glass outlines. All six Atlas pages and all 10,991 original nodes are preserved; the only altered legacy field is an opening-flow marker. The prior root is protected under `.figcraft-mcp-output/cinematic/menu-finish/production-before/NusaWing.figcraft` and the original backup files remain untouched.

Passenger material frames **30540** and **30564** are explicitly labeled visual-only specifications; sample account flows are read-only presets, not a fabricated signed-in production session. Working inputs, authentication, bookings and live identity isolation belong to the web app. Existing transaction content remains opaque. Native render, source/VM test, and actual browser evidence are separate classes.

Current cinematic typography uses Plus Jakarta Sans and IBM Plex Mono. Fonts are not embedded; the historical Atlas pages retain their earlier typography. See [current delivery and limits](redesign-20261223/liquid-glass-delivery.md) and [the preservation receipt](../.figcraft-mcp-output/cinematic/menu-finish/native-preservation.json). The older counts and checks below apply only to their named historical revision.

---

## Historical Atlas delivery — December 22, 2026

[NusaWing.figcraft](/home/kiki/Projects/projectKelompok/NusaWing.figcraft) is the
editable native design source. This section supersedes the older November/December
prototype notes and reader-failure reports. The exact delivered hash, sizes, coverage,
and remaining limits are recorded in
[REPORT.md](../artifacts/design/atlas-delivery-20261222/REPORT.md) and
[manifest.json](../artifacts/design/atlas-delivery-20261222/manifest.json).

The work was performed through **FigCraft 0.20.0's headless MCP server**, using
JSON-RPC stdio after the live server's tool schemas were inspected. MCP writes were
limited to `.figcraft-mcp-output/`; the native original was replaced only after
verification. The previous revision is preserved as
`NusaWing.figcraft.before-upgrade-2026-12-22.bak`, SHA-256:

```text
9d6da55739c1b5a3e5f15544f966c7eb191e4af78753125fd90a8ae458d6f9ae
```

FigCraft 0.12.1's earlier `missing field name` error was a reader/schema
compatibility problem, not ZIP corruption. It does not describe this delivery's
successful 0.20.0 reopen. No desktop application was launched in this refinement.

## Design inventory

| Page | Top-level roots |
| --- | ---: |
| 05 · NusaWing / Atlas brand & components | 7 |
| 00 · Design system | 2 |
| 01 · EN · Desktop | 54 |
| 03 · ID · Desktop | 54 |
| 02 · EN · Mobile | 54 |
| 04 · ID · Mobile | 54 |

There are **10,991 serialized nodes**, **216 journey frames**, **9 library roots**,
7 text styles, 24 variables in three collections, and 11 image members. Most
journey frames are 1440 × 1024 or 393 × 852; the four `discovery-full` review
specimens are taller. Frame names use `<Desktop|Mobile> / <EN|ID> / <screen-key>`.

The 54 keys cover discovery/search/selectors, results/filters/comparison, saved
destinations, account/validation, passengers/seats, simulated payment and errors,
booking management, original and rescheduled tickets/print previews,
promotions/help/support, and three aircraft artwork views. See
[roots.json](../artifacts/design/atlas-delivery-20261222/roots.json) for every ID
and viewport.

## Shared brand and component refinements

- **32px wing badge:** full silhouette contained at x=2, y=7.49, 28 × 17.02 inside
  the 32 × 32 badge. The shared fix reaches 108 mobile-header instances, including
  the four added mobile ticket/print states. Logo targets and glyph size remain
  distinct concerns.
- **Semantic color variables:** muted text is `#555F51`; functional borders are
  `#737D6C`. Existing raw discovery text fills and the muted swatch were bound to
  the semantic variable instead of remaining detached copies. The frontend CSS
  uses these same roles; its lighter decorative separator stays separate.
- **Seat headers:** component `15178`, `Travel / Seat column headers`, is a
  304 × 20 horizontal auto-layout row of six 44px cells with 8px gaps. Its eight
  instances replace manually spaced text. Native measured centers align with
  every seat in all 12 rows in EN/ID desktop/mobile, selected and unselected states.
- **Rescheduling:** the original December 3, 2026 fixture remains intact. Four
  `ticket-rescheduled` and four `ticket-print-rescheduled` roots display December
  5, 2026. Rescheduled ticket/print/back, locale, and booking-return destinations
  stay in that branch. These are past demonstration dates as of December 22, 2026.

The Atlas palette otherwise retains parchment `#E9E3D7`, paper `#FFFCF5`, sage
`#DDE3D6`, forest ink `#24352E`, Nusa red `#AF352B`, and deep red `#922B24`.

Native text uses **Geist 1.800**, with all four saved style records resolving
exactly on this host. No fonts are embedded in the archive. The web application
bundles Syne, Plus Jakarta Sans, and IBM Plex Mono; exact native/web font matching
is not claimed.

## Native verification actually performed

- Fresh MCP open, document inspection, per-root audit, and **225/225 full-size
  native exports** at scale 1.
- Zero native `color.contrast`, `layout.text-overflow`, or `type.too-small`
  findings in the final per-root checks; no audit truncation or skipped measures.
- 14 contact sheets reviewed for composition. Full-size seat, ticket, print,
  rescheduled, header/logo, and representative discovery/payment specimens were
  reviewed separately; contact sheets do not establish small-text readability.
- All hierarchy/source/destination references valid; no hierarchy cycles or
  unreachable hierarchy nodes. **2,492 saved interactions**, **432 locale
  controls**, and eight configured starting flows checked structurally.
- **208/216 journey roots** are reachable from those starts. Four `scrolled` and
  four `discovery-full` review roots remain outside the saved navigation graph;
  no artificial links were added to inflate coverage.
- Same-name no-op save/reopen preserved semantic document data and all
  non-document ZIP member payloads. All 225 re-exported roots retained identical
  dimensions and RGBA pixels. The final copied delivery was hash-checked and
  reopened separately.

Full renders are retained in
[native-renders.zip](../artifacts/design/atlas-delivery-20261222/native-renders.zip).
The report and coverage ledger distinguish native structure, font resolution,
rendered pixels, and package integrity from runtime behavior.

## Explicit limits and unresolved review areas

- **84 clipping candidates remain:** 52 declared scroll-content frames, 28
  aircraft-art frames, and four pre-positioned scrolled snapshots. These were
  not erased by disabling clipping. Static rendering does not establish actual
  scrolling, unclipped runtime hit areas, or lower-control reachability.
- Actual prototype playback, transition timing, keyboard/focus operation,
  screen-reader behavior, reduced motion, wheel/touch scrolling, desktop-UI
  save/reopen, cross-machine font fallback, arbitrary-width reflow, and text
  enlargement were **not verified by the headless native checks**.
- This is a linked **preset simulation**, not a reactive booking application.
  Form input, arbitrary seat/date/airport choices, repeated rescheduling and
  cancellation, and global navigation do not share persistent application state.
  Leaving the tested rescheduled ticket/print/booking-return branch can return
  to another fixture. The real web application's state is separate.
- Payment, ticket, support, authentication, print/download, and clipboard
  actions are example states, not real airline/payment/provider effects.
- Some library specimens remain only partially adopted: spacing/motion bindings
  and complete typography-style adoption were not expanded as part of these
  bounded repairs. Saved metadata is not proof of live scrolling/blur behavior.
- Native design acceptance is therefore **not an assertion of complete runtime
  accessibility, interactive presenter readiness, or production readiness**.
