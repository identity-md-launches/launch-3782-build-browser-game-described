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
- **Curfew:** Normal starts at 1:45 and each delivery adds 34 s. Easy starts at 1:50 and adds 44 s. On every difficulty a courier who does
  nothing hears the siren within 120 s.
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
- **Rival:** she runs straight for the pickup, leaping street gaps and climbing the face of any
  taller building or vent in her line (never through it). If she gets there first it is hers, and a
  new job is posted. While you carry a parcel she chases you, and if she catches you she snatches
  it, but not in the first 0.9 s after your pickup, which leaves time to shove. Shove her while she
  carries your snatched parcel and you take it back.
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
| Easy | 1:50 | 44 s | 1, then 2 + level | 3 | 14%, slower lock-on (x1.3) | 3.6 m/s | 13 s |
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
| `grade.ts` | The final colour grade pass: split tone, lens vignette, edge fringe, film grain, hurt desaturation |
| `audio.ts` | Generated sound: rain bed, adaptive synth score, drone hum, zip whine, effects, siren, flare, flow chimes |
| `overlay.ts`, `hudroom.ts` | Compass, target markers, flow words, edge glows and the glass-crack ring on the HUD canvas, placed from `kit.hud.layout()` |
| `particles.ts`, `textures.ts` | Shared point-particle pool, RNG and noise helpers |
| `items.json` | `{ "items": [] }`: the game has no items |

Everything is generated in code. There are no image, model, font or audio files, and nothing is
downloaded.

## Validation record

Stage 3 (finish), recorded on 2026-12-18 against the final source and the committed `dist/`.
Stage 1 and 2 records are in Git history; their checks were run again here where listed.

### Stage 3 revision (review findings)

| Finding | Change | Check and result |
| --- | --- | --- |
| Easy: an idle courier survived 120 s (curfew 130 s) | Easy curfew is 110 s (`src/game/index.ts:66`) | All three curfews (110, 105, 90 s) now end an idle run before 120 s, whatever the drones do |
| Compass strip drawn over the objective on wide views | The wide branch of `overlay.ts` uses `kit.hud.layout()`: the strip stays top centre when it fits beside the objective, slides right into the top-row gap when the objective is long, and drops under the objective when the gap is under 150 px | Scratch geometry test (below) |
| Markers, labels and edge arrows over the meters, notice line and counters on wide views | Wide views use the same field as phones: `hudRoom(layout).clear`, with arrows on an ellipse inside it and the row-stepping that keeps labels apart. The old `h - 124` clamp is gone. Flow words are also kept inside the field left to right | Scratch geometry test (below) |
| Win screen's "curfew to spare" counted the last time bonus | The per-delivery bonus is added only when the run goes on (`deliver()` in `index.ts`) | Source review |
| Rival ran through vents and rose through facades | `rival.ts`: before each step she probes the ground ahead. If it is more than 0.7 m above her, she climbs the face at 1.6 times her run speed in the hang pose, then runs on | Scratch test with a 15 m roof, a 1 m vent, a street gap and a 25 m tower: 0 frames inside a solid (the previous code: 9), reaches the tower roof at y 25 |
| Snatch on the same frame as a pickup | `grabGrace` of 0.9 s after a pickup, during which she cannot snatch | Source review |

Scratch geometry test: `overlay.ts` was bundled with esbuild and run in Node against a recording
2D context, with kit layouts built from the shell's CSS rectangles. These were 1280×720 with the
long last-parcel objective (ends x 560), four meters (top 586) and the notice room (top 581);
1280×720 with a short objective; 1024×768; 390×844 touch; and 844×390 touch. Each layout ran
3000 random camera angles with three markers and a flow word. Result: 418,452 draw operations and 0
overlaps with the objective, meters, counters, notice room, action buttons or pause button. The
same test on the previous `overlay.ts` found 25,651 overlaps at 1280×720 (strip over the objective,
arrows and labels on the notice room). Typecheck (`npx tsc --noEmit -p .`) and `npm run build` pass
after these changes. The browser probe was not run again for this revision.

### What stage 3 changed

- **Look:** a colour grade pass after the output pass (`src/game/grade.ts`): teal shadows, amber
  highlights, lens vignette, slight edge fringe and film grain. A hit drains the colour. Shadows use
  PCF filtering with a radius by quality. three 0.187 removed `PCFSoftShadowMap`, and the browser
  test caught the console warning it caused.
- **Effects on every event:** water splashes at each footfall (more at a sprint), at take-off and at
  the vault edge. These join the existing landing, zap, steal, pickup, delivery, flare, cache,
  shatter, shove and flow effects.
- **Sound:** steps on skylight glass now ring (`glassstep`), so you hear when you are on glass.
  The rain bed, adaptive score, drone hum, zip whine and the other event sounds are unchanged.
- **Reduced motion and quality, read live:** with reduced motion there is no camera shake at all
  (it was 25% before). Lightning flashes drop to 20%, grain holds still and hits do not fringe.
  Neon point lights are 3 / 5 / 7 by quality (5 on medium, down from 7) to hold the frame rate.

### Commands and results

| Check | Command | Result |
| --- | --- | --- |
| Install | `npm ci` | Passed |
| Typecheck | `npx tsc --noEmit -p .` | Passed, no errors |
| Production build | `npm run build`, then the stamp step | Passed: `dist/index.html`, `dist/assets/index-*.js` (803 kB, 222 kB gzip), `dist/assets/index-*.css`. Asset URLs are relative (`./assets/...`) |
| Source rules scan | `grep` over `src/game/*.ts` for page globals, banned member names, `any`, `as unknown`, `as never`, type guards, `declare`, `Object.keys/values/entries/assign`, `for-in`, spread, `JSON.parse`, `destination`, `kit.owns`, `resume`, `preview` | No hits. Imports are `three`, `three/addons/postprocessing` (EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass), `three/addons/environments`, own files and kit types. `items.json` is `{ "items": [] }` |
| Browser play test | Scratch Playwright script (not delivered) serving `dist/` to headless Chromium with SwiftShader WebGL. Wide is played with the keyboard (W, Space, G). Upright and short are played with touch (Play, then a drag on the move side) | Passed at 1280×720, 390×844 and 844×390: no page errors, no failed requests, no horizontal overflow, `og:image` present. After the shadow fix the console is clean. Play started on each input. The HUD showed objective, Vitals, Stamina, Flow, Curfew, Parcels, Flares and Score. On the keyboard, G threw a flare (Flares 2/3 to 1/3) and the red burn shows in the screenshot |
| HUD placement | Screenshots and the kit's measured rectangles at the three sizes, then the revision's geometry test (above) | The first pass missed the wide-view overlaps a reviewer found (compass under a long objective, arrows on the notice line). Fixed in the revision: the geometry test finds 0 overlaps at all three sizes and at 1024×768 |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` with `IMD_PLAYWRIGHT` set | **Did not complete.** `render` failed with `page.screenshot: Timeout 30000ms exceeded`: on software WebGL the game draws 0.4–0.9 frames a second, too slow for the probe's 30 s screenshot. No other check was measured |

### Limitations

- **Frame rate not measured on a GPU.** This machine has only software WebGL (SwiftShader), which
  draws 0.1–0.9 frames a second at these sizes. The 30 fps target on a mid-range laptop is
  supported by design, not measured. Cost is bounded by quality: shadow map 1024–2048, 3–7 neon
  lights, 2–3 drone spotlights, bloom and grade off on low. The kit also has its own pixel budget
  and lowers resolution when frames run slow.
- **Triangle count estimated from source, not counted in a renderer.** The scene has 64
  detailed rooftops with props, an instanced skyline, traffic, lamps and 2.5k–9k rain streaks, so
  it is well over several thousand triangles.
- **No human play test.** "Play it start to finish on each input" was done by script: each input
  starts a run, moves the courier and uses an action. A full six-parcel run was not completed in
  the browser at under one frame a second. The stage 2 logic simulation covers full runs.
- **No controller test.** Controller input is kit-owned. The game only reads `InputState`, the same
  path that keyboard and touch use.
- Audio was checked by source review only. Every sound goes to `kit.audio.out`. No audio output
  could be heard on this machine.

### Better Interface review (pinned guide, six domains)

Scope: the game's own surfaces in `src/game`. That is the HUD canvas overlay, the text it hands the
kit, the title, tagline, briefing, option labels, theme colours and the post-processing look, plus
the export's `index.html` head. The kit's screens, buttons and CSS (`src/platform/**`) are
platform-owned and read-only.

| Domain | Coverage | Findings and result |
| --- | --- | --- |
| Accessibility | Source, plus screenshots at three sizes | **Fixed:** `src/game/index.ts:94` (was a fixed `motion` factor) set shake to 25% under reduced motion, but the setting asks for none. It is now 0, read live, so a mid-run change applies. The grade's grain and hurt fringe also respect it (`src/game/grade.ts:67`). Hunted and flow states still use a notice, a sound and a HUD change as well as colour |
| Layout | Rendered at 1280×720, 390×844, 844×390 | No overflow, and no overlap with kit pieces (measured rectangles above). At 844×390 the compass sits in the top-row gap between the objective (ends x=365) and the counters (start x=566). Not rendered at 320 or 1440 |
| Writing | Checked | Title "Rooftop" and tagline "Six parcels. One night. No street level." are a name plus one plain line. The three-sentence briefing states the situation and the goal. Action labels are verbs. Hints name the real control for the device in use |
| Typography | Checked | No new sizes. The game's canvas text stays at 12px labels and 15px bold flow words. The kit's tracked uppercase is platform-owned (**LOW, not fixable here**) |
| Colors | Computed, not measured | The grade keeps the palette: cyan accent, amber parcel, green drop and magenta rival. The vignette darkens only the corners, away from the centre HUD. Contrast of HUD text over the moving scene was not measured |
| UI | Screenshots inspected | The first screen at 390 shows name, tagline, briefing, difficulty and Play. In play every action has a touch button. The objective, the compass and the markers lead to the next step |

### Completion

Stage 3 is implemented and builds. Typecheck, build, rules scan and the browser play test at three
sizes passed. The design probe did not finish on this machine's software renderer. The frame rate
on real hardware and a full human playthrough are not measured.

## Rules for building on this template

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md). In short: change only `src/game/**`, generate every
asset in code, use the kit for input, rendering, audio and storage, and leave `items.json` as an
empty list until an items job.
