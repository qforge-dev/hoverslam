// Join a run and its continuation into one recording, so the viewer shows the whole story: learning from
// scratch, then the continued training that warm-started from one of its checkpoints.
//
//     bun scripts/join-runs.ts NAME FIRST:EXAM CONTINUATION      # e.g. first-flight:52 cont1-lr1-cur30
//
// The first run is cut at the exam the continuation started from (the continuation's own first exam is
// that same model, so it is dropped). The continuation's index (parameters, scenarios, frame fields) is
// kept; frames of the first run lacking newer fields get them filled in: the centre-of-mass height from
// the propellant left, zero for wave phases and slosh. Training steps and seconds already continue across
// the two; iterations are offset so they do too. The best model marked in either run stays marked.

import { link, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RUNS = join(import.meta.dir, "../public/runs");
const PROPELLANT_HEIGHT = 13.8;

interface Exam {
  name: string;
  iteration: number;
  steps: number;
  seconds: number;
  shape: [number, number, number, number];
  [key: string]: unknown;
}
interface Index {
  run: string;
  exams: Exam[];
  frame_fields: string[];
  scenarios: { key: string; params: Record<string, number> }[];
  best_exam?: number;
  [key: string]: unknown;
}

const readIndex = async (run: string) => (await Bun.file(join(RUNS, run, "index.json")).json()) as Index;
const examName = (i: number) => `exam_${String(i).padStart(4, "0")}`;

async function main(): Promise<void> {
  const [name, firstArg, second] = process.argv.slice(2);
  const [first, cutArg] = firstArg?.split(":") ?? [];
  const cut = Number(cutArg);
  if (!name || !first || !second || !Number.isInteger(cut)) throw new Error("usage: join-runs.ts NAME FIRST:EXAM CONTINUATION");
  const a = await readIndex(first);
  const b = await readIndex(second);
  const branch = a.exams[cut];
  if (!branch || b.exams[0]?.steps !== branch.steps) {
    throw new Error(`${second} does not continue from ${first} ${examName(cut)} (steps ${b.exams[0]?.steps} vs ${branch?.steps})`);
  }
  const fieldsA = a.frame_fields.slice(0, a.exams[0]!.shape[3]);
  const fieldsB = b.frame_fields.slice(0, b.exams[0]!.shape[3]);
  if (fieldsB.slice(0, fieldsA.length).join() !== fieldsA.join()) throw new Error("The continuation's frame fields do not extend the first run's");

  const out = join(RUNS, name);
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const exams: Exam[] = [];

  // The first run, up to the branch, with its frames widened to the continuation's fields.
  const [S, R, F] = a.exams[0]!.shape;
  const nA = fieldsA.length;
  const nB = fieldsB.length;
  const fuelAt = fieldsA.indexOf("fuel");
  for (let e = 0; e <= cut; e++) {
    const exam = a.exams[e]!;
    const src = new Float32Array(await Bun.file(join(RUNS, first, `${exam.name}.flights.bin`)).arrayBuffer());
    const dst = new Float32Array(S * R * F * nB);
    for (let s = 0; s < S; s++) {
      const P = b.scenarios[s]!.params;
      const dry = P.dry_mass ?? 25600;
      const comHeight = P.com_height ?? 15;
      for (let r = 0; r < R; r++) {
        for (let f = 0; f < F; f++) {
          const i = (s * R + r) * F + f;
          dst.set(src.subarray(i * nA, (i + 1) * nA), i * nB);
          const fuel = (src[i * nA + fuelAt] ?? 0) * (P.fuel_mass ?? 0);
          const extra: Record<string, number> = { com_z: (dry * comHeight + fuel * PROPELLANT_HEIGHT) / (dry + fuel) };
          fieldsB.slice(nA).forEach((field, k) => (dst[i * nB + nA + k] = extra[field] ?? 0));
        }
      }
    }
    const to = examName(exams.length);
    await Bun.write(join(out, `${to}.flights.bin`), dst);
    await link(join(RUNS, first, `${exam.name}.policy.bin`), join(out, `${to}.policy.bin`));
    exams.push({ ...exam, name: to, shape: [S, R, F, nB] });
  }
  // The continuation after its first exam, which is the branch model again.
  for (let e = 1; e < b.exams.length; e++) {
    const exam = b.exams[e]!;
    const to = examName(exams.length);
    for (const kind of ["flights", "policy"]) await link(join(RUNS, second, `${exam.name}.${kind}.bin`), join(out, `${to}.${kind}.bin`));
    exams.push({ ...exam, name: to, iteration: exam.iteration + branch.iteration });
  }

  const best = b.best_exam !== undefined ? cut + b.best_exam : a.best_exam !== undefined && a.best_exam <= cut ? a.best_exam : undefined;
  const index: Index = { ...b, run: name, exams, joined: [`${first} up to ${examName(cut)}`, second] };
  if (best === undefined) delete index.best_exam;
  else index.best_exam = best;
  await writeFile(join(out, "index.json"), JSON.stringify(index));
  console.log(`Joined ${first} (${cut + 1} exams) and ${second} (${b.exams.length - 1}) into ${name}${best !== undefined ? `, best model ${examName(best)}` : ""}`);
}

await main();
