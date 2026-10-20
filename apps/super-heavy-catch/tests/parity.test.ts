// The TypeScript simulator must fly like the Python physics the pilots train in. training/tests/record_parity.py
// flies deterministic attempts in float64 (every random process off) and records each step; here the same
// placements and commands are flown again and every state value and both computers' observations compared.
// Re-record after changing the physics on both sides:
//
//     cd training && PYTHONPATH=.:../../../packages/rl:../../../packages/world uv run python tests/record_parity.py

import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mulberry32, StandardRandom, type Quat, type Vec2, type Vec3 } from "@hoverslam/sim";
import { CatchSimulator, OUTCOME_NAMES, type CatchState } from "../src/sim/catch";
import { CATCH_TABLE } from "../src/sim/params";
import { TOWER } from "./world";

interface Recorded {
  quiet: Record<string, number>;
  cases: Record<
    string,
    {
      params: Record<string, number>;
      at: {
        pos: Vec3; vel: Vec3; quat: Quat; omega?: Vec3; propellant?: number; misalign?: Vec2; com_xy?: Vec2; dead?: number[];
        go?: number; arm_open?: Vec2; carriage?: number; bias?: [number, number, number, number, number, number];
      };
      actions: number[][];
      frames: Record<string, number | number[]>[];
      observations: number[][];
      tower: number[][];
    }
  >;
}

const recorded = JSON.parse(readFileSync(join(import.meta.dir, "fixtures/python-parity.json"), "utf8")) as Recorded;

/** The Python state's fields as the simulator names them. */
const FIELDS: Record<string, (s: CatchState) => number | readonly number[]> = {
  t: (s) => s.t, pos: (s) => s.pos, vel: (s) => s.vel, quat: (s) => s.quat, omega: (s) => s.omega, propellant: (s) => s.propellant,
  throttle: (s) => s.throttle, lit: (s) => s.lit, dead: (s) => s.dead, ignite_timer: (s) => s.igniteTimer, ignitions_left: (s) => s.ignitionsLeft,
  gimbal: (s) => s.gimbal, fins: (s) => s.fins, fin_command: (s) => s.finCommand, slosh: (s) => s.slosh, specific_force: (s) => s.specificForce,
  carriage: (s) => s.carriage, carriage_rate: (s) => s.carriageRate, arm_open: (s) => s.armOpen, arm_rate: (s) => s.armRate,
  contact: (s) => s.contact, outcome: (s) => s.outcome,
};

/** Both sides compute in float64 but in different orders; they agree to about 1e-12, so this only allows rounding. */
const TOLERANCE = 1e-9;
const close = (a: number, b: number) => Math.abs(a - b) <= TOLERANCE * Math.max(1, Math.abs(b));

function worst(name: string, ported: number | readonly number[], python: number | readonly number[]): string | null {
  const a = typeof ported === "number" ? [ported] : ported;
  const b = typeof python === "number" ? [python] : python;
  if (a.length !== b.length) return `${name}: ${a.length} values, Python has ${b.length}`;
  const i = a.findIndex((x, k) => !close(x, b[k]!));
  return i < 0 ? null : `${name}[${i}]: ${a[i]} vs Python ${b[i]}`;
}

describe("parity with the Python physics", () => {
  test("covers a catch, sliding off, striking the tower, the ground, the Gulf, a splashdown, losing it and the transonic range", () => {
    const endings = Object.values(recorded.cases).map((c) => OUTCOME_NAMES[c.frames.at(-1)!.outcome as number]);
    for (const ending of ["caught", "slid off", "struck the tower", "hit the ground", "crashed in the Gulf", "splashed down", "lost"] as const) {
      expect(endings).toContain(ending);
    }
    const fastest = Math.max(...Object.values(recorded.cases).flatMap((c) => c.frames.map((f) => Math.hypot(...(f.vel as number[])))));
    expect(fastest).toBeGreaterThan(330);
  });

  for (const [name, c] of Object.entries(recorded.cases)) {
    test(`${name}: every step matches`, () => {
      const P = CATCH_TABLE.values({ ...recorded.quiet, ...c.params });
      const sim = new CatchSimulator(new StandardRandom(mulberry32(1)), TOWER);
      const { at } = c;
      const s = sim.place(P, {
        pos: at.pos, vel: at.vel, quat: at.quat, omega: at.omega, propellant: at.propellant, misalign: at.misalign, comXY: at.com_xy,
        dead: at.dead, go: at.go, armOpen: at.arm_open, carriage: at.carriage, bias: at.bias,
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
        const t = worst("tower observation", sim.towerObservation(s, P), c.tower[k]!);
        if (t) mismatches.push(`step ${k} ${t}`);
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
