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
    // A packed run (the published page, see scripts/build_site.py) holds one compact file per scenario
    // and only the best model; a full run (local) holds every exam's flights and weights.
    this.packed = index.packed ?? null;
    // Trust the recorded size: some runs list more field names than their frames hold.
    this.nf = this.packed ? this.packed.lo.length : index.exams[0]?.shape?.[3] ?? index.frame_fields.length;
    this.fields = Object.fromEntries(index.frame_fields.slice(0, this.nf).map((f, i) => [f, i]));
    this.flights = new Map();
    this.pending = new Map();
    this.scenarioData = new Map();
    if (this.packed) {
      // Where each attempt starts in its scenario's file: attempts are stored exam by exam, each up to its end.
      const [S, R] = index.exams[0].shape;
      this.starts = Array.from({ length: S }, (_, s) => {
        const starts = new Int32Array(index.exams.length * R);
        let at = 0;
        for (let e = 0; e < index.exams.length; e++) for (let r = 0; r < R; r++) {
          starts[e * R + r] = at;
          at += this.packed.ends[e][s * R + r] + 1;
        }
        return starts;
      });
    }
  }

  // The weights of a checkpoint's model, for flying it live. A packed run ships only the best one.
  policyUrl(examIndex) {
    return this.packed ? `runs/${this.name}/model.bin` : `runs/${this.name}/${this.exams[examIndex].name}.policy.bin`;
  }

  // Packed runs: fetch and decode one scenario's recording of every checkpoint, once.
  loadScenario(s) {
    if (!this.packed) return Promise.resolve();
    if (this.scenarioData.has(s)) return this.scenarioData.get(s);
    const key = this.scenarios[s].key;
    const { lo, hi } = this.packed;
    const p = fetch(`runs/${this.name}/training/${key}.bin`)
      .then((r) => { if (!r.ok) throw new Error(`missing ${key}`); return r.arrayBuffer(); })
      .then((buf) => {
        const q = new Uint16Array(buf);
        const data = new Float32Array(q.length);
        const nf = this.nf;
        for (let i = 0; i < q.length; i++) {
          const k = i % nf;
          data[i] = lo[k] + ((hi[k] - lo[k]) * q[i]) / 65535;
        }
        this.scenarioData.set(s, data);
        return data;
      });
    this.scenarioData.set(s, p);
    return p;
  }

  // Where attempt (s, r) of a flight lies in memory: the array and the index of its first value.
  locate(flight, s, r) {
    if (!this.packed) return [flight.data, (s * flight.R + r) * flight.F * flight.NF];
    const data = this.scenarioData.get(s);
    return [data instanceof Float32Array ? data : null, this.starts[s][flight.exam * flight.R + r] * this.nf];
  }

  get exams() { return this.index.exams; }
  get scenarios() { return this.index.scenarios; }
  get hz() { return this.index.frame_hz; }

  async flightsOf(examIndex) {
    if (this.flights.has(examIndex)) return this.flights.get(examIndex);
    if (this.packed) {
      const [S, R, F] = this.exams[examIndex].shape;
      const flight = {
        exam: examIndex, S, R, F, NF: this.nf,
        ends: Int32Array.from(this.packed.ends[examIndex]),
        outcomes: Int32Array.from(this.packed.outcomes[examIndex]),
      };
      this.flights.set(examIndex, flight);
      return flight;
    }
    if (this.pending.has(examIndex)) return this.pending.get(examIndex);
    const exam = this.exams[examIndex];
    const p = fetch(`runs/${this.name}/${exam.name}.flights.bin`)
      .then((r) => { if (!r.ok) throw new Error(`missing ${exam.name}`); return r.arrayBuffer(); })
      .then((buf) => {
        const data = new Float32Array(buf);
        const [S, R, F, NF] = exam.shape;
        const flight = { exam: examIndex, data, S, R, F, NF };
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
    const { R, NF } = flight;
    const [data, start] = this.locate(flight, s, r);
    if (!data) return out; // a packed scenario still loading
    const end = flight.ends[s * R + r];
    const x = Math.min(Math.max(t * this.hz, 0), end);
    const i0 = Math.floor(x), i1 = Math.min(i0 + 1, end), a = x - i0;
    const b0 = start + i0 * NF, b1 = start + i1 * NF;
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
    const { R, NF } = flight;
    const [data, start] = this.locate(flight, s, r);
    const end = flight.ends[s * R + r];
    const k = this.fields[field];
    const out = new Float32Array(end + 1);
    if (data) for (let f = 0; f <= end; f++) out[f] = data[start + f * NF + k];
    return out;
  }
}

export const OUTCOME_NAMES = ["flying", "landed", "crashed", "tipped", "splashed", "lost", "timeout"];

// The kinds of progress, each with its colour on the charts and the timeline.
export const MILESTONE_KINDS = {
  control: ["Control", "#c3a6dd"],
  aim: ["Aim", "#8fb8d8"],
  landing: ["Landing", "#b5d7b4"],
  weather: ["Weather", "#7fc8c0"],
  finesse: ["Finesse", "#e9d29a"],
  curriculum: ["Curriculum", "#a3aca4"],
};

// Moments worth marking on the training timeline, from the exam statistics alone. Each one is the first
// checkpoint where its condition holds.
export function findMilestones(run) {
  const exams = run.exams;
  const inside = run.scenarios.filter((s) => s.in_training).map((s) => s.key);
  const has = (key) => run.scenarios.some((s) => s.key === key);
  const title = (key) => run.scenarios.find((s) => s.key === key)?.title ?? key;
  const found = [];
  const once = (kind, key, name, detail, test) => {
    const i = exams.findIndex((e) => { try { return test(e); } catch { return false; } });
    if (i >= 0) found.push({ key, kind, exam: i, title: name, detail });
  };
  const st = (e, k) => e.stats[k] ?? {};
  const calm = (e) => st(e, "calm");
  const lands = (e, k, r = 0) => (st(e, k).landing_rate ?? 0) > r;
  const reachesDeck = (s) => (s.rate_landed ?? 0) + (s.rate_crashed ?? 0) + (s.rate_tipped ?? 0);
  const landedIn = (e) => inside.filter((k) => lands(e, k)).length;

  // Control: from tumbling and splashing to a booster that flies.
  once("control", "engine", "Discovers the engine", "Lights the engine on purpose in calm conditions", (e) => (calm(e).ignitions ?? 0) >= 0.9);
  once("control", "upright", "Stays upright", "Nine of ten calm attempts end without losing control", (e) => (calm(e).rate_lost ?? 1) < 0.1 && (calm(e).rate_splashed ?? 1) < 0.5);
  once("control", "oneburn", "One burn, no relights", "Lights the engine once and keeps it lit to the end", (e) => Math.abs((calm(e).ignitions ?? 0) - 1) < 0.08 && (calm(e).rate_lost ?? 1) < 0.2);
  once("control", "notimeout", "Commits to the descent", "Stops hovering until the clock runs out", (e) => (calm(e).ignitions ?? 0) >= 0.9 && (calm(e).rate_timeout ?? 1) === 0 && (calm(e).rate_lost ?? 1) < 0.2);
  // Aim: getting to the droneship at all, then to its centre.
  once("aim", "firsthit", "Hits the droneship", "An attempt reaches the deck for the first time, landed or not", (e) => reachesDeck(calm(e)) > 0);
  once("aim", "deck", "Finds the droneship", "Most calm attempts reach the deck", (e) => (calm(e).rate_splashed ?? 1) < 0.25 && (calm(e).rate_lost ?? 1) < 0.25);
  once("aim", "aim20", "Aims within 20 m", "Half of calm attempts reach the deck, within 20 m of the target on average", (e) => reachesDeck(calm(e)) >= 0.5 && (calm(e).miss_distance ?? 1e9) < 20);
  once("aim", "aim10", "Aims within 10 m", "Most calm attempts reach the deck, within 10 m of the target on average", (e) => reachesDeck(calm(e)) >= 0.6 && (calm(e).miss_distance ?? 1e9) < 10);
  once("aim", "bullseye", "Bullseye", "Calm attempts end within 4 m of the centre of the deck", (e) => reachesDeck(calm(e)) >= 0.7 && (calm(e).miss_distance ?? 1e9) < 4);
  // Landing: the first one, then reliability.
  once("landing", "first", "First landing", "A landing in any exam scenario", (e) => Object.values(e.stats).some((s) => (s.landing_rate ?? 0) > 0));
  once("landing", "calm10", "Lands one in ten", "10% of calm attempts land", (e) => (calm(e).landing_rate ?? 0) >= 0.1);
  once("landing", "calm25", "Lands one in four", "25% of calm attempts land", (e) => (calm(e).landing_rate ?? 0) >= 0.25);
  once("landing", "calm50", "Lands half the time", "50% of calm attempts land", (e) => (calm(e).landing_rate ?? 0) >= 0.5);
  once("landing", "calm75", "Lands three in four", "75% of calm attempts land", (e) => (calm(e).landing_rate ?? 0) >= 0.75);
  once("landing", "calm90", "Reliable in calm weather", "90% of calm attempts land", (e) => (calm(e).landing_rate ?? 0) >= 0.9);
  once("landing", "nocrash", "Stops crashing", "Fewer than one calm attempt in ten hits the deck too hard", (e) => (calm(e).landing_rate ?? 0) >= 0.3 && (calm(e).rate_crashed ?? 1) < 0.1);
  once("landing", "notip", "Stops tipping over", "Almost no calm landing topples after touchdown", (e) => (calm(e).landing_rate ?? 0) >= 0.3 && (calm(e).rate_tipped ?? 1) < 0.05);
  once("landing", "three", "Lands in three conditions", "Landings in three different trained scenarios", (e) => landedIn(e) >= 3);
  once("landing", "every", "Lands in every condition", "At least one landing in every trained scenario", (e) => landedIn(e) === inside.length);
  // Weather and trouble: the first landing in each harder scenario, then mastering it.
  for (const [key, verb] of [["breezy", "First landing in a breeze"], ["shear", "First landing through wind shear"], ["rough_sea", "First landing on a rough sea"], ["storm", "First landing in a storm"], ["microburst", "Survives a microburst"], ["low_fuel", "Lands on fumes"], ["hot_approach", "Saves a hot approach"], ["degraded", "Lands half-blind"]]) {
    if (has(key)) once("weather", `first_${key}`, verb, `A landing in the ${title(key).toLowerCase()} exam`, (e) => lands(e, key));
  }
  once("weather", "waves", "Times the waves", "80% landings on a rough sea", (e) => (st(e, "rough_sea").landing_rate ?? 0) >= 0.8);
  once("weather", "storm", "Masters the storm", "Half of the storm attempts land", (e) => (st(e, "storm").landing_rate ?? 0) >= 0.5);
  once("weather", "burst", "Rides out microbursts", "Half of the microburst attempts land", (e) => (st(e, "microburst").landing_rate ?? 0) >= 0.5);
  once("weather", "blind", "Flies half-blind", "Half of the degraded-sensor attempts land", (e) => (st(e, "degraded").landing_rate ?? 0) >= 0.5);
  once("weather", "all", "Masters every condition", "90% landings averaged over all trained scenarios", (e) => inside.reduce((a, k) => a + (st(e, k).landing_rate ?? 0), 0) / inside.length >= 0.9);
  if (has("mars")) once("weather", "mars", "Lands on Mars", "A landing on Mars, which it never trained for", (e) => lands(e, "mars"));
  // Finesse: flying it like the real thing.
  once("finesse", "later", "Burns later", "Lights the landing burn below 2 km and still lands", (e) => (calm(e).landing_rate ?? 0) >= 0.2 && (calm(e).burn_altitude ?? 1e9) < 2000);
  once("finesse", "hoverslam", "Learns the hoverslam", "Lights the landing burn below 1.2 km and still lands", (e) => (calm(e).landing_rate ?? 0) >= 0.5 && (calm(e).burn_altitude ?? 1e9) < 1200);
  once("finesse", "gentle", "Gentle touchdowns", "Average touchdown below 5 m/s", (e) => (calm(e).landing_rate ?? 0) >= 0.3 && (calm(e).touchdown_speed ?? 99) < 5);
  once("finesse", "soft", "Soft touch", "Average touchdown below 3 m/s", (e) => (calm(e).landing_rate ?? 0) >= 0.5 && (calm(e).touchdown_speed ?? 99) < 3);
  once("finesse", "fuel", "Saves fuel", "Lands with more than a third of the propellant left", (e) => (calm(e).landing_rate ?? 0) >= 0.3 && (calm(e).fuel_left ?? 0) > 0.33);
  // Curriculum: how hard the world it trains in has become.
  for (const level of [0.25, 0.5, 0.75, 1]) {
    once("curriculum", `level${level}`, level < 1 ? `Curriculum at ${level * 100}%` : "Full difficulty",
      level < 1 ? `Earned harder training weather: ${level * 100}% of the full range` : "Trains in the full range of weather and faults",
      (e) => (e.difficulty ?? 0) >= level);
  }
  return found.sort((a, b) => a.exam - b.exam || Object.keys(MILESTONE_KINDS).indexOf(a.kind) - Object.keys(MILESTONE_KINDS).indexOf(b.kind));
}

// How many practice flights the model had flown by a checkpoint. Training logs steps, not flights, so this
// divides the steps between exams by how long flights lasted then (the exams' mean flight time): an estimate.
export function practiceFlights(run, upto) {
  const inside = run.scenarios.filter((s) => s.in_training).map((s) => s.key);
  const dt = 0.05; // the flight computer's step
  let total = 0, previous = 0;
  for (const e of run.exams.slice(0, upto + 1)) {
    const seconds = inside.reduce((a, k) => a + (e.stats[k]?.flight_time ?? 0), 0) / inside.length;
    total += (e.steps - previous) / Math.max(seconds / dt, 1);
    previous = e.steps;
  }
  return total;
}

// The weights of the part that flies (the actor; the critic only judges during training).
export function pilotParameters(run) {
  return (run.index.policy_layout ?? [])
    .filter((p) => p.name.startsWith("actor."))
    .reduce((a, p) => a + p.shape.reduce((x, y) => x * y, 1), 0);
}

export function formatCount(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  return `${Math.round(n)}`;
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
