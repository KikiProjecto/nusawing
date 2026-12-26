# NusaWing identity guide

## Brand idea

**Many islands. One direction.** NusaWing helps people find a clear next step across the Indonesian archipelago. The identity pairs the lift and forward movement of a wing with a calm, considered travel experience. The voice is warm, direct, and geographically grounded. Say what the traveler can do next; avoid grand claims, urgency, and airline operational promises.

## Logo system

The primary signature is the **three-feather wing only**. Do not place it inside a rectangle, rounded tile, circle, or badge. The native vector in `assets/nusawing-mark.svg` is the source shape; color variants keep the same silhouette and proportions.

| Variant | Asset | Use |
| --- | --- | --- |
| Terracotta | `assets/nusawing-mark.svg` | Light surfaces, print, and default app icon |
| Forest | `assets/nusawing-mark-forest.svg` | Parchment or pale sage surfaces |
| Sand | `assets/nusawing-mark-sand.svg` | Forest, photography, and dark glass |
| White | `assets/nusawing-mark-inverse.svg` | Dark scenes and dark glass |
| Ink | `assets/nusawing-mark-ink.svg` | Light task surfaces |
| Coral | `assets/nusawing-mark-coral.svg` | Editorial accent applications |

Pair the mark with the NusaWing wordmark in Plus Jakarta Sans Medium/SemiBold. The mark may appear alone in compact navigation, favicon, loading, and avatar contexts. Keep clear space equal to one feather-tip width on every side. Never stretch, rotate, redraw, add a container, or place the mark over a busy image without contrast support. Recommended minimum: 24 px wide in UI and 12 mm in print. Use a 1.5× mark width beside the wordmark on small lockups; use 8–12 px gap according to scale.

## Wayfinder character

**Winglet** is a supporting wayfinding icon, not a second logo. Its wing, dotted route, and destination point can orient a user in empty, saved, or route-discovery states. Use `assets/nusawing-wayfinder.svg` at 44–88 px. Keep it static by default; on a successful route selection, the destination point may travel along the existing route once over 180–240 ms. Do not use it as decoration in every card or beside the primary wing signature.

## Color

| Role | Value | Use |
| --- | --- | --- |
| Forest ink | `#24352E` | Primary text and primary wing on light ground |
| Scene forest | `#23372F` | Scenic base, dark structural surfaces |
| Parchment | `#E9E3D7` | Warm light canvas |
| Paper | `#FFFCF6` | Quiet reading and transaction surfaces |
| Atlas sage | `#DDE3D6` | Secondary surface and map context |
| Nusa coral | `#AD3C2B` | One action/accent signal, route endpoint |
| Deep coral | `#8D2E20` | Hover/pressed action state |
| White | `#FFFFFF` | Dark-scene type and logo |

Keep the coral limited to action, route, and small emphasis. Do not use it as a large background. On scenic imagery, preserve the established dark reading scrim and white type. Do not communicate state through color alone.

## Liquid Glass material

Glass is reserved for floating controls and overlays over scenic or dark content. Use a dark green translucent base, a restrained green gradient at roughly 30% opacity, a crisp white outline, a bright upper edge, and a 16–28 px backdrop blur. Keep the surface visibly transparent and separated controls at least 8 px apart. Keep booking, payment, ticket, and other dense transaction content on opaque, high-contrast surfaces. When reduced transparency is requested, increase surface opacity and remove blur; in forced colors, use system colors and visible outlines.

## Typography

- **Display and headings:** Plus Jakarta Sans, 400–600; tight tracking only for large display text.
- **Body and controls:** Plus Jakarta Sans, 400–600; comfortable line-height around 1.45–1.6.
- **Route codes and compact metadata:** IBM Plex Mono, 400–500; use tabular figures.
- Use sentence case for product copy. Keep the screen to a clear display, heading, body, and caption hierarchy.

## Layout and components

- Use a 4/8 px spacing rhythm: 8, 12, 16, 24, 32, 48, 64.
- Maintain 44 px minimum interactive targets and at least 8 px between separate controls.
- Keep primary actions visually distinct from adjacent secondary actions. Do not combine multiple actions into one segmented-looking button unless the control is a true mutually exclusive choice.
- Inputs retain visible labels. Focus states use a high-contrast 3 px outline with 4 px offset.
- Keep desktop content aligned to a calm, open grid; on mobile, preserve the same hierarchy and let actions move into the thumb zone without overlap.
- Brand components include the bare wing lockup, route/airport pair, route chip, scenic gallery tile, glass search shell, opaque booking summary, and Winglet wayfinder empty state.

## Motion and imagery

Use motion to explain state: 120–240 ms for control feedback and 180–280 ms for floating surfaces. Enter/exit transitions may combine a small scale shift with blur and opacity; keep them interruptible and preserve the current layout. Under reduced motion, remove travel and scale movement while retaining a short opacity/state cue. Use real Indonesian place imagery with deliberate crops and a readable scrim wherever text overlays the image. Never stretch imagery or place text on an unsupported bright area.

## Product and simulation language

NusaWing is an exploratory booking simulation. Label sample schedules, fares, seat choices, and tickets clearly as simulations. Do not imply a live airline reservation, real payment, insurance issuance, or travel document. Keep that disclosure plain and close to the relevant action.
