// Rooftop: a courier crossing a rain-soaked city at night.
//
// Run, vault and zip-line between rooftops to deliver six parcels before the
// curfew siren. Patrol drones sweep searchlights across the roofs, wet glass
// skylights give way underfoot, and a rival courier races you to every pickup.
// Each delivery tightens the patrols.
//
// This file is the rules of the run and the courier's movement. The city is in
// world.ts, the drones in drones.ts, the rival in rival.ts, the courier's body
// in courier.ts, the parcel and drop markers in marks.ts, sound in audio.ts.
// The game has no items: items.json is an empty list and nothing asks kit.owns.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { buildCourier } from './courier';
import { Drones, type DroneEvents, type Patrol } from './drones';
import { buildBeacon, buildParcel } from './marks';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { Rival } from './rival';
import { buildCity, shatter, type Glass, type Roof, type Zip } from './world';

const PARCELS = 6;
const RADIUS = 0.35;
const HEIGHT = 1.75;
const RUN = 6.6;
const SPRINT = 9.6;
const GRAVITY = 24;
const JUMP_V = 8.4;
const STEP = 0.45;
const MANTLE = 2.75;
const ZIP_MAX = 17;
const SHOVE_COOLDOWN = 3.5;

type Mode = 'run' | 'vault' | 'zip';
type Phase = 'pickup' | 'carry';

interface Tuning { curfew: number; perDelivery: number; zap: number; fall: number; rival: number; rivalStep: number; drones: number; mult: number }
const TUNING: Record<'standard' | 'hard', Tuning> = {
  standard: { curfew: 110, perDelivery: 42, zap: 0.2, fall: 0.25, rival: 5.0, rivalStep: 0.3, drones: 3, mult: 1 },
  hard: { curfew: 95, perDelivery: 36, zap: 0.26, fall: 0.34, rival: 5.6, rivalStep: 0.36, drones: 4, mult: 1.4 },
};

const clock = (seconds: number): string => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 600);
  kit.renderer.toneMappingExposure = 1.1;
  kit.renderer.shadowMap.enabled = true;
  kit.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const city = buildCity(kit, scene);
  const quality = kit.quality === 'low' ? 0.5 : 1;
  const motion = kit.reducedMotion ? 0.25 : 1;
  const particles = new Particles(kit.quality === 'low' ? 700 : 1600);
  scene.add(particles.points);
  const drones = new Drones(kit, scene, city);
  const rival = new Rival(scene, city);
  const sound = createSound(kit);
  const courier = buildCourier(0x1f3b5c, 0x46e0ff, 0x46e0ff);
  scene.add(courier.group);
  const parcel = buildParcel();
  scene.add(parcel.group);
  const beacon = buildBeacon();
  scene.add(beacon.group);

  // ---- run state ------------------------------------------------------------------
  const pos = new THREE.Vector3();
  const vel = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const camTarget = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const vaultFrom = new THREE.Vector3();
  const vaultTo = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  let tune = TUNING.standard;
  let mode: Mode = 'run';
  let grounded = true;
  let coyote = 0;
  let jumpBuffer = 0;
  let airTime = 0;
  let lastGroundY = 0;
  let lastRoof = 0;
  let vaultT = 0;
  let zip: Zip | null = null;
  let zipS = 0;
  let zipV = 0;
  let facing = 0;
  let yaw = 0;
  let pitch = 0.32;
  let fov = 64;
  let stamina = 1;
  let sprinting = false;
  let health = 1;
  let invulnerable = 0;
  let hurt = 0;
  let blackout = 0;
  let shake = 0;
  let curfew = 110;
  let time = 0;
  let worldTime = 0;
  let score = 0;
  let progress = 0;
  let delivered = 0;
  let stolen = 0;
  let shoves = 0;
  let zaps = 0;
  let falls = 0;
  let shoveCool = 0;
  let stepTimer = 0;
  let phase: Phase = 'pickup';
  let pickRoof: Roof = city.roofs[0];
  let dropRoof: Roof = city.roofs[0];
  let rivalDrop: Roof | null = null;
  let over = false;
  let started = false;
  let sirenWarned = false;
  let lastTick = 0;
  let zipHint = -1;
  let glassUnder: Glass | null = null;
  let crackStage = 0;
  let level = 0;
  const patrol: Patrol = { count: 3, speed: 4, radius: 3, detect: 0.9, chase: 6, aim: 1.1 };

  const setPatrol = () => {
    patrol.count = tune.drones + level;
    patrol.speed = 4 + level * 0.55;
    patrol.radius = 3 + level * 0.28;
    patrol.detect = Math.max(0.45, 0.95 - level * 0.08);
    patrol.chase = 6 + level * 0.35;
    patrol.aim = Math.max(0.7, 1.15 - level * 0.07);
    rival.speed = tune.rival + level * tune.rivalStep;
  };

  const roofDistance = (a: Roof, x: number, z: number) => Math.hypot(a.x - x, a.z - z);
  const pickRoofFar = (fromX: number, fromZ: number, min: number, max: number, avoid: Roof | null): Roof => {
    const roofs = city.roofs;
    for (let tries = 0; tries < 60; tries += 1) {
      const r = roofs[Math.floor(Math.random() * roofs.length)];
      const d = roofDistance(r, fromX, fromZ);
      if (r === avoid || d < min || d > max) continue;
      return r;
    }
    return roofs[Math.floor(Math.random() * roofs.length)];
  };

  const postJob = () => {
    phase = 'pickup';
    pickRoof = pickRoofFar(pos.x, pos.z, 26, 64, null);
    dropRoof = pickRoofFar(pickRoof.x, pickRoof.z, 34, 90, pickRoof);
    parcel.group.visible = true;
    parcel.place(pickRoof.siteX, pickRoof.top, pickRoof.siteZ);
    beacon.group.visible = false;
  };

  const placeCamera = (dt: number, snap: boolean) => {
    camTarget.set(pos.x, pos.y + 1.5, pos.z);
    if (snap) focus.copy(camTarget);
    else {
      focus.x += (camTarget.x - focus.x) * Math.min(1, dt * 14);
      focus.z += (camTarget.z - focus.z) * Math.min(1, dt * 14);
      focus.y += (camTarget.y - focus.y) * Math.min(1, dt * 8);
    }
    const distance = mode === 'zip' ? 6.6 : 5.2;
    const flat = Math.cos(pitch) * distance;
    scratch.set(focus.x + Math.sin(yaw) * flat, focus.y + Math.sin(pitch) * distance, focus.z + Math.cos(yaw) * flat);
    const hit = city.ray(focus, scratch);
    if (hit < 1) scratch.sub(focus).multiplyScalar(Math.max(0.12, hit - 0.06)).add(focus);
    camera.position.copy(scratch);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake * motion;
      camera.position.y += (Math.random() - 0.5) * shake * motion;
      shake *= Math.max(0, 1 - dt * 8);
    }
    camera.lookAt(focus.x, focus.y + 0.35, focus.z);
    const wantFov = 64 + (sprinting ? 8 : 0) * motion + (mode === 'zip' ? 10 * motion : 0);
    fov += (wantFov - fov) * Math.min(1, dt * 5);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  };

  const respawn = () => {
    const r = city.roofs[lastRoof];
    pos.set(r.siteX + 1.2, r.top + 0.05, r.siteZ + 1.2);
    // A skylight roof's site is on the ring; never put the courier back on glass.
    if (r.skylight) pos.set(r.siteX, r.top + 0.05, r.siteZ);
    vel.set(0, 0, 0);
    mode = 'run';
    zip = null;
    grounded = true;
    lastGroundY = r.top;
    placeCamera(0, true);
  };

  const hit = (amount: number) => {
    health = Math.max(0, health - amount);
    hurt = 1;
    invulnerable = 1.1;
    shake = Math.max(shake, 0.4);
  };

  const droneEvents: DroneEvents = {
    spotted() { sound.play('spotted'); kit.hud.say('Spotted. Break the beam: sprint out or drop off the edge.', 2.5); },
    lost() { sound.play('lost'); },
    zap(fx, _fy, fz) {
      if (invulnerable > 0 || over) return;
      zaps += 1;
      hit(tune.zap);
      stamina = Math.max(0, stamina - 0.35);
      const d = Math.hypot(pos.x - fx, pos.z - fz) || 1;
      vel.x += ((pos.x - fx) / d) * 3;
      vel.z += ((pos.z - fz) / d) * 3;
      sound.play('zap');
      particles.burst(pos.x, pos.y + 1.1, pos.z, 30, 5, 0.5, 0.18, 0.6, 1.6, 2.4);
    },
  };

  const steal = (fromPlayer: boolean) => {
    stolen += 1;
    rival.carrying = true;
    rival.stagger = 0.4;
    rivalDrop = pickRoofFar(rival.pos.x, rival.pos.z, 30, 80, null);
    sound.play('steal');
    particles.burst(rival.pos.x, rival.pos.y + 1, rival.pos.z, 30, 4, 0.7, 0.2, 2.4, 0.4, 1.4);
    kit.hud.say(fromPlayer ? 'She snatched your parcel. A new job is posted.' : 'The rival got there first. A new job is posted.', 4);
    postJob();
  };

  const deliver = () => {
    delivered += 1;
    const bonus = Math.round((500 + Math.min(60, curfew) * 5 + health * 150) * tune.mult);
    score += bonus;
    curfew += tune.perDelivery;
    health = Math.min(1, health + 0.2);
    sound.play('deliver');
    particles.burst(dropRoof.siteX, dropRoof.top + 1.5, dropRoof.siteZ, 80, 7, 1.4, 0.2, 0.6, 2.4, 1.0, 1.2);
    if (delivered >= PARCELS) {
      progress = 1;
      over = true;
      sound.play('win');
      kit.store.set('best', Math.max(score, Number(kit.store.get('best')) || 0));
      kit.end({
        won: true,
        title: 'All six delivered',
        reason: `Every parcel reached its door with ${clock(curfew)} of curfew to spare.`,
        results: [
          { label: 'Time', value: clock(time) },
          { label: 'Parcels delivered', value: `${delivered} of ${PARCELS}` },
          { label: 'Lost to the rival', value: String(stolen) },
          { label: 'Drone stuns taken', value: String(zaps) },
          { label: 'Falls', value: String(falls) },
        ],
      });
      return;
    }
    level += 1;
    setPatrol();
    drones.ensure(patrol.count, pos.x, pos.z);
    kit.hud.say(`Delivered. ${PARCELS - delivered} to go, curfew pushed back. The patrols are tightening.`, 4);
    postJob();
  };

  const lose = (title: string, reason: string) => {
    over = true;
    sound.play('lose');
    kit.store.set('best', Math.max(score, Number(kit.store.get('best')) || 0));
    kit.end({
      won: false,
      title,
      reason,
      results: [
        { label: 'Time', value: clock(time) },
        { label: 'Parcels delivered', value: `${delivered} of ${PARCELS}` },
        { label: 'Lost to the rival', value: String(stolen) },
        { label: 'Drone stuns taken', value: String(zaps) },
        { label: 'Falls', value: String(falls) },
      ],
    });
  };

  // ---- glow ------------------------------------------------------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.65, 0.6, 0.82));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  /** What moves whether or not a run is on. */
  const animate = (dt: number) => {
    worldTime += dt;
    city.update(dt, worldTime, focus, quality * motion);
    if (city.struck) sound.play('thunder');
    parcel.update(worldTime);
    beacon.update(worldTime);
    // Rain splashes around the courier.
    const splashes = kit.quality === 'low' ? 10 : 26;
    for (let i = 0; i < splashes * dt * 10; i += 1) {
      const x = pos.x + (Math.random() - 0.5) * 18;
      const z = pos.z + (Math.random() - 0.5) * 18;
      const y = city.ground(x, z, 0.05, 999, 0);
      if (y < 2) continue;
      particles.emit({ x, y: y + 0.05, z, vx: (Math.random() - 0.5) * 0.8, vy: 1 + Math.random(), vz: (Math.random() - 0.5) * 0.8, life: 0.25, size: 0.05, r: 0.5, g: 0.6, b: 0.75, lift: -9 });
    }
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  const useWord = (input: InputState) => (input.device === 'touch' ? 'Tap Zip' : input.device === 'gamepad' ? 'Press X' : 'Press E');

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      tune = options.difficulty === 'hard' ? TUNING.hard : TUNING.standard;
      level = 0;
      setPatrol();
      city.reset();
      const start = city.roofs[city.startRoof];
      lastRoof = city.startRoof;
      pos.set(start.x, start.top, start.z + 2);
      vel.set(0, 0, 0);
      mode = 'run'; zip = null; grounded = true; coyote = 0; jumpBuffer = 0; airTime = 0; lastGroundY = start.top;
      yaw = 0; pitch = 0.32; facing = Math.PI;
      stamina = 1; sprinting = false; health = 1; invulnerable = 0; hurt = 0; blackout = 0; shake = 0;
      curfew = tune.curfew; time = 0; score = 0; progress = 0; delivered = 0; stolen = 0; shoves = 0; zaps = 0; falls = 0;
      shoveCool = 0; over = false; started = true; sirenWarned = false; lastTick = 0; zipHint = -1; glassUnder = null; crackStage = 0;
      rivalDrop = null;
      drones.clear();
      drones.ensure(patrol.count, pos.x, pos.z);
      particles.clear();
      postJob();
      // The rival starts about as far from the first parcel as you are.
      const rStart = pickRoofFar(pickRoof.x, pickRoof.z, 30, 60, start);
      rival.place(rStart.siteX, rStart.siteZ);
      rival.stagger = 3;
      placeCamera(0, true);
      const best = Number(kit.store.get('best')) || 0;
      kit.hud.say(`Six parcels before the curfew siren. Follow the amber light to the first pickup.${best > 0 ? ` Best: ${best}.` : ''}`, 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      curfew -= dt;
      invulnerable = Math.max(0, invulnerable - dt);
      hurt = Math.max(0, hurt - dt * 2);
      blackout = Math.max(0, blackout - dt * 1.6);
      shoveCool = Math.max(0, shoveCool - dt);

      // ---- look and intent ----
      yaw -= input.look.x;
      pitch = Math.max(-0.25, Math.min(1.2, pitch - input.look.y));
      let wantX = -Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x;
      let wantZ = -Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x;
      const want = Math.min(1, Math.hypot(wantX, wantZ));
      if (want > 0.001) { const l = Math.hypot(wantX, wantZ); wantX /= l; wantZ /= l; }
      if (input.pressed('jump')) jumpBuffer = 0.14;
      jumpBuffer = Math.max(0, jumpBuffer - dt);

      const wasSprinting = sprinting;
      sprinting = mode === 'run' && input.held('dash') && want > 0.3 && stamina > 0.02;
      if (sprinting) stamina = Math.max(0, stamina - dt * 0.24);
      else stamina = Math.min(1, stamina + dt * (grounded ? 0.2 : 0.08));
      if (sprinting && !wasSprinting && grounded) sound.play('sprint');

      // ---- the zip-lines ----
      let nearZip = -1;
      if (mode === 'run') {
        for (let i = 0; i < city.zips.length; i += 1) {
          const z = city.zips[i];
          if (Math.hypot(z.a.x - pos.x, z.a.z - pos.z) < 2.1 && pos.y > z.base - 1 && pos.y < z.a.y) { nearZip = i; break; }
        }
        if (nearZip >= 0 && nearZip !== zipHint) kit.hud.say(`${useWord(input)} to ride the zip-line`, 2.5);
        zipHint = nearZip;
        if (nearZip >= 0 && input.pressed('use')) {
          zip = city.zips[nearZip];
          mode = 'zip';
          zipS = 0.4;
          zipV = Math.max(5, Math.hypot(vel.x, vel.z));
          sound.play('zip');
          glassUnder = null;
        }
      }

      if (mode === 'zip' && zip) {
        zipV = Math.min(ZIP_MAX, zipV + dt * 11);
        zipS += zipV * dt;
        const t = zipS / zip.length;
        pos.copy(zip.a).addScaledVector(zip.dir, zipS);
        pos.y -= 1.95 + Math.sin(Math.min(1, t) * Math.PI) * zip.length * 0.015;
        facing = Math.atan2(zip.dir.x, zip.dir.z);
        if (Math.random() < dt * 40) particles.emit({ x: pos.x, y: pos.y + 1.95, z: pos.z, vx: (Math.random() - 0.5) * 2, vy: Math.random(), vz: (Math.random() - 0.5) * 2, life: 0.3, size: 0.07, r: 2.5, g: 2, b: 1.2, lift: -6 });
        if (zipS >= zip.length - 0.4 || jumpBuffer > 0) {
          vel.set(zip.dir.x * zipV * 0.75, jumpBuffer > 0 ? 5 : 1, zip.dir.z * zipV * 0.75);
          jumpBuffer = 0;
          mode = 'run';
          zip = null;
          grounded = false;
          lastGroundY = Math.max(lastGroundY, pos.y);
        }
      } else if (mode === 'vault') {
        vaultT += dt / 0.28;
        const t = Math.min(1, vaultT);
        const e = 1 - Math.pow(1 - t, 2);
        pos.lerpVectors(vaultFrom, vaultTo, e);
        pos.y = vaultFrom.y + (vaultTo.y - vaultFrom.y) * Math.min(1, e * 1.4);
        if (t >= 1) {
          mode = 'run';
          grounded = true;
          vel.y = 0;
          lastGroundY = pos.y;
        }
      } else {
        // ---- running, jumping, falling ----
        const top = sprinting ? SPRINT : RUN;
        const control = grounded ? 12 : 3.2;
        const k = Math.min(1, dt * control);
        vel.x += (wantX * want * top - vel.x) * k;
        vel.z += (wantZ * want * top - vel.z) * k;
        if (grounded) coyote = 0.12; else coyote = Math.max(0, coyote - dt);
        if (jumpBuffer > 0 && coyote > 0) {
          vel.y = JUMP_V;
          grounded = false;
          coyote = 0;
          jumpBuffer = 0;
          sound.play('jump');
          glassUnder = null;
        }
        vel.y -= GRAVITY * dt;
        if (vel.y < -30) vel.y = -30;
        pos.x += vel.x * dt;
        pos.z += vel.z * dt;
        pos.y += vel.y * dt;
        const ledge = city.push(pos, RADIUS, HEIGHT, STEP);
        // Vault: low things are vaulted on the run, higher ledges are caught from a jump.
        if (ledge && ledge.glass < 0 && want > 0.3) {
          const rise = ledge.top - pos.y;
          const into = (ledge.minX - RADIUS - 0.05 <= pos.x && pos.x <= ledge.maxX + RADIUS + 0.05) && (ledge.minZ - RADIUS - 0.05 <= pos.z && pos.z <= ledge.maxZ + RADIUS + 0.05);
          if (into && rise > 0 && rise <= MANTLE && (rise <= 1.4 || !grounded)) {
            mode = 'vault';
            vaultT = 0;
            vaultFrom.copy(pos);
            vaultTo.set(pos.x + wantX * 0.75, ledge.top + 0.02, pos.z + wantZ * 0.75);
            vaultTo.x = Math.max(ledge.minX + 0.1, Math.min(ledge.maxX - 0.1, vaultTo.x));
            vaultTo.z = Math.max(ledge.minZ + 0.1, Math.min(ledge.maxZ - 0.1, vaultTo.z));
            vel.y = 0;
            sound.play('vault');
            score += 5;
          }
        }
        if (mode === 'run') {
          const g = city.ground(pos.x, pos.z, RADIUS, pos.y, grounded ? STEP : 0.05);
          const support = city.support;
          if (pos.y <= g + 0.001 && vel.y <= 0) {
            if (!grounded && airTime > 0.25) {
              sound.play('land');
              if (airTime > 0.7) shake = Math.max(shake, 0.12);
              particles.burst(pos.x, g + 0.1, pos.z, 10, 2.5, 0.35, 0.08, 0.5, 0.6, 0.8);
            }
            pos.y = g;
            vel.y = 0;
            grounded = true;
          } else if (grounded && vel.y <= 0 && pos.y - g < 0.4) {
            pos.y = g;
            vel.y = 0;
          } else {
            grounded = false;
          }
          if (grounded) {
            airTime = 0;
            lastGroundY = pos.y;
            if (support && support.roof >= 0 && support.glass < 0) lastRoof = support.roof;
            glassUnder = support && support.glass >= 0 ? city.glass[support.glass] : null;
          } else {
            airTime += dt;
            glassUnder = null;
          }
        }
      }

      // ---- wet glass gives way ----
      if (glassUnder && glassUnder.broken === 0) {
        glassUnder.crack += dt * (sprinting ? 1.05 : 1.35);
        const stageNow = Math.floor(glassUnder.crack * 3);
        if (stageNow > crackStage) { crackStage = stageNow; sound.play('crack'); }
        if (glassUnder.crack >= 1) {
          shatter(glassUnder);
          sound.play('shatter');
          particles.burst(glassUnder.x, glassUnder.top, glassUnder.z, 70, 5, 1, 0.1, 1.2, 1.5, 1.9, -6);
          kit.hud.say('The skylight gave way!', 2);
          grounded = false;
          glassUnder = null;
        }
      } else {
        crackStage = 0;
      }

      // ---- falls ----
      if (mode === 'run' && !grounded && (pos.y < lastGroundY - 5.5 || pos.y < 2)) {
        falls += 1;
        sound.play('fall');
        hit(tune.fall);
        blackout = 1;
        kit.hud.say(phase === 'carry' ? 'A long drop. You kept the parcel, but it cost you.' : 'A long drop. Back to the last solid roof.', 3);
        respawn();
      }

      // ---- footsteps ----
      const hspeed = Math.hypot(vel.x, vel.z);
      if (grounded && mode === 'run' && hspeed > 1) {
        stepTimer -= dt * hspeed;
        if (stepTimer <= 0) { stepTimer = 2.3; sound.play('step'); }
      }
      if (mode === 'run' && hspeed > 0.3) {
        let turn = Math.atan2(vel.x, vel.z) - facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        facing += turn * Math.min(1, dt * 14);
      }

      // ---- the job ----
      if (phase === 'pickup') {
        if (Math.hypot(pos.x - pickRoof.siteX, pos.z - pickRoof.siteZ) < 1.5 && Math.abs(pos.y - pickRoof.top) < 1.6 && mode !== 'zip') {
          phase = 'carry';
          parcel.group.visible = false;
          beacon.group.visible = true;
          beacon.place(dropRoof.siteX, dropRoof.top, dropRoof.siteZ);
          score += Math.round(100 * tune.mult);
          sound.play('pickup');
          particles.burst(pos.x, pos.y + 1, pos.z, 40, 4, 0.8, 0.15, 2.4, 1.3, 0.3, 1);
          kit.hud.say('Parcel in the bag. Get it to the green beacon, and keep it from the rival.', 4);
        }
      } else if (Math.hypot(pos.x - dropRoof.siteX, pos.z - dropRoof.siteZ) < 2.4 && Math.abs(pos.y - dropRoof.top) < 2 && mode !== 'zip') {
        deliver();
        if (over) return;
      }

      // ---- the rival ----
      let rivalTx = pickRoof.siteX;
      let rivalTz = pickRoof.siteZ;
      if (rival.carrying && rivalDrop) { rivalTx = rivalDrop.siteX; rivalTz = rivalDrop.siteZ; }
      else if (phase === 'carry') { rivalTx = pos.x; rivalTz = pos.z; }
      const left = rival.update(dt, rivalTx, rivalTz, true);
      if (rival.carrying && left < 1) { rival.carrying = false; rivalDrop = null; rival.stagger = 1; }
      else if (!rival.carrying && phase === 'pickup' && left < 1 && Math.abs(rival.pos.y - pickRoof.top) < 2.5) steal(false);
      else if (!rival.carrying && phase === 'carry' && rival.stagger <= 0 && Math.hypot(rival.pos.x - pos.x, rival.pos.z - pos.z) < 1.0 && Math.abs(rival.pos.y - pos.y) < 1.5 && invulnerable <= 0 && mode !== 'zip') steal(true);
      const rivalNear = Math.hypot(rival.pos.x - pos.x, rival.pos.z - pos.z, rival.pos.y - pos.y);
      if (input.pressed('primary')) {
        if (shoveCool <= 0) {
          shoveCool = SHOVE_COOLDOWN;
          particles.burst(pos.x + Math.sin(facing) * 0.8, pos.y + 1.1, pos.z + Math.cos(facing) * 0.8, 16, 3, 0.3, 0.12, 0.5, 1.8, 2.4);
          if (rivalNear < 2.6) {
            rival.stagger = 2.8;
            shoves += 1;
            score += Math.round(60 * tune.mult);
            sound.play('vault');
            sound.play('steal');
            shake = Math.max(shake, 0.15);
            const d = rivalNear || 1;
            rival.pos.x += ((rival.pos.x - pos.x) / d) * 1.2;
            rival.pos.z += ((rival.pos.z - pos.z) / d) * 1.2;
            kit.hud.say('Shoved her off balance.', 1.5);
          } else {
            sound.play('jump');
          }
        } else {
          sound.play('tick');
        }
      }

      // ---- drones ----
      drones.update(dt, worldTime, pos, patrol, mode === 'zip', droneEvents);

      // ---- curfew ----
      if (curfew <= 20 && !sirenWarned) { sirenWarned = true; sound.play('siren'); kit.hud.say('Twenty seconds to curfew!', 3); }
      if (curfew <= 10 && Math.ceil(curfew) !== lastTick) { lastTick = Math.ceil(curfew); sound.play('tick'); }
      if (curfew <= 0) { sound.play('siren'); lose('The siren sounded', `Curfew fell with ${PARCELS - delivered} parcel${PARCELS - delivered === 1 ? '' : 's'} still out on the roofs.`); return; }
      if (health <= 0) { lose('Grounded for the night', zaps > falls ? 'The patrol drones stunned you one time too many.' : 'Too many hard falls. You limp home empty-handed.'); return; }

      // Progress never goes down: deliveries, with a little for the parcel in hand.
      progress = Math.max(progress, Math.min(0.99, (delivered + (phase === 'carry' ? 0.4 : 0)) / PARCELS));

      // ---- the courier's body and the camera ----
      courier.group.position.copy(pos);
      courier.group.rotation.y = facing;
      courier.update(dt, { time: worldTime, speed: grounded ? hspeed / RUN : 0.3, air: !grounded && mode === 'run', hang: mode === 'zip', vault: mode === 'vault' ? Math.min(1, vaultT) : 0, carrying: phase === 'carry', hurt });
      courier.group.visible = !(invulnerable > 0 && !kit.reducedMotion && Math.floor(worldTime * 16) % 2 === 0);
      placeCamera(dt, false);
      animate(dt);

      // ---- sound ----
      sound.update(dt, {
        drone: Math.max(0, 1 - drones.nearest / 22),
        threat: drones.threat,
        zip: mode === 'zip' ? zipV / ZIP_MAX : 0,
        tension: Math.min(1, level / 5 * 0.7 + (curfew < 30 ? 0.3 : 0) + drones.threat * 0.3),
        speed: Math.min(1, hspeed / SPRINT),
      });

      // ---- HUD ----
      const hud = kit.hud;
      hud.objective(phase === 'pickup' ? `Pick up parcel ${delivered + 1} of ${PARCELS}: follow the amber light` : `Deliver parcel ${delivered + 1} of ${PARCELS} to the green beacon`);
      hud.meter('health', 'Vitals', health);
      hud.meter('stamina', 'Stamina', stamina);
      hud.meter('alert', 'Detection', drones.threat > 0.02 ? drones.threat : null);
      hud.counter('curfew', 'Curfew', clock(curfew));
      hud.counter('parcels', 'Parcels', `${delivered} / ${PARCELS}`);
      hud.counter('score', 'Score', String(score));
      const markers: Marker[] = [];
      if (phase === 'pickup') markers.push({ x: pickRoof.siteX, y: pickRoof.top + 2.2, z: pickRoof.siteZ, color: 'rgba(255, 166, 64, 0.95)', urgent: true });
      else markers.push({ x: dropRoof.siteX, y: dropRoof.top + 2.8, z: dropRoof.siteZ, color: 'rgba(93, 255, 143, 0.95)', urgent: true });
      markers.push({ x: rival.pos.x, y: rival.pos.y + 2.2, z: rival.pos.z, color: 'rgba(255, 63, 164, 0.9)' });
      if (nearZip >= 0) markers.push({ x: city.zips[nearZip].a.x, y: city.zips[nearZip].a.y + 0.6, z: city.zips[nearZip].a.z, color: 'rgba(70, 224, 255, 0.95)' });
      const crackRing = glassUnder ? { x: pos.x, y: pos.y + 2.2, z: pos.z, progress: glassUnder.crack } : null;
      drawOverlay(hud.canvas, hud.layout(), { camera, markers, playerX: pos.x, playerZ: pos.z, health: Math.min(health, 1 - blackout * 0.6), hurt: Math.max(hurt, blackout), channel: crackRing, reducedMotion: kit.reducedMotion, time: worldTime });
    },
    idle(dt: number) {
      if (!over) yaw += dt * (started ? 0.1 : 0.06);
      hurt = Math.max(0, hurt - dt * 2);
      placeCamera(dt, false);
      courier.group.position.copy(pos);
      courier.update(dt, { time: worldTime, speed: 0, air: false, hang: false, vault: 0, carrying: phase === 'carry' && started && !over, hurt: 0 });
      courier.group.visible = true;
      drones.update(dt, worldTime, pos, patrol, true, null);
      rival.update(dt, rival.pos.x, rival.pos.z, false);
      animate(dt);
      sound.update(dt, { drone: Math.max(0, 1 - drones.nearest / 22), threat: 0, zip: 0, tension: 0.1, speed: 0 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          runSpeed: RUN,
          sprintSpeed: SPRINT,
          jumpHeight: Math.round((JUMP_V * JUMP_V) / (2 * GRAVITY) * 100) / 100,
          stamina: Math.round(stamina * 100) / 100,
          carrying: phase === 'carry' ? 1 : 0,
          capacity: 1,
          stunDamage: tune.zap,
          patrolDrones: patrol.count,
          patrolLevel: level,
          curfewSeconds: Math.max(0, Math.ceil(curfew)),
        },
      };
    },
  };

  // The title screen: the courier waits on the start roof while the drones patrol.
  const start = city.roofs[city.startRoof];
  pos.set(start.x, start.top, start.z + 2);
  lastGroundY = start.top;
  facing = Math.PI;
  yaw = 0.6;
  pitch = 0.3;
  setPatrol();
  drones.ensure(patrol.count, pos.x, pos.z);
  rival.place(city.roofs[city.startRoof + 1].siteX, city.roofs[city.startRoof + 1].siteZ);
  parcel.group.visible = false;
  beacon.group.visible = false;
  courier.group.rotation.y = facing;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Rooftop',
  tagline: 'Six parcels. One night. No street level.',
  briefing: 'Rain on the roofs and a curfew at the end of it. Run, vault and zip-line across the city to deliver six parcels before the siren, slip past the drone searchlights, keep off the wet glass and beat the rival courier to every pickup.',
  theme: { accent: '#46e0ff', ink: '#e8eef8', surface: '#0a0f1c' },
  actions: { jump: 'Jump', dash: 'Sprint', use: 'Zip', primary: 'Shove' },
  options: [
    { id: 'difficulty', label: 'Difficulty', choices: [{ id: 'standard', label: 'Standard' }, { id: 'hard', label: 'Hard' }] },
  ],
  setup,
};
