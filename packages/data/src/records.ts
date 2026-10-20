// The shapes of what training writes for the viewer: a run's index.json (training/rocket/exam.py Recorder,
// packed for the web by the app's site build) and the runs listing.

import type { TensorLayout } from "@hoverslam/sim";

/** Exam statistics of one scenario at one checkpoint, e.g. landing_rate, miss_distance, rate_crashed. */
export type ScenarioStats = Readonly<Record<string, number>>;

export interface ExamRecord {
  readonly name: string;
  readonly iteration: number;
  /** Environment steps per agent so far. */
  readonly steps: number;
  /** Seconds of training so far. */
  readonly seconds: number;
  /** The curriculum level, 0..1. */
  readonly difficulty: number;
  /** Recorded flights: [scenarios, attempts, frames, fields]. */
  readonly shape: readonly [number, number, number, number];
  readonly stats: Readonly<Record<string, ScenarioStats>>;
  /**
   * How all of training's flights up to this checkpoint ended, from the rates training logged as it went:
   * `flights`, and a count per outcome name. Estimated to within a fraction of a percent; absent on older runs.
   */
  readonly totals?: Readonly<Record<string, number>>;
}

export interface ScenarioRecord {
  readonly key: string;
  readonly title: string;
  readonly in_training: boolean;
  readonly params: Readonly<Record<string, number>>;
}

/** A run packed for the web: per field, the range its 16-bit values span, and where each attempt ends. */
export interface PackedRecordings {
  readonly lo: readonly number[];
  readonly hi: readonly number[];
  /** Per exam, per [scenario * attempts + attempt]: the last frame. */
  readonly ends: readonly (readonly number[])[];
  readonly outcomes: readonly (readonly number[])[];
}

export interface RunIndex {
  readonly frame_fields: readonly string[];
  readonly frame_hz: number;
  /** Exam attempts per scenario. */
  readonly seeds: number;
  readonly scenarios: readonly ScenarioRecord[];
  readonly exams: readonly ExamRecord[];
  readonly policy_layout: readonly TensorLayout[];
  /** The checkpoint picked as the best model (the benchmark, rocket/benchmark.py). */
  readonly best_exam?: number;
  readonly packed?: PackedRecordings;
}

export interface RunListing {
  readonly name: string;
  readonly exams: number;
  /** Whether this run holds the best model. */
  readonly best?: boolean;
}
