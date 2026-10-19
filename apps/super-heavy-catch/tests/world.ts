// Test helpers: a quiet world with every disturbance off, exact starting states and a flight driver.

import { mulberry32, StandardRandom, type Quat, type Vec3 } from "@hoverslam/sim";
import { PIN_HEIGHT } from "../src/sim/booster";
import { CatchSimulator, CONTROL_DT, type CatchState, type Placement, type TowerPilot } from "../src/sim/catch";
import { CATCH_TABLE, type CatchParams } from "../src/sim/params";
import { Tower } from "../src/sim/tower";

/** Still air, a flat sea, perfect sensors and actuators, every engine healthy, the catch on: nothing random is left. */
export const QUIET: Readonly<Record<string, number>> = {
  wind_speed: 0, gust_strength: 0, turbulence: 0, updraft: 0, microburst_chance: 0, storm: 0, rain: 0, wave_height: 0,
  com_offset: 0, thrust_misalignment: 0, thrust_noise: 0, actuator_noise: 0, relight_failure: 0, engine_out_chance: 0,
  catch_abort_chance: 0, tower_actuator_noise: 0, tower_sensor_noise: 0, tower_latency: 0,
  gps_noise: 0, velocity_noise: 0, attitude_noise: 0, sensor_latency: 0, gps_dropout: 0,
};
export const VACUUM = { air_density: 0 };
/** Air of the same density at every height, so the drag only depends on speed. */
export const FLAT_AIR = { scale_height: 1e12 };
/** Nothing pulls or pushes: the booster stays where it is put. */
export const FLOATING = { air_density: 0, gravity: 0 };

export const quiet = (overrides: Readonly<Record<string, number>> = {}): CatchParams => CATCH_TABLE.values({ ...QUIET, ...overrides });

export const TOWER = new Tower();
export const UPRIGHT: Quat = [1, 0, 0, 0];
/** Upright and turned about the vertical by `angle` radians. */
export const yawed = (angle: number): Quat => [Math.cos(angle / 2), 0, 0, Math.sin(angle / 2)];
/** Upright with the pins across the arms, ready to be caught. */
export const ALIGNED = yawed(TOWER.pinHeading);
/** Tilted by `angle` radians about the world x axis. */
export const tiltedX = (angle: number): Quat => [Math.cos(angle / 2), Math.sin(angle / 2), 0, 0];

export const HIGH: Vec3 = [3000, 0, 5000];

/** Where to put the base so the pins' midpoint is `gap` above the catch point, shifted `across` along the tower's v axis. */
export function overCatch(gap: number, across = 0, along = 0): Vec3 {
  const c = TOWER.catchPoint();
  return [c[0] + across * TOWER.v[0] + along * TOWER.u[0], c[1] + across * TOWER.v[1] + along * TOWER.u[1], c[2] + gap - PIN_HEIGHT];
}

export interface Command {
  /** Per ring: above 0.3 starts it, below -0.3 shuts it down. */
  centre?: number;
  inner?: number;
  outer?: number;
  /** -1 is the minimum throttle, 1 full. */
  throttle?: number;
  gimbal?: [number, number, number];
  fins?: [number, number, number];
}

export const action = ({ centre = 0, inner = 0, outer = 0, throttle = 0, gimbal = [0, 0, 0], fins = [0, 0, 0] }: Command = {}): number[] => [
  centre, inner, outer, throttle, ...gimbal, ...fins,
];

/** One attempt from an exact state, flown step by step. */
export class Flight {
  readonly sim: CatchSimulator;
  readonly s: CatchState;
  observation: readonly number[];

  constructor(readonly P: CatchParams, at: Placement, seed = 1, tower?: TowerPilot) {
    this.sim = new CatchSimulator(new StandardRandom(mulberry32(seed)), TOWER, tower);
    this.s = this.sim.place(P, at);
    this.observation = this.sim.firstObservation(this.s);
  }

  get flying(): boolean {
    return this.s.outcome === 0;
  }

  /** Fly for `seconds` (or until the attempt ends) holding one command, calling `each` after every step. */
  fly(seconds: number, command: Command = {}, each?: (f: this) => void): this {
    const a = action(command);
    for (let k = Math.round(seconds / CONTROL_DT); k > 0 && this.flying; k--) {
      this.observation = this.sim.step(this.s, a, this.P);
      each?.(this);
    }
    return this;
  }

  /** Fly until the given rings light, asking for them with this throttle and gimbal. */
  ignite(command: Command = { centre: 1, inner: 1 }): this {
    for (let k = 0; k < 200 && !this.s.lit.some(Boolean) && this.flying; k++) this.fly(CONTROL_DT, command);
    if (!this.s.lit.some(Boolean)) throw new Error("No engine lit");
    return this;
  }
}

/** A tower pilot that always gives the same commands. */
export class FixedTower implements TowerPilot {
  constructor(readonly command: readonly number[]) {}
  act(): readonly number[] {
    return this.command;
  }
}
