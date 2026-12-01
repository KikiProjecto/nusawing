# NusaWing image sources

## Current deployed assets

The current aircraft is authored geometry rendered by `aircraft-viewer.js` with the vendored Three.js engine; engine license and provenance are in `assets/vendor/`. The historical PNG aircraft and sky photo below remain source references but are not copied to the production `public/` output.

Lucide icons are built from the pinned `lucide` npm package (0.468.0, ISC). The production build copies its UMD distribution and full license to `public/assets/vendor/`. Tailwind CSS is compiled from the pinned project dependency; its license header is retained in the generated stylesheet.

## Historical and photography sources

- Aircraft: [PNGimg, plane 101258](https://pngimg.com/image/101258), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Unmodified alpha PNG. Academic, noncommercial prototype use; replace or obtain appropriate rights before commercial publication. Aircraft depiction is illustrative, without airline endorsement.
- Sky: [Unsplash image](https://images.unsplash.com/photo-1496450681664-3df85efbd29f), stored as nusawing-sky.jpg.
- Bali: [Unsplash image](https://images.unsplash.com/photo-1537996194471-e657df975ab4), stored as bali.jpg.
- Padar Island / Labuan Bajo: [Alan Jiang / Unsplash](https://unsplash.com/photos/aerial-view-of-island-j0qd1HMMB8c), stored as labuan-bajo.jpg.
- Raja Ampat: [Unsplash image](https://images.unsplash.com/photo-1516690561799-46d8f74f9abf), stored as raja-ampat.jpg.
- Photography: [Unsplash license](https://unsplash.com/license). Downloaded image derivatives are local for reliable previews.

# Design references

- User supplied three travel-interface screenshots as visual direction; none is embedded as a flattened product screen.
- [Apple Human Interface Guidelines — Materials](https://developer.apple.com/design/human-interface-guidelines/materials): translucent functional navigation, readable content surfaces, restraint.
- [Apple — Designing Fluid Interfaces, WWDC 2018](https://developer.apple.com/videos/play/wwdc2018/803/): responsive feedback, interruptibility, and velocity-aware motion. Applied through the installed apple-design skill.
