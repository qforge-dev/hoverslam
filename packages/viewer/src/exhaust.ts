// Smoke and sparks from a burning engine and its cold-gas thrusters. As in real landing footage, the burn
// itself leaves almost nothing behind: the hot core is drawn by the plume shader, and only a faint, quickly
// fading haze forms where the exhaust slows down. The cloud comes only in the last seconds, once the plume
// reaches the ground and splashes sideways.

import * as THREE from "three";
import type { CoreFrame } from "@hoverslam/sim";
import type { LandingSite, VehicleModel } from "./mission";
import { Particles } from "./particles";

export class ExhaustEmitter {
  readonly fire: Particles;
  readonly smoke: Particles;
  private readonly nozzle = new THREE.Vector3();
  private readonly dir = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.fire = new Particles(scene, 3000, true);
    this.smoke = new Particles(scene, 9000, false);
  }

  clear(): void {
    this.fire.clear();
    this.smoke.clear();
  }

  update(dt: number, wind: THREE.Vector3): void {
    this.fire.update(dt, wind);
    this.smoke.update(dt, wind);
  }

  /** thin: a thin, dusty atmosphere (Mars): orange, sparser smoke. */
  emit<F extends CoreFrame>(vehicle: VehicleModel<F>, site: LandingSite<F>, f: F, dt: number, thin: boolean): void {
    if (f.thrust < 0.01) return;
    const nozzle = vehicle.nozzle(this.nozzle);
    const dir = vehicle.exhaustDir(this.dir);
    const vel = new THREE.Vector3(f.vx, f.vz, -f.vy);
    const plumeLength = vehicle.plumeLength;
    const n = Math.round((2 + 4 * f.thrust) * dt * 60);
    for (let i = 0; i < n; i++) {
      const jitter = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.3);
      const p = nozzle.clone().addScaledVector(dir, plumeLength * (0.85 + Math.random() * 0.4)).addScaledVector(jitter, 4);
      const v = vel.clone().addScaledVector(dir.clone().add(jitter).normalize(), 40 + Math.random() * 40);
      this.smoke.emit(p, v, {
        life: 1.2 + Math.random() * 1.2, size0: 4, size1: 14 + Math.random() * 8, alpha: thin ? 0.05 : 0.07,
        color: thin ? [0.75, 0.5, 0.35] : [0.8, 0.76, 0.72], color1: thin ? [0.65, 0.45, 0.3] : [0.62, 0.62, 0.64], drag: 2.2, buoy: thin ? 0.3 : 1,
      });
    }
    const sparks = Math.round(8 * f.thrust * dt * 60);
    for (let i = 0; i < sparks; i++) {
      this.fire.emit(nozzle.clone().addScaledVector(dir, plumeLength * (0.2 + Math.random() * 0.6)), vel.clone().addScaledVector(dir, 300), {
        life: 0.06 + Math.random() * 0.05, size0: 4, size1: 7, alpha: 0.35 * f.thrust, color: [1, 0.7, 0.35], color1: [1, 0.45, 0.1], drag: 0, buoy: 0,
      });
    }
    // Within 40 m of the ground the plume splashes sideways and billows up around the vehicle, then the
    // cloud lingers and drifts off after the engine stops.
    const groundY = site.surfaceAt(nozzle).y;
    const height = nozzle.y - groundY;
    const reach = 40;
    if (height >= reach) return;
    const strength = Math.pow(1 - Math.max(height, 0) / reach, 1.5) * f.thrust;
    const ground = nozzle.clone();
    ground.y = groundY + 0.5;
    // Where the plume itself reaches the surface, its flame splashes out flat across the deck or the water.
    const touching = Math.max(1 - Math.max(height, 0) / Math.max(plumeLength, 1), 0) * f.thrust;
    const flames = Math.round(30 * touching * dt * 60);
    for (let i = 0; i < flames; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 25 + Math.random() * 45;
      this.fire.emit(ground.clone().add(new THREE.Vector3(Math.cos(a) * 1.5, 0.3, Math.sin(a) * 1.5)), new THREE.Vector3(Math.cos(a) * sp, 1 + Math.random() * 3, Math.sin(a) * sp), {
        life: 0.25 + Math.random() * 0.3, size0: 2.5, size1: 7 + Math.random() * 5, alpha: 0.5 * touching,
        color: [1, 0.72, 0.35], color1: [0.9, 0.3, 0.06], drag: 3, buoy: 2,
      });
    }
    const ring = Math.round(45 * strength * dt * 60);
    for (let i = 0; i < ring; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 30 + Math.random() * 50;
      this.smoke.emit(ground.clone().add(new THREE.Vector3(Math.cos(a) * 4, 0, Math.sin(a) * 4)), new THREE.Vector3(Math.cos(a) * sp, 2 + Math.random() * 6, Math.sin(a) * sp), {
        life: 3 + Math.random() * 3, size0: 5, size1: 32 + Math.random() * 18, alpha: 0.5 * strength,
        color: thin ? [0.75, 0.52, 0.36] : [0.93, 0.93, 0.94], color1: thin ? [0.7, 0.5, 0.36] : [0.78, 0.79, 0.8], drag: 1.4, buoy: 3,
      });
    }
    const billow = Math.round(14 * strength * dt * 60);
    for (let i = 0; i < billow; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 6 + Math.random() * 14;
      this.smoke.emit(ground.clone().add(new THREE.Vector3(Math.cos(a) * r, 2, Math.sin(a) * r)), new THREE.Vector3(Math.cos(a) * 6, 8 + Math.random() * 14, Math.sin(a) * 6), {
        life: 4 + Math.random() * 3, size0: 8, size1: 40 + Math.random() * 20, alpha: 0.4 * strength,
        color: thin ? [0.75, 0.52, 0.36] : [0.95, 0.95, 0.96], color1: thin ? [0.7, 0.5, 0.36] : [0.8, 0.81, 0.82], drag: 1.2, buoy: 4,
      });
    }
  }

  /** Cold-gas puffs; returns how many fired (for their sound). */
  puffs<F extends CoreFrame>(vehicle: VehicleModel<F>, f: F): number {
    const puffs = vehicle.thrusterPuffs(f);
    for (const { position, direction } of puffs) {
      this.smoke.emit(position, direction.clone().multiplyScalar(18), { life: 0.6, size0: 0.6, size1: 4, alpha: 0.6, color: [0.95, 0.97, 1], drag: 2, buoy: 0 });
    }
    return puffs.length;
  }
}
