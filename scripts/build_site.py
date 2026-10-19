"""Build the static site for GitHub Pages: the viewer plus a trimmed copy of the featured training runs.

    python3 scripts/build_site.py wave3g2-cur30fast-lr7 --out site --max-exams 36

The first run named opens by default. Each run keeps evenly spread checkpoints, always including the
first, the last and the best model, so the page stays well under GitHub Pages' size limits.
"""

import argparse
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIEWER = ROOT / "viewer"


def pick(n: int, keep: set[int], limit: int) -> list[int]:
    if n <= limit:
        return list(range(n))
    spread = {round(i * (n - 1) / (limit - 1)) for i in range(limit)}
    return sorted(spread | {0, n - 1} | {k for k in keep if 0 <= k < n})


def copy_run(name: str, out: Path, limit: int) -> dict:
    src = VIEWER / "runs" / name
    index = json.loads((src / "index.json").read_text())
    exams = index["exams"]
    best = index.get("best_exam")
    chosen = pick(len(exams), {best} if best is not None else set(), limit)
    dst = out / "runs" / name
    dst.mkdir(parents=True, exist_ok=True)
    for i in chosen:
        for kind in ("flights", "policy"):
            shutil.copy2(src / f"{exams[i]['name']}.{kind}.bin", dst / f"{exams[i]['name']}.{kind}.bin")
    index["exams"] = [exams[i] for i in chosen]
    if best is not None:
        index["best_exam"] = chosen.index(best)
    (dst / "index.json").write_text(json.dumps(index))
    return {"name": name, "exams": len(chosen), "best": best is not None}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("runs", nargs="+")
    parser.add_argument("--out", default="site")
    parser.add_argument("--max-exams", type=int, default=36)
    args = parser.parse_args()
    out = ROOT / args.out
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree(VIEWER, out, ignore=shutil.ignore_patterns("runs", "serve.py", "__pycache__", ".DS_Store"))
    listing = [copy_run(name, out, args.max_exams) for name in args.runs]
    (out / "runs" / "runs.json").write_text(json.dumps(listing))
    (out / ".nojekyll").write_text("")
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print(f"Built {out.relative_to(ROOT)}: {len(listing)} runs, {size / 1e6:.0f} MB")


if __name__ == "__main__":
    main()
