# Model inference

Complete Simple training first, then copy its `weights.id` as `WEIGHTS_ASSET_ID`.
Bind that immutable artifact to a class and map two new ordered input streams.
Weights are loaded once per worker with `compute.enter`, not on the host.

```sh
lab run app.py --weights "$WEIGHTS_ASSET_ID"
```

Returns approximately `[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]`, with the original
training's small numerical error. Inference code can change independently of
the training code while still using exact retained weights.

#### `app.py`

```python
"""Bind retained weights to an ordinary class and predict without retraining."""

import json

from labqoat import Artifact, Client, RunContext, compute

app = compute.App("model-inference", image=compute.Image.debian_slim())


@app.cls(memory=512, timeout=60)
class LinearModel:
    """Load retained weights and reuse them across ordinary prediction Runs."""

    def __init__(self, weights: Artifact) -> None:
        """Capture the immutable weight reference without loading it on the host."""
        self.weights = weights

    @compute.enter()
    def load(self, context: RunContext) -> None:
        """Describe the same initialization contract as the published training example."""
        with context.assets.local_file(self.weights) as path:
            self.weight = float(json.loads(path.read_text())["weight"])

    @compute.method()
    def predict(self, _context: RunContext, x: float) -> float:
        """Apply the retained model weight to one independent input."""
        return self.weight * x


@app.local_entrypoint()
def main(client: Client, weights: Artifact) -> list[float]:
    """Bind immutable weights and reuse the class for two ordered prediction streams."""
    calls = LinearModel(weights).predict.with_client(client)
    values = list(calls.map([float(value) for value in range(8)], max_in_flight=8))
    values.extend(calls.map([8.0, 9.0], max_in_flight=2))
    return values
```
