"""Serve the viewer locally: `uv run python viewer/serve.py` then open http://localhost:8765."""

import http.server
import json
import socketserver
from pathlib import Path

ROOT = Path(__file__).parent
PORT = 8765


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path.split("?")[0] == "/runs/runs.json":
            runs = []
            for index in sorted(
                (ROOT / "runs").glob("*/index.json"),
                key=lambda p: p.stat().st_mtime,
                reverse=True,
            ):
                data = json.loads(index.read_text())
                runs.append({"name": index.parent.name, "exams": len(data.get("exams", [])), "best": "best_exam" in data})
            runs.sort(key=lambda r: not r["best"])  # the run holding the best model opens first
            body = json.dumps(runs).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def end_headers(self):
        # Always serve the newest viewer code; flight recordings can be cached, they never change.
        if not self.path.split("?")[0].endswith(".bin"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, format: str, *args: object) -> None:
        pass


if __name__ == "__main__":
    (ROOT / "runs").mkdir(exist_ok=True)
    with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Viewer at http://localhost:{PORT}")
        httpd.serve_forever()
