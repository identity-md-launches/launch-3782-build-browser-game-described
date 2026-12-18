# Rooftop

A 3D browser game about a rooftop courier in a rain-soaked city at night. You run, vault and
zip-line between rooftops to deliver six parcels before the curfew siren. Patrol drones sweep
searchlights across the roofs, wet glass skylights give way under you, and a rival courier races
you for every pickup. Each delivery tightens the patrols.

It is built on this repository's game template. The template supplies Vite, Three.js and the
platform kit. The game lives in `src/game`, and `dist/` holds the finished static export.

## Install, preview and rebuild

```bash
npm ci              # install the locked dependencies
npm run dev         # local dev server with hot reload
npm run build       # production export into dist/ (relative ./assets URLs, base './')
npx tsc --noEmit -p .   # typecheck
```

To preview the export locally, serve `dist/` with any static server, for example
`npx vite preview`, and open the address it prints. The export uses only relative URLs, so it
also works from a gateway subpath.

After `npm run build`, stamp the page's share metadata into `dist/index.html`. The root
`index.html` belongs to the platform and is read-only (see TEMPLATE_RULES.md), so the title,
description, favicon, `og:title` and `og:image` go into the export only. Both images are inline
SVG `data:` URIs, so the export has no image files. Save the script below anywhere outside the
repository as `stamp.mjs`, then run it from the repository root:

```bash
npm run build && node /path/to/stamp.mjs
```

```js
import { readFileSync, writeFileSync } from 'node:fs';
const file = 'dist/index.html';
const icon = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='%230a0f1c'/><path d='M8 52V30h12v-8h14v14h10V24h12v28z' fill='%2346e0ff'/><circle cx='47' cy='14' r='5' fill='%23ffa640'/></svg>";
const card = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 630'><rect width='1200' height='630' fill='%230a0f1c'/><path d='M0 630V380h160v-90h200v140h170V250h210v180h150V320h310v310z' fill='%2318243a'/><path d='M0 630V470h240v-60h220v100h260v-80h200v60h280v140z' fill='%2346e0ff' opacity='.35'/><text x='80' y='180' font-family='system-ui,sans-serif' font-size='120' font-weight='800' fill='%23e8eef8'>Rooftop</text><text x='84' y='250' font-family='system-ui,sans-serif' font-size='40' fill='%2346e0ff'>Six parcels. One night. No street level.</text></svg>";
const head = [
  '<title>Rooftop: a 3D rooftop courier game</title>',
  '<meta name="description" content="Run, vault and zip-line across a rain-soaked city at night to deliver six parcels before the curfew siren. A 3D browser game." />',
  '<meta name="theme-color" content="#0a0f1c" />',
  '<meta property="og:type" content="website" />',
  '<meta property="og:title" content="Rooftop" />',
  '<meta property="og:description" content="Six parcels. One night. No street level. Deliver them across the rooftops before the curfew siren." />',
  `<meta property="og:image" content="data:image/svg+xml,${card}" />`,
  '<meta name="twitter:card" content="summary_large_image" />',
  `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${icon}" />`,
].join('\n    ');
let html = readFileSync(file, 'utf8');
if (!html.includes('og:title')) html = html.replace(/<title>[^<]*<\/title>/, head);
writeFileSync(file, html);
```

## How to play

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Run | WASD / arrows | Left stick | Move stick |
| Look | Mouse | Right stick | Drag |
| Jump (and catch a ledge) | Space | A | Jump |
| Sprint (uses stamina) | Shift (hold) | B | Sprint |
| Ride a zip-line (at a blue-lit mast) | E | X | Zip |
| Shove the rival | Left mouse / F | Right trigger | Shove |

- **Goal:** pick up each parcel (amber pillar), then deliver it to the drop (green beacon). Do that
  six times.
- **Curfew:** the clock starts at 1:50 (1:35 on Hard). Each delivery adds 42 s (36 s on Hard).
  When it runs out the siren sounds and the run is lost. A player who does nothing loses within
  110 s.
- **Vault:** low obstacles are vaulted on the run. Ledges up to about 2.7 m are caught from a jump.
- **Zip-lines** cross the two avenues that are too wide to jump.
- **Drones:** standing in a searchlight pool fills the Detection meter. When it is full, the drone
  locks on, chases you with its beam and fires stun bolts. Sprint out of the beam, drop off an edge
  or ride a zip-line to break the lock.
- **Wet glass:** skylights crack while you stand on them and shatter after about 0.75 s. A long drop
  costs health and puts you back on the last solid roof.
- **Rival:** she runs straight for the pickup. If she reaches it first it is hers, and a new job is
  posted. While you carry a parcel she chases you. A shove staggers her for about 3 s.
- **Rising pressure:** each delivery adds a drone and makes the patrols faster, their beams wider
  and their lock quicker. The rival also gets faster.

## Source layout (`src/game`)

| File | What it holds |
| --- | --- |
| `index.ts` | The `GameDefinition`, run rules, courier movement (run, sprint, jump, vault, zip), camera, HUD |
| `world.ts` | The city: 64 rooftops split by two avenues, props, skylights, zip-lines, street, skyline, traffic, rain shader, lightning, collision queries |
| `citytex.ts` | Canvas-drawn textures: facades with lit windows, wet roofs, asphalt, neon signs, glass, beams |
| `courier.ts` | The courier figure built from primitives, with run, jump, vault and hang poses |
| `drones.ts` | Patrol drones, searchlights, detection, lock-on and stun bolts |
| `rival.ts` | The rival courier's movement and leaps |
| `marks.ts` | Parcel and drop-beacon markers |
| `audio.ts` | Generated sound: rain bed, adaptive synth score, drone hum, zip whine, effects, siren |
| `overlay.ts`, `hudroom.ts` | Compass, target markers and the glass-crack ring on the HUD canvas, placed from `kit.hud.layout()` |
| `particles.ts`, `textures.ts` | Shared point-particle pool, RNG and noise helpers |
| `items.json` | `{ "items": [] }`: the game has no items |

Everything is generated in code. There are no image, model, font or audio files, and nothing is
downloaded.

## Validation record

Recorded on 2026-12-18 against the final source and the committed `dist/`.

### Commands and results

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | Passed, no errors |
| Production build | `npm run build`, then the stamp step | Passed. `dist/index.html`, `dist/assets/index-*.js` (788 kB, 216 kB gzip), `dist/assets/index-*.css` |
| Source rules scan | `grep` for page globals, banned member names, `any`, `as unknown`, `Object.keys/values/entries/assign`, `destination` in `src/game` | No game-code hits. The only `constructor` hits are class constructor declarations, the same form the template's own sample uses |
| Logic simulation | A scratch harness (`test/scratch/sim.ts`, not delivered) bundles `src/game` with esbuild and runs `setup`, `idle`, `start`, `update` and `snapshot` under a stub kit in Node | Passed, no exceptions (details below) |
| Browser play test | Playwright script against the served `dist/` at 390×844 and 1280×720 | **Did not run.** No browser could start: the cached Chromium and headless shell fail with `libatk-1.0.so.0: cannot open shared object file` |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` | **Did not run.** The `render` check failed because Playwright's browser could not be found or launched (same missing system library). No screenshots exist |

Logic simulation results, at 30 steps a second:

- An idle player on Standard lost in 80–110 s across runs: either the curfew at 110 s or drone
  stuns first. On Hard the idle player lost in 31–36 s to drone stuns. Both stay under the
  120 s limit. `kit.end({ won: false })` came with a title, a reason and five result lines.
- A blind scripted runner (sprinting forward, jumping, pressing Zip and Shove) triggered falls,
  respawns, a rival steal, a drone lock-on, the zip prompt and the 20-second curfew warning. It
  ended with `won: false`.
- Every frame, `snapshot()` had a whole, non-negative score, progress in 0..1 that never dropped,
  health in 0..1, and only finite numbers in `stats`.
- `start()` called a second time without a reload reset the run cleanly.
- The win path (six deliveries leading to `kit.end({ won: true })`) was checked by reading the
  code only. The scripted runner cannot navigate the roofs, so no automated run reached it.

Fixes made from these checks and a code review before the final build:

- Roof props could stand on the parcel and beacon spot in the middle of a roof. They are now kept
  3.4–4.6 m from the centre (`src/game/world.ts`, prop placement).
- On skylight buildings, vaulting chose the lowest stacked box. It now chooses the highest one, so
  the courier cannot vault into a roof slab (`world.ts`, `push`).
- Two diagonal zip-lines could pass through taller towers. They were removed, and only
  avenue-crossing lines remain.
- Masts on tall roofs were out of reach. You now clip on from the mast's own roof (`Zip.base`).
- Drone stuns came too often. The cooldown went from 1.6 s to 2.4 s (`src/game/drones.ts`).

### Better Interface review (pinned guide, six domains)

Scope: the game's own surfaces in `src/game`: the HUD canvas overlay, the HUD text it feeds to the
kit, the title and end text, and the theme colours. Plus the export's `index.html` head. The kit's
screens, buttons and CSS (`src/platform/**`) are platform-owned and read-only, so findings there
are recorded as limitations, not fixed. No rendered check ran (see above). Every item below comes
from the source.

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Checked (source only) | Native buttons, focus rings (`src/platform/shell.css:60`) and keyboard, controller and touch input are kit-owned. The game honours `kit.reducedMotion`: camera shake and FOV kick are scaled by `motion` (`src/game/index.ts`, `placeCamera`), lightning is dimmed, the stun flicker is off, and the overlay drops its red flash. State is never shown by colour alone: beam colour changes come with the Detection meter, an alarm beep and a "Spotted" notice. Not performed: screen reader, native zoom, physical devices |
| Layout | Checked (source only) | All canvas drawing is placed from `kit.hud.layout()` through `hudroom.ts`/`overlay.ts`, with wide, upright and short layouts, kept off the kit's pieces and the insets. Not performed: rendered check at 320, 390 and 1440 wide |
| Writing | Checked | Action labels are verbs: Jump, Sprint, Zip, Shove. Each objective names the next step ("Pick up parcel 2 of 6: follow the amber light"). Prompts name the player's actual control (`useWord`). End screens give the reason and what to try next in the game's voice |
| Typography | Checked, with a limitation | The game adds no type of its own beyond the kit's. The kit's tracked uppercase labels (`src/platform/shell.css:22,24,28,44`) go against the "no small tracked capitals" rule, but the file is read-only |
| Colors | Checked (computed from tokens) | Theme `ink #e8eef8` on `surface #0a0f1c` is 16.41:1. `accent #46e0ff` on surface is 12.17:1. The kit's primary-button text `#14110a` on the accent is 12.00:1. These are computed from the hex values, not measured on screen. Over the 3D view, HUD contrast is unverified |
| UI | Checked (source only) | Markers use colour and shape (an urgent target pulses). The crack ring fills as glass gives way. The theme carries the game's palette into the kit's screens. Not performed: visual inspection |

Findings:

- **MEDIUM (fixed):** the export had no title, description, favicon, `og:title` or `og:image`
  (`dist/index.html`). Added by the stamp step above. The `og:image` is an inline SVG `data:` URI.
  Most link-preview crawlers will not fetch it, so unfurled cards may show no image (a known
  limitation).
- **LOW (platform, not fixed):** the kit uses tracked uppercase labels and more than six type sizes
  (`src/platform/shell.css`). Read-only.

### Completion

**Incomplete for rendered verification.** The game, build, typecheck and logic simulation are
done and pass. The browser play test, the design probe and the 390-wide first-screen confirmation
could not run on this machine (no browser could start), so they are unperformed, not passed.

## Rules for building on this template

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md). In short: change only `src/game/**`, generate every
asset in code, use the kit for input, rendering, audio and storage, and leave `items.json` as an
empty list until an items job.
