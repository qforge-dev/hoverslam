// Give a fetched booster run a learned tower for Test the model: the tower pilot's exam model, copied beside the
// booster's as tower.bin and named in the run's index.json. Fetch both runs first (bun run fetch NAME); fetching the
// booster run again replaces its index.json, so attach again after.
//
//     bun scripts/attach-tower.ts BOOSTER_RUN TOWER_RUN/EXAM    # e.g. catch35s188-rare tower5alone-tower/exam_0060

import { copyFile } from "node:fs/promises";
import { join } from "node:path";

const RUNS = join(import.meta.dir, "..", "public", "runs");

async function main(): Promise<void> {
  const [booster, source] = process.argv.slice(2);
  if (!booster || !source?.includes("/")) throw new Error("usage: bun scripts/attach-tower.ts BOOSTER_RUN TOWER_RUN/EXAM");
  const [towerRun, exam] = source.split("/") as [string, string];
  const towerIndex = (await Bun.file(join(RUNS, towerRun, "index.json")).json()) as { pilot?: string; policy_layout: unknown };
  if (towerIndex.pilot !== "tower") throw new Error(`${towerRun} is not a tower's pilot's run`);
  await copyFile(join(RUNS, towerRun, `${exam}.policy.bin`), join(RUNS, booster, "tower.bin"));
  const path = join(RUNS, booster, "index.json");
  const index = (await Bun.file(path).json()) as Record<string, unknown>;
  index.tower = { file: "tower.bin", layout: towerIndex.policy_layout, source };
  await Bun.write(path, JSON.stringify(index));
  console.log(`${booster} now flies with the learned tower ${source}`);
}

await main();
