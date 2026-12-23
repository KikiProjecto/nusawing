# Cinematic native content/wiring — final bounded review

December 23, 2026. **Static review complete; revision 06 is not approved without the corrections below.** Four P1 content/wiring findings were sent immediately to the parent and acknowledged. This reviewer made no native/source/test changes. Parent-only fixes, revision 07, final renders and the newly requested compact discovery/gallery/menu redesign are **not rechecked by this report**. The previously known flow-start page-placement defect is excluded from duplicate findings; the parent reports it fixed in 07.

## Authority, method and checked scope

- Read the [layout contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/layout-replacement-contract.md), [Liquid Glass contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/liquid-glass-contract.md), project instructions and canonical Avery gates/mistake-prevention guidance. Existing resource-consultation accounting was not reopened: the explicit assignment forbids a new research catalog. Graph tools are unavailable; direct native inspection was used.
- Authoritative input: [06-cinematic-journeys.figcraft](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/06-cinematic-journeys.figcraft), not a generated screenshot or command-success count. Read its `document.json` directly and recursively resolved mirror `source`, serialized `kind`/instance properties, text, fills and saved actions. Source/default strings were not mistaken for overridden visible text.
- **204 canonical roots**, 51 states × Desktop/Mobile × EN/ID, on pages **15717–15720**. Inspected **13,862 contained native records**, including **7,518 mirror records**, **3,398 resolved instances** and **6,812 resolved text leaves**. Read complete EN/ID desktop content and headings/action promises; compared corresponding mobile text, retained values and family destination identities, inspecting the intentional differences. No hidden canonical records were found.
- Canonical sizes: 100 roots at 1440×1024, 100 at 393×852, two review-only full-page roots at 1440×2000 and two at 393×3540. These are saved design dimensions, not responsive/runtime verification.
- Reconciled **all 2,756 canonical saved navigate actions** to the applied registry: no missing/extra action pairs, absent targets or cross-viewport destinations. Only language controls change locale. EN/ID role/destination parity agrees. Also checked the registry's **30 additional narrow-specimen links** structurally; all resolve, accounting for its 2,786 total links.
- Checked **408 locale controls**: actual EN/ID label, current selected component, counterpart locale, same viewport/state and action destination agree. **196/196 active roots** are graph-reachable from the eight intended starts; the eight unreachable roots are exactly the declared `discovery-full` / `scrolled` review-only specimens. Reachability is a saved-action graph result, not presenter playback.
- Checked all **44 registered disabled controls** (including narrow specimens): none has activation wiring. Canonical occupied seats use the occupied master; the four pending submit buttons use the disabled master. The pending screen's *other* active exits remain the defect in F1.

## Prioritized findings — immutable revision 06

### F1 — P1: pending/uncertain ordinary actions bypass the represented save lock

The pending screen explicitly says not to submit twice and disables its final submit. Nevertheless ordinary progress and promo actions navigate to a review with an enabled submit. The uncertain-response screen says to check bookings before retrying but also offers a direct ordinary return to that same enabled review. This contradicts the contract's reconciliation-before-retry rule even in a static journey specification; it is not a complaint that native presets lack a real network request.

| Variant | Pending root: active progress / apply-code → enabled review | Uncertain root: active apply-code / Back to review → enabled review | Enabled submit |
|---|---|---|---|
| Desktop EN | 17886: **17919 / 17959 → 17351** | 18019: **18092 / 18121 → 17351** | 17448 |
| Mobile EN | 21298: **21333 / 21370 → 20875** | 21403: **21475 / 21504 → 20875** | 20971 |
| Desktop ID | 24817: **24850 / 24890 → 24282** | 24950: **25023 / 25052 → 24282** | 24379 |
| Mobile ID | 28229: **28264 / 28301 → 27806** | 28334: **28406 / 28435 → 27806** | 27902 |

**Shared repair:** lock ordinary edit/progress/method/promo exits while pending or uncertain; retain clearly labelled safe reconciliation/outcome inspection. Disabling only the final button is insufficient. Parent explicitly accepted this repair. **Recheck:** enumerate every action on all eight affected roots and verify no ordinary edit/reset path immediately re-enables submission before reconciliation; then separately test the web's mutation lock and uncertain-response handling.

### F2 — P1: “Lowest fare” selection contradicts visible result order

All four unfiltered results states select **“✓ Lowest fare” / “✓ Tarif terendah”**, but list Garuda at **Rp 1,200,000** before Batik at **Rp 1,050,000**. Both are comparable one-way Economy base fares per adult. Static sample pricing does not make that order truthful.

| Variant | Root | Selected sort text | Higher price before lower price |
|---|---|---|---|
| Desktop EN | 16386 | 16423 | 16438 before 16454 |
| Mobile EN | 19916 | 19955 | 19967 before 19980 |
| Desktop ID | 23317 | 23354 | 23369 before 23385 |
| Mobile ID | 26847 | 26886 | 26898 before 26911 |

**Shared repair:** parent accepted Batik-first ordering. Move the complete row and its corresponding detail/compare actions, not just price/airline strings. **Recheck:** ascending 1,050,000 → 1,200,000 and Batik→Batik / Garuda→Garuda details in both locales and viewports; the single-flight filtered state must remain Garuda.

### F3 — P1: cancelled booking navigation resurrects the active record

The cancelled state says the same sample booking **NW-482731 cannot be changed or restored**, yet its ordinary booking-navigation action opens the original active record, including Change date / Cancel actions. Other native state transitions are already available, so preserving the cancelled destination requires no arbitrary form reactivity.

| Variant | Cancelled root | Incorrect booking-navigation action → active root |
|---|---|---|
| Desktop EN | 18752 | **18765 → 18200** |
| Mobile EN | 22128 | **22146 → 21558** |
| Desktop ID | 25683 | **25696 → 25131** |
| Mobile ID | 29059 | **29077 → 28489** |

Desktop EN text 18784 is the contradictory no-restoration promise. **Shared repair:** keep these four navigation links on their corresponding cancelled state, as the rescheduled family's context-aware navigation already does. Parent accepted this repair. **Recheck:** confirm cancel → cancelled → booking navigation does not restore active actions, including a locale switch and phone navigation.

### F4 — P1: unselected-seat review silently acquires 12A before the advertised assignment time

The seats state explicitly displays **0/1 selected** and says automatic assignment happens **when saved**. Reviewing without selection instead already shows **12A**. The connected 12A toggle makes this observable: selected → deselect → review silently restores 12A before saving. This is an internal transition/copy mismatch, not a demand for arbitrary native seat inventory.

| Variant | Unselected root | “Review booking” / top review action → review | Review's already-assigned text |
|---|---|---|---|
| Desktop EN | 17065 | **17204 / 17098 → 17351** | 17405 (`GA 7026 / 12A`), 17464 |
| Mobile EN | 20585 | **20726 / 20620 → 20875** | 20928 |
| Desktop ID | 23996 | **24135 / 24029 → 24282** | 24336, 24395 |
| Mobile ID | 27516 | **27657 / 27551 → 27806** | 27859 |

Desktop EN assignment-at-save promise: 17104; ID: 24035. **Shared repair accepted by parent:** make native automatic-assignment copy honestly match the frontend's **assignment before review**. Do not retain the false “at save” promise. **Recheck:** both selected and unselected paths into review, the deselect/review sequence, passenger summary assignment wording and all four locales/viewport combinations.

## Other checked content and boundaries

- **Identity/amount chain:** fixed CGK→LBJ, Garuda GA 7026, Rani Puspita, one adult, Economy, QRIS and NW-482731 / NSDEMO agree through the selected-seat review, success and ticket fixtures. The complete displayed arithmetic is **1,200,000 + 132,000 + 45,000 − 150,000 = 1,227,000**. Sample insurance is explicitly selected and included. Error replacement TERBANG12 is visibly separated from the still-applied NUSAWING50 discount and unchanged total. This establishes consistency of the fixed record, not arbitrary passenger/cabin/extras propagation.
- **Distinct alternatives:** Batik ID 6522 remains Rp 1,050,000 with its own 08:45→12:10 / 2h25m detail; Garuda remains 06:15→09:30 / 2h15m. Both comparison actions reach their own detail. Batik explicitly disclaims silently becoming the Garuda checkout fixture.
- **Rescheduled ticket/print:** saved date is **26 December 2026**; the original **24 December** is identified as historical. Updated ticket/print/booking primary returns and booking-navigation actions remain in the updated family. Examples: 18368→18534→18368/18661; 18450 and header18381→18661. Locale controls preserve these states. Original ticket/print remains 24 December. No reschedule consistency blocker was found on these direct paths.
- **Truthful limits:** fixed airport/counter/date/method examples, round-trip→labelled one-way fixture, sample services/insurance, clipboard-feedback specimen, print-document specimen, demo account and unstaffed support are explicitly described on-screen. These were not escalated merely because static presets cannot edit/persist arbitrary values. No real airline availability, money transfer, valid travel credential, actual policy or staff response is promised. The eight review-only roots are not asserted as active landing journeys.
- **Opaque reading vs glass:** recursively resolved 204 field/field-error instances and 132 status/status-error instances inherit opaque solid, non-glass reading surfaces. Flight-row wrappers, checkout/form/price panels, ticket bodies and foreground booking panels also provide opaque surfaces. Examples: 16103 within16096; flight16430 within16429; passenger16909 within16903; price17430 within17389; error17825; ticket18315 and updated-ticket18396. Glass is confined to functional chrome: 16 route toolbars, 40 progress strips and 66 sparse navigation/route controls in the canonical set. This is a structural material-partition check, **not** crop-specific pixel contrast or Apple's native optical rendering.
- **Preservation:** baseline 05 hash matches the registry. All **11,398 baseline node records** remain; zero removed. The only changed baseline node is page15241, whose children append the additive library and two narrow specimens. No other baseline node properties changed. This review did not inspect unrelated historical screens as a new full audit.

## Evidence limits / handoff

Only serialized native structure, resolved text and saved-action wiring were tested. **Not tested here:** FigCraft reopen/render/export, glyph bounds, clipping/occlusion, pointer/scroll presenter playback, keyboard/focus/inert behavior, native control semantics, media-crop contrast, increased contrast/reduced transparency/forced colors/reduced motion, 320px runtime reflow, 200% text, text-spacing, web/backend requests, build/test suite, print dialog, clipboard, package/offline fidelity, or the parent's 07/future corrected revision. Parent owns those checks. A valid ID or graph edge is not proof of visible hitability or real execution.

Known flow placement was reported separately before this assignment; it was not repaired or re-audited here. New compact no-document-scroll discovery, small trip-photo strip, expandable floating gallery/menu and space-balance requirements arrived after this audit and remain **outside this immutable-input review**. Parent acknowledgement is not post-fix verification. Required closure: apply the four shared corrections, reread their native IDs, render the corrected affected screens, and perform the separate applicable runtime checks.

Provider usage/billing events are unavailable to this reviewer; no token or monetary total is invented. Only this report was written.

## SHA-256 inputs read

Hashes identify the reviewed bytes; troubleshooting was read for matching switch/state/content/save/coverage sections. Cached discovery skill entrypoints and canonical gates are listed separately. No remote consultation is implied.

| Input | SHA-256 |
|---|---|
| [/home/kiki/AGENTS.md](/home/kiki/AGENTS.md) | `ee743412a256510e5f893d340fdedfc8163830ef990e38e087c98d14498fdedb` |
| [/home/kiki/.xingchi/skill-index/avery-design-absolute-rules/SKILL.md](/home/kiki/.xingchi/skill-index/avery-design-absolute-rules/SKILL.md) | `39cad9ea23b41c40dfc9b20c4fa41bee678ba6cec3c4a02152c9b9bbcb45f906` |
| [/home/kiki/.xingchi/skill-index/avery-design-system/SKILL.md](/home/kiki/.xingchi/skill-index/avery-design-system/SKILL.md) | `fb00396284be2f9aa8be9af9fee402e2b2236b79da0095f4b1610fe8b40f8e30` |
| [/home/kiki/.xingchi/skill-index/avery-uiux/SKILL.md](/home/kiki/.xingchi/skill-index/avery-uiux/SKILL.md) | `50a6c47d5a8dc8efac76f15b60d2fc1cb4b97eeb8a389742efaa79672e19b932` |
| [/home/kiki/.claude/skills/avery-design-absolute-rules/SKILL.md](/home/kiki/.claude/skills/avery-design-absolute-rules/SKILL.md) | `3d9337d373e313cd3cb09797c085c71e8ef7ea3cd1736c23d8b846e57488290b` |
| [/home/kiki/.claude/skills/avery-design-absolute-rules/references/gates.md](/home/kiki/.claude/skills/avery-design-absolute-rules/references/gates.md) | `a7b4ca9e132aa955987d3fa22c7ff0b99a5762ac5341610f19f384ba45410df0` |
| [/home/kiki/.claude/skills/avery-design-absolute-rules/references/troubleshooting.md](/home/kiki/.claude/skills/avery-design-absolute-rules/references/troubleshooting.md) | `501e6cc8b6b4eb61b35db81bd12a8203ae5628648294578cee67585b8c75106c` |
| [/home/kiki/.claude/skills/avery-design-system/references/figcraft-mistake-prevention.md](/home/kiki/.claude/skills/avery-design-system/references/figcraft-mistake-prevention.md) | `0b063957d68bdd13d8c31549b336056c1a9f523a39b4ab124b23ad8183096e18` |
| [docs/redesign-20261223/layout-replacement-contract.md](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/layout-replacement-contract.md) | `41bc47ecb63e5cab6cdb541cb2b5ae9e2b72c65ef9390213b0c76450d16f9859` |
| [docs/redesign-20261223/liquid-glass-contract.md](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/liquid-glass-contract.md) | `7bb64d146fa9657167a5cffd119a858378aad0043a4cd84eb252b8c638634250` |
| [.figcraft-mcp-output/cinematic/05-identity-and-approved-specimens.figcraft](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/05-identity-and-approved-specimens.figcraft) | `69f8d748002da3aec8eb43cc3b4b96047bafbbf34a5292b6f397adf3a5a813d6` |
| [.figcraft-mcp-output/cinematic/06-cinematic-journeys.figcraft](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/06-cinematic-journeys.figcraft) | `697d3941173368e0c5349aa2de6d1af03f84e16248c5276a4f613beebb996df1` |
| [.figcraft-mcp-output/cinematic/journeys/applied-manifest.json](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/journeys/applied-manifest.json) | `cf6410d527f26d33b38e7eb6ce122a740aa6ee0bd02f6aa2e8f62b7d2a22dd63` |
