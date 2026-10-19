// Regression snapshots: seeded attempts must fly exactly as recorded in fixtures/, down to the last bit of
// every frame. After a deliberate change to the physics, re-record them with
//
//     HOVERSLAM_RECORD=1 bun test tests/droneship.test.ts

import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { mulberry32, ParamTable, Policy, StandardRandom, type ParamSpec, type TensorLayout } from "@hoverslam/sim";
import { DroneshipSimulator } from "../src/sim/droneship";
import { DRONESHIP_PARAMS } from "../src/sim/params";

const here = import.meta.dir;
const read = <T>(path: string): T => JSON.parse(readFileSync(join(here, path), "utf8")) as T;
const recording = Boolean(process.env.HOVERSLAM_RECORD);
const write = (path: string, data: unknown): void => writeFileSync(join(here, path), `${JSON.stringify(data)}\n`);
const table = new ParamTable(read<ParamSpec[]>("../public/params.json"), DRONESHIP_PARAMS);

interface FlightCase {
  seed?: number;
  params: Record<string, number>;
  frames: Record<string, number | boolean>[];
  observations?: number[][];
  outcome: number;
  t: number;
}

/** Through JSON, as the recordings were saved: -0 is written as 0. */
const asSaved = (x: unknown): unknown => JSON.parse(JSON.stringify(x));

const scripted = read<{ seed: number; steps: number; cases: Record<string, FlightCase>; policy: { layout: TensorLayout[]; blob: number[]; obs: number[]; out: unknown } }>("fixtures/scripted-flights.json");

/** The scripted commands the fixtures were flown with: ignite after 1.5 s, then sweep every control. */
const scriptedAction = (k: number): number[] => {
  const t = k * 0.05;
  return [t > 1.5 ? 1 : -1, Math.sin(t), 0.4 * Math.sin(1.3 * t), 0.4 * Math.cos(0.7 * t), 0.5 * Math.sin(0.4 * t), 0.5 * Math.cos(0.5 * t), 0.3 * Math.sin(2 * t), 0.3 * Math.cos(2 * t), 0.1];
};

describe("droneship simulator", () => {
  test("flies scripted attempts exactly as recorded", () => {
    // One random source across the cases, reseeded per case, as the recording did with Math.random.
    const rng = new StandardRandom();
    const sim = new DroneshipSimulator(rng);
    for (const [name, c] of Object.entries(scripted.cases)) {
      rng.reseed(mulberry32(scripted.seed));
      const P = table.values(c.params);
      const s = sim.reset(P);
      const frames = [];
      const observations = [];
      for (let k = 0; k < scripted.steps && s.outcome === 0; k++) {
        const obs = sim.step(s, scriptedAction(k), P);
        if (k % 20 === 0) {
          frames.push(sim.frameOf(s, P, scriptedAction(k), 0.5, 0.25));
          observations.push(Array.from(obs));
        }
      }
      frames.push(sim.frameOf(s, P, null, 0, 0));
      if (recording) {
        Object.assign(c, asSaved({ outcome: s.outcome, t: s.t, observations, frames }));
        continue;
      }
      expect({ name, outcome: s.outcome, t: s.t }).toEqual({ name, outcome: c.outcome, t: c.t });
      expect(asSaved(observations)).toEqual(c.observations ?? []);
      expect(asSaved(frames)).toEqual(c.frames);
    }
    if (recording) write("fixtures/scripted-flights.json", scripted);
  });

  test("runs the policy network exactly as recorded", () => {
    const { layout, blob, obs, out } = scripted.policy;
    expect(asSaved(new Policy(new Float32Array(blob), layout).act(obs))).toEqual(out);
  });

  const run = join(here, "../public/runs/first-flight");
  test.skipIf(!existsSync(join(run, "exam_0052.policy.bin")))("lands, tips and splashes as recorded when the best model flies", () => {
    const recorded = read<{ exam: string; cases: Record<string, FlightCase> }>("fixtures/model-flights.json");
    const index = JSON.parse(readFileSync(join(run, "index.json"), "utf8")) as { policy_layout: TensorLayout[] };
    const policy = Policy.fromBuffer(readFileSync(join(run, `${recorded.exam}.policy.bin`)).buffer as ArrayBuffer, index.policy_layout);
    const rng = new StandardRandom();
    const sim = new DroneshipSimulator(rng);
    for (const [name, c] of Object.entries(recorded.cases)) {
      rng.reseed(mulberry32(c.seed ?? 0));
      const P = table.values(c.params);
      const s = sim.reset(P);
      let obs = sim.firstObservation(s);
      const frames = [];
      for (let k = 0; k < 1200 && s.outcome === 0; k++) {
        const o = policy.act(obs);
        obs = sim.step(s, o.action, P);
        if (k % 20 === 0 || s.outcome !== 0) frames.push(sim.frameOf(s, P, o.action, o.value, o.confidence));
      }
      if (recording) {
        Object.assign(c, asSaved({ outcome: s.outcome, t: s.t, frames }));
        continue;
      }
      expect({ name, outcome: s.outcome, t: s.t }).toEqual({ name, outcome: c.outcome, t: c.t });
      expect(asSaved(frames)).toEqual(c.frames);
    }
    if (recording) write("fixtures/model-flights.json", recorded);
  });
});
