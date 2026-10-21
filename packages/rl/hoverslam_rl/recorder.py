"""The flight log of a training run: index.json plus, per exam, the recorded flights and the policy, as files the
viewer reads."""

import json
from pathlib import Path
from typing import Any

import numpy as np

from hoverslam_rl.ppo import Normalizer, Params, log_std_of


def policy_blob(params: Params, norm: Normalizer, noise: bool = False) -> tuple[bytes, list[dict]]:
    """Weights as one float32 blob plus a layout, so a browser can run the policy and critic. With NOISE the
    exploration noise too, so a continued model starts from it, not from a guess (the browser ignores it)."""
    parts: list[tuple[str, np.ndarray]] = [("norm_mean", np.asarray(norm.mean)), ("norm_var", np.asarray(norm.var))]
    for net in ("actor", "critic"):
        for i, layer in enumerate(params[net]):
            parts.append((f"{net}.{i}.w", np.asarray(layer["w"])))
            parts.append((f"{net}.{i}.b", np.asarray(layer["b"])))
    if noise:
        parts.append(("log_std", np.asarray(log_std_of(params))))
    layout, offset, blobs = [], 0, []
    for name, arr in parts:
        arr = arr.astype(np.float32)
        layout.append({"name": name, "shape": list(arr.shape), "offset": offset})
        offset += arr.size
        blobs.append(arr.ravel())
    return np.concatenate(blobs).tobytes(), layout


def clean(stats: dict) -> dict:
    """Replace NaN by None so the index stays valid JSON."""
    return {
        k: {kk: (None if isinstance(vv, float) and np.isnan(vv) else vv) for kk, vv in v.items()} for k, v in stats.items()
    }


class Recorder:
    """Writes the flight log of one training run. `meta` is the mission's part of the index: frame fields and rate,
    scenarios, parameters and the like, written once when the log is new. NOISE: the policy files carry the
    exploration noise (policy_blob). LEVELS: the name each exam's curriculum level per slider is kept under."""

    def __init__(self, root: Path, run: str, config: dict, meta: dict[str, Any], noise: bool = False, levels: str = "difficulties"):
        self.root = root
        self.noise = noise
        self.levels = levels
        self.root.mkdir(parents=True, exist_ok=True)
        self.index_path = root / "index.json"
        self.index: dict[str, Any]
        if self.index_path.exists():
            self.index = json.loads(self.index_path.read_text())
        else:
            self.index = {"run": run, "config": config, **meta, "exams": []}

    def write(self, *, iteration: int, steps: int, seconds: float, difficulty: float, frames, stats, params, norm, worlds=None, difficulties=None):
        name = f"exam_{len(self.index['exams']):04d}"
        flights = np.asarray(frames, dtype=np.float32)
        (self.root / f"{name}.flights.bin").write_bytes(flights.tobytes())
        blob, layout = policy_blob(params, norm, self.noise)
        (self.root / f"{name}.policy.bin").write_bytes(blob)
        self.index["policy_layout"] = layout
        self.index["exams"].append(
            {
                "name": name,
                "iteration": iteration,
                "steps": steps,
                "seconds": seconds,
                "difficulty": difficulty,
                **({self.levels: difficulties} if difficulties else {}),
                "shape": list(flights.shape),
                "stats": clean(stats),
                **({"range": clean(worlds)} if worlds else {}),
            }
        )
        self.flush()

    def flush(self) -> None:
        tmp = self.index_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.index, allow_nan=False))
        tmp.replace(self.index_path)
