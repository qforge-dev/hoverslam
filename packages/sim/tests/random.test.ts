import { describe, expect, test } from "bun:test";
import { mulberry32, StandardRandom } from "../src";

describe("random sources", () => {
  test("mulberry32 repeats for a seed and stays in [0, 1)", () => {
    const a = mulberry32(42);
    const b = mulberry32(42);
    for (let i = 0; i < 1000; i++) {
      const x = a();
      expect(x).toBe(b());
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
    expect(mulberry32(43)()).not.toBe(mulberry32(42)());
  });

  test("gaussians are standard normal", () => {
    const rng = new StandardRandom(mulberry32(1));
    const n = 100000;
    let sum = 0;
    let squares = 0;
    for (let i = 0; i < n; i++) {
      const g = rng.gaussian();
      sum += g;
      squares += g * g;
    }
    expect(Math.abs(sum / n)).toBeLessThan(0.02);
    expect(squares / n).toBeCloseTo(1, 1);
  });

  test("reseeding keeps the spare normal, as reseeding Math.random would", () => {
    const rng = new StandardRandom(mulberry32(1));
    rng.gaussian();
    const spare = new StandardRandom(mulberry32(1));
    spare.gaussian();
    const expected = spare.gaussian();
    rng.reseed(mulberry32(99));
    expect(rng.gaussian()).toBe(expected);
  });
});
