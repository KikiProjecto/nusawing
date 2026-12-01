# NusaWing — desktop and mobile Figcraft prototype

## English / Indonesian update — December 1, 2026

The current app defaults to English, remembers an explicit EN/ID navbar choice, and localizes generated booking, account, help, validation and date copy. The aircraft has no visible rotation guide or helper toolbar; hold-drag, arrows and Home remain. The global academic notice is removed. Simulation context remains in payment/ticket flows. After scrolling, navigation uses a translucent20px backdrop blur with opaque accessibility fallbacks.

The native file now contains208 linked states across EN/ID desktop/mobile pages, including four scrolled-header states. All208 rendered; all416 language buttons and2420 prototype interactions were structurally checked. Use `artifacts/design/FINAL-QA-20261201.json` for current source identities, browser evidence and limitations. Historical screenshots/notes below predate this update.

Delivered November 25, 2026. This is a saved native Figcraft design and connected prototype, not a fallback specification. The application source was read for requirements; this task did not edit `index.html`, `project.js`, or stop the application server. Concurrent application changes by the main agent are outside this task's source verification.

## Open and review

- Native document: [NusaWing.figcraft](/home/kiki/Prototypes/NusaWing.figcraft).
- Visual overview: [review-contact-sheet.png](/home/kiki/Prototypes/NusaWing-review/review-contact-sheet.png).
- Desktop search: [D-search.png](/home/kiki/Prototypes/NusaWing-review/D-search.png), 1440 × 1024.
- Mobile search: [M-search.png](/home/kiki/Prototypes/NusaWing-review/M-search.png), 393 × 852.
- Desktop results: [D-results.png](/home/kiki/Prototypes/NusaWing-review/D-results.png).
- Mobile results: [M-results.png](/home/kiki/Prototypes/NusaWing-review/M-results.png).
- Desktop seats: [D-seats-selected.png](/home/kiki/Prototypes/NusaWing-review/D-seats-selected.png).
- Mobile seats: [M-seats-selected.png](/home/kiki/Prototypes/NusaWing-review/M-seats-selected.png).
- Desktop payment: [D-payment-promo.png](/home/kiki/Prototypes/NusaWing-review/D-payment-promo.png).
- Mobile payment: [M-payment-promo.png](/home/kiki/Prototypes/NusaWing-review/M-payment-promo.png).
- Desktop e-ticket: [D-ticket.png](/home/kiki/Prototypes/NusaWing-review/D-ticket.png).
- Mobile e-ticket: [M-ticket.png](/home/kiki/Prototypes/NusaWing-review/M-ticket.png).

Open the native file in Figcraft. Choose the **Desktop · Book a flight** or **Mobile · Book a flight** prototype starting point. Two additional starting points open booking management. PNGs are full root-frame renders, not the archive thumbnail; long content is intentionally shown at its initial scroll position.

## Actual MCP connection

The tools initially exposed to this Codex session did not include Figcraft. Inspection of configuration, with credentials excluded from output, found:

- `/home/kiki/.codex/config.toml`: `openbot_figcraft` is configured with `enabled = false`.
- `/home/kiki/.claude.json`: `figcraft` uses `/home/kiki/.local/bin/figcraft-mcp-lazy`, argument `7979`.
- The configured lazy proxy launches `/home/kiki/.local/bin/figcraft-cli.real mcp` as its headless engine and can attach to the installed Flatpak application.
- `flatpak info ai.storyteller.figcraft` confirmed installation. No listener was present on local port 7979 at discovery time.

The existing native executable was started directly as an MCP stdio server. JSON-RPC `initialize` succeeded with `serverInfo.name = figcraft`, version `0.12.1`, and protocol `2024-11-05`. `tools/list`, `inspect_document`, `create_node`, `batch`, `run_command`, `get_node`, `screenshot`, and `save_file` were used against that real server. No MCP configuration or credentials were changed. There is no remaining connection blocker.

## Coverage

The document has three pages: **00 · Design system**, **01 · Desktop · 1440 × 1024**, and **02 · Mobile · 393 × 852**. Each device page contains these same 44 root frames:

| Journey | Screen keys on each device |
| --- | --- |
| Search and selectors | `search`, `search-roundtrip`, `origin-picker`, `destination-picker`, `date-picker`, `travellers` |
| Results and details | `results`, `filters`, `results-filtered`, `results-empty`, `details`, `details-batik` |
| Authentication | `login`, `register`, `auth-error` |
| Booking and passengers | `passengers`, `passengers-error`, `seats`, `seats-selected` |
| Payment simulation | `payment`, `payment-methods`, `payment-promo`, `payment-invalid`, `payment-processing`, `payment-error`, `success` |
| Booking management | `bookings`, `bookings-empty`, `ticket`, `ticket-print`, `reschedule`, `rescheduled`, `cancel`, `cancelled` |
| Promotions | `promos`, `promo-detail`, `promo-east`, `promo-weekend`, `promo-copied` |
| Help | `help`, `help-faq`, `help-baggage`, `support`, `support-sent` |

Frame names use `Desktop / <key>` and `Mobile / <key>`. Exact IDs and destinations are in [screen-manifest.json](/home/kiki/Prototypes/NusaWing-review/screen-manifest.json).

The seat map contains all 12 rows × 6 seats, with the ten occupied seats from the source fixture. The selected example is 2A. All five source payment methods are represented. The three promo offers, nine domestic airports, passenger limits, add-on amounts, and booking management actions were derived from `index.html` and `project.js`.

## Visual system

The source's dark charcoal and gold palette is preserved: canvas `#0D0E0C`, panel `#20231D`, gold `#D6B56A`, text `#F2EEE4`, muted text `#AAA99E`. Functional borders use `#73766A` to meet contrast requirements. Status colors are semantic success and error indicators.

There are 12 color variables, 9 spacing variables, 7 named text styles, 6 reusable components, and 1,214 component instances. The components cover primary and secondary buttons, fields, and primary hover/pressed/disabled appearances. Typography uses DejaVu Sans throughout all 2,012 text layers and all 7 text styles as a locally available substitute for the application's Manrope. Headings use bold sans-serif type for a modern, formal hierarchy. No serif font families remain in the native document; exact font matching is not claimed.

Screens and content stacks use auto layout. Desktop uses a main task column and a fixed journey-summary column within 1200 px of content. Mobile uses 24 px side padding, a 59 px system safe area, fixed navigation, and fixed primary actions. Navigation transitions dissolve over 240 ms with ease-out easing.

## Final visual correction

The mobile payment total originally fell below the visible summary area. This was corrected on `payment`, `payment-promo`, and `payment-invalid`: the total now sits in a fixed 112 px action bar directly above the 48 px confirm button. The voucher example displays **Total Rp 1.227.000** and **Bayar & terbitkan e-ticket** together at 393 × 852. Summary spacing and field heights were compacted; the updated payment PNG includes all four cost rows above the fixed total.

The example arithmetic is Rp 1.200.000 base fare + Rp 132.000 simulated tax + Rp 45.000 NusaSafe − Rp 150.000 NUSAWING50 = Rp 1.227.000. These are demonstration amounts, not a live fare quote or tax statement.

Additional result cards and lower seat rows intentionally continue below the viewport. The saved native content containers have `overflow: vertical` and clipping enabled; fixed navigation and mobile primary actions stay outside the scrolling container. Static screenshots therefore show partial next cards. These are scroll affordances rather than accidentally discarded layers.

## Verification and evidence

The final native archive was reopened independently with `figcraft-cli.real info`, ZIP integrity was checked, MCP document structure was inspected, and ten root-frame PNGs were rendered. The final report records:

| Check | Result |
| --- | --- |
| Native file | 183,956 bytes; valid ZIP with native document and thumbnail |
| Pages / screen roots | 3 pages; 44 desktop + 44 mobile |
| Node count | 3,944 |
| Connected interactions | 963 |
| Incorrect screen dimensions or dangling navigation destinations | 0 |
| Interactive targets smaller than 44 × 44 | 0 |
| Containers with children lacking auto layout | 0 |
| Persisted vertical scroll containers | 88 |
| Text / panel contrast | 13.74:1 |
| Muted text / panel contrast | 6.73:1 |
| Primary text / gold contrast | 9.84:1 |
| Functional border / panel contrast | 3.43:1 |

Evidence files:

- [verification.json](/home/kiki/Prototypes/NusaWing-review/verification.json): archive hash, counts, geometry checks, contrast calculations, screenshot sizes, and starting points.
- [document-inspection.json](/home/kiki/Prototypes/NusaWing-review/document-inspection.json): real MCP `inspect_document` output.
- [native-info.txt](/home/kiki/Prototypes/NusaWing-review/native-info.txt): independent native-file reopen summary.
- [mobile-payment-geometry.json](/home/kiki/Prototypes/NusaWing-review/mobile-payment-geometry.json): inspected fixed total and confirm-button geometry; coordinates are absolute page coordinates.
- [verify-prototype.py](/home/kiki/Prototypes/NusaWing-review/verify-prototype.py): repeatable structural verification.

The PNG contact sheet and individual mobile search, payment, and results renders were visually reviewed. Structural verification covers all 88 screens; pixel review covers the ten exported representative frames. Full interactive GUI clickthrough and accessibility assistive-technology testing were not performed.

## Prototype limits

- This is a connected design prototype with scripted example states. Fields are prefilled design specimens; free-form entry, arbitrary selections, and reactive calculations are not implemented in the design file.
- Selectors demonstrate navigation while preserving the CGK → DPS, 26 November 2026 fixture. Other airport/date choices do not produce independent result sets. Return-date and passenger selections do not persist as application state across the entire prototype.
- The selected seat state demonstrates 2A. Other available-seat clicks lead to that example state. Payment-method choices return to the payment fixture displaying QRIS; independent method-specific payment screens are not simulated.
- Promo copy, account creation, payment, support submission, refund, printing, and download are represented by screens and transitions. They do not access the clipboard, authenticate, submit network requests, move funds, or generate a real ticket/PDF.
- The rescheduled screen demonstrates 28 November, while the shared e-ticket fixture still shows 26 November. Cancellation does not mutate all linked booking screens. These states are review examples, not shared persistent data.
- Processing success/failure uses explicit review controls rather than a timed backend response. Alternate failure examples are intentionally accessible from the prototype.
- Menus, details, and confirmations are dedicated device-sized frames rather than fully implemented application modals or sheets. Hover/pressed/disabled appearances are component specimens; universal interactive hover behavior is not claimed.
- Some longer content requires vertical scrolling. PNGs capture the initial viewport, not a long-page export. Typography falls back to the explicitly named locally installed fonts.

These limits concern the design prototype only; the running application's separately completed behavior and tests are not replaced by this artifact.
