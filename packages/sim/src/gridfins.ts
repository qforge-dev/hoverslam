// Any number of grid fins at given places around the body, each its own lifting surface. The Falcon 9 model in
// aerodynamics.ts lumps its four fins into two pairs on the axis; Super Heavy flies three or four larger fins,
// steers in roll with them, and the fins sit far enough out (half a 9 m body) that each meets its own airflow
// when the stage turns. The lift law, the transonic choking and the drag rise are the same as aerodynamics.ts.

import { dragRise, finChoke, gridFinLift, type AeroParam } from "./aerodynamics";
import { add, clamp, cross, mul, norm, rad, type Vec3 } from "./math";
import type { Params } from "./params";

/** Where the fins are and what they are like, in metres, square metres and radians. */
export interface GridFinGeometry {
  /** Azimuth of each fin's hinge around the body, from the body x axis towards y. */
  readonly azimuths: readonly number[];
  /** Height of the fins' centre of pressure above the base. */
  readonly height: number;
  /** Distance of each fin's centre of pressure from the axis. */
  readonly radius: number;
  /** Lattice area of one fin. */
  readonly area: number;
  /** Fin deflection at a command of 1. */
  readonly maxDeflection: number;
  /** How quickly lift drops past the stall. */
  readonly stallFalloff: number;
  /** Drag area (Cd × A) of one fin in line with the flow... */
  readonly dragArea: number;
  /** ...and the extra share of it at full lift. */
  readonly inducedDrag: number;
}

/** What the fins' loads depend on at one moment, in the body frame (z along the body, up). */
export interface FinFlow {
  /** The stage's velocity through the air, m/s, and its angular velocity, rad/s. */
  vAir: Vec3;
  omega: Vec3;
  /** Air density, kg/m³, and speed of sound, m/s. */
  air: number;
  sound: number;
  /** Each fin's deflection, -1..1, positive pushing along the body's turn direction (see GridFins.tangent). */
  deflections: readonly number[];
  /** Centre of mass above the base, and its offset from the axis. */
  h: number;
  comXY: readonly [number, number];
}

export interface FinLoads {
  /** Total force on the fins and its torque about the centre of mass, body frame. */
  force: Vec3;
  torque: Vec3;
}

export class GridFins {
  /** Rows of the pseudo-inverse that turns a (x force, y force, roll) command into fin deflections. */
  private readonly mixer: readonly Vec3[];

  constructor(readonly geometry: GridFinGeometry) {
    if (geometry.azimuths.length < 3) throw new Error("Grid fins need at least three fins to steer in pitch, yaw and roll");
    this.mixer = mixerFor(geometry.azimuths);
  }

  get count(): number {
    return this.geometry.azimuths.length;
  }

  /** The direction fin i pushes at positive deflection with the air from the base: around the body, anticlockwise. */
  tangent(i: number): Vec3 {
    const a = this.geometry.azimuths[i] ?? 0;
    return [-Math.sin(a), Math.cos(a), 0];
  }

  /**
   * Fin deflections for a command of (push along x, push along y, roll), each -1..1, as a flight computer mixes them:
   * the least-deflection solution, scaled so a full command on one axis fully deflects the fin that moves most, and
   * clipped to the fins' range. A pilot then steers with three numbers whatever the number of fins.
   */
  mix(command: Vec3): number[] {
    return this.mixer.map((row) => clamp(row[0] * command[0] + row[1] * command[1] + row[2] * command[2], -1, 1));
  }

  loads(f: FinFlow, P: Params<AeroParam>): FinLoads {
    const g = this.geometry;
    const [cx, cy] = f.comXY;
    const stall = rad(P.fin_stall_angle);
    const lineAngle = (x: number) => x - Math.PI * Math.floor((x + Math.PI / 2) / Math.PI); // a fin is a line: either end alike
    let force: Vec3 = [0, 0, 0];
    let torque: Vec3 = [0, 0, 0];
    g.azimuths.forEach((azimuth, i) => {
      // Each fin meets the air as it passes that fin, the stage's turning included, at its deflection plus the
      // airflow's angle in the fin's plane (around the body). The lattice works with the air from either end, the
      // other way round from the top, and fades as the flow turns broadside.
      const r: Vec3 = [g.radius * Math.cos(azimuth) - cx, g.radius * Math.sin(azimuth) - cy, g.height - f.h];
      const t = this.tangent(i);
      const vFin = add(f.vAir, cross(f.omega, r));
      const speed = norm(vFin) + 1e-6;
      const mach = speed / f.sound;
      const q = 0.5 * f.air * speed ** 2;
      const w: Vec3 = [-vFin[0], -vFin[1], -vFin[2]];
      const across = w[0] * t[0] + w[1] * t[1];
      const lift = gridFinLift(lineAngle((f.deflections[i] ?? 0) * g.maxDeflection + Math.atan2(across, w[2])), stall, g.maxDeflection, g.stallFalloff) * Math.sign(w[2]);
      const reach = clamp((4 * Math.abs(w[2])) / speed, 0, 1);
      const push = P.grid_fin_authority * q * g.area * reach * finChoke(mach) * lift;
      const drag = q * g.dragArea * dragRise(mach) * (1 + g.inducedDrag * (lift * reach) ** 2);
      const fi = add(mul(t, push), mul(vFin, -drag / speed));
      force = add(force, fi);
      torque = add(torque, cross(r, fi));
    });
    return { force, torque };
  }
}

/**
 * For fins at these azimuths, the matrix A (3 × N) maps deflections to (x push, y push, roll per metre of radius);
 * the least-deflection mixer is Aᵀ (A Aᵀ)⁻¹, each column then scaled so its largest entry is 1.
 */
function mixerFor(azimuths: readonly number[]): Vec3[] {
  const A = azimuths.map((a): Vec3 => [-Math.sin(a), Math.cos(a), 1]);
  const M: Vec3[] = [0, 1, 2].map((i) => [0, 1, 2].map((j) => A.reduce((s, row) => s + row[i]! * row[j]!, 0)) as Vec3);
  const inv = invert3(M);
  const raw = A.map((row): Vec3 => [0, 1, 2].map((j) => row[0] * inv[0]![j]! + row[1] * inv[1]![j]! + row[2] * inv[2]![j]!) as Vec3);
  const largest = [0, 1, 2].map((j) => Math.max(...raw.map((row) => Math.abs(row[j]!))));
  return raw.map((row): Vec3 => [row[0] / largest[0]!, row[1] / largest[1]!, row[2] / largest[2]!]);
}

function invert3(m: Vec3[]): Vec3[] {
  const [a, b, c] = m as [Vec3, Vec3, Vec3];
  const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  if (Math.abs(det) < 1e-9) throw new Error("Grid fins at these azimuths cannot steer in every axis");
  return [
    [(b[1] * c[2] - b[2] * c[1]) / det, (a[2] * c[1] - a[1] * c[2]) / det, (a[1] * b[2] - a[2] * b[1]) / det],
    [(b[2] * c[0] - b[0] * c[2]) / det, (a[0] * c[2] - a[2] * c[0]) / det, (a[2] * b[0] - a[0] * b[2]) / det],
    [(b[0] * c[1] - b[1] * c[0]) / det, (a[1] * c[0] - a[0] * c[1]) / det, (a[0] * b[1] - a[1] * b[0]) / det],
  ];
}
