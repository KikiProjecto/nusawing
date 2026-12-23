> **Superseded by user correction, December 23, 2026.** The Selat screen layouts were explicitly rejected. This document remains historical research, not the active visual brief. See `reference-reset.md` and the frontend `*-analysis-v2.md` reports. Do not propagate its native layout or promote the staged master.

# Selat: NusaWing design contract

Status: research synthesis and execution specification. No native or frontend redesign is claimed by this document. Date: December 23, 2026, Asia/Jakarta.

## Product and audience

Domestic Indonesian flight-booking simulation for people comparing routes, entering passenger details, trying seat/extras choices and keeping local booking records. EN and ID are equally supported. The feeling is anticipation at discovery, confidence while completing a task. Real account/booking/support persistence must not be confused with simulated flights, payments, insurance or ticket issuance.

Reading this as a place-first travel interface with an editorial landscape introduction and quiet operational forms. ENERGY 2 / RHYTHM 3 / MOTION 1. A scenic photograph creates the focal point; form hierarchy proves the actual product. This is an authorized redesign, including a new/evolved original logo. No wizard, global hook or skill installation is part of the deliverable.

## Direction decision

Use **Selat / Islands in view**, after comparing Selat, Beranda and Lintas in `reference-critique.md`. Keep the recognisable idea of a rising wing and Nusa red, but deliberately redraw and regularize its small-size silhouette rather than merely rename the Atlas asset. Use a solid one-colour mark with open negative-space channels, a natural-case Jakarta wordmark, optical-size specimens and measured clear space. Do not copy another airline's mark, the insurance shield/notch or a generic paper plane. It is an original design proposal, not a trademark-clearance claim.

Transfer the supplied reference's single scene, depth, short confident headline and framed composition. Reject the logo notch, car/insurance copy, tiny floating product selector, avatars and unsupported customer count. Avoid aircraft diagrams in the opening viewport. Existing aircraft study states remain labelled archive/design-study content rather than implying a new interactive 3D feature.

## Identity and design tokens

One action accent; sage is a context surface, not a competing action colour. Status colours carry real statuses and always have text/icon labels.

| Role | Value | Use |
| --- | --- | --- |
| Canvas | #F4F0E7 | Warm document background |
| Paper | #FFFCF5 | Opaque inputs, panels, dialogs and ticket |
| Ink | #24352E | Primary reading and high-contrast navigation |
| Muted | #555F51 | Ordinary supporting text, not opacity |
| Action | #AF352B | Primary action / active selection |
| Action hover | #922B24 | Pointer hover, no hue change |
| Action pressed | #76251F | Direct response |
| Boundary | #737D6C | Necessary control boundary |
| Separator | #D6CEC0 | Nonessential rules only |
| Context | #DDE3D6 | Selected/context region |
| Success | #356247 | Saved/confirmed status text |
| Error | #9E2F26 | Error text, with association |
| Warning / fill | #7A4B12 / #FFF2D6 | Meaningful simulation/uncertainty notice |

Native collection names are isolated as `Selat / Color`, `Selat / Space`, `Selat / Motion`, and `Selat / Radius`; preserve all old Atlas variables/styles unchanged. Web aliases may retain existing CSS custom-property names to avoid breaking generated templates, with one authoritative final palette.

Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96. Radius: 8 for controls, 12 for routine cards, 16 for grouped surfaces, 24 for scene/dialog. No generic pill on every element. Shadows only mark a dialog/popover above its background; results and cards sit on the page. No glass, glow, decorative background grid or progress-free hero motion.

Type: Bricolage Grotesque 500/600 display; Plus Jakarta Sans 400/500 body, 600 labels, 700 wordmark/amounts; IBM Plex Mono 400/500 for actual airport/flight/booking codes only. Load no fourth runtime family. Display 64/68 wide, 48/52 intermediate, 36/40 narrow; operational heading 28/36, section 24/32, body/control 16/24, supporting 14/20. Type sizes are rem-based in the web implementation; native pixel values document intended specimens. Long controls wrap or receive sufficient width; never reduce critical copy to microtype to preserve a strip. Native font report, exact file licenses and browser loading must be verified independently.

## Page anatomy

### Discovery

1. Solid compact header with wing/wordmark, three actual top-level destinations, language and account/help controls. At 320px retain a recognizable wordmark or mark, a usable language choice and account access; do not shrink targets or conceal clipping with page overflow.
2. A single inset landscape, 24px radius on wide layouts, with short heading and explanation in a reliably darkened area. Prefer placing ordinary body copy on opaque surfaces when composited contrast is uncertain. Location note and route shortcut refer to the actual selected photo/airport, without claiming the airport sits on Padar.
3. Opaque search form immediately following/visually connected to the scene, in normal flow. Visible from/to fields and a search entry in the first mobile viewport. Form may extend below the fold; no fixed full-height hero or absolute dock hiding content.
4. Useful recent/saved routes, destination inspiration and real simulated results. Do not insert testimonials, logo bars, fake scarcity, three-step marketing filler or decorative feature-card grids.
5. Short footer with working help/prototype information and a clear simulation disclosure, not four empty template columns.

Desktop max content 1280px, wide edge 32–80px according to viewport; photo roughly 440px high and allowed to grow with text. At 600–1199px route controls can form a two-column group but dates/travellers/actions wrap independently. At 320–599px use 16px gutters and full-width route/date fields, a labelled swap target and full-width search. Target height >=44px, primary form action generally 48–56px. Do not put two 44px date controls plus full long labels inside 256px merely to keep a single row.

### Results and comparison

Route/date/traveller summary first, result count/status second, matching flight rows third. Cabin and sort expose initial and changed selected state, with named button groups. Each result displays airline identity as a labelled simulated option, route/time, duration/stops, fare unit and a clear select action. No purported airline-partnership logo bar. Maintain existing filter, sort and two-flight comparison behavior. Mobile filters remain reachable and comparison never hides bottom content.

### Passenger, seats and payment

Same opaque shell, persistent route and progress, one primary action. Labels remain visible; errors explain recovery and associate with the affected input. Preserve entered values/focus across EN/ID. Review passengers, contact, itinerary, seats/extras and final amount before saving. Optional-insurance and round-trip limitations are explicit.

Seat targets remain >=44px with independent A/B/C/D/E/F columns; at the narrowest width give the inherently two-dimensional seat region its own labelled bounded scroll container and keyboard access. The surrounding form reflows. No manually spaced column-header string, no shrinking seats to pretend they fit.

Payment states distinguish selection, code applied/rejected, saving, server failure and saved record. Pending feedback survives template rerender; no duplicate POST from rapid activation. Scope disabled-seat styling only to seat controls, never every disabled checkout button. Invalid replacement promo input must not silently retain a different discount. Avoid unrelated backend changes.

### Ticket and management

Ticket is clearly marked simulation even when printed. Booking reference, PNR, dates, route, passengers, seat, status and amount agree. Native fixtures retain December 3 and December 5, 2026 as explicitly historical demonstration data, with distinct rescheduled-ticket destinations. Live app dates derive from selected state. Reschedule/cancel actions preserve identity and errors; cancellation asks for confirmation and states that no real refund is processed. Booking-load failure is not represented as an empty account.

## Content truth and action language

EN hero: “See Indonesia from a new angle.” ID: “Lihat Indonesia dari sudut baru.” EN search: “Search flights”; ID: “Cari penerbangan”. Keep operational actions literal and sentence case. Disclosure: “Booking prototype. Flights, fares and payments are simulated.” / “Prototipe pemesanan. Penerbangan, tarif, dan pembayaran adalah simulasi.” Local account/support/booking records are genuinely saved; do not imply otherwise.

No 24/7 staffed support, operating fleet, airline partnerships, secure-payment certification, instant refund, real insurance cover or live fares. Existing airline names represent simulation data only. Full bilingual state/copy inventory lives in `information-architecture.md`; existing runtime contracts live in `implementation-constraints.md`.

## Native-first execution and ownership

Preserve all six baseline pages and their original dependencies, 216 roots, 24 variables, seven text styles and 11 image members. Build isolated Selat components/tokens/pages in the same staged native master. Use MCP to construct and inspect initial identity/specimen; the documented command-script engine may propagate deterministic edits, followed by fresh MCP open, inspection and renders. Never edit archive JSON to fake native design. Reuse visible text, not stale `Label` instance properties.

Eight representative keys × four locale/device variants are the initial geometry gate; then migrate all 54 keys × four variants and remap all new controls to the new branch. Keep review-only `scrolled`/`discovery-full` states distinguished from reachable product flows. Both original and rescheduled ticket loops must survive. Full native registry: `native-design-plan.md`.

Parent owns native master, shared planning, HTML/CSS/build integration and source reconciliation. Future workers must use GPT-6.1 Sol ultra and have disjoint write sets. All source work begins only after the documented 120-minute research gate and native design gate. No framework rewrite, dependency install, deployment, publication or commit is authorized by this design task.

## Acceptance and evidence boundary

- Native: geometry, actual fonts, variables/styles/components, state wiring/content, full-size critical specimens, all-root render sweep, saved/reopened exact file and unchanged baseline semantics.
- Web: check/build/tests; EN/ID search/filter/sort/cabin/compare, auth, passengers including infant, seats/extras, promo, pending/failure/retry, save, ticket/print, bookings, reschedule/cancel, help; temporary isolated database only.
- Widths: 320, 393, 768, 1024, 1440px, plus continuous intermediate fit probes. 200% text resize and prescribed text-spacing overrides are separate cases. Long accepted input values and totals are included.
- Interaction: keyboard activation, focus visibility/order/return, modal isolation, Escape, reduced motion and runtime preference change where JS motion remains. No moving hero is needed.
- Evidence: source/native hashes, timestamps, test outputs, captures and explicit failures/limits. Contact sheets are composition evidence, not glyph or runtime proof. Headless FigCraft does not prove presenter playback, screen-reader announcements or touch hardware behavior.
- Independent bounded review of actual native and browser captures; verify findings at source, repair shared causes, rerun affected checks. No invented perfection, duration, usage or billing claim.
