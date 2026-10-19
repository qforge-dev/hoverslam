# Simple training

Prepare a typed dataset, fit `y = 2x`, publish exact weight bytes, then initialize
a model worker and predict. The remote workflow owns every stage; no ML
framework or model download is needed. The default prediction is approximately
six, with small finite-step error. Keep `weights.id` for the Model inference
example, and run IDs for metrics and result inspection.

```sh
lab run app.py
lab run app.py --steps 24 --x 4
lab run --detach app.py
lab run metrics "$TRAINING_RUN_ID"
lab asset download "$WEIGHTS_ASSET_ID" --output weights.json
```

#### `records.py`

```python
"""Small typed values shared by the host, training worker and workflow."""

from dataclasses import dataclass

from labqoat import Artifact


@dataclass(frozen=True)
class Sample:
    """One exact point on the line y = 2x."""

    x: float
    y: float


@dataclass(frozen=True)
class TrainingResult:
    """Exact inference weights and the final training measurements."""

    weights: Artifact
    loss: float
    steps: int


@dataclass(frozen=True)
class WorkflowResult:
    """Durable identities, final loss, and a prediction for the requested input."""

    training_run_id: str
    weights: Artifact
    prediction_run_id: str
    prediction: float
    loss: float
```

#### `app.py`

```python
"""Tiny CPU training through the real service; run with lab run app.py."""

import json
from labqoat import Artifact, Dataset, RunContext, compute

from records import Sample, TrainingResult, WorkflowResult

image = compute.Image.debian_slim()
app = compute.App("simple-training", image=image)


@app.function(memory=512, timeout=60)
def prepare(context: RunContext) -> Dataset[Sample]:
    """Publish five tiny synthetic training rows with an ordinary immutable dataset handle."""
    rows = [Sample(x, 2.0 * x) for x in (-1.0, -0.5, 0.0, 0.5, 1.0)]
    return context.datasets.publish("simple/line", row_type=Sample, rows=rows, key="samples")


@app.function(memory=512, timeout=60)
def train(context: RunContext, dataset: Dataset[Sample], steps: int = 16) -> TrainingResult:
    """Fit one weight with gradient descent, record loss, and publish the final weights."""
    if not 2 <= steps <= 64:
        raise ValueError("Choose between 2 and 64 tiny optimization steps")
    rows = list(dataset.rows(context))
    if not rows:
        raise ValueError("Training needs at least one sample")
    weight = 0.0
    for step in range(1, steps + 1):
        gradient = 2.0 * sum(row.x * (weight * row.x - row.y) for row in rows) / len(rows)
        weight -= 0.5 * gradient
        loss = sum((weight * row.x - row.y) ** 2 for row in rows) / len(rows)
        context.log_metrics({"train/loss": loss}, step=step)
    path = context.scratch / "weights.json"
    path.write_text(json.dumps({"weight": weight}))
    weights = context.assets.publish(path, media_type="application/json", name="weights", step=steps)
    return TrainingResult(weights, loss, steps)


@app.cls(memory=512, timeout=60)
class LinearModel:
    """Load the exact trained weights once per worker, then predict."""

    def __init__(self, weights: Artifact) -> None:
        """Capture the immutable artifact without loading anything on the host."""
        self.weights = weights

    @compute.enter()
    def load(self, context: RunContext) -> None:
        """Read verified model bytes using only this assignment's asset authority."""
        with context.assets.local_file(self.weights) as path:
            self.weight = float(json.loads(path.read_text())["weight"])

    @compute.method()
    def predict(self, _context: RunContext, x: float) -> float:
        """Apply the trained scalar weight to a new input."""
        return self.weight * x


@app.function(memory=512, retries=1)
async def main(context: RunContext, steps: int = 16, x: float = 3.0) -> WorkflowResult:
    """Own preparation, training and model prediction after the submitting process exits."""
    preparation = await context.runs.with_options(key="prepare").submit_async(prepare)
    training = await context.runs.with_options(key="train").submit_async(
        train, dataset=await preparation.result_async(), steps=steps
    )
    trained = await training.result_async()
    predictor = LinearModel(trained.weights)
    prediction = await context.runs.with_options(key="predict").submit_async(predictor.predict, x=x)
    return WorkflowResult(
        training.id,
        trained.weights,
        prediction.id,
        await prediction.result_async(),
        trained.loss,
    )
```
