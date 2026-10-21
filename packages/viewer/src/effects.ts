// One-shot effects: a fireball, smoke and flying wreckage for a crash, spray for a splash-down.

import * as THREE from "three";
import { Particles } from "./particles";

/** What lies below a point (three's frame): a solid deck at height y, or the sea surface at y. */
export interface Surface {
  readonly deck: boolean;
  readonly y: number;
}

/** Answers what falling wreckage meets: provided by the landing site. */
export type SurfaceProbe = (point: THREE.Vector3) => Surface;

const flatSea: SurfaceProbe = () => ({ deck: false, y: 0 });

// Scratch for the particles a blast throws out (emit copies them).
const P = new THREE.Vector3();
const V = new THREE.Vector3();
const D = new THREE.Vector3();
const STILL = new THREE.Vector3();
/** A random direction, a little more often up than down. */
const rnd = (out: THREE.Vector3) => out.set(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize();

interface Debris {
  mesh: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>;
  v: THREE.Vector3;
  w: THREE.Vector3;
  state: "flying" | "resting" | "sinking";
  age: number;
}

export class Effects {
  readonly fire: Particles;
  readonly smoke: Particles;
  /** Camera shake, metres; decays by itself. */
  shake = 0;
  private debris: Debris[] = [];
  private readonly light = new THREE.PointLight(0xff7a30, 0, 2000, 1.5);

  constructor(
    private readonly scene: THREE.Scene,
    private surface: SurfaceProbe = flatSea,
  ) {
    this.fire = new Particles(scene, 1600, true);
    this.smoke = new Particles(scene, 6000, false);
    scene.add(this.light);
  }

  setSurface(probe: SurfaceProbe): void {
    this.surface = probe;
  }

  /**
   * scale < 1 makes a smaller blast, for the many boosters of a supercut; glow is how brightly it lights up its
   * surroundings (the sea, the deck), dimmer for those so they stay in the background.
   */
  explode(p: THREE.Vector3, v: THREE.Vector3, scale = 1, glow = scale): void {
    for (let i = 0; i < 700 * scale; i++) {
      const d = rnd(V).multiplyScalar((10 + Math.random() * 45) * Math.sqrt(scale));
      this.fire.emit(P.copy(p).addScaledVector(rnd(D), Math.random() * 6), d.addScaledVector(v, 0.2), {
        life: 0.8 + Math.random() * 1.6, size0: 6, size1: 22 + Math.random() * 18, alpha: 0.9,
        color: [1.0, 0.85, 0.5], color1: [0.9, 0.25, 0.05], drag: 2.5, buoy: 8,
      });
    }
    for (let i = 0; i < 500 * scale; i++) {
      this.smoke.emit(P.copy(p).addScaledVector(rnd(D), Math.random() * 10), rnd(V).multiplyScalar(5 + Math.random() * 20), {
        life: 6 + Math.random() * 8, size0: 8, size1: 45 + Math.random() * 40, alpha: 0.55,
        color: [0.12, 0.1, 0.09], color1: [0.32, 0.31, 0.3], drag: 0.6, buoy: 3,
      });
    }
    const mat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.8, metalness: 0.4, emissive: 0x401000 });
    for (let i = 0; i < 40 * scale; i++) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.4 + Math.random() * 2, 0.2 + Math.random(), 0.4 + Math.random() * 3), mat);
      mesh.position.copy(p);
      mesh.castShadow = true;
      this.scene.add(mesh);
      this.debris.push({ mesh, v: rnd(new THREE.Vector3()).multiplyScalar(15 + Math.random() * 40).add(new THREE.Vector3(0, 10, 0)), w: rnd(new THREE.Vector3()).multiplyScalar(6), state: "flying", age: 0 });
    }
    this.light.position.copy(p);
    this.light.intensity = Math.max(this.light.intensity, 3e6 * glow);
    this.shake = Math.max(this.shake, 1.6 * scale);
  }

  splash(p: THREE.Vector3, scale = 1): void {
    for (let i = 0; i < 900 * scale; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 5 + Math.random() * 25;
      this.smoke.emit(p, V.set(Math.cos(a) * s, 15 + Math.random() * 45, Math.sin(a) * s), {
        life: 2 + Math.random() * 3, size0: 2, size1: 14, alpha: 0.7, color: [0.92, 0.95, 0.97], drag: 0.4, buoy: -12,
      });
    }
    this.shake = Math.max(this.shake, 0.6 * scale);
  }

  /** A small splash where a piece of wreckage hits the water: a spout, then a low skirt of spray. */
  private plop(p: THREE.Vector3, size: number): void {
    for (let i = 0; i < 30 + 30 * size; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 1 + Math.random() * 3;
      this.smoke.emit(p, V.set(Math.cos(a) * s, 6 + Math.random() * 10 * (0.6 + size * 0.4), Math.sin(a) * s), {
        life: 1.1 + Math.random() * 1.0, size0: 0.6, size1: 4 + 2 * size, alpha: 0.7, color: [0.93, 0.96, 0.98], drag: 0.5, buoy: -9.8,
      });
    }
    for (let i = 0; i < 16 + 12 * size; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 4 + Math.random() * 5;
      this.smoke.emit(p, V.set(Math.cos(a) * s, 1 + Math.random() * 2, Math.sin(a) * s), {
        life: 1.2 + Math.random() * 0.8, size0: 1, size1: 5 + 2 * size, alpha: 0.45, color: [0.9, 0.94, 0.96], drag: 1.2, buoy: -3,
      });
    }
  }

  private removeDebris(d: Debris): void {
    this.scene.remove(d.mesh);
    d.mesh.geometry.dispose();
  }

  clear(): void {
    this.fire.clear();
    this.smoke.clear();
    for (const d of this.debris) this.removeDebris(d);
    this.debris = [];
    this.light.intensity = 0;
  }

  update(dt: number, wind: THREE.Vector3): void {
    this.fire.update(dt, wind);
    this.smoke.update(dt, wind);
    this.light.intensity *= Math.exp(-dt * 3);
    this.shake *= Math.exp(-dt * 2.5);
    // Wreckage flies, then either settles on a deck (and is cleared away after a while) or hits the sea
    // with a small splash and sinks out of sight.
    const gone: Debris[] = [];
    for (const d of this.debris) {
      d.age += dt;
      const p = d.mesh.position;
      if (d.state === "flying") {
        d.v.y -= 9.81 * dt;
        p.addScaledVector(d.v, dt);
        d.mesh.rotation.x += d.w.x * dt;
        d.mesh.rotation.y += d.w.y * dt;
        if (Math.random() < 0.3) {
          this.smoke.emit(p, STILL, { life: 2.5, size0: 1.5, size1: 7, alpha: 0.35, color: [0.15, 0.13, 0.12], color1: [0.4, 0.4, 0.4], drag: 1, buoy: 2 });
        }
        const below = this.surface(p);
        if (d.v.y < 0 && p.y <= below.y) {
          d.age = 0;
          if (below.deck) {
            p.y = below.y + 0.15;
            d.state = "resting";
          } else {
            this.plop(new THREE.Vector3(p.x, below.y + 0.2, p.z), Math.min(d.mesh.geometry.parameters.depth, 2));
            d.state = "sinking";
            d.v.set(d.v.x * 0.1, -1.2, d.v.z * 0.1);
          }
        }
      } else if (d.state === "sinking") {
        p.addScaledVector(d.v, dt);
        d.mesh.scale.setScalar(Math.max(1 - d.age / 1.5, 0.01));
        if (d.age > 1.5) gone.push(d);
      } else {
        // Resting on a deck: it rides the deck as the swell lifts and drops it, then shrinks away after a few
        // seconds so wreckage doesn't pile up between loops.
        const below = this.surface(p);
        if (below.deck) p.y = below.y + 0.15;
        if (d.age > 6) d.mesh.scale.setScalar(Math.max(1 - (d.age - 6) / 1.5, 0.01));
        if (d.age > 7.5) gone.push(d);
      }
    }
    if (gone.length) {
      for (const d of gone) this.removeDebris(d);
      this.debris = this.debris.filter((d) => !gone.includes(d));
    }
  }
}
