// Milestones: moments worth marking on the training timeline, found from the exam statistics alone. Each
// mission writes its own rule book; a milestone is the first checkpoint where its rule holds.

import type { ExamRecord, ScenarioRecord, ScenarioStats } from "./records";
import type { Run } from "./run";

/** A kind of progress, with its colour on the charts and the timeline. */
export interface MilestoneKind {
  readonly label: string;
  readonly color: string;
}

export interface MilestoneRule {
  readonly key: string;
  /** A key of the mission's milestone kinds. */
  readonly kind: string;
  readonly title: string;
  readonly detail: string;
  reached(exam: ExamRecord): boolean;
}

export interface Milestone {
  readonly key: string;
  readonly kind: string;
  readonly title: string;
  readonly detail: string;
  /** The first checkpoint where it holds. */
  readonly exam: number;
}

/** How a mission names success: its outcome, the exam statistic of its rate, and the words for it. */
export interface SuccessWords {
  /** The outcome that is a success, e.g. "landed". */
  readonly outcome: string;
  /** The exam statistic holding the success rate, e.g. "landing_rate". */
  readonly stat: string;
  /** What attempts do when they succeed, as in "40% of exam attempts land", and what "it" does, as in "how often it lands". */
  readonly attemptsDo: string;
  readonly itDoes: string;
  /** What a scenario does, as in "Calm day lands", and its heading, as in "Lands 40%". */
  readonly scenarioDoes: string;
  readonly title: string;
  /** The plural noun, as in "failing gives way to landings". */
  readonly nouns: string;
}

export const LANDING: SuccessWords = { outcome: "landed", stat: "landing_rate", attemptsDo: "land", itDoes: "lands", scenarioDoes: "lands", title: "Lands", nouns: "landings" };

/** What a rule book can ask about a run. */
export class MilestoneContext {
  /** Keys of the scenarios training practised. */
  readonly trained: readonly string[];

  constructor(
    private readonly scenarios: readonly ScenarioRecord[],
    private readonly stat: string = LANDING.stat,
  ) {
    this.trained = scenarios.filter((s) => s.in_training).map((s) => s.key);
  }

  has(key: string): boolean {
    return this.scenarios.some((s) => s.key === key);
  }

  title(key: string): string {
    return this.scenarios.find((s) => s.key === key)?.title ?? key;
  }

  /** A scenario's statistics at a checkpoint (empty when it was not examined). */
  stats(exam: ExamRecord, key: string): ScenarioStats {
    return exam.stats[key] ?? {};
  }

  /** Whether more than `share` of the scenario's attempts succeeded (landed, for the droneship). */
  lands(exam: ExamRecord, key: string, share = 0): boolean {
    return this.rate(exam, key) > share;
  }

  /** The scenario's success rate at a checkpoint. */
  rate(exam: ExamRecord, key: string): number {
    return this.stats(exam, key)[this.stat] ?? 0;
  }

  /** How many trained scenarios had a landing. */
  landedIn(exam: ExamRecord): number {
    return this.trained.filter((k) => this.lands(exam, k)).length;
  }

  /** The landing rate averaged over the trained scenarios. */
  trainedLandingRate(exam: ExamRecord): number {
    return this.trained.reduce((a, k) => a + this.rate(exam, k), 0) / Math.max(this.trained.length, 1);
  }
}

export type MilestoneBook = (context: MilestoneContext) => readonly MilestoneRule[];

/** Every milestone the run reached, in training order; at one checkpoint, in the order of `kindOrder`. */
export function findMilestones(run: Run, book: MilestoneBook, kindOrder: readonly string[], stat: string = LANDING.stat): Milestone[] {
  const found: Milestone[] = [];
  for (const rule of book(new MilestoneContext(run.scenarios, stat))) {
    const exam = run.exams.findIndex((e) => {
      try {
        return rule.reached(e);
      } catch {
        return false;
      }
    });
    if (exam >= 0) found.push({ key: rule.key, kind: rule.kind, title: rule.title, detail: rule.detail, exam });
  }
  return found.sort((a, b) => a.exam - b.exam || kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind));
}
