# Evaluation and rescoring

This small CPU project uploads a local file, publishes typed dataset rows that
reference that artifact, runs a deliberately imperfect scalar model, and retains
predictions in another dataset. Each `EvaluationCase` links the original
inference run to its scorer run. `EvaluationReport.complete` rejects missing,
duplicate, or unexpected cases. Rescoring changes the tolerance without running
the model again or changing the input and prediction revisions.

Create these three files together. No third-party worker dependencies or
project lockfile are needed. Run from the new directory:

```sh
lab --json run --detach app.py --source numbers.txt
lab --json run watch "$RUN_ID" --silent
lab --json run result "$RUN_ID"
lab run app.py::rescore_main --evaluation-run "$RUN_ID" --tolerance 1
```

Set `RUN_ID` to the accepted evaluation workflow's ID. The initial tolerance is
0.25: only one of three predictions is within tolerance. Rescoring at tolerance
1 accepts all three, but the squared errors, prediction bytes, and inference IDs
remain unchanged. The new report points back to the original evaluation run.


#### `numbers.txt`

```text
1
2
3
```

#### `records.py`

```python
"""Artifact-backed input rows, retained predictions, and complete evaluation evidence."""

from dataclasses import dataclass

from labqoat import Artifact, Dataset, EvaluationReport


@dataclass(frozen=True)
class Sample:
    """Select one line from an immutable uploaded file and its expected answer."""

    id: str
    source: Artifact
    line: int
    expected: float


@dataclass(frozen=True)
class Prediction:
    """Keep output bytes and the inference run identity independently of scoring."""

    id: str
    output: Artifact
    inference_run_id: str
    expected: float


@dataclass(frozen=True)
class EvaluationResult:
    """Preserve both dataset revisions alongside complete per-case scoring evidence."""

    inputs: Dataset[Sample]
    predictions: Dataset[Prediction]
    report: EvaluationReport
```

#### `app.py`

```python
"""Run `lab run app.py --source numbers.txt`; rescore retained outputs without inference."""

import json
import math
from pathlib import Path

from labqoat import (
    Artifact,
    Client,
    Dataset,
    EvaluationCase,
    EvaluationReport,
    RunContext,
    RunHandle,
    compute,
)

from records import EvaluationResult, Prediction, Sample

app = compute.App("evaluation", image=compute.Image.debian_slim())


@app.function(memory=256)
def prepare(context: RunContext, source: Artifact) -> Dataset[Sample]:
    """Publish file references and line coordinates rather than copying file bytes into rows."""
    with context.assets.local_file(source) as path:
        values = [float(line) for line in path.read_text().splitlines()]
    if not 1 <= len(values) <= 20 or any(not math.isfinite(value) or abs(value) > 100 for value in values):
        raise ValueError("Supply 1-20 finite numbers between -100 and 100, one per line")
    rows = [Sample(str(index), source, index, 2.0 * value) for index, value in enumerate(values)]
    return context.datasets.publish("examples/evaluation-inputs", row_type=Sample, rows=rows, key="inputs")


@app.function(memory=256)
def infer(context: RunContext, sample: Sample) -> Artifact:
    """Use a deliberately imperfect scalar model and retain its prediction bytes."""
    with context.assets.local_file(sample.source) as path:
        value = float(path.read_text().splitlines()[sample.line])
    output = context.scratch / "prediction.json"
    output.write_text(json.dumps({"value": 1.8 * value}))
    return context.assets.publish(output, media_type="application/json", name="prediction")


@app.function(memory=256)
def score(context: RunContext, prediction: Prediction, tolerance: float) -> dict[str, float]:
    """Read retained output with no model initialization or inference."""
    with context.assets.local_file(prediction.output) as path:
        actual = float(json.loads(path.read_text())["value"])
    error = abs(actual - prediction.expected)
    return {
        "squared_error": error * error,
        "within_tolerance": float(error <= tolerance),
    }


async def score_predictions(
    context: RunContext,
    inputs: Dataset[Sample],
    predictions: Dataset[Prediction],
    tolerance: float,
    source_run_id: str,
) -> EvaluationResult:
    """Require every input case exactly once and attribute scores to both child runs."""
    if not math.isfinite(tolerance) or not 0 <= tolerance <= 100:
        raise ValueError("Choose a finite tolerance between 0 and 100")
    expected = [row.id for row in inputs.rows(context)]
    cases = []
    for row in predictions.rows(context):
        scorer = await context.runs.with_options(key=f"score/{row.id}").submit_async(
            score, prediction=row, tolerance=tolerance
        )
        cases.append(EvaluationCase(row.id, row.inference_run_id, scorer.id, await scorer.result_async()))
    report = EvaluationReport.complete(inputs.id, expected, cases, source_run_id=source_run_id)
    context.log_metrics(report.metrics)
    return EvaluationResult(inputs, predictions, report)


@app.function(memory=256, retries=1)
async def evaluate(context: RunContext, source: Artifact, tolerance: float = 0.25) -> EvaluationResult:
    """Own preparation, inference, retained prediction rows, and initial scoring."""
    preparation = await context.runs.with_options(key="prepare").submit_async(prepare, source=source)
    inputs = await preparation.result_async()
    rows = []
    for sample in inputs.rows(context):
        inference = await context.runs.with_options(key=f"infer/{sample.id}").submit_async(infer, sample=sample)
        rows.append(Prediction(sample.id, await inference.result_async(), inference.id, sample.expected))
    predictions = context.datasets.publish(
        "examples/evaluation-predictions",
        row_type=Prediction,
        rows=rows,
        key="predictions",
    )
    return await score_predictions(context, inputs, predictions, tolerance, context.run_id)


@app.function(memory=256)
async def rescore(
    context: RunContext,
    previous: EvaluationResult,
    source_run_id: str,
    tolerance: float = 1.0,
) -> EvaluationResult:
    """Change the scoring tolerance while preserving original membership and inference IDs."""
    return await score_predictions(context, previous.inputs, previous.predictions, tolerance, source_run_id)


@app.local_entrypoint()
def main(client: Client, source: str, tolerance: float = 0.25) -> RunHandle[EvaluationResult]:
    """Upload local input and return an accepted workflow handle, suitable for --detach."""
    return client.runs.submit(evaluate, source=client.assets.upload(Path(source)), tolerance=tolerance)


@app.local_entrypoint()
def rescore_main(client: Client, evaluation_run: str, tolerance: float = 1.0) -> RunHandle[EvaluationResult]:
    """Run with `lab run app.py::rescore_main --evaluation-run RUN_ID --tolerance 1`."""
    previous = client.runs.handle(evaluation_run, result_type=EvaluationResult).result()
    return client.runs.submit(rescore, previous=previous, source_run_id=evaluation_run, tolerance=tolerance)
```
