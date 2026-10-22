import { describe, expect, test } from "bun:test";
import { Policy, type TensorLayout } from "../src";

// A two-wide network whose dense layers are all identities: each output is SiLU(SiLU(input)).
const IDENTITY = [1, 0, 0, 1];
const layout: TensorLayout[] = [];
const values: number[] = [];
const add = (name: string, shape: number[], data: number[]) => {
  layout.push({ name, shape, offset: values.length });
  values.push(...data);
};
add("norm_mean", [2], [1, 0]);
add("norm_var", [2], [4, 1]);
for (const net of ["actor", "critic"]) {
  for (let i = 0; i < 3; i++) {
    add(`${net}.${i}.w`, [2, 2], IDENTITY);
    add(`${net}.${i}.b`, [2], [0, 0]);
  }
}
const policy = new Policy(new Float32Array(values), layout);
const silu = (x: number) => x / (1 + Math.exp(-x));

describe("policy", () => {
  test("normalises, runs SiLU layers and reads the critic's value and landing odds", () => {
    const out = policy.act([5, -1]); // normalised to (5 - 1) / 2 = 2 and -1
    expect(out.action[0]).toBeCloseTo(silu(silu(2)), 5);
    expect(out.action[1]).toBeCloseTo(silu(silu(-1)), 5);
    expect(out.value).toBeCloseTo(silu(silu(2)), 5);
    expect(out.confidence).toBeCloseTo(1 / (1 + Math.exp(-silu(silu(-1)))), 5);
  });

  test("clips normalised inputs at ±10", () => {
    expect(policy.act([1e6, 0]).action[0]).toBeCloseTo(silu(silu(10)), 4);
  });

  test("steady gives an input that never varied in training a spread of 1, and leaves the rest alone", () => {
    const still = new Float32Array(values);
    const v = layout.find((l) => l.name === "norm_var")!.offset;
    still[v + 1] = 1e-8; // the second input never moved while it trained
    const raw = new Policy(still, layout);
    expect(raw.act([1, 0.01]).action[1]).toBeCloseTo(silu(silu(10)), 4); // 0.01 is 100 standard deviations: clipped
    const steady = raw.steady();
    expect(steady.act([1, 0.01]).action[1]).toBeCloseTo(silu(silu(0.01)), 5);
    expect(steady.act([5, 0]).action[0]).toBeCloseTo(raw.act([5, 0]).action[0]!, 6);
    expect(raw.act([1, 0.01]).action[1]).toBeCloseTo(silu(silu(10)), 4); // the original is untouched
  });

  test("counts only the actor's weights as the pilot", () => {
    expect(Policy.pilotParameters(layout)).toBe(3 * (4 + 2));
  });

  test("ignores tensors it does not use, such as the saved exploration noise", () => {
    const extended = [...layout, { name: "log_std", shape: [2], offset: values.length }];
    const withNoise = new Policy(new Float32Array([...values, -2, -2]), extended);
    expect(withNoise.act([5, -1])).toEqual(policy.act([5, -1]));
  });

  test("names a missing tensor", () => {
    expect(() => new Policy(new Float32Array(2), layout.slice(0, 2)).act([0, 0])).toThrow("Policy file lacks actor.0.w");
  });
});
