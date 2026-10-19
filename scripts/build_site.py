"""Build the static site for GitHub Pages: the viewer, the best model and a compact recording of training.

    uv run python scripts/build_site.py first-flight

The run keeps every checkpoint's statistics (charts, milestones) and every recorded attempt, packed:
- one file per scenario under training/, loaded when someone picks that scenario;
- each attempt only up to its end (exams record 60 s; most flights last about 20);
- every field as 16 bits over its own range (positions to about 5 cm).
Only the best model's weights ship, as model.bin. The full runs stay in the volume and in viewer/runs.
"""

import argparse
import json
import shutil
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
VIEWER = ROOT / "viewer"


def pack_run(name: str, out: Path) -> dict:
    src = VIEWER / "runs" / name
    index = json.loads((src / "index.json").read_text())
    exams = index["exams"]
    best = index.get("best_exam", len(exams) - 1)
    S, R, F, NF = exams[0]["shape"]
    fields = index["frame_fields"][:NF]
    o = fields.index("outcome")

    flights = [np.fromfile(src / f"{e['name']}.flights.bin", dtype=np.float32).reshape(S, R, F, NF) for e in exams]
    # Where each attempt ends: the first frame with an outcome, as the viewer reads it.
    ends = np.full((len(exams), S, R), F - 1, dtype=np.int32)
    outcomes = np.zeros((len(exams), S, R), dtype=np.int32)
    for e, d in enumerate(flights):
        for s in range(S):
            for r in range(R):
                hit = np.nonzero(d[s, r, :, o] > 0)[0]
                if len(hit):
                    ends[e, s, r] = hit[0]
                    outcomes[e, s, r] = int(d[s, r, hit[0], o])
    segments = lambda s: [flights[e][s, r, : ends[e, s, r] + 1] for e in range(len(exams)) for r in range(R)]
    every = np.concatenate([seg for s in range(S) for seg in segments(s)])
    lo, hi = every.min(0), every.max(0)
    span = np.where(hi > lo, hi - lo, 1.0)

    dst = out / "runs" / name
    (dst / "training").mkdir(parents=True, exist_ok=True)
    for s, scenario in enumerate(index["scenarios"]):
        frames = np.concatenate(segments(s))
        q = np.round((frames - lo) / span * 65535).clip(0, 65535).astype("<u2")
        (dst / "training" / f"{scenario['key']}.bin").write_bytes(q.tobytes())
    shutil.copy2(src / f"{exams[best]['name']}.policy.bin", dst / "model.bin")

    index["frame_fields"] = fields
    index["best_exam"] = best
    index["packed"] = {
        "lo": lo.tolist(),
        "hi": hi.tolist(),
        "ends": ends.reshape(len(exams), S * R).tolist(),  # per exam, [scenario * R + attempt]
        "outcomes": outcomes.reshape(len(exams), S * R).tolist(),
    }
    (dst / "index.json").write_text(json.dumps(index))
    return {"name": name, "exams": len(exams), "best": True}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("run", help="the run holding the best model (see scripts/evaluate.py --mark)")
    parser.add_argument("--out", default="site")
    args = parser.parse_args()
    out = ROOT / args.out
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree(VIEWER, out, ignore=shutil.ignore_patterns("runs", "serve.py", "__pycache__", ".DS_Store"))
    listing = [pack_run(args.run, out)]
    (out / "runs" / "runs.json").write_text(json.dumps(listing))
    (out / ".nojekyll").write_text("")
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print(f"Built {out.relative_to(ROOT)}: {args.run}, {size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
