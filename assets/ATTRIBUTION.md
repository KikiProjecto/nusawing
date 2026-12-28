# NusaWing image & font sources

## Active cinematic / liquid-glass delivery — December 23, 2026

- **Original NusaWing wing identity:** `nusawing-mark.svg`, `nusawing-mark-inverse.svg`, `nusawing-mark-ink.svg`, and `nusawing-mark-badge.svg`. Editable identity and material specimens are retained in `NusaWing.figcraft`. This is an Apple-inspired web/FigCraft adaptation, not Apple's native optical renderer. No Apple proprietary font or symbol files are bundled.
- **Plus Jakarta Sans:** `fonts/PlusJakartaSans-VF.ttf` with `fonts/plusjakartasans-OFL.txt` (SIL OFL 1.1), used for interface and display copy.
- **IBM Plex Mono Regular:** `fonts/IBMPlexMono-Regular.ttf` with `fonts/ibmplexmono-OFL.txt` (SIL OFL 1.1), used for compact travel metadata. These are the two active web font families.
- **Lucide 0.468.0:** ISC license, copied with its license into `public/assets/vendor/`. **Tailwind CSS 3.4.19:** MIT license, compiled locally. Package versions and existing license notices are retained.
- **GitHub header icon** (`github-01.svg`): “Github 01” by Pictonic, sourced from [SVG Repo](https://www.svgrepo.com/svg/508828/github-01/), under the SVG Repo-listed CC Attribution License. The icon is used in the NusaWing repository link in the site header.
- **Padar Island daylight photograph by Ash Edmonds / Unsplash:** `padar-landscape.webp` (2400 × 1350) and `padar-portrait.webp` (1125 × 2000) are the approved natural crop derivatives, not the warm exploration variants. Primary photo: https://unsplash.com/photos/aerial-view-of-island-j0qd1HMMB8c . License recorded by the project: https://unsplash.com/license . No generated sky, sunset or scenery was added.
  - Landscape SHA-256: `8bf5d7931a0ca44489240f2094dfc7598cd7669cc4544cd88512c5d7a3f6ac91`.
  - Portrait SHA-256: `0f2369026055140242edd06bc195c97b58a480328813400730322a5121735c7a`.
  - The December 23 [cinematic media record](../docs/redesign-20261223/cinematic-media.md#parent-provenance-closure--december-23-2026) resolves the former Ash/Alan ambiguity for these exact derivative source bytes. It does not reattribute the distinct older `labuan-bajo.jpg` file.
- **Retained destination photographs:** `bali.jpg`, `labuan-bajo.jpg`, and `raja-ampat.jpg` remain active gallery images. Their inherited source URLs are preserved below. The earlier Labuan Bajo author annotation is provisional historical metadata, not a freshly verified creator assertion for those separate bytes.

The production allowlist excludes archived aircraft/route art, Syne, Bricolage Grotesque, non-Regular IBM Plex faces, native files, research files and design history. Historical source assets have not been deleted to simplify packaging. Fonts are locally bundled for the web; the native document relies on installed or session-loaded fonts, not embedded font files.

## Historical Atlas records — retained, superseded where noted above

The following records describe the earlier Atlas delivery. Its six pages and all 10,991 original native nodes remain in the new 13-page master. References to Syne, Geist, route artwork and aircraft describe that older design, not the current web asset allowlist.

### Original NusaWing 2D Identity

- Original three-feather wing mark (`nusawing-mark.svg`, `nusawing-mark-inverse.svg`, `nusawing-mark-ink.svg`, `nusawing-mark-badge.svg`).
- Architectural grid, wing-chevron divider, and 2D route-profile graphics (`nusawing-arch-grid.svg`, `nusawing-pattern-routes.svg`, `nusawing-pattern-chevron.svg`, `nusawing-wing-diagram.svg`).
- `NusaWing.figcraft` contains the editable Atlas identity, components, and EN/ID desktop/mobile design journeys, maintained via FigCraft MCP.
- Native design typography uses externally installed Geist 1.800; the `.figcraft` archive does not embed font files. The bundled web fonts are listed below.
- No 3D WebGL viewer or Three.js bundle is used in the production build.

### 2D Aircraft Illustration

- Base silhouette geometry: [Wikimedia Commons `Airbus A320 clipart.svg`](https://commons.wikimedia.org/wiki/File:Airbus_A320_clipart.svg), **CC0 1.0 Public Domain Dedication**.
- Customized into `assets/nusawing-aircraft-2d.svg` and rendered transparently as `assets/nusawing-aircraft-2d.png` with NusaWing Merah Nusantara livery (crimson vertical tail stabilizer, white three-feather wing mark, sweeping red belly ribbon, crimson far sharklet, and warm obsidian contour strokes).

### Earlier typography (SIL Open Font License 1.1)

Bundled locally in `assets/fonts/` with full license texts:
- **Syne** (`Syne-VF.ttf`, `syne-OFL.txt`): display wordmark, hero headline, and section headings.
- **Plus Jakarta Sans** (`PlusJakartaSans-VF.ttf`, `plusjakartasans-OFL.txt`): UI, body copy, and booking forms.
- **IBM Plex Mono** (`IBMPlexMono-{Regular,Medium,SemiBold}.ttf`, `ibmplexmono-OFL.txt`): airport codes, flight numbers, PNR, and tabular metadata.

### Earlier icons & UI

- **Lucide Icons** (`lucide` 0.468.0, ISC License), vendored locally to `public/assets/vendor/lucide-0.468.0.min.js`.
- **Tailwind CSS** (3.4.19, MIT License), compiled locally into `public/assets/tailwind.css`.

### Retained destination photography records (Unsplash License)

- Bali (`bali.jpg`): https://images.unsplash.com/photo-1537996194471-e657df975ab4
- Padar Island / Labuan Bajo (`labuan-bajo.jpg`): https://unsplash.com/photos/aerial-view-of-island-j0qd1HMMB8c (earlier Alan Jiang annotation; identity not reverified for these older bytes)
- Raja Ampat (`raja-ampat.jpg`): https://images.unsplash.com/photo-1516690561799-46d8f74f9abf
