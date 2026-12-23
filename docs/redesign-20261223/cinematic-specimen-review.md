# Cinematic specimen review

**December 23, 2026. Independent, bounded native-specimen critique.**

## Decision

**Continue with A / Framed view, conditionally. Do not bulk-propagate these specimens unchanged.** A is a genuine structural departure from rejected Selat and the strongest transfer of the requested reference. The first repair should be the shared booking-panel material: the contract requires an opaque foreground form, but all four discovery specimens currently use a translucent glass form container. The narrow Indonesian segment and incomplete results-control anatomy also need correction before repetition.

This is a composition/geometry review, **not approval of a functioning prototype, production frontend, complete native atlas, accessibility conformance, or packaged deliverable**. No production implementation was exercised.

## Authority and exact evidence

Read the actual [requested cinematic reference](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/reference-reset/requested-cinematic-reference.png) and [rejected Selat contact sheet](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/reference-reset/rejected-selat-layout.png), the active [layout-replacement contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/layout-replacement-contract.md), [Liquid Glass contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/liquid-glass-contract.md), and [reference reset](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/reference-reset.md).

All six supplied PNGs were individually opened and visually inspected, not inferred from a contact sheet. Layer IDs below refer only to the saved [02-explorations.figcraft](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/02-explorations.figcraft), read through its ZIP `document.json` with `source` inheritance resolved. No shared FigCraft UI/MCP was used.

| Individually inspected export | Pixels | Native root | Review result |
| --- | --- | --- | --- |
| [Discovery A, desktop](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/discovery-a-desktop.png) | 1440 × 1000 | `15252` | Strongest reference-led composition; form material needs repair |
| [Discovery B, desktop](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/discovery-b-desktop.png) | 1440 × 1000 | `15307` | Meaningfully different exploration, weaker reference fit; nested glass |
| [Discovery A, EN phone](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/discovery-a-mobile393.png) | 393 × 1100 | `15354` | Deliberate portrait adaptation; fields remain comfortably readable |
| [Discovery A, ID narrow phone](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/discovery-a-mobile320-id.png) | 320 × 1100 | `15394` | Labels visible, but two-line trip label consumes its vertical padding |
| [Results, desktop](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/results-desktop.png) | 1440 × 1000 | `15434` | Readable opaque rows; filter/detail/compare anatomy is incomplete |
| [Checkout, desktop](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/review/checkout-desktop.png) | 1440 × 1000 | `15517` | Coherent form/summary workspace; monetary row is not layout-safe |

Canonical local guidance read: [Avery absolute rules](/home/kiki/.claude/skills/avery-design-absolute-rules/SKILL.md), [Design System](/home/kiki/.claude/skills/avery-design-system/SKILL.md), [UI/UX](/home/kiki/.claude/skills/avery-uiux/SKILL.md), [Apple Design](/home/kiki/.claude/skills/apple-design/SKILL.md), [Avery Apple](/home/kiki/.claude/skills/avery-apple/SKILL.md), [anti-ui-slop](/home/kiki/.claude/skills/anti-ui-slop/SKILL.md), and [antislop core](/home/kiki/.claude/skills/antislop/SKILL.md). The complete canonical Avery workflow/resource guides, available canonical gates, typography/layout, mistake-prevention and craft references were also read. Supplied reference and active contracts govern; generic anti-glass defaults, demands for cinematic motion, setup workflows and broader catalog consultation do not expand this assignment. No complete package-workflow or new external-resource-consultation pass is claimed.

## Ranked material findings

Priority is local to this specimen gate: **P1** requires correction before accepting the affected shared direction; **P2** is a concrete refinement to resolve before repeating that component. A gap at this stage is not evidence that the existing production app is broken.

### 1. P1: Discovery gives the dense booking form the wrong material role

**Where:** A desktop search `15283`, B search `15330`, A 393 search `15367`, A 320 search `15407`; B rail `15311` and its glass navigation children, including `15316`.

**Evidence:** Each discovery search container has a warm-light fill at **0.8117647 opacity**, a native `glass` effect with frost `16`, and a drop shadow. The exports consequently show a gray transmitted surface around the fields, trip choice, action and simulation disclosure. Individual fields are solid, which is useful, but does not make their enclosing form an opaque reading surface. Both active contracts explicitly require that foreground panel to be opaque. B additionally puts glass navigation pills inside a glass continuous rail, directly opposing the no-nested-glass rule.

**Smallest repair:** Give the shared discovery form an opaque warm-light fill and remove its glass effect. Keep its current lower-right placement, field contrast and restrained separation shadow. Retain meaningful glass on photo-backed navigation and contextual route controls; do not remove all glass merely to satisfy a generic style filter. For B, choose either a glass rail with unglazed child controls or separate glass controls without the rail.

The results route editor `15449` and checkout progress rail `15532` are functional chrome rather than dense content, so they are not the same violation. However, their current glass over an otherwise blank light page conveys little transmission; an opaque baseline is sufficient unless an actual overlapping/sticky state establishes the material's purpose. Checkout form `15540`, summary `15563`, and flight rows correctly remain opaque.

**Recheck:** Fresh native exports of all four discovery panels after the shared repair; keep normal, selected and disabled labels readable. Runtime transparency/contrast fallbacks remain a separate later check.

### 2. P1: Results is a readable shell, not yet a preserved task workspace

**Where:** Results filters `15465` with value text nodes `15468`/`15470`; flight rows `15480`, `15492`, `15504`; discovery traveler controls.

**Evidence:** Airline and departure-time options are each a single multiline text block. There are no individual selection indicators, selected-filter treatment or reset affordance. Rows expose only “Choose flight”; **flight details and comparison controls are absent** from the visible/native row anatomy. The discovery traveler field says only “1 adult,” without a visible cabin value or a discoverable cabin affordance. These are existing user jobs preserved by the replacement contract, not requests for new airline services.

**Smallest repair:** Design actual separately selectable filter rows, visible current selection and clear reset behavior; retain appropriate transit filtering. Add a quiet row-level details action and compare selection with a bounded comparison surface. Expose the current cabin with travelers or through a clearly named traveler/cabin control. Specify a reachable swap action and round-trip/return-date presentation in the search-control family without forcing all advanced controls into the default panel. The scoped round-trip limitation must remain honest; this does not ask for a separate return-flight inventory flow.

This requires representative affordances and states, not another full frontend audit or immediate completion of every native journey. Existing row widths and readable price columns are a sound base. No dead native control is being mistaken for a failed web control: wiring status is recorded separately below.

### 3. P2: The 320px Indonesian trip label fits the outer button, but not its padding budget

**Where:** ID 320 trip row `15408`; targets `15409`/`15411`; labels `15410`/`15412`.

**Measured evidence:** The row is **240 × 48**. Its two targets are **116 × 44**, separated by **8px**. Each has horizontal padding `16`, leaving **84px** for text. “Sekali jalan” takes one 20px line; “Pulang pergi” wraps into a **40px-high** text node at local `y=2` in a 44px-high target. That leaves **2px above and below**, rather than the authored `8px` vertical padding. The current PNG shows both words; **this is not a claim that the label is presently clipped or that the target is under 44px**. It is an intrinsic content-budget defect and poor default fit for a component about to be repeated.

**Smallest repair:** First try `8px` horizontal padding in both equal-width targets, giving **100px** text width at the same 14px/20px text role; remeasure the actual native glyphs. If the two-line label is intentional, make **both** targets at least `56px` high, grow the trip row/panel with content, and preserve the 8px vertical padding. Do not reduce the label font, clip the second line, or apply document-wide overflow hiding. Recheck both selections and both languages; enlarged text remains unverified until separately rendered/tested.

### 4. P2: Task pages still spend their leading hierarchy on marketing copy

**Where:** Results title group `15446` and checkout title group `15529`.

**Evidence:** “Choose your next view.” and “Make the journey yours.” occupy the primary title role while actual route/task identity is relegated to a subtitle. Results puts its editor at `y=248` and the first flight at `y=432`. The replacement contract specifically switches results to a compact task workspace with no intervening marketing. Checkout is structurally better than the rejected repeated image-sidebar template, but its heading does not identify the current passenger-details task.

**Smallest repair:** Lead results with “Jakarta → Labuan Bajo,” followed by date/travelers/cabin and the compact editor; move sorting and rows upward without shrinking targets. Lead checkout with “Passenger details” or an equally precise current-step title and preserve itinerary context. Keep the existing brand typography and three-stage progress treatment. Emotional display copy belongs in discovery, where it has a clear job.

### 5. P2: Checkout's base-fare alignment is a string of spaces, not a monetary row

**Where:** Checkout base-fare text `15567`.

**Evidence:** The saved text is `Base fare                         IDR 1,200,000` in one 400px-wide proportional-font node. The export shows the amount ending well before the summary's trailing content edge. The intended label/value relationship depends on literal spaces, so a translated label, different fare or font substitution has no reserved value column.

**Smallest repair:** Replace it with a native horizontal row containing separate label and trailing-aligned amount nodes; reserve independent value space and use tabular numerals if the actual face supports them. Define a stacked narrow fallback. This is the right moment to fix the reusable financial row, before extras/discount/review/ticket variants inherit the same cause.

## Strongest reference-led direction

**A's hierarchy should remain the base:** integrated in-scene navigation and centered brand island, large light central type, lower-left place context, and a lower-right working booking panel. It transfers the reference's foreground/background relationship without copying insurance claims, customer counts, avatars, phone number or premium. Reuse of the Padar photo is not itself a failure: the user rejected Selat's layout, not that asset. The light perimeter and portrait reflow are real compositional changes, not a palette-only reskin.

**Do not combine A and B indiscriminately.** B explores a genuinely different left-editorial/right-form arrangement, but its left brand and continuous navigation rail move away from the reference's defining centered island and central typographic event. Its combined “EN / ID · Sign in” control also collapses separate intents. Keep B as the alternate, not a reason to replace A's stronger reference anchors.

The main remaining optical gap in A is tonal rather than structural: the photo reads as a uniformly dark scenic backdrop, whereas the requested image preserves a strong lit subject/axis within its dark reading zones. A's saved scrim runs from about **74% dark tint at the top, through 40%, to 93% at the bottom**. Tune crop-specific/local scrims to recover recognizable bay/ridge detail and allow the warm perimeter to relate to the scene. Preserve text backing; neither an arbitrary 35% alpha nor a brighter screenshot is a contrast pass. No new image, orange filter, animation or moving background is required.

## Geometry and native-wiring findings, kept separate from runtime

- **Containment:** Source-resolved rectangular child bounds across all six roots showed no outer-parent overflow. This is a limited structural check, not glyph, padding, optical, scroll, or runtime proof. Finding 3 illustrates why outer containment alone is insufficient.
- **Desktop A:** Scene bounds are `(32,32,1376,936)` within 1440 × 1000. Booking panel bounds are `(760,544,600,376)` relative to the exported root, leaving 48px to the scene's right and bottom. It does not collide with the central copy or lower-left context.
- **Phones:** The 393 panel is `(24,304,345,432)` and the 320 panel `(24,280,272,432)`. Origin/destination fields begin at `y=385/465` and `y=361/441`, respectively. This supports the required near-first-viewport route-input placement. Header targets are 44px high; submit targets are 48px high. A 1100px-tall artboard is not proof of a real phone's viewport, keyboard clearance or scrolling.
- **Checkout:** The form is 864 × 620, followed by a 32px gutter and 448 × 560 summary. That creates a real form/itinerary/amount workspace rather than the rejected promotional image sidebar.
- **Saved action wiring is absent in this revision:** the six roots contain **320 records including the roots**. No `interactions` entries were found on them or after resolving their source inheritance; the composition page's `flows` array is empty. The four component instances are brand-lockup instances, not inherited button actions. Historical interactions elsewhere in the document do not wire these new controls.
- Consequently, search, language, menu, account, trip selection, sort, flight choice, return and checkout continuation are currently **visual intentions**, not demonstrated native connections. Do not route every airline's choice into the fixed Garuda checkout merely to add edges: the saved checkout represents only Garuda's 06:15 → 09:30, IDR 1,200,000 fixture. Preserve identity/price or explicitly label a limited preset when wiring it. None of this establishes a web interaction failure or runtime pass.

## Evidence limits and handoff

**Established:** direct visual inspection of both supplied references and all six named PNGs; saved layer/material/geometry inspection; source-resolved containment; absence of saved interactions on this exact specimen set. Positive observations concern these six compositions only.

**Not established:** live font availability/substitution report, FigCraft presenter playback, a fresh supported-reader reopen/re-export by this reviewer, browser control semantics, focus/keyboard/inert boundaries, measured text/non-text contrast, solid/forced-colour/reduced-motion fallbacks, 200% text/text spacing, the opposite locale at every width, intermediate widths, phone results/checkout, selected/error/pending/retry states, persistence, print, packaging/offline integrity, or all 216 replacement roots. A ZIP parse and font metadata are not native-reader/font-runtime proof. The supplied exports were reviewed as the parent's fresh 02 exports; this reviewer did not regenerate them.

No builds, installs, services, servers, browsers, shared FigCraft operations, production/test edits, or subagents were used. The only written file is this report. The completed frontend audits were not repeated. No provider usage events or billing records were supplied, so no token or monetary totals are stated.

### Fingerprints of reviewed inputs

```text
02-explorations.figcraft       7042c1f39e0aad6d1e7f9ea5ea42c9bfed1f0bcdba525b5bbc78a5f17158cef1
requested-cinematic-reference e0b88d1bc1344d70da28477eff3e5b63eaab19f08aa7c8b1eabb99e869af695d
rejected-selat-layout          f133b6c15d2df3b8403282469bc7bbf095501991b6f5334f8b982abcf6e5154b
discovery-a-desktop.png        60ee9287f7ca95e17ca102c788343d1208499267d18004ac7122edc5ca96ee32
discovery-b-desktop.png        c13bd89abfe12fb3d5f910f86fea701e774a532634d644d2432738695403d881
discovery-a-mobile393.png      7691b42fe5a1566a59d8077a24b499b6d097998ffd08f8ae1ae6c7528c5e579d
discovery-a-mobile320-id.png   1e1557bb0239e21dce84b03b631b456551ae73f259150d076d33aa68a95a29da
results-desktop.png            cefaee02323bc5aced262bf256e9dbde31e545f329f538a2009febf83b7bdf7c
checkout-desktop.png           92fdbba2b52cb46c3fe20bba02815065475cd6db7533cea064c5c66e10946acb
```
