// Super Heavy flying home to the tower, simulated: a falling 69 m booster that must divert from out east to the
// launch tower, light its inner engines, slow to a hover and lower its catch pins onto the tower's arms, while the
// tower moves its carriage and swings its arms to meet it. Two pilots fly it: the booster's (the action passed to
// step) and the tower's (a TowerPilot given to the simulator: scripted now, learned in Phase 3).
//
// This is Phase 1 of docs/plans/super-heavy-catch.md: the arms are kinematic and stop against the booster's skin,
// and an attempt is judged the moment the pins reach the rails (caught, slid off, crushed a pin). Everything later
// phases need, the rails' shock absorbers and the tower pilot's view included, is already in the parameters and
// the observation and action layouts below, so a pilot trained now keeps its inputs and outputs. The physics
// follows the Falcon 9 simulator (apps/falcon-9-hoverslam/src/sim/droneship.ts) wherever the vehicles agree.

import {
  Aerodynamics, add, advanceWeather, airDensity, clamp, col, cross, FLYING, mtv, mul, mv, norm, quatMul, quatToMat, rad, speedOfSound,
  StandardRandom, startAir, startMicroburst, sub, windAt,
  type CoreFrame, type Policy, type Quat, type Random, type Simulator, type Vec2, type Vec3, type WeatherState,
} from "@rud/sim";
import {
  comHeight, ENGINES, engineFlow, engineThrust, FIN_HEIGHT, FIN_SPAN, FINS, inertia, LENGTH, PIN_AZIMUTHS, PIN_HEIGHT, PIN_REACH, puddles,
  RADIUS, RINGS, SEA_LEVEL_PRESSURE, sloshMode,
} from "./booster";
import type { CatchParams } from "./params";
import { Tower, type ArmState, type Arms, type Probe } from "./tower";

const PHYSICS_DT = 0.01;
const SUBSTEPS = 5;
export const CONTROL_DT = PHYSICS_DT * SUBSTEPS;
export const MAX_TIME = 90.0;
/** Spinning faster than this (rad/s, about 570 deg/s) a real booster breaks up: the attempt is lost. */
export const MAX_SPIN = 10.0;
const LATENCY_SLOTS = 5;
/**
 * Both pilots see the latest frame and those 0.25, 0.5, 1, 2 and 3 s before it (control steps back), each as late as
 * their sensors deliver it: a memory, as a flight computer's estimator has, from which trends show. Longer than
 * Falcon 9's 1 s, as a catch turns on slower things: the arms closing, the booster's sway and drift by the tower, a
 * gust building in its wake. training/catch/env.py's HISTORY.
 */
export const HISTORY = [0, 5, 10, 20, 40, 60] as const;
const BUFFER_SLOTS = LATENCY_SLOTS + Math.max(...HISTORY);
/** What a pilot sees: the frames HISTORY steps apart, each `delay` steps late, newest first. */
const observe = (buffer: readonly number[][], delay: number): number[] => HISTORY.flatMap((lag) => buffer[delay + lag] ?? []);
/** Share of the gimbal range the gimballed engines can tilt around the body to roll it (estimated, RESEARCH.md §3). */
export const ROLL_GIMBAL_SHARE = 1 / 3;
/** A pin that comes down within this much below the rails' top in one step has landed on them; deeper, it hit the arm. */
const CONTACT_BAND = 1.0;
/** Probes along the booster's axis for collisions, from base to top. */
const AXIS_PROBES = 47;

/** The booster as the air sees it: the fins are GridFins (booster.ts), so none here. RESEARCH.md §1, §4. */
export const BODY = new Aerodynamics({
  // The slender-body side load (packages/sim aerodynamics); η 0.64 is Jorgensen's crossflow factor at Super Heavy's
  // length/diameter of 7.7 (RESEARCH.md §1).
  length: LENGTH, axialArea: Math.PI * RADIUS ** 2, lateralArea: LENGTH * 2 * RADIUS, crossflowDrag: 1.2, crossflowFactor: 0.64, baseArea: Math.PI * RADIUS ** 2,
  sideLoad: "slender-body",
  finArea: 0, finDrop: 0, finMaxDeflection: rad(20), finStallFalloff: rad(4), finDragArea: 0, finInducedDrag: 0,
  legDragArea: 0, plumeShield: 0.8, plumeThrustScale: 0.5,
});

export const Outcome = {
  FLYING, CAUGHT: 1, SLID: 2, CRUSHED: 3, STRUCK: 4, MOUNT: 5, GROUND: 6, SET_DOWN: 7, LOST: 8, TIMEOUT: 9,
} as const;
export const OUTCOME_NAMES = [
  "flying", "caught", "slid off", "crushed a pin", "struck the tower", "hit the mount", "hit the ground", "set down", "lost", "timeout",
] as const;

// ------------------------------------------------------------------ the two pilots' inputs and outputs (frozen)

/** What the booster's pilot commands, in order, each -1..1. */
export const BOOSTER_ACTIONS = [
  "centre_ring", "inner_ring", "outer_ring", "throttle", "gimbal_x", "gimbal_y", "gimbal_roll", "fin_x", "fin_y", "fin_roll",
] as const;
/** What the tower's pilot commands, in order, each -1..1: carriage up, and each arm closing (+) or opening (-). */
export const TOWER_ACTIONS = ["carriage", "arm_a", "arm_b"] as const;

/** What the booster's flight computer sees, in order (see CatchSimulator.sense). */
export const BOOSTER_OBSERVATION = [
  "rel_x", "rel_y", "rel_z", "rel_x_fine", "rel_y_fine", "rel_z_fine", "vel_x", "vel_y", "vel_z", "vel_x_fine", "vel_y_fine", "vel_z_fine",
  "up_x", "up_y", "up_z", "pins_x", "pins_y", "pins_z", "gyro_x", "gyro_y", "gyro_z", "accel_x", "accel_y", "accel_z",
  "propellant", "throttle", "centre_lit", "inner_lit", "outer_lit", "centre_starting", "inner_starting", "outer_starting",
  "centre_starts", "inner_starts", "outer_starts", "gimbal_x", "gimbal_y", "gimbal_roll", "fin_x", "fin_y", "fin_roll",
  "time", "min_throttle", "thrust_to_weight", "gravity",
  "go", "arm_a", "arm_b", "arm_a_rate", "arm_b_rate", "carriage", "carriage_rate", "rail_load_a", "rail_load_b",
] as const;
/** The booster pilot's inputs: BOOSTER_OBSERVATION for each frame of HISTORY, the latest first. */
export const BOOSTER_INPUTS = BOOSTER_OBSERVATION.length * HISTORY.length;
/** What the tower's computer sees, in order (see CatchSimulator.towerSense). */
export const TOWER_OBSERVATION = [
  "rel_x", "rel_y", "rel_z", "rel_x_fine", "rel_y_fine", "rel_z_fine", "vel_x", "vel_y", "vel_z", "vel_x_fine", "vel_y_fine", "vel_z_fine",
  "up_x", "up_y", "up_z", "pins_x", "pins_y", "pins_z", "spin_x", "spin_y", "spin_z", "centre_lit", "inner_lit", "outer_lit", "throttle",
  "time", "go", "arm_a", "arm_b", "arm_a_rate", "arm_b_rate", "carriage", "carriage_rate", "rail_load_a", "rail_load_b",
] as const;
/** The tower pilot's inputs: TOWER_OBSERVATION for each frame of HISTORY, the latest first. */
export const TOWER_INPUTS = TOWER_OBSERVATION.length * HISTORY.length;

type Three = [number, number, number];
type Six = [number, number, number, number, number, number];
/** Per tank (LOX, methane): slosh position x, y and velocity x, y. */
type Slosh = [number, number, number, number, number, number, number, number];

export interface CatchState extends WeatherState {
  t: number;
  /** The centre of the booster's base, world frame (x east, y north, z up from the foot of the tower). */
  pos: Vec3;
  vel: Vec3;
  quat: Quat;
  omega: Vec3;
  propellant: number;
  throttle: number;
  /** Per engine: 1 while it burns. */
  lit: number[];
  /** Per engine: 1 once it has failed, for good. */
  dead: number[];
  /** Per ring: seconds until the engines being started light, and starts left. */
  igniteTimer: Three;
  ignitionsLeft: Three;
  /** Gimbal of the gimballed engines: pitch and yaw deflection and the roll tilt, rad. */
  gimbal: Three;
  /** Each grid fin's deflection, -1..1. */
  fins: number[];
  /** The fin command as the pilot gave it (x push, y push, roll). */
  finCommand: Three;
  /** When a lit engine shuts down on its own this attempt (s), or -1. */
  engineOutAt: number;
  misalign: Vec2;
  comXY: Vec2;
  gpsOut: number;
  gpsHold: Vec3;
  specificForce: Vec3;
  slosh: Slosh;
  /** 1 when the catch is on, 0 when it was called off and the booster must set down at the abort site. */
  go: number;
  /** Carriage offset from its catch position (m) and its rate. */
  carriage: number;
  carriageRate: number;
  /** Each arm's opening, 0 closed .. 1 open, and its rate per second. */
  armOpen: Vec2;
  armRate: Vec2;
  /** Load on each rail as a share of the booster's weight (Phase 2; 0 until the rails are modelled). */
  railLoad: Vec2;
  /** 1 once the pins have reached the rails. */
  contact: number;
  outcome: number;
  bias: Six;
  buffer: number[][];
  towerBuffer: number[][];
}

export interface CatchFrame extends CoreFrame {
  /** Engines burning in each ring. */
  centre_lit: number;
  inner_lit: number;
  outer_lit: number;
  fin_roll: number;
  gimbal_roll: number;
  go: number;
  carriage: number;
  arm_a: number;
  arm_b: number;
  com_z: number;
}

/** Where and how an attempt starts; see CatchSimulator.place. */
export interface Placement extends Partial<WeatherState> {
  pos: Vec3;
  vel: Vec3;
  /** Attitude, upright with the pins along world x when (1, 0, 0, 0). */
  quat: Quat;
  omega?: Vec3;
  propellant?: number;
  misalign?: Vec2;
  comXY?: Vec2;
  /** Engines that will not light this attempt. */
  dead?: number[];
  engineOutAt?: number;
  /** Whether the catch is on (1, when left out). */
  go?: number;
  /** The arms' opening (both open when left out) and the carriage's offset. */
  armOpen?: Vec2;
  carriage?: number;
  bias?: Six;
}

interface Command {
  rings: Three;
  throttle: number;
  gimbal: Three;
  fins: number[];
  finCommand: Three;
}

/** The tower's pilot: given the tower's (delayed, noisy) observation, it commands the carriage and both arms. */
export interface TowerPilot {
  act(observation: readonly number[], P: CatchParams): readonly number[];
}

/**
 * The tower as SpaceX flies it, by rule: the carriage holds its catch position, and with the catch on, the arms
 * close once the booster's pins are close above their catch point; they stop against the booster's skin.
 */
export class ScriptedTower implements TowerPilot {
  constructor(
    /** Close once the pins are this near the catch point sideways... */
    readonly triggerRadius = 4.0,
    /** ...and this far above the rails, a few seconds before contact (RESEARCH.md §9). */
    readonly triggerHeight = 20.0,
  ) {}

  act(o: readonly number[], P: CatchParams): readonly number[] {
    const at = (name: (typeof TOWER_OBSERVATION)[number]) => o[TOWER_OBSERVATION.indexOf(name)] ?? 0;
    const sideways = Math.hypot(at("rel_x") * 50, at("rel_y") * 50);
    const above = at("rel_z") * 100;
    const close = at("go") > 0.5 && sideways < this.triggerRadius && above > 0 && above < this.triggerHeight;
    void P;
    return [clamp(-at("carriage"), -1, 1), close ? 1 : -1, close ? 1 : -1];
  }
}

/**
 * The tower as a trained network flies it (training/catch/tower.py, the pilot commanding the tower alone): its mean
 * command for the tower's observation, within the tower's -1..1.
 */
export class LearnedTower implements TowerPilot {
  constructor(readonly policy: Policy) {}

  act(o: readonly number[]): readonly number[] {
    return this.policy.act(o).action.map((a) => clamp(a, -1, 1));
  }
}

/** The tower's pilot as Test the model offers it: the learned one when there is one and it is chosen, else the rule. */
export class SwitchableTower implements TowerPilot {
  readonly scripted = new ScriptedTower();
  learned: LearnedTower | null = null;
  useLearned = true;

  get flying(): "learned" | "scripted" {
    return this.useLearned && this.learned ? "learned" : "scripted";
  }

  act(o: readonly number[], P: CatchParams): readonly number[] {
    return this.flying === "learned" && this.learned ? this.learned.act(o) : this.scripted.act(o, P);
  }
}

/**
 * A start on the real return, as training draws it (training/catch/env.py along_the_return): above the landing burn
 * (1.1 km) the booster falls at start_speed; inside it, it has already slowed, down to 20 m/s at 200 m; and the lower
 * it starts, the more of the divert from out east is behind it, down to the easiest starts' 10 m and 1 m/s.
 */
export function alongTheReturn(P: CatchParams): { altitude: number; speed: number; offset: number; lateral: number } {
  const altitude = P.start_altitude;
  const inBurn = clamp((altitude - 200) / (1100 - 200), 0, 1);
  const toGo = clamp((altitude - 200) / (5000 - 200), 0, 1);
  return {
    altitude,
    speed: Math.max(20 + (P.start_speed - 20) * inBurn, 0),
    offset: Math.max(toGo * P.start_offset, Math.min(P.start_offset, 10)),
    lateral: Math.max(toGo * P.start_lateral_speed, Math.min(P.start_lateral_speed, 1)),
  };
}

/** Height of the centre of mass above the base. */
export const comHeightOf = (s: Pick<CatchState, "propellant">, P: CatchParams): number => comHeight(P.dry_mass, s.propellant);

/** Pressure falls with the density (an isothermal atmosphere). */
export const ambientPressure = (z: number, P: CatchParams): number => (SEA_LEVEL_PRESSURE * airDensity(z, P)) / 1.225;

/** World position of a point given in the body frame from the centre of the base. */
export const bodyPoint = (s: Pick<CatchState, "pos" | "quat">, p: Vec3): Vec3 => add(s.pos, mv(quatToMat(s.quat), p));

/** World positions of the catch pins' tips. */
export const pinTips = (s: Pick<CatchState, "pos" | "quat">): Vec3[] =>
  PIN_AZIMUTHS.map((a) => bodyPoint(s, [PIN_REACH * Math.cos(a), PIN_REACH * Math.sin(a), PIN_HEIGHT]));

/** The pins' midpoint, on the axis at pin height: what is brought to the catch point. */
export const pinCentre = (s: Pick<CatchState, "pos" | "quat">): Vec3 => bodyPoint(s, [0, 0, PIN_HEIGHT]);

export const litIn = (s: Pick<CatchState, "lit">, ring: number): number => ENGINES.reduce((n, e, i) => n + (e.ring === ring ? s.lit[i]! : 0), 0);

/** The booster as probes for collisions: its axis as a 9 m tube, and the tips of its fins and pins. */
export function probes(s: Pick<CatchState, "pos" | "quat">): Probe[] {
  const axis = Array.from({ length: AXIS_PROBES }, (_, i): Probe => ({ p: bodyPoint(s, [0, 0, (LENGTH * i) / (AXIS_PROBES - 1)]), r: RADIUS }));
  const fins = FINS.geometry.azimuths.map((a): Probe => ({ p: bodyPoint(s, [(RADIUS + FIN_SPAN) * Math.cos(a), (RADIUS + FIN_SPAN) * Math.sin(a), FIN_HEIGHT]), r: 0 }));
  return [...axis, ...fins];
}

export class CatchSimulator implements Simulator<CatchState, CatchFrame, CatchParams> {
  readonly controlDt = CONTROL_DT;

  constructor(
    private readonly rng: Random = new StandardRandom(),
    readonly tower: Tower = new Tower(),
    readonly towerPilot: TowerPilot = new ScriptedTower(),
  ) {}

  reset(P: CatchParams): CatchState {
    const rng = this.rng;
    const start = alongTheReturn(P);
    const bearing = rad(P.start_bearing) + rng.gaussian() * 0.15;
    const offset = start.offset * (0.6 + 0.8 * rng.uniform());
    const heading = bearing + Math.PI + rng.gaussian() * 0.8; // coming back roughly towards the coast
    const tiltAxis: Vec3 = [rng.gaussian(), rng.gaussian(), 0];
    const ta = norm(tiltAxis) + 1e-9;
    const tilt = rad(P.start_tilt);
    // Upright, the pins (body x) must end up across the arms; this attempt starts turned some way off that.
    const roll = this.tower.pinHeading + (rng.uniform() < 0.5 ? -1 : 1) * rad(P.start_roll) * rng.uniform();
    const spinDir: Vec3 = [rng.gaussian(), rng.gaussian(), rng.gaussian()];
    const sn = norm(spinDir) + 1e-9;
    const misAngle = rng.uniform() * 6.283;
    const comAngle = rng.uniform() * 6.283;
    const dead = ENGINES.map(() => (rng.uniform() < P.relight_failure ? 1 : 0));
    const engineOutAt = rng.uniform() < P.engine_out_chance ? rng.uniform() * 40 : -1;
    const go = rng.uniform() < P.catch_abort_chance ? 0 : 1;
    const lean: Quat = [Math.cos(tilt / 2), (Math.sin(tilt / 2) * tiltAxis[0]) / ta, (Math.sin(tilt / 2) * tiltAxis[1]) / ta, 0];
    const yaw: Quat = [Math.cos(roll / 2), 0, 0, Math.sin(roll / 2)];
    const air = startAir(P, rng);
    const target = this.tower.catchPoint();
    return this.place(P, {
      pos: [target[0] + offset * Math.cos(bearing), target[1] + offset * Math.sin(bearing), start.altitude],
      vel: [start.lateral * Math.cos(heading), start.lateral * Math.sin(heading), -start.speed],
      quat: quatMul(lean, yaw),
      omega: mul(spinDir, rad(P.start_spin) / sn),
      ...air,
      propellant: P.propellant,
      misalign: [rad(P.thrust_misalignment) * Math.cos(misAngle), rad(P.thrust_misalignment) * Math.sin(misAngle)],
      comXY: [P.com_offset * Math.cos(comAngle), P.com_offset * Math.sin(comAngle)],
      micro: startMicroburst(P, rng),
      dead,
      engineOutAt,
      go,
      bias: [
        rng.gaussian() * rad(P.gyro_bias), rng.gaussian() * rad(P.gyro_bias), rng.gaussian() * rad(P.gyro_bias),
        rng.gaussian() * P.accel_bias, rng.gaussian() * P.accel_bias, rng.gaussian() * P.accel_bias,
      ],
    });
  }

  /**
   * An attempt from an exact state: what `reset` draws at random is given here, and anything left out is calm (no
   * gusts, no microburst, no misalignment, no failed engines, no sensor bias, the catch on, arms open, carriage at
   * its catch position). With the noise parameters at zero the attempt is fully determined, which the tests use.
   */
  place(P: CatchParams, at: Placement): CatchState {
    const ignitions = Math.round(P.max_ignitions);
    const s: CatchState = {
      t: 0,
      pos: [...at.pos],
      vel: [...at.vel],
      quat: [...at.quat],
      omega: [...(at.omega ?? [0, 0, 0])],
      propellant: at.propellant ?? P.propellant,
      throttle: 0,
      lit: ENGINES.map(() => 0),
      dead: at.dead ? [...at.dead] : ENGINES.map(() => 0),
      igniteTimer: [0, 0, 0],
      ignitionsLeft: RINGS.map((r) => (r.relight ? ignitions : 0)) as Three,
      gimbal: [0, 0, 0],
      fins: FINS.geometry.azimuths.map(() => 0),
      finCommand: [0, 0, 0],
      engineOutAt: at.engineOutAt ?? -1,
      gust: at.gust ?? [0, 0],
      turb: at.turb ?? [0, 0, 0],
      updraft: at.updraft ?? 0,
      micro: at.micro ?? [0, 0, 0],
      misalign: at.misalign ?? [0, 0],
      comXY: at.comXY ?? [0, 0],
      gpsOut: 0,
      gpsHold: [0, 0, 0],
      specificForce: [0, 0, 0],
      slosh: [0, 0, 0, 0, 0, 0, 0, 0],
      go: at.go ?? 1,
      carriage: at.carriage ?? 0,
      carriageRate: 0,
      armOpen: at.armOpen ? [...at.armOpen] : [1, 1],
      armRate: [0, 0],
      railLoad: [0, 0],
      contact: 0,
      outcome: Outcome.FLYING,
      bias: at.bias ?? [0, 0, 0, 0, 0, 0],
      buffer: [],
      towerBuffer: [],
    };
    s.gpsHold = this.relative(s);
    const obs = this.sense(s, P);
    s.buffer = Array.from({ length: BUFFER_SLOTS }, () => obs.slice());
    const towerObs = this.towerSense(s, P);
    s.towerBuffer = Array.from({ length: BUFFER_SLOTS }, () => towerObs.slice());
    return s;
  }

  firstObservation(s: CatchState): readonly number[] {
    return observe(s.buffer, 0);
  }

  /** What the tower's computer sees now, after its latency. */
  towerObservation(s: CatchState, P: CatchParams): readonly number[] {
    const delay = clamp(Math.round(P.tower_latency / CONTROL_DT), 0, LATENCY_SLOTS - 1);
    return observe(s.towerBuffer, delay);
  }

  outcome(s: CatchState): number {
    return s.outcome;
  }

  /** One 50 ms control step for both pilots. Returns the delayed observation the booster's flight computer sees next. */
  step(s: CatchState, action: readonly number[], P: CatchParams): readonly number[] {
    const towerAction = this.towerPilot.act(this.towerObservation(s, P), P);
    const cmd = this.decode(action, P);
    this.engineLogic(s, cmd, P, CONTROL_DT);
    this.towerLogic(s, towerAction, P, CONTROL_DT);
    advanceWeather(s, P, CONTROL_DT, this.rng);
    for (let i = 0; i < SUBSTEPS; i++) this.physicsStep(s, cmd, P);
    if (s.gpsOut > 0) {
      if (this.rng.uniform() < 0.5 * CONTROL_DT) s.gpsOut = 0;
    } else if (this.rng.uniform() < P.gps_dropout * CONTROL_DT) s.gpsOut = 1;
    if (!s.gpsOut) s.gpsHold = this.relative(s);
    s.outcome = this.judge(s, P);
    s.buffer.unshift(this.sense(s, P).map((x) => (Number.isFinite(x) ? x : 0)));
    s.buffer.length = BUFFER_SLOTS;
    s.towerBuffer.unshift(this.towerSense(s, P));
    s.towerBuffer.length = BUFFER_SLOTS;
    const delay = clamp(Math.round(P.sensor_latency / CONTROL_DT), 0, LATENCY_SLOTS - 1);
    return observe(s.buffer, delay);
  }

  frameOf(s: CatchState, P: CatchParams, action: readonly number[] | null, value: number, confidence: number): CatchFrame {
    void action;
    const wind = this.windAt(s, P);
    const lit = litIn(s, 0) + litIn(s, 1) + litIn(s, 2);
    const range = rad(P.gimbal_range);
    return {
      x: s.pos[0], y: s.pos[1], z: s.pos[2], qw: s.quat[0], qx: s.quat[1], qy: s.quat[2], qz: s.quat[3],
      vx: s.vel[0], vy: s.vel[1], vz: s.vel[2],
      thrust: lit > 0 ? s.throttle : 0, engine_on: lit > 0 ? 1 : 0, starting: s.igniteTimer.some((x) => x > 0) ? 1 : 0,
      gimbal_x: s.gimbal[0] / range, gimbal_y: s.gimbal[1] / range, gimbal_roll: s.gimbal[2] / (ROLL_GIMBAL_SHARE * range),
      fin_x: s.finCommand[0], fin_y: s.finCommand[1], fin_roll: s.finCommand[2], rcs_x: 0, rcs_y: 0, rcs_z: 0,
      fuel: s.propellant / Math.max(P.propellant, 1), wind_x: wind[0], wind_y: wind[1], wind_z: wind[2],
      contacts: s.contact > 0 ? 2 : 0, value, confidence, t: s.t, outcome: s.outcome, gps_out: s.gpsOut,
      centre_lit: litIn(s, 0), inner_lit: litIn(s, 1), outer_lit: litIn(s, 2), go: s.go, carriage: s.carriage,
      arm_a: s.armOpen[0], arm_b: s.armOpen[1], com_z: comHeightOf(s, P),
      ended: s.outcome !== Outcome.FLYING, index: Math.round(s.t / CONTROL_DT),
    };
  }

  /** The arms as they stand now. */
  arms(s: CatchState): Arms {
    return this.tower.arms(this.armState(s));
  }

  /** The wind on the booster, at its middle: the mean wind and gusts less what the tower's wake takes away. */
  windAt(s: CatchState, P: CatchParams): Vec3 {
    const mid = bodyPoint(s, [0, 0, LENGTH / 2]);
    const w = windAt(mid[2], s.t, s, P);
    const shade = 1 - P.tower_wake * this.tower.wakeShadow(mid, rad(P.wind_direction));
    return [w[0] * shade, w[1] * shade, w[2]];
  }

  // ---------------------------------------------------------------- the booster

  private decode(action: readonly number[], P: CatchParams): Command {
    const a = BOOSTER_ACTIONS.map((_, i) => clamp((action[i] ?? 0) + P.actuator_noise * this.rng.gaussian(), -1, 1));
    const low = P.min_throttle;
    const range = rad(P.gimbal_range);
    const finCommand: Three = [a[7]!, a[8]!, a[9]!];
    return {
      rings: [a[0]!, a[1]!, a[2]!],
      throttle: low + ((1 - low) * (a[3]! + 1)) / 2,
      gimbal: [a[4]! * range, a[5]! * range, a[6]! * ROLL_GIMBAL_SHARE * range],
      fins: FINS.mix(finCommand),
      finCommand,
    };
  }

  /**
   * The engines are commanded by ring, as Super Heavy's are flown: above +0.3 a ring is started, below -0.3 it is
   * shut down. A start needs a start left in that ring (Block 1's outer ring has none: it is spun up from the
   * ground), propellant settled at the bottom of the tanks (a push along the stage of at least ullage_min) and the
   * pins off the rails; it takes ignition_delay, and engines that failed to light stay dark. One engine may quit while
   * burning. An unsettled start is used up and lights nothing: the pumps would be fed gas.
   */
  private engineLogic(s: CatchState, cmd: Command, P: CatchParams, dt: number): void {
    const settled = s.specificForce[2] >= P.ullage_min;
    RINGS.forEach((ring, r) => {
      const running = litIn(s, r) > 0;
      const starting = s.igniteTimer[r]! > 0;
      const canStart = ring.relight && cmd.rings[r]! > 0.3 && !running && !starting && s.ignitionsLeft[r]! > 0 && s.propellant > 0 && s.contact === 0;
      if (canStart) {
        s.ignitionsLeft[r]! -= 1;
        if (settled) s.igniteTimer[r] = P.ignition_delay;
      }
      let timer = s.igniteTimer[r]!;
      const light = timer > 0 && timer - dt <= 1e-4;
      timer = light ? 0 : Math.max(timer - dt, 0); // no rounding crumbs: it lights once
      s.igniteTimer[r] = timer;
      if (light) {
        if (litIn(s, 0) + litIn(s, 1) + litIn(s, 2) === 0) s.throttle = P.min_throttle;
        ENGINES.forEach((e, i) => {
          if (e.ring === r && !s.dead[i]) s.lit[i] = 1;
        });
      }
      if (running && cmd.rings[r]! < -0.3) ENGINES.forEach((e, i) => e.ring === r && (s.lit[i] = 0));
    });
    if (s.engineOutAt >= 0 && s.t >= s.engineOutAt) {
      const burning = ENGINES.map((_, i) => i).filter((i) => s.lit[i]);
      if (burning.length > 0) {
        const i = burning[Math.min(Math.floor(this.rng.uniform() * burning.length), burning.length - 1)]!;
        s.lit[i] = 0;
        s.dead[i] = 1;
        s.engineOutAt = -1;
      }
    }
    if (s.propellant <= 0 || s.contact > 0) s.lit = s.lit.map(() => 0);
  }

  /**
   * The tower moves as its pilot commands, within its limits: the carriage at up to carriage_speed within its
   * travel, each arm across its full swing in arm_close_time. With the catch called off the arms stay open. A closing
   * arm stops where its bumpers first meet the booster's skin, anywhere in its depth.
   */
  private towerLogic(s: CatchState, action: readonly number[], P: CatchParams, dt: number): void {
    const a = TOWER_ACTIONS.map((_, i) => clamp((action[i] ?? 0) + P.tower_actuator_noise * this.rng.gaussian(), -1, 1));
    const [lo, hi] = this.tower.g.carriageRange;
    const carriage = clamp(s.carriage + a[0]! * P.carriage_speed * dt, lo, hi);
    s.carriageRate = (carriage - s.carriage) / dt;
    s.carriage = carriage;
    const up = col(quatToMat(s.quat), 2);
    const before: Vec2 = [s.armOpen[0], s.armOpen[1]];
    ([0, 1] as const).forEach((k) => {
      const wanted = s.go > 0 ? -a[k + 1]! : 1;
      const swing = dt / P.arm_close_time;
      const open = clamp(s.armOpen[k] + wanted * swing, this.tower.minOpen, 1);
      // An arm closing onto the booster stops at its skin; one the booster drifts against gives way, as fast as it
      // swings (the real arms adjust independently). A booster drifting into it faster presses into its steel.
      const clear = this.tower.bodyStall(s.pos, up, k, s.carriage, 1);
      s.armOpen[k] = Math.max(open, Math.min(clear, s.armOpen[k] + swing));
    });
    s.armRate = [(s.armOpen[0] - before[0]) / dt, (s.armOpen[1] - before[1]) / dt];
  }

  private armState(s: CatchState): ArmState {
    return { carriage: s.carriage, open: s.armOpen };
  }

  private physicsStep(s: CatchState, cmd: Command, P: CatchParams): void {
    const dt = PHYSICS_DT;
    const mass = P.dry_mass + s.propellant;
    const h = comHeightOf(s, P);
    const I = inertia(P.dry_mass, s.propellant);
    const rot = quatToMat(s.quat);
    const g = P.gravity;
    const [cx, cy] = s.comXY;

    s.throttle += (cmd.throttle - s.throttle) * (1 - Math.exp(-dt / P.throttle_lag));
    const maxStep = rad(P.gimbal_rate) * dt;
    s.gimbal = s.gimbal.map((x, i) => x + clamp(cmd.gimbal[i]! - x, -maxStep, maxStep)) as Three;
    s.fins = s.fins.map((x, i) => x + (cmd.fins[i]! - x) * (1 - Math.exp(-dt * P.fin_rate)));
    s.finCommand = cmd.finCommand;

    let force: Vec3 = [0, 0, -mass * g];
    let torque: Vec3 = [0, 0, 0];

    // Each burning engine pushes from its place in the base along its own direction: the gimballed ones deflected
    // together in pitch and yaw and tilted around the body for roll; the outer ring straight.
    const noise = 1 + P.thrust_noise * this.rng.gaussian();
    const perEngine = (s.propellant > 0 ? 1 : 0) * noise * engineThrust(s.throttle, ambientPressure(s.pos[2], P), P.max_thrust);
    let thrust = 0;
    let burning = 0;
    ENGINES.forEach((e, i) => {
      if (!s.lit[i]) return;
      const roll = e.gimballed ? Math.tan(s.gimbal[2]) : 0;
      const d: Vec3 = e.gimballed
        ? [Math.tan(s.gimbal[0]) + roll * e.tangent[0] + s.misalign[0], Math.tan(s.gimbal[1]) + roll * e.tangent[1] + s.misalign[1], 1]
        : [s.misalign[0], s.misalign[1], 1];
      const f = mul(d, perEngine / norm(d));
      force = add(force, mv(rot, f));
      torque = add(torque, cross([e.position[0] - cx, e.position[1] - cy, -h], f));
      thrust += perEngine;
      burning += 1;
    });
    const burnt = Math.min(burning * engineFlow(s.throttle, P.max_thrust, P.isp) * dt, s.propellant);

    const vAirB = mtv(rot, sub(s.vel, this.windAt(s, P)));
    const air = airDensity(s.pos[2], P);
    const sound = speedOfSound(s.pos[2]);
    const aero = BODY.loads({ vAir: vAirB, omega: s.omega, air, sound, fins: [0, 0], legs: 0, thrust, h, comXY: s.comXY }, P);
    force = add(force, mv(rot, aero.drag));
    torque = add(torque, aero.dragTorque);
    const fins = FINS.loads({ vAir: vAirB, omega: s.omega, air, sound, deflections: s.fins, h, comXY: s.comXY }, P);
    force = add(force, mv(rot, fins.force));
    torque = add(torque, fins.torque);

    // Propellant slosh in each tank: a damped spring-mass driven by the stage's sideways acceleration, with the
    // share, frequency and height of a cylinder's first slosh mode for the puddle as it is now.
    const settling = Math.max(s.specificForce[2], 0.5);
    const zeta = P.slosh_damping;
    let sloshMass = 0;
    const slosh = [...s.slosh] as Slosh;
    puddles(s.propellant).forEach((p, k) => {
      const mode = sloshMode(p, settling);
      const w = mode.omega;
      const m = mode.share * p.mass;
      const o = 4 * k;
      const acc: Vec2 = [
        -(w * w) * slosh[o]! - 2 * zeta * w * slosh[o + 2]! - s.specificForce[0],
        -(w * w) * slosh[o + 1]! - 2 * zeta * w * slosh[o + 3]! - s.specificForce[1],
      ];
      const vel: Vec2 = [slosh[o + 2]! + acc[0] * dt, slosh[o + 3]! + acc[1] * dt];
      const pos: Vec2 = [clamp(slosh[o]! + vel[0] * dt, -0.9 * RADIUS, 0.9 * RADIUS), clamp(slosh[o + 1]! + vel[1] * dt, -0.9 * RADIUS, 0.9 * RADIUS)];
      const f: Vec3 = [m * (w * w * pos[0] + 2 * zeta * w * vel[0]), m * (w * w * pos[1] + 2 * zeta * w * vel[1]), 0];
      force = add(force, mv(rot, f));
      torque = add(torque, cross([-cx, -cy, mode.height - h], f));
      [slosh[o], slosh[o + 1], slosh[o + 2], slosh[o + 3]] = [pos[0], pos[1], vel[0], vel[1]];
      sloshMass += m;
    });
    s.slosh = slosh;

    // Sideways, the sloshing liquid is carried by its springs, not rigidly; along the axis everything moves together.
    const pushed = mtv(rot, add(force, [0, 0, mass * g]));
    const specific: Vec3 = [pushed[0] / (mass - sloshMass), pushed[1] / (mass - sloshMass), pushed[2] / mass];
    const acc = add([0, 0, -g], mv(rot, specific));
    s.vel = add(s.vel, mul(acc, dt));
    s.pos = add(s.pos, mul(s.vel, dt));
    // The torques, then the gyroscopic coupling exactly: for a booster symmetric about its axis, the pitch and yaw
    // rates turn about that axis at (I_axial - I_lateral) / I_lateral times the roll rate. A plain explicit step
    // overshoots that turn and grows the wobble at high roll rates, until the numbers overflow.
    const w: Vec3 = [s.omega[0] + (torque[0] / I[0]) * dt, s.omega[1] + (torque[1] / I[1]) * dt, s.omega[2] + (torque[2] / I[2]) * dt];
    const turn = ((I[2] - I[0]) / I[0]) * s.omega[2] * dt;
    s.omega = [Math.cos(turn) * w[0] - Math.sin(turn) * w[1], Math.sin(turn) * w[0] + Math.cos(turn) * w[1], w[2]];
    const dq = quatMul(s.quat, [0, s.omega[0], s.omega[1], s.omega[2]]);
    const q: Quat = [s.quat[0] + 0.5 * dq[0] * dt, s.quat[1] + 0.5 * dq[1] * dt, s.quat[2] + 0.5 * dq[2] * dt, s.quat[3] + 0.5 * dq[3] * dt];
    const qn = Math.hypot(q[0], q[1], q[2], q[3]);
    s.quat = [q[0] / qn, q[1] / qn, q[2] / qn, q[3] / qn];
    s.t = Math.round((s.t + dt) / dt) * dt;
    s.propellant -= burnt;
    s.specificForce = specific;
  }

  // ---------------------------------------------------------------- what the two computers see

  /** The pins' midpoint relative to the catch point at the carriage's present height. */
  private relative(s: CatchState): Vec3 {
    return sub(pinCentre(s), this.tower.catchPoint(s.carriage));
  }

  /** The booster's flight computer: its navigation, its engines and fins, and what the tower tells it. */
  private sense(s: CatchState, P: CatchParams): number[] {
    const rng = this.rng;
    const rain = P.rain;
    const rot = quatToMat(s.quat);
    const held = s.gpsOut > 0 ? s.gpsHold : this.relative(s);
    const rel = held.map((x) => x + P.gps_noise * (1 + 2 * rain) * rng.gaussian()) as Vec3;
    const v = s.vel.map((x) => x + P.velocity_noise * (1 + rain) * rng.gaussian()) as Vec3;
    const att = () => rad(P.attitude_noise) * rng.gaussian();
    const mass = P.dry_mass + s.propellant;
    const range = rad(P.gimbal_range);
    const obs = [
      clamp(rel[0] / 1000, -5, 5), clamp(rel[1] / 1000, -5, 5), clamp(rel[2] / 3000, -5, 5),
      clamp(rel[0] / 20, -3, 3), clamp(rel[1] / 20, -3, 3), clamp(rel[2] / 20, -3, 3),
      v[0] / 50, v[1] / 50, v[2] / 200,
      clamp(v[0] / 5, -3, 3), clamp(v[1] / 5, -3, 3), clamp(v[2] / 5, -3, 3),
      rot[0][2] + att(), rot[1][2] + att(), rot[2][2] + att(),
      rot[0][0] + att(), rot[1][0] + att(), rot[2][0] + att(),
      (s.omega[0] + s.bias[0]) * 2, (s.omega[1] + s.bias[1]) * 2, (s.omega[2] + s.bias[2]) * 2,
      (s.specificForce[0] + s.bias[3]) / 20, (s.specificForce[1] + s.bias[4]) / 20, (s.specificForce[2] + s.bias[5]) / 20,
      s.propellant / 100000, s.throttle,
      litIn(s, 0) / RINGS[0]!.count, litIn(s, 1) / RINGS[1]!.count, litIn(s, 2) / RINGS[2]!.count,
      s.igniteTimer[0] > 0 ? 1 : 0, s.igniteTimer[1] > 0 ? 1 : 0, s.igniteTimer[2] > 0 ? 1 : 0,
      Math.min(s.ignitionsLeft[0], 3) / 3, Math.min(s.ignitionsLeft[1], 3) / 3, Math.min(s.ignitionsLeft[2], 3) / 3,
      s.gimbal[0] / range, s.gimbal[1] / range, s.gimbal[2] / (ROLL_GIMBAL_SHARE * range),
      s.finCommand[0], s.finCommand[1], s.finCommand[2],
      s.t / MAX_TIME, P.min_throttle, (13 * P.max_thrust) / (mass * P.gravity) / 10, P.gravity / 10,
      ...this.towerState(s),
    ];
    return obs;
  }

  /** The tower's computer: its tracking of the booster (noisy, without the booster's own sensors), and itself. */
  private towerSense(s: CatchState, P: CatchParams): number[] {
    const rng = this.rng;
    const rot = quatToMat(s.quat);
    const rel = this.relative(s).map((x) => x + P.tower_sensor_noise * rng.gaussian()) as Vec3;
    const v = s.vel.map((x) => x + P.tower_sensor_noise * rng.gaussian()) as Vec3;
    return [
      clamp(rel[0] / 50, -5, 5), clamp(rel[1] / 50, -5, 5), clamp(rel[2] / 100, -5, 5),
      clamp(rel[0] / 5, -3, 3), clamp(rel[1] / 5, -3, 3), clamp(rel[2] / 5, -3, 3),
      v[0] / 50, v[1] / 50, v[2] / 200,
      clamp(v[0] / 5, -3, 3), clamp(v[1] / 5, -3, 3), clamp(v[2] / 5, -3, 3),
      rot[0][2], rot[1][2], rot[2][2], rot[0][0], rot[1][0], rot[2][0],
      s.omega[0] * 2, s.omega[1] * 2, s.omega[2] * 2,
      litIn(s, 0) / RINGS[0]!.count, litIn(s, 1) / RINGS[1]!.count, litIn(s, 2) / RINGS[2]!.count, s.throttle,
      s.t / MAX_TIME,
      ...this.towerState(s),
    ];
  }

  /** The tower as both computers know it: go, both arms, the carriage, the rails' loads. */
  private towerState(s: CatchState): number[] {
    return [s.go, s.armOpen[0], s.armOpen[1], s.armRate[0], s.armRate[1], s.carriage / 10, s.carriageRate, s.railLoad[0], s.railLoad[1]];
  }

  // ---------------------------------------------------------------- the judge

  private judge(s: CatchState, P: CatchParams): number {
    const rot = quatToMat(s.quat);
    const tilt = Math.acos(clamp(col(rot, 2)[2], -1, 1));
    const rel = this.relative(s);
    const arms = this.arms(s);
    const parts = probes(s);
    let o: number = Outcome.FLYING;
    if (s.t >= MAX_TIME - 1e-3) o = Outcome.TIMEOUT;
    if (Math.hypot(rel[0], rel[1]) > 12000 || rel[2] > 12000 || tilt > 1.2 || norm(s.omega) > MAX_SPIN) o = Outcome.LOST;
    // A state the numbers can no longer describe (it never should be) ends the attempt as lost.
    if (![...s.pos, ...s.vel, ...s.quat, ...s.omega, ...s.slosh].every(Number.isFinite)) return Outcome.LOST;
    for (const probe of parts) {
      const where = this.tower.terrainAt(probe);
      if (where === "air") continue;
      // On the ground: set down when it came down soft and upright at the abort site, else a crash.
      const soft = norm(s.vel) <= P.set_down_speed && tilt <= rad(10) && this.tower.atAbortSite(probe.p);
      o = where === "mount" ? Outcome.MOUNT : soft ? Outcome.SET_DOWN : Outcome.GROUND;
      break;
    }
    const pins = pinTips(s);
    const struck =
      // The arms' bumpers give a little before the skin meets their steel.
      parts.some((p) => this.tower.touchesTower(p) || arms.poses.some((pose) => this.tower.touchesArm({ p: p.p, r: Math.max(p.r - this.tower.g.bumperTravel, 0) }, pose, arms.railTop))) ||
      pins.some((p) => this.tower.touchesTower({ p, r: 0 }) || arms.poses.some((pose) => this.tower.touchesArm({ p, r: 0 }, pose, arms.railTop - CONTACT_BAND)));
    if (struck) o = Outcome.STRUCK;
    // The moment of the catch: a pin over a rail comes down onto its top. The engines are cut at contact, as on
    // every catch; then it is judged on how it arrived.
    const onRail = pins.map((p) => p[2] <= arms.railTop && p[2] > arms.railTop - CONTACT_BAND && arms.poses.some((pose) => this.tower.overRail(p, pose)));
    if (onRail.some(Boolean)) {
      s.contact = 1;
      s.lit = s.lit.map(() => 0);
      const sink = -s.vel[2];
      const drift = Math.hypot(s.vel[0], s.vel[1]);
      const up = col(rot, 2);
      const held = ([0, 1] as const).every((k) => s.armOpen[k] <= this.tower.bodyStall(s.pos, up, k, s.carriage, 1) + 0.02);
      const steady = sink <= P.catch_sink_speed && drift <= P.catch_drift_speed && tilt <= rad(P.catch_tilt) && norm(s.omega) <= rad(P.catch_rate);
      if (sink > P.pin_crush_speed) o = Outcome.CRUSHED;
      else o = onRail.every(Boolean) && steady && held ? Outcome.CAUGHT : Outcome.SLID;
    }
    return o;
  }
}
