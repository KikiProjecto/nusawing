# Frontend layout analysis — reference reset

Date: December 23, 2026 (Asia/Jakarta). Scope: the maintained frontend in `/home/kiki/Projects/projectKelompok`; `/home/kiki/projectKelompok` does not exist. This is analysis, not a delivered redesign. No production or master-native bytes were changed for this reset.

## User correction and authoritative visual target

The user explicitly rejected the Selat desktop contact sheet. It is not an approved layout and must not be propagated or promoted. The newer attached cinematic insurance reference is the composition target. Its significance is **one immersive framed scene, integrated navigation, large central typography, and useful foreground controls**, not simply a photograph added above the old form. The old sparse sidebar/page templates are rejected along with the landing composition.

Preservation receipt: [baseline-receipt.json](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/reference-reset/baseline-receipt.json). The interrupted action-remapping worker was checked and cancelled; its partial script remains unexecuted. The master still has SHA-256 `7ca7924bf7ca251be315ef0d1fde123ab668f9ae5a70f764da5b5825cf375a85`.

## Read coverage and boundaries

Read all 677 lines of [index.html](/home/kiki/Projects/projectKelompok/index.html:1) and all 1,181 lines of [redesign.css](/home/kiki/Projects/projectKelompok/redesign.css:1), including both conflicting style systems, their media queries, and print/motion/transparency rules. Inspected all four SVG mark variants, photograph/aircraft raster dimensions, media/font attribution, native staged specimens and the supplied images. Separate Sol-ultra reports own the full JavaScript/API-contract and locale/build/test analyses; their conclusions must be integrated before the entire-frontend analysis is called complete.

Generated `public/`, third-party minified Lucide and `node_modules/` are distribution/dependency outputs, not additional hand-maintained UI implementations. They require packaging/runtime checks, not another independent redesign. Existing screenshots are historical evidence, not proof of a new implementation.

| Source | SHA-256 at reset |
| --- | --- |
| index.html | `f3424e795cd8e7daf40b12801b365913ec95210d28f7c49c87e1416b1c7d57ea` |
| redesign.css | `191852613a5ef8f25ecd28100804d2a8073b7fc5d698b1c76c27236c8a8a2fd9` |

## Entire static layout inventory

| Region / source | What exists | Structural consequence for replacement |
| --- | --- | --- |
| Head, fonts, skip link, body ([1–20](/home/kiki/Projects/projectKelompok/index.html:1)) | Local Tailwind, locale and Lucide; global custom CSS; EN document with ID-authored strings; SVG favicon | Keep offline/local assets and skip navigation. Metadata, theme colour and actual loading families must match the new design. |
| Global header ([21–57](/home/kiki/Projects/projectKelompok/index.html:21)) | Brand at left, 3 desktop tabs, bilingual controls, help and generated account area | Recompose as scene-integrated navigation on discovery, with a deliberate compact task header elsewhere. Keep account, locale and primary destinations reachable. Do not hide overflow to make it appear to fit. |
| Search view / hero ([62–129](/home/kiki/Projects/projectKelompok/index.html:62)) | Architectural rails, decorative nodes, network count, uppercase left headline, aircraft illustration, route-profile card | This entire composition—not its colours alone—must be retired. Do not preserve invisible obsolete IDs only to satisfy legacy tests. Route information belongs in functional route/results UI. |
| Search dock ([132–278](/home/kiki/Projects/projectKelompok/index.html:132)) | Repeated main tabs; trip selector; quick routes; origin/swap/destination/dates/traveller grid; 3 passenger steppers and cabin popover | Keep the working form and canonical values, replace its compartmentalised anatomy and location. One primary navigation is enough. Form controls must remain opaque/legible over the scene and reflow at 320px. |
| Recent/saved/compare notes ([281–299](/home/kiki/Projects/projectKelompok/index.html:281)) | 3 equal editorial columns | Useful persisted routes/saved destinations survive, but not as mandatory equal-width marketing columns. Comparison belongs beside actual results or in its selected state. |
| Destination discovery ([302–347](/home/kiki/Projects/projectKelompok/index.html:302)) | 3 equal photo cards, external captions, decorative divider, 3 explanatory notes | Replace the repeated-card scaffold with a compact image-led route selector or asymmetric editorial itinerary. Controls must select a real supported route, not merely look interactive. |
| Results ([350–432](/home/kiki/Projects/projectKelompok/index.html:350)) | Always in search view below discovery; heading, route summary, sort group, fixed filter sidebar, JS flight list and comparison drawer | Treat search→results as an actual change in task hierarchy: collapse the cinematic discovery surface, retain editable route context, use readable flight cards/rows and adaptive filters. Do not force users down a long marketing page to reach results. |
| Offers ([436–443](/home/kiki/Projects/projectKelompok/index.html:436)) | Separate hidden view with three-column generated promo grid | Use the same global shell with dedicated offer detail/copy states; remove unsupported commercial claims. No new fake fare or scarcity data. |
| Bookings ([446–458](/home/kiki/Projects/projectKelompok/index.html:446)) | Separate hidden view with generated booking records | Deliberate populated/empty/loading/error/account-required presentations. Preserve record actions and identity. |
| Footer ([463–476](/home/kiki/Projects/projectKelompok/index.html:463)) | Brand and 3 links; unsupported 24/7 support copy | Short, useful, truthful footer. Avoid the current generic platform/round-the-clock claims. |
| Mobile navigation ([479–496](/home/kiki/Projects/projectKelompok/index.html:479)) | Fixed 4-item bottom bar | May be recomposed but cannot sit above focused controls or remain interactive behind a dialog. Reserve real content space and safe-area clearance. |
| Flight-detail dialog ([499–509](/home/kiki/Projects/projectKelompok/index.html:499)) | Modal heading and generated detail body | New detail hierarchy must expose actual simulated schedule/facilities and a clear close/return path. |
| Booking dialog ([511–539](/home/kiki/Projects/projectKelompok/index.html:511)) | Full 3-step flow in a scrollable modal; progress and dynamic body | Entirely new checkout anatomy is warranted: task heading/step rail, spacious form region, persistent route/amount summary; stack properly on mobile. Preserve draft state, save/error behaviour, focus and seats. |
| Ticket/print ([541–557](/home/kiki/Projects/projectKelompok/index.html:541)) | Modal print action and printable generated ticket | Screen and paper must share correct identity/date/price and simulation disclosure. Print is a separate layout, not a cropped modal screenshot. |
| Auth ([559–602](/home/kiki/Projects/projectKelompok/index.html:559)) | Login/register tabs and real account form | Keep real persistence and validation; replace styling/layout without presenting unsupported member benefits. |
| Help ([604–659](/home/kiki/Projects/projectKelompok/index.html:604)) | Native FAQ details and support form; misleading 24/7/live-staffed copy | Explain prototype support/persistence honestly. No invented phone number or staffed promise from the insurance reference. |
| Reschedule ([661–671](/home/kiki/Projects/projectKelompok/index.html:661)) | Dynamic date-change form | Record-specific context, pending/error feedback and return focus must survive. |
| Status feedback ([673](/home/kiki/Projects/projectKelompok/index.html:673)) | Polite live toast container | Keep announcements, but errors needing recovery must also remain near the affected task. |

## Why the current frontend and rejected native proposal miss the reference

1. **The page is still a stack of inherited modules.** The hero and independent form dock are followed by recent/saved notes, a three-card destination grid and another results section. Changing only a photograph or palette does not change that anatomy.
2. **Navigation is repeated three times.** Desktop header, booking-dock tabs and mobile fixed navigation all represent the same top-level intents ([28](/home/kiki/Projects/projectKelompok/index.html:28), [135](/home/kiki/Projects/projectKelompok/index.html:135), [479](/home/kiki/Projects/projectKelompok/index.html:479)). The reference instead has one integrated top rail and distinct foreground product controls.
3. **The rejected operational screens were sparse generic columns.** A large empty page, text fields occupying arbitrary wide rows, a repeated decorative travel sidebar and long full-width button stacks are not designed task workspaces. The layout needs meaningful hierarchy and grouping, not simply more whitespace.
4. **The CSS is two competing designs in one file.** Lines [1–689](/home/kiki/Projects/projectKelompok/redesign.css:1) define the obsidian/crimson system, while [690–1181](/home/kiki/Projects/projectKelompok/redesign.css:690) override it with Atlas paper/forest. A third appended override layer would perpetuate drift. Consolidate the new stylesheet by component/state with a deliberate utility bridge for generated markup.
5. **Unscoped global rules conceal rather than solve geometry.** Both document and body clip horizontal overflow ([71–78](/home/kiki/Projects/projectKelompok/redesign.css:71)); global control colours and many `!important` bridges obscure local intent ([101–126](/home/kiki/Projects/projectKelompok/redesign.css:101)). The new implementation needs intrinsic fit checks before any intentional art clipping.
6. **Responsive rules are accumulated patches.** Hero layout, padding and dock offset change repeatedly ([593–680](/home/kiki/Projects/projectKelompok/redesign.css:593), [1126–1162](/home/kiki/Projects/projectKelompok/redesign.css:1126)); the final mobile dock margin is +40px and hero bottom padding is 116px. Prior runtime evidence found the search form beginning roughly 810px down at 320px. That is historical baseline evidence, not a fresh reset measurement.

## Concrete hazards to resolve in the new design

- Broad disabled booking styling at [555](/home/kiki/Projects/projectKelompok/redesign.css:555) and [1123](/home/kiki/Projects/projectKelompok/redesign.css:1123) treats every disabled booking button like a 44px seat. Scope seat geometry to seats, and verify a pending final CTA.
- Dark-surface focus/hover rules from the earlier theme coexist with light overrides; establish per-surface focus tokens instead of inheriting white outlines indiscriminately ([95–99](/home/kiki/Projects/projectKelompok/redesign.css:95)). The footer hover has already been corrected at [1079](/home/kiki/Projects/projectKelompok/redesign.css:1079); do not re-report the old defect as current.
- The source still contains unsupported operating-network, 24/7 support and real-insurance language. New discovery and checkout copy must distinguish real local records from simulated travel/payment data.
- Long native `<select>` values, date controls, popovers and enlarged text need actual fit tests. `text-overflow: ellipsis` is not a complete readable-value strategy.
- Keep all important state controls and labels visible on phone; do not reproduce the reference's tiny chips or arbitrary bottom cards at unreadable sizes.

## Media and identity

Current photographs: Bali 1000×1327; Padar/Labuan Bajo and Raja Ampat 1000×667 each. The checked high-resolution Padar source in research is 3000×2000. These may inform an exploration, but the final scene needs a crop and tone that actually support central type and foreground booking controls. Do not stretch or claim daylight is a new sunset photograph.

The local attribution misnames the Padar photographer as Alan Jiang; the researched source identifies Ash Edmonds. Correct when the asset is admitted to production. The sky image has no checked attribution entry and is not automatically approved. Four mark SVGs exist; the file named `inverse` is actually forest ink, so filename semantics cannot decide use on a dark scene. The rejected layout does not establish whether the evolved wing itself is rejected; preserve it as an option rather than invent a new mark solely to signal activity.

## Required next gate

Integrate the complete JavaScript/locale/build/test audits. Then create **new composition explorations**, not a 216-screen recolour: desktop discovery, narrow mobile discovery, results workspace, and checkout specimen. Compare those directly with the requested image before propagating a system. Preserve the old work separately and record all unverified behaviour honestly.
