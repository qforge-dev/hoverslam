// A training run's recordings: every exam's filmed attempts, as frames interpolated at any time.
// A full run (local) has one flights file and one model per exam; a packed run (the published page) has
// one compact file per scenario and only the best model.

import { CORE_FIELDS, type CoreFrame } from "@rud/sim";
import type { ExamRecord, PackedRecordings, RunIndex, RunListing, ScenarioRecord } from "./records";

/** One exam's recorded attempts. */
export interface Flight {
  readonly exam: number;
  /** Scenarios, attempts per scenario, frames per attempt, fields per frame. */
  readonly S: number;
  readonly R: number;
  readonly F: number;
  readonly NF: number;
  /** Per [scenario * R + attempt]: the frame where the attempt ends. */
  readonly ends: Int32Array;
  /** Per [scenario * R + attempt]: the outcome code, 0 if it never ended. */
  readonly outcomes: Int32Array;
  /** Full runs: all of the exam's frames. */
  readonly data?: Float32Array;
}

type FrameRecord = Record<string, number | boolean>;
const QUAT = ["qw", "qx", "qy", "qz"] as const;
/** Positions and the velocities they move with: interpolated along cubic curves through both. */
const MOVING = [["x", "vx"], ["y", "vy"], ["z", "vz"]] as const;
/** Fields that move smoothly: interpolated along Catmull-Rom splines through the frames around. */
const SPLINED = ["deck_x", "deck_y", "deck_z", "deck_roll", "deck_pitch", "gimbal_x", "gimbal_y", "gimbal_roll", "fin_x", "fin_y", "fin_roll"] as const;
/** Discrete fields: taken from the earlier frame, never interpolated. */
const STEPPED = ["outcome", "contacts", "engine_on", "starting", "gps_out"] as const;

async function fetchOk(url: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`Cannot load ${url}: ${res.status}`);
  return res;
}

/** Where runs live (a URL prefix): lists them and opens one. */
export class RunStore {
  constructor(private readonly base: string = "runs") {}

  async list(): Promise<RunListing[]> {
    try {
      return (await (await fetchOk(`${this.base}/runs.json`, { cache: "no-store" })).json()) as RunListing[];
    } catch {
      return [];
    }
  }

  async open<F extends CoreFrame>(name: string): Promise<Run<F>> {
    const index = (await (await fetchOk(`${this.base}/${name}/index.json`, { cache: "no-store" })).json()) as RunIndex;
    return new Run<F>(`${this.base}/${name}`, name, index);
  }
}

export class Run<F extends CoreFrame = CoreFrame> {
  readonly packed: PackedRecordings | null;
  /** Values per frame. */
  readonly nf: number;
  private readonly fields: ReadonlyMap<string, number>;
  private readonly flights = new Map<number, Flight>();
  private readonly pending = new Map<number, Promise<Flight>>();
  private readonly scenarioData = new Map<number, Float32Array | Promise<Float32Array>>();
  /** Packed runs: per scenario, where each [exam * R + attempt] starts in its file, in frames. */
  private readonly starts: Int32Array[] = [];

  constructor(
    private readonly url: string,
    readonly name: string,
    readonly index: RunIndex,
  ) {
    this.packed = index.packed ?? null;
    // Trust the recorded size: some older runs list more field names than their frames hold.
    this.nf = this.packed ? this.packed.lo.length : (index.exams[0]?.shape[3] ?? index.frame_fields.length);
    this.fields = new Map(index.frame_fields.slice(0, this.nf).map((f, i) => [f, i]));
    const missing = CORE_FIELDS.filter((f) => !this.fields.has(f));
    if (missing.length) throw new Error(`Run ${name} does not record ${missing.join(", ")}`);
    if (this.packed) {
      const packed = this.packed;
      const [S, R] = index.exams[0]?.shape ?? [0, 0];
      for (let s = 0; s < S; s++) {
        const starts = new Int32Array(index.exams.length * R);
        let at = 0;
        for (let e = 0; e < index.exams.length; e++) {
          for (let r = 0; r < R; r++) {
            starts[e * R + r] = at;
            at += (packed.ends[e]?.[s * R + r] ?? 0) + 1;
          }
        }
        this.starts.push(starts);
      }
    }
  }

  get exams(): readonly ExamRecord[] {
    return this.index.exams;
  }

  get scenarios(): readonly ScenarioRecord[] {
    return this.index.scenarios;
  }

  /** Recorded frames per second. */
  get hz(): number {
    return this.index.frame_hz;
  }

  get bestExam(): number {
    return this.index.best_exam ?? this.exams.length - 1;
  }

  exam(i: number): ExamRecord {
    const e = this.exams[i];
    if (!e) throw new Error(`Run ${this.name} has no exam ${i}`);
    return e;
  }

  scenario(i: number): ScenarioRecord {
    const s = this.scenarios[i];
    if (!s) throw new Error(`Run ${this.name} has no scenario ${i}`);
    return s;
  }

  hasField(name: string): boolean {
    return this.fields.has(name);
  }

  /** The weights of a checkpoint's model, for flying it live. A packed run ships only the best one. */
  /** A file of this run's own, e.g. a second pilot's model beside the first's. */
  fileUrl(name: string): string {
    return `${this.url}/${name}`;
  }

  policyUrl(examIndex: number): string {
    return this.packed ? `${this.url}/model.bin` : `${this.url}/${this.exam(examIndex).name}.policy.bin`;
  }

  /** Packed runs: fetch and decode one scenario's recording of every checkpoint, once. */
  async loadScenario(s: number): Promise<void> {
    if (!this.packed) return;
    const cached = this.scenarioData.get(s);
    if (cached) {
      await cached;
      return;
    }
    const { lo, hi } = this.packed;
    const nf = this.nf;
    const key = this.scenario(s).key;
    const loading = fetchOk(`${this.url}/training/${key}.bin`)
      .then((r) => r.arrayBuffer())
      .then((buffer) => {
        const q = new Uint16Array(buffer);
        const data = new Float32Array(q.length);
        for (let i = 0; i < q.length; i++) {
          const k = i % nf;
          const l = lo[k] ?? 0;
          data[i] = l + (((hi[k] ?? 0) - l) * (q[i] ?? 0)) / 65535;
        }
        this.scenarioData.set(s, data);
        return data;
      });
    this.scenarioData.set(s, loading);
    await loading;
  }

  async flightsOf(examIndex: number): Promise<Flight> {
    const known = this.flights.get(examIndex);
    if (known) return known;
    const exam = this.exam(examIndex);
    const [S, R, F, NF] = exam.shape;
    if (this.packed) {
      const flight: Flight = {
        exam: examIndex, S, R, F, NF: this.nf,
        ends: Int32Array.from(this.packed.ends[examIndex] ?? []),
        outcomes: Int32Array.from(this.packed.outcomes[examIndex] ?? []),
      };
      this.flights.set(examIndex, flight);
      return flight;
    }
    const waiting = this.pending.get(examIndex);
    if (waiting) return waiting;
    const outcomeField = this.field("outcome");
    const loading = fetchOk(`${this.url}/${exam.name}.flights.bin`)
      .then((r) => r.arrayBuffer())
      .then((buffer) => {
        const data = new Float32Array(buffer);
        // The end of each attempt: the first frame whose outcome is set.
        const ends = new Int32Array(S * R).fill(F - 1);
        const outcomes = new Int32Array(S * R);
        for (let s = 0; s < S; s++) {
          for (let r = 0; r < R; r++) {
            for (let f = 0; f < F; f++) {
              const v = data[((s * R + r) * F + f) * NF + outcomeField] ?? 0;
              if (v > 0) {
                ends[s * R + r] = f;
                outcomes[s * R + r] = v;
                break;
              }
            }
          }
        }
        const flight: Flight = { exam: examIndex, data, S, R, F, NF, ends, outcomes };
        this.flights.set(examIndex, flight);
        this.pending.delete(examIndex);
        return flight;
      });
    this.pending.set(examIndex, loading);
    return loading;
  }

  /** Fetch every exam's flights in the background (full runs), so scrubbing is instant. */
  warmUp(): void {
    if (this.packed) return;
    for (let i = 0; i < this.exams.length; i++) this.flightsOf(i).catch(() => undefined);
  }

  endOf(flight: Flight, s: number, r: number): number {
    return flight.ends[s * flight.R + r] ?? 0;
  }

  outcomeOf(flight: Flight, s: number, r: number): number {
    return flight.outcomes[s * flight.R + r] ?? 0;
  }

  /**
   * The frame of attempt (s, r) at time t (seconds), interpolated between recorded frames. Frames are recorded
   * only a few times a second, and straight lines between them would jerk at every one, so whatever moves is
   * interpolated along smooth curves: positions through the recorded velocities, attitude, deck motion and
   * control surfaces along splines through the frames around. Pass the object to fill to avoid allocating;
   * returns null while a packed scenario is still loading.
   */
  frame(flight: Flight, s: number, r: number, t: number, out: Partial<F> = {}): F | null {
    const located = this.locate(flight, s, r);
    if (!located) return null;
    const [data, start] = located;
    const { NF } = flight;
    const end = this.endOf(flight, s, r);
    const x = Math.min(Math.max(t * this.hz, 0), end);
    const i0 = Math.floor(x);
    const i1 = Math.min(i0 + 1, end);
    const a = x - i0;
    const bm = start + Math.max(i0 - 1, 0) * NF;
    const b0 = start + i0 * NF;
    const b1 = start + i1 * NF;
    const b2 = start + Math.min(i0 + 2, end) * NF;
    const at = (base: number, k: number) => data[base + k] ?? 0;
    const o = out as FrameRecord;
    for (const [name, k] of this.fields) o[name] = at(b0, k) + (at(b1, k) - at(b0, k)) * a;
    const { moving, splined, quat } = this.smoothKeys();
    // Cubic Hermite through both frames' positions and velocities.
    const a2 = a * a;
    const a3 = a2 * a;
    const span = (i1 - i0) / this.hz;
    const h00 = 2 * a3 - 3 * a2 + 1;
    const h10 = (a3 - 2 * a2 + a) * span;
    const h01 = 3 * a2 - 2 * a3;
    const h11 = (a3 - a2) * span;
    for (const [name, kp, kv] of moving) o[name] = h00 * at(b0, kp) + h10 * at(b0, kv) + h01 * at(b1, kp) + h11 * at(b1, kv);
    // Catmull-Rom through the frame before, the two around t and the one after.
    const spline = (pm: number, p0: number, p1: number, p2: number) =>
      p0 + 0.5 * a * (p1 - pm + a * (2 * pm - 5 * p0 + 4 * p1 - p2 + a * (3 * (p0 - p1) + p2 - pm)));
    for (const [name, k] of splined) o[name] = spline(at(bm, k), at(b0, k), at(b1, k), at(b2, k));
    // Attitude: the same spline on the quaternion, each frame's turned to the short way round, normalised.
    const sign = (base: number) => {
      let dot = 0;
      for (const k of quat) dot += at(base, k) * at(b0, k);
      return dot < 0 ? -1 : 1;
    };
    const sm = sign(bm);
    const s1 = sign(b1);
    const s2 = sign(b2);
    let n = 0;
    for (const k of quat) {
      const v = spline(sm * at(bm, k), at(b0, k), s1 * at(b1, k), s2 * at(b2, k));
      n += v * v;
    }
    n = Math.sqrt(n) || 1;
    QUAT.forEach((q, i) => {
      const k = quat[i] ?? 0;
      o[q] = spline(sm * at(bm, k), at(b0, k), s1 * at(b1, k), s2 * at(b2, k)) / n;
    });
    for (const name of STEPPED) o[name] = at(b0, this.field(name));
    o.index = i0;
    o.ended = x >= end && this.outcomeOf(flight, s, r) > 0;
    return out as F;
  }

  private smooth: { moving: [string, number, number][]; splined: [string, number][]; quat: number[] } | null = null;

  /** Where the smoothly interpolated fields sit in a frame, for the fields this run records. */
  private smoothKeys(): { moving: [string, number, number][]; splined: [string, number][]; quat: number[] } {
    if (!this.smooth) {
      const moving: [string, number, number][] = [];
      for (const [p, v] of MOVING) {
        const kp = this.fields.get(p);
        const kv = this.fields.get(v);
        if (kp !== undefined && kv !== undefined) moving.push([p, kp, kv]);
      }
      const splined: [string, number][] = [];
      for (const name of SPLINED) {
        const k = this.fields.get(name);
        if (k !== undefined) splined.push([name, k]);
      }
      this.smooth = { moving, splined, quat: QUAT.map((q) => this.field(q)) };
    }
    return this.smooth;
  }

  /** One field over a whole attempt, e.g. the confidence for the in-flight sparkline. */
  series(flight: Flight, s: number, r: number, field: string): Float32Array {
    const end = this.endOf(flight, s, r);
    const out = new Float32Array(end + 1);
    const located = this.locate(flight, s, r);
    const k = this.fields.get(field);
    if (!located || k === undefined) return out;
    const [data, start] = located;
    for (let f = 0; f <= end; f++) out[f] = data[start + f * flight.NF + k] ?? 0;
    return out;
  }

  private field(name: string): number {
    const k = this.fields.get(name);
    if (k === undefined) throw new Error(`Run ${this.name} does not record ${name}`);
    return k;
  }

  /** Where attempt (s, r) lies in memory: the array and the index of its first value. */
  private locate(flight: Flight, s: number, r: number): [Float32Array, number] | null {
    if (!this.packed) return flight.data ? [flight.data, (s * flight.R + r) * flight.F * flight.NF] : null;
    const data = this.scenarioData.get(s);
    if (!(data instanceof Float32Array)) return null;
    return [data, (this.starts[s]?.[flight.exam * flight.R + r] ?? 0) * this.nf];
  }
}
