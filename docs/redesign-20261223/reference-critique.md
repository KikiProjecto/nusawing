# NusaWing cinematic direction: reference critique and design decisions

**23 December 2026 · Design sub-agent · Concept specification, not implemented UI**

**Research-gate hold:** this document does not authorize production implementation. The parent owns the original 120-minute research gate and its elapsed-time evidence. Do not start source, native, shared-plan, or test changes on the strength of this handoff; nothing here starts, resets, shortens, or certifies that gate.

## Decision

Recommend **A — Selat / Islands in view**: an authentic Indonesian landscape supplies the cinematic warmth; the existing archipelago wing, forest ink, and Nusa red supply the identity. Put a solid, plainly labelled flight-search surface immediately against the photograph. Remove the current discovery page's competing aircraft/profile/statistic composition, but keep its useful route, seat, language, and booking functions downstream.

Do **not** turn the reference into an orange NusaWing reskin. Its centered logo notch, road/car composition, floating renewal pill, avatar stack, social-proof number, and insurance-product cards are not the concept to reproduce.

### Working brief

- **Who:** people comparing simulated Indonesian domestic flights, in Indonesian or English. This audience is inferred from the existing product, not new audience research.
- **Job:** choose a route/date/travellers, compare the available sample fares, select a seat, and understand the simulated booking result.
- **Feeling:** the anticipation of seeing a place, with calm control over the booking details.
- **Constraint:** preserve the existing simulated journey and identity recognition; the visual idea must survive 320px, intermediate widths, long airport names, enlarged text, and dense payment/ticket states.

## Evidence and scope

| Inspected evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| [Supplied reference PNG](/home/kiki/.t3/userdata/attachments/8f13d7f9-d9e9-4a93-9551-48964670be3a-5122da4d-e508-4bb8-891c-6e3c359689f9.png), 1024 × 768 | Visible composition, image treatment, hierarchy, and content | Original font, source licence, responsive layout, DOM sizes, or working interactions |
| [Saved Atlas brand board, full-size render](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/delivery-qa/renders/14249.png) | The existing wing, palette, labelled fields, action hierarchy, and native typography as previously rendered | Fresh native export or current presenter behaviour |
| [NusaWing.figcraft](/home/kiki/Projects/projectKelompok/NusaWing.figcraft), read directly as an archive | Six saved pages; reusable wing components; native font metadata; the 304px seat-header component | Font rendering, arbitrary-width reflow, live form state, or playback |
| [Saved 1440px web capture](/home/kiki/Projects/projectKelompok/artifacts/continue-desktop-1440.png) and [393px capture](/home/kiki/Projects/projectKelompok/artifacts/continue-mobile-393.png) | Historical web appearance and visible hierarchy problems | A new browser acceptance test |
| [Current styling](/home/kiki/Projects/projectKelompok/redesign.css:690), [hero/search markup](/home/kiki/Projects/projectKelompok/index.html:65), [prototype limits](/home/kiki/Projects/projectKelompok/docs/figcraft-prototype.md) | The Atlas overrides, real control vocabulary, and declared simulation boundaries | Verification of every runtime branch |
| [Local font directory](/home/kiki/Projects/projectKelompok/assets/fonts), [attribution inventory](/home/kiki/Projects/projectKelompok/assets/ATTRIBUTION.md), and [Padar photograph](/home/kiki/Projects/projectKelompok/assets/labuan-bajo.jpg) | Available font files/licence texts and an existing attributed destination image | New asset-rights research or a cleared higher-resolution replacement |

The native baseline identifier in the parent's [baseline record](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/baseline.json) is `7ca7924bf7ca251be315ef0d1fde123ab668f9ae5a70f764da5b5825cf375a85`. This child did not open a live design session, run a browser/server, fetch outside references, or edit source, native files, images, tests, or shared planning files.

The Avery absolute-rules/UIUX/design-system, anti-ui-slop, brandkit, and better-typography entrypoints informed this analysis. The index entrypoints under `/home/kiki/.xingchi/skill-index` are discovery copies; canonical supporting resources **are available** under `/home/kiki/.claude/skills`. Relevant gates, routing, typography/layout, new-work/craft, font-selection and variable-font guidance were read there, along with the complete canonical Avery workflow README and frontend resource library. This corrects the earlier note that linked references were absent. Their blanket external-site consultation and render/generation workflows were **not executed**: the parent's local-only, single-document research scope takes precedence. No claim of full external-catalog coverage or end-to-end Avery acceptance is made. Brandkit's presentation-board defaults are not instructions to generate a board or replace the actual booking interface.

## 1. Reference anatomy: why the image works

Measurements below are approximate coordinates in the supplied PNG, not recovered CSS.

| Layer | Visible construction | Useful principle | NusaWing translation |
| --- | --- | --- | --- |
| Outer canvas | A warm orange/brown surround frames a white-outlined rounded viewport, approximately x=53–971, y=53–703 | The scene has a deliberate boundary and a single atmosphere | Use a solid warm canvas and one contained photographic panel; no surrounding orange glow |
| Header | Quiet outlined navigation on the left, phone/quote on the right; a white central tab interrupts the photo edge | Identity and utilities occupy a separate, stable plane | A normal solid header with wing + wordmark at the start; no copied notch or central shield |
| Perspective | The road converges near the top centre; its edges pull the eye through the headline toward the rear-view car | The photograph already contains a visual path | Find a coastline/strait with a natural directional sweep; do not draw a decorative route line over it |
| Headline | Very large, light-to-regular sans, centred across two lines, with a small warm punctuation accent | Scale and restraint, not extra components, establish the first read | Use mixed-case display type and controlled two-line measure; the NusaWing action accent stays red, not yellow punctuation |
| Supporting copy | Two short centred lines bridge the headline and the subject | A second read explains the proposition without another sales module | One concrete sentence about domestic flight comparison and the simulation |
| Foreground cue | A small white renewal pill is tethered visually to the car | Context feels attached to the selected object | A genuinely selected route summary may appear in the solid search surface; never invent renewal, availability, or live inventory |
| Bottom strip | A larger selected insurance card sits among smaller image tiles | Selection changes prominence and reveals useful detail | Use a clear selected route/filter state in functional UI; do not turn origin/date/passenger inputs into tiny photo tiles |
| Social proof | A large family-count claim and overlapping faces occupy the lower-left corner | It gives the picture a human/trust cue | Omit it. There is no supplied evidence for customer counts, endorsements, or people |
| Tonal control | Deep shadows at the lower edge support light text and foreground UI | Contrast is composed with the image, not assumed | A local photo scrim is permitted; form fields and dense data remain on opaque surfaces |

**The underlying idea:** one scene, one visual path, one dominant headline, and a small amount of selected context. The dramatic image does most of the work. The rounded shell and floating cards are secondary styling.

**Do not infer accessibility from this static image.** Several utilities look very small if reproduced at a 1:1 CSS scale, but screenshot scaling and hit areas are unknown. Treat 44px targets and measured text contrast as independent implementation requirements. Neither the reference's mobile behaviour nor a working insurance quote flow has been supplied.

### 1.1 Image-space composition and typography, more precisely

The PNG is **1024 × 768**, not a browser capture whose CSS scale is known. The following are visual estimates in image pixels, rounded deliberately; they are not recovered layout tokens or evidence of interactive hit areas.

| Region | Approximate image-space geometry | Reading / composition effect |
| --- | --- | --- |
| Main enclosure | x≈53–972, y≈53–702; about 920 × 650; corner radius≈36–40; white outline≈5 | About 90% of image width is given to one scene. A 5% surrounding margin makes it feel framed, not like a dashboard of equal tiles |
| Central identity tab | x≈386–638, y≈58–112 | A wide white downward notch creates a second center of gravity. It is recognisable reference-specific art direction, not a required travel layout |
| Left utilities | x≈79–352, y≈73–101 | Several narrow outlined pills deliberately stay below the headline's visual weight. Their small drawn labels must not become NusaWing's control-size model |
| Right utilities | x≈693–947, y≈73–101 | Quiet contact → dark quote action → small menu. A booking product needs a real search task, not a telephone/quote substitute |
| Title | x≈214–818, y≈160–333; two centered lines; largest glyphs roughly 90–98px | A light/regular, low-contrast sans with normal-width letterforms and open counters feels spacious despite its size. The short second line is intentionally centered; the warm full stop is a tiny compositional anchor |
| Supporting copy | x≈330–694, y≈372–407; roughly 16px, line height≈22 | The measure is short and subordinate. It explains the insurance offer; it does not repeat the headline |
| Scene axis / car | Vanishing point around (512,115); car roughly x≈440–582, y≈410–579 | Road edges make a natural funnel, then the lit roof catches attention. This is why the scene feels directed without drawn arrows or route diagrams |
| Renewal pill | x≈515–658, y≈492–521 | Small opaque context is visually attached to an object, but the policy/renewal semantics do not transfer to flights |
| Social-proof block | x≈86–222, y≈544–676 | Large number, small supporting text, tiny faces. It balances the lower-right cards, but it is unsupported content for NusaWing and should simply disappear |
| Product tiles | x≈375–947, y≈580–677; selected tile≈256px wide, neighbours≈96px | Unequal widths establish a selected item. The surrounding products are insurance categories, not origin/date/traveller fields |
| Tonal falloff | Brightest near the top center; darkest across the bottom quarter | Warmth comes from the photograph and local lighting. Lower darkness gives labels and cards a stable ground; it is not an invitation for gradient UI chrome |

**Font identification limit:** no font file or source design accompanied the reference. It is reasonable to describe its wide, regular-weight sans character; it is not reasonable to name a commercial family as a verified match. The screenshot also cannot reveal font loading, kerning settings, semantic headings, focus order, or enlarged-text behavior.

The strongest transferable type relationship is **very large simple headline / ordinary readable explanation / quieter utility labels**. The weak translation would be keeping enormous all-caps Syne, shrinking every supporting label, and merely putting a landscape behind it. Proposed changes to that hierarchy appear in §4.3's Before/After table.

### 1.2 Travel principle versus insurance content

| Transfer at the level of design | Do not transfer at the level of content or mechanics |
| --- | --- |
| One emotionally coherent place image | The road, car, source crop, insurance shield, NavSay lettering, or distinctive white notch |
| A short confident headline | “We cover your drive”, insurance coverage language, or a near-verbatim travel slogan with only one noun replaced |
| Context attached to the current task | “2 cars”, a renewal date, a premium per month, “Best match · Progressive”, or an invented live route/price |
| One prominent selected state | Insurance product cards relabelled as Flights/Hotels/Trains when those products do not exist |
| Tonal support behind text | A generalized orange filter, glowing background, transparent fare cards, or unmeasured contrast |
| Quiet utilities and a clear next action | A phone number, find-an-agent control, claims workflow, customer count, testimonials or carrier affiliations that NusaWing cannot substantiate |

No insurance image, logo, person, phone number, price, date or claim is reusable shipping material merely because it is visible in the supplied reference.

## 2. What Atlas already owns, and what should change

### Preserve

- **The archipelago wing:** three rising feather tips share one swept lower contour. It is already connected to the brand's flight/island idea. A new shield, generic airplane, pin, or compass would lose recognition without solving a booking problem.
- **Forest ink + Nusa red:** retain `#24352E` and `#AF352B`. Natural warm photography can supply amber and copper without adding a second UI accent.
- **Paper surfaces, explicit labels, airport codes, and quiet rules:** these translate well from the native library into a dense booking tool.
- **The actual product affordances:** one-way/round-trip, route swap, date selection, travellers/cabin, comparison, saved destinations, seat choice, booking management, EN/ID, and simulation disclosure. Keep their existence; reconsider their visual repetition.

### Change, with evidence limits

| Priority | Observed in saved material | Direction |
| --- | --- | --- |
| P1 — discovery hierarchy | The saved desktop capture shows a large aircraft, oversized all-caps headline, airport/airline count, route profile, hero CTA, and a second search/navigation strip | Replace the hero's demonstration collage with a destination-led scene and one primary search task |
| P1 — mobile task access | The saved 393px capture spends almost the entire visible area on headline, aircraft and route diagram before the search fields | Reduce the scenic introduction and put the actual form directly after it; do not merely shrink the desktop composition |
| P1 — identity consistency | Native metadata uses Geist; the web declares Syne/Plus Jakarta Sans/IBM Plex Mono | Select an explicit licensed web/native type system and verify both render it; do not call font substitution a match |
| P1 — cramped diagram edge case | Native component `15178` is 304px wide: six 44px cells + five 8px gaps | A 320px layout with 16px side gutters has only 288px. Solve the seat-map region deliberately; no smaller targets or concealed overflow |
| P2 — excessive technical framing | The aircraft profile, contour/route lines, and mono micro-labels are prominent in the saved discovery view | Reserve technical notation for actual route/fare/seat/ticket information, not atmosphere |

Counts such as “11 airports / 6 airlines” may describe fixtures; they must not be presented as evidence of a real operating network or airline partnerships. The existing 2D livery is original illustrative work, not evidence that NusaWing operates aircraft.

### 2.1 Local readiness inventory

This is an inventory of the checked local files, not fresh commercial rights clearance or proof of what a browser/native font registry has loaded.

| Item | Locally inspected facts | Design consequence / remaining work |
| --- | --- | --- |
| `assets/nusawing-mark.svg` | One filled, swept three-tip path; nominal 44.414 × 26.99 viewBox; current fill `#AF352B` | A meaningful starting identity exists. Preserve uniform scale; do not stretch its approximately 1.646:1 silhouette into a square |
| Existing 48px badge SVG | Forest square, white wing and a pale feather accent; wing extends close to its right edge | Do not scale this compound badge blindly to 16px or assume it equals the corrected 32px native mark. The proposed small masters remove the pale accent |
| `assets/fonts/BricolageGrotesque-VF.ttf` | `wght` 200–800, `opsz` 12–96, `wdth` 75–100; OFL text present; `tnum` present | Distinctive restrained mixed-case display is feasible without downloading a face. Default 800/96 must not silently become the chosen display setting |
| `PlusJakartaSans-VF.ttf` | `wght` 200–800; OFL; `tnum`, kerning and language-feature tables present | The dependable reading/control/wordmark family. It need not become a culturally decorative device just because its name contains Jakarta |
| `Syne-VF.ttf` | `wght` 400–800; OFL; `tnum` present | A feasible alternative display voice, but use medium weights and mixed case rather than reproducing the current stretched-looking all-caps composition |
| `IBMPlexMono-{Regular,Medium,SemiBold}.ttf` | Three static 400/500/600 files; OFL; slashed-zero feature present | Use for short codes/references only. Do not turn body copy or every caption into a technical costume |
| Fontconfig availability | All four families resolve to local installed files; Geist also resolves locally | This proves this machine's fontconfig resolution only. It does not prove FigCraft's live registry, embedded font data, portable delivery, or browser font loading |
| `assets/bali.jpg` | 1000 × 1327 RGB; portrait architecture/reflection image with a bright upper sky and dark central subject | Best local candidate for B's portrait frame. Protect the visible roof/subject rather than center-cropping automatically; put copy on a solid plane rather than white over the bright sky |
| `assets/labuan-bajo.jpg` | 1000 × 667 RGB; daylight, ridge/coastline and turquoise bays; attributed locally as Padar / Labuan Bajo | A's existing scenic specimen. It is not a sunset; it lacks the source pixels for a sharp 1280px-wide 2× hero |
| `assets/raja-ampat.jpg` | 1000 × 667 RGB; broad sky, blue water and island foreground | Feasible C image-band specimen. Its place label remains the attribution's label, not an inferred airport or route claim |
| `assets/nusawing-sky.jpg` | 1800 × 1200 RGB; warm clouds; no source/rights entry found in the attribution file inspected | A visually suitable atmosphere is not automatically cleared imagery. Do not select it for production without provenance; do not caption it as an identified Indonesian destination |
| Aircraft PNGs | 2D illustration 1296 × 562 RGBA; separate plane PNG 2421 × 1308 RGBA | Existing illustrative material is not evidence of a fleet. Do not composite it into destination photography or retain it as a second hero focal point |
| Build/public parity | Bricolage and its OFL are present under source assets but absent from the checked `public/assets/fonts` inventory; the attribution prose lists the other three families | Parent must explicitly update the asset pipeline/credits after the gate if A is selected. No production or attribution file is changed by this child |

Font axes/features were read from the files' OpenType tables. A limited cmap specimen—`NusaWing`, Indonesian/English Latin labels, `Rp1.250.000`, digits, `é è É ā`, parentheses, `@`, `+`, minus, arrow, en/em dashes and curly apostrophe—has mapped glyphs in all checked faces. This is **not** all-language coverage, a shaping test, native font parity, or rendered glyph acceptance. All bundled font licenses are SIL OFL 1.1 according to their local license texts; no installation, subsetting or conversion ran.

The category's default is a large scenic hero with a tiny floating search strip and generic proof cards; its predictable opposite is a bare airline departure board. NusaWing can own neither rut: **a place-led opening that immediately hands control to a legible simulated flight tool, with the wing, route identity and state clarity continuing after the photograph disappears.** “Indonesian” comes from supported language, real project place labels, honest local imagery and travel details—not pasted batik, borrowed sacred motifs, a national crest, or a fabricated map of service coverage.

## 3. Three original NusaWing translations

### A — Selat / Islands in view — recommended

**Idea:** the opening between islands is the invitation; the wing is the signature. A single panoramic Indonesian landscape, warm but believable, sits below a paper header. Copy aligns toward the open side of the picture rather than copying the reference's centred road composition. A solid search surface touches or slightly overlaps the photo's lower edge on wide layouts and follows it normally on narrow layouts.

- **Mark:** evolve the existing archipelago wing, with a deliberate small-size master. Preserve three tips and the long lower sweep; no enclosing airline crest.
- **Type:** Bricolage Grotesque 500/600 for discovery display; Plus Jakarta Sans for wordmark, UI, and body; IBM Plex Mono only for short codes/identifiers.
- **Colour:** warm ivory, forest ink, paper, Nusa red. Photography supplies sunset colour; red is reserved for the next action and selected emphasis.
- **Photo:** coastline/strait, open water/sky for copy, recognisable landform offset from the text. Never paste the 2D aircraft into a photograph.
- **Dense states:** the photo disappears after discovery. Forest text, paper surfaces, and red action/selection carry recognition through results, seats, payment, and tickets.
- **Trade-off:** it depends on a strong, correctly licensed crop. The existing daylight Padar image is an honest fallback, not a golden-hour image.

### B — Beranda / Window light

**Idea:** travel begins with a quiet view from a window. Use a split composition: a warm solid copy/search column and one tall, rectangular place image. The image feels like a view, not a literal oval airplane-window UI mask. On phones, the short image follows the heading and precedes the form; no desktop split squeezed into a narrow screen.

- **Mark:** an optional custom “window N”: two broad uprights and one diagonal, with paired sloping outer cuts. Its exact candidate polygons and optical sizes are specified in §4.1. It is not a font glyph or the reference shield. Requires a separate recognition and similarity test against the existing wing and outside marks; no trademark clearance is claimed.
- **Type/colour:** Syne 500/600 display, Plus Jakarta Sans UI/wordmark, IBM codes; warm chalk `#F7F2E7`, night ink `#17314C`, blue action `#174F73`. This is a complete alternative palette, not blue added on top of A's red actions. Error red remains semantic only.
- **Photo:** use the existing portrait `bali.jpg` as a locally feasible specimen, with copy/search on the solid left plane. Real terminal/window photography is a future sourcing possibility, not an available or cleared asset. No staged passenger faces or implied airport/airline affiliation.
- **Dense states:** the split layout naturally becomes form + itinerary summary, making this the most straightforward functional translation.
- **Why not choose it:** the new monogram discards an existing identifiable wing, and the static split composition delivers less of the requested cinematic place-first impact.

### C — Lintas / The departure line

**Idea:** organise the page like a departure board with one cinematic photographic band, not a collage of glass cards. On wide screens, a left-aligned title occupies the upper image band; an opaque horizontal route/search band sits below it, with destination inspiration farther down. At intermediate widths the route band becomes two intentional rows.

- **Mark:** a new folded-wing silhouette built from two separated ascending planes. Its 32px construction has a 26 × 16px visible envelope and 2px vertical inter-plane gap; the complete all-size construction is in §4.1. No tiny runway dashes or internal aircraft drawing.
- **Type/colour:** Plus Jakarta Sans for display, wordmark and UI; IBM codes. Cool paper `#EFF4F2`, dark ink `#132C35`, teal action `#0B6670`. This is the leanest font-loading choice and a more precise, daylit visual world; do not mix its teal with A's red chrome.
- **Photo:** use the existing `raja-ampat.jpg` as the honest island/sky image-band specimen; future airside/departure imagery needs its own rights record. No visible third-party livery, fabricated airport location, or invented coverage map.
- **Dense states:** the same route band becomes a compact itinerary header; comparisons and flight rows inherit its alignment.
- **Why not choose it:** it risks looking like the existing technical Atlas route panel with a photograph added, and the replacement mark is less distinctive than the archipelago wing.

### Comparable first view and system reach

These are three complete identity translations, not the same page recolored. Dimensions are design targets for a later specimen, not claims of rendered success.

| Direction | Wide / 1440px anatomy | 320px anatomy | Results → booking → manage expression | Honest risk |
| --- | --- | --- | --- | --- |
| **A — Selat** | 72px paper masthead; asymmetric place image below it; mixed-case headline on the calm side; opaque two-row search anchored to the image's lower edge; open editorial destination continuation | 64px compact header; short scenic introduction, allowed to grow for text; full-width solid labelled form immediately after; no overlay geometry or hidden horizontal field strip | Small wing and route summary replace the hero; forest/paper ruled fare rows; red next action; compact steps, transparent totals and clear status words; ticket/manage screens retain the same wordmark and typography | Best identity continuity and strongest place-first impact. The checked 1000px landscape cannot prove high-DPI desktop sharpness; contrast/crop and final source must be resolved |
| **B — Beranda** | Solid copy/search left, tall real-place photograph right; around 624px columns with a 32px gutter inside 1280px; the portrait itself can cap around 480 × 637px to suit the local file | Title first, short 3:2 contextual crop second, then the solid form; never make users scroll past a full portrait before origin/date fields | Blue selected controls; two-column form/itinerary where space permits; single-column phone checkout; solid timeline-like booking summary rather than a scenic hero | Strongest fit to a locally available portrait and straightforward form anatomy, but less cinematic breadth and a new monogram with weaker brand continuity |
| **C — Lintas** | Compact masthead and title; one bounded panoramic image band; opaque aligned route/search band below; open ruled content, not cards pretending to be a departure board | Heading and a shallow 16:9 photo; route/date/traveller controls stack normally; simple Filter / Sort disclosure controls on results | A compact route band becomes the persistent orientation cue; aligned time/fare columns; teal selection; booking history in flat itinerary sections | Operational clarity and two-family delivery, but easiest to make resemble the existing technical Atlas layout. Photographic band must not become decorative delay |

**Signature response, not animation theatre:** A hands off from destination inspiration to the actual matching origin/destination form values; B preserves the selected route alongside the next form step; C compacts the route summary after results are requested. None requires autoplay, scroll interception, fabricated live data, or an animation library. If these state changes do not exist in the actual runtime, do not draw them as functional promises.

**Recommendation ordering:** A for continuity + distinctive discovery; B if the parent cannot obtain an acceptable wide image; C only if operational compactness is explicitly more important than the requested cinematic direction. No scores, conversion lifts or user-preference percentages are invented.

### Selection rationale

Choose A because it changes the discovery experience substantially **without inventing a new product or discarding the strongest existing identity**. B is a useful form-layout alternative if image sourcing fails; C supplies a useful compact itinerary-band principle for downstream states. These are design judgments, not measured user preferences or conversion predictions.

## 4. Recommended direction: construction rules

### 4.1 Wing and wordmark at 16 / 24 / 32 / 44 / 64px

1. **One canonical silhouette:** use the existing native archipelago wing as the starting geometry, not three independently positioned feather icons. The standalone [wing SVG](/home/kiki/Projects/projectKelompok/assets/nusawing-mark.svg) has a 44.414 × 26.99 viewBox, approximately 1.646:1. Preserve the lower sweep and ascending tips rather than stretching it square.
2. **32px badge:** retain the native component's safe art bounds: x=2, y≈7.49, width=28, height≈17.02 inside a 32 × 32 container. An 8px container radius is appropriate. Use one paper/white silhouette on red or forest, with no pale feather-tip overlay. Treat optical notch widening as a small-size drawing adjustment, not a non-uniform scale.
3. **16/24px micro-master:** use the explicitly separate draft optical polygon below: 14 × 9px at 16, 21 × 13.5px at 24. Keep three broad tips and **two open valleys**; remove tiny inflections and the secondary colour. The flat valley floors are 1.25px at 16 and 1.875px at 24; raster proof is still mandatory. This intentionally broader optical master is not a non-uniform scale of the full mark.
4. **Never use the 16px glyph as a 16px button:** all interactive logo/home targets remain at least 44 × 44px. In a desktop header use the 32px mark plus the wordmark; on narrow layouts prefer a slightly smaller wordmark before discarding the name entirely.
5. **Wordmark:** `NusaWing`, natural capitalisation, Plus Jakarta Sans 700 with optical kerning. Do not horizontally stretch it or apply the former heavy Syne all-caps headline styling. Supply a consistent vector lockup for native/export use if font parity cannot otherwise be maintained; retain the editable text source.
6. **Native/web parity:** the native badge and the existing [48-unit SVG badge](/home/kiki/Projects/projectKelompok/assets/nusawing-mark-badge.svg) are not identical constructions. Reconcile art bounds and optical position; do not assume fixing one updates the other. Preserve the existing native 32px containment improvement.
7. **Acceptance specimens:** all five sizes at actual size, light/dark backgrounds, one-colour print, 1×/2× raster output, wordmark lockup, and placement in a real narrow header. No new trademark clearance or uniqueness claim is made here.

#### Candidate construction, not production logo assets

Coordinates use **x right / y down**, filled contours, no stroke. A square size in the table is an artboard, **not** permission for a 16px hit target. A filled silhouette should work in one color before any badge is added. None of these proposed small masters or replacement marks was drawn into the native/source files or raster-approved during this research.

**A / Selat:** for 32/44/64, use the existing canonical wing contour from `assets/nusawing-mark.svg`; uniformly fit its nominal 44.414 × 26.99 viewBox to the table's width and center it. Do not use the unrelated 48px badge path as the source. For 16/24, the proposed optical polygon in a **16 × 16** coordinate space has vertices, in order:

`(1,10.5) → (7,7.5) → (9,3.5) → (10,3.5) → (9.5,7.5) → (10.75,7.5) → (12,3.5) → (13,3.5) → (12.25,8.5) → (13.5,8.5) → (15,5.5) → (15,8.5) → (12,10.5) → (8,12.5) → (1,12.5) → close`.

This is a proposed broad-tip simplification with two flat open valley floors, not a pixel-perfect reproduction of the curved full mark. At 24, scale this micro-master uniformly by 1.5. Keep it only if actual-size recognition remains recognisably the same wing; otherwise the parent must redraw the micro-master, not claim a pass from the numbers.

| A artboard | Master | Visible envelope x / y / width / height, px | Optical/containment rule |
| --- | --- | --- | --- |
| 16 | Micro polygon | 1 / 3.5 / 14 / 9 | One color; two 1.25px valley floors; no tip overlay or badge within the glyph |
| 24 | Micro ×1.5 | 1.5 / 5.25 / 21 / 13.5 | Same contour; 1.875px valley floors |
| 32 | Full existing contour | 2 / 7.492 / 28 / 17.015 | Uniform fit; no stroke; compare with the previously fixed native 32px badge |
| 44 | Full existing contour | 3 / 10.454 / 38 / 23.092 | Suitable large navigation/application-mark specimen; not an excuse to draw the glyph edge-to-edge |
| 64 | Full existing contour | 4 / 14.985 / 56 / 34.031 | Brand-system/empty-state specimen, not an everyday form icon |

Full-mark entries are nominal-viewBox fits, rounded to 0.001px; actual Bézier extrema/visible raster bounds and optical balance still need checking in the intended renderer. No manual parent transform may turn that uniform fit into an anisotropic one.

**B / Beranda:** proposed custom window-N in a **32 × 32** space, constructed as the union of three filled polygons:

- Left upright: `(4,28), (4,6), (10,4), (10,28)`.
- Diagonal: `(8,4), (14,4), (24,28), (18,28)`.
- Right upright: `(22,28), (22,4), (28,4), (28,26)`.

The paired sloping outer cuts connect the upright/open-window idea without an airplane pictogram or a shield. At the horizontal centerline y=16, the diagonal spans x=13–19 and leaves **3 units** to each upright. This is a centerline channel measure, not a false claim that every triangular aperture is 3px wide. No outline frame, nodes or tiny decorative incision is added at micro sizes.

**C / Lintas:** proposed two separated filled planes in a **32 × 32** space:

- Upper plane: `(5,15), (19,7), (29,7), (15,15)`.
- Lower plane: `(3,23), (17,17), (27,17), (13,23)`.

The upper plane ends at y=15; the lower begins at y=17, giving a real **2-unit vertical empty band**. Scale both as one locked group, never change their separation independently per instance. This is an abstract folded-wing candidate, not a map, route diagram or stylised national emblem.

| Artboard | B x / y / width / height | B stem / centerline channel | C x / y / width / height | C vertical empty band |
| --- | --- | --- | --- | --- |
| 16 | 2 / 2 / 12 / 12 | 3 / 1.5 | 1.5 / 3.5 / 13 / 8 | 1 |
| 24 | 3 / 3 / 18 / 18 | 4.5 / 2.25 | 2.25 / 5.25 / 19.5 / 12 | 1.5 |
| 32 | 4 / 4 / 24 / 24 | 6 / 3 | 3 / 7 / 26 / 16 | 2 |
| 44 | 5.5 / 5.5 / 33 / 33 | 8.25 / 4.125 | 4.125 / 9.625 / 35.75 / 22 | 2.75 |
| 64 | 8 / 8 / 48 / 48 | 12 / 6 | 6 / 14 / 52 / 32 | 4 |

**Shared lockup rules:** Plus Jakarta Sans 700, natural-case `NusaWing`, normal width, no fake bold/italic, no letter-by-letter stretched spacing. At a 24px symbol use 20px wordmark type and 8px gap; at 32 use 24px and 8px; at 44 use 32px and 12px; at 64 use 48px and 16px. The 16px symbol is icon-only. These are typography assignments, not an assertion that a 24px font has a 24px visible cap height. Align visible glyphs optically after font load, preserving the editable text source.

For a free-standing lockup, reserve clear space of at least **one quarter of the symbol artboard** outside the complete symbol/name group. If a background badge is required, use a single solid square with radius S/4; never crop the wing against it, repeat its radius as an unrelated control style, or add a second feather color. Header/home interaction target remains ≥44 × 44px with at least 8px to adjacent independent targets; a 32px glyph can sit within that target without being enlarged to fill it.

#### Similarity and originality limit

A is an original extension of the project's established identity. B/C are newly specified conceptual geometries, not cleared trademarks or verified unique marks. Before replacing the established wing, the parent should evaluate recognition and resemblance in the actual app and pursue any needed brand/legal clearance; attractive geometry is not evidence of exclusivity. Do not combine A's feathers, B's monogram and C's planes into a hybrid fourth logo.

### 4.2 Photography: warm, not orange-painted

- Prefer a real photograph with **warm directional light**, depth in water/land, and one coherent horizon. An authentic Indonesian location is more important than matching the reference's orange hue.
- Compose the landform off-centre, leaving a calm text region. Keep a recognisable landmark away from the crop edge. Maintain a separate narrow crop/focal choice; do not assume a wide landscape survives a tall phone cut.
- Use one still image. No autoplay hero video, parallax, moving aircraft overlay, faux film-grain loop, or unrelated travel collage.
- Permit restrained colour correction, not a heavy orange filter that turns daylight into a claimed sunset. No replacement sky or fabricated destination advertised as real photography.
- The existing [Padar image](/home/kiki/Projects/projectKelompok/assets/labuan-bajo.jpg) is 1000 × 667 and visibly daylight, with dry slopes and turquoise water. It is a useful fallback/crop specimen, but is not sufficient proof of a sharp full-width high-DPI hero. The parent should source a higher-resolution original or another verified image if that treatment is required.
- Use a restrained local ink scrim behind copy, strengthening only where the crop needs it. Start around 45–65% opacity as an art-direction range, **not a contrast guarantee**. Test the final composited pixels for every crop; if necessary move the copy onto a solid surface.
- Label a location only as specifically as the asset record supports. Destination inspiration is not a promise that an airport sits at the photographed landmark. A Labuan Bajo search shortcut must actually choose the matching supported airport value.
- Maintain source, author, licence, retrieval record, crop/focal metadata, and useful alternative text. Do not reuse the supplied insurance screenshot or a crop from it as a production asset. This child performed no new licence research.

### 4.3 Typography: use files that actually exist

| Before: inspected baseline | After: proposed direction A |
| --- | --- |
| Web Syne display, including the emphatic all-caps hero | Bricolage Grotesque 500/600, mixed case, width 100%, optical size appropriate to display; no fake italic or synthetic bold |
| Plus Jakarta Sans in UI/body | Retain it: 400/500 body, 600 labels/actions, 700 wordmark. Form values stay at least 16px |
| IBM Plex Mono in technical details and many decorative micro-labels | Retain 400/500 for airport codes, flight identifiers, booking references, and short numeric metadata only; prices can stay in Jakarta with tabular digits |
| Native Geist metadata versus different bundled web families | Explicitly resolve the chosen families in native and web specimens. An installed native family or silent fallback is not evidence of the packaged font |
| Several custom sizes and very small auxiliary labels | Use named discovery / heading / body-control / caption / numeric roles. Start with a restrained scale; do not enforce a universal four-size cap or shrink an important amount/label just to satisfy one. Dense states replace the discovery role with a compact page title |

**Suggested scale:** discovery headline 64px wide, 48px intermediate, 32–40px narrow; section title 24px; body/control 16px; caption 14px. Dense pages: 32 / 24 / 16 / 14px, or 28 / 20 / 16 / 14px at narrow widths. Use scalable units in implementation; these are intended rendered sizes, not instructions to disable zoom. A logo lockup is artwork, not an extra body-text size role.

Display line-height ≈1.05–1.12, body ≈1.5, caption ≈1.4; slight negative tracking only on display. Cap the hero at roughly 18ch and supporting copy at 42–50ch. Balance headings without hard-coding desktop line breaks into phone/Indonesian text. Do not truncate airport identity, final payable amount, error recovery, or ticket status.

All four candidate families have licence texts in [assets/fonts](/home/kiki/Projects/projectKelompok/assets/fonts). Bricolage's inspected file has `wght` 200–800, `opsz` 12–96, and `wdth` 75–100; its font default is weight 800/optical size 96, so set the intended weight explicitly. Syne and Jakarta expose weight axes; the supplied IBM files are separate 400/500/600 faces. At inspection, the existing web declarations/public font set did not yet expose Bricolage. Fontconfig does resolve it locally, but local presence/OS resolution is not proof that it is shipped, available in the live native registry, or loaded in the browser.

Direction A uses three runtime families, **not** Bricolage + Syne + Jakarta + IBM. If the parent elects to preserve a Syne-shaped wordmark, supply that approved lockup as artwork rather than loading a fourth font just for it. No font download, conversion tool, or dependency is required to evaluate this proposal.

#### Proposed role contract, with no silent font substitution

| Before: observed or unresolved baseline | After: complete proposed role assignment |
| --- | --- |
| Heavy all-caps Syne dominates discovery | A: Bricolage 500, `opsz` appropriate to the actual display size, normal width; 64/48/36px at wide/intermediate/narrow starting widths, line height 1.08, tracking −0.02em; allow natural heading reflow |
| A display family can leak into dense headings | Operational page heading: Jakarta 600, 28–32px wide / 24–28px narrow, line height 1.2, tracking −0.015em; section heading 20–24px / 1.25 |
| Inconsistent small supporting labels | Persistent label: Jakarta 600, 14px / 1.4, normal tracking; body/control: Jakarta 400–500, 16px / 1.5; caption: Jakarta 400–500, 14px / 1.4 |
| Long numbers and technical labels share decorative treatment | Price/total: Jakarta 700, 24–28px / 1.2, tabular figures; reference/airport code: IBM Plex Mono 500, 14–16px / 1.4. Statuses, fare rules, currency units and totals must not become unreadable microtype |
| New family is present in source but not a complete delivery contract | Explicitly select A **or** B **or** C family roles. A = Bricolage + Jakarta + IBM; B = Syne + Jakarta + IBM; C = Jakarta + IBM. Never load all four just to preserve one old headline |
| Raw TTF files and machine-installed faces are mistaken for an offline guarantee | Keep the existing licensed TTFs for this planning phase. No conversion ran. Later, use a lawful local web-optimized format only if the existing toolchain supports it; retain licences, test glyph/fallback metrics, and verify the actual production-copy assets. Do not introduce a download/install merely to satisfy a preferred file extension |

The display treatment does **not** apply −0.02em tracking to labels or form values by inheritance. Use at least 16px input text on mobile, preserve pinch/text zoom, allow larger line-height for errors, and use ordinary readable text rather than a tooltip to disclose essential airport names or final amounts. Wordmark kerning, dense `Rp` baselines, long names and `0/O` booking references still require a real specimen; cmap coverage and numeric feature tags cannot establish them.

### 4.4 Semantic palette and contrast

Keep the Atlas identity colours; lighten the main canvas slightly for a photographic discovery page. Do not confuse a decorative rule with a control boundary.

| Semantic role | Proposed value | Use / locally calculated contrast |
| --- | --- | --- |
| Canvas | `#F4F0E7` | Warm ground; proposed change from Atlas `#E9E3D7` |
| Paper | `#FFFCF5` | Opaque forms, dialogs, results and tickets |
| Ink | `#24352E` | 12.62:1 on paper; 11.37:1 on canvas |
| Muted text | `#555F51` | 6.52:1 on paper; 5.88:1 on canvas |
| Primary/action | `#AF352B` | White text 6.24:1; red text 6.09:1 on paper, 5.48:1 on canvas |
| Primary hover | `#922B24` | White text 8.10:1; a darker state, not a new accent |
| Functional border | `#737D6C` | 4.20:1 against paper; 3.78:1 against canvas. Suitable boundary, not the default 14px text colour |
| Decorative separator | `#D6CEC0` | Only 1.52:1 against paper / 1.37:1 against canvas; never the sole field boundary, focus indicator, or selection cue |
| Sage context | `#DDE3D6` | Quiet existing-brand grouping surface, not a second CTA colour |
| Success text | `#2F654A` | 6.65:1 on paper; accompany with an explicit status label |
| Warning text / surface | `#7A4B12` / `#FFF2D6` | 6.66:1; use only for a real warning |
| Error text / surface | `#9E2F26` / `#F6E6DF` | 5.99:1; add error wording/icon and field association, since action and error both belong to the red family |

Ratios were calculated locally from opaque sRGB hex values using relative luminance and `(lighter + .05)/(darker + .05)`, rounded to two decimals. They do not verify antialiasing, disabled opacity, image scrims, unlisted colour pairs, or exported assets.

**Acceptance requirements:** regular text ≥4.5:1; large display text ≥3:1; necessary component boundaries/icons and focus cues ≥3:1 against adjacent colours. Prefer the stronger body target even for hero copy where practical. Never encode selected, available/unavailable seat, warning, or error by colour alone. Use a visible dual light/dark focus treatment over photography; a red ring alone may disappear on warm image content. No opacity-based muted text token.

### 4.5 Alternative identity palettes: B and C

These alternatives are mutually exclusive with A's action color. Semantic success/warning/error colors remain meaningful exceptions, not extra marketing accents. The palette names describe visual roles, not regional provenance claims.

| Role / measured pair | B — Beranda | C — Lintas |
| --- | --- | --- |
| Canvas | Chalk `#F7F2E7` | Cool paper `#EFF4F2` |
| Opaque working surface | `#FFFDFA` | `#FAFCFB` |
| Ink on canvas | `#17314C`, **11.90:1** | `#132C35`, **13.13:1** |
| Muted text on canvas | `#526574`, **5.42:1** | `#526664`, **5.49:1** |
| Action / selected | `#174F73`; white text **8.74:1**; action-colored text on canvas **7.83:1** | `#0B6670`; white text **6.67:1**; action-colored text on canvas **6.00:1** |
| Functional border against canvas | `#71808B`, **3.64:1** | `#697E7A`, **3.88:1** |
| Geometry / material | Quiet 8px field corners, 16px grouping surfaces; portrait imagery and broad solid copy plane | 8px field corners, flatter ruled rows, 16px scenic band corners; no fake departures-screen glow |

The same local opaque-sRGB calculation method and limits as §4.4 apply. Hover/pressed/disabled/focus and photo-composited pairs still need individual verification; no unlisted pairing is certified.

## 5. Hero and search composition

### Content and hierarchy

1. **First read:** one image + a brief heading, treated as one composition.
2. **Second read / primary task:** the full, solid flight form, not a decorative “start” card or a second marketing CTA.
3. **Third read:** genuine selected context, saved/recent choices, or destination inspiration. No customer proof invented to fill the reference's lower-left corner.

Suggested copy is a proposal, not newly discovered product evidence:

| Role | Indonesian | English |
| --- | --- | --- |
| Heading | Lihat Indonesia dari sudut baru. | See Indonesia from a new angle. |
| Explanation | Bandingkan penerbangan domestik, pilih kursi, dan coba pemesanan simulasi. | Compare domestic flights, choose a seat, and try a simulated booking. |
| Primary action | Cari penerbangan | Search flights |
| Simulation disclosure | Prototipe pemesanan. Tidak ada tiket atau pembayaran nyata. | Booking prototype. No real tickets or payments. |

Do not add “best price”, “instant refund”, “24/7 support”, “verified partner”, “live fares”, scarcity badges, or “thousands of travellers” unless there is evidence and real functionality. Do not use a realistic airline logo row as implied partnership proof.

### Reflow specification

The thresholds below are starting layout bands, not claims of completed browser verification. The actual transition occurs when content ceases to fit, including Indonesian and 200% text enlargement.

| Band | Header / photo / type | Search and supporting content |
| --- | --- | --- |
| Narrow, 320–599px | 16px page gutter; compact wing/name header; a discoverable language/account/menu arrangement. Photo introduction roughly 240–320px tall at default text, allowed to grow; 32–40px headline. No notched frame, fixed full-screen hero, or aircraft/profile diagram | Opaque form in normal flow immediately after introduction. From and To are full-width rows; swap is a labelled 44px control. Date, optional return date, travellers/cabin, then full-width Search. Do not force a calendar pair onto 320px. Keep disclosure near the task, not only in the footer |
| Intermediate, 600–1199px | 24px gutter; 48px headline; intentionally shorter wide crop, not a stretched phone panel. Wrap utilities or use labelled secondary navigation before they collide | From/To can form a two-column route group when the real labels fit. Dates/travellers/action occupy a separate row or wrap to two rows. A modal/sheet remains within the viewport; no desktop popover escaping an edge |
| Wide, 1200px+ | Solid header about 72px; outer photo inset about 32px, 24px radius; content max-width about 1280px. At 1440px this gives an 80px content alignment. Default photo height about 400–480px, never a fixed viewport-height trap; 64px headline | Solid search surface with 24px internal padding, optionally overlapping the image by 24px in document flow. A single form row is allowed only if every field fits: round-trip + long EN/ID labels often need a second row. Origin/destination identity must not become unreadable to maintain a fashionable strip |

Only the photo layer may be cropped. Positioning the search surface must not clip calendar popovers, focus outlines, error text, or enlarged content. Do not place it in an absolutely positioned box with a fixed hero height.

At default narrow text, the first route field should be visible without scrolling through a second illustration/diagram. At enlarged text or short landscape heights, let content grow and scroll rather than shrinking typography to hit a fold target.

### 5.1 Numeric layout specimen and mobile anatomy

**Wide A specimen, 1440px viewport:** one 1280px content grid centered at x=80; 24px column gutters; a 72px masthead. The scenic panel may be wider, inset 32px, but header, text and form keep the shared x=80 alignment. Use roughly a 400px-high photo at default text, allow the text/content region to grow, and anchor the solid search surface with a 24px overlap that still participates in flow. The default wide form should use **two deliberate rows**, not promise that six long fields fit on one strip: route pair + swap together; dates/travellers/search together. A displayed return date must never evict the city identity or turn a date input into a 90px slot. Search surface padding 24px, inter-field gap 16px, input/action height at least 52px. These values specify the first specimen, not a fixed-height screenshot to force on every translation.

**320px A specimen:** 16px page gutters yield **288px** of page content. A 64px masthead can contain a 24/32px mark + legible name and two 44px utilities only if their measured text fits; otherwise move account/secondary navigation into the menu, never shrink utility hit areas. A two-button 88px EN/ID segment is not mandatory in the top row. Do not put brand + full desktop navigation + 88px segment + account into 288px.

Recommended vertical flow at default text:

1. Compact header; accessible menu/language entry points remain visible.
2. About 16px separation, then a short scenic introduction, around 232–280px as an initial art-direction target—not a fixed maximum. Headline can take three lines; do not hard-code an English two-line break. Secondary text may sit on the solid plane below if the crop cannot support readable contrast.
3. About 16px separation, then the **real opaque search form** in normal flow. One-way/round-trip control; From; labelled swap; To; Departure; Return when applicable; Travellers/cabin; full-width Search; visible simulation disclosure. With 16px internal padding, a 288px form has **256px** of inner content, not 288px. All popup/sheet sizing must use that real remaining width.
4. Recent/saved destinations as compact rows if populated; then a restrained destination story. Do not add avatars, statistics, scenic cards in every field, or another hero.
5. Any global bottom navigation reserves its actual height + safe area in the page. Checkout uses one primary action context instead of stacking a global nav, comparison drawer and payment bar.

This exposes the route task much sooner than the saved 393px aircraft/profile screen. It is a design target, not a promise that a complete form fits inside one 640px-tall phone. At 200% text, user text-spacing overrides or short landscape height, allow more vertical scrolling; keep the task intact rather than shrinking it back into the original fold.

**Photography placement by direction:** A's landscape keeps a distinct landform away from the headline's calm region; B's full portrait belongs only on wide layouts, with a separate shallow phone crop; C's photo is a short contextual band, not a second screen before results. None should stretch. For a 1280px displayed image, a 2× export needs around 2560 source pixels across before crop; the checked 1000px landscape files do not meet that. Until the parent resolves the wide source, cap a local fallback closer to 960px at 1× or use the solid-copy split honestly—never assert a retina-quality hero from an upscaled thumbnail.

### Form details

- Visible persistent labels; city as the first line and airport/code as the second where needed. The picker exposes the complete name. No disappearing placeholder-only labels.
- Put one-way/round-trip directly above the date controls. Selecting round-trip reveals an explicitly labelled return date and preserves other input. Do not imply an unsupported multi-city mode.
- Give swap a verb label/accessibility name (“Tukar asal dan tujuan” / “Swap origin and destination”), a 44px target, and enough separation from airport choices.
- Travellers/cabin opens a real count/cabin control; its summary says the current values. It is not a static photo chip.
- Search uses the supported simulation data and gives a loading state, inline validation, and a way to recover. A route suggestion must change the actual form state, not only decorative hero copy.
- Below search, recent/saved routes are compact text rows if those features work. Destination imagery belongs in a restrained secondary section; no forced bento, testimonial bar, or repeated full-bleed heroes.

## 6. Dense downstream booking states

**Same brand, different density:** remove scenic photography from results and checkout. Keep paper/forest/red, the small wing, a compact route summary, and the same field/action anatomy. Editorial calm does not mean giant type or generous empty space between every fare fact.

| State family | Required hierarchy and behaviour to preserve | Narrow / failure treatment |
| --- | --- | --- |
| Results, sorting, filters, comparison | Route + date/travellers first; flight time/duration/stop information second; clearly scoped fare/total and Select action together. Label per-person vs booking totals accurately from the model. Show fee/tax breakdown only where the data exists | Stack identity/time, then amount/action; use labelled filter/sort controls. Comparison becomes aligned per-flight sections rather than tiny desktop columns. Keep choices and filters on return |
| Loading, no results, request failure | Distinguish “loading”, “no matching flights”, “filters exclude results”, and an actual error. Do not use fake busy animation to conceal a dead action | Status announcement; preserve entered route; offer the relevant retry, edit-search, or clear-filters action. No empty-state invented fare |
| Flight/fare details | Explain baggage, cabin and conditions only from supported fixture data; keep selected flight/price visible with the continuation action | Expandable plain sections; no hover-only disclosures, clipped fare rules, or colour-only fare tiers |
| Passenger form / account / validation | Persistent labels, selected itinerary, genuine required/optional fields, concise field-level errors. Keep guest/account behaviour consistent with the existing application | Single-column form; input text ≥16px; keyboard must not cover the error or next action. Error summary links back to the relevant field |
| Seat selection | Seat number, passenger assignment, available/selected/unavailable legend, and any modelled cost. Use explicit state and selected text/check, not only colour. Column labels must align with the corresponding seat targets | Keep ≥44px targets and 8px target gaps. At 320px/large text, use an explicitly labelled, keyboard-reachable bounded diagram scroller and an equivalent seat-list selector if the map cannot fit. Global page overflow or shrunken targets are not acceptable fixes |
| Payment choices / promo / invalid / processing / failure | Prominent **simulated payment** disclosure; amount, selected method and final action agree. Voucher feedback distinguishes invalid, applied, and removed. Never request real card/bank secrets to make a prototype convincing | Opaque surface; one final action. Processing prevents accidental repeated submission while showing progress. On failure preserve safe data and offer retry/change method without implying money moved |
| Success / ticket / print | “Simulated booking complete”, matching route/date/passengers/seat/amount, visible simulation marker, reachable booking return. Print retains the marker and meaningful text | No photographic backdrop; no mock boarding-pass barcode represented as valid. Download/print/copy are labelled example actions unless actual browser behaviour is verified |
| Booking list / reschedule / cancel | Keep original versus updated itinerary and final status unambiguous. Confirm cancellation before changing the state; a simulated cancellation is not a bank refund | One selected booking at a time; meaningful empty state. Back, ticket, print, locale and booking-return paths must stay in the correct original/rescheduled/cancelled branch |
| Help / saved / promotions | Working saved state, actual supported offers, and help content with reachable return paths | No invented agent identities, service-level promises, countdown offers, or permanent decorative “online” indicators |

For all interactive components, specify default, hover where applicable, pressed, focus-visible, disabled, selected, loading, empty, and error states as applicable. Use state text/icons in addition to colour. Modal/sheet requirements: labelled title, close control, focus entry/containment/restoration, Escape where appropriate, usable scrolling, and no background keyboard access while modal. Native saved links are not proof those behaviours work.

Reserve bottom safe-area space for any mobile navigation or checkout action. Do not stack a fixed global bottom nav and a fixed payment bar over each other. During checkout, prefer a compact Back/step context and one primary bottom action, or put the action in flow if the keyboard/viewport leaves insufficient space. The last control and simulation disclosure must remain reachable.

The native prototype is a linked preset simulation, not shared reactive application state. Preserve the documented boundary: arbitrary inputs, repeated booking mutations, and cross-branch persistence need runtime verification, not merely new native frames. Do not silently replace demonstrated working branches with prettier dead ends.

## 7. Conscious exceptions and hard exclusions

| Decision | Purpose / limit |
| --- | --- |
| Local photo scrim is allowed | It establishes text contrast over a changing image. It is not permission for gradient buttons, orange radial surroundings, glow, or gradient headers |
| One generous photo radius is allowed | It marks the scenic region. Fields/buttons can use a restrained 8–12px radius; routine rows remain flat. Do not make every utility a pill |
| Opaque search surface may overlap by 24px | It connects discovery to the task, while remaining in flow. No floating cards that obscure the picture's subject or other controls |
| One source of warmth is enough | The photograph and neutral canvas carry warmth; red marks action. No gold accent punctuation copied from the reference |
| Familiar icon library may remain | Existing icons communicate search, seats, baggage and account. No new icon dependency is justified just to avoid a recognisable library; remove irrelevant/decorative icons instead |
| A bounded seat diagram may scroll horizontally | Six genuine seat columns cannot always fit while preserving targets. Scope scrolling to the named region and provide an equivalent selection route; do not make the entire page horizontally scroll |
| Short response motion is allowed | About 120–200ms for state feedback, without blocking input. Respect reduced motion. No orbiting planes, auto-advancing carousels, countdown theatre, or scroll-jacking |

**Never copy:** the reference wordmark/shield, slogan, unique header cutout, road/car photograph or its crop, phone number, renewal wording, family count, avatar identities, insurance pricing/card contents, exact tile proportions, or its full page composition. Abstract its hierarchy and tonal discipline, not its identity or claims.

**Never add:** fake metrics, fake avatars/testimonials, partner-logo bars, real-airline operation claims, unsupported scarcity/badges, fabricated destination captions, fake payment success, synthetic “live” statuses, or a background gradient used to compensate for weak imagery.

## 8. Parent implementation and acceptance handoff

These are required follow-up checks, **not checks completed by this document**:

1. **Photo and identity specimen first, only after the parent's research gate:** verify asset provenance, full-size and narrow crops, final composite contrast, native/web font resolution, the selected mark at **16/24/32/44/64px**, and the real EN/ID header before duplicating screens. Candidate geometry is not raster acceptance.
2. **Search across widths:** inspect 320, 393, 600, 768, 1024, 1280 and 1440px, plus transitions between them; both locales; one-way/round-trip; long airports; keyboard-open/short landscape; 200% text enlargement. Wider-than-screen errors cannot be hidden with page-level clipping.
3. **Dense representative flows:** results/filters/empty/compare → flight details → passenger validation → seat selection → simulated payment invalid/processing/error/success → booking/ticket/print → reschedule/cancel, preserving selected identity and amounts.
4. **Accessibility independently:** keyboard-only order, visible focus, labelled controls, modal close/restore, announcements, target size/gaps, reduced motion, no colour-only meanings, and fixed-bar clearance. Check screen-reader output if that verification is claimed.
5. **Saved deliverables independently:** production assets actually copied/bundled; native document reopened; key fonts/geometry/links rendered again; original versus rescheduled ticket/print branches inspected. Old successful exports are baseline evidence, not acceptance for this revision.
6. **Honest closure:** list source/native/runtime/visual coverage separately. Do not turn a colour-ratio calculation, contact sheet, node count, or saved interaction ID into a production-readiness claim.

### Outstanding decisions

No strategic question blocks the recommendation of direction A. The parent still owns the original 120-minute gate, final identity approval, image sourcing/rights and actual type/crop/runtime acceptance. If a new photo is unavailable, use the attributed daylight Padar image honestly with a suitable crop/resolution limit, or choose B's solid-copy split; do not invent a sunset or substitute the supplied insurance artwork.

### This child's completion ledger

- Completed: local reference analysis with image-space estimates; saved Atlas visual review; read-only native archive metadata/geometry inspection; actual local font-file/licence/axis/feature and limited glyph inventory; OS fontconfig resolution; three opaque-palette contrast calculations; three differentiated concepts; all-five-size candidate logo geometry; and one recommended responsive/state specification.
- Not performed: external research/catalog consultation, new font/image rights verification, installs/downloads/paid generation, UI/native/source/shared-plan/test edits, source build/tests, fresh browser rendering, prototype playback, accessibility runtime testing, or **16/24/32/44/64px raster proof** of any proposed optical/new mark. The 120-minute gate is not attested by this child.
- Only authored deliverable: this document. Provider token/cost events were not supplied to this child; no usage or monetary figure is invented.
