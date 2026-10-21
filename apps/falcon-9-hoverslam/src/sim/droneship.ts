// The Falcon 9 droneship landing, simulated in the browser: a line-by-line TypeScript port of
// training/rocket/physics.py and training/rocket/env.py, so a trained policy can fly live while the world
// changes under it. Keep the two in step; tests/droneship.test.ts checks the port against recorded flights.

import {
  Aerodynamics, add, advanceWeather, airDensity, clamp, col, cross, dot, FLYING, mtv, mul, mv, norm, quatMul, quatToMat, rad, speedOfSound, startAir,
  startMicroburst, StandardRandom, sub, windAt,
  type CoreFrame, type Mat3, type Quat, type Random, type Simulator, type Vec2, type Vec3, type WeatherState,
} from "@rud/sim";
import type { DroneshipParams } from "./params";

export const LENGTH = 47.7;
export const RADIUS = 1.83;
export const LEG_SPAN = 9.0;
export const FOOT_DROP = 1.2;
export const DECK_HEIGHT = 3.0;
export const SHIP_LENGTH_FACTOR = 1.75;
const G0 = 9.80665;
const PROPELLANT_HEIGHT = 13.8;
/** The dry stage as a thin-walled tube plus the engine section at its base, as in physics.py. */
const ENGINE_SECTION_HEIGHT = 1.0;
const ENGINE_RING_RADIUS = 1.2;
const ENGINE_EXIT_AREA = 0.65;
const SEA_LEVEL_PRESSURE = 101325;
const SLOSH_PIVOT = 18.0;
const SLOSH_LENGTH = 1.0;
const PHYSICS_DT = 0.01;
const SUBSTEPS = 5;
export const MAX_TIME = 60.0;
/** The flight computer only lets the legs out below this dynamic pressure, kPa: the weakest legs' limit. */
export const LEG_INTERLOCK_Q = 7.0;
/** Spinning faster than this (rad/s, about 570 deg/s) a real stage breaks up: the attempt is lost. */
export const MAX_SPIN = 10.0;
const LATENCY_SLOTS = 5;
/** The pilot sees the latest frame and those 0.25, 0.5 and 1 s before it, each as late as the sensors deliver it, as
 * training/rocket/env.py's HISTORY. */
export const HISTORY = [0, 5, 10, 20] as const;
const BUFFER_SLOTS = LATENCY_SLOTS + Math.max(...HISTORY);
const observe = (buffer: readonly number[][], delay: number): number[] => HISTORY.flatMap((lag) => buffer[delay + lag] ?? []);
export const CONTROL_DT = PHYSICS_DT * SUBSTEPS;
/** The booster as the air sees it. */
export const BODY = new Aerodynamics({
  length: LENGTH, axialArea: 12.0, lateralArea: LENGTH * 2 * RADIUS, crossflowDrag: 1.2, crossflowFactor: 0.68, baseArea: Math.PI * RADIUS ** 2,
  finArea: 6.0, finDrop: 1, finMaxDeflection: rad(20), finStallFalloff: rad(4), finDragArea: 3.0, finInducedDrag: 1.0,
  legDragArea: 4.0, plumeShield: 0.8, plumeThrustScale: 0.5,
});
const FEET: readonly Vec2[] = [[LEG_SPAN, 0], [-LEG_SPAN, 0], [0, LEG_SPAN], [0, -LEG_SPAN]];
/** The feet in order around the stage, anticlockwise seen from above. */
const FOOT_RING = [0, 2, 1, 3] as const;

export const Outcome = { FLYING, LANDED: 1, CRASHED: 2, TIPPED: 3, SPLASHED: 4, LOST: 5, TIMEOUT: 6 } as const;
export const OUTCOME_NAMES = ["flying", "landed", "crashed", "tipped", "splashed", "lost", "timeout"] as const;
export type OutcomeName = (typeof OUTCOME_NAMES)[number];

type Six = [number, number, number, number, number, number];
type Four = [number, number, number, number];

export interface DroneshipState extends WeatherState {
  t: number;
  pos: Vec3;
  vel: Vec3;
  quat: Quat;
  omega: Vec3;
  fuel: number;
  rcsGas: number;
  throttle: number;
  engineOn: number;
  igniteTimer: number;
  ignitionsLeft: number;
  gimbal: Vec2;
  fins: Vec2;
  /** Four wave-train phases, then two for the ship's station keeping. */
  phases: Six;
  driftDir: number;
  misalign: Vec2;
  comXY: Vec2;
  gpsOut: number;
  gpsHold: Vec3;
  specificForce: Vec3;
  contacts: number;
  touched: number;
  impact: number;
  /** Fastest a foot has slid across the deck while pressing into it, m/s. */
  sideImpact: number;
  /** Lean against the deck when the legs first touched, rad. */
  touchTilt: number;
  settle: number;
  outcome: number;
  /** Propellant slosh: position x, y and velocity x, y. */
  slosh: Four;
  /** Barge heave, roll and pitch, each with its rate. */
  ship: Six;
  /** How far the landing legs are deployed, 0..1; they take load only at 1. */
  legs: number;
  /** 1 once deployment has been commanded (it cannot be undone). */
  legsCmd: number;
  /** 1 once the airflow has torn the legs off, out above leg_max_q. */
  legsBroken: number;
  /** This attempt's gyro (rad/s) and accelerometer (m/s²) biases. */
  bias: Six;
  /** The last few observations, newest first: sensor latency reads an older one. */
  buffer: number[][];
}

/** A recorded or simulated droneship frame: the core fields plus the ship and the sea. */
export interface DroneshipFrame extends CoreFrame {
  deck_x: number;
  deck_y: number;
  deck_z: number;
  deck_roll: number;
  deck_pitch: number;
  com_z?: number;
  phase0?: number;
  phase1?: number;
  phase2?: number;
  phase3?: number;
  slosh_x?: number;
  slosh_y?: number;
  /** How far the legs are deployed, 0..1. */
  legs?: number;
}

interface WaveTrain {
  amp: number;
  k: number;
  omega: number;
  heading: number;
}

export interface Deck {
  centre: Vec3;
  velocity: Vec3;
  rotation: Mat3;
  angular: Vec3;
  roll: number;
  pitch: number;
  halfLength: number;
  halfWidth: number;
}

/** Where and how an attempt starts; see DroneshipSimulator.place. */
export interface Placement extends Partial<WeatherState> {
  pos: Vec3;
  vel: Vec3;
  /** Attitude, upright when (1, 0, 0, 0). */
  quat: Quat;
  omega?: Vec3;
  /** Propellant at the start, kg; a full load when left out. */
  fuel?: number;
  phases?: Six;
  driftDir?: number;
  misalign?: Vec2;
  comXY?: Vec2;
  /** Legs deployed, 0..1; stowed when left out. */
  legs?: number;
  bias?: Six;
}

interface Command {
  throttle: number;
  gimbal: Vec2;
  fins: Vec2;
  rcs: Vec3;
}

/** What the flight computer and the recordings see of the legs: deployed share, or -1 once torn off. */
export const legsSeen = (s: Pick<DroneshipState, "legs" | "legsBroken">): number => (s.legsBroken > 0 ? -1 : s.legs);

/** Height of the centre of mass above the base, which falls as the propellant burns. */
export const comHeightOf = (s: Pick<DroneshipState, "fuel">, P: DroneshipParams): number =>
  (P.dry_mass * P.com_height + s.fuel * PROPELLANT_HEIGHT) / (P.dry_mass + s.fuel);

// ------------------------------------------------------------------ the engine and the stage

/** Pressure falls with the density (an isothermal atmosphere). */
export const ambientPressure = (z: number, P: DroneshipParams): number => (SEA_LEVEL_PRESSURE * airDensity(z, P)) / 1.225;

/**
 * Thrust at a throttle setting and ambient pressure: the vacuum thrust less the air pushing on the nozzle exit,
 * so max_thrust at sea level and full throttle, more in thin air, relatively less throttled down.
 */
export function engineThrust(throttle: number, ambient: number, P: DroneshipParams): number {
  const vacuum = P.max_thrust + SEA_LEVEL_PRESSURE * ENGINE_EXIT_AREA;
  return Math.max(throttle * vacuum - ambient * ENGINE_EXIT_AREA, 0);
}

/** Propellant flow, kg/s: set by the throttle alone; isp is the sea-level figure at full thrust. */
export const massFlow = (throttle: number, P: DroneshipParams): number => (throttle * P.max_thrust) / (P.isp * G0);

/**
 * Principal moments of inertia about the centre of mass (pitch, yaw, roll). The dry stage is a thin-walled tube
 * plus the engine section at its base; the propellant is a point mass in pitch and yaw, and in roll the liquid
 * barely turns with the tank.
 */
export function inertiaOf(s: Pick<DroneshipState, "fuel">, P: DroneshipParams): Vec3 {
  const dry = P.dry_mass;
  const c = P.com_height;
  const h = comHeightOf(s, P);
  const engines = (dry * (LENGTH / 2 - c)) / (LENGTH / 2 - ENGINE_SECTION_HEIGHT);
  const tube = dry - engines;
  const iLat =
    tube * (RADIUS ** 2 / 2 + LENGTH ** 2 / 12 + (LENGTH / 2 - h) ** 2) + engines * (ENGINE_SECTION_HEIGHT - h) ** 2 + s.fuel * (PROPELLANT_HEIGHT - h) ** 2;
  const iAx = tube * RADIUS ** 2 + engines * ENGINE_RING_RADIUS ** 2;
  return [iLat, iLat, iAx];
}

// ------------------------------------------------------------------ the sea

/** Four deep-water wave trains (omega² = g k): three of wind sea around the wave direction, one swell. */
export function waveTrains(P: DroneshipParams): WaveTrain[] {
  const waveH = P.wave_height;
  const swellH = P.swell_height;
  const T = P.wave_period;
  const amp = [0.35 * waveH, 0.2 * waveH, 0.15 * waveH, 0.4 * swellH];
  const periods = [T, 0.77 * T, 1.25 * T, P.swell_period];
  const heading = [0, 0.4, -0.5, 0.6].map((d) => rad(P.wave_direction) + d);
  return amp.map((a, i) => {
    const omega = (2 * Math.PI) / periods[i]!;
    return { amp: a, k: (omega * omega) / 9.81, omega, heading: heading[i]! };
  });
}

export function seaLevel(x: number, y: number, t: number, s: DroneshipState, P: DroneshipParams): number {
  let z = 0;
  waveTrains(P).forEach((w, i) => {
    z += w.amp * Math.cos(w.k * (x * Math.cos(w.heading) + y * Math.sin(w.heading)) - w.omega * t + s.phases[i]!);
  });
  return z;
}

function shipXY(t: number, s: DroneshipState, P: DroneshipParams): { xy: Vec2; vxy: Vec2 } {
  const fa = s.phases[4];
  const fb = s.phases[5];
  const W = P.ship_station_error;
  const wa = (2 * Math.PI) / 47;
  const wb = (2 * Math.PI) / 61;
  const drift: Vec2 = [P.ship_drift * Math.cos(s.driftDir), P.ship_drift * Math.sin(s.driftDir)];
  return {
    xy: [drift[0] * t + W * Math.sin(wa * t + fa), drift[1] * t + W * Math.sin(wb * t + fb)],
    vxy: [drift[0] + W * wa * Math.cos(wa * t + fa), drift[1] + W * wb * Math.cos(wb * t + fb)],
  };
}

/** The heave, roll and pitch the water under the hull pushes the barge towards. */
function shipForcing(t: number, s: DroneshipState, P: DroneshipParams): Vec3 {
  const { xy } = shipXY(t, s, P);
  const hw = P.deck_half_width;
  const hl = SHIP_LENGTH_FACTOR * hw;
  const level = (dx: number, dy: number) => seaLevel(xy[0] + dx, xy[1] + dy, t, s, P);
  const bow = level(hl, 0);
  const stern = level(-hl, 0);
  const port = level(0, hw);
  const starboard = level(0, -hw);
  return [(level(0, 0) + bow + stern + port + starboard) / 5, Math.atan((port - starboard) / (2 * hw)), Math.atan((stern - bow) / (2 * hl))];
}

function shipAtRest(t: number, s: DroneshipState, P: DroneshipParams): Six {
  const [h, r, p] = shipForcing(t, s, P);
  return [h, 0, r, 0, p, 0];
}

function advanceShip(s: DroneshipState, P: DroneshipParams, dt: number): void {
  const target = shipForcing(s.t, s, P);
  const zeta = P.ship_damping;
  const wh = (2 * Math.PI) / P.ship_heave_period;
  const wr = (2 * Math.PI) / P.ship_roll_period;
  const omegas = [wh, wr, wh * 1.1];
  for (let i = 0; i < 3; i++) {
    const pos = s.ship[2 * i]!;
    const rate = s.ship[2 * i + 1]!;
    const acc = -(omegas[i]! ** 2) * (pos - target[i]!) - 2 * zeta * omegas[i]! * rate;
    const newRate = rate + acc * dt;
    s.ship[2 * i + 1] = newRate;
    s.ship[2 * i] = pos + newRate * dt;
  }
}

export function deckAt(t: number, s: DroneshipState, P: DroneshipParams): Deck {
  const { xy, vxy } = shipXY(t, s, P);
  const [heave, heaveRate, roll, rollRate, pitch, pitchRate] = s.ship;
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const rotation: Mat3 = [
    // ry @ rx
    [cp, sp * sr, sp * cr],
    [0, cr, -sr],
    [-sp, cp * sr, cp * cr],
  ];
  return {
    centre: [xy[0], xy[1], DECK_HEIGHT + heave],
    velocity: [vxy[0], vxy[1], heaveRate],
    rotation,
    // Of rotation = Ry(pitch) Rx(roll): the pitch rate about y plus the roll rate about the pitched x axis.
    angular: [rollRate * cp, pitchRate, -rollRate * sp],
    roll,
    pitch,
    halfLength: SHIP_LENGTH_FACTOR * P.deck_half_width,
    halfWidth: P.deck_half_width,
  };
}

// ------------------------------------------------------------------ the simulator

export class DroneshipSimulator implements Simulator<DroneshipState, DroneshipFrame, DroneshipParams> {
  readonly controlDt = CONTROL_DT;

  constructor(private readonly rng: Random = new StandardRandom()) {}

  reset(P: DroneshipParams): DroneshipState {
    const rng = this.rng;
    const angle = rng.uniform() * 2 * Math.PI;
    const h = (P.dry_mass * P.com_height + P.fuel_mass * PROPELLANT_HEIGHT) / (P.dry_mass + P.fuel_mass);
    const heading = angle + Math.PI + rng.gaussian() * 0.8;
    const tiltAxis: Vec3 = [rng.gaussian(), rng.gaussian(), 0];
    const ta = norm(tiltAxis) + 1e-9;
    const tilt = rad(P.start_tilt);
    const spinDir: Vec3 = [rng.gaussian(), rng.gaussian(), rng.gaussian()];
    const sn = norm(spinDir) + 1e-9;
    const misAngle = rng.uniform() * 6.283;
    const comAngle = rng.uniform() * 6.283;
    // The same order of random draws as the original, field by field.
    const pos: Vec3 = [P.start_offset * Math.cos(angle), P.start_offset * Math.sin(angle), DECK_HEIGHT + P.start_altitude + h + FOOT_DROP];
    const vel: Vec3 = [P.start_lateral_speed * Math.cos(heading), P.start_lateral_speed * Math.sin(heading), -P.start_speed];
    const quat: Quat = [Math.cos(tilt / 2), (Math.sin(tilt / 2) * tiltAxis[0]) / ta, (Math.sin(tilt / 2) * tiltAxis[1]) / ta, 0];
    const air = startAir(P, rng);
    const phases: Six = [rng.uniform() * 6.283, rng.uniform() * 6.283, rng.uniform() * 6.283, rng.uniform() * 6.283, rng.uniform() * 6.283, rng.uniform() * 6.283];
    const driftDir = rng.uniform() * 6.283;
    return this.place(P, {
      pos,
      vel,
      quat,
      omega: mul(spinDir, rad(P.start_spin) / sn),
      ...air,
      phases,
      driftDir,
      misalign: [rad(P.thrust_misalignment) * Math.cos(misAngle), rad(P.thrust_misalignment) * Math.sin(misAngle)],
      comXY: [P.com_offset * Math.cos(comAngle), P.com_offset * Math.sin(comAngle)],
      micro: startMicroburst(P, rng),
      // This flight's sensor biases: rate gyros, then accelerometers.
      bias: [
        rng.gaussian() * rad(P.gyro_bias), rng.gaussian() * rad(P.gyro_bias), rng.gaussian() * rad(P.gyro_bias),
        rng.gaussian() * P.accel_bias, rng.gaussian() * P.accel_bias, rng.gaussian() * P.accel_bias,
      ],
    });
  }

  /**
   * An attempt from an exact state: what `reset` draws at random is given here, and anything left out is
   * calm (no gusts, no microburst, no misalignment, no sensor bias, the ship's phases at zero; legs stowed). With the noise
   * parameters at zero the attempt is fully determined, which is what the tests use.
   */
  place(P: DroneshipParams, at: Placement): DroneshipState {
    const s: DroneshipState = {
      t: 0,
      pos: [...at.pos],
      vel: [...at.vel],
      quat: [...at.quat],
      omega: [...(at.omega ?? [0, 0, 0])],
      fuel: at.fuel ?? P.fuel_mass,
      rcsGas: P.rcs_gas,
      throttle: 0,
      engineOn: 0,
      igniteTimer: 0,
      ignitionsLeft: Math.round(P.max_ignitions),
      gimbal: [0, 0],
      fins: [0, 0],
      gust: at.gust ?? [0, 0],
      turb: at.turb ?? [0, 0, 0],
      updraft: at.updraft ?? 0,
      phases: at.phases ?? [0, 0, 0, 0, 0, 0],
      driftDir: at.driftDir ?? 0,
      misalign: at.misalign ?? [0, 0],
      comXY: at.comXY ?? [0, 0],
      micro: at.micro ?? [0, 0, 0],
      gpsOut: 0,
      gpsHold: [0, 0, 0],
      specificForce: [0, 0, 0],
      contacts: 0,
      touched: 0,
      impact: 0,
      sideImpact: 0,
      touchTilt: 0,
      settle: 0,
      outcome: Outcome.FLYING,
      slosh: [0, 0, 0, 0],
      ship: [0, 0, 0, 0, 0, 0],
      legs: at.legs ?? 0,
      legsCmd: (at.legs ?? 0) > 0 ? 1 : 0,
      legsBroken: 0,
      bias: at.bias ?? [0, 0, 0, 0, 0, 0],
      buffer: [],
    };
    s.ship = shipAtRest(0, s, P);
    s.gpsHold = sub(s.pos, deckAt(0, s, P).centre);
    const obs = this.sense(s, P);
    s.buffer = Array.from({ length: BUFFER_SLOTS }, () => obs.slice());
    return s;
  }

  firstObservation(s: DroneshipState): readonly number[] {
    return observe(s.buffer, 0);
  }

  outcome(s: DroneshipState): number {
    return s.outcome;
  }

  /** One 50 ms control step. Returns the delayed observation the flight computer sees next. */
  step(s: DroneshipState, action: readonly number[], P: DroneshipParams): readonly number[] {
    const cmd = this.decode(action, P);
    this.engineLogic(s, action, P, CONTROL_DT);
    this.legLogic(s, action, P, CONTROL_DT);
    advanceWeather(s, P, CONTROL_DT, this.rng);
    for (let i = 0; i < SUBSTEPS; i++) this.physicsStep(s, cmd, P);
    if (s.gpsOut > 0) {
      if (this.rng.uniform() < 0.5 * CONTROL_DT) s.gpsOut = 0;
    } else if (this.rng.uniform() < P.gps_dropout * CONTROL_DT) s.gpsOut = 1;
    if (!s.gpsOut) s.gpsHold = sub(s.pos, deckAt(s.t, s, P).centre);
    s.outcome = this.judge(s, P);
    s.buffer.unshift(this.sense(s, P).map((x) => (Number.isFinite(x) ? x : 0)));
    s.buffer.length = BUFFER_SLOTS;
    const delay = clamp(Math.round(P.sensor_latency / CONTROL_DT), 0, LATENCY_SLOTS - 1);
    return observe(s.buffer, delay);
  }

  /** A frame in the same shape as a recorded one, for the renderer and HUD. */
  frameOf(s: DroneshipState, P: DroneshipParams, action: readonly number[] | null, value: number, confidence: number): DroneshipFrame {
    const deck = deckAt(s.t, s, P);
    const wind = windAt(s.pos[2], s.t, s, P);
    const a = action ?? [0, 0, 0, 0, 0, 0, 0, 0, 0];
    const gas = s.rcsGas > 0 ? 1 : 0;
    return {
      x: s.pos[0], y: s.pos[1], z: s.pos[2], qw: s.quat[0], qx: s.quat[1], qy: s.quat[2], qz: s.quat[3],
      vx: s.vel[0], vy: s.vel[1], vz: s.vel[2],
      thrust: s.engineOn * s.throttle, engine_on: s.engineOn, starting: s.igniteTimer > 0 ? 1 : 0,
      gimbal_x: s.gimbal[0] / rad(P.gimbal_range), gimbal_y: s.gimbal[1] / rad(P.gimbal_range), fin_x: s.fins[0], fin_y: s.fins[1],
      rcs_x: clamp(a[6] ?? 0, -1, 1) * gas, rcs_y: clamp(a[7] ?? 0, -1, 1) * gas, rcs_z: clamp(a[8] ?? 0, -1, 1) * gas,
      fuel: s.fuel / Math.max(P.fuel_mass, 1), wind_x: wind[0], wind_y: wind[1], wind_z: wind[2],
      deck_x: deck.centre[0], deck_y: deck.centre[1], deck_z: deck.centre[2], deck_roll: deck.roll, deck_pitch: deck.pitch,
      contacts: s.contacts, value, confidence, t: s.t, outcome: s.outcome, gps_out: s.gpsOut,
      com_z: comHeightOf(s, P), phase0: s.phases[0], phase1: s.phases[1], phase2: s.phases[2], phase3: s.phases[3],
      slosh_x: s.slosh[0], slosh_y: s.slosh[1], legs: legsSeen(s),
      ended: s.outcome !== Outcome.FLYING, index: Math.round(s.t / CONTROL_DT),
    };
  }

  // ---------------------------------------------------------------- the booster

  private decode(action: readonly number[], P: DroneshipParams): Command {
    const a = action.map((x) => clamp(x + P.actuator_noise * this.rng.gaussian(), -1, 1));
    const low = P.min_throttle;
    return {
      throttle: low + ((1 - low) * (a[1]! + 1)) / 2,
      gimbal: [a[2]! * rad(P.gimbal_range), a[3]! * rad(P.gimbal_range)],
      fins: [a[4]!, a[5]!],
      rcs: [a[6]!, a[7]!, a[8]!],
    };
  }

  /**
   * Landing legs: commanded once (action 9 above +0.3), they swing down over leg_deploy_time and lock; a command is
   * ignored while the dynamic pressure is above LEG_INTERLOCK_Q, and out above leg_max_q the airflow tears them off
   * (see physicsStep). Pilots trained before legs could be commanded have nine outputs; for them the legs deploy as
   * an autopilot would, below 600 m above the deck and with the airflow under half the legs' limit.
   */
  private legLogic(s: DroneshipState, action: readonly number[], P: DroneshipParams, dt: number): void {
    const wanted = action[9] ?? (this.legsSafe(s, P) ? 1 : 0);
    s.legsCmd = Math.max(s.legsCmd, wanted > 0.3 && this.dynamicPressure(s, P) < LEG_INTERLOCK_Q * 1000 ? 1 : 0);
    s.legs = Math.min(s.legs + (s.legsCmd * dt) / P.leg_deploy_time, 1);
  }

  private dynamicPressure(s: DroneshipState, P: DroneshipParams): number {
    const vAir = sub(s.vel, windAt(s.pos[2], s.t, s, P));
    return 0.5 * airDensity(s.pos[2], P) * dot(vAir, vAir);
  }

  private legsSafe(s: DroneshipState, P: DroneshipParams): boolean {
    return s.pos[2] - deckAt(s.t, s, P).centre[2] < 600 && this.dynamicPressure(s, P) < 0.5 * P.leg_max_q * 1000;
  }

  private engineLogic(s: DroneshipState, action: readonly number[], P: DroneshipParams, dt: number): void {
    const starting = s.igniteTimer > 0;
    const running = s.engineOn > 0;
    const wantOn = action[0]! > 0.3;
    const wantOff = action[0]! < -0.3;
    const canStart = wantOn && !running && !starting && s.ignitionsLeft > 0 && s.fuel > 0 && s.contacts === 0;
    let timer = canStart ? P.ignition_delay : s.igniteTimer;
    if (canStart) s.ignitionsLeft -= 1;
    const lit = timer > 0 && timer - dt <= 1e-4;
    timer = lit ? 0 : Math.max(timer - dt, 0); // no rounding crumbs: it lights once
    if (lit) {
      s.engineOn = 1;
      s.throttle = P.min_throttle;
    }
    if ((running && wantOff) || s.fuel <= 0 || s.contacts > 0) s.engineOn = 0;
    s.igniteTimer = timer;
  }

  private physicsStep(s: DroneshipState, cmd: Command, P: DroneshipParams): void {
    advanceShip(s, P, PHYSICS_DT);
    const dt = PHYSICS_DT;
    const dry = P.dry_mass;
    const mass = dry + s.fuel;
    const h = comHeightOf(s, P);
    const inertia = inertiaOf(s, P);
    const rot = quatToMat(s.quat);
    const g = P.gravity;
    const [cx, cy] = s.comXY;

    s.throttle += (cmd.throttle - s.throttle) * (1 - Math.exp(-dt / P.throttle_lag));
    const maxStep = rad(P.gimbal_rate) * dt;
    s.gimbal = [s.gimbal[0] + clamp(cmd.gimbal[0] - s.gimbal[0], -maxStep, maxStep), s.gimbal[1] + clamp(cmd.gimbal[1] - s.gimbal[1], -maxStep, maxStep)];
    s.fins = [s.fins[0] + (cmd.fins[0] - s.fins[0]) * (1 - Math.exp(-dt * P.fin_rate)), s.fins[1] + (cmd.fins[1] - s.fins[1]) * (1 - Math.exp(-dt * P.fin_rate))];

    let force: Vec3 = [0, 0, -mass * g];
    let torque: Vec3 = [0, 0, 0];

    const running = s.engineOn * (s.fuel > 0 ? 1 : 0) * (1 + P.thrust_noise * this.rng.gaussian());
    const thrust = running * engineThrust(s.throttle, ambientPressure(s.pos[2], P), P);
    const d: Vec3 = [Math.tan(s.gimbal[0]) + s.misalign[0], Math.tan(s.gimbal[1]) + s.misalign[1], 1];
    const thrustB = mul(d, thrust / norm(d));
    force = add(force, mv(rot, thrustB));
    torque = add(torque, cross([-cx, -cy, -h], thrustB));
    const burnt = Math.min(running * massFlow(s.throttle, P) * dt, s.fuel);

    const vAirB = mtv(rot, sub(s.vel, windAt(s.pos[2], s.t, s, P)));
    // Legs out in too strong an airflow are torn off: no more drag from them, nothing to land on.
    const air = airDensity(s.pos[2], P);
    if (s.legs > 0 && 0.5 * air * dot(vAirB, vAirB) > P.leg_max_q * 1000) s.legsBroken = 1;
    const legsOut = s.legs * (1 - s.legsBroken);
    const aero = BODY.loads(
      { vAir: vAirB, omega: s.omega, air, sound: speedOfSound(s.pos[2]), fins: s.fins, legs: legsOut, thrust, h, comXY: s.comXY },
      P,
    );
    force = add(force, mv(rot, aero.drag));
    torque = add(torque, aero.dragTorque);
    force = add(force, mv(rot, aero.fins));
    torque = add(torque, aero.finsTorque);

    // Cold gas thrusters near the top, while gas lasts: pitch and yaw pods push sideways (turning the stage and
    // nudging it), the roll pair is a couple.
    const rcsForce = P.rcs_thrust * (s.rcsGas > 0 ? 1 : 0);
    const rcsB: Vec3 = [rcsForce * cmd.rcs[1], rcsForce * -cmd.rcs[0], 0];
    force = add(force, mv(rot, rcsB));
    torque = add(torque, cross([-cx, -cy, LENGTH - h - 2], rcsB));
    torque = add(torque, [0, 0, rcsForce * cmd.rcs[2] * 2 * RADIUS]);
    s.rcsGas = Math.max(s.rcsGas - ((Math.abs(cmd.rcs[0]) + Math.abs(cmd.rcs[1]) + Math.abs(cmd.rcs[2])) / 3) * dt, 0);

    // Propellant slosh as a damped spring-mass driven by the stage's sideways acceleration.
    const settleAcc = Math.max(s.specificForce[2], 0.5);
    const wS = Math.sqrt(settleAcc / SLOSH_LENGTH);
    const zS = P.slosh_damping;
    const mS = P.slosh_fraction * s.fuel;
    const sAcc: Vec2 = [
      -(wS * wS) * s.slosh[0] - 2 * zS * wS * s.slosh[2] - s.specificForce[0],
      -(wS * wS) * s.slosh[1] - 2 * zS * wS * s.slosh[3] - s.specificForce[1],
    ];
    const sVel: Vec2 = [s.slosh[2] + sAcc[0] * dt, s.slosh[3] + sAcc[1] * dt];
    const sPos: Vec2 = [clamp(s.slosh[0] + sVel[0] * dt, -0.9 * RADIUS, 0.9 * RADIUS), clamp(s.slosh[1] + sVel[1] * dt, -0.9 * RADIUS, 0.9 * RADIUS)];
    const sloshF: Vec3 = [mS * (wS * wS * sPos[0] + 2 * zS * wS * sVel[0]), mS * (wS * wS * sPos[1] + 2 * zS * wS * sVel[1]), 0];
    force = add(force, mv(rot, sloshF));
    torque = add(torque, cross([-cx, -cy, SLOSH_PIVOT - h], sloshF));
    s.slosh = [sPos[0], sPos[1], sVel[0], sVel[1]];

    // Four feet against the moving deck: a spring-damper normal force and regularised friction.
    const deck = deckAt(s.t, s, P);
    const rain = P.rain;
    const friction = P.deck_friction * (1 - 0.4 * rain);
    const normal = col(deck.rotation, 2);
    const omegaW = mv(rot, [s.omega[0], s.omega[1], 0]);
    let contacts = 0;
    let impact = 0;
    let slide = 0;
    for (const [fx, fy] of FEET) {
      const rB: Vec3 = [fx - cx, fy - cy, -h - FOOT_DROP];
      const rW = mv(rot, rB);
      const p = add(s.pos, rW);
      const rel = sub(p, deck.centre);
      const local = mtv(deck.rotation, rel);
      const inside = Math.abs(local[0]) < deck.halfLength && Math.abs(local[1]) < deck.halfWidth;
      const depth = -local[2];
      if (!(inside && depth > 0 && depth < 3 && legsOut >= 1)) continue; // legs take load once locked
      const vRel = sub(add(s.vel, cross(omegaW, rW)), add(deck.velocity, cross(deck.angular, rel)));
      const vn = dot(vRel, normal);
      const fn = Math.max(P.leg_stiffness * depth - P.leg_damping * vn, 0);
      const vt = sub(vRel, mul(normal, vn));
      const ft = mul(vt, (-friction * fn) / (norm(vt) + 0.3));
      const f = add(mul(normal, fn), ft);
      force = add(force, f);
      // Foot friction does not twist the stage about its own axis: that spin is left out of the feet's sliding
      // speed (above) and damped implicitly below, so a twisting torque here could only pump it up.
      const footTorque = cross(rB, mtv(rot, f));
      torque = add(torque, [footTorque[0], footTorque[1], 0]);
      contacts += 1;
      impact = Math.max(impact, Math.max(-vn, 0));
      // A foot sliding across the deck as it presses in loads its leg sideways.
      if (vn < -0.2) slide = Math.max(slide, norm(vt));
    }

    // Sideways, the sloshing liquid is carried by its spring and damper, not rigidly, so the stage's own
    // sideways inertia leaves it out; along the axis everything moves together.
    const pushed = mtv(rot, add(force, [0, 0, mass * g])); // everything but gravity, body frame
    const specific: Vec3 = [pushed[0] / (mass - mS), pushed[1] / (mass - mS), pushed[2] / mass];
    const acc = add([0, 0, -g], mv(rot, specific));
    s.vel = add(s.vel, mul(acc, dt));
    s.pos = add(s.pos, mul(s.vel, dt));
    // The torques, then the gyroscopic coupling exactly: for a stage symmetric about its axis, the pitch and yaw
    // rates turn about that axis at (I_axial - I_lateral) / I_lateral times the roll rate. A plain explicit step
    // overshoots that turn and grows the wobble at high roll rates, until the numbers overflow.
    const w: Vec3 = [s.omega[0] + (torque[0] / inertia[0]) * dt, s.omega[1] + (torque[1] / inertia[1]) * dt, s.omega[2] + (torque[2] / inertia[2]) * dt];
    const turn = ((inertia[2] - inertia[0]) / inertia[0]) * s.omega[2] * dt;
    s.omega = [Math.cos(turn) * w[0] - Math.sin(turn) * w[1], Math.sin(turn) * w[0] + Math.cos(turn) * w[1], w[2]];
    s.omega[2] *= Math.exp(-dt * 8 * friction * (contacts / 4));
    const dq = quatMul(s.quat, [0, s.omega[0], s.omega[1], s.omega[2]]);
    const q: Quat = [s.quat[0] + 0.5 * dq[0] * dt, s.quat[1] + 0.5 * dq[1] * dt, s.quat[2] + 0.5 * dq[2] * dt, s.quat[3] + 0.5 * dq[3] * dt];
    const qn = Math.hypot(q[0], q[1], q[2], q[3]);
    s.quat = [q[0] / qn, q[1] / qn, q[2] / qn, q[3] / qn];
    s.t = Math.round((s.t + dt) / dt) * dt; // on the 10 ms grid, as physics.py keeps it
    s.fuel -= burnt;
    s.specificForce = specific;
    s.contacts = contacts;
    // The lean against the deck at the first touch, kept from then on.
    if (s.touched === 0 && contacts > 0) s.touchTilt = Math.acos(clamp(dot(col(rot, 2), normal), -1, 1));
    if (contacts > 0) s.touched = 1;
    s.impact = Math.max(s.impact, impact);
    s.sideImpact = Math.max(s.sideImpact, slide);
  }

  // ---------------------------------------------------------------- the task

  private sense(s: DroneshipState, P: DroneshipParams): number[] {
    const rng = this.rng;
    const rain = P.rain;
    const deck = deckAt(s.t, s, P);
    const rot = quatToMat(s.quat);
    const held = s.gpsOut > 0 ? s.gpsHold : sub(s.pos, deck.centre);
    const rel: Vec3 = [
      held[0] + P.gps_noise * (1 + 2 * rain) * rng.gaussian(),
      held[1] + P.gps_noise * (1 + 2 * rain) * rng.gaussian(),
      held[2] + P.gps_noise * (1 + 2 * rain) * rng.gaussian(),
    ];
    const v = sub(s.vel, deck.velocity);
    const vrel: Vec3 = [
      v[0] + P.velocity_noise * (1 + rain) * rng.gaussian(),
      v[1] + P.velocity_noise * (1 + rain) * rng.gaussian(),
      v[2] + P.velocity_noise * (1 + rain) * rng.gaussian(),
    ];
    const att = () => rad(P.attitude_noise) * rng.gaussian();
    const mass = P.dry_mass + s.fuel;
    const g = P.gravity;
    return [
      clamp(rel[0] / 300, -5, 5), clamp(rel[1] / 300, -5, 5), clamp(rel[2] / 1000, -5, 5),
      clamp(rel[0] / 20, -3, 3), clamp(rel[1] / 20, -3, 3), clamp(rel[2] / 20, -3, 3),
      vrel[0] / 50, vrel[1] / 50, vrel[2] / 150,
      clamp(vrel[0] / 5, -3, 3), clamp(vrel[1] / 5, -3, 3), clamp(vrel[2] / 5, -3, 3),
      rot[0][2] + att(), rot[1][2] + att(), rot[2][2] + att(),
      rot[0][0] + att(), rot[1][0] + att(), rot[2][0] + att(),
      (s.omega[0] + s.bias[0]) * 2, (s.omega[1] + s.bias[1]) * 2, (s.omega[2] + s.bias[2]) * 2,
      (s.specificForce[0] + s.bias[3]) / 20, (s.specificForce[1] + s.bias[4]) / 20, (s.specificForce[2] + s.bias[5]) / 20,
      s.fuel / 7000, s.rcsGas / 60, s.throttle, s.engineOn, s.igniteTimer > 0 ? 1 : 0, Math.min(s.ignitionsLeft, 3) / 3,
      s.gimbal[0] / 0.1, s.gimbal[1] / 0.1, s.fins[0], s.fins[1],
      deck.roll * 10, deck.pitch * 10, deck.velocity[2] / 2, s.contacts / 4, s.t / MAX_TIME,
      P.min_throttle, P.max_thrust / (mass * g) / 3, g / 10, legsSeen(s),
      // The ship reports how its deck is turning: roll and pitch rates.
      deck.angular[0] * 10, deck.angular[1] * 10,
    ];
  }

  private judge(s: DroneshipState, P: DroneshipParams): number {
    const deck = deckAt(s.t, s, P);
    const rel = sub(s.pos, deck.centre);
    const rot = quatToMat(s.quat);
    const up = col(rot, 2);
    const tilt = Math.acos(clamp(up[2], -1, 1));
    // Resting means still relative to the deck where the booster stands: on a rolling deck the deck under its centre
    // of mass moves with the roll too, and the booster turns with the deck.
    const vrel = sub(s.vel, add(deck.velocity, cross(deck.angular, rel)));
    const omegaRel = sub(mv(rot, s.omega), deck.angular);
    const resting = s.contacts >= 3 && norm(vrel) < 0.5 && norm(omegaRel) < 0.1 && s.engineOn === 0 && s.igniteTimer === 0;
    s.settle = resting ? s.settle + CONTROL_DT : 0;
    // Tipping over: seen square to the deck, the centre of mass has passed beyond the line between two neighbouring
    // feet, so gravity can only take the stage further over.
    const h = comHeightOf(s, P);
    const [cx, cy] = s.comXY;
    const ring = FOOT_RING.map((i) => {
      const [fx, fy] = FEET[i]!;
      return mtv(deck.rotation, sub(add(s.pos, mv(rot, [fx - cx, fy - cy, -h - FOOT_DROP])), deck.centre));
    });
    const centre = mtv(deck.rotation, rel);
    const beyond = ring.some((f, i) => {
      const g = ring[(i + 1) % ring.length]!;
      return (g[0] - f[0]) * (centre[1] - f[1]) - (g[1] - f[1]) * (centre[0] - f[0]) < 0;
    });
    const bottom = add(s.pos, mv(rot, [0, 0, -comHeightOf(s, P)]));
    const local = mtv(deck.rotation, sub(bottom, deck.centre));
    const overDeck = Math.abs(local[0]) < deck.halfLength + 5 && Math.abs(local[1]) < deck.halfWidth + 5;
    let o: number = Outcome.FLYING;
    if (s.t >= MAX_TIME - 1e-3) o = Outcome.TIMEOUT;
    if (Math.hypot(rel[0], rel[1]) > 2500 || rel[2] > 6000 || tilt > 1.2 || norm(s.omega) > MAX_SPIN) o = Outcome.LOST;
    if (bottom[2] < seaLevel(bottom[0], bottom[1], s.t, s, P) + 0.3 && !overDeck) o = Outcome.SPLASHED;
    if (s.touched > 0 && beyond) o = Outcome.TIPPED;
    // The legs give way: touching down too fast, sliding sideways, or leaning against the deck.
    if (s.impact > P.leg_crush_speed || s.sideImpact > P.leg_side_speed || s.touchTilt > rad(P.leg_touch_tilt)) o = Outcome.CRASHED;
    if (local[2] < 0.5 && overDeck && s.contacts === 0) o = Outcome.CRASHED;
    if (s.settle >= 1.5) o = Outcome.LANDED;
    // A state the numbers can no longer describe ends the attempt as lost, whatever else it looked like.
    if (![...s.pos, ...s.vel, ...s.quat, ...s.omega].every(Number.isFinite)) o = Outcome.LOST;
    return o;
  }
}
