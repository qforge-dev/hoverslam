// Air loads on a slender booster: drag on the body and its deployed legs, the body's pitch damping, and the
// lift and drag of grid fins near the top. They depend on speed (transonic drag rise, grid fins choking near
// Mach 1), on the angle of the airflow (crossflow drag, a moving centre of pressure, grid fin stall, fins
// working from either end), on the stage's turning, and on the engine (its plume blanking out the base drag
// when firing into the flow). A port of rocket/physics.py's aerodynamics; keep the two in step.

import { add, clamp, cross, mul, norm, rad, type Vec2, type Vec3 } from "./math";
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
  /** Drag area (Cd × A) of the fins in line with the flow... */
  finDragArea: number;
  /** ...and the extra share of it at full lift. */
  finInducedDrag: number;
  /** Drag area of the deployed legs. */
  legDragArea: number;
  /** Share of the base drag the exhaust plume can blank out when firing into the flow... */
  plumeShield: number;
  /** ...two-thirds established at this thrust coefficient T / (q A). */
  plumeThrustScale: number;
}

/** What the air loads depend on at one moment, in the body frame (z along the body, up). */
export interface Airflow {
  /** The stage's velocity through the air, m/s. */
  vAir: Vec3;
  /** Its angular velocity, rad/s. */
  omega: Vec3;
  /** Air density, kg/m³, and speed of sound, m/s. */
  air: number;
  sound: number;
  /** Fin deflections, -1..1. */
  fins: Vec2;
  /** How far the legs are deployed, 0..1. */
  legs: number;
  /** Engine thrust, N. */
  thrust: number;
  /** Centre of mass above the base, and its offset from the axis. */
  h: number;
  comXY: Vec2;
}

/** Forces and torques in the body frame, torques about the centre of mass. */
export interface AeroLoads {
  /** Drag of the body and legs, acting on the axis... */
  drag: Vec3;
  /** ...its torque, with the body's pitch damping. */
  dragTorque: Vec3;
  /** Grid fin lift and drag. */
  fins: Vec3;
  finsTorque: Vec3;
}

/** 0 below 0, 1 above 1, an S-curve between. */
export function smoothstep(x: number): number {
  const c = clamp(x, 0, 1);
  return c * c * (3 - 2 * c);
}

/** Drag relative to subsonic: it climbs 60% through the transonic range, M 0.75 to 1.1. */
export const dragRise = (mach: number): number => 1 + 0.6 * smoothstep((mach - 0.75) / 0.35);

/** Grid fin effectiveness relative to subsonic: the cells choke near Mach 1 and lose half their bite. */
export const finChoke = (mach: number): number => 1 - 0.5 * smoothstep((mach - 0.75) / 0.15) * (1 - smoothstep((mach - 1.1) / 0.2));

/**
 * Lift of a grid fin at angle of attack `alpha` (rad), 1 at full deflection `maxDeflection`: linear up to `stall`,
 * then it drops to 60% within a few degrees (`falloff`) and fades towards broadside.
 */
export function gridFinLift(alpha: number, stall: number, maxDeflection: number, falloff: number): number {
  const slope = 1 / maxDeflection;
  const beyond = Math.abs(alpha) - stall;
  if (beyond <= 0) return slope * alpha;
  return Math.sign(alpha) * slope * stall * (0.6 + 0.4 * Math.exp(-beyond / falloff)) * Math.max(Math.cos(beyond), 0);
}

export class Aerodynamics {
  constructor(readonly body: BodyGeometry) {}

  /** Lift of one of this body's grid fins at angle of attack `alpha` (rad); see gridFinLift. */
  finLift(alpha: number, stall: number): number {
    return gridFinLift(alpha, stall, this.body.finMaxDeflection, this.body.finStallFalloff);
  }

  loads(a: Airflow, P: Params<AeroParam>): AeroLoads {
    const b = this.body;
    const { vAir, omega, air, sound, fins, legs, thrust, h } = a;
    const [cx, cy] = a.comXY;
    const speed = norm(vAir) + 1e-6;
    const mach = speed / sound;
    const q = 0.5 * air * speed ** 2;
    const fromBase = clamp((4 * -vAir[2]) / speed, 0, 1); // 1 with the air arriving from the engine end
    // Angle of attack: 0 with the air arriving along the axis from the base, as falling engine first.
    const side2 = (vAir[0] ** 2 + vAir[1] ** 2) / (speed * speed); // sin² of it
    const cd = P.drag_coefficient * dragRise(mach);
    // Axial drag: the base, which the exhaust plume blanks out when the engine fires into the oncoming air,
    // plus the deployed legs.
    const thrustCoefficient = thrust / (q * b.axialArea + 1);
    const shield = b.plumeShield * (1 - Math.exp(-thrustCoefficient / b.plumeThrustScale)) * fromBase;
    const axialArea = cd * b.axialArea * (1 - shield) + b.legDragArea * legs * dragRise(mach);
    const axial = -0.5 * air * axialArea * speed * vAir[2];
    // Side drag grows towards a cylinder's crossflow drag as the stage turns broadside, and acts at a centre of
    // pressure that moves from cpFraction towards cpBroadside.
    const cdSide = cd + (b.crossflowDrag - cd) * side2;
    const lat: Vec2 = [-0.5 * air * cdSide * b.lateralArea * speed * vAir[0], -0.5 * air * cdSide * b.lateralArea * speed * vAir[1]];
    const cp = (b.cpFraction + (b.cpBroadside - b.cpFraction) * side2) * b.length;
    const drag: Vec3 = [lat[0], lat[1], axial];
    // Turning, each slice of the body sweeps sideways through the air: summed along the length, a torque
    // against the turn (pitch damping).
    const sweep = ((b.length - h) ** 3 + h ** 3) / 3;
    const damping = -0.5 * air * cdSide * (b.lateralArea / b.length) * speed * sweep;
    const dragTorque = add(cross([-cx, -cy, cp - h], drag), [damping * omega[0], damping * omega[1], 0]);

    // Grid fins meet the air as it passes them, the stage's turning included. Each pair meets it at its
    // deflection plus the airflow's sideways angle in its plane, and stalls past fin_stall_angle. The lattice
    // works with air from either end: from the top (tail first) the same deflection pushes the other way. Lift
    // fades as the flow turns broadside; drag, more with lift, acts along the flow.
    const finR: Vec3 = [-cx, -cy, b.length - h - b.finDrop];
    const vFin = add(vAir, cross(omega, finR));
    const finSpeed = norm(vFin) + 1e-6;
    const finMach = finSpeed / sound;
    const finQ = 0.5 * air * finSpeed ** 2;
    const wFin: Vec3 = [-vFin[0], -vFin[1], -vFin[2]];
    const stall = rad(P.fin_stall_angle);
    const lineAngle = (x: number) => x - Math.PI * Math.floor((x + Math.PI / 2) / Math.PI); // a fin is a line: either end alike
    const lift: Vec2 = [
      this.finLift(lineAngle(fins[0] * b.finMaxDeflection + Math.atan2(wFin[0], wFin[2])), stall) * Math.sign(wFin[2]),
      this.finLift(lineAngle(fins[1] * b.finMaxDeflection + Math.atan2(wFin[1], wFin[2])), stall) * Math.sign(wFin[2]),
    ];
    const reach = clamp((4 * Math.abs(wFin[2])) / finSpeed, 0, 1);
    const finForce = P.grid_fin_authority * finQ * b.finArea * reach * finChoke(finMach);
    // Induced drag follows the lift the fins actually make.
    const finDrag = finQ * b.finDragArea * dragRise(finMach) * (1 + b.finInducedDrag * ((lift[0] * reach) ** 2 + (lift[1] * reach) ** 2));
    const finsB = add([lift[0] * finForce, lift[1] * finForce, 0], mul(vFin, -finDrag / finSpeed));
    return { drag, dragTorque, fins: finsB, finsTorque: cross(finR, finsB) };
  }
}
