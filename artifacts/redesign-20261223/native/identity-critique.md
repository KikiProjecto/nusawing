# Selat identity specimen — independent bounded critique

Method: single-reviewer pixel inspection, as requested, with read-only ZIP inspection restricted to native node names and geometry. December 23, 2026. No browser, MCP, native mutation, source implementation, installation, external API call, or additional agent was used.

## Scope and evidence

This is an **identity/type/default-control specimen, not a page design**. The absence of a landscape, navigation, results, responsive layouts, or complete journeys is not a finding here.

- Inspected the actual [identity PNG](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/selat-identity.png), 1440 × 1120, including the small marks at their existing 1× raster size. SHA-256: `3486028ff5ce84956b5d5ec8b338fd1cd4b0eb005adb892a0eaa2f31d460e154`.
- Inspected the supplied [reference concept](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/research/reference-concept.png), 1024 × 768. SHA-256: `e0b88d1bc1344d70da28477eff3e5b63eaab19f08aa7c8b1eabb99e869af695d`.
- Read the [creative brief](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/creative-brief.md:13) and [acceptance matrix](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/acceptance-matrix.md:24). Native bounds below come from `document.json` inside the [staged foundation](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/NusaWing.selat-foundation.figcraft), archive SHA-256 `dde3958e77b33e15c21d4a25e3ba8f52cc7b2794df2d73b2ab86e3fdc91877e2`. This was not a save/reopen or native-engine readback test.

## Judgment

**No high-impact silhouette, clipping, or default-control legibility defect is substantiated by this capture.** Keep the direction. The main identity-specific gap is the unproven wing–wordmark relationship; the other issue is caption geometry on the optical strip. Neither finding concerns absent page composition.

The single red accent, opaque warm surfaces, natural-case language, and short literal action are appropriate for the booking prototype. The rising mark remains a coherent silhouette across the five displayed sizes; no insurance shield/notch or paper-plane construction is visible. This is a visual judgment, not a trademark-clearance or originality-search claim. The supplied concept's photographic depth is relevant to later page work, not a requirement for this specimen; its tiny insurance controls and unsupported social proof should not be imported.

## Findings, ordered by impact

### 1. Settle the actual wing–wordmark lockup geometry before identity sign-off

**Priority: P2; identity-specimen evidence gap, not a demonstrated runtime failure.**

**Evidence:** In the PNG, “NusaWing — Selat” sits alone at the top; the five wing marks sit in a separate strip. Native node `15253` is a 545 × 68 title at `(48, 48)`, while strip `15255` starts at `(48, 204)`. There is no visible paired wing/natural-case wordmark specimen from which to judge optical alignment, inter-mark spacing, or clear space. The title includes the direction name, so it cannot unambiguously serve as the operational brand lockup. The brief explicitly asks for a natural-case Jakarta wordmark and measured clear space ([identity contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/creative-brief.md:13)).

**Why it matters:** A good isolated wing does not establish whether the eventual booking header reads as one brand or whether the wing overpowers the name. This is a product-identity decision, not a request to add header/page layouts.

**Concrete action:** Add a compact, explicit wing–NusaWing lockup at its intended header rendering size on this specimen board. Set the wordmark to the specified Jakarta treatment, optically align it to the painted wing rather than merely its square frame, and annotate the chosen gap and minimum clear space. Keep “Selat” as the direction caption unless the parent deliberately intends it to be part of the customer-facing name. Verify the resulting glyphs in a fresh native render; this review does not establish the current font family.

### 2. Pair each optical-size caption with the mark it describes

**Priority: P3; concrete specimen geometry/readability issue.**

**Evidence:** The entire “16   24   32   44   64 px” legend appears to the left of all five marks. Native text node `15256` occupies board coordinates `x64–274`, `y243–261`. The first 16px component begins at `x322`; subsequent component starts are `x386`, `x458`, `x538`, and `x630`. No individual number is aligned with its corresponding specimen. The ordering can be inferred, but each mark's size is not directly readable beside it.

**Why it matters:** This strip is evidence for the optical-size gate. The current caption placement makes review and later asset handoff unnecessarily dependent on counting marks rather than reading their labels.

**Concrete action:** Place each caption immediately below its own specimen in a consistent cell, retaining an unscaled 1× mark. Do not enlarge the 16px mark to make the strip more dramatic. Reserve sufficient caption space so the size labels do not themselves become microtype.

## What the inspected pixels and bounds support

- **Wing containment:** The 16px component's painted vector bounds are 14 × 12.25 at local `(1, 1.875)`; the 64px component's are 56 × 49 at `(4, 7.5)`. The intermediate bounds also remain inside their component frames. The reduced painted area is inset space, not evidence of clipping. At 16px the feather separations are delicate, but visible; I would not prescribe a redraw on this capture alone.
- **Default controls:** The pictured primary is 240 × 56 and the airport field 320 × 88. “Search flights,” the persistent “From” label, and “Jakarta (CGK)” show no visible truncation or collision. These native dimensions do not prove DOM hit areas or narrow-screen fit.
- **Visible palette:** PNG pixel decoding confirmed the brief's canvas, paper, ink, action, muted, and boundary RGB values. Opaque sRGB contrast calculations are ink/canvas **11.37:1**, muted/canvas **5.88:1**, paper/action **6.09:1**, and boundary/paper **4.20:1**. These support the displayed default text/control pairings; they are measured color ratios, not design scores or a pass for unseen states.
- **Type and product truth:** Both headline strings are legible at the sizes shown. The route, fare, and explicit simulation disclosure give the specimen useful booking-specific content rather than generic travel decoration. Pixel appearance alone does not verify Bricolage/Jakarta/IBM family identity, installed weights, code-font allocation, or runtime font loading.

## Verification boundary

No claim is made about focus, keyboard operation, announcements, state transitions, text enlargement, language switching, saved records, responsive behavior, legal clearance, or preservation of the baseline. Only the supplied pixels and the cited native bounds were reviewed. The [broader native and runtime gates](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/acceptance-matrix.md:24) remain separate parent-owned work; this critique is not authorization to start source implementation.
