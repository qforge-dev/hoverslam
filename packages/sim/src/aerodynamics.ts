// Air loads on a slender booster: drag along the body and on its deployed legs, the body's side load, and the
// lift and drag of grid fins near the top. They depend on speed (transonic drag rise, grid fins choking near
// Mach 1), on the angle of the airflow (slender-body normal force, grid fin stall, fins working from either end),
// on the stage's turning, and on the engine (its plume blanking out the base drag when firing into the flow).
// Falcon 9's rocket/physics.py aerodynamics is a port of this; keep the two in step.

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
  /** Drag coefficient of a cylinder in crossflow, subsonic. */
  crossflowDrag: number;
  /** Jorgensen's crossflow drag factor η for the body's fineness ratio: about 0.68 at length/diameter 13. */
  crossflowFactor: number;
  /** The body's cross-section, met by the potential-flow lift at its leading end. */
  baseArea: number;
  /**
   * How the air pushes on the body sideways. "slender-body" (the default) is the standard model for slender bodies
   * at any angle of attack (Allen & Perkins, NACA TR 1048, 1951; Jorgensen, NASA TR R-474, 1977): potential-flow
   * lift at the leading end, q · 2 · baseArea per radian at small angles, plus viscous crossflow drag along the
   * length, η · Cdc · diameter per metre, quadratic in the local sideways airflow, summed slice by slice so turning
   * through the air is damped by the same physics. "linear" is the earlier model, kept only for a mission whose
   * training twin still uses it: side drag linear in the sideways airspeed over the whole side area, at a centre of
   * pressure moving from cpFraction to cpBroadside, plus a pitch damping term. At small angles it pushes several
   * times too hard.
   */
  sideLoad?: "slender-body" | "linear";
  /** linear only: the centre of pressure of side drag as a share of the length from the base... */
  cpFraction?: number;
  /** ...and where it moves to with the air arriving side on. */
  cpBroadside?: number;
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

/** Slices the body is summed over for the slender-body side load. */
export const SLICES = 8;

/** A cylinder's crossflow drag relative to subsonic, by crossflow Mach number: it climbs half again from
 * Mc 0.4 to 1 (Jorgensen, NASA TR R-474, fig. 3). */
export const crossflowRise = (machCross: number): number => 1 + 0.5 * smoothstep((machCross - 0.4) / 0.6);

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
    let drag: Vec3;
    let dragTorque: Vec3;
    if (b.sideLoad !== "linear") {
      [drag, dragTorque] = this.slenderBody(a, axial);
    } else {
      // Side drag grows towards a cylinder's crossflow drag as the stage turns broadside, and acts at a centre of
      // pressure that moves from cpFraction towards cpBroadside.
      const cdSide = cd + (b.crossflowDrag - cd) * side2;
      const lat: Vec2 = [-0.5 * air * cdSide * b.lateralArea * speed * vAir[0], -0.5 * air * cdSide * b.lateralArea * speed * vAir[1]];
      const cpFraction = b.cpFraction ?? 0.6;
      const cp = (cpFraction + ((b.cpBroadside ?? 0.5) - cpFraction) * side2) * b.length;
      drag = [lat[0], lat[1], axial];
      // Turning, each slice of the body sweeps sideways through the air: summed along the length, a torque
      // against the turn (pitch damping).
      const sweep = ((b.length - h) ** 3 + h ** 3) / 3;
      const damping = -0.5 * air * cdSide * (b.lateralArea / b.length) * speed * sweep;
      dragTorque = add(cross([-cx, -cy, cp - h], drag), [damping * omega[0], damping * omega[1], 0]);
    }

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

  /**
   * The body's air loads with the slender-body side load: the axial drag given, on the axis; potential-flow lift
   * at the leading end, -ρ · A_base · |axial airspeed| · (its sideways airspeed) · cos(α/2), which is Jorgensen's
   * q · A_base · sin 2α · cos(α/2); and crossflow drag on each slice, -½ρ · η · Cdc · diameter · length · |u| u for
   * its own sideways airspeed u, the stage's turning included. Torques about the centre of mass.
   */
  private slenderBody(a: Airflow, axial: number): [Vec3, Vec3] {
    const b = this.body;
    const { vAir, omega, air, sound, h } = a;
    const [cx, cy] = a.comXY;
    const speed = norm(vAir) + 1e-6;
    const diameter = b.lateralArea / b.length;
    const { crossflowFactor: eta, baseArea } = b;
    const drag: Vec3 = [0, 0, axial];
    let torque: Vec3 = cross([-cx, -cy, 0], drag);
    const push = (r: Vec3, f: Vec3) => {
      drag[0] += f[0];
      drag[1] += f[1];
      torque = add(torque, cross(r, f));
    };
    // The leading end meets the air first: the engine end when falling engine first, the top when climbing.
    const lead: Vec3 = [-cx, -cy, (vAir[2] < 0 ? 0 : b.length) - h];
    const vLead = add(vAir, cross(omega, lead));
    const cosAlpha = Math.abs(vAir[2]) / speed;
    const potential = -air * baseArea * Math.abs(vAir[2]) * Math.sqrt((1 + cosAlpha) / 2);
    push(lead, [potential * vLead[0], potential * vLead[1], 0]);
    const dz = b.length / SLICES;
    for (let k = 0; k < SLICES; k++) {
      const r: Vec3 = [-cx, -cy, (k + 0.5) * dz - h];
      const v = add(vAir, cross(omega, r));
      const u = Math.hypot(v[0], v[1]);
      const c = -0.5 * air * eta * b.crossflowDrag * crossflowRise(u / sound) * diameter * dz * u;
      push(r, [c * v[0], c * v[1], 0]);
    }
    return [drag, torque];
  }
}
