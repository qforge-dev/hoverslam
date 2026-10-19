// Air loads on a slender booster: drag on the body, acting at its centre of pressure, and the lift of a
// pair of grid fins near the top. A port of rocket/physics.py's aerodynamics; keep the two in step.

import { clamp, cross, norm, type Vec2, type Vec3 } from "./math";
import type { Params } from "./params";

export type AeroParam = "drag_coefficient" | "grid_fin_authority";

/** The body's shape as the air sees it, in metres and square metres. */
export interface BodyGeometry {
  length: number;
  /** Frontal area, met by flow along the body. */
  axialArea: number;
  /** Side area, met by flow across the body. */
  lateralArea: number;
  /** Height of the centre of pressure as a share of the length, from the base. */
  cpFraction: number;
  finArea: number;
  /** How far below the top the fins sit. */
  finDrop: number;
}

/** Forces and torques in the body frame (z along the body, up), torques about the centre of mass. */
export interface AeroLoads {
  drag: Vec3;
  dragTorque: Vec3;
  fins: Vec3;
  finsTorque: Vec3;
}

export class Aerodynamics {
  constructor(readonly body: BodyGeometry) {}

  /**
   * Loads for the air's velocity relative to the body (`vAir`, body frame, m/s) at density `air`, with the
   * fins deflected by `fins` (-1..1 each) and the centre of mass `h` above the base, offset by `comXY`.
   * Fins only bite when the air flows from the base towards the top, as when falling engine first.
   */
  loads(vAir: Vec3, air: number, fins: Vec2, h: number, comXY: Vec2, P: Params<AeroParam>): AeroLoads {
    const { length, axialArea, lateralArea, cpFraction, finArea, finDrop } = this.body;
    const [cx, cy] = comXY;
    const speed = norm(vAir) + 1e-6;
    const cd = P.drag_coefficient;
    const axial = -0.5 * air * cd * axialArea * speed * vAir[2];
    const lat: Vec2 = [-0.5 * air * cd * lateralArea * speed * vAir[0], -0.5 * air * cd * lateralArea * speed * vAir[1]];

    const flow = clamp(-vAir[2] / speed, 0, 1);
    const finForce = P.grid_fin_authority * 0.5 * air * speed * speed * finArea * flow;
    const finsB: Vec3 = [fins[0] * finForce, fins[1] * finForce, 0];
    return {
      drag: [lat[0], lat[1], axial],
      dragTorque: cross([-cx, -cy, cpFraction * length - h], [lat[0], lat[1], 0]),
      fins: finsB,
      finsTorque: cross([-cx, -cy, length - h - finDrop], finsB),
    };
  }
}
