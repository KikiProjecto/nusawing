# NusaWing: information architecture and ID/EN copy

Prepared December 23, 2026, Asia/Jakarta. Status: source-based planning for the photo-led cinematic redesign, before native-first implementation.

This document specifies content, state boundaries, and proposed navigation. It does not change the web app, native design, tests, or existing IDs. State keys below are planning labels, not replacement DOM IDs, routes, API values, or native node IDs. The code-contract owner remains authoritative for exact wiring.

## 1. Brief, evidence, and limits

- Audience assumption: people comparing domestic Indonesian flights, including mobile users and people returning to manage a booking. No interviews, analytics, usability sessions, or market research were available for this task.
- Main job: select a route and date, compare the example options, review passenger details and costs, then save a simulated booking. A returning visitor should reach their bookings without repeating search.
- Intended feeling: the anticipation of departure, with clear practical details. Use actual Indonesian place names and photography for character, not grand claims about travel.
- Visual reading of the brief: photo-led editorial travel, energy 2 / rhythm 2 / motion 1. A short photographic introduction gives way to a quiet booking workspace. These are proposed dials, not a report of implemented motion.
- The specific cinematic reference was not supplied to this sub-agent. No claim is made about its exact composition, behavior, assets, or licensing. Translate the supplied intent, not an uninspected reference site.
- Method: local, read-only source inspection plus writing this document. No browser, native-tool call, build, server, install, external lookup, or live airline/payment interaction was performed. Historical verification notes are background, not fresh evidence.

### Source map

Line locations describe the inspected revision. Recheck them if another owner subsequently edits the source.

| Ref | Primary local evidence | What it establishes |
| --- | --- | --- |
| E1 | [index.html:18-55](/home/kiki/Projects/projectKelompok/index.html:18), [index.html:478-496](/home/kiki/Projects/projectKelompok/index.html:478) | Desktop search/promo/bookings navigation; EN/ID controls; help/account; mobile search/promo/bookings/help. |
| E2 | [index.html:64-278](/home/kiki/Projects/projectKelompok/index.html:64), [project.js:407-525](/home/kiki/Projects/projectKelompok/project.js:407) | Hero, airport/date/passenger form, trip type, quick routes, native selects/date inputs, passenger limits. |
| E3 | [index.html:280-345](/home/kiki/Projects/projectKelompok/index.html:280), [project.js:246-297](/home/kiki/Projects/projectKelompok/project.js:246) | Recent routes, saved destinations, destination photography, comparison introduction; optional browser preferences. |
| E4 | [project.js:4-127](/home/kiki/Projects/projectKelompok/project.js:4), [project.js:538-621](/home/kiki/Projects/projectKelompok/project.js:538) | Fixture airports/airlines/promos and locally generated schedules/fares. These are not live airline inventory or commercial partnerships. |
| E5 | [index.html:349-432](/home/kiki/Projects/projectKelompok/index.html:349), [project.js:696-905](/home/kiki/Projects/projectKelompok/project.js:696) | Sort/filter controls, no-match state, two-flight comparison, flight details and baggage/meal fixture copy. |
| E6 | [index.html:511-537](/home/kiki/Projects/projectKelompok/index.html:511), [project.js:910-1177](/home/kiki/Projects/projectKelompok/project.js:910) | Login-gated three-step booking; passenger fields, seats/extras, payment-method choices and price summary. |
| E7 | [project.js:1196-1326](/home/kiki/Projects/projectKelompok/project.js:1196), [server.js:130-142](/home/kiki/Projects/projectKelompok/server.js:130) | Seat selection/fallback; formula-based totals; saving via bookings API; server response marks the booking `simulation: true`. No payment gateway call appears in this flow. |
| E8 | [index.html:541-555](/home/kiki/Projects/projectKelompok/index.html:541), [project.js:1338-1465](/home/kiki/Projects/projectKelompok/project.js:1338) | Simulated ticket, print action, booking list and active/cancelled presentation. |
| E9 | [project.js:1468-1516](/home/kiki/Projects/projectKelompok/project.js:1468), [server.js:145-165](/home/kiki/Projects/projectKelompok/server.js:145) | Reschedule updates departure date; cancellation changes status. No refund calculation, refund transfer, or return-flight selection exists here. |
| E10 | [index.html:559-658](/home/kiki/Projects/projectKelompok/index.html:559), [project.js:1555-1670](/home/kiki/Projects/projectKelompok/project.js:1555), [server.js:168-173](/home/kiki/Projects/projectKelompok/server.js:168) | Login/register, help guidance, support form and saved simulation message. No staffed-help SLA or message-delivery promise is established. |
| E11 | [assets/locale.js:4-189](/home/kiki/Projects/projectKelompok/assets/locale.js:4), [assets/locale.js:191-357](/home/kiki/Projects/projectKelompok/assets/locale.js:191) | String-keyed translation catalogue, EN default, ID preference, dynamic-string patterns, date/currency conversion, selected translated attributes and browser validation messages. |
| E12 | [project.js:189-213](/home/kiki/Projects/projectKelompok/project.js:189), [project.js:353-368](/home/kiki/Projects/projectKelompok/project.js:353), [project.js:1673-1727](/home/kiki/Projects/projectKelompok/project.js:1673) | Session hydration currently collapses failures into signed-out/empty; transient toasts and existing modal/popover focus behavior. Runtime operation was not tested. |
| E13 | [README.md](/home/kiki/Projects/projectKelompok/README.md), [assets/ATTRIBUTION.md](/home/kiki/Projects/projectKelompok/assets/ATTRIBUTION.md) | Project describes itself as a simulation without connected airlines/payment providers; local asset/provenance notes. Attribution entries are not a new rights audit. |
| E14 | [docs/figcraft-prototype.md](/home/kiki/Projects/projectKelompok/docs/figcraft-prototype.md), [docs/localization-update.md](/home/kiki/Projects/projectKelompok/docs/localization-update.md) | Historical EN/ID desktop/mobile native inventory and explicit preset/runtime limitations. No native file was opened for this task. |

Inspected content identities, SHA-256:

```text
index.html        f3424e795cd8e7daf40b12801b365913ec95210d28f7c49c87e1416b1c7d57ea
assets/locale.js  aeca266eed6b7ddeb50b86b6d3945f1541406ca6d3eb40f5d75e74ce21bb605e
project.js        d64ef7e8ede2864097502e4922bc06ec31d6839ecfaa78ab27eb1a7ca0278c08
server.js         fffc4a04411241d35910e51d479854097a204e641e3f58c514ade826d9253869
```

### Read before implementation

The planning applies Avery UIUX/absolute rules/design-system guidance, antislop core/copywriting/human/mobile guidance, and the local web accessibility audit guide. Contrast and text-scaling guidance informs requirements, not a rendered accessibility verdict. Apple Dynamic Type advice is not evidence of web text-resize support. The recovered Avery absolute-rules bundle lacks its linked `references/gates.md`; its available entrypoint gates were used, and no missing reference was invented or installed.

## 2. Information architecture and hierarchy

### Persistent destinations

Retain the existing three main views and the help/account overlays. Do not create new URLs, a destinations section in navigation, a loyalty dashboard, airport-transfer products, or checkout/payment-provider routes just for the redesign.

```text
NusaWing / search home (view-search)
  Flight search (flight-search)
    Airports / dates / passengers and cabin
    Results (flight-results)
      Sort / filters / comparison (compare-drawer)
      Flight details (detail-modal)
      Account gate when signed out (auth-modal)
      Booking (booking-modal)
        1 Passenger/contact details
        2 Seats and example extras
        3 Review and payment simulation
      Saved simulation / e-ticket (eticket-modal)
        Print / save PDF with browser print
  Destination inspiration -> existing route search
  Recent routes / saved destinations -> existing route search
Offers (view-promo)
  Fixture conditions / copy code -> booking promo field
My bookings (view-bookings)
  Signed-out / loading / empty / active / cancelled / load error
  View simulated e-ticket
  Change departure date (reschedule-modal)
  Cancellation confirmation [proposed safety state]
  Cancelled result and no-refund explanation
Help (help-modal)
  Prototype guidance / saved support example / error
Account (auth-modal and auth-area)
  Log in / create account / invalid / saving / failed / signed in / log out
```

The proposed review presentation belongs inside existing booking step 3, before its final action. A separate review frame may illustrate that content in the native design, but does not imply a fourth application step. Cancellation confirmation, explicit load errors and persistent field errors are recommended additions, not existing behavior. Do not confuse proposed states with a completed app feature.

### What the eye should find

| Context | First | Second | Third |
| --- | --- | --- | --- |
| Landing | Route-search task and short headline | Photograph of a named place | Relevant inspiration or previous routes |
| Results | Route/date and comparable schedules | Fare basis and simulation context | Select, with details/compare secondary |
| Passenger entry | Current step and required fields | Example-data warning and field errors | Continue to seats |
| Seats | Selected/needed count and map legend | Available seat controls | Optional example extras and next action |
| Review | Route, dates, passenger names and total | Included/optional costs and edit controls | Explicit simulation action |
| Ticket | Simulation/not-valid-for-travel notice and booking reference | Itinerary and passengers | Print or return to bookings |
| My bookings | Status and route | Departure date and reference | View ticket, then change date, then cancel |
| Error | What did not complete | What is retained or uncertain | One safe recovery action |

One dominant action per decision area. The global account control must not compete visually with search or checkout. Repeated result rows may each have a select action; details and comparison use a lower visual emphasis.

## 3. Product truth and disclosure contract

Place the short simulation label beside search/results and booking totals, not only in the footer or help dialog. The longer explanation must be available before a person enters passenger information. Keep the disclosure in both languages, above the final simulation action, and inside the printable ticket itself.

| Placement | Indonesian | English |
| --- | --- | --- |
| Persistent short label | Prototipe akademik | Academic prototype |
| First-use/search explanation | Jadwal, tarif, kursi, pembayaran, dan tiket di sini adalah simulasi. Tidak ada transaksi dana. | Schedules, fares, seats, payments and tickets here are simulated. No money is transferred. |
| Near fare/result list | Contoh jadwal dan tarif, bukan ketersediaan maskapai saat ini. | Sample schedules and fares, not current airline availability. |
| Airline/amenities detail | Nama maskapai dan fasilitas digunakan sebagai contoh. NusaWing tidak mengonfirmasi jadwal, layanan, atau kemitraan maskapai. | Airline names and amenities are examples. NusaWing does not confirm airline schedules, services or partnerships. |
| Before passenger/account form | Gunakan data contoh dan kata sandi khusus demo. Jangan masukkan NIK, nomor paspor, atau data pembayaran asli. | Use sample details and a demo-only password. Do not enter a real ID number, passport number or payment details. |
| Seat map | Denah dan kursi terisi adalah contoh, bukan inventori maskapai. | The seat map and occupied seats are examples, not airline inventory. |
| Payment method group | Pilihan metode hanya untuk simulasi. Jangan transfer dana atau masukkan data kartu. | Payment methods are for simulation only. Do not transfer money or enter card details. |
| Final review | Simulasi ini menyimpan contoh pesanan. Tidak ada pembayaran atau pemesanan ke maskapai. | This simulation saves a sample booking. It does not make a payment or book with an airline. |
| Ticket and print, prominent | Tiket simulasi. Tidak berlaku untuk penerbangan. | Simulated ticket. Not valid for travel. |
| Cancellation/refund | Tidak ada dana yang ditagih, jadi tidak ada pengembalian dana. | No money was charged, so there is no refund. |
| Support form | Pesan disimpan untuk simulasi bantuan. Layanan ini tidak menjanjikan balasan petugas. | Messages are saved for the help simulation. This service does not promise a staff reply. |

Trust comes from visible scope, stable totals and clear outcomes, not locks, review stars, partner strips or unverifiable assurances. Do not add airline affiliations, secure-payment guarantees, certifications, user counts, ratings, real-time scarcity, automatic refunds, email delivery, WhatsApp delivery, live agents or 24/7 availability. Existing help titles, insurance benefits, airline baggage promises and active-ticket wording need correction, not amplification. [E1, E4, E6-E10]

### Non-negotiable model distinctions

1. **Round trip:** current pricing multiplies a single example flight; there is no independently selected return itinerary. Show the return date plus: ID `Tarif pulang-pergi adalah perhitungan contoh. Jadwal dan kursi penerbangan pulang belum dipilih terpisah.` / EN `The return fare is a sample calculation. Return-flight times and seats are not selected separately.` Do not render an invented return flight. [E5-E7]
2. **Fare basis:** result prices are an adult base fare, not the whole group's final price. Use `Tarif dasar per dewasa` / `Base fare per adult`; add `Biaya dan tambahan dihitung saat peninjauan.` / `Fees and extras are calculated at review.` Show round-trip basis explicitly. Label the current formula-based 11% line `Biaya simulasi` / `Simulated fees`, not a verified tax or airport levy. [E7]
3. **Cabin/amenities:** Economy, Business and First Class are demo choices, not proof a named aircraft/airline operates those cabins on a route. Keep underlying cabin values; qualify their context rather than inventing products or fare-rule entitlements. [E2, E4]
4. **Seats:** current code fills unselected seats when finalizing, not at airline check-in. Replace the check-in claim with `Kursi yang belum dipilih akan diisi otomatis saat simulasi disimpan.` / `Unselected seats will be assigned when the simulation is saved.` An infant has no separate seat in this model; write `Tanpa kursi terpisah` / `No separate seat`, not unexplained `INF`. [E6-E8]
5. **Extras:** baggage and insurance are example additions, not purchased baggage or a real insurance policy. Use `Contoh tambahan bagasi` / `Sample baggage extra` and `Contoh asuransi perjalanan` / `Sample travel insurance`, with `Tidak menerbitkan polis atau perlindungan nyata.` / `Does not issue a policy or real cover.` The current insurance default is selected; do not call it opt-in or show a no-extra total while it remains selected. Recommend deliberate opt-in, but coordinate any default change with the behavior owner. [E6-E7]
6. **Reschedule:** only the saved example departure date changes. No inventory recheck, fare difference, change fee, airline approval or return-date change is established. Do not promise free/instant airline rescheduling. [E9]
7. **Refund:** cancellation only stores `CANCELLED`. No refund-progress tracker, amount owed, banking details or refund CTA belongs in the current app. A native refund information state may explain why no refund applies, without pretending to process one. [E9]
8. **Persistence:** an API request can save sample account/contact/passenger/support data. A simulated airline action does not mean all personal data are temporary or local-only. Do not promise deletion on close, anonymity, privacy compliance or delivery to an airline. [E7, E10]

## 4. Complete screen and state inventory

Legend: **Existing** means a state/control is represented in source, not runtime-verified. **Proposed** means the redesign needs an explicit presentation or safety state. **Unavailable** means the product must explain the limit without exposing an invented action.

Every interactive state also needs default, hover where relevant, pressed, focus-visible, disabled-with-reason and selected/expanded styling. The rows below cover content changes rather than repeating those component states for each button.

### 4.1 Landing, navigation and search

| Planning key | Screen/state and content | Primary / secondary; return path | Source/status |
| --- | --- | --- | --- |
| L01 | Landing, guest or signed in; named photograph, short task headline, form and simulation label | Search flights / route inspiration; logo returns to search | Existing shell; photo-led treatment proposed. E1-E3 |
| L02 | Landing scrolled; compact identity, search access, inspiration below results priority | Search / my bookings; do not repeat a second hero | Existing search access; composition proposed. E1-E3 |
| L03 | Recent routes empty/populated; saved destinations empty/populated and save/remove acknowledgement | Reuse route / save or remove destination; return to form | Existing, browser preferences only. E3 |
| L04 | Destination selected; actual airport destination and current origin visible | Search selected route / change origin | Existing route action; descriptive copy proposed. E3 |
| L05 | Photo unavailable; retain destination name, readable title and search form on a solid fallback | Search / existing destination action | Proposed resilience state; no new data fetch needed |
| N01 | Search, offers, bookings navigation active; signed-out versus named account; EN/ID selected | Current task / help or account; keep current route/form on locale change | Existing views; preservation requirements. E1, E11 |
| S01 | Search default one-way; origin, destination, date, passenger total and cabin | Search flights / swap airports | Existing. E2 |
| S02 | Airport selection open/selected; city, airport name and IATA code; same-route correction | Select airport / cancel selection using native control behavior | Native selects existing; no custom searchable picker promised. E2 |
| S03 | Same origin/destination corrected | Continue from corrected form / choose another destination; announce actual new destination | Automatic fallback existing; announcement proposed. E4 |
| S04 | One-way departure date; return field absent | Search / change date | Existing native date input. E2 |
| S05 | Round-trip departure and return dates; date order, round-trip limitation and fare basis | Search / change trip type | Existing fields; limitation disclosure proposed. E2, E7 |
| S06 | Missing/past departure or return before departure; actual corrected date visible | Review corrected date / choose another date | Current search normalizes dates; explicit correction feedback proposed. Do not depict unimplemented hard rejection. E4 |
| S07 | Passenger/cabin panel open; adult/child/infant counts, age help and selection summary | Done / increment or decrement; restore focus to `pax-toggle` | Existing. E2 |
| S08 | Passenger minimum/maximum or infant/adult mismatch | Adjust counts / keep current counts; explain bound at control | Existing constraints: adult 1-6; child/infant 0-4; infants no more than adults. E2 |
| S09 | Search submitted; form values retained, panel closes, results become task focus | Select a result / edit search | Existing search is synchronous; no artificial loading wait. E2, E4 |

Airport copy uses `{city} ({IATA})` with `{airportName}` below or after it. Keep source names; do not translate proper names by guesswork. The Raja Ampat card must say that its flight search goes to Sorong (SOQ), not imply that SOQ is an airport on Raja Ampat or that onward transport is included. Suggested ID `Raja Ampat, melalui Sorong (SOQ)` / EN `Raja Ampat, via Sorong (SOQ)` and `Transportasi lanjutan tidak termasuk.` / `Onward transport is not included.` Avoid unsupported administrative-region claims. [E3-E4]

### 4.2 Results, fares, comparison and booking

| Planning key | Screen/state and content | Primary / secondary; return path | Source/status |
| --- | --- | --- | --- |
| R01 | Results ready, each sort selected; route/date/trip/passenger/cabin summary; local time zones; base-fare basis | Select flight / details, compare, edit search | Existing. E5 |
| R02 | Filters default/applied: airline, stops, departure-time bands and visible active choices | Return to results / reset filters; mobile disclosure should not hide result count | Existing controls; mobile grouping proposed. E5 |
| R03 | Filtered no-match; preserve search and filters, distinguish from no airline service | Reset filters / edit search | Existing no-match state. E5 |
| R04 | Comparison empty/one flight/two flights; one-item prompt, remove/clear and comparison data | Back to flights / remove or clear; selection remains on result rows | Existing. No standalone select CTA in current comparison table. E5 |
| R05 | Flight details; example timetable, airports, duration, stops, cabin, baggage/meal fixtures, no verified fare rules | Select flight / close to originating result | Existing; factual qualifiers proposed. E5 |
| R06 | Fare conditions/review disclosure | Continue with example / close to details | Proposed content within details/review, not a new fare-family selector; airline refund/change rules unavailable |
| R07 | Results genuinely unavailable or data load fails | Retry only a real failed operation / edit search | Proposed future error variant; local generator does not fetch airline inventory. Never use empty-filter copy for network failure. E4-E5 |
| B01 | Booking attempted while signed out; explain why account is requested | Log in / create account, close to selected result | Existing gate. Automatic return into booking is not implemented; preserve route and offer reselect, not a false resume promise. E6, E10 |
| B02 | Passenger/contact default, prefilled or edited; type labels and example-data warning | Continue to seats / close to results | Existing fields. E6 |
| B03 | Passenger/contact invalid; field errors, summary for long forms, retained inputs | Fix first field / return to field | Native required/email validity exists; persistent inline/summary presentation proposed. E6, E11 |
| B04 | Seats default/occupied/selected/partly selected/fully selected; selected-needed count and adult/child versus infant handling | Review booking / back to passenger details | Existing map and automatic remainder assignment; human-readable disclosures proposed. E6-E7 |
| B05 | Seat limit reached; next selection replaces earliest selected seat | Keep new selection / choose another; announce replaced and added seat | Existing replacement behavior; explanation proposed. Do not imply a disabled hard limit without changing behavior. E7 |
| B06 | Example extras none/baggage/insurance/both; checked states and recalculated cost | Review booking / back; remove optional extras | Existing choices; default insurance selected. E6-E7 |
| B07 | Passenger/itinerary/fare review before commitment; names, dates, trip basis, seats, contact, extras, promo, fee and total | Simulate booking / edit passengers, seats or extras | Proposed complete review section inside step 3; current step 3 shows payment/total, not full passenger review. E6 |
| B08 | Booking closed and reopened or Back between steps | Continue existing step if draft is retained / return to results | Back within current draft exists. Starting a fresh booking rebuilds the draft; do not promise cross-reload draft saving. E6 |

Preserve local airport time-zone labels (WIB/WITA/WIT) and distinguish elapsed duration from clock difference. If an itinerary crosses a calendar day, show its actual arrival date/day offset only when derived data supports it. Current generated arrival clock wraps without storing an arrival-day field, so an invented `+1 day` annotation or guaranteed same-day arrival is not acceptable. Do not describe generated duration/transit values as verified operating schedules. [E4-E5]

### 4.3 Payment simulation, success and ticket

| Planning key | Screen/state and content | Primary / secondary; return path | Source/status |
| --- | --- | --- | --- |
| P01 | Payment-method selection, one chosen; every method visibly part of simulation | Simulate booking / back to seats; method selection is not a payment authorization | Existing method buttons, not live QR/card/bank forms. E6-E7 |
| P02 | Promo blank/applied/unrecognized/wrong destination/minimum not met | Apply code / correct or clear input; keep current total and applied-code truth | Existing apply/errors; removal must have real behavior before depicting a removal CTA. E7 |
| P03 | Saving booking; action disabled and busy, form/draft stays stable | Wait / no duplicate submit | Existing saving guard; contextual loading text proposed. E7 |
| P04 | API explicitly rejects booking; show unsaved state without success ticket | Fix problem / return to review | Existing failure toast; persistent recoverable presentation proposed. E7 |
| P05 | Network outcome uncertain after save attempt | Check my bookings / retry only after reconciliation | Proposed safety distinction. A lost response does not prove the server failed to save; never promise safe blind retry. E7 |
| P06 | Save confirmed by server; booking reference from response, simulation success | View simulated ticket / my bookings | Existing success toast opens ticket directly; a separate success frame is illustrative, not a new required route. E7 |
| T01 | Original ticket; simulated reference/PNR, itinerary, passenger-to-seat list, simulated total/method | Print / PDF / close to bookings or originating context | Existing. Persistent not-valid-for-travel copy required inside `printable-ticket`. E8 |
| T02 | Ticket after reschedule; same booking identity with saved new departure date | Print / PDF / my bookings | Existing ticket reads saved booking; native preset consistency needs later verification. E8-E9 |
| T03 | Print-ready ticket; notice, full reference, dates and passenger details remain legible | Browser print/save / cancel browser print to original ticket | Existing `window.print()`; no automatic PDF download/email delivery. E8 |
| T04 | Ticket missing/stale/not found | Return to my bookings / reload bookings if available | Proposed graceful presentation; do not render an invented reference or empty success ticket |

Do not introduce bank-declined, payment-expired, awaiting-bank-transfer, payment-received or refund-settled statuses: no such provider lifecycle exists. A decorative barcode is not a boarding pass or machine-verifiable ticket. Label/remove it as decoration rather than suggesting it can be scanned at an airport. [E7-E8]

### 4.4 My bookings, reschedule, cancellation and refund

| Planning key | Screen/state and content | Primary / secondary; return path | Source/status |
| --- | --- | --- | --- |
| M01 | Signed out, distinct from an authenticated empty account | Log in / search flights | Explicit signed-out content proposed; current list can look empty. E8, E12 |
| M02 | Session/booking load in progress | Wait / search without account | Proposed explicit presentation of existing API hydration; no invented loading duration. E12 |
| M03 | Signed-in account has no bookings | Search flights / help | Existing empty list. E8 |
| M04 | Active example booking(s); route, saved departure, count, reference, simulated status | View ticket / change date, then cancel | Existing. Do not infer checked-in, flown or completed statuses from `CONFIRMED`. E8 |
| M05 | Booking load fails | Retry load / log in if authorization expired | Proposed distinction; current hydration hides failures. Never claim an account is empty on failed load. E12 |
| M06 | Reschedule date form; current and proposed departure, valid range, unchanged-date state | Save new date / keep current date or close | Existing date form; unchanged-date/review feedback proposed. For return trips departure cannot pass saved return date. E9 |
| M07 | Saving reschedule/saved/rejected/conflict; retain old date until accepted | View updated booking / correct date or reload latest booking | API-backed mutation existing; explicit pending/conflict presentation proposed. No invented reprice. E9 |
| M08 | Cancel confirmation with route/date/reference and irreversible demo consequence | Keep booking (safe default) / cancel simulated booking (destructive) | Proposed safety state. Current `cancelBooking` has no confirmation. E9 |
| M09 | Cancellation saving/succeeded/failed/conflicting update | Return to bookings / retry only after latest state is known | Status mutation exists; explicit saving/recovery proposed. E9 |
| M10 | Cancelled booking; status plus no-refund explanation; no enabled ticket/change/cancel controls | Search flights / help | Existing cancelled list branch. No Undo or restore endpoint. E8-E9 |
| M11 | Refund information: no charge, no money to return | Back to bookings / help | Explanatory state only, not a refund request or tracking workflow. Unavailable financial action. E9 |

### 4.5 Offers, account, help and shared failures

| Planning key | Screen/state and content | Primary / secondary; return path | Source/status |
| --- | --- | --- | --- |
| O01 | Example offer list; code, exact implemented eligibility, simulation label | Copy code / search flights | Existing fixture promotions. E4, E7 |
| O02 | Copy success or clipboard unavailable | Use code / manually select/copy code | Existing fallback. Do not announce copied on failure. E7 |
| A01 | Login/register selected, fields empty or filled; visible labels | Log in or create account / switch mode, close | Existing. No password-reset/social/guest-checkout feature established. E10 |
| A02 | Required/email/password error; duplicate registration or wrong credentials | Correct fields / switch to login when appropriate | Existing server/browser errors; inline treatment proposed. E10-E11 |
| A03 | Auth submitting/success/failure/session expired | Wait, then return to interrupted context / retry or close | Request path exists; pending and interrupted-context UX proposed. Do not claim verified email or persistent booking resume. E10, E12 |
| A04 | Signed in/log out pending/success/failure | Log out / remain in current task on failure | Existing sign-out request/cleanup; loading presentation proposed. E10 |
| H01 | Help guidance open, each topic collapsed/expanded | Read guidance / message form, close | Existing details controls; name section Prototype guidance, not popularity based on unobserved usage. E10 |
| H02 | Support form blank/typed/invalid/saving/save succeeded/save failed | Save example message / edit, close | Existing submit/save outcome; pending/inline failure presentation proposed. E10 |
| X01 | Connectivity/API unavailable, permission/session error, missing booking or stale mutation | One operation-specific recovery / help | Existing underlying errors; safe user-facing distinction proposed. E7, E9-E12 |
| X02 | Empty data versus no filtered matches versus not signed in | Action matching the actual cause / search or help | Do not reuse one empty card for these different causes |
| X03 | Reduced motion, high zoom, long text, keyboard focus, missing image/font fallback | Same task and content / same return paths | Verification requirements, not additional business states |

## 5. Concise bilingual copy specification

Use sentence case. Indonesian uses consistent, courteous `Anda` where a pronoun is needed; omit it from compact labels. English is direct, not a literal word-for-word translation. Proper names, airport/flight codes, user-entered names, email addresses and offer codes do not change language.

Tokens in braces are actual selected or computed values, not fixed marketing examples. Do not display a variable as a fact until its source state exists. Copy keys here are editorial references only; implement through the existing localization contract with no DOM-ID rename.

### 5.1 Landing, navigation and search

| Copy role | Indonesian | English |
| --- | --- | --- |
| Page title | NusaWing: simulasi penerbangan domestik | NusaWing: domestic flight simulation |
| Hero heading | Ke mana Anda berangkat? | Where are you flying? |
| Hero support | Pilih rute domestik, bandingkan contoh tarif, lalu simulasikan pemesanan. | Choose a domestic route, compare sample fares, then simulate a booking. |
| Search nav / mobile | Penerbangan / Cari | Flights / Search |
| Offers nav | Promo | Offers |
| Bookings nav / mobile | Pesanan saya / Pesanan | My bookings / Bookings |
| Help / account | Bantuan / Masuk | Help / Log in |
| Skip link | Langsung ke pencarian | Skip to flight search |
| Language accessible labels | Gunakan bahasa Indonesia / Gunakan bahasa Inggris | Use Indonesian / Use English |
| Trip type | Sekali jalan / Pulang-pergi | One-way / Round-trip |
| Origin / destination | Dari / Ke | From / To |
| Airport secondary line | {airportName} | {airportName} |
| Swap accessible label | Tukar bandara asal dan tujuan | Swap origin and destination airports |
| Departure / return | Tanggal berangkat / Tanggal pulang | Departure date / Return date |
| Passenger trigger | Penumpang dan kabin | Passengers and cabin |
| Counts | {count} penumpang | {count} passenger / {count} passengers |
| Passenger categories | Dewasa / Anak / Bayi | Adult / Child / Infant |
| Age helper | 12 tahun ke atas / 2-11 tahun / Di bawah 2 tahun | Ages 12 and over / Ages 2-11 / Under 2 years |
| Infant helper | Maksimal satu bayi per dewasa dalam simulasi ini. Bayi tidak mendapat kursi terpisah. | This simulation allows one infant per adult. Infants do not have separate seats. |
| Cabin choices | Ekonomi / Bisnis / First Class | Economy / Business / First Class |
| Cabin qualifier | Pilihan kabin untuk simulasi. | Cabin choices for simulation. |
| Counter accessible labels | Tambah {category} / Kurangi {category} | Add {category} / Remove {category} |
| Done / search | Selesai / Cari penerbangan | Done / Search flights |
| Recent routes heading / empty | Rute terakhir / Belum ada rute terakhir. Mulai dari pencarian. | Recent routes / No recent routes yet. Start with a search. |
| Saved destinations heading / empty | Destinasi tersimpan / Belum ada destinasi tersimpan. | Saved destinations / No saved destinations yet. |
| Save/remove destination | Simpan {destination} / Hapus {destination} dari daftar | Save {destination} / Remove {destination} from saved destinations |
| Save/remove success | {destination} disimpan. / {destination} dihapus dari daftar. | {destination} saved. / {destination} removed from saved destinations. |
| Inspiration heading | Tujuan untuk dipertimbangkan | Places to consider |
| Destination CTA | Cari penerbangan ke {destination} | Search flights to {destination} |
| Route chosen feedback | Rute diperbarui: {origin} ke {destination}. | Route updated: {origin} to {destination}. |

The heading and place names carry the voice. Do not add interchangeable travel slogans such as “unforgettable journeys,” “hidden paradise,” “without limits,” or “find your rhythm.” Avoid calling locations untouched, pristine or undiscovered. A photograph caption may name the verified place and the search airport; do not invent activities, weather, transfer durations or photographer identities. Preserve existing attribution records and verify any new image separately. [E3, E13]

### 5.2 Results, fare detail, passengers and seats

| Copy role | Indonesian | English |
| --- | --- | --- |
| Results heading | Pilih contoh penerbangan | Choose a sample flight |
| Results summary | {origin} ke {destination} · {departureDate} · {passengerCount} penumpang | {origin} to {destination} · {departureDate} · {passengerCount} passengers |
| Result count | {count} pilihan sesuai filter | {count} option matches your filters / {count} options match your filters |
| Sort labels | Urutkan / Tarif terendah / Berangkat paling awal / Durasi tersingkat | Sort / Lowest fare / Earliest departure / Shortest duration |
| Filter / reset | Filter penerbangan / Reset filter | Flight filters / Reset filters |
| Filter groups | Maskapai / Transit / Waktu berangkat | Airlines / Stops / Departure time |
| Non-stop / stop | Langsung / 1 transit di {city} | Non-stop / 1 stop in {city} |
| Result action | Pilih penerbangan | Select flight |
| Secondary actions | Detail penerbangan / Bandingkan | Flight details / Compare |
| Comparison heading | Bandingkan penerbangan ({selected}/2) | Compare flights ({selected}/2) |
| Comparison one selected | Pilih satu penerbangan lagi untuk membandingkan. | Select one more flight to compare. |
| Remove / clear / back | Hapus {flightNumber} / Hapus perbandingan / Kembali ke hasil | Remove {flightNumber} / Clear comparison / Back to results |
| Details title | Detail penerbangan simulasi | Simulated flight details |
| Baggage / meal | Contoh bagasi / Contoh layanan makan | Sample baggage / Sample meal service |
| Fare disclosure heading | Tentang tarif contoh ini | About this sample fare |
| Fare-rule limit | Simulasi ini tidak memuat ketentuan perubahan atau pengembalian dana dari maskapai. | This simulation does not include airline change or refund rules. |
| Booking header / steps | Pemesanan simulasi / Data penumpang / Kursi dan tambahan / Tinjau dan simulasi | Simulated booking / Passenger details / Seats and extras / Review and simulate |
| Contact heading | Data pemesan | Contact details |
| Contact fields | Nama pemesan / Email / Nomor ponsel | Contact name / Email / Mobile number |
| Passenger section | Penumpang {number}: {category} | Passenger {number}: {category} |
| Passenger fields | Sapaan / Nama sesuai identitas / Nomor identitas contoh | Title / Name as shown on ID / Sample ID number |
| Name helper | Gunakan nama contoh tanpa gelar. | Use a sample name without a title. |
| ID helper | Data contoh saja. Jangan masukkan NIK atau nomor paspor asli. | Sample data only. Do not enter a real ID or passport number. |
| Continue | Lanjut ke kursi | Continue to seats |
| Seat heading | Pilih kursi contoh | Choose sample seats |
| Seat count / legend | {selected} dari {needed} kursi dipilih / Tersedia / Dipilih / Terisi | {selected} of {needed} seats selected / Available / Selected / Occupied |
| Seat accessible name | Kursi {seat}: {status} | Seat {seat}: {status} |
| Front / map region | Depan pesawat / Denah kursi simulasi | Front of aircraft / Simulated seat map |
| Seat selected / replacement | Kursi {seat} dipilih. / Kursi {removed} diganti dengan {added}. | Seat {seat} selected. / Seat {removed} replaced with {added}. |
| Extras heading | Tambahan contoh, opsional | Optional sample extras |
| Review / back | Tinjau pemesanan / Kembali ke data penumpang | Review booking / Back to passenger details |
| Review headings | Periksa penumpang dan rute / Rincian biaya simulasi | Check passengers and route / Simulated cost breakdown |
| Review edits | Ubah data penumpang / Ubah kursi dan tambahan | Edit passenger details / Edit seats and extras |

Do not claim a 16-digit format applies to passports or that all input identities are verified. Current fields require a value, not real-world document validation. Keep any title/category choices aligned with the stored values; no fabricated DOB/age verification is implied. Use examples, not real passenger identities, in native specimens. [E6]

### 5.3 Review, payment, confirmation, ticket and bookings

| Copy role | Indonesian | English |
| --- | --- | --- |
| Payment methods heading | Metode pembayaran contoh | Sample payment methods |
| Method display labels | QRIS (simulasi) / Virtual Account Mandiri (simulasi) / Virtual Account BCA (simulasi) / Kartu kredit atau debit (simulasi) / GoPay atau dompet digital (simulasi) | QRIS (simulation) / Mandiri virtual account (simulation) / BCA virtual account (simulation) / Credit or debit card (simulation) / GoPay or e-wallet (simulation) |
| Promo field / apply | Kode promo contoh / Terapkan kode | Sample offer code / Apply code |
| Promo applied | Kode {code} diterapkan. Potongan simulasi {amount}. | Code {code} applied. Simulated discount: {amount}. |
| Cost rows | Tarif dasar / Biaya simulasi / Tambahan contoh / Potongan contoh / Total simulasi | Base fare / Simulated fees / Sample extras / Sample discount / Simulated total |
| Fare scope | Untuk {passengerCount} penumpang · {tripType} | For {passengerCount} passengers · {tripType} |
| Final primary | Simulasikan pemesanan | Simulate booking |
| Back to seats | Kembali ke kursi dan tambahan | Back to seats and extras |
| Saving | Menyimpan pesanan simulasi... | Saving simulated booking... |
| Success heading | Pesanan simulasi tersimpan | Simulated booking saved |
| Success support | Kode contoh: {bookingCode}. Tidak ada pembayaran atau tiket maskapai yang diterbitkan. | Sample reference: {bookingCode}. No payment was made and no airline ticket was issued. |
| Ticket action | Lihat tiket simulasi | View simulated ticket |
| Ticket title | Tiket simulasi NusaWing | NusaWing simulated ticket |
| Reference labels | Kode pesanan simulasi / PNR contoh | Simulation booking reference / Sample PNR |
| Ticket passenger heading | Penumpang dan kursi contoh | Passengers and sample seats |
| Print action | Cetak / simpan PDF | Print / save PDF |
| Return action | Kembali ke pesanan | Back to my bookings |
| Bookings heading | Pesanan simulasi saya | My simulated bookings |
| Signed-out bookings | Masuk untuk melihat pesanan simulasi Anda. | Log in to view your simulated bookings. |
| Booking load | Memuat pesanan simulasi... | Loading simulated bookings... |
| Bookings empty | Belum ada pesanan simulasi. Cari penerbangan untuk membuat contoh pesanan. | No simulated bookings yet. Search flights to create a sample booking. |
| Active / cancelled status | Simulasi tersimpan / Simulasi dibatalkan | Simulation saved / Simulation cancelled |
| Change action | Ubah tanggal | Change date |
| Reschedule heading | Ubah tanggal simulasi | Change simulated date |
| Current / new date | Tanggal saat ini / Tanggal berangkat baru | Current date / New departure date |
| Reschedule limit | Perubahan ini hanya mengubah tanggal pesanan contoh, bukan jadwal maskapai. | This changes only the sample booking date, not an airline schedule. |
| Save date / saving | Simpan tanggal baru / Menyimpan tanggal... | Save new date / Saving date... |
| Date saved | Tanggal untuk {bookingCode} diubah menjadi {departureDate}. | Date for {bookingCode} changed to {departureDate}. |
| Cancel entry | Batalkan simulasi | Cancel simulation |
| Cancel confirmation | Batalkan pesanan simulasi ini? | Cancel this simulated booking? |
| Cancel consequence | Pesanan {bookingCode} akan ditandai dibatalkan dan tidak dapat diubah lagi. Tidak ada transaksi dana. | Booking {bookingCode} will be marked cancelled and cannot be changed again. No money is transferred. |
| Confirmation choices | Tetap simpan pesanan / Batalkan pesanan simulasi | Keep booking / Cancel simulated booking |
| Cancel saving / result | Membatalkan simulasi... / Pesanan simulasi dibatalkan. | Cancelling simulation... / Simulated booking cancelled. |
| Refund heading | Tentang pengembalian dana | About refunds |
| Refund explanation | Simulasi ini tidak menagih dana. Pembatalan tidak memulai pengembalian dana. | This simulation does not charge money. Cancelling does not start a refund. |
| New search action | Cari penerbangan lain | Search other flights |

Render these method labels without changing stored payment-method values. The same rule applies to display labels for `CONFIRMED`/`CANCELLED`, trip types and cabin values: change presentation, not state contracts. Never label a saved simulation as a confirmed airline reservation. [E6-E9]

### 5.4 Offers and exact conditions

Present these as examples. Do not add expiration dates, countdowns, “limited,” “most popular,” or customer demand claims. The source's promo-code names are identifiers, not evidence of their literal advertised benefit or time window. [E4, E7]

| Code | Indonesian display/conditions | English display/conditions |
| --- | --- | --- |
| `NUSAWING50` | Contoh potongan Rp 150.000. Minimum subtotal simulasi Rp 1.000.000 sebelum diskon. | Sample Rp 150,000 discount. Minimum simulated subtotal Rp 1,000,000 before discount. |
| `TERBANG12` | Contoh potongan 12%, maksimal Rp 300.000. Minimum subtotal simulasi Rp 800.000 sebelum diskon. Tujuan Ambon, Makassar, atau Jayapura. | Sample 12% discount, capped at Rp 300,000. Minimum simulated subtotal Rp 800,000 before discount. Destination: Ambon, Makassar or Jayapura. |
| `HEMATWEEKEND` | Contoh potongan Rp 85.000 tanpa minimum subtotal. | Sample Rp 85,000 discount with no minimum subtotal. |

In the current calculation, the eligibility subtotal includes base fare, simulated fees and selected extras before discount. Explain that basis in offer terms. Do not say cashback: the code subtracts a flat amount. Do not claim weekend-only or Economy/Business-only eligibility for `HEMATWEEKEND`: those checks are absent. Do not say expired for an unknown code: there is no expiry field/check in this flow. If eligibility behavior changes, re-review the copy against the actual implementation first.

Actions/statuses: ID `Salin kode`, `Kode {code} disalin.`, `Penyalinan otomatis tidak tersedia. Salin {code} secara manual.` / EN `Copy code`, `Code {code} copied.`, `Automatic copying is unavailable. Copy {code} manually.`

### 5.5 Account and help

| Copy role | Indonesian | English |
| --- | --- | --- |
| Login / registration heading | Masuk ke NusaWing / Buat akun demo | Log in to NusaWing / Create a demo account |
| Account explanation | Akun digunakan untuk menyimpan contoh pesanan. Gunakan data contoh dan kata sandi khusus demo. | Your account stores sample bookings. Use sample details and a demo-only password. |
| Auth tabs/actions | Masuk / Buat akun | Log in / Create account |
| Account fields | Nama lengkap / Email / Nomor ponsel (opsional) / Kata sandi | Full name / Email / Mobile number (optional) / Password |
| Password helper | Minimal 6 karakter. Jangan gunakan kata sandi akun lain. | At least 6 characters. Do not reuse another account's password. |
| Auth wait | Memproses akun... | Processing account... |
| Booking auth gate | Masuk untuk menyimpan contoh pesanan. Pencarian tetap tersedia tanpa akun. | Log in to save a sample booking. Search is available without an account. |
| After login, no auto-resume | Anda sudah masuk. Pilih kembali penerbangan untuk melanjutkan. | You are logged in. Select your flight again to continue. |
| Logout / success | Keluar / Anda sudah keluar. | Log out / You are logged out. |
| Help heading / topics | Bantuan NusaWing / Panduan prototipe | NusaWing help / Prototype guidance |
| Guidance: simulation | Apakah tiket ini dapat digunakan untuk terbang? Tidak. Semua tiket di sini adalah contoh dan tidak berlaku untuk penerbangan. | Can I use this ticket to fly? No. All tickets here are examples and are not valid for travel. |
| Guidance: baggage | Apakah bagasi benar-benar dipesan? Tidak. Informasi bagasi dan tambahannya hanya contoh. | Is baggage actually booked? No. Baggage information and extras are examples only. |
| Guidance: date change | Bagaimana mengubah tanggal? Buka Pesanan saya, pilih pesanan simulasi yang belum dibatalkan, lalu pilih Ubah tanggal. | How do I change a date? Open My bookings, choose a simulated booking that has not been cancelled, then choose Change date. |
| Guidance: offer | Bagaimana memakai kode? Salin kode dari Promo, lalu terapkan saat meninjau pemesanan. | How do I use a code? Copy a code from Offers, then apply it when reviewing your booking. |
| Support heading | Simulasi pesan bantuan | Simulated help message |
| Support fields | Kode pesanan (opsional) / Pesan | Booking reference (optional) / Message |
| Message helper | Jelaskan kendala dengan data contoh. Jangan kirim kata sandi, NIK, atau data pembayaran. | Describe the issue using sample details. Do not send passwords, ID numbers or payment details. |
| Support action / wait | Simpan pesan contoh / Menyimpan pesan... | Save sample message / Saving message... |
| Support saved | Pesan contoh tersimpan. Ini bukan konfirmasi pengiriman kepada petugas. | Sample message saved. This does not confirm delivery to a staff member. |
| Close accessible label | Tutup {dialogName} | Close {dialogName} |

No verified phone/email, live chat, human reply time, recovery email, OTP or password reset is established by these sources. Omit unsupported contact channels and recovery CTAs rather than making inactive controls. Retain Help in the same discoverable place; never make signing in a prerequisite for reading the simulation explanation. [E10]

### 5.6 Errors, empty and loading copy

Show field errors beside their controls and associate them programmatically. Use a persistent form-level message for failures requiring action; a short-lived toast may duplicate it, not replace it. Never clear a form after failed submission. Translate the visible and assistive versions together. [E11-E12]

| State / recovery | Indonesian | English |
| --- | --- | --- |
| Required field | Isi {fieldLabel}. | Enter {fieldLabel}. |
| Invalid email | Masukkan alamat email yang valid. | Enter a valid email address. |
| Password below minimum | Gunakan kata sandi minimal 6 karakter. | Use a password with at least 6 characters. |
| Invalid login | Email atau kata sandi tidak cocok. Periksa keduanya, lalu coba lagi. | Email or password does not match. Check both and try again. |
| Email already registered | Email ini sudah terdaftar. Masuk dengan akun tersebut atau gunakan email contoh lain. | This email is already registered. Log in with that account or use another sample email. |
| Session expired | Sesi berakhir. Masuk lagi sebelum menyimpan perubahan. | Your session ended. Log in again before saving changes. |
| Same-airport correction | Bandara asal dan tujuan harus berbeda. Tujuan diubah menjadi {destination}. | Origin and destination must differ. Destination changed to {destination}. |
| Corrected date | Tanggal diperbarui menjadi {date}. Periksa sebelum melanjutkan. | Date updated to {date}. Check it before continuing. |
| Adult lower/upper limit | Pilih 1-6 dewasa untuk simulasi ini. | Choose 1-6 adults for this simulation. |
| Child/infant upper limit | Maksimal 4 {category} untuk simulasi ini. | This simulation allows up to 4 {category}. |
| Infant/adult mismatch | Jumlah bayi tidak boleh melebihi jumlah dewasa. | The number of infants cannot exceed the number of adults. |
| No filtered result | Tidak ada contoh penerbangan yang sesuai filter. Reset filter atau ubah pencarian. | No sample flights match your filters. Reset filters or change your search. |
| Comparison full | Perbandingan sudah memuat dua penerbangan. Hapus salah satu untuk menggantinya. | Comparison already has two flights. Remove one to replace it. |
| Unknown offer code | Kode tidak dikenali. Periksa kode lalu coba lagi. | Code not recognized. Check the code and try again. |
| Offer minimum | Kode ini memerlukan subtotal simulasi minimal {amount}. | This code needs a simulated subtotal of at least {amount}. |
| Offer destination | Kode ini hanya berlaku untuk contoh tujuan Ambon, Makassar, atau Jayapura. | This code applies only to sample destinations Ambon, Makassar or Jayapura. |
| Explicit rejected save | Pesanan belum tersimpan. {reason} Periksa data sebelum mencoba lagi. | Booking not saved. {reason} Check the details before trying again. |
| Unknown save outcome | Status penyimpanan belum pasti. Periksa Pesanan saya sebelum mencoba lagi. | Save status is uncertain. Check My bookings before trying again. |
| Booking load failure | Pesanan belum dapat dimuat. Coba muat lagi; daftar ini belum tentu kosong. | Bookings could not be loaded. Try loading again; your list may not be empty. |
| Reschedule invalid date | Pilih tanggal yang tidak lampau dan tidak melewati tanggal pulang. | Choose a date that is not in the past or after the return date. |
| Reschedule failure | Tanggal belum diubah. {reason} Periksa pesanan sebelum mencoba lagi. | Date not changed. {reason} Check the booking before trying again. |
| Cancelled-booking conflict | Pesanan ini sudah dibatalkan dan tidak dapat diubah. | This booking has been cancelled and cannot be changed. |
| Mutation state uncertain | Status perubahan belum pasti. Muat pesanan terbaru sebelum mencoba lagi. | Update status is uncertain. Load the latest booking before trying again. |
| Missing booking | Pesanan tidak ditemukan. Kembali ke Pesanan saya. | Booking not found. Return to My bookings. |
| Support error | Pesan belum tersimpan. Periksa koneksi lalu coba lagi. | Message not saved. Check your connection and try again. |
| Generic connectivity error | Tidak dapat terhubung. Periksa koneksi lalu coba lagi. | Unable to connect. Check your connection and try again. |
| Recovery action labels | Muat lagi / Periksa pesanan / Kembali ke pencarian / Masuk lagi | Reload / Check bookings / Back to search / Log in again |

Select copy from known outcomes. For an uncertain reschedule/cancellation/support response, use uncertain-state language instead of asserting no write occurred. For one-way rescheduling, omit the return-date clause. A server-origin denial or malformed request needs a neutral operation failure, not instructions to weaken browser/security settings. Do not expose raw stack traces, SQL, request credentials, or untranslated technical endpoint names. No fabricated “back online in five minutes” estimate.

## 6. Original voice and cinematic restraint

NusaWing should sound like someone helping a person prepare for departure: place first, practical next, with enough warmth to avoid bureaucratic form copy. Use `berangkat`, `pulang`, `tujuan`, `tanggal`, `kursi`, and `pesanan` consistently. Do not rotate synonyms for variety. `My bookings` is the EN term everywhere, rather than switching among tickets, orders, trips and reservations for the same view.

Photography can evoke the place; transaction copy must describe the exact operation. Keep one dominant photograph on discovery, accurate place captions and the existing original wing identity unless the brand owner directs a change. A cropped coastline does not justify sea-blue buttons everywhere, ornamental route telemetry, airport-code-only labels or an invented NusaWing aircraft fleet. Keep place/city names readable alongside codes. Detailed photo, color and type specifications belong to the visual owner.

Do not retain a “network size” hero statistic as public trust proof. Although fixture counts can be computed, they do not establish airline coverage. If needed inside documentation, say `Bandara dalam data contoh` / `Airports in the sample data`; do not promote fixture counts, fake scarcity or rendered seat occupancy as demand. Remove unsupported `TERLARIS` popularity and `24/7` service claims. The content-led alternative is a useful route/date form, a visible cost explanation and a correct return path. [E1, E4, E10]

## 7. Mobile priorities, accessibility and translation resilience

These are implementation/native-spec acceptance requirements, not completed test results.

### Mobile content order and actions

1. Compact brand/header with labelled language/account access, then task heading, short simulation label and the search form. Do not force a full-viewport film/poster before search.
2. Stack origin/destination with a distinct swap control; dates form a second group; passengers/cabin and a full-width search action follow. Keep visible field labels when populated.
3. On results, put route/date summary and Edit search access above options; collapse filters only behind a labelled reachable control with active choices/count. Do not force a person to scroll a full filter sidebar before the first result.
4. Reflow comparison into labelled stacked flights or a contained accessible table. Do not make the whole page pan horizontally or hide one flight behind an undiscoverable swipe.
5. A passenger editor and review use one vertical reading order. Do not hide passenger identity or simulation disclosure in a collapsed total-only footer.
6. Seats need separate touch targets and a textual legend. If six seats plus aisle cannot fit at the chosen target size, contain scrolling in a labelled seat-map region; do not shrink the seat targets or clip the outer columns. Selected count and next action remain outside that region.
7. Use one bottom action zone during booking, not stacked global nav, compare drawer and checkout footer. Reserve real content/safe-area/keyboard space; no button or error can sit under fixed chrome. Keep a help escape path.
8. Ticket and print have a single readable column when narrow. Preserve full references, names and dates, then actions. On cancellation, the safe keep-booking choice comes before the destructive action.

### Interaction and accessibility requirements

- Minimum design target: 44 by 44 CSS pixels with separation, including seat buttons, counters, compare removal, language, close, print and logout controls. A larger invisible hit area must not overlap its neighbor. The current seat-button template is 32 by 32; this is a source-identified repair requirement, not a measured rendered finding. [E7]
- All functions work by keyboard and touch; no hover-only details, drag-only seat selection, decorative play control or auto-advancing photo carousel. Keep native select/date semantics unless a separately specified accessible replacement is justified.
- Dialogs receive focus, keep modal background inactive, close with Escape, and return focus to the actual initiating control or a stable heading if that control was re-rendered. Existing modal code is evidence of intent, not runtime proof. [E12]
- Keep logical headings, visible labels, label-matching accessible names, skip search link, current navigation state, selected method/cabin, expanded passenger control and labelled counter buttons. Do not use color as the only selection/error/booking status signal.
- Announce compact result counts, seat changes and save outcomes, not an entire re-rendered result list. Busy messages identify the operation. An error needing a decision remains visible rather than disappearing with the current toast timeout. [E5, E7, E12]
- Associate field helper/error text with its input. On invalid submit, retain data and focus the first invalid field or an actionable summary. Avoid duplicate entry when moving between steps. Allow paste/password managers; do not depict unsupported auth alternatives.
- Body/helper/error text needs verified normal-text contrast; use 4.5:1 as the default text gate and 3:1 for meaningful non-text controls/focus indicators. Check photo text at the worst background in every approved crop; use a measured scrim or separate solid text block. A scrim opacity alone is not proof of contrast.
- Reflow at 320 CSS pixels and 200% text size; also examine 400% browser reflow and increased text spacing. No fixed-height passenger/error/disclosure container or forced one-line critical label. Contained seat-map/table scrolling is distinct from page overflow.
- Respect reduced motion. A cinematic image does not require parallax, autoplay media, slow reveal delays or hiding search behind an animation. If media is unavailable, the complete task still works.
- A full screen-reader, physical keyboard/mobile keyboard, focus-obscured, high-contrast and arbitrary-width pass remains necessary later. Do not infer accessibility certification from native preset exports or this document.

### EN/ID expansion and layout risks

| Surface | Risk observed or anticipated | Required content/layout decision |
| --- | --- | --- |
| Localized source catalogue | Translation keys are literal source strings; new wording can fall through unchanged | Update both canonical copy and matching catalogue/pattern entries together; preserve IDs and enum values. Test generated strings, not just static headings. E11 |
| Split hero/labels | Translation happens per text node; forced line breaks and partial phrases can produce awkward grammar or mixed languages | Treat the new headline as a complete translatable phrase. Let its container wrap naturally; do not hard-code matching EN/ID line counts. |
| Navigation/counts | `Pesanan saya` and dynamic counts compete with account/language on narrow headers | Use the documented short mobile labels, retain complete accessible names, and let signed-in identity yield space before nav labels. Do not abbreviate a critical action to an unexplained icon. |
| Long action labels | `Batalkan pesanan simulasi`, `Kembali ke data penumpang` and payment labels need more width than short EN actions | Allow wrapping/full-width stacking and content-driven height; no smaller font or removed simulation qualifier as a fit fix. |
| Airport options | `{city} ({IATA}) - {airportName}` can be long; native selects do not guarantee multi-line options | Preserve the complete accessible option and show selected airport detail beside/below the closed field if needed. A custom picker would need its own contract, not a cosmetic rename. E2 |
| Passenger title/name/identity | Names and booking codes are not prose; translating user data would corrupt identity | Protect user-entered values consistently. Keep full names in review/ticket; permit long and single-word names without imposed Western first/last-name structure. Do not apply translation patterns to email/IDs/codes. |
| Plurals/categories | English needs passenger/passengers, seat/seats and adult/adults; raw category concatenation is unsafe | Translate a whole sentence for each count, including zero/one/many; ID can use an unchanged noun. Keep sentence-specific capitalization. |
| Dates | Browser date controls differ; format tokens and comma order differ; old native fixtures are past dates | Keep storage date values unchanged; localize display through the existing locale approach. Use a coherent, labelled example fixture, not a promise of present inventory; do not reuse historical dates as currently bookable. E11, E14 |
| Money | ID uses Rp 1.000.000 and EN Rp 1,000,000; variable price/discount width changes | Keep IDR in both languages, align numbers, wrap the label not the amount, and never turn a formatted string back into a different business value. E11 |
| Return-trip detail | A compact `(PP)` or `return` marker can look like a complete two-flight itinerary | Use the full limitation from section 3 in both languages. Native frames must not fabricate return times/seats. |
| Titles/metadata/accessibility | Visible text can translate while alt/title/aria/error strings remain stale | Include page title/meta, field validation, close names, image alt, time units, empty/loading/error messages and generated ticket text in the locale pass. E11 |
| Locale switching mid-flow | Rerendering could erase inputs, reset filters, drop a selected flight or jump to another ticket fixture | Preserve current screen, selected object/reference, step, form data and focus. Document any native preset limit; do not claim reactive state persistence from a locale link alone. E11, E14 |
| Print | Hidden modal chrome can remove the only simulation warning; long names can spill over a cut line | Put warning and full identity inside printable content, repeat as needed across pages, and check both languages in the actual print layout. E8 |

Use representative stress content: the longest source airport option, a long multiword sample name, a single-word name, the longest supported passenger count, round trip, all extras, a long actionable error, a long booking reference and both currencies' separators. These are test specimens, not real customers or observed usage statistics. Do not adopt a universal translation-expansion percentage as a measured fact.

## 8. Implementation handoff and acceptance boundary

### Preserve

Keep existing search/nav/modal/booking/input IDs and underlying data values. Examples include `view-search`, `view-promo`, `view-bookings`, `flight-search`, `origin-select`, `dest-select`, `depart-date`, `return-date`, `pax-toggle`, `pax-popover`, `flight-results`, `flight-list-container`, `compare-drawer`, `detail-modal`, `booking-modal`, `booking-modal-body`, `step-ind-1` through `step-ind-3`, `auth-modal`, `help-modal`, `eticket-modal`, `printable-ticket`, `reschedule-modal` and generated contact/passenger field IDs. This is a reference list, not the exhaustive contract inventory owned by the other worker.

Native frames can show content variants, but saved hotspots/preset transitions must be labelled as prototypes rather than claims of real form entry, arbitrary calendar dates, payment processing, clipboard delivery or persistent booking state. Native-first does not change the source-of-truth boundary for product behavior. [E14]

### Resolve with the behavior owner, without inventing functionality

| Priority | Decision/repair | Why it matters |
| --- | --- | --- |
| P0 | Carry simulation scope through landing, fees, airline/seat details, method selection, success, ticket print and cancellation | Current copy contains unsupported real-service interpretations. |
| P0 | Separate signed out, genuinely empty and failed booking load | A failed API load currently becomes an apparently empty/signed-out state. |
| P0 | Review passenger identity, route/dates and complete total before final action | Current final step lacks a complete passenger review. |
| P0 | Reconcile unknown save/mutation outcomes before retry | A failed response is not proof of an unsaved booking. |
| P1 | Decide explicit opt-in for example insurance; reflect the actual default until changed | An optional-looking product must not silently inflate the reviewed total. |
| P1 | Add cancellation confirmation and a clear irreversible/no-refund explanation | Current cancel action writes immediately; no undo is established. |
| P1 | Make seat/counter/navigation targets, meaningful field errors and photo contrast testable | Cinematic styling must not reduce access to the core task. |
| P1 | Align offer terms, automatic-seat timing, destination/airport labels and generated localization | Existing wording can disagree with actual code behavior. |
| P1 | Decide whether to retain requested identity-number data and how to warn about persistence | Until changed, require only sample data and no real-document entry. Do not invent a retention promise. |
| P2 | Reduce repeated navigation, repetitive benefit claims and decorative telemetry | Search, comparison and management are the useful hierarchy. |

### Coverage ledger for this deliverable

| Evidence class | Scope/method | Result/limit |
| --- | --- | --- |
| Source/content | Listed local source ranges and hashes; every requested screen family mapped above | PASS for this planning document's traceability; existing versus proposed versus unavailable distinguished. |
| Bilingual copy | Static, generated, errors, simulation disclosures and meaningful actions specified | PASS for editorial specification/self-review, not proof the locale engine renders new copy. |
| Preservation | Only this Markdown document written; no ID/state/API/native/test changes | PASS for this worker's scope. Parent must reconcile concurrent owners independently. |
| Native structure/fonts | No native tool/open/export permitted in this subtask | NOT RUN; no font/layout/interaction claims. |
| Pixels/responsiveness/contrast | No browser or render permitted | NOT RUN; all geometry/contrast/mobile items are requirements. |
| Runtime/API/accessibility/print | No server, build, test, screen reader or live request permitted | NOT RUN; no functional or accessibility certification. |

The document is ready to inform native specimens and implementation planning. The redesign itself is not delivered or verified by this research artifact.
