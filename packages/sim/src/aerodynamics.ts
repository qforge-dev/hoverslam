// Air loads on a slender booster: drag on the body, acting at its centre of pressure, and the lift of a
// pair of grid fins near the top. Both depend on speed (transonic drag rise, grid fins choking near Mach 1)
// and on the angle of the airflow (crossflow drag, a moving centre of pressure, grid fin stall). A port of
// rocket/physics.py's aerodynamics; keep the two in step.

import { clamp, cross, norm, rad, type Vec2, type Vec3 } from "./math";
import type { Params } from "./params";

export type AeroParam = "drag_coefficient" | "grid_fin_authority" | "fin_stall_angle";

/** The body's shape as the air sees it, in metres, square metres and radians. */
export interface BodyGeometry {
  length: number;
  /** Frontal area, met by flow along the body. */
  axialArea: number;
  /** Side area, met by flow across the body. */
  lateralArea: number;
  /** Height of the centre of pressure of side drag as a share of the length, from the base... */
  cpFraction: number;
  /** ...and where it moves to with the air arriving side on. */
  cpBroadside: number;
  /** Drag coefficient of the body in crossflow. */
  crossflowDrag: number;
  finArea: number;
  /** How far below the top the fins sit. */
  finDrop: number;
  /** Fin deflection at a command of 1. */
  finMaxDeflection: number;
  /** How quickly fin lift drops past the stall. */
  finStallFalloff: number;
}

/** Forces and torques in the body frame (z along the body, up), torques about the centre of mass; drag acts on the axis. */
export interface AeroLoads {
  drag: Vec3;
  dragTorque: Vec3;
  fins: Vec3;
  finsTorque: Vec3;
}

/** 0 below 0, 1 above 1, an S-curve between. */
export function smoothstep(x: number): number {
  const c = clamp(x, 0, 1);
  return c * c * (3 - 2 * c);
}

/** Body drag relative to subsonic: it climbs 60% through the transonic range, M 0.75 to 1.1. */
export const dragRise = (mach: number): number => 1 + 0.6 * smoothstep((mach - 0.75) / 0.35);

/** Grid fin effectiveness relative to subsonic: the cells choke near Mach 1 and lose half their bite. */
export const finChoke = (mach: number): number => 1 - 0.5 * smoothstep((mach - 0.75) / 0.15) * (1 - smoothstep((mach - 1.1) / 0.2));

export class Aerodynamics {
  constructor(readonly body: BodyGeometry) {}

  /**
   * Lift of a grid fin at angle of attack `alpha` (rad), 1 at full deflection: linear up to `stall`, then it
   * drops to 60% within a few degrees and fades towards broadside.
   */
  finLift(alpha: number, stall: number): number {
    const slope = 1 / this.body.finMaxDeflection;
    const beyond = Math.abs(alpha) - stall;
    if (beyond <= 0) return slope * alpha;
    return Math.sign(alpha) * slope * stall * (0.6 + 0.4 * Math.exp(-beyond / this.body.finStallFalloff)) * Math.max(Math.cos(beyond), 0);
  }

  /**
   * Loads for the air's velocity relative to the body (`vAir`, body frame, m/s) at density `air` and speed of
   * sound `sound`, with the fins deflected by `fins` (-1..1 each) and the centre of mass `h` above the base,
   * offset by `comXY`.
   */
  loads(vAir: Vec3, air: number, sound: number, fins: Vec2, h: number, comXY: Vec2, P: Params<AeroParam>): AeroLoads {
    const { length, axialArea, lateralArea, cpFraction, cpBroadside, crossflowDrag, finArea, finDrop, finMaxDeflection } = this.body;
    const [cx, cy] = comXY;
    const speed = norm(vAir) + 1e-6;
    const mach = speed / sound;
    // Angle of attack: 0 with the air arriving along the axis from the base, as falling engine first.
    const side2 = (vAir[0] ** 2 + vAir[1] ** 2) / (speed * speed); // sin² of it
    const cd = P.drag_coefficient * dragRise(mach);
    // Axial drag, and side drag that grows towards a cylinder's crossflow drag as the stage turns broadside;
    // the side drag acts at a centre of pressure that moves from cpFraction towards cpBroadside.
    const cdSide = cd + (crossflowDrag - cd) * side2;
    const axial = -0.5 * air * cd * axialArea * speed * vAir[2];
    const lat: Vec2 = [-0.5 * air * cdSide * lateralArea * speed * vAir[0], -0.5 * air * cdSide * lateralArea * speed * vAir[1]];
    const cp = (cpFraction + (cpBroadside - cpFraction) * side2) * length;

    // Each pair of grid fins meets the air at its deflection plus the airflow's sideways angle in its plane,
    // and stalls past fin_stall_angle. The lattice works with air from either end: from the top (tail first)
    // the same deflection pushes the other way. Fins fade out as the flow turns broadside.
    const w: Vec3 = [-vAir[0], -vAir[1], -vAir[2]];
    const stall = rad(P.fin_stall_angle);
    const lineAngle = (a: number) => a - Math.PI * Math.floor((a + Math.PI / 2) / Math.PI); // a fin is a line: either end alike
    const lift: Vec2 = [
      this.finLift(lineAngle(fins[0] * finMaxDeflection + Math.atan2(w[0], w[2])), stall) * Math.sign(w[2]),
      this.finLift(lineAngle(fins[1] * finMaxDeflection + Math.atan2(w[1], w[2])), stall) * Math.sign(w[2]),
    ];
    const reach = clamp((4 * Math.abs(w[2])) / speed, 0, 1);
    const q = 0.5 * air * speed ** 2;
    const finForce = P.grid_fin_authority * q * finArea * reach * finChoke(mach);
    const finsB: Vec3 = [lift[0] * finForce, lift[1] * finForce, 0];
    return {
      drag: [lat[0], lat[1], axial],
      dragTorque: cross([-cx, -cy, cp - h], [lat[0], lat[1], axial]),
      fins: finsB,
      finsTorque: cross([-cx, -cy, length - h - finDrop], finsB),
    };
  }
}
