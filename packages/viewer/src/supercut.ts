// The supercut: every filmed attempt before the best model flies at once from the same starts, ending on
// the best model's own landing. Of the landings before it only the first ever and two in between are
// kept (the rest would pile up on the deck), or none where one catch point leaves no room even for those;
// failures are spread over training, leaving out any that end in a way the mission keeps off screen, and only a
// few of those that end in a way it rations.

import { formatCount, formatDuration, type Flight, type Run } from "@rud/data";
import { byId } from "./dom";
import type { TallySpec } from "./mission";

export interface Pick {
  exam: number;
  attempt: number;
  /** A landing worth pointing out, e.g. "Checkpoint 33 · first landing ever". */
  label?: string;
}

export interface SupercutPlan {
  scenario: number;
  /** The landing the camera follows; `none` when this scenario has no landing yet. */
  hero: Pick & { none?: boolean };
  first: Pick | null;
  /** Everyone else on screen. */
  others: Pick[];
}

/** At most `most` failures that end in one of `outcomes`, spread over training. */
export interface SupercutFew {
  readonly outcomes: ReadonlySet<number>;
  readonly most: number;
}

const LANDED = 1;

/** Up to n of the picks, spread evenly over them. */
const spread = (picks: Pick[], n: number): Pick[] =>
  picks.length <= n
    ? picks
    : [...new Set(Array.from({ length: n }, (_, k) => Math.round((k / Math.max(n - 1, 1)) * (picks.length - 1))))].map((i) => picks[i]).filter((p): p is Pick => !!p);

const landed = (run: Run, f: Flight, s: number, r: number) => run.outcomeOf(f, s, r) === LANDED;

/** The landing a supercut ends on: the best model's, else the latest landing before it. */
export function heroFor(run: Run, flights: readonly Flight[], s: number, best: number): Pick | null {
  for (let e = Math.min(best, flights.length - 1); e >= 0; e--) {
    const f = flights[e];
    if (!f) continue;
    for (let r = 0; r < f.R; r++) if (landed(run, f, s, r)) return { exam: e, attempt: r };
  }
  return null;
}

/** Whether an attempt keeps at least `distance` from where the hero comes to rest, sampled every half second. */
function clearOf(run: Run, flights: readonly Flight[], s: number, hero: Pick, distance: number): (f: Flight, r: number) => boolean {
  const hf = flights[hero.exam];
  const rest = hf ? run.frame(hf, s, hero.attempt, run.endOf(hf, s, hero.attempt) / run.hz) : null;
  if (!rest) return () => true;
  const { x, y, z } = rest;
  const frame = {};
  return (f, r) => {
    const end = run.endOf(f, s, r) / run.hz;
    for (let t = 0; t <= end; t += 0.5) {
      const p = run.frame(f, s, r, t, frame);
      if (p && Math.hypot(p.x - x, p.y - y, p.z - z) < distance) return false;
    }
    return true;
  };
}

export function planSupercut(
  run: Run,
  flights: readonly Flight[],
  scenario: number,
  limit: number,
  {
    earlierLandings = true,
    leaveOut,
    few,
    clearance,
  }: { earlierLandings?: boolean; leaveOut?: ReadonlySet<number>; few?: SupercutFew; clearance?: number } = {},
): SupercutPlan {
  const best = run.bestExam;
  const hero = heroFor(run, flights, scenario, best) ?? { exam: run.exams.length - 1, attempt: 0, none: true };
  const failures: Pick[] = [];
  const landings: Pick[] = [];
  const clear = clearance === undefined || "none" in hero ? () => true : clearOf(run, flights, scenario, hero, clearance);
  for (let e = 0; e < hero.exam; e++) {
    const f = flights[e];
    if (!f) continue;
    for (let r = 0; r < f.R; r++) {
      if (landed(run, f, scenario, r)) landings.push({ exam: e, attempt: r });
      else if (!leaveOut?.has(run.outcomeOf(f, scenario, r)) && clear(f, r)) failures.push({ exam: e, attempt: r });
    }
  }
  const first = landings[0] ?? null;
  const kept: Pick[] = [];
  if (first && earlierLandings) {
    kept.push({ ...first, label: `Checkpoint ${first.exam + 1} · first landing ever` });
    // The landings in between should touch down before the best model does, so the story ends on it.
    const endOf = (p: Pick) => {
      const f = flights[p.exam];
      return f ? run.endOf(f, scenario, p.attempt) : 0;
    };
    const heroEnd = endOf(hero);
    const before = landings.filter((l) => endOf(l) <= heroEnd);
    const pool = before.length >= 2 ? before : landings;
    for (const share of [1 / 3, 2 / 3]) {
      const target = first.exam + share * (hero.exam - first.exam);
      const pick = pool
        .filter((l) => !kept.some((k) => k.exam === l.exam && k.attempt === l.attempt))
        .sort((a, b) => Math.abs(a.exam - target) - Math.abs(b.exam - target))[0];
      if (pick) kept.push({ ...pick, label: `Checkpoint ${pick.exam + 1} lands` });
    }
  }
  const rationed = (p: Pick) => {
    const f = flights[p.exam];
    return !!f && !!few?.outcomes.has(run.outcomeOf(f, scenario, p.attempt));
  };
  const some = few ? spread(failures.filter(rationed), few.most) : [];
  const shown = [...some, ...spread(failures.filter((p) => !rationed(p)), limit - kept.length - some.length)];
  return { scenario, hero, first, others: [...shown, ...kept] };
}

/** The supercut's headline, tallies and video titles. */
export class SupercutPresenter {
  private readonly count = byId("sc-count");
  private readonly sub = byId("sc-sub");
  private readonly talliesEl = byId("sc-tallies");
  readonly status = byId("sc-status");
  private tallies: Record<string, number> = {};
  /** How all of training's flights up to the best model ended, per tally; null when the run lacks totals. */
  private real: Readonly<Record<string, number>> | null = null;
  /** Filmed attempts ended so far: the real totals roll up as they do. */
  private ended = 0;
  /** Facts for the titles. */
  private story = { count: 0, practice: 0, seconds: 0, hero: 0, landedAt: null as number | null };

  constructor(
    private readonly specs: readonly TallySpec[],
    private readonly brand: string,
    private readonly pilots = "one AI pilot learning",
  ) {}

  /** A new plan: the headline numbers. practice: flights up to the hero. */
  show(run: Run, plan: SupercutPlan, practice: number, real: Readonly<Record<string, number>> | null = null): void {
    const e = run.exam(plan.hero.exam);
    this.real = real;
    this.story = { count: plan.others.length + 1, practice, seconds: e.seconds, hero: plan.hero.exam, landedAt: null };
    this.count.textContent = `${this.story.count} attempts`;
    this.sub.innerHTML = plan.hero.none
      ? `No landing yet in ${run.scenario(plan.scenario).title.toLowerCase()}`
      : `Filmed out of <b>~${formatCount(practice)} practice flights</b> up to the best model`;
  }

  reset(): void {
    this.tallies = Object.fromEntries(this.specs.map((t) => [t.key, 0]));
    this.ended = 0;
    this.story.landedAt = null;
    this.render();
  }

  add(tally: string): void {
    this.ended += 1;
    if (tally) this.tallies[tally] = (this.tallies[tally] ?? 0) + 1;
    this.render();
  }

  heroLanded(t: number): void {
    this.story.landedAt = t;
    this.render();
  }

  /**
   * A counter as shown: with the run's real totals, how all of training's flights ended, rolling up as the
   * filmed attempts end and complete when the best model lands; otherwise the filmed attempts counted.
   */
  private tally(key: string): string {
    if (!this.real) return String(this.tallies[key] ?? 0);
    const share = this.story.landedAt !== null ? 1 : Math.min(this.ended / Math.max(this.story.count, 1), 1);
    return formatCount((this.real[key] ?? 0) * share);
  }

  /** The line under the banner when the best model lands. */
  heroDetail(): string {
    return `Best model · checkpoint ${this.story.hero + 1} · after ~${formatCount(this.story.practice)} practice flights · ${formatDuration(this.story.seconds)} of training`;
  }

  private render(): void {
    this.talliesEl.innerHTML = this.specs.map((t) => `<span class="${t.tone}"><b>${this.tally(t.key)}</b>${t.label}</span>`).join("");
  }

  /** Titles burned into the recorded video, in Labqoat's style: sized by the frame's shorter side, so 16:9, 1:1 and 9:16 (and 4K) all get the same small titles. */
  readonly overlay = (ctx: CanvasRenderingContext2D, w: number, h: number): void => {
    const s = Math.min(w, h) / 1080;
    const m = 44 * s;
    const { landedAt, practice, seconds, count } = this.story;
    ctx.save();
    const top = ctx.createLinearGradient(0, 0, 0, 220 * s);
    top.addColorStop(0, "rgba(16,23,19,0.7)");
    top.addColorStop(1, "rgba(16,23,19,0)");
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, w, 220 * s);
    ctx.fillStyle = "#a3aca4";
    ctx.font = `500 ${18 * s}px "Geist Mono", monospace`;
    ctx.fillText(`✳ ${this.brand}`, m, m + 14 * s);
    ctx.fillStyle = "#f1f2e9";
    ctx.font = `400 ${40 * s}px Geist, sans-serif`;
    ctx.fillText(landedAt !== null ? "Best model lands." : "From the first try to the best model", m, m + 62 * s);
    ctx.fillStyle = "#b5d7b4";
    ctx.font = `400 ${24 * s}px Geist, sans-serif`;
    ctx.fillText(
      landedAt !== null ? `After ~${formatCount(practice)} practice flights · ${formatDuration(seconds)} of training` : `${count} of ~${formatCount(practice)} practice flights · ${this.pilots}`,
      m,
      m + 100 * s,
    );
    // Tallies along the bottom, packed to the left.
    const bottom = ctx.createLinearGradient(0, h - 160 * s, 0, h);
    bottom.addColorStop(0, "rgba(16,23,19,0)");
    bottom.addColorStop(1, "rgba(16,23,19,0.75)");
    ctx.fillStyle = bottom;
    ctx.fillRect(0, h - 160 * s, w, 160 * s);
    const colW = Math.min(190 * s, (w - 2 * m) / Math.max(this.specs.length, 1));
    this.specs.forEach((t, i) => {
      const x = m + i * colW;
      ctx.fillStyle = t.color;
      ctx.font = `400 ${44 * s}px Geist, sans-serif`;
      ctx.fillText(this.tally(t.key), x, h - m - 28 * s);
      ctx.fillStyle = "#a3aca4";
      ctx.font = `500 ${16 * s}px "Geist Mono", monospace`;
      ctx.fillText(t.label.toUpperCase(), x, h - m);
    });
    ctx.restore();
  };
}
