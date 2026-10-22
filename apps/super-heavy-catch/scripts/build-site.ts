// Build the static site for GitHub Pages: the bundled viewer, the best model and a compact recording of
// training. Published at /super-heavy/ on the gh-pages branch, beside Falcon 9's /falcon-9/.
//
//     bun run build [RUN]        # RUN defaults to the run holding the best model
//
// The run keeps every checkpoint's statistics (charts, milestones) and every recorded attempt, packed:
// one file per scenario under training/, loaded when someone picks that scenario; each attempt only up to
// its end (exams record 60 s, most flights last about 20); every field as 16 bits over its own range
// (positions to about 5 cm). Only the best model's weights ship, as model.bin. The full runs stay in the
// catch-flights volume and in public/runs.

import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const APP = join(import.meta.dir, "..");
const PUBLIC = join(APP, "public");
const OUT = join(APP, "site");

interface Exam {
  name: string;
  shape: [number, number, number, number];
}
interface Index {
  exams: Exam[];
  scenarios: { key: string }[];
  frame_fields: string[];
  best_exam?: number;
  tower?: unknown;
  [key: string]: unknown;
}

async function bestRun(): Promise<string> {
  for (const name of await readdir(join(PUBLIC, "runs"))) {
    const file = Bun.file(join(PUBLIC, "runs", name, "index.json"));
    if ((await file.exists()) && ((await file.json()) as Index).best_exam !== undefined) return name;
  }
  throw new Error("No run is marked with a best model: fetch a run first (bun run fetch RUN)");
}

async function packRun(name: string): Promise<{ name: string; exams: number; best: true }> {
  const src = join(PUBLIC, "runs", name);
  const index = (await Bun.file(join(src, "index.json")).json()) as Index;
  const exams = index.exams;
  const best = index.best_exam ?? exams.length - 1;
  const [S, R, F, NF] = exams[0]?.shape ?? [0, 0, 0, 0];
  const fields = index.frame_fields.slice(0, NF);
  const o = fields.indexOf("outcome");
  const flights = await Promise.all(exams.map(async (e) => new Float32Array(await Bun.file(join(src, `${e.name}.flights.bin`)).arrayBuffer())));

  // Where each attempt ends: the first frame with an outcome, as the viewer reads it.
  const ends = exams.map(() => new Array<number>(S * R).fill(F - 1));
  const outcomes = exams.map(() => new Array<number>(S * R).fill(0));
  const base = (s: number, r: number, f: number) => ((s * R + r) * F + f) * NF;
  flights.forEach((d, e) => {
    for (let s = 0; s < S; s++) {
      for (let r = 0; r < R; r++) {
        for (let f = 0; f < F; f++) {
          const v = d[base(s, r, f) + o] ?? 0;
          if (v > 0) {
            ends[e]![s * R + r] = f;
            outcomes[e]![s * R + r] = Math.trunc(v);
            break;
          }
        }
      }
    }
  });
  // Each field's range over every kept frame.
  const lo = new Array<number>(NF).fill(Infinity);
  const hi = new Array<number>(NF).fill(-Infinity);
  const eachFrame = (s: number, visit: (value: (k: number) => number) => void) => {
    flights.forEach((d, e) => {
      for (let r = 0; r < R; r++) {
        for (let f = 0; f <= ends[e]![s * R + r]!; f++) visit((k) => d[base(s, r, f) + k] ?? 0);
      }
    });
  };
  for (let s = 0; s < S; s++) {
    eachFrame(s, (value) => {
      for (let k = 0; k < NF; k++) {
        const v = value(k);
        if (v < lo[k]!) lo[k] = v;
        if (v > hi[k]!) hi[k] = v;
      }
    });
  }
  const span = lo.map((l, k) => (hi[k]! > l ? hi[k]! - l : 1));

  const dst = join(OUT, "runs", name);
  await mkdir(join(dst, "training"), { recursive: true });
  for (let s = 0; s < S; s++) {
    const values: number[] = [];
    eachFrame(s, (value) => {
      for (let k = 0; k < NF; k++) values.push(Math.min(Math.max(Math.round(((value(k) - lo[k]!) / span[k]!) * 65535), 0), 65535));
    });
    await Bun.write(join(dst, "training", `${index.scenarios[s]?.key}.bin`), new Uint16Array(values));
  }
  await cp(join(src, `${exams[best]?.name}.policy.bin`), join(dst, "model.bin"));
  // A learned tower for Test the model, when one is attached (scripts/attach-tower.ts).
  if (index.tower) await cp(join(src, "tower.bin"), join(dst, "tower.bin"));
  const packed = { ...index, frame_fields: fields, best_exam: best, packed: { lo, hi, ends, outcomes } };
  await writeFile(join(dst, "index.json"), JSON.stringify(packed));
  return { name, exams: exams.length, best: true };
}

async function main(): Promise<void> {
  const run = process.argv[2] ?? (await bestRun());
  await rm(OUT, { recursive: true, force: true });
  const built = await Bun.build({ entrypoints: [join(APP, "index.html")], outdir: OUT, minify: true });
  if (!built.success) throw new AggregateError(built.logs, "The viewer did not build");
  await cp(join(PUBLIC, "params.json"), join(OUT, "params.json"));
  await cp(join(PUBLIC, "sounds"), join(OUT, "sounds"), { recursive: true });
  const listing = [await packRun(run)];
  await writeFile(join(OUT, "runs", "runs.json"), JSON.stringify(listing));
  await writeFile(join(OUT, ".nojekyll"), "");
  const size = (await Array.fromAsync(new Bun.Glob("**/*").scan({ cwd: OUT, dot: true }))).reduce((a, f) => a + Bun.file(join(OUT, f)).size, 0);
  console.log(`Built site/ with ${run}: ${(size / 1e6).toFixed(1)} MB`);
}

await main();
