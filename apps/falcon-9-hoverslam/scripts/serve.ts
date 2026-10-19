// The viewer for development: `bun run dev`, then open http://localhost:8765. Bun bundles the TypeScript
// on the fly with hot reloading; public/ is served as is, with runs/runs.json listing the fetched runs.

import { readdir, stat } from "node:fs/promises";
import { join, normalize } from "node:path";
import index from "../index.html";

const PUBLIC = normalize(join(import.meta.dir, "../public"));
const PORT = Number(process.env.PORT ?? 8765);

interface Listing {
  name: string;
  exams: number;
  best: boolean;
}

/** Every fetched run, newest first, the one holding the best model at the top. */
async function listRuns(): Promise<Listing[]> {
  const dir = join(PUBLIC, "runs");
  const names = await readdir(dir).catch(() => [] as string[]);
  const runs: (Listing & { mtime: number })[] = [];
  for (const name of names) {
    const file = Bun.file(join(dir, name, "index.json"));
    if (!(await file.exists())) continue;
    const data = (await file.json()) as { exams?: unknown[]; best_exam?: number };
    runs.push({ name, exams: data.exams?.length ?? 0, best: data.best_exam !== undefined, mtime: (await stat(join(dir, name, "index.json"))).mtimeMs });
  }
  runs.sort((a, b) => Number(b.best) - Number(a.best) || b.mtime - a.mtime);
  return runs.map(({ name, exams, best }) => ({ name, exams, best }));
}

Bun.serve({
  port: PORT,
  development: true,
  routes: {
    "/": index,
    "/runs/runs.json": async () => Response.json(await listRuns(), { headers: { "Cache-Control": "no-store" } }),
  },
  async fetch(req) {
    const path = normalize(join(PUBLIC, decodeURIComponent(new URL(req.url).pathname)));
    if (!path.startsWith(PUBLIC)) return new Response("Forbidden", { status: 403 });
    const file = Bun.file(path);
    if (!(await file.exists())) return new Response("Not found", { status: 404 });
    // Flight recordings never change once written; everything else is served fresh.
    return new Response(file, { headers: path.endsWith(".bin") ? {} : { "Cache-Control": "no-store" } });
  },
});

console.log(`Viewer at http://localhost:${PORT}`);
