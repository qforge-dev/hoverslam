// Facts about a run's training, for the page's headline numbers.

import type { Run } from "./run";

/**
 * How many practice flights the model had flown by a checkpoint. Training logs steps, not flights, so
 * this divides the steps between exams by how long flights lasted then (the exams' mean flight time over
 * the trained scenarios): an estimate. Runs whose checkpoints carry training's outcome totals use those.
 */
export function practiceFlights(run: Run, upto: number, controlDt: number): number {
  const counted = run.exams[upto]?.totals?.flights;
  if (counted) return counted;
  const trained = run.scenarios.filter((s) => s.in_training).map((s) => s.key);
  let total = 0;
  let previous = 0;
  for (const e of run.exams.slice(0, upto + 1)) {
    const seconds = trained.reduce((a, k) => a + (e.stats[k]?.flight_time ?? 0), 0) / Math.max(trained.length, 1);
    total += (e.steps - previous) / Math.max(seconds / controlDt, 1);
    previous = e.steps;
  }
  return total;
}
