# Optional cinematic Padar media variants

**December 23, 2026 — bounded image exploration only.** Prepared for the parent’s framed cinematic / Apple Liquid Glass composition trials. These images do not constitute a native composition, production adoption, approval or contrast pass. Only the media folder and this note were written; no production source, packaged assets, tests, native document or archive was edited. No installs, network calls, services, browsers, builds, servers or subagents were used. The unavailable graph tools were not substituted with claims of graph analysis.

## Parent handoff

- Inspect first: [warm landscape JPEG](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-landscape.jpg), [warm portrait JPEG](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-portrait.jpg).
- Natural controls: [landscape JPEG](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-landscape.jpg), [portrait JPEG](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-portrait.jpg).
- Matching WebP encodings are listed below. [Machine-readable receipt](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/manifest.json) records exact crops, recipes, tool versions, hashes and decode checks.
- All photographs remain **daylight Padar Island**. No sunset, new sky, new scenery, haze, artificial light or destination claim was invented.

## Source and inherited provenance

The only photographic input was [padar-ash-edmonds-source.jpg](/home/kiki/Projects/projectKelompok/artifacts/redesign-20261223/research/padar-ash-edmonds-source.jpg): **3000 × 2000 RGB sRGB**, **968,684 bytes**. SHA-256 before and after: `ba13c5e43cbcfed2152577d861b9b4a085c9e75ec42a036780566f308646611b`. The original bytes are unchanged.

Known local attribution is **Ash Edmonds / Unsplash — Padar Island**. This is inherited from [research ledger P10](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/research-ledger.md:43), not a new remote verification. The recorded source page is `https://unsplash.com/photos/aerial-view-of-island-j0qd1HMMB8c`; [P08](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/research-ledger.md:36) records `https://unsplash.com/license` as permitting commercial/non-commercial use and modification, with exclusions for unmodified image sales and compiling a competing service. The ledger also notes an additional linked Alan Jiang credit and asks to resolve exact image bytes/creator before public attribution changes. Preserve that caveat; this offline derivative task neither resolves it nor changes any production attribution. It does not establish third-party-rights clearance.

The source embeds a 3,144-byte sRGB ICC profile. Every derivative retains those exact ICC bytes, SHA-256 `2b3aa1645779a9e634744faf9b01e9102b0c9b88fd6deced7934df86b949af7e`. No licensing or authorship text is burned into the photographs; the inherited provenance remains in this note and manifest.

## Crop geometry

Coordinates are in the original 3000 × 2000 source, top-left origin. Right and bottom coordinates are exclusive. Both treatments use exactly the same geometry so they are directly interchangeable in native trials.

| Crop | Source rectangle `(left, top, right, bottom)` | Source size | Output | Rationale |
| --- | --- | --- | --- | --- |
| Landscape | `(60, 0, 2940, 1620)` | 2880 × 1620 | **2400 × 1350 (16:9)** | Keeps the major mountain, all three recognizable bay curves and a dark lower-left sea region; trims the bottom foreground/person by framing only. |
| Portrait | `(1575, 0, 2700, 2000)` | 1125 × 2000 | **1125 × 2000 (9:16)** | Deliberate phone crop of the major mountain, right bay and leading ridge; does not squeeze the entire landscape or stretch geography. |

Landscape is downsampled with Lanczos by exactly 5/6. Portrait is not resized. Neither is upscaled. The portrait exceeds the requested 786px minimum width and supports a 393px-wide frame at over 2× source density; final runtime density/cover behavior is still the parent’s responsibility. Landscape’s longest edge is 2400px.

## Treatments and encoding

**Natural:** crop and (landscape only) Lanczos downsample; no exposure, white-balance, saturation, local tone, detail or spatial edit. “Natural” is not byte-identical to the source: it is reframed and lossily re-encoded.

**Warm daylight:** after crop/resize, decode sRGB to linear RGB; multiply by `2^(-0.22)` exposure and channel gains `[1.045, 1.010, 0.955]`; compute linear luminance with `[0.2126, 0.7152, 0.0722]`; apply `luma + 0.96 × (RGB − luma)`; clamp, encode to sRGB, round to 8-bit. This is a slight warmth and restrained exposure reduction, not a day-for-night or sunset treatment. Actual cyan/teal sea and taupe/brown rock remain legible. No added vignette, gradient, mask, selective darkening, sharpen, denoise, blur, clone, generative fill, crop expansion, text, UI, glass or scrim.

JPEG: quality 90, no chroma subsampling (`subsampling=0`), optimized progressive encoding. WebP: quality 88, method 6, lossy. The large inspection JPEGs prioritize actual coast/rock detail over a final delivery-byte budget; this is not a responsive-production payload admission.

## Intended layering regions — not a contrast claim

- **Landscape:** lower-left water, approximately normalized `x=0.04–0.25, y=0.76–0.95`, is the naturally darker, quieter contextual area. The central headline region crosses cloud and hill and is **not inherently dark enough** for unrestricted white type. Top navigation also crosses bright sky/cloud.
- **Portrait:** the right-hand sea, approximately `x=0.59–0.96, y=0.44–0.59`, provides a localized dark region. The upper headline may cross bright sky or mountain; the opaque foreground booking surface will cover some ridge. Do not pretend the whole portrait is uniformly dark.
- Keep any centered-text scrim, top navigation darkening, glass material, foreground card fill, perimeter and warm exterior atmosphere as **separate editable native/production layers**, not photo pixels. Start from either treatment and tune those layers around the real crop. The user’s explicit Liquid Glass request is compatible with this separation; it does not make translucent input surfaces automatically readable.
- Test final text/controls against their actual composited pixels at each crop and size, both locales, with appropriate opaque/reduced-transparency fallback. No WCAG, APCA or final text contrast result is claimed here; no fixed scrim opacity is prescribed as proof.

## Exact derivative receipt

Byte counts below are exact, not rounded. Each JPEG and WebP was reopened and its dimensions, RGB mode and retained ICC profile checked.

| File | Pixels | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| [padar-natural-landscape.jpg](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-landscape.jpg) | 2400 × 1350 | 817,352 | `fba6fc2cc1b55f4cf06300f38e840e1c0e858d7b42def1aaee0c3356a75ebe9f` |
| [padar-natural-landscape.webp](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-landscape.webp) | 2400 × 1350 | 494,854 | `8bf5d7931a0ca44489240f2094dfc7598cd7669cc4544cd88512c5d7a3f6ac91` |
| [padar-warm-landscape.jpg](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-landscape.jpg) | 2400 × 1350 | 791,567 | `46de3bcd8eadc01b67766c1d8ef9d0f55952d490d448431c5f44dc573e3d9ef0` |
| [padar-warm-landscape.webp](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-landscape.webp) | 2400 × 1350 | 471,624 | `d682292c0df48f748290cf407fdbf0e7e3e21650b7a0e75ddea0af6239239d46` |
| [padar-natural-portrait.jpg](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-portrait.jpg) | 1125 × 2000 | 640,469 | `f20240c497e87f909307c59e582d8d41806a11b03285d9c72ab1e51dde3d364c` |
| [padar-natural-portrait.webp](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-natural-portrait.webp) | 1125 × 2000 | 437,766 | `0f2369026055140242edd06bc195c97b58a480328813400730322a5121735c7a` |
| [padar-warm-portrait.jpg](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-portrait.jpg) | 1125 × 2000 | 624,494 | `4c7835a5504d16d481ac25b21d126125b6f5c0cda093fe59f30a75327e4b1b35` |
| [padar-warm-portrait.webp](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/padar-warm-portrait.webp) | 1125 × 2000 | 415,890 | `25649a6cd4ee1ec25902ccd89aa9caa9a59e5dd672d8d9484e0096a81b187a14` |

## Local verification boundary

- Original source SHA-256 rechecked unchanged after all derivatives were encoded.
- Eight output files decoded; all dimensions, file sizes, SHA-256 hashes and exact ICC bytes checked.
- Warm landscape JPEG, warm portrait WebP and natural landscape WebP visually inspected using local image viewing; the portrait framing was inspected before grading as well. Coastlines, mountain edges and natural water texture remain visible, without a dominant orange wash or added graphics.
- Temporary crop proof removed from the authorized media folder. Only eight final images plus `manifest.json` remain there.
- No native nodes, production references, packaged distribution, loading performance, browser rendering, accessibility contrast or final composition were validated by this image-only task.


## Parent provenance closure — December 23, 2026

A fresh primary Unsplash page inspection identifies photo j0qd1HMMB8c as Ash Edmonds’ Padar Island image. Its photo-1508920005420-82c189673623 source URL, fetched at 3000px, returned the **exact approved source bytes**, SHA-256 ba13c5e43cbcfed2152577d861b9b4a085c9e75ec42a036780566f308646611b. The [byte/pixel receipt](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/media/source-identity-recheck.json) records matching 3000×2000 pixels and zero RGB difference. Therefore the former Ash/Alan ambiguity is resolved for these cinematic derivatives specifically; no identity assertion is made for a different older labuan-bajo.jpg file. Unsplash’s primary photo page identifies this image under the Unsplash License; rights/attribution records will distinguish archived assets from delivered media.
