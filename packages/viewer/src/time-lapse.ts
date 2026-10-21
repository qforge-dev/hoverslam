// The training time-lapse: Watch training flies a handful of checkpoints from the first try to the best
// model, each attempt sped up and the next checkpoint right after it ends, so the whole of training plays
// in well under a minute.

export interface TimeLapsePace {
  /** Playback speed of each attempt. */
  speed: number;
  /** Real seconds on each attempt's end (the banner, the explosion) before the next checkpoint. */
  hold: number;
  /** Real seconds the whole time-lapse should take at most. */
  total: number;
}

export const TIME_LAPSE: TimeLapsePace = { speed: 8, hold: 1.1, total: 45 };

/**
 * The checkpoints a time-lapse visits, in order. seconds[e]: how long the attempt on screen flies at
 * checkpoint e, up to the last one to show; keep: checkpoints it must visit (the first try, the first
 * landing, the best model); prefer: checkpoints worth stopping at (milestones), taken over their
 * neighbours. As many evenly spread checkpoints as fit the pace's total.
 */
export function planTimeLapse(seconds: readonly number[], keep: readonly number[], prefer: readonly number[], pace: TimeLapsePace = TIME_LAPSE): number[] {
  const last = seconds.length - 1;
  if (last <= 0) return [0];
  const cost = (picks: readonly number[]) => picks.reduce((sum, e) => sum + (seconds[e] ?? 0) / pace.speed + pace.hold, 0);
  const plan = (n: number): number[] => {
    const spacing = last / (n - 1);
    const picks = new Set(keep.filter((e) => e >= 0 && e <= last).concat(0, last));
    for (let k = 1; k < n - 1; k++) {
      const target = k * spacing;
      // Too close to a checkpoint already in: the room is taken.
      if ([...picks].some((e) => Math.abs(e - target) < spacing / 2)) continue;
      const near = prefer.filter((e) => !picks.has(e) && Math.abs(e - target) < spacing / 2).sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
      picks.add(near ?? Math.round(target));
    }
    return [...picks].sort((a, b) => a - b);
  };
  let best = plan(2);
  for (let n = 3; n <= last + 1; n++) {
    const next = plan(n);
    if (cost(next) > pace.total) break;
    best = next;
  }
  return best;
}
