# NusaWing cinematic native migration plan

**Stage: research and static archive audit, December 23, 2026. Not a redesigned native deliverable or runtime verification.**

## 1. Authority, ownership and evidence boundary

The sole write made by this research worker is this document. The parent retains the live FigCraft document **2**, native mutations, source, tests, shared planning and all external-source research. No FigCraft MCP/native calls, native saves, servers, builds, installs, downloads or subagents were used for this audit.

Authoritative input: [NusaWing.figcraft](/home/kiki/Projects/projectKelompok/NusaWing.figcraft).

- Archive SHA-256: `7ca7924bf7ca251be315ef0d1fde123ab668f9ae5a70f764da5b5825cf375a85`.
- `document.json`: **7,310,030 bytes**; SHA-256 `d4f284ec751a149155b1084b1f3f7f2fcdc7176e4dd5d6d52dbbd01cbcdbc7f6`.
- ZIP CRC check passed. Thirteen members: JSON, eleven image payloads and `thumbnail.png`.
- JSON declares `format: "figcraft"`, `version: 1`, name `NusaWing`, `next_id: 15241`, current page `14248`. The file-format version is not the application version. Do not preassign new IDs from `next_id` or assume this document ID survives a reopen.

Counts below were recomputed from that exact JSON, not inferred from preview thumbnails. Font availability, rendered glyphs, image quality and live behavior were **not** checked by this worker. The [December 22 native report](/home/kiki/Projects/projectKelompok/artifacts/design/atlas-delivery-20261222/REPORT.md) and [current prototype notes](/home/kiki/Projects/projectKelompok/docs/figcraft-prototype.md) are historical evidence only; their pass counts cannot certify the future cinematic revision.

### Local guidance actually read

Loaded FigCraft UI/UX, Avery Design System and Avery Absolute Rules entrypoints. The skill-index copies have no linked reference files; the actual references were read from the existing local copies:

- [FigCraft UI/UX](/home/kiki/.xingchi/skill-index/figcraft-ui-ux/SKILL.md).
- [Avery craft gate](/home/kiki/.claude/skills/avery-design-system/references/figcraft-craft.md).
- [Avery mistake prevention](/home/kiki/.claude/skills/avery-design-system/references/figcraft-mistake-prevention.md).
- [Avery typography/layout](/home/kiki/.claude/skills/avery-design-system/references/typography-layout.md).
- [Avery required gates](/home/kiki/.claude/skills/avery-design-absolute-rules/references/gates.md), plus the local skillset integration/routing references.

Applied principles: preserve first; one native owner; specimen before repetition; real components, native variables/styles and auto layout; source/visible geometry and content identity are separate checks; saved actions are not playback; save, reopen and inspect the exact deliverable. The current brief's research-first, **native-before-code** sequence overrides the generic skill's code-first default. No broad resource-catalog or external-site sweep was undertaken by this worker; the parent owns those sources. Generic save-folder/default-device examples are not permission to change the parent's verified project-confined save route.

## 2. Exact baseline census

| Baseline page ID | Existing name | Top-level roots |
| --- | --- | ---: |
| 14248 | `05 · NusaWing / Atlas brand & components` | 7 |
| 15 | `01 · EN · Desktop` | 54 |
| 1 | `00 · Design system` | 2 |
| 8316 | `03 · ID · Desktop` | 54 |
| 1821 | `02 · EN · Mobile` | 54 |
| 10714 | `04 · ID · Mobile` | 54 |

**Six pages; 225 top-level roots = 216 journey roots + 9 library roots.** Every non-page serialized node belongs to one of those roots: **10,985 descendants/root nodes**, plus six pages = **10,991 serialized nodes**.

The nine library roots are `14249` (brand/component overview), `14255` (64px wing), `14351` (32px wing), `14353` (44px wing), `14784` (airport variant set), `14785` (Atlas background), `15178` (seat headers), `6943` (original system board) and `7228` (Studio system board). Nine roots does **not** mean nine reusable components.

### Serialized schema is inherited, not a flat layer dump

`nodes` is an object keyed by stringified numeric IDs; `pages` is an ordered ID list. `children`/`parent` form the hierarchy. Geometry uses six-element `transform` arrays, `layout`, `child_layout`, `width` and `height`. `variables.collections` and `variables.variables` hold token records; node bindings are stored under `bound`. Text uses `style`, sometimes `styles.text`/`style.style_id`. Do not assume a REST/Figma schema or rewrite this JSON into a different model.

**4,882 nodes have `mirror: true` and a `source` ID but no top-level `type`.** Their `kind` can carry an instance/text override, or be absent. Resolving a node means inheriting its source, applying `kind`, then applying the node's explicit record. Every current source points to a non-mirror source node; there are no source-to-source chains in this archive. A parser that drops nodes without `type` loses almost half the document.

| Resolved node kind | Count |
| --- | ---: |
| Page | 6 |
| Frame | 2,910 |
| Main component | 16 |
| Component set | 2 |
| Instance | 2,418 |
| Text | 5,069 |
| Rectangle | 168 |
| Ellipse | 117 |
| Vector | 285 |

The 285 resolved vectors comprise 67 ordinary vector nodes and 218 mirrored descendants. The archive also has **two shared vector payloads**; `vectorRef` is an array reference, not an external asset URL. Preserve those payloads and inline networks. The resolved types above sum to 10,991; counting only explicit `type: "component"` is insufficient for instance auditing.

### Existing native token/style adoption

- **24 variables in three single-mode collections**: Color `VariableCollectionId:1` (IDs 1–12), Space `VariableCollectionId:2` (13–21), Motion `VariableCollectionId:3` (22–24).
- Color names, in ID order: `canvas`, `surface`, `panel`, `soft`, `accent`, `accent-hover`, `accent-pressed`, `text`, `muted`, `border`, `success`, `danger`. The approved muted/border values are `#555F51` and `#737D6C`.
- Space values: 4, 8, 12, 16, 24, 32, 48, 64, 96. Motion values: navigation 240ms, desktop plane offset 180, mobile plane offset 64.
- **3,082 nodes have nonempty explicit bindings**; these contain 2,797 fill and 852 stroke bindings. Another 481 nodes have empty `bound` objects. Explicit bindings reference color variables only; there are **no stored space or motion variable bindings**. Token existence is not adoption.
- **Seven text-style records**: `S:1 Body` 16/24, `S:2 Secondary` 14/20, `S:3 Caption` 12/16, `S:4 Label` 14/20 SemiBold, `S:5 H3` 20/28, `S:6 H2` 24/32, `S:7 H1` 32/40, all Geist.
- Resolving mirror sources yields **2,283 text nodes referencing `S:4`**, and **2,786 text nodes with no `style_id`**. The other six style IDs have no resolved text users in this census. Updating seven style definitions is therefore not a typography migration.

This is usable semantic infrastructure, but not a centrally themed screen system. None of the 216 journey roots is an instance, and the **216 navigation containers are ordinary frames**, not one shared header master.

## 3. Canonical journey registry — retain every key

Treat `(revision, viewport, locale, screen-key)` as the identity. Baseline names use `Desktop / EN / search`, etc. In the new branch, use an explicit revision prefix such as `Cinematic / Desktop / EN / search` and structured metadata; do not find the first same-named frame across all pages.

For the table below, desktop defaults to **1440 × 1024** and mobile to **393 × 852**. `discovery-full` is the sole size exception: desktop **1440 × 2000**, mobile **393 × 3540**. Counts are 106 regular desktop + 106 regular mobile + two tall desktop + two tall mobile roots. `scrolled` is still a regular-size snapshot, not a tall page.

**These are baseline IDs, not IDs to reuse for newly created frames.** Populate the cinematic ID column in the parent's migration manifest from actual native returns.

| Canonical screen key | Desktop EN | Desktop ID | Mobile EN | Mobile ID |
| --- | ---: | ---: | ---: | ---: |
| `origin-picker` | 3017 | 8317 | 5298 | 10715 |
| `destination-picker` | 3069 | 8363 | 5335 | 10753 |
| `date-picker` | 3121 | 8409 | 5372 | 10791 |
| `details-batik` | 3163 | 8445 | 5399 | 10819 |
| `promo-east` | 3207 | 8483 | 5428 | 10849 |
| `promo-weekend` | 3245 | 8515 | 5451 | 10873 |
| `help-baggage` | 3283 | 8547 | 5474 | 10897 |
| `search` | 3324 | 8582 | 5500 | 10924 |
| `discovery-full` | 7261 | 8690 | 8200 | 11035 |
| `scrolled` | 12770 | 12989 | 12878 | 13097 |
| `search-roundtrip` | 3376 | 8798 | 5535 | 11146 |
| `travellers` | 3431 | 8909 | 5572 | 11260 |
| `results` | 3474 | 8946 | 5600 | 11289 |
| `filters` | 3531 | 8999 | 5642 | 11333 |
| `results-filtered` | 3580 | 9044 | 5676 | 11370 |
| `results-empty` | 3637 | 9097 | 5718 | 11414 |
| `details` | 3674 | 9128 | 5740 | 11437 |
| `login` | 3720 | 9168 | 5771 | 11469 |
| `register` | 3764 | 9206 | 5799 | 11498 |
| `auth-error` | 3813 | 9249 | 5831 | 11531 |
| `passengers` | 3858 | 9288 | 5860 | 11561 |
| `passengers-error` | 3908 | 9332 | 5892 | 11594 |
| `seats` | 3959 | 9377 | 5925 | 11628 |
| `seats-selected` | 4158 | 9570 | 6109 | 11813 |
| `payment` | 4357 | 9763 | 6293 | 11998 |
| `payment-methods` | 4407 | 9807 | 6328 | 12034 |
| `payment-promo` | 4451 | 9845 | 6357 | 12063 |
| `payment-invalid` | 4501 | 9889 | 6392 | 12099 |
| `payment-processing` | 4552 | 9934 | 6428 | 12136 |
| `payment-error` | 4592 | 9968 | 6453 | 12162 |
| `success` | 4629 | 9999 | 6475 | 12185 |
| `bookings` | 4670 | 10034 | 6501 | 12212 |
| `bookings-empty` | 4714 | 10072 | 6530 | 12242 |
| `ticket` | 4749 | 10101 | 6550 | 12263 |
| `ticket-rescheduled` | 14834 | 14928 | 15022 | 15100 |
| `ticket-print` | 4796 | 10142 | 6582 | 12296 |
| `ticket-print-rescheduled` | 14881 | 14975 | 15061 | 15139 |
| `reschedule` | 4843 | 10183 | 6614 | 12329 |
| `rescheduled` | 4885 | 10219 | 6641 | 12357 |
| `cancel` | 4929 | 10257 | 6670 | 12387 |
| `cancelled` | 4969 | 10291 | 6695 | 12413 |
| `promos` | 5009 | 10325 | 6720 | 12439 |
| `promo-detail` | 5057 | 10367 | 6753 | 12472 |
| `promo-copied` | 5098 | 10402 | 6779 | 12499 |
| `help` | 5135 | 10433 | 6801 | 12522 |
| `help-faq` | 5176 | 10468 | 6827 | 12549 |
| `support` | 5216 | 10502 | 6852 | 12575 |
| `support-sent` | 5258 | 10538 | 6878 | 12602 |
| `saved-destinations` | 7841 | 10572 | 7980 | 12628 |
| `saved-empty` | 7858 | 10589 | 7997 | 12645 |
| `compare-flights` | 7869 | 10600 | 8008 | 12656 |
| `aircraft-three-quarter` | 7896 | 10627 | 8035 | 12683 |
| `aircraft-side` | 7924 | 10656 | 8063 | 12712 |
| `aircraft-front` | 7952 | 10685 | 8091 | 12741 |

This is **54 keys × 2 languages × 2 viewport families = 216**. The four `discovery-full` and four `scrolled` roots are review specimens; retain them but do not pretend they are all navigated application states. The three aircraft keys remain explicit artwork/preset states even if the aircraft is no longer the opening hero.

## 4. What is genuinely reusable, and what must be rebuilt

### Actual main-component adoption

Counts are direct `kind.component` instance references across the whole archive, including library demonstrations.

| Main source(s) | Native identity | Direct instances | Migration implication |
| --- | --- | ---: | --- |
| 3 / 9 / 11 / 13, in set 14771 | Primary: Default / Hover / Pressed / Disabled | 181 / 1 / 1 / 81 | Reuse the state model after cloning. Hover/pressed are mostly library samples, not evidence of working hover behavior. |
| 5 | `Button/Secondary` | 1,765 | Largest seam, but used for navigation, chips, tabs and other roles; do not globally restyle all as one secondary CTA. |
| 7 | `Field/Default` | 160 | Existing shared field geometry/content can seed the new semantic field family. |
| 14255 | Wing 64 | 2 | Library usage only. Preserve legacy art rather than overwriting it for the new identity. |
| 14351 / 14353 | Wing 32 / Wing 44 | 108 / 108 | One per mobile/desktop journey root, respectively. Useful source swap seam, not an entire header component. |
| 14313 / 14317 / 14321, in set 14784 | Airport Default / Focus / Error | 1 / 1 / 1 | Library-only specimens; they are not the 160 actual form-field instances. |
| 14329 / 14341 | Route card / Journey note | 0 / 0 | Library examples, not adopted screen components. Rebuilding/adopting them is real work. |
| 14785 | Atlas routes background | 0 | Source example only. |
| 15178 | Seat column headers | 8 | Adopted in seats/unselected × selected × both languages/viewports; preserve alignment intent. |

Total: **2,418 native instances**. Remaining repeated content cards, summaries, screen shells, headers, modal-like screens and state bodies are primarily independent frames.

### Why an instance-wide reset or palette replacement will fail

There are 2,184 explicit mirror `textStyle` overrides, 662 `fills`, 480 `strokes`, 482 `corners`, 784 `size` and 672 `padding` override flags. A master update will not necessarily replace the overridden value. Conversely, clearing all overrides destroys legitimate layout/content differences.

**762 label-bearing instances have `kind.props.Label` different from their first rendered text child's effective `characters`.** Example: instance `3020` stores `Cari penerbangan` in its property but its mirror child `3021` displays `Search flights`. The visible English is an explicit override. This is observed archive data, not a claim about a runtime translation defect. When replacing/swapping instances, capture the **effective displayed string** and the original property value separately. Never reset instances or regenerate all visible copy from `props.Label` alone.

Layer names can also contain historical Indonesian text or November dates while `characters` contains the current English/December fixture. Audit effective `characters`, not `name`, for content truth.

### Reuse matrix

| Reuse with native mutation in the new branch | Rebuild before propagation |
| --- | --- |
| Canonical state keys; original/rescheduled branches; language pairings; content identity, fare, seat and error fixtures | Hero composition, meaningful first viewport, image crop, display type and search priority |
| Selected/error/disabled distinctions, semantic color/space concepts, deliberate auto-layout children | Shared desktop/mobile navigation and language-control containers; they are duplicated frames today |
| Main-component mechanics and preserved child overrides, after role classification | A real flight-result card, route summary, status banner, filter chip, seat target, form feedback and ticket component family |
| Seat-header six-cell alignment and 44px target intent | Desktop/mobile shell constraints, sticky-action clearance, dense two-column to stacked transitions |
| Existing licensed local assets where the parent's source/rights review approves their new role | New identity vectors/wordmark specimens; do not rename the old Atlas mark as a new logo |
| Existing graph as an initial adjacency contract | Real overlay/modal boundary and responsive/runtime behavior, which cannot be inherited from static full-screen navigation |

Specific representative seams to inspect in the live document before replacing their equivalents:

- Desktop search `3324`: navigation `3325`, scroll-content `3335`, old hero `7360`, booking console `7377`.
- Mobile search `5500`: safe-area frame `5501`, navigation `5503`, scroll-content `5507`, old hero `7553`, booking console `7570`, bottom navigation `5528`.
- Results `3474`: scroll-content `3485`, content columns `3489`.
- Seats `3959`: scroll-content `3970`, columns `3974`, shared seat-header source `15178`.
- Payment `4357`: scroll-content `4368`, columns `4372`.
- Ticket `4749`: scroll-content `4760`, columns `4764`; rescheduled counterpart `14834` uses `14852` / `14855`.

At 393px, old hero `7553` is 552px tall and the booking console starts at **y=592 inside scroll-content**, or y=715 in the root. Its 530px body extends beyond the opening viewport. This is measured geometry, not proof of inaccessible scrolling. The cinematic redesign must not repeat this by placing another tall decorative block ahead of the useful booking entry. Put an obvious booking entry/action in the first mobile viewport, with enough subsequent scroll space for the full form. Do not require every form field to fit above the fold.

The legacy 32px mark source `14352` has ink node bounds `(2, 7.49, 28, 17.02)` inside 32px. The 44px source `14354` records x≈−0.207 and width≈44.414 inside 44px. Treat the latter as a geometry inspection candidate, not a newly proven visual defect. For the new mark, measure actual path bounds, uniformly scale, read back parent-local transforms and inspect visible geometry at ordinary size before creating hundreds of uses.

## 5. Recommended native migration — preserve old pages, isolate new dependencies

### Decision: additive revision in the same native master

Keep all **six existing pages, nine library roots, 216 journey roots, old source components, 24 variables and seven styles** intact. Add **six cinematic pages**: two system/brand pages and four journey pages. Make the cinematic branch the active presentation entry, not a destructive overwrite of Atlas.

This gives an initial **12-page native master**. If all nine library roots and 216 journey roots are initially cloned, it has 450 top-level roots before additional/consolidated library work. The real final invariant is **225 preserved baseline roots + 216 new canonical journey roots + L new library/review roots**. Report actual `L` and final counts; do not count arbitrary new library boards as new journey coverage.

Do not merely copy old screenshots onto a page to call the baseline preserved. Retain editable old structure **and its original style/component/variable dependencies**. Updating the old global Color variables, `S:*` styles or old button/mark masters would change the retained baseline as well.

### Wave A — research close and authority lock

1. Parent closes its source/research/content decisions, confirms the user's research-duration requirement with real elapsed evidence, and verifies the live document is still the intended revision. This worker's audit is not a claim that 120 minutes elapsed.
2. Preserve the exact original archive and current source backup already owned by the parent. Record baseline root IDs, source IDs, variable/style records, image payloads and representative renders.
3. Read the live schemas for duplication, page creation, instance swapping/replacement, style binding, variables and prototype edits. The archive schema is not the command schema. Use the parent's verified permitted save location, not an assumed desktop-app path.

### Wave B — isolated library and dependency map

1. Create the two cinematic system pages; choose stable page names such as `10 · Cinematic / System` and `11 · Cinematic / Brand & components`. Create the other four cinematic pages with explicit EN/ID and Desktop/Mobile names.
2. Clone the **nine baseline library roots together with all descendants**, obtaining actual old→new mappings. Preserve the old nodes. If the editor cannot duplicate across the required scope atomically, use bounded batches and merge the returned maps; do not infer remapping from numeric ID offsets.
3. Create new collections, e.g. `Cinematic Color`, `Cinematic Space`, `Cinematic Motion`, and clone the semantic roles into them. Keep old collection IDs and values untouched. Use new prefixed text styles (`Cinematic/Body`, `Cinematic/Label`, etc.); old `S:1`–`S:7` must remain unchanged. Color-mode additions to the old collections are not an adequate isolation guarantee without per-page mode checks, so do not use them as the default strategy.
4. Rebind new main components, their text and vector children, new boards and new instances to the new variables/styles. Adopt the real style references on **all new type roles**, not merely seven definitions. New display roles can extend the ramp for the cinematic brief, but must not leak display tracking or line height into labels, amounts or metadata.
5. Establish a small semantic family rather than one all-purpose secondary button: `Action/{Primary,Secondary,Quiet,Destructive}`, `Nav/Item`, `Locale/Choice`, `Field/{Airport,Date,Travellers,Text}`, `Flight/Card`, `Route/Summary`, `Feedback/Banner`, `Seat/Target`, `Ticket/Body` and the needed content/empty states. Reuse cloned primitives where appropriate; structural changes belong in their new masters.
6. State variants must include default, hover where applicable, pressed, focus, disabled and relevant selected/error/loading/success. Distinguish visual state samples from saved interactions that actually select a variant.
7. Before bulk duplication, prove with **one new English instance and one Indonesian instance** that source replacement preserves effective label, padding, size, fill/stroke role, state and navigation actions. Audit `source` and `kind.component` **including mirrored descendants** after save. Never hand-edit serialized `mirror` records to imitate an instance.

The editor's native swap/replace command, if supported, should regenerate consistent mirrors. If it cannot preserve child overrides, instantiate the new master and transfer the captured effective content, layout and actions deliberately, then remove only the owned cloned old instance. Never use an undocumented JSON rewrite or blanket detach/reset as a shortcut.

### Wave C — representative roots first

Build and render the eight-key specimen set in §8 before propagating the design. Rebuild the new cinematic equivalents of their shells, main content and overlay layouts using the isolated library. Fixed/hug/fill, min/max widths, crop and scroll ownership must be explicit. Keep manual positioning only for intentional overlays/art, not content stacks.

The parent's final visual direction controls palette, imagery and expressive type. Native planning does not authorize adopting a new web framework or selecting a third-party template. The original source remains the runtime contract; a new native family can map to existing vanilla DOM patterns rather than inventing an installed component framework.

### Wave D — complete the 216-state native atlas

1. Duplicate/migrate each remaining canonical root into its corresponding cinematic page. Maintain a manifest keyed by `(viewport, locale, key)` with baseline root, new root, new shell, critical controls and intended fixture identity. Preserve per-state content; copying a search frame 54 times and renaming it is not coverage.
2. Keep only one new root per canonical key/locale/viewport. The eight-key specimen set contributes 32 roots; **184 canonical roots remain** after it. Extra narrow/stress/library specimens are not canonical journey replacements.
3. Capture a separate node map for every cloned subtree. Replace/rebind every new old-library dependency according to the library map. No new cinematic instance should continue sourcing mutable old primitives by accident.
4. Rebuild navigation destination bindings **after all 216 new root IDs exist**. Map each old root destination through the root map, including self-links, locale choices and special rescheduled branches. Do not assume a per-frame duplication command rewires destinations outside that frame.
5. Add eight cinematic flow starts, two per journey page: discovery/book and manage booking. Point them to the new equivalents of baseline starts `3324`, `4670`, `8582`, `10034`, `5500`, `6501`, `10924`, `12212`. Keep all eight baseline flows unchanged.
6. Check all new roots structurally and render each at its intended size, then save/reopen the staged cinematic native revision. Only after the native system and all 216 native canonical states are established should the parent proceed to the broad frontend implementation. Browser findings can require a measured native correction later, but do not backfill the initial native design from already-written code.

### Wave E — source handoff and durable delivery

Export the finalized semantic tokens, type roles, assets, component anatomy and state/destination manifest for the parent's HTML/CSS/JS work. Do not claim native instances are mapped code components: the supplied parent brief reports **no existing code mappings**. Check actual mappings again if adding them; do not recreate a genuinely mapped implementation component.

Save through native tools to the permitted staging path, fresh-open that exact file, inspect new and old branches, export final previews and verify the copied delivery's bytes. The parent alone decides when to replace the main `NusaWing.figcraft`; retain the exact baseline revision alongside it. A changed archive hash after a semantic no-op does not itself prove loss; compare meaningful records and all non-document image/vector payloads as well.

## 6. Prototype contract and high-risk wiring

### Baseline graph actually found

- **2,492 interactions, each with one `navigate` action**; every destination exists and is a journey root. No saved real overlay, variable-update or stateful input action was found in this census.
- All transitions are `dissolve`: **2,060 at 200ms**, **432 at 160ms**. The 240ms motion variable does not govern those stored durations.
- **432 language controls = two per journey root.** All 432 currently land on the same canonical key and viewport in the chosen language, including selected-language self-links. No language-key mismatch was found.
- Eight configured flow starts reach **208/216 journey roots**. The eight nonreachable roots are exactly `scrolled` and `discovery-full` in four variants. Preserve this honest distinction; do not insert bogus buttons solely to improve the percentage.

### Migration assertions, not just nonbroken IDs

1. Every new control's target must be in the new cinematic branch unless an explicitly labeled legacy-reference link is intended. A valid old target is still a migration failure.
2. For every new root `(device, lang, key)`, its EN control points to `(device, EN, key)` and its ID control to `(device, ID, key)`. Check **all 432 controls**, not just the home screen. Preserve selected-state styling and label semantics separately from destination validity.
3. Original and rescheduled tickets are distinct records, not label variants. The baseline original ticket/print uses **December 3, 2026**, the rescheduled ticket/print uses **December 5, 2026**; both dates are past as of this plan. Preserve them as labeled fixtures unless the parent intentionally changes the complete fixture contract.
4. Preserve the isolated rescheduled loop. Desktop EN: `rescheduled 4885 → ticket-rescheduled 14834 → ticket-print-rescheduled 14881 → 14834`, with booking returns to `4885`, **not** ordinary bookings `4670`. Mobile EN uses `6641 → 15022 ↔ 15061`, returning to `6641`. Apply the same contract to ID and to new IDs. Locale controls must not drop back to the December 3 branch.
5. Check selected identity, airline/flight number, route, date, seat, status, currency and amount together. Baseline ticket amount is `Rp 1.227.000`, booking `NW-482731`, PNR `NSDEMO`. Do not silently change one summary but retain another stale value.
6. Repeated destination cards and flight details must not all inherit one hardcoded selected record. Native presets can remain deliberately limited, but the displayed card, detail, support/promo action and return must agree. Document the limit rather than pretending arbitrary state persistence.
7. Airport/date/traveller pickers, filters, auth, payment methods, cancel and support are full preset roots today. Converting a visual sheet to an actual overlay requires verified dismissal/backdrop/focus behavior in the presenter/runtime; rounded corners on a navigated page do not create a modal boundary.
8. Saved `overflow: "vertical"` declarations and blur/scroll notes in `plugin_data` are intent, not working scroll/blur evidence. Keep geometry, clipping exceptions, fixed-action clearance and bottom-of-content reachability explicit.
9. A contact sheet cannot prove the primary action is reachable by wheel/touch, a disabled-looking control is disabled, a QR/print/copy action works, or rapid clicks/reduced motion are safe. Those belong to later runtime checks.

## 7. Fonts and media admission

### Fonts

The archive contains **four Geist 1.800 font records**: Medium, Regular, `Semi Bold` and `SemiBold` (the last two share PostScript `Geist-SemiBold`). **No font bytes are embedded.** Effective text faces count 3,979 SemiBold, 1,024 Regular, 40 Medium and 26 `Semi Bold`; these are saved requests, not a fresh host registry check.

The local [font directory](/home/kiki/Projects/projectKelompok/assets/fonts) contains licensed-file pairs for Syne, Plus Jakarta Sans, IBM Plex Mono and Bricolage Grotesque. The current public bundle includes the first three; Bricolage is present under source assets but absent from the inspected public font directory. Presence is not adoption or native availability.

Choose one native/web typography contract before repetition. Prefer an already bundled family with the needed faces and bilingual glyphs if the native registry actually resolves it. If that cannot be done without an unapproved install, retain a clearly documented native/web mismatch or choose an available family consistently; do not silently substitute. Render the actual headline, long Indonesian labels, accented passenger names, arrows, rupiah amounts, dates and PNR before accepting the specimen. Run native font-report/missing-font checks after fresh reopen. Do not claim the old font report validates a newly selected family.

### Embedded media inventory

Hashes below are unambiguous prefixes of image members in this exact archive. Counts are explicit image fills, not visual-quality approvals.

| Image member prefix | Saved dimensions | Explicit uses | Recorded node/local identity |
| --- | --- | ---: | --- |
| `0f2c1ece2415` | 1000 × 1327 | 108 | `bali.jpg`; byte-identical local asset |
| `28f2d3b1a269` | 1000 × 667 | 16 | `labuan-bajo.jpg`; byte-identical local asset |
| `bae05c483605` | 1000 × 667 | 16 | `raja-ampat.jpg`; byte-identical local asset |
| `2ee49caad401` | 1100 × 600 | 20 | `Aircraft render / three-quarter` |
| `0618b5a8e33d` | 1100 × 600 | 4 | `Aircraft render / side` |
| `2b88d2efc84d` | 1100 × 600 | 4 | `Aircraft render / front` |
| `8e230bdad059` | 2421 × 1308 | 0 | Byte-identical to local `nusawing-plane.png` |
| `b7be92ff7cb5` | 1800 × 1200 | 0 | Byte-identical to local `nusawing-sky.jpg` |
| `22a72eb39212`, `26615590b327`, `dbbbbb7ea780` | each 1100 × 600 | 0 | Retained payloads; no explicit image-fill users found |

Total: **168 explicit image fills, six used image members and five unused members**. Preserve all eleven for the retained baseline and package integrity. The current local `nusawing-aircraft-2d.png` has hash `fbea9bd4…` and is **not** one of those eleven payloads; copying a modern web aircraft into a native frame requires a deliberate new import. Do not assume it already matches saved native artwork.

The local [attribution ledger](/home/kiki/Projects/projectKelompok/assets/ATTRIBUTION.md) records Unsplash destination photography, an original wing identity, font OFL files and CC0 source geometry for the separate 2D aircraft. This worker read those recorded claims but did **not** reverify external rights or identify unnamed aircraft-render provenance. The parent's source ledger must clear each asset's intended new role; unknown assets remain unknown.

For the cinematic hero, retain original bytes and a derived-crop record with source URL/creator/date/license, original dimensions, crop/focal point, output size/density and native member hash. A 1000px image is not automatically suitable for a full-width high-density desktop hero. Check photo-specific contrast under real copy, not just a dark-token swatch. Keep important labels/actions on a reliably legible surface. Check transparent aircraft alpha/edge quality against both light and dark backgrounds before approving it. The supplied concept is composition reference, not an asset license or evidence of real fares/customer counts.

## 8. Smallest meaningful native and responsive state coverage

Do not design 216 unrelated compositions from scratch, but do not deliver only a hero. This is the smallest recommended **pre-propagation native set**:

| Canonical representative | Distinct failure mode it must prove |
| --- | --- |
| `search` | Cinematic identity, headline/crop, useful booking entry, desktop/mobile navigation and both languages |
| `destination-picker` | Long airport/city labels, selection, close/back and sheet/full-screen anatomy |
| `results` | Dense cards, route/date/amount alignment, filter/comparison affordances, summary stacking |
| `passengers-error` | Long-form content, field/focus/error hierarchy and recoverable primary action |
| `seats-selected` | Six seat columns, selected/unavailable distinctions, header alignment and readable totals |
| `payment-error` | Summary, method/status identity, failure recovery and disabled/loading variants in its companion state sheet |
| `ticket-print-rescheduled` | Long identity/amount data, rescheduled date, printable document and return-path semantics |
| `help-faq` | Long bilingual paragraphs/expanded content, secondary navigation and bottom reachability |

**Eight keys × both locales × both baseline viewport families = 32 canonical roots.** Include default/selected/error/focus/disabled/loading specimens on the component boards, and original-versus-rescheduled ticket content side by side. This is the native design gate, **not** final atlas coverage. Complete and render all 216 cinematic canonical roots in Wave D.

Additionally make compact **320px narrow** and **834px intermediate** constraint specimens on library/review boards. Exercise the same bilingual header, booking fields, amount/identity row, six-seat row and primary action rather than inventing 54 extra tablet screens. These boards are not new canonical journey keys. The current 304px seat strip cannot fit a 320px viewport with two 16px margins (288px content): give the seat-map region a deliberate narrow gutter/full-width treatment that retains 44px targets and label alignment, rather than shrinking targets invisibly. Verify row content itself and row-number/aisle allocations before committing the narrow layout.

After native completion and implementation, the parent should browser-check at **320, 393, 768, 1024 and 1440 CSS px**, in both languages, with the critical populated/error paths above. Test 200% text resizing and user text-spacing overrides separately from viewport changes; include long names, large accepted amounts and bottom actions. A full 54-state check at 393px is not equivalent to arbitrary-width reflow. No need to fabricate 54 × five widths of native screen art to establish runtime layout; use real responsive constraints and focused browser evidence.

Keep the stronger project **44 × 44 target** baseline distinct from the exact WCAG target-size criterion. Check the visible mark/glyph separately from its target. Keep selected/error/disabled distinctions understandable beyond color. A fake mobile system clock or simulated browser chrome is not a runtime safe-area measurement; use deliberate content-safe insets and verify the actual browser later.

## 9. Acceptance evidence and stop conditions

Maintain the parent's coverage ledger with: artifact hash, revision/page, canonical key, locale, viewport/text mode, state/fixture identity, method, result and evidence path. Use separate classes:

| Gate | Required evidence for the new revision | Does not establish |
| --- | --- | --- |
| Preservation | Original archive hash; unchanged old node/style/variable/vector/media records; baseline render comparison where shared assets could affect appearance | New design quality |
| Structure | Twelve intended pages (or explicit approved alternative), 216 new journey roots covering 54 keys, nine preserved old library roots, actual new library/instance counts, valid parents/sources/IDs, isolated old/new dependencies | Glyph readability, responsive browser behavior |
| Wiring/content | All new destinations in new branch; all 432 locale controls checked; eight new starts; original/rescheduled branch values and return paths | Input editing, persistence, modal focus or playback |
| Fonts/geometry | Fresh registry/font report, resolved faces, actual text bounds, path bounds, target sizes, clipping/scroll exception ledger | Screen-reader output, motion performance |
| Native pixels | Render every changed new root at intended size; inspect all layouts as a set and every unique/critical type/amount/action at 100%; rerender after final shared changes | Touch/wheel reachability or arbitrary-width reflow |
| Runtime, later | Actual browser/presenter input, keyboard/focus, Escape/background blocking, scrolling, language/state sequences, reduced motion, print/copy behavior where supported | Cross-device support not actually exercised |
| Durable delivery | Native save and fresh reopen; counts/sources/flows/fonts/media rechecked; copied-file hash; archive/member integrity and final previews from that same revision | A deployment/publication that did not occur |

The previous native documentation reports 84 clipping candidates and unavailable presenter/keyboard/screen-reader/reduced-motion/arbitrary-reflow checks. Treat those as a historical risk register. Recompute for the new artifact; do not erase clipping or disable overflow to make an audit count zero. New imagery, typography and layout invalidate old screenshots and audits.

Stop the affected propagation if the target drifts, a batch outcome is uncertain, an old baseline dependency is changed, an instance loses its effective language/content, a new link lands in the old branch, a required font substitutes, or the ordinary-size specimen clips/obscures critical content. Read back actual state before a bounded repair. Do not rerun a whole creation batch blindly after a transport timeout.

### Final handoff contract

1. Preserve the exact baseline and the 54-key table above.
2. Parent owns native mutations and actual IDs; this worker provides no claimed new native roots.
3. Prioritize dependency isolation, effective-string preservation, new shared shells and representative renders before scale.
4. Complete the native atlas before the broad code implementation; later runtime evidence remains separately required.
5. Report actual scope and remaining limits. This document proves only static archive inspection and an implementable migration plan, not a completed redesign, visual approval, live runtime, elapsed research quota or production accessibility.
