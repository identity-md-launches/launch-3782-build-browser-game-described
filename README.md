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
| Throw a flare where you look | Right mouse / G | Left trigger | Flare |

- **Goal:** pick up each parcel (amber marker), then deliver it to the drop (green beacon). Do that
  six times before the curfew.
- **Curfew:** Normal starts at 1:45 and each delivery adds 34 s. Easy starts at 2:10 and adds 44 s.
  Hard starts at 1:30 and adds 28 s. Flow adds up to 12 s more per delivery. If the clock runs out,
  the siren sounds and the run is lost.
- **Vault:** low obstacles are vaulted on the run. Ledges up to about 2.7 m are caught from a jump.
- **Zip-lines** cross the two avenues that are too wide to jump. From the second job on, every drop
  is across an avenue from its pickup.
- **Drones:** standing in a searchlight pool fills the Detection meter. When it is full, the drone
  locks on, chases you with its beam and fires stun bolts. Sprint out of the beam, drop off an edge,
  ride a zip-line or throw a flare.
- **Wet glass:** skylights crack while you stand on them and give way. A long drop costs health and
  flow, and puts you back on the last solid roof.
- **Rival:** she runs straight for the pickup. If she gets there first it is hers, and a new job is
  posted. While you carry a parcel she chases you, and if she catches you she snatches it. Shove
  her while she carries your snatched parcel and you take it back.
- **Flares (resource):** you hold up to 3. Easy starts with 3, Normal 2, Hard 1. Each delivery pays
  one, and red canisters on the roofs hold more. A flare that lands near drones pulls their
  searchlights onto it (purple beams) and breaks any lock. A flare at the rival's feet dazzles her.
  A lured drone stuns anything that runs through its beam, so luring drones onto her path stops her
  too.
- **Flow (risk for reward):** vaults, gap jumps between roofs, zip-lines, slipping out of a beam at
  the last moment, getting off cracked glass, shoves and dazzles build it. Flow multiplies all score
  (x1 to x3), adds up to 12% speed, makes drones slower to lock on, and adds curfew time at each
  drop. It drains when you stand still, halves under a stun and is lost in a fall.

### The run

1. **Opening (teaches by play):** the first pickup is close, with one drone fewer and the rival held
   back for 5–12 s. A flare canister sits near the start. One-time hints name your actual controls
   the first time you need sprint, meet a beam, step on glass, find a flare, build flow or have the
   rival close in.
2. **Rising pressure:** each delivery adds a drone and makes the patrols faster, wider and quicker
   to lock on. The rival gets faster, and the jobs get longer and cross the avenues.
3. **Peak:** the sixth parcel is hot. Lightning strikes, the siren sounds, two more drones launch,
   the rival speeds up, and while you carry it a drone is ordered to hunt you every 6.5–13 s. Flares
   break the hunt. The hot parcel's drop is the furthest of the night.
4. **Ending:** deliver it and the run is won. The end screen shows time, parcels, steals and
   take-backs, stuns and falls, flares and drones lured, and peak flow.

| Difficulty | Curfew | Per delivery | Drones at start | Flares | Stun damage | Rival | Hunt every |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Normal (default) | 1:45 | 34 s | 2, then 3 + level | 2 | 20% | 4.2 m/s | 9 s |
| Easy | 2:10 | 44 s | 1, then 2 + level | 3 | 14%, slower lock-on (x1.3) | 3.6 m/s | 13 s |
| Hard | 1:30 | 28 s | 3, then 4 + level | 1 | 26%, faster lock-on (x0.85) | 4.7 m/s | 6.5 s |

## Source layout (`src/game`)

| File | What it holds |
| --- | --- |
| `index.ts` | The `GameDefinition`, run rules, courier movement (run, sprint, jump, vault, zip), the run arc, hints, camera, HUD |
| `flares.ts` | Thrown flares (arc, landing, burn light) and the flare canisters on the roofs |
| `flow.ts` | The flow meter: gains, drain, multiplier and the rising words shown on the HUD canvas |
| `world.ts` | The city: 64 rooftops split by two avenues, props, skylights, zip-lines, street, skyline, traffic, rain shader, lightning, collision queries |
| `citytex.ts` | Canvas-drawn textures: facades with lit windows, wet roofs, asphalt, neon signs, glass, beams |
| `courier.ts` | The courier figure built from primitives, with run, jump, vault and hang poses |
| `drones.ts` | Patrol drones, searchlights, detection, lock-on, stun bolts, flare lures, hunt orders, near misses |
| `rival.ts` | The rival courier's movement and leaps |
| `marks.ts` | Parcel and drop-beacon markers |
| `audio.ts` | Generated sound: rain bed, adaptive synth score, drone hum, zip whine, effects, siren, flare, flow chimes |
| `overlay.ts`, `hudroom.ts` | Compass, target markers, flow words, edge glows and the glass-crack ring on the HUD canvas, placed from `kit.hud.layout()` |
| `particles.ts`, `textures.ts` | Shared point-particle pool, RNG and noise helpers |
| `items.json` | `{ "items": [] }`: the game has no items |

Everything is generated in code. There are no image, model, font or audio files, and nothing is
downloaded.

## Validation record

Stage 2 (depth), recorded on 2026-12-18 against the final source and the committed `dist/`.

### Commands and results

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | Passed, exit 0 |
| Production build | `npm run build`, then the stamp step | Passed. `dist/index.html`, `dist/assets/index-*.js` (801 kB, 221 kB gzip), `dist/assets/index-*.css` |
| Source rules scan | `grep` for page globals, banned member names, `any`, `as unknown`, `as never`, type guards, `declare`, `Object.keys/values/entries/assign`, `for-in`, spread, `destination`, `JSON.parse`, imports | No game-code hits. `top` matches are local variables and comments. `constructor` matches are class constructor declarations, as in stage 1. Imports are `three`, `three/addons/postprocessing`, `three/addons/environments`, own files and kit types |
| Logic simulation | Scratch harness (`test/scratch/sim.mjs`, not delivered). It bundles `src/game` with esbuild and runs `setup`, `start`, `update` and `snapshot` under a stub kit in Node. A scripted courier walks straight to each target at 5 m/s (good) or 5.75 m/s (very good), stops 5 s at each avenue crossing for the zip-line, throws flares when a beam is near or the rival leads, and shoves her | Passed, no exceptions. Progress never dropped and every stat stayed finite (details below) |
| Browser test | Scratch Playwright script (`test/scratch/play.mjs`) against the served `dist/` at 390×844 and 1280×720, in headless Chromium with SwiftShader. It runs with system libraries unpacked from Ubuntu packages into a temp folder | Passed: no page errors, console errors or failed requests, and no horizontal overflow. Title, description, favicon, `og:title` and `og:image` are present. Easy gives a 2:10 curfew and 3 flares. Pressing G dropped Flares from 3/3 to 2/3. Escape pauses. HUD shows objective, Vitals, Stamina, Flow, Curfew, Parcels, Flares and Score |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` (with the same Playwright) | **Did not complete.** The `render` check failed: `page.screenshot: Timeout 30000ms exceeded`. The software-rendered WebGL loop is too slow for its 30 s screenshot. No other check was measured |

Simulation results (3 runs each for the scripted good and very good courier):

- **Normal:** won 5 of 6 in 2:36–3:52 with 1:48–3:07 of curfew left. The lost run died to stuns:
  the script never dodges a beam. An idle player lost in 105 s (curfew).
- **Easy:** won 6 of 6 in 2:02–3:15 with 3:39–5:21 left. Idle lost in 130 s.
- **Hard:** won 1 of 6. The others died to drone stuns at 2:23–3:53. Idle lost in 36 s.
- Each run used the new mechanics: 5–9 flares thrown, 2–17 drones lured, and steals often taken
  back (up to 6 in a run). Flow peaked at x3.
- The scripted courier moves in a straight line over every roof, with no climbing, missed jumps or
  route finding. A real player is slower, so real runs on Normal should land in the 3–8 minute
  range with less curfew to spare. This is an estimate: no human play test was run.

### Better Interface review (pinned guide, six domains)

Scope: the game's own surfaces in `src/game`. That is the HUD canvas overlay, the HUD text it feeds
to the kit, the title, option and end text, and the theme colours. Plus the export's `index.html`
head. The kit's screens, buttons and CSS (`src/platform/**`) are platform-owned and read-only.

| Domain | Coverage | Notes |
| --- | --- | --- |
| Accessibility | Source, plus two screenshots | Input, focus and buttons are kit-owned. New effects respect `kit.reducedMotion`: flow words do not rise and the edge glows are off. Hunted and full-flow states are not shown by colour alone: each also has a notice, a sound and a HUD change (objective text, Flow meter) |
| Layout | Rendered at 390 and 1280 | No horizontal overflow. Flow words are drawn only inside the marker field computed from `kit.hud.layout()`. Rendered check at 320 not performed |
| Writing | Checked | Action labels are verbs (Jump, Sprint, Zip, Shove, Flare). Hints name the device's real control (`WORDS` in `index.ts`). The objective always names the next step and the parcel count |
| Typography | Checked | The game adds one canvas size (15px bold, flow words) to the 12px canvas labels. The kit's tracked uppercase is platform-owned |
| Colors | Computed, not measured | New hues: flare red, lure purple `#c070ff`, flow cyan. Flow words have a dark offset shadow for legibility over the 3D view. HUD contrast over the scene is not measured |
| UI | Screenshots inspected | Title at 390 shows the name, briefing, difficulty and Play on the first screen. In play the HUD, flare canister marker and pickup marker are visible |

Findings:

- **HIGH (fixed):** with three difficulty choices, the kit's segmented control clipped "Hard" at
  390 wide (seen in the 390 screenshot). Fixed by the shorter labels Normal / Easy / Hard
  (`src/game/index.ts`, `gameDefinition.options`). The option ids are unchanged. The re-rendered
  390 screenshot shows all three.
- **MEDIUM (fixed, carried from stage 1):** share metadata is stamped into `dist/index.html`.
- **LOW (platform, not fixed):** the kit's tracked uppercase labels and type sizes
  (`src/platform/shell.css`) are read-only.

### Completion

Stage 2 is implemented and builds. Typecheck, build, logic simulation and the browser interaction
test passed. The design probe could not finish its screenshot on this machine's software renderer.
Run length for human play is estimated from the simulation, not measured.

## Rules for building on this template

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md). In short: change only `src/game/**`, generate every
asset in code, use the kit for input, rendering, audio and storage, and leave `items.json` as an
empty list until an items job.
