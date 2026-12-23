# NusaWing liquid-glass delivery receipt

**Delivery date:** December 23, 2026  
**Project:** `/home/kiki/Projects/projectKelompok`  
**Scope:** all functional white menu exteriors and companion native/frontend assets, with opaque transactional content preserved.

## Acceptance contract

The delivered visual direction is a warm, semi-transparent liquid-glass approximation for the web and FigCraft—not a claim of Apple's private/native renderer. Functional menu exteriors share one material language: warm frost, backdrop blur where supported, restrained separation shadow, and a complete inset light-catching outline. The same outline is present on discovery/search, results/task workspaces, mobile navigation, auth/profile, gallery, explore/help/detail, booking/e-ticket/reschedule surfaces, and passenger chooser shells.

Glass is deliberately limited to the shell. Search fields, passenger rows, cabin controls, private account values, prices, validation, payment records, tickets and other dense transaction content remain opaque. Unsupported backdrop filtering, reduced transparency, increased contrast, forced colors and explicit solid-surface preference remove the translucent material and keep a visible boundary.

Desktop passenger choosing remains nonmodal. The live chooser controls are temporarily portaled outside the frosted search shell to avoid nested backdrop planes, then restored on close, Escape, outside click, resize and modal transition. Compact layouts use the modal sheet. Successful logout restores focus only after the final header render; stale identity responses cannot replace the active account.

## Delivered artifacts

| Artifact | SHA-256 / identity | Result |
| --- | --- | --- |
| Root native design | [`NusaWing.figcraft`](../../NusaWing.figcraft) — `d1c658fab3871f49e4c770bf36f24fa4b7273c8f9a72ab68a5c8996cd98cf2f9` | Freshly reopened through FigCraft MCP; 13 pages, 26,334 nodes, 37 variables, 18 text styles, 13 image members |
| Root controller | [`project.js`](../../project.js) — `07db6f785a30ab2a5a864dff5a9b5f4c6a4548e6d8a66ddde698e9fc5c85c963` | Promoted from accepted staged source |
| Root HTML | [`index.html`](../../index.html) — `35de9ec3746fd48c77c292d5390a3a5d64aee45a818799c951f2901d3eb0a992` | Promoted and copied into generated output |
| Root CSS | [`redesign.css`](../../redesign.css) — `2c97e2f0521fa9c1acc5b0364bebb27ac0a05147806aa1f1e4247e954632ae86` | Promoted; complete liquid-rim fragment is around `redesign.css:2405` |
| Shared locale | [`assets/locale.js`](../../assets/locale.js) — `a5a37466f31c1c2fe7e05abe0dddb13db40180362f2f21c6bdcd8fcecd6873ca` | 501 catalog pairs; original 333 and prior 479 digests retained |
| Discovery companion | [`assets/discovery.js`](../../assets/discovery.js) | Declared and loaded by the actual HTML |
| Profile companion | [`assets/profile.js`](../../assets/profile.js) — `6067b97195b738d1dbfd0902e0bfddf77758f05e4a431a4f4c3a22a1b7d05caa` | Declared and loaded by the actual HTML |
| Padar landscape | [`assets/padar-landscape.webp`](../../assets/padar-landscape.webp) — `8bf5d7931a0ca44489240f2094dfc7598cd7669cc4544cd88512c5d7a3f6ac91` | Natural approved 2400×1350 derivative |
| Padar portrait | [`assets/padar-portrait.webp`](../../assets/padar-portrait.webp) — `0f2369026055140242edd06bc195c97b58a480328813400730322a5121735c7a` | Natural approved 1125×2000 derivative |
| Fonts | `PlusJakartaSans-VF.ttf`, `IBMPlexMono-Regular.ttf` + OFL texts | Active web families are local and licensed; native fonts are not embedded |
| Build | [`scripts/build.mjs`](../../scripts/build.mjs), [`tailwind.config.cjs`](../../tailwind.config.cjs) | Copies admitted companions, fonts, marks and Padar derivatives; rebuilds only marked `public/` |

The Padar hashes above are also recorded in [`assets/ATTRIBUTION.md`](../../assets/ATTRIBUTION.md) and the exact media receipt [`cinematic-media.md`](cinematic-media.md). No new media was downloaded during integration.

The old root source/native files were preserved before promotion under [`production-before`](../../.figcraft-mcp-output/cinematic/menu-finish/production-before) with [`production-before-manifest.json`](../../.figcraft-mcp-output/cinematic/menu-finish/production-before-manifest.json). The native preservation receipt confirms that all 10,991 original nodes remain; only the legacy page opening marker changed in the new master.

## Verification ledger

| Evidence class | Coverage | Method / result | Evidence |
| --- | --- | --- | --- |
| Native structure / preservation | Root native revision11, original Atlas pages and nodes | Fresh FigCraft MCP open, inspection, ZIP integrity and independent JSON comparison; all original nodes retained | [`delivered-integrity.json`](../../.figcraft-mcp-output/cinematic/menu-finish/delivered-integrity.json), [`native-preservation.json`](../../.figcraft-mcp-output/cinematic/menu-finish/native-preservation.json) |
| Native rendered pixels | Representative cinematic discovery and EN/ID traveler material specimens | Fresh root-native FigCraft exports, scale 1; not browser screenshots | [`liquid-glass-discovery.png`](liquid-glass-discovery.png), [`liquid-glass-travelers.png`](liquid-glass-travelers.png) |
| Native token/source mapping | 13-page delivered archive, all members and Cinematic / Color variables | [`measure-cinematic-tokens.py`](../../scripts/measure-cinematic-tokens.py) from root reproduces the committed fixture exactly | [`delivered-root-tokens.json`](../../.figcraft-mcp-output/cinematic/menu-finish/delivered-root-tokens.json), [`cinematic-tokens.json`](../../tests/fixtures/cinematic-tokens.json) |
| Production build | Root source → `public/` | `npm run build` passed; generated output contains only the marked build tree; source/public HTML, controller, CSS, locale and companions are byte-identical | [`production-build.log`](../../.figcraft-mcp-output/cinematic/menu-finish/production-build.log) |
| Syntax | Server, controller, locale, discovery, profile, build script | `npm run check` passed | [`production-syntax.log`](../../.figcraft-mcp-output/cinematic/menu-finish/production-syntax.log) |
| Full application regressions | API/database, design tokens/material source, locale, controller, travel tools | `env -u NUSAWING_STAGED npm test`: **200 passed, 0 failed, 0 skipped, 0 cancelled**, 77.171 seconds; isolated temporary databases only | [`production-test-final.log`](../../.figcraft-mcp-output/cinematic/menu-finish/production-test-final.log) |
| Staged runtime evidence | Controller + locale + travel tools before promotion | **135 passed, 0 failed, 0 skipped/cancelled**; includes desktop passenger portal and final-render logout focus | [`staged-runtime.tap`](../../.figcraft-mcp-output/cinematic/menu-finish/staged-runtime.tap) |
| Source material/fallbacks | Warm-frost alpha, rim, opaque inner content, no-support/solid/reduced-transparency/contrast/forced-colors rules | Root-mode design-token/material tests passed inside the 200-test run; these are analytical source assertions, not computed-style or optics proof | [`tests/design-tokens.test.js`](../../tests/design-tokens.test.js) |
| Language/privacy/controller behavior | EN/ID, private identity scrub, profile actions, logout pending/error/retry/stale responses, desktop portal | Actual declared controller/discovery/profile scripts loaded in parsed-DOM/VM tests; root suites passed | [`tests/cinematic-controller.test.js`](../../tests/cinematic-controller.test.js), [`tests/cinematic-locale.test.js`](../../tests/cinematic-locale.test.js) |

## Explicit limits

- No browser, screen reader, desktop presenter playback, physical device, printer, or cross-browser/OS matrix was run for this final continuation. Parsed-DOM/VM contracts do not prove layout, computed CSS, hit-testing, focus rings in pixels, or assistive-technology behavior.
- Native FigCraft exports prove native rendered pixels and saved structure only. They do not prove the HTML implementation renders identically or that a FigCraft visual-only traveler specimen is a live booking control.
- The Padar natural derivatives are approved local source derivatives with recorded provenance; this receipt does not grant a new license beyond the project’s existing Unsplash record.
- API/database tests use isolated temporary files. No live booking, payment, account, remote database, deployment or external service operation was performed.
- The existing workspace contains earlier uncommitted redesign work and preserved historical assets. This delivery receipt covers the liquid-glass promotion and files named above; it does not claim unrelated historical deletions or edits were authored by this continuation.

## Integration corrections and warnings

- The first root run caught a test packaging error: the cinematic locale suite had been copied to the legacy filename. It now lives at its declared `tests/cinematic-locale.test.js` location; the strict root/staged resolver was not weakened. The original 11-test locale suite was retained separately.
- That legacy string-only fixture needed its actual rendered input/select defaults seeded before the real renderer captured them, plus the current `adoptSession` / `acceptBookingsSnapshot` setup. Its generated history assertion now requires the honest **ACTIVE · SIMULATION SAVED** copy rather than the retired issuance claim. Contact/passenger invariants remain, with an added assertion against false issuance wording. No production behavior was changed to satisfy this fixture.
- An initial shell wrapper used zsh's read-only `status` variable after a successful build. The build completion and generated-byte parity were checked; the final `npm test` pretest rebuilt the source successfully. That wrapper failure is not counted as a failed production build.
- The four generated-output checks that were intentionally skipped during staging ran in root mode and passed; the final run has **no skipped tests**.
- The existing Browserslist `caniuse-lite` age warning remains non-fatal. No packages were installed or upgraded for this continuation.
- Provider-event token usage and actual billing totals were not available in this handoff/runtime. No token count or monetary estimate is invented.

The [machine-readable delivery manifest](liquid-glass-delivery.json) records exact final source/public hashes, test counts, logs and verification limits. The independent bounded static review reported no concrete finding; it did not exercise browser rendering, focus or breakpoints.
