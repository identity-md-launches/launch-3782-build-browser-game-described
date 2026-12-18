# Rooftop: design

## Overview

Rooftop is a full-screen 3D game for anyone playing in a browser, on a laptop, a phone or with a
controller. Its look is a rain-soaked city at night. The scene is dark blue-black, lit by many
small sources: lit windows, neon signs, the amber parcel pillar, the green drop beacon, and the
white searchlights, which turn amber and then red as they lock on. The interface has two layers:

1. **The platform kit's screens and HUD** (title, pause, settings, end screen, objective, meters,
   counters, notices, touch buttons). They are defined in `src/platform/shell.css` and
   `src/platform/kit/kit.ts`, which are read-only. The game only themes them through
   `gameDefinition.theme` and feeds them text and values.
2. **The game's own overlay** on `kit.hud.canvas` (`src/game/overlay.ts`): vignette, damage edge,
   compass strip, off-screen and on-screen target markers, and the glass-crack ring.

The 3D view is always the first screen: the title panel sits over the live city, with Play as the
primary action. There is no separate landing page.

## Colors

Theme tokens (`src/game/index.ts`, `gameDefinition.theme`). The kit maps them to the CSS custom
properties `--accent`, `--ink` and `--surface` (`src/platform/shell.css:7`):

| Token | Value | Use |
| --- | --- | --- |
| `accent` | `#46e0ff` | Primary button fill, meter fill, objective rule, focus ring, the courier's trim and visor, zip-line beacons |
| `ink` | `#e8eef8` | All kit text and button borders |
| `surface` | `#0a0f1c` | Kit panels and screen backgrounds |

These ratios are computed from the hex values, not measured on screen: ink on surface 16.41:1,
accent on surface 12.17:1, and the kit's primary-button text `#14110a` on the accent 12.00:1.

Colours with a game meaning, used the same way in the world, the overlay and the share card:

| Role | Value | Where |
| --- | --- | --- |
| Pickup (parcel) | `#ffa640` / `rgba(255,166,64,.95)` | `marks.ts` `buildParcel`, overlay marker |
| Drop beacon | `#5dff8f` / `rgba(93,255,143,.95)` | `marks.ts` `buildBeacon`, overlay marker |
| Rival | `#ff3fa4` / `rgba(255,63,164,.9)` | `rival.ts`, overlay marker |
| Zip-line | `#46e0ff` | `world.ts` beacons, overlay marker near a mast |
| Searchlight: idle, noticing, locked, lured by a flare | `#fff1c4`, `#ffb347`, `#ff4a3a`, `#c070ff` | `drones.ts` `update` |
| Flare and flare canister | stick emissive `#ff2a14`, tip `#ff5a3a`, light `#ff3a1c`; canister `#8a1712` with a `#ff4a2a` band; overlay marker `rgba(255,96,70,.9)` | `flares.ts`, `index.ts` HUD markers |
| Flow | words `rgba(140,240,255,1)` over a `rgba(6,10,18,.7)` offset shadow; trail and ring particles cyan; full-flow edge `rgba(70,224,255,≤.22)` | `overlay.ts`, `index.ts` `gainFlow` |
| Hunted (last parcel) | pulsing edge `rgba(255,60,50,≤.28)` | `overlay.ts` |
| Stun bolt | `#8fe8ff` | `drones.ts` |
| Night | background `#0b1020`, fog `#101a2c` (FogExp2) | `world.ts` |

Neon sign colours (`world.ts` `neonColors`): `#ff3fa4`, `#3ff0ff`, `#ffb43f`, `#9a6bff`,
`#5dff8f`. Never use colour alone to show state: every colour change in play comes with a meter,
a sound or a notice.

## Typography

The game adds no typeface. Kit text uses the stack `ui-sans-serif, system-ui, -apple-system,
'Segoe UI', sans-serif` at 500 15px/1.45 (`src/platform/shell.css:15`), with the kit's own sizes
for the title, the headings, the labels and the tabular numbers in the counters. The game's canvas
overlay uses `600 12px system-ui, -apple-system, Segoe UI, sans-serif` (`overlay.ts` `FONT`) for
marker distances and compass letters, and `700 15px` of the same stack for the flow words that rise
from a move ("Gap jump", "Close call"). The neon signs in the world draw their words at
`700 40px system-ui` on a canvas (`citytex.ts` `signTexture`).

The kit's tracked uppercase labels are platform choices and cannot be changed from the game. See
the validation record in README.md.

## Layout

- The 3D view fills the page. The kit lays out its HUD in three shapes: `wide`, `upright` (a phone
  600 wide or less, held upright) and `short` (a phone on its side, or any view 500 tall or less).
- The game never copies kit sizes. `hudroom.ts` turns `kit.hud.layout()` into boxes: `clear` (the
  free area minus a margin of 8–20 px) and `slot` (the gap in the top row). `overlay.ts` keeps the
  compass in the top row beside the objective and keeps markers, arrows and flow words inside the
  free area on every shape. It reads the layout every frame.
- HUD content the game supplies: the objective (top left), three or four meters (Vitals, Stamina,
  Flow with its multiplier in the label, and Detection only while a drone is noticing you), and four
  counters (Curfew, Parcels, Flares, Score).
- Title options: one Difficulty control with three short labels (Normal, Easy, Hard), short enough
  for the kit's segmented control to fit at 390 wide.

## Elevation & Depth

The interface is flat: the kit's panels are tonal (`surface` at 70%) with a 1px ink border at 35%.
Depth lives in the 3D scene: an exponential fog, a moonlit directional light with filtered (PCF)
shadows that follow the courier (shadow radius 2.5 on high, 1.5 otherwise), a dim RoomEnvironment
reflection at 0.12 for wet sheen, and bloom on medium and high quality (UnrealBloom 0.65 / 0.6 /
0.82, `index.ts` `render`). After the output pass, a colour grade (`grade.ts`) splits the tone:
teal `+(-0.012, 0.006, 0.03)` in the shadows and sodium amber `+(0.035, 0.012, -0.025)` in the
highlights, saturation 1.1, a lens vignette to 62% at the corners, a 0.0012 colour fringe at the
edges and film grain at 0.035. A hit drains saturation and widens the fringe. On the overlay, a
radial vignette darkens the corners and a red edge shows low health or a hit.

## Shapes

The kit's buttons are rectangles, and its touch buttons have a 12px radius. In the world, the
language is boxes and cylinders: rooftops, air handlers, stair huts, water tanks, masts. The
pickup and drop are read as tall additive light pillars. Overlay markers are circles with a
distance label, and the crack ring is a 20px progress arc.

## Components

| Component | Source | Behaviour |
| --- | --- | --- |
| Courier figure | `courier.ts` `buildCourier(jacket, trim, visor)` | Poses for run, sprint lean, air, vault, hang. The bag glows amber while carrying. Shared by the player (`0x1f3b5c`, `0x46e0ff`) and the rival (`0x7a1550`, `0xff3fa4`) |
| Parcel marker | `marks.ts` `buildParcel` | A spinning crate, an amber pillar and a point light |
| Drop beacon | `marks.ts` `buildBeacon` | A post, a lamp, expanding green rings and a pillar |
| Drone | `drones.ts` `Drones` | A hull, rotors, a beam cone and a ground pool. The three nearest drones get real spotlights (two on low quality) |
| Skylight | `world.ts` (`Glass`, `shatter`) | Glows and shivers as it cracks, shatters after about 0.75 s underfoot, and is replaced after 14 s |
| Zip-line | `world.ts` `addZip` | A tall mast with a blinking cyan beacon, a sagging cable and a short end mast |
| Flare | `flares.ts` `Flares` | A red stick thrown in an arc. It lands with a spark burst, burns 7 s with a flickering red point light and rising sparks, and lures drones within 24 m |
| Flare canister | `flares.ts` `Flares` | A red cylinder with a glowing band and a pulsing ground ring. Five are out on the roofs and respawn 35 s after pickup |
| Flow | `flow.ts` `Flow` | Meter value 0–1, multiplier x1–x3, up to six rising words. A cyan ring of particles on each gain, and a cyan trail above 55% |
| Colour grade | `grade.ts` `createGrade` | Final full-screen pass on medium and high: split tone, vignette, edge fringe, grain. Hurt desaturates. Off on low with the rest of post-processing |
| Footfall splashes | `index.ts` (footsteps, jump, vault) | Pale blue droplets at each step (3 on low, 5 walking, 9 sprinting), at take-off and at the vault edge. Steps on skylight glass add a thin glass ring to the step sound |
| HUD overlay | `overlay.ts` `drawOverlay` | Vignette, damage edge, compass, markers, crack ring, flow words, full-flow and hunted edge glows |

## Responsive behaviour

- Wide (desktop, tablet): compass at top centre, slid right into the gap beside a long objective,
  or under the objective if that gap is under 150 px. Markers, edge arrows and flow words stay
  inside `layout.free`, above the meters, notice line and counters.
- Upright phone: the compass goes under the objective and pause button. Markers stay inside
  `layout.free`, clear of the touch buttons along the bottom.
- Short (phone on its side): the compass goes in the top-row gap if it is at least 150 px wide,
  otherwise under the objective. When less than 150 px of height is free, the overlay draws only
  what matters most.
- Quality scales shadow map size (1024 / 1536 / 2048), shadow softness, rain streak count
  (2.5k / 5.5k / 9k), the skyline, traffic, neon point lights (3 / 5 / 7), footfall splashes and
  bloom plus the colour grade (both off on low).
- Reduced motion, read live so it applies mid-run: no camera shake, the FOV kick at 25%, lightning
  flashes at 20%, grain held still, no hurt fringe or desaturation, and the hurt flicker and red
  flash are off. Flow words stay in place instead of rising, and the flow and hunted edge
  glows are off.
- Flow words are drawn only inside the marker field computed from the layout, so they never sit
  on the kit's pieces.

Rendered at 1280×720, 390×844 and 844×390 in headless Chromium (stage 3), on the title screen and
in play: no overflow, and nothing the game draws sits on the kit's objective, meters, counters,
touch buttons or pause button. At 390 the title, tagline, briefing, difficulty control and Play fit
on the first screen. Not inspected at 320 or 1440 (the design probe could not take its
screenshots). See the validation record in README.md.
