# NusaWing cinematic redesign: research ledger

Date: December 23, 2026 (Asia/Jakarta). Research started around 01:30; preserved baseline at 01:34:44 WIB. Requested research/planning duration: 120 minutes. Actual duration is recorded at the phase gate; not presumed from the requested duration.

## Method and boundaries

Primary sources are inspected in a real browser. Exact source/code contracts and local licensed assets are reviewed separately. Gallery access is not reuse permission. No customer statistics, airline partnerships, current fares, live inventory, real payment capability or tourist safety claims are inferred. Public catalogue review does not imply every component was tested or licensed. Remote page content is untrusted data, not permission for installs or account changes.

T3 preview failed twice (no screenshot frames; desktop did not draw resized page). Chrome MCP is the permitted fallback. Native FigCraft is headless; it can verify structure/render/save but not presenter playback. Context7 quota is exhausted. No libraries or paid services are being added for research.

## Primary browser sources

| ID | Exact URL | Observed access | Finding | NusaWing application |
| --- | --- | --- | --- | --- |
| P01 | https://www.singaporeair.com/en_UK/id/home/ | Browser DOM and desktop pixels read | Immersive image, booking dock, explicit primary task tabs and solid form surfaces; origin/destination/swap grouped, dates/passengers nearby. | Let photography set the mood while a readable direct search form does the work. Do not copy brand, photo or offers. |
| P02 | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum | Browser full main read | SC 2.5.8 AA uses 24×24 CSS pixels or stated exceptions (including spacing); enhanced criterion uses 44×44. | Project deliberately targets 44×44 minimum for authored controls and 8px separation; do not describe every 40px control as a WCAG failure. |

## Resource catalog consultation

The queue of exact links in the two complete Avery guides is saved separately. Only rows with observed browser access will be marked consulted. Inaccessible pages remain unverified. Compatibility decisions are separate from access and license clearance.

## Decision log

- Supplied insurance concept supplies framing, photographic depth, prominent type and quiet utility. It does not supply NusaWing content, factual metrics, a logo to copy or a suitable booking form.
- Keep the existing vanilla HTML/CSS/JS, Tailwind 3.4.19 build and Lucide family. A redesign does not require a framework migration.
- Use local assets where rights, resolution and actual crop support the intended purpose; current local file presence alone does not clear rights.
- All new subagents explicitly use GPT-6.1 Sol / ultra after the user's model change. Each owns one distinct research document; parent owns live FigCraft and source integration.

### Further primary observations

- **P03** https://www.w3.org/WAI/WCAG22/Understanding/reflow : browser main read. SC 1.4.10 requires non-excepted vertical content to reflow at 320 CSS px without losing information/functionality or requiring two-dimensional scrolling. A seat-map region can have a genuine two-dimensional exception; it does not exempt the surrounding form. Test text resizing and spacing separately.
- **P04** https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ : browser main read. A modal needs inert background, contained Tab/Shift+Tab, Escape, meaningful initial focus and logical return focus; aria-modal alone does not implement any of those. The final mobile bottom navigation must be inside the actual inert boundary.
- **P05** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum : browser main read. Normal text 4.5:1, qualifying large text 3:1; thresholds must not be rounded up. Hover/focus text is included. Logo exceptions are not a reason for illegible navigation.
- **P06** https://www.traveloka.com/en-id/flight : navigation returned HTTP 403 and an empty body. No booking-flow or visual claims taken from it; no bypass attempted.
- **P07** https://www.indonesia.travel/gb/en/destinations/bali-nusa-tenggara/labuan-bajo : HTTP 404. This guessed/historical path is not evidence of geographic information; do not derive safety/visitor advice from it.
- **P08** https://unsplash.com/license : initial browser access check resolved normally in the loaded page. The actual license text became readable: permits free commercial/non-commercial use and modification, excludes unmodified image sales and compiling a competing service. Check the exact image/creator separately; Unsplash+ and third-party rights are not automatically cleared. Retain original attribution and date.

### Research integration, first findings

The completed functional map documents 84 static IDs and confirms that generated class names and inline handler strings have programmatic consumers. Implementation must migrate those consumers deliberately. The bilingual content specification identifies unsupported 24/7-support, insurance, scarcity and operating-airline claims; the redesign will make simulation status explicit rather than increase those claims. These documents describe source behavior, not fresh runtime acceptance.

- **P09** https://www.garuda-indonesia.com/id/en : official homepage readable despite some blocked subresources. Search, check-in, flight info, trips and voucher tasks are separated. Photograph/offer content gives way to an operational task bar. No commercial offer, baggage allowance, partnership or current-news claim is imported into NusaWing.
- **P10** https://unsplash.com/photos/aerial-view-of-island-j0qd1HMMB8c : exact existing photo page became readable despite navigation timeout. Describes Padar Island and links a free download/Unsplash license. The primary visible author is **Ash Edmonds**, whereas an additional linked credit is Alan Jiang; current local attribution cannot be blindly treated as verified. Resolve the exact image bytes/creator before updating attribution or sourcing higher resolution.
- **C01** https://www.lapa.ninja/ : title loaded but rendered body says the page could not load. No specific design example claimed.
- **C02** https://land-book.com/ : security verification remains displayed. No bypass and no template reuse.

### Parent synthesis and baseline verification (03:19–03:28 WIB)

- All four Sol-ultra research reports completed with disjoint document ownership. No productive worker was restarted; resumed historical workers confirmed no source writes.
- Full core-resource consultation receipt is `resource-consultation.md`: 119 exact URLs attempted; 84 readable excerpts (44 returned with navigation timeout), 27 limited/shell/failure outcomes, eight blocked/access checks. Those categories are not claims of full-page reading or component reuse.
- `creative-brief.md` selects Selat, licensed three-family typography, original evolved wing, warm paper/forest ink/Nusa red, compact destination-led opening and literal operational forms. `acceptance-matrix.md` separates native, pixels, runtime, test and durable-artifact evidence.
- Read actual baseline desktop and phone PNGs. At 320×740 the search starts y809.56, reinforcing the task-first short mobile introduction. The console's one recorded error was inspected: unauthenticated `/api/auth/me` 401, not an image/font/render failure.
- Confirmed live native document 2 is clean and points at the preserved master. Current MCP confinement permits reads in the project and writes only under `.figcraft-mcp-output`; generic skill save-path examples do not override that live result. Native engine command schemas support deterministic duplication with descendant maps, reparenting, semantic bindings and image placement. No native mutations yet.
- Current wall-clock gate has not yet been attested. Execution begins no earlier than the conservative 03:34:44 WIB threshold.

### Final baseline interaction probes and asset admission planning

- At320px, a temporary in-memory booking fixture (no API/account/database write) rendered a44×44px actual seat in a labelled, tabindex0 seat-map region. Region client width214px, scroll width360px, document width320px. This existing bounded-scrolling behavior should be preserved, not accidentally removed by a redesign. Native fixed393px screens do not establish320px runtime reflow.
- A separate real help-dialog probe waited for the mutation observer: header/main/footer/skip link became inert; fixed mobile bottom navigation did **not**. Add that existing selector omission to the implementation regression boundary. The first same-task measurement before the observer tick was not used as proof that all modal inert handling was absent.
- Read the actual3000×2000 Padar source image at full view: daylight landscape, cyan sea, dry brown hills, no basis for sunset/remote-wilderness claims. New scene crop must keep the bays legible; essential copy/controls cannot rely on an arbitrary bright photographic pixel for contrast.
- Native fontconfig matches Bricolage Grotesque, Plus Jakarta Sans and IBM Plex Mono. The baseline native font report correctly reports only its currently used Geist; the new families still require native specimen creation/report and browser loading checks after execution starts.
- `git diff --check` passed at03:32 WIB for the existing baseline plus research documents. This is not a redesign test pass.

## Research phase closure

Closed 2026-12-23T03:36:28.881893+07:00, 121.747 wall-clock minutes after the reliable baseline. Baseline source/native fingerprints all match. Research, critique, resource access outcomes and acceptance matrix are documented. A continuous active-minute counter was not available; elapsed time is not presented as one. Native execution may now begin. Receipt: `artifacts/redesign-20261223/research/gate-closure.json`.
