# Selat acceptance and execution matrix

Date: December 23, 2026, Asia/Jakarta. This is a specification, not a pass report. Authority: `creative-brief.md`, the supplied concept, the preserved source/native baseline and the four bounded research reports. Parent owns native master and integration. All future delegates use GPT-6.1 Sol, ultra, with non-overlapping write sets.

## Phase boundaries

1. Close research no earlier than 03:34:44 WIB: 120 wall-clock minutes after the reliable 01:34:44 baseline. Record actual useful work and timestamp; do not equate wall-clock duration with an uninterrupted active-research measurement.
2. Native-first specimen: evolved original mark at 16/24/32/44/64px, wordmark, semantic palette, fonts, control states and representative journeys in both locales/viewports. Read back geometry and inspect actual renders before propagation.
3. Propagate native branch, not the old pages: all 54 canonical keys × four variants. Preserve original source text where instance Label metadata is stale. Save/reopen/inspect the staged artifact before promoting.
4. Implement existing HTML/CSS/JS only after the native gates. No backend rewrite, new framework, publication or deployment. Rebuild ignored `public/` deliberately.
5. Run source checks/tests and real runtime checks against a temporary local database; capture exact revision and explicit limits.

## Evidence classes

| Code | Evidence establishes | Does not establish |
| --- | --- | --- |
| N | Native readback, bindings, components, navigation graph | Real input, focus, screen-reader output, presenter playback |
| G | Font report and measured glyph/layer geometry | All-system font parity or all-language coverage |
| P | Actual full-size native/browser PNG | Dynamic focus/state behavior or unseen scroll content |
| R | Actual browser interaction, DOM and network assertion | Assistive-technology announcement or physical touch behavior |
| T | Syntax/unit/integration/build checks | Rendered design or real DOM wiring where fixtures are mocked |
| D | Save/reopen, archive/hash/pixel integrity | Independent design quality or legal trademark clearance |

## Native scope

| Case | Required observation | Evidence / state |
| --- | --- | --- |
| Baseline preservation | Original six pages, nodes/dependencies, text, images, tokens and actions remain semantically unchanged | N+D; pending |
| New identity | Visible silhouette contained at all five optical sizes; no cropped channels; inspect 1× specimens | G+P; pending |
| Palette | New isolated semantic collection; required text >=4.5:1, large text/UI boundaries >=3:1; decorative rules not used as sole control boundary | N+T+P; pending |
| Type | Bricolage display, Jakarta UI, IBM actual codes; exact native font report and no missing families | N+G+P; pending |
| Shared controls | Real primary/secondary/field/seat/navigation components; visible usage in new journeys, not only specimen board | N; pending |
| State family | Default/focus/hover/pressed/disabled/loading/error where applicable; no claimed behavior based solely on metadata | N+P; pending |
| Initial 32 roots | Search, results, passengers, seats-selected, payment-error, ticket, rescheduled, help × EN/ID × desktop/mobile | N+G+P; pending |
| Complete 216 roots | Exact canonical registry, one root per key/locale/device; new actions target new branch; review-only roots labelled | N+P; pending |
| Dates/identity | Original and rescheduled ticket/print pairs agree; December 3/5, 2026 explicitly historical fixture dates | N+P; pending |
| Locale wiring | Every switch goes to same key/device in other locale; no mixed-language default regeneration | N; pending |
| Seats | Separate A–F column labels; >=44px seats; bounded 2D region rather than whole-page overflow | N+G+P; pending |
| Final artifact | Stage, reopen, render exact master; baseline semantic comparison; native file fingerprint recorded | D; pending |

## Runtime scope

Execute both EN/ID for primary flows; combine source tests with actual browser interactions rather than asserting every permutation was exercised.

| Area | Cases and required outcomes | Evidence / state |
| --- | --- | --- |
| Entry/header | 320/393/768/1024/1440px; recognizable brand; all header controls fit; no hidden page overflow; route form entry in first 740px phone viewport | R+P; baseline measured, redesign pending |
| Search | Valid/same-airport/empty filter/round trip/date changes/swap; canonical values persist; round-trip limitation disclosed | T+R; pending |
| Travellers/cabin | Initial and changed pressed state; named groups; adult/child/infant; 44px steppers; Escape/Done focus return | T+R; pending |
| Results | Sort each way and back; filters/reset; details; compare max two; selected fares match cabin and route; no airline-partnership claims | T+R+P; pending |
| Saved/recent | Toggle/remove/empty; local storage unavailable; meaningful names and stable focus; no fictitious popularity claims | T+R; pending |
| Accounts | Login/register/failure/logout; no credentials in evidence; real persistence clearly distinct from simulated payment | T+R; pending |
| Passenger | Long names/email; infant title roundtrip; required validation; draft and focus survive locale/back/forward | T+R; pending |
| Seat/extras | 320px bounded region keyboard-scrollable; A–F alignment; occupied/selected/unselected target names; selection survives locale; optional simulated cover stated accurately | T+R+P; pending |
| Review/payment | Itinerary, dates, all passengers/contact, seats/extras and final amount visible before save; no real-payment claim | T+R+P; pending |
| Promo | Valid/invalid/minimum/destination; valid→invalid replacement does not silently retain earlier discount; canonical code preserved | T+R; pending |
| Saving | Delayed POST, repeated click, payment/promo rerender: one POST, current CTA busy/full width; failed POST recoverable with draft intact | T+R; pending |
| Load/error | Booking load failure visibly different from empty account; retry does not duplicate or hide uncertain save outcome | T+R; pending |
| Ticket/print | Simulation disclosure in print; booking code/PNR/date/route/passengers/seat/amount consistent; no fake QR/payment certification | T+R+P; pending |
| Management | Reschedule date reflected in ticket; cancel confirmation, status/error and no-real-refund explanation; no accidental destructive action | T+R; pending |
| Offers/help | Working copy/apply/FAQ/support success and failure; support records real local persistence; no 24/7-staffing claim | T+R; pending |
| Dialogs | Initial/return focus, Tab and Shift+Tab, Escape, real inert background including bottom navigation; nested modal return | T+R; pending |
| Text settings | Separate 200% text enlargement and WCAG text-spacing overrides at narrow width; no lost controls/content; long accepted values wrap | R+P; pending |
| Motion | No moving hero; reduced motion disables remaining decorative transitions; focus-search scrolling respects live preference | T+R; pending |
| Fonts/media | document.fonts loaded with intended weight; production media has checked source/rights/dimensions; no dependency on remote CDN | T+R+D; pending |
| Complete checks | npm run check; npm test (pretest rebuild expected); diff whitespace; final public/source parity; exact capture hashes/timestamps | T+D; pending |

## Baseline browser evidence (before redesign)

- Built unchanged source with the existing build; an outdated Browserslist notice was not treated as permission to update dependencies.
- Owned server: port 4173, isolated `/tmp/nusawing-selat-research-20261223.db`, never the user's persistent database.
- 1440×1000: header 72px; hero y72/h569.44; search y607.44/h253.
- 320×740: clientWidth and scrollWidth 320; search y809.56/h595; brand wordmark hidden and mark button 32px wide. No claim of a current redesigned capture.
- Console error read directly: `/api/auth/me` returns 401 in the unauthenticated baseline. This is an expected auth probe, not a diagnosed rendering error.
- Captures: `artifacts/redesign-20261223/research/baseline-web-1440.png` and `baseline-web-320.png`.

## Honest delivery limits

Headless native rendering cannot establish live FigCraft presenter playback, keyboard behavior or screen-reader output. Browser DOM checks do not establish an actual screen-reader session or physical-device interaction. An original logo proposal is not trademark clearance. The 119-link resource ledger records access attempts and excerpts, not 119 fully usable sources. No unreported token total, cost, active-research duration or all-possible-state conformance will be claimed.
