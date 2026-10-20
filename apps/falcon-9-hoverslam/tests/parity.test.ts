// The TypeScript port must fly like the Python physics the model trains in. training/tests/record_parity.py
// flies deterministic attempts in float64 (every random process off) and records each step; here the same
// placements and commands are flown again and every state value and observation compared. Re-record
// after changing the physics on both sides:
//
//     cd training && PYTHONPATH=.:../../../packages/world uv run python tests/record_parity.py

import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mulberry32, StandardRandom, type Quat, type Vec2, type Vec3 } from "@hoverslam/sim";
import { DroneshipSimulator, OUTCOME_NAMES, type DroneshipState } from "../src/sim/droneship";
import { table } from "./world";

interface Recorded {
  quiet: Record<string, number>;
  cases: Record<
    string,
    {
      params: Record<string, number>;
      at: {
        pos: Vec3;
        vel: Vec3;
        quat: Quat;
        omega: Vec3;
        fuel?: number;
        phases?: [number, number, number, number, number, number];
        drift_dir?: number;
        misalign?: Vec2;
        com_xy?: Vec2;
        legs?: number;
        bias?: [number, number, number, number, number, number];
      };
      actions: number[][];
      frames: Record<string, number | number[]>[];
      observations: number[][];
    }
  >;
}

const recorded = JSON.parse(readFileSync(join(import.meta.dir, "fixtures/python-parity.json"), "utf8")) as Recorded;

/** The Python state's fields as the port names them. */
const FIELDS: Record<string, (s: DroneshipState) => number | readonly number[]> = {
  t: (s) => s.t, pos: (s) => s.pos, vel: (s) => s.vel, quat: (s) => s.quat, omega: (s) => s.omega, fuel: (s) => s.fuel,
  rcs_gas: (s) => s.rcsGas, throttle: (s) => s.throttle, engine_on: (s) => s.engineOn, ignite_timer: (s) => s.igniteTimer,
  ignitions_left: (s) => s.ignitionsLeft, gimbal: (s) => s.gimbal, fins: (s) => s.fins, slosh: (s) => s.slosh,
  ship: (s) => s.ship, specific_force: (s) => s.specificForce, contacts: (s) => s.contacts, touched: (s) => s.touched,
  impact: (s) => s.impact, side_impact: (s) => s.sideImpact, touch_tilt: (s) => s.touchTilt, settle: (s) => s.settle, outcome: (s) => s.outcome, legs: (s) => s.legs, legs_cmd: (s) => s.legsCmd, legs_broken: (s) => s.legsBroken,
};

/** Both sides compute in float64 but in different orders; they agree to about 1e-13, so this only allows rounding. */
const TOLERANCE = 1e-9;
const close = (a: number, b: number) => Math.abs(a - b) <= TOLERANCE * Math.max(1, Math.abs(b));

/** The worst mismatch between a ported and a recorded value, with where it is. */
function worst(name: string, ported: number | readonly number[], python: number | readonly number[]): string | null {
  const a = typeof ported === "number" ? [ported] : ported;
  const b = typeof python === "number" ? [python] : python;
  if (a.length !== b.length) return `${name}: ${a.length} values, Python has ${b.length}`;
  const i = a.findIndex((x, k) => !close(x, b[k]!));
  return i < 0 ? null : `${name}[${i}]: ${a[i]} vs Python ${b[i]}`;
}

describe("parity with the Python physics", () => {
  test("covers landing, crashing, losing control and the transonic range", () => {
    const endings = Object.values(recorded.cases).map((c) => OUTCOME_NAMES[c.frames.at(-1)!.outcome as number]);
    for (const ending of ["landed", "crashed", "lost"] as const) expect(endings).toContain(ending);
    const fastest = Math.max(...Object.values(recorded.cases).flatMap((c) => c.frames.map((f) => Math.hypot(...(f.vel as number[])))));
    expect(fastest).toBeGreaterThan(330);
  });

  for (const [name, c] of Object.entries(recorded.cases)) {
    test(`${name}: every step matches`, () => {
      const P = table.values({ ...recorded.quiet, ...c.params });
      const sim = new DroneshipSimulator(new StandardRandom(mulberry32(1)));
      const { at } = c;
      const s = sim.place(P, {
        pos: at.pos, vel: at.vel, quat: at.quat, omega: at.omega, fuel: at.fuel, phases: at.phases,
        driftDir: at.drift_dir, misalign: at.misalign, comXY: at.com_xy, legs: at.legs, bias: at.bias,
      });
      let obs = sim.firstObservation(s);
      const mismatches: string[] = [];
      const compare = (k: number) => {
        const frame = c.frames[k]!;
        for (const [field, get] of Object.entries(FIELDS)) {
          const m = worst(field, get(s), frame[field]!);
          if (m) mismatches.push(`step ${k} ${m}`);
        }
        const m = worst("observation", obs, c.observations[k]!);
        if (m) mismatches.push(`step ${k} ${m}`);
      };
      compare(0);
      c.actions.forEach((a, k) => {
        obs = sim.step(s, a, P);
        compare(k + 1);
      });
      expect(mismatches.slice(0, 5)).toEqual([]);
    });
  }
});
