// Preview the landing page: `bun landing/serve.ts`, then open http://localhost:8767.
const PORT = Number(process.env.PORT ?? 8767);
Bun.serve({
  port: PORT,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    const file = Bun.file(import.meta.dir + (path.endsWith("/") ? path + "index.html" : path));
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});
console.log(`Landing page on http://localhost:${PORT}`);
