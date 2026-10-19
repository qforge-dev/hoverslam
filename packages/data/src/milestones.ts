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

/** What a rule book can ask about a run. */
export class MilestoneContext {
  /** Keys of the scenarios training practised. */
  readonly trained: readonly string[];

  constructor(private readonly scenarios: readonly ScenarioRecord[]) {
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

  /** Whether more than `share` of the scenario's attempts landed. */
  lands(exam: ExamRecord, key: string, share = 0): boolean {
    return (this.stats(exam, key).landing_rate ?? 0) > share;
  }

  /** How many trained scenarios had a landing. */
  landedIn(exam: ExamRecord): number {
    return this.trained.filter((k) => this.lands(exam, k)).length;
  }

  /** The landing rate averaged over the trained scenarios. */
  trainedLandingRate(exam: ExamRecord): number {
    return this.trained.reduce((a, k) => a + (this.stats(exam, k).landing_rate ?? 0), 0) / Math.max(this.trained.length, 1);
  }
}

export type MilestoneBook = (context: MilestoneContext) => readonly MilestoneRule[];

/** Every milestone the run reached, in training order; at one checkpoint, in the order of `kindOrder`. */
export function findMilestones(run: Run, book: MilestoneBook, kindOrder: readonly string[]): Milestone[] {
  const found: Milestone[] = [];
  for (const rule of book(new MilestoneContext(run.scenarios))) {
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
