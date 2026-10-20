// Starbase Pad 1 as it was for the three catches (Flights 5, 7 and 8, 2024-25): the 143 m launch and catch tower,
// its carriage and two arms ("chopsticks"), the launch mount beside it, and land all round: no sea is simulated, and
// a booster whose catch is called off sets down at an abort site on land to the east. Figures are in RESEARCH.md §8
// (tower), §9 (catch) and §10 (site); most were never published and are measured from OpenStreetMap or estimated, as
// noted there.
//
// World frame: origin at the foot of the tower's centre, x east, y north, z up. The tower's own frame turns that
// so u points from the tower to the launch mount (the way the arms reach) and v across the arms.

import { clamp, rad, type Vec2, type Vec3 } from "@hoverslam/sim";
import { LENGTH, PIN_HEIGHT, RADIUS } from "./booster";

export interface TowerGeometry {
  /** Direction from the tower's centre to the mount, rad from east anticlockwise. */
  readonly heading: number;
  /** Half the tower's square footprint, and its height without the lightning rod, m. */
  readonly halfWidth: number;
  readonly height: number;
  /** Distance from the tower's centre to the mount's centre, where the booster is caught. */
  readonly mountDistance: number;
  /** Half the mount's square footprint and the height of its top. */
  readonly mountHalfWidth: number;
  readonly mountTop: number;
  /** Arm length from its hinge at the tower face, its width across, and the depth of its truss. */
  readonly armLength: number;
  readonly armWidth: number;
  readonly armDepth: number;
  /** Distance of each closed arm's inner face from the catch line. */
  readonly closedFace: number;
  /** How far each arm swings out when fully open. */
  readonly openAngle: number;
  /**
   * How far each arm can swing in past its closed position, to meet a booster that came down off the catch line: the
   * real arms adjust independently. Its opening then goes below 0, down to -closeAngle / openAngle.
   */
  readonly closeAngle: number;
  /** Gap kept by the bumpers when an arm closes onto the booster's skin... */
  readonly bumper: number;
  /** ...and how far they give before the skin is pressed into the steel: deeper is a strike. */
  readonly bumperTravel: number;
  /** Height of the rails' top with the carriage at its catch position. */
  readonly railTop: number;
  /** How far the carriage can travel below and above its catch position. */
  readonly carriageRange: Vec2;
  /** Where a booster whose catch was called off sets down: a cleared site on land, its centre and radius. */
  readonly abortSite: Vec2;
  readonly abortRadius: number;
  /** Height of the ground at the pad above mean sea level. */
  readonly groundElevation: number;
}

/** Height the booster's base hangs above the mount when caught (estimated from catch photos). */
const MOUNT_CLEARANCE = 4.0;
const MOUNT_TOP = 22.0;

export const PAD_1: TowerGeometry = {
  heading: rad(-34),
  halfWidth: 6.2,
  height: 143,
  mountDistance: 30,
  mountHalfWidth: 10,
  mountTop: MOUNT_TOP,
  armLength: 36,
  armWidth: 2.5,
  armDepth: 7,
  closedFace: RADIUS + 0.1,
  openAngle: rad(15),
  closeAngle: rad(10),
  bumper: 0.1,
  bumperTravel: 0.4,
  railTop: MOUNT_TOP + MOUNT_CLEARANCE + PIN_HEIGHT,
  carriageRange: [-60, 30],
  // 1020 m east of the tower (estimated: the real aborts ditch in the Gulf, which is not simulated).
  abortSite: [1020 * Math.cos(rad(4)), 1020 * Math.sin(rad(4))],
  abortRadius: 150,
  groundElevation: 2.5,
};

/** The arms' state: carriage offset from its catch position (m) and each arm's opening, 0 closed .. 1 open. */
export interface ArmState {
  carriage: number;
  /** Arm on the +v side, then the -v side. */
  open: Vec2;
}

/** One arm placed in the world: its hinge, the way it points and the way out from the catch line, all horizontal. */
export interface ArmPose {
  hinge: Vec2;
  along: Vec2;
  out: Vec2;
}

export interface Arms {
  readonly railTop: number;
  readonly poses: readonly [ArmPose, ArmPose];
}

export type Ground = "air" | "mount" | "ground";

/** A point to test against the tower, with the radius of the part it stands for (the body is a tube). */
export interface Probe {
  p: Vec3;
  r: number;
}

export class Tower {
  readonly u: Vec2;
  readonly v: Vec2;

  /** The opening of an arm swung in as far as it goes (below 0: past its closed position). */
  get minOpen(): number {
    return -this.g.closeAngle / this.g.openAngle;
  }

  constructor(readonly g: TowerGeometry = PAD_1) {
    this.u = [Math.cos(g.heading), Math.sin(g.heading)];
    this.v = [-Math.sin(g.heading), Math.cos(g.heading)];
  }

  /** The booster's yaw that puts its catch pins (body ±x) across the arms, along v. */
  get pinHeading(): number {
    return this.g.heading + Math.PI / 2;
  }

  /** Where the pins' midpoint should come to rest: above the mount, on the rails' top. */
  catchPoint(carriage = 0): Vec3 {
    const d = this.g.mountDistance;
    return [d * this.u[0], d * this.u[1], this.g.railTop + carriage];
  }

  /** A world point in the tower frame: along u, across v, and up. */
  local(p: Vec3): Vec3 {
    return [p[0] * this.u[0] + p[1] * this.u[1], p[0] * this.v[0] + p[1] * this.v[1], p[2]];
  }

  arms(state: ArmState): Arms {
    const g = this.g;
    const poses = ([1, -1] as const).map((side, k): ArmPose => {
      const angle = clamp(state.open[k]!, this.minOpen, 1) * g.openAngle;
      // Hinged on the tower face; closed, the arm runs straight out along u, its inner face closedFace off the line.
      const hingeLocal: Vec2 = [g.halfWidth, side * (g.closedFace + g.armWidth / 2)];
      const alongLocal: Vec2 = [Math.cos(angle), side * Math.sin(angle)];
      const outLocal: Vec2 = [-Math.sin(angle), side * Math.cos(angle)];
      return { hinge: this.world(hingeLocal), along: this.world(alongLocal), out: this.world(outLocal) };
    }) as [ArmPose, ArmPose];
    return { railTop: g.railTop + state.carriage, poses };
  }

  /** Where a horizontal point sits relative to an arm: distance along it from the hinge, and out from its centreline. */
  armCoordinates(p: Vec3, pose: ArmPose): Vec2 {
    const dx = p[0] - pose.hinge[0];
    const dy = p[1] - pose.hinge[1];
    return [dx * pose.along[0] + dy * pose.along[1], dx * pose.out[0] + dy * pose.out[1]];
  }

  /** Whether a probe overlaps an arm's beam (its rail on top, its truss below). */
  touchesArm(probe: Probe, pose: ArmPose, railTop: number): boolean {
    const g = this.g;
    if (probe.p[2] > railTop || probe.p[2] < railTop - g.armDepth) return false;
    const [along, out] = this.armCoordinates(probe.p, pose);
    return along > -probe.r && along < g.armLength + probe.r && Math.abs(out) < g.armWidth / 2 + probe.r;
  }

  /** Whether a pin tip is over an arm's rail, wherever along it. */
  overRail(p: Vec3, pose: ArmPose): boolean {
    const [along, out] = this.armCoordinates(p, pose);
    return along >= 0 && along <= this.g.armLength && Math.abs(out) <= this.g.armWidth / 2;
  }

  /** Whether a probe is inside the tower's steel (its square footprint, up to its top). */
  touchesTower(probe: Probe): boolean {
    const [a, b, z] = this.local(probe.p);
    const w = this.g.halfWidth + probe.r;
    return z < this.g.height && Math.abs(a) < w && Math.abs(b) < w;
  }

  /** What is under a point: the mount, the ground, or still air. */
  terrainAt(probe: Probe): Ground {
    const g = this.g;
    const [a, b, z] = this.local(probe.p);
    const w = g.mountHalfWidth + probe.r;
    if (z < g.mountTop && Math.abs(a - g.mountDistance) < w && Math.abs(b) < w) return "mount";
    return z < 0 ? "ground" : "air";
  }

  /** Whether a point on the ground lies within the abort site. */
  atAbortSite(p: Vec3): boolean {
    return Math.hypot(p[0] - this.g.abortSite[0], p[1] - this.g.abortSite[1]) <= this.g.abortRadius;
  }

  /**
   * How much of the wind the tower's wake takes away at a point: 0 in the open, up to 1 right behind the steel. The
   * wake spreads to about three tower widths downwind and fades over ten.
   */
  wakeShadow(p: Vec3, windHeading: number): number {
    if (p[2] > this.g.height) return 0;
    const down = p[0] * Math.cos(windHeading) + p[1] * Math.sin(windHeading);
    const across = -p[0] * Math.sin(windHeading) + p[1] * Math.cos(windHeading);
    const width = 2 * this.g.halfWidth;
    if (down < 0) return 0;
    const spread = width * (1 + down / (5 * width));
    return Math.exp(-down / (10 * width)) * Math.exp(-((across / spread) ** 2));
  }

  /**
   * Opening of an arm at which its inner face, at rail height, just meets the booster's skin plus the bumper, if
   * the arm closing from `open` would meet it; otherwise minOpen, as far in as it swings. In the arm's frame the
   * axis point stands `a` along the tower's u from the hinge and `d` in from the closed arm's centreline; turned out
   * by θ, the arm clears it while a sin θ + d cos θ ≥ c (c the arm's half width, the radius and the bumper): solved
   * in closed form.
   */
  stallOpening(axis: Vec3, side: 0 | 1, carriage: number, open: number): number {
    void carriage;
    const g = this.g;
    const s = side === 0 ? 1 : -1;
    const [pa, pb] = this.local(axis);
    const a = pa - g.halfWidth;
    const d = g.closedFace + g.armWidth / 2 - s * pb;
    const c = g.armWidth / 2 + RADIUS + g.bumper;
    if (a < -RADIUS || a > g.armLength + RADIUS) return this.minOpen;
    const r = Math.hypot(a, d);
    if (c > r) return open;
    const theta = Math.asin(c / r) - Math.atan2(d, a);
    return clamp(theta / g.openAngle, this.minOpen, open);
  }

  /**
   * Opening at which a closing arm first meets the booster anywhere in its depth: where the booster's axis (from
   * `base` along `up`) crosses the arm's top and bottom, whichever stops it first.
   */
  bodyStall(base: Vec3, up: Vec3, side: 0 | 1, carriage: number, open: number): number {
    const top = this.g.railTop + carriage;
    let stall = this.minOpen;
    for (const z of [top, top - this.g.armDepth]) {
      const t = (z - base[2]) / Math.max(up[2], 0.1);
      if (t < 0 || t > LENGTH) continue;
      stall = Math.max(stall, this.stallOpening([base[0] + up[0] * t, base[1] + up[1] * t, z], side, carriage, open));
    }
    return stall;
  }

  private world(local: Vec2): Vec2 {
    return [local[0] * this.u[0] + local[1] * this.v[0], local[0] * this.u[1] + local[1] * this.v[1]];
  }
}
