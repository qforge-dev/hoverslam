// What a burning engine leaves in the air, and its cold-gas thrusters' puffs. As in landing footage, the
// flame (drawn by the plume shader) turns below its tip into a pale, wavy trail of cooling exhaust: here a
// dense stream of puffs thrown into the world, so it is left behind as the booster moves, snakes as the engine
// swivels and drifts with the wind. Once the exhaust reaches the ground its flame splashes out flat across it,
// and a cloud billows up around the vehicle, lit orange from within.

import * as THREE from "three";
import type { CoreFrame } from "@hoverslam/sim";
import type { LandingSite, VehicleModel } from "./mission";
import { Particles } from "./particles";

export class ExhaustEmitter {
  readonly fire: Particles;
  readonly smoke: Particles;
  private readonly nozzle = new THREE.Vector3();
  private readonly dir = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly other = new THREE.Vector3();
  // Scratch for each puff (emit copies them): a thousand puffs a second would otherwise each leave garbage.
  private readonly vel = new THREE.Vector3();
  private readonly ground = new THREE.Vector3();
  private readonly p = new THREE.Vector3();
  private readonly v = new THREE.Vector3();
  /** Which way the trail's sideways push points now, radians; it turns slowly so the trail winds. */
  private swirl = 0;

  constructor(scene: THREE.Scene) {
    this.fire = new Particles(scene, 3000, true);
    this.smoke = new Particles(scene, 9000, false);
    // Fire glows through the steam and smoke around it: drawn after them.
    this.fire.points.renderOrder = 1;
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
    const vel = this.vel.set(f.vx, f.vz, -f.vy);
    const plumeLength = vehicle.plumeLength;
    const scale = THREE.MathUtils.clamp(plumeLength / 20, 0.4, 3);
    const cluster = vehicle.exhaustRadius ?? 0;
    // Two directions across the exhaust.
    const side = this.side.set(1, 0, 0);
    if (Math.abs(dir.x) > 0.9) side.set(0, 0, 1);
    side.cross(dir).normalize();
    const other = this.other.copy(dir).cross(side);

    // The trail: puffs leave the flame's tip, on its axis, still moving fast, then slow in the air, swell and
    // fade. A gentle sideways push that turns slowly round makes it wind like the real one.
    this.swirl += dt * (4 + 3 * Math.sin(this.swirl * 0.37));
    const rate = (thin ? 180 : 450) * (0.4 + 0.6 * f.thrust);
    const count = Math.floor(rate * dt) + (Math.random() < (rate * dt) % 1 ? 1 : 0);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = cluster * Math.sqrt(Math.random());
      const p = this.p.copy(nozzle)
        .addScaledVector(dir, plumeLength * (0.72 + 0.2 * Math.random()))
        .addScaledVector(side, Math.cos(a) * r)
        .addScaledVector(other, Math.sin(a) * r);
      const push = 4 * (0.8 + 0.4 * Math.random());
      // The exhaust jet carries far more momentum than the descent: it always leaves faster than the booster
      // falls, so the trail stays below it rather than being overtaken.
      const v = this.v.copy(vel)
        .addScaledVector(dir, Math.max(-vel.dot(dir), 0) + 80 + 50 * Math.random())
        .addScaledVector(side, Math.cos(this.swirl) * push + (Math.random() - 0.5) * 1.5)
        .addScaledVector(other, Math.sin(this.swirl) * push + (Math.random() - 0.5) * 1.5);
      this.smoke.emit(p, v, {
        life: 1.0 + Math.random() * 0.7, size0: 1.6 * scale + 0.5 * cluster, size1: (11 + 5 * Math.random()) * scale + cluster,
        // Sunlit vapour: bright enough to read white in the tone-mapped scene, warm where the flame lights it.
        alpha: thin ? 0.08 : 0.16, instant: true, cooling: 0.35,
        color: thin ? [1.8, 1.25, 0.9] : [2.8, 2.2, 1.7], color1: thin ? [1.4, 1.0, 0.72] : [2.0, 2.05, 2.2], drag: 1.5, buoy: thin ? 0.3 : 2,
      });
    }

    // Near the ground the exhaust splashes out sideways and billows up around the vehicle, then the cloud
    // lingers and drifts off after the engine stops.
    const groundY = site.surfaceAt(nozzle).y;
    const height = nozzle.y - groundY;
    const ground = this.ground.copy(nozzle);
    ground.y = groundY + 0.5;
    // Where the flame itself reaches the surface it spreads out flat across it as a sheet of fire.
    const fireReach = plumeLength * 1.6 + 2;
    if (height < fireReach) {
      const touching = Math.pow(1 - Math.max(height, 0) / fireReach, 1.2) * f.thrust;
      const flames = Math.round(50 * touching * dt * 60);
      for (let i = 0; i < flames; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 35 + Math.random() * 40;
        const start = 1 + Math.random() * 2 + cluster;
        this.fire.emit(this.p.set(ground.x + Math.cos(a) * start, ground.y + 1.5, ground.z + Math.sin(a) * start), this.v.set(Math.cos(a) * sp, 0.5 + Math.random() * 2, Math.sin(a) * sp), {
          life: 0.35 + Math.random() * 0.3, size0: 3 * scale, size1: (10 + 6 * Math.random()) * scale, alpha: 0.4 * touching,
          instant: true, cooling: 0.6, color: [3.2, 1.6, 0.45], color1: [1.8, 0.5, 0.08], drag: 2, buoy: 1.5,
        });
      }
    }
    const reach = 40;
    if (height >= reach) return;
    const strength = Math.pow(1 - Math.max(height, 0) / reach, 1.5) * f.thrust;
    // Sunlit steam and smoke (bright enough to read white in the tone-mapped scene), lit orange by the fire
    // underneath while the engine burns close, greying as it cools and rises.
    const warm = Math.min(height < fireReach ? 1 - height / fireReach : 0, 1);
    const lit: [number, number, number] = thin ? [0.75, 0.52, 0.36] : [2.2 + 0.6 * warm, 2.2 - 0.2 * warm, 2.25 - 0.8 * warm];
    const cooled: [number, number, number] = thin ? [0.7, 0.5, 0.36] : [1.75, 1.78, 1.85];
    const ring = Math.round(45 * strength * dt * 60);
    for (let i = 0; i < ring; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 30 + Math.random() * 50;
      this.smoke.emit(this.p.set(ground.x + Math.cos(a) * 4, ground.y, ground.z + Math.sin(a) * 4), this.v.set(Math.cos(a) * sp, 2 + Math.random() * 6, Math.sin(a) * sp), {
        life: 3 + Math.random() * 3, size0: 5, size1: 32 + Math.random() * 18, alpha: 0.5 * strength,
        color: lit, color1: cooled, drag: 1.4, buoy: 3,
      });
    }
    const billow = Math.round(14 * strength * dt * 60);
    for (let i = 0; i < billow; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 6 + Math.random() * 14;
      this.smoke.emit(this.p.set(ground.x + Math.cos(a) * r, ground.y + 2, ground.z + Math.sin(a) * r), this.v.set(Math.cos(a) * 6, 8 + Math.random() * 14, Math.sin(a) * 6), {
        life: 4 + Math.random() * 3, size0: 8, size1: 40 + Math.random() * 20, alpha: 0.4 * strength,
        color: lit, color1: cooled, drag: 1.2, buoy: 4,
      });
    }
  }

  /** Cold-gas puffs; returns how many fired (for their sound). */
  puffs<F extends CoreFrame>(vehicle: VehicleModel<F>, f: F): number {
    const puffs = vehicle.thrusterPuffs(f);
    for (const { position, direction } of puffs) {
      this.smoke.emit(position, this.v.copy(direction).multiplyScalar(18), { life: 0.6, size0: 0.6, size1: 4, alpha: 0.6, color: [0.95, 0.97, 1], drag: 2, buoy: 0 });
    }
    return puffs.length;
  }
}
