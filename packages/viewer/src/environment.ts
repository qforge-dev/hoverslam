// The world around a mission: sky and sun, cloud field, fog, the sea, rain, wind streaks and lightning.
// Simulator objects live under `root`, rotated so the simulator's z-up frame maps to three's y-up.

import * as THREE from "three";
import { Sky } from "three/addons/objects/Sky.js";
import { Ocean, type WaveTrainSpec } from "./ocean";

/** How a scenario looks, worked out by the mission from its parameters. */
export interface WorldLook {
  /** 0..1: how stormy the sky, sea and sound look, from the weather (stormLook). */
  storm: number;
  /** 0..1 */
  rain: number;
  /** Mean wind speed, m/s, for choppier water. */
  wind: number;
  /** Significant wave height, m (sounds and spray). */
  waveHeight: number;
  /** Whether the site has water at all (default true): false for a site on land only, whose sea is neither seen nor heard. */
  sea?: boolean;
  /** A dusty orange world without water. */
  mars: boolean;
  /** 0..1 across the day; 0.5 is noon. */
  timeOfDay: number;
  waves: { trains: readonly WaveTrainSpec[]; direction: number; crest: number };
}

/** How stormy a world looks, 0..1, from its real weather: a fresh breeze starts to darken it, a gale, 9 m/s
 * gusts or 5 m seas make it a full storm. Storm is a look and a preset, not a parameter of the physics. */
export function stormLook(wind: number, gusts: number, waveHeight: number): number {
  return Math.min(Math.max((wind - 10) / 8, (gusts - 3) / 6, (waveHeight - 2) / 3, 0), 1);
}

const CALM: WorldLook = { storm: 0, rain: 0, wind: 0, waveHeight: 0, mars: false, timeOfDay: 0.38, waves: { trains: [], direction: 0, crest: 0 } };

function cloudTexture(seed: number): THREE.CanvasTexture {
  // A soft cumulus puff: overlapping radial blobs, with a flatter, darker base.
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  if (!g) throw new Error("No 2D canvas");
  let r = seed * 9301 + 49297;
  const rand = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) {
    const x = 128 + (rand() - 0.5) * 150;
    const y = 120 + (rand() - 0.6) * 90;
    const radius = 25 + rand() * 55;
    const shade = 255 - Math.max(0, y - 120) * 0.9;
    const grad = g.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, `rgba(${shade},${shade},${shade + 4},0.22)`);
    grad.addColorStop(1, `rgba(${shade},${shade},${shade + 4},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface CloudSprite extends THREE.Sprite {
  userData: { offset: THREE.Vector3; rank: number };
  material: THREE.SpriteMaterial;
}

export class Environment {
  /** The simulator frame: z up, metres. */
  readonly root = new THREE.Group();
  readonly ocean: Ocean;
  readonly sun = new THREE.Vector3();
  /** Called with the distance of each lightning strike (for thunder). */
  onLightning: ((distance: number) => void) | null = null;
  look: WorldLook = CALM;

  private readonly sky = new Sky();
  private readonly envScene = new THREE.Scene();
  private readonly envSky = new Sky();
  private readonly pmrem: THREE.PMREMGenerator;
  private envMap: THREE.Texture | null = null;
  private readonly sunLight = new THREE.DirectionalLight(0xffffff, 3.0);
  private readonly hemi = new THREE.HemisphereLight(0xbfd8ff, 0x1a2a3a, 0.9);
  private hemiBase = 0.9;
  private readonly clouds = new THREE.Group();
  private readonly rain: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private readonly drops: THREE.Vector3[];
  private readonly streaks: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private readonly streakItems: THREE.Vector3[];
  private readonly bolt: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private flashLevel = 0;
  private restrike: number | null = null;
  private lightningTimer = 3;

  constructor(
    renderer: THREE.WebGLRenderer,
    private readonly scene: THREE.Scene,
  ) {
    this.root.rotation.x = -Math.PI / 2; // simulator z-up -> three y-up
    scene.add(this.root);

    this.sky.scale.setScalar(45000);
    scene.add(this.sky);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    const sc = this.sunLight.shadow.camera;
    sc.left = sc.bottom = -90;
    sc.right = sc.top = 90;
    sc.near = 10;
    sc.far = 1200;
    this.sunLight.shadow.bias = -0.0005;
    scene.add(this.sunLight, this.sunLight.target);
    scene.add(this.hemi);
    // Lightning: a soft brightening of sky and sea, and a jagged bolt far away (bright enough to bloom).
    this.bolt = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: new THREE.Color(7, 7.5, 9), transparent: true, opacity: 0, depthWrite: false, fog: false }),
    );
    this.bolt.frustumCulled = false;
    this.bolt.visible = false;
    scene.add(this.bolt);

    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envSky.scale.setScalar(1000);
    this.envScene.add(this.envSky);

    this.ocean = new Ocean(scene);
    this.buildClouds();
    scene.add(this.clouds);
    [this.rain, this.drops] = this.buildRain();
    scene.add(this.rain);
    [this.streaks, this.streakItems] = this.buildStreaks();
    scene.add(this.streaks);
  }

  private buildClouds(): void {
    const textures = [1, 2, 3, 4].map(cloudTexture);
    let r = 7;
    const rand = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 70; k++) {
      // Clusters scattered around the target, some right on the booster's path.
      const a = rand() * Math.PI * 2;
      const d = k < 6 ? rand() * 900 : 600 + rand() * 14000;
      const cx = Math.cos(a) * d;
      const cz = Math.sin(a) * d;
      const puffs = 5 + Math.floor(rand() * 7);
      for (let i = 0; i < puffs; i++) {
        const mat = new THREE.SpriteMaterial({ map: textures[Math.floor(rand() * 4)] ?? null, transparent: true, depthWrite: false, opacity: 0.9, fog: true });
        mat.rotation = (rand() - 0.5) * 0.3;
        const sprite = new THREE.Sprite(mat) as CloudSprite;
        const size = 260 + rand() * 520;
        sprite.scale.set(size * 1.6, size, 1);
        sprite.userData = {
          offset: new THREE.Vector3(cx + (rand() - 0.5) * 700, (rand() - 0.3) * 160, cz + (rand() - 0.5) * 700),
          rank: rand(),
        };
        this.clouds.add(sprite);
      }
    }
  }

  private buildRain(): [THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>, THREE.Vector3[]] {
    const n = 9000;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 6), 3));
    const rain = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xaab8c8, transparent: true, opacity: 0.35, depthWrite: false }));
    rain.frustumCulled = false;
    const drops = Array.from({ length: n }, () => new THREE.Vector3((Math.random() - 0.5) * 240, Math.random() * 160, (Math.random() - 0.5) * 240));
    return [rain, drops];
  }

  private buildStreaks(): [THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>, THREE.Vector3[]] {
    const n = 500;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 6), 3));
    const streaks = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, depthWrite: false }));
    streaks.frustumCulled = false;
    const items = Array.from({ length: n }, () => new THREE.Vector3((Math.random() - 0.5) * 600, Math.random() * 400, (Math.random() - 0.5) * 600));
    return [streaks, items];
  }

  /** Set the look of the world for a scenario. */
  configure(look: WorldLook): void {
    this.look = look;
    const { storm, rain, mars } = look;

    // Low, warm sun behind the tracking camera, lighting the booster from the side.
    const elevation = 6 + 40 * Math.sin(Math.PI * look.timeOfDay);
    const azimuth = 285;
    this.sun.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(azimuth));
    for (const sky of [this.sky, this.envSky]) {
      const u = sky.material.uniforms as Record<string, THREE.IUniform>;
      (u.sunPosition?.value as THREE.Vector3).copy(this.sun);
      if (u.turbidity) u.turbidity.value = mars ? 12 : 2 + 14 * storm;
      if (u.rayleigh) u.rayleigh.value = mars ? 0.6 : 1.2 + storm * 1.5;
      if (u.mieCoefficient) u.mieCoefficient.value = 0.005 + 0.03 * storm;
      if (u.mieDirectionalG) u.mieDirectionalG.value = 0.85;
    }
    this.envMap?.dispose();
    this.envMap = this.pmrem.fromScene(this.envScene).texture;
    this.scene.environment = this.envMap;

    const dim = 1 - 0.75 * storm;
    this.sunLight.intensity = 3.2 * dim;
    this.sunLight.color.set(mars ? 0xffd2a8 : 0xfff2e0);
    this.hemi.intensity = 0.5 + 0.6 * dim;
    this.hemiBase = this.hemi.intensity;
    this.hemi.color.set(mars ? 0xe8b48c : 0xbfd8ff);
    this.sunLight.position.copy(this.sun).multiplyScalar(600);

    const fog = mars ? new THREE.Color(0.78, 0.55, 0.38) : new THREE.Color(0.68, 0.76, 0.84).lerp(new THREE.Color(0.28, 0.31, 0.35), storm);
    this.scene.fog = new THREE.FogExp2(fog, 0.00006 + 0.0006 * storm + 0.0002 * rain);
    // Rougher, choppier small-scale water in wind and storms; whitecaps from about 6 m/s.
    const wind = look.wind;
    this.ocean.look({
      sun: this.sun,
      sunColor: mars ? 0xffd2a8 : 0xfff0d8,
      sunDim: dim,
      waterColor: new THREE.Color(mars ? 0x5a3420 : 0x0e3b4d).lerp(new THREE.Color(0x1c2a2e), storm * 0.7),
      haze: fog,
      distortion: mars ? 0.5 : 2.5 + 0.35 * wind,
      rippleSize: mars ? 0.5 : 1.2 + 0.08 * wind,
      foam: mars ? 0 : Math.min(Math.max(wind - 6, 0) * 0.05 + 0.6 * storm, 1),
    });
    this.ocean.setWaves(look.waves.trains, look.waves.direction, look.waves.crest);

    // Clouds: scattered fair-weather cumulus, a low grey overcast in a storm, a thin dusty haze on Mars.
    const coverage = mars ? 0.12 : 0.35 + 0.65 * storm;
    const base = mars ? 3200 : 1500 - 900 * storm;
    const tint = mars ? new THREE.Color(0xe0b090) : new THREE.Color(0xffffff).lerp(new THREE.Color(0x60656c), storm);
    for (const child of this.clouds.children) {
      const sprite = child as CloudSprite;
      sprite.visible = sprite.userData.rank < coverage;
      sprite.position.copy(sprite.userData.offset).setY(base + sprite.userData.offset.y * (1 + storm));
      sprite.material.color.copy(tint).multiplyScalar(mars ? 1.6 : 2.6 - 1.6 * storm); // unlit sprites need HDR white
      sprite.material.opacity = mars ? 0.35 : 0.85;
    }

    this.rain.visible = rain > 0.05 && !mars;
    this.rain.material.opacity = 0.15 + 0.35 * rain;
  }

  /** Height of the drawn sea at simulator (x, y). */
  waterLevel(x: number, y: number): number {
    return this.ocean.level(x, y);
  }

  /**
   * time: real seconds; seaTime: the simulator's clock; wind in three's frame; focus: where shadows are
   * sharpest (the landing site).
   */
  update(dt: number, time: number, seaTime: number, cameraPos: THREE.Vector3, wind: THREE.Vector3, focus: THREE.Vector3): void {
    this.ocean.update(time, seaTime);
    this.sunLight.target.position.copy(focus);
    this.sunLight.position.copy(focus).addScaledVector(this.sun, 600);

    if (this.rain.visible) {
      const pos = this.rain.geometry.attributes.position as THREE.BufferAttribute;
      const fall = new THREE.Vector3(wind.x, -28, wind.z);
      const streak = fall.clone().multiplyScalar(0.035);
      this.drops.forEach((d, i) => {
        d.addScaledVector(fall, dt);
        if (d.y < -2) {
          d.y += 160;
          d.x = (Math.random() - 0.5) * 240;
          d.z = (Math.random() - 0.5) * 240;
        }
        const x = d.x + cameraPos.x;
        const y = d.y + cameraPos.y - 60;
        const z = d.z + cameraPos.z;
        (pos.array as Float32Array).set([x, y, z, x - streak.x, y - streak.y, z - streak.z], i * 6);
      });
      pos.needsUpdate = true;
    }
    {
      const pos = this.streaks.geometry.attributes.position as THREE.BufferAttribute;
      this.streaks.material.opacity = Math.min(0.02 + wind.length() * 0.006, 0.18) * (this.look.mars ? 2 : 1);
      const step = wind.clone().multiplyScalar(dt);
      const tail = wind.clone().multiplyScalar(0.25);
      this.streakItems.forEach((p, i) => {
        p.add(step);
        if (Math.abs(p.x) > 300 || Math.abs(p.z) > 300) p.set((Math.random() - 0.5) * 600, Math.random() * 400, (Math.random() - 0.5) * 600);
        const x = p.x + cameraPos.x;
        const y = p.y + cameraPos.y - 200;
        const z = p.z + cameraPos.z;
        (pos.array as Float32Array).set([x, y, z, x - tail.x, y - tail.y, z - tail.z], i * 6);
      });
      pos.needsUpdate = true;
    }
    // Lightning in storms: a stroke and a quick re-strike, each a short pulse of light.
    this.flashLevel *= Math.exp(-dt * 9);
    if (this.restrike !== null) {
      this.restrike -= dt;
      if (this.restrike <= 0) {
        this.flashLevel = Math.max(this.flashLevel, 0.7);
        this.restrike = null;
      }
    }
    this.hemi.intensity = this.hemiBase + 1.6 * this.flashLevel;
    this.bolt.material.opacity = this.flashLevel;
    this.bolt.visible = this.flashLevel > 0.03;
    if (this.look.storm > 0.5) {
      this.lightningTimer -= dt;
      if (this.lightningTimer < 0) {
        this.lightningTimer = 3 + (Math.random() * 8) / this.look.storm;
        const angle = Math.random() * Math.PI * 2;
        const distance = 2500 + Math.random() * 4000;
        this.strike(new THREE.Vector3(cameraPos.x + Math.cos(angle) * distance, 0, cameraPos.z + Math.sin(angle) * distance));
        this.onLightning?.(distance);
      }
    }
  }

  /** A jagged bolt from the cloud base to the ground at `ground`, with a few short branches. */
  private strike(ground: THREE.Vector3): void {
    const top = 900 + Math.random() * 500;
    const pts: number[] = [];
    let p = new THREE.Vector3(ground.x + (Math.random() - 0.5) * 300, top, ground.z + (Math.random() - 0.5) * 300);
    const steps = 26;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const next = new THREE.Vector3(
        THREE.MathUtils.lerp(p.x, ground.x, 1 / (steps - i + 1)) + (Math.random() - 0.5) * 90,
        top * (1 - t),
        THREE.MathUtils.lerp(p.z, ground.z, 1 / (steps - i + 1)) + (Math.random() - 0.5) * 90,
      );
      pts.push(p.x, p.y, p.z, next.x, next.y, next.z);
      if (Math.random() < 0.18 && i < steps - 4) {
        // A branch: a few short segments heading off sideways.
        let b = next.clone();
        const dir = new THREE.Vector3(Math.random() - 0.5, -0.8, Math.random() - 0.5).normalize();
        for (let k = 0; k < 4; k++) {
          const nb = b.clone().addScaledVector(dir, 40 + Math.random() * 40).add(new THREE.Vector3((Math.random() - 0.5) * 30, 0, (Math.random() - 0.5) * 30));
          pts.push(b.x, b.y, b.z, nb.x, nb.y, nb.z);
          b = nb;
        }
      }
      p = next;
    }
    this.bolt.geometry.dispose();
    this.bolt.geometry = new THREE.BufferGeometry();
    this.bolt.geometry.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    this.flashLevel = 1;
    this.restrike = 0.08 + Math.random() * 0.12;
  }
}
