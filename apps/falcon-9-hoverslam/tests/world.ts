// Test helpers: a quiet world with every disturbance off, exact starting states and a flight driver.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mulberry32, ParamTable, quatToMat, StandardRandom, type ParamSpec, type Quat, type Vec3 } from "@hoverslam/sim";
import {
  comHeightOf, CONTROL_DT, DECK_HEIGHT, DroneshipSimulator, FOOT_DROP, LEG_SPAN, type DroneshipState, type Placement,
} from "../src/sim/droneship";
import { DRONESHIP_PARAMS, type DroneshipParams } from "../src/sim/params";

export const table = new ParamTable(
  JSON.parse(readFileSync(join(import.meta.dir, "../public/params.json"), "utf8")) as ParamSpec[],
  DRONESHIP_PARAMS,
);

/** Still air, a flat sea, a ship holding station, perfect sensors and actuators: nothing random is left. */
export const QUIET: Readonly<Record<string, number>> = {
  wind_speed: 0, gust_strength: 0, turbulence: 0, updraft: 0, microburst_chance: 0, storm: 0, rain: 0,
  wave_height: 0, swell_height: 0, ship_drift: 0, ship_station_error: 0,
  com_offset: 0, thrust_misalignment: 0, thrust_noise: 0, actuator_noise: 0,
  gps_noise: 0, velocity_noise: 0, attitude_noise: 0, sensor_latency: 0, gps_dropout: 0,
};
export const VACUUM = { air_density: 0 };
/** Air of the same density at every height, so the drag only depends on speed. */
export const FLAT_AIR = { scale_height: 1e12 };

export const quiet = (overrides: Readonly<Record<string, number>> = {}): DroneshipParams => table.values({ ...QUIET, ...overrides });

export const UPRIGHT: Quat = [1, 0, 0, 0];
/** Tilted by `angle` radians about the world x axis (the nose towards -y for a positive angle). */
export const tiltedX = (angle: number): Quat => [Math.cos(angle / 2), Math.sin(angle / 2), 0, 0];

export interface Command {
  /** Above 0.3 asks for an ignition, below -0.3 cuts the engine, in between leaves it. */
  engine?: number;
  /** -1 is the minimum throttle, 1 full. */
  throttle?: number;
  gimbal?: [number, number];
  fins?: [number, number];
  rcs?: Vec3;
  /** Above 0.3 deploys the legs. */
  legs?: number;
}

export const action = ({ engine = 0, throttle = 0, gimbal = [0, 0], fins = [0, 0], rcs = [0, 0, 0], legs = 0 }: Command = {}): number[] => [
  engine, throttle, ...gimbal, ...fins, ...rcs, legs,
];

/** Height of the centre of mass at which the lowest foot is `gap` metres above a still deck. */
export function heightAboveDeck(P: DroneshipParams, quat: Quat, gap: number, fuel = P.fuel_mass): number {
  const rot = quatToMat(quat);
  const h = comHeightOf({ fuel }, P);
  const feet: [number, number][] = [[LEG_SPAN, 0], [-LEG_SPAN, 0], [0, LEG_SPAN], [0, -LEG_SPAN]];
  const drop = Math.max(...feet.map(([x, y]) => -(rot[2][0] * x + rot[2][1] * y + rot[2][2] * (-h - FOOT_DROP))));
  return DECK_HEIGHT + drop + gap;
}

/** One attempt from an exact state, flown step by step. */
export class Flight {
  readonly sim: DroneshipSimulator;
  readonly s: DroneshipState;
  observation: readonly number[];
  steps = 0;

  constructor(readonly P: DroneshipParams, at: Placement, seed = 1) {
    this.sim = new DroneshipSimulator(new StandardRandom(mulberry32(seed)));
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
      this.steps += 1;
      each?.(this);
    }
    return this;
  }

  /** Fly until the engine is lit, asking for it with this throttle and gimbal. */
  ignite(command: Command = {}): this {
    for (let k = 0; k < 100 && !this.s.engineOn && this.flying; k++) this.fly(CONTROL_DT, { ...command, engine: 1 });
    if (!this.s.engineOn) throw new Error("The engine did not light");
    return this;
  }
}
