"""Pull one recorded flight of each deployed pilot into landing/og/flights.json, for the share images.

    python3 landing/scripts/flight-data.py

Each flight is the best model's attempt in calm weather from its run's exams (public/runs, fetched with the
apps' `bun run fetch`): time, altitude, horizontal distance to where it ends, speed, tilt toward the target,
thrust (0 to 1) and engine on, at 10 Hz.
"""

import json
import math
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
FLIGHTS = {
    # name: (run directory, scenario, attempt)
    "falcon-9": (ROOT / "apps/falcon-9-hoverslam/public/runs/scratch12r64-dials-decay-capped", "calm", 0),
    "super-heavy": (ROOT / "apps/super-heavy-catch/public/runs/catch35s188-rare", "calm", 1),
}


def flight(run: Path, scenario: str, attempt: int) -> dict:
    index = json.loads((run / "index.json").read_text())
    exam = index["exams"][index["best_exam"]]
    S, R, F, NF = exam["shape"]
    fields = index["frame_fields"]
    data = np.fromfile(run / f"{exam['name']}.flights.bin", dtype=np.float32).reshape(S, R, F, NF)
    s = [sc["key"] for sc in index["scenarios"]].index(scenario)
    a = data[s, attempt]
    col = {k: a[:, fields.index(k)] for k in fields}
    end = int(np.argmax(col["outcome"] > 0))
    assert col["outcome"][end] == 1, "pick an attempt that landed"
    # Direction from the start toward where it ends, for the sign of the tilt.
    d = np.array([col["x"][end] - col["x"][0], col["y"][end] - col["y"][0]])
    d /= np.linalg.norm(d)
    peak = float(col["thrust"][: end + 1].max())
    out = []
    for i in range(end + 1):
        w, x, y, z = (float(col[k][i]) for k in ("qw", "qx", "qy", "qz"))
        # The booster's long axis: the body z axis rotated into the world.
        ax = 2 * (x * z + w * y)
        ay = 2 * (y * z - w * x)
        az = 1 - 2 * (x * x + y * y)
        tilt = math.degrees(math.atan2(ax * d[0] + ay * d[1], az))
        dist = math.hypot(float(col["x"][i] - col["x"][end]), float(col["y"][i] - col["y"][end]))
        speed = math.sqrt(sum(float(col[k][i]) ** 2 for k in ("vx", "vy", "vz")))
        out.append({
            "t": round(float(col["t"][i]), 2), "z": round(float(col["z"][i]), 1), "d": round(dist, 1), "speed": round(speed, 1),
            "tilt": round(tilt, 2), "thrust": round(float(col["thrust"][i]) / peak, 3), "on": bool(col["engine_on"][i] > 0.5),
        })
    return {"run": index["run"] if isinstance(index["run"], str) else run.name, "exam": exam["name"], "scenario": scenario, "frames": out}


def main() -> None:
    result = {name: flight(*spec) for name, spec in FLIGHTS.items()}
    path = ROOT / "landing/og/flights.json"
    path.write_text(json.dumps(result, separators=(",", ":")))
    for name, f in result.items():
        fr = f["frames"]
        lit = next(p for p in fr if p["on"])
        print(f"{name}: {len(fr)} frames, {fr[0]['z']:.0f} m at {fr[0]['speed'] * 3.6:.0f} km/h, engine on at {lit['z']:.0f} m "
              f"(t={lit['t']:.1f}), ends at {fr[-1]['z']:.1f} m, {fr[-1]['speed']:.2f} m/s, t={fr[-1]['t']:.1f}")


if __name__ == "__main__":
    main()
