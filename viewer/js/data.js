// Loading a training run's flight log, reading frames, and finding milestones in its exams.

export async function listRuns() {
  try {
    const res = await fetch("runs/runs.json", { cache: "no-store" });
    if (res.ok) return await res.json();
  } catch {}
  return [];
}

export class Run {
  static async load(name) {
    const res = await fetch(`runs/${name}/index.json`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Cannot load run ${name}: ${res.status}`);
    const run = new Run(name, await res.json());
    return run;
  }

  constructor(name, index) {
    this.name = name;
    this.index = index;
    // Trust the recorded frame size: some runs list more field names than their frames hold.
    this.nf = index.exams[0]?.shape?.[3] ?? index.frame_fields.length;
    this.fields = Object.fromEntries(index.frame_fields.slice(0, this.nf).map((f, i) => [f, i]));
    this.flights = new Map();
    this.pending = new Map();
  }

  get exams() { return this.index.exams; }
  get scenarios() { return this.index.scenarios; }
  get hz() { return this.index.frame_hz; }

  async flightsOf(examIndex) {
    if (this.flights.has(examIndex)) return this.flights.get(examIndex);
    if (this.pending.has(examIndex)) return this.pending.get(examIndex);
    const exam = this.exams[examIndex];
    const p = fetch(`runs/${this.name}/${exam.name}.flights.bin`)
      .then((r) => { if (!r.ok) throw new Error(`missing ${exam.name}`); return r.arrayBuffer(); })
      .then((buf) => {
        const data = new Float32Array(buf);
        const [S, R, F, NF] = exam.shape;
        const flight = { data, S, R, F, NF };
        // The end of each attempt: the first frame whose outcome is set.
        flight.ends = new Int32Array(S * R).fill(F - 1);
        flight.outcomes = new Int32Array(S * R);
        const o = this.fields.outcome;
        for (let s = 0; s < S; s++) for (let r = 0; r < R; r++) {
          for (let f = 0; f < F; f++) {
            const v = data[((s * R + r) * F + f) * NF + o];
            if (v > 0) { flight.ends[s * R + r] = f; flight.outcomes[s * R + r] = v; break; }
          }
        }
        this.flights.set(examIndex, flight);
        this.pending.delete(examIndex);
        return flight;
      });
    this.pending.set(examIndex, p);
    return p;
  }

  // An interpolated frame at time t (seconds) as an object keyed by field name.
  frame(flight, s, r, t, out = {}) {
    const { data, R, F, NF } = flight;
    const end = flight.ends[s * R + r];
    const x = Math.min(Math.max(t * this.hz, 0), end);
    const i0 = Math.floor(x), i1 = Math.min(i0 + 1, end), a = x - i0;
    const b0 = ((s * R + r) * F + i0) * NF, b1 = ((s * R + r) * F + i1) * NF;
    for (const [name, k] of Object.entries(this.fields)) out[name] = data[b0 + k] + (data[b1 + k] - data[b0 + k]) * a;
    // Quaternion: normalised lerp, taking the short way round.
    let dot = 0;
    for (const q of ["qw", "qx", "qy", "qz"]) dot += data[b0 + this.fields[q]] * data[b1 + this.fields[q]];
    const sgn = dot < 0 ? -1 : 1;
    let n = 0;
    for (const q of ["qw", "qx", "qy", "qz"]) {
      out[q] = data[b0 + this.fields[q]] * (1 - a) + sgn * data[b1 + this.fields[q]] * a;
      n += out[q] * out[q];
    }
    n = Math.sqrt(n) || 1;
    for (const q of ["qw", "qx", "qy", "qz"]) out[q] /= n;
    out.outcome = data[b0 + this.fields.outcome];
    out.contacts = data[b0 + this.fields.contacts];
    out.engine_on = data[b0 + this.fields.engine_on];
    out.starting = data[b0 + this.fields.starting];
    out.gps_out = data[b0 + this.fields.gps_out];
    out.index = i0;
    out.ended = x >= end && flight.outcomes[s * R + r] > 0;
    return out;
  }

  // A series of one field over an attempt, for the in-flight confidence sparkline.
  series(flight, s, r, field) {
    const { data, R, F, NF } = flight;
    const end = flight.ends[s * R + r];
    const k = this.fields[field];
    const out = new Float32Array(end + 1);
    for (let f = 0; f <= end; f++) out[f] = data[((s * R + r) * F + f) * NF + k];
    return out;
  }
}

export const OUTCOME_NAMES = ["flying", "landed", "crashed", "tipped", "splashed", "lost", "timeout"];

// Moments worth marking on the training timeline, from the exam statistics alone.
export function findMilestones(run) {
  const exams = run.exams;
  const inside = run.scenarios.filter((s) => s.in_training).map((s) => s.key);
  const found = [];
  const once = (key, title, detail, test) => {
    const i = exams.findIndex(test);
    if (i >= 0) found.push({ key, exam: i, title, detail });
  };
  const st = (e, k) => e.stats[k] ?? {};
  once("engine", "Discovers the engine", "Lights the engine on purpose in calm conditions", (e) => (st(e, "calm").ignitions ?? 0) >= 0.9);
  once("upright", "Stays upright", "Nine of ten calm attempts end without losing control", (e) => (st(e, "calm").rate_lost ?? 1) < 0.1 && (st(e, "calm").rate_splashed ?? 1) < 0.5);
  once("deck", "Finds the droneship", "Most calm attempts reach the deck", (e) => (st(e, "calm").rate_splashed ?? 1) < 0.25 && (st(e, "calm").rate_lost ?? 1) < 0.25);
  once("first", "First landing", "A landing in any exam scenario", (e) => Object.values(e.stats).some((s) => s.landing_rate > 0));
  once("calm50", "Lands half the time", "50% of calm attempts land", (e) => (st(e, "calm").landing_rate ?? 0) >= 0.5);
  once("calm90", "Reliable in calm weather", "90% of calm attempts land", (e) => (st(e, "calm").landing_rate ?? 0) >= 0.9);
  once("hoverslam", "Learns the hoverslam", "Lights the landing burn below 1.2 km and still lands", (e) => (st(e, "calm").landing_rate ?? 0) >= 0.5 && (st(e, "calm").burn_altitude ?? 1e9) < 1200);
  once("soft", "Soft touch", "Average touchdown below 3 m/s", (e) => (st(e, "calm").landing_rate ?? 0) >= 0.5 && (st(e, "calm").touchdown_speed ?? 99) < 3);
  once("waves", "Times the waves", "80% landings on a rough sea", (e) => (st(e, "rough_sea").landing_rate ?? 0) >= 0.8);
  once("storm", "Survives the storm", "Half of the storm attempts land", (e) => (st(e, "storm").landing_rate ?? 0) >= 0.5);
  once("burst", "Rides out a microburst", "Half of the microburst attempts land", (e) => (st(e, "microburst").landing_rate ?? 0) >= 0.5);
  once("blind", "Flies half-blind", "Half of the degraded-sensor attempts land", (e) => (st(e, "degraded").landing_rate ?? 0) >= 0.5);
  once("all", "Masters every condition", "90% landings averaged over all trained scenarios", (e) => inside.reduce((a, k) => a + (st(e, k).landing_rate ?? 0), 0) / inside.length >= 0.9);
  once("mars", "Lands on Mars", "A landing on Mars, which it never trained for", (e) => (st(e, "mars").landing_rate ?? 0) > 0);
  return found.sort((a, b) => a.exam - b.exam);
}

export function formatSteps(n) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}k`;
  return `${n}`;
}

export function formatDuration(s) {
  if (s < 60) return `${s.toFixed(0)}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m ${String(Math.floor(s % 60)).padStart(2, "0")}s`;
  return `${Math.floor(s / 3600)}h ${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}m`;
}
