import { describe, expect, test } from "bun:test";
import { planTimeLapse, TIME_LAPSE } from "../src/time-lapse";

// 89 checkpoints: early attempts crash after ~10 s, later ones fly ~25 s to a landing.
const seconds = Array.from({ length: 81 }, (_, e) => (e < 24 ? 10.6 : 25));
const cost = (picks: number[]) => picks.reduce((sum, e) => sum + (seconds[e] ?? 0) / TIME_LAPSE.speed + TIME_LAPSE.hold, 0);

describe("planTimeLapse", () => {
  test("goes from the first try to the last checkpoint, in order, within the total", () => {
    const picks = planTimeLapse(seconds, [], []);
    expect(picks[0]).toBe(0);
    expect(picks.at(-1)).toBe(80);
    expect(picks).toEqual([...picks].sort((a, b) => a - b));
    expect(new Set(picks).size).toBe(picks.length);
    expect(cost(picks)).toBeLessThanOrEqual(TIME_LAPSE.total);
    expect(picks.length).toBeGreaterThanOrEqual(10);
  });

  test("keeps the checkpoints it must, and stops at milestones over their neighbours", () => {
    const picks = planTimeLapse(seconds, [37], [8, 20, 45, 68]);
    expect(picks).toContain(37);
    for (const m of [8, 20, 45, 68]) expect(picks).toContain(m);
  });

  test("a run of one checkpoint", () => {
    expect(planTimeLapse([20], [], [])).toEqual([0]);
  });
});
