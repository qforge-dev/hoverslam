# Checkpoint and resume

Pass saved state as an explicit input to a new run. The function checks restored
bytes against typed metadata before continuing. Default training saves step
eight and finishes at step sixteen; resuming restores step eight and runs 9–16
with matching final weights. A checkpoint does not automatically restore old
code or get selected on retries; compatibility is the application's concern.

```sh
lab run app.py
lab run app.py --checkpoint "$CHECKPOINT_ID"
lab run app.py --checkpoint "$CHECKPOINT_ID" --steps 24
lab run resume.py --run-id "$RUN_ID"
```

Use the original result's `checkpoint.id`. The optional helper selects that
checkpoint by training run ID and submits the same current training function.

#### `records.py`

```python
"""Optimizer state and retained outputs for the checkpoint/resume example."""

from dataclasses import dataclass

from labqoat import Artifact, Checkpoint


@dataclass(frozen=True)
class TrainingState:
    """Everything needed to continue the deterministic scalar optimizer."""

    step: int
    weight: float


@dataclass(frozen=True)
class TrainingResult:
    """Final weights, a midpoint checkpoint, and convergence measurements."""

    weights: Artifact
    checkpoint: Checkpoint
    loss: float
    steps: int
```

#### `app.py`

```python
"""Save optimizer state midway through training and restore it in a new Run."""

import json
from dataclasses import asdict

from labqoat import Checkpoint, RunContext, compute

from records import TrainingResult, TrainingState

app = compute.App("checkpoint-resume", image=compute.Image.debian_slim())


def restore(context: RunContext, checkpoint: Checkpoint | None) -> TrainingState:
    """Verify checkpoint bytes and metadata before continuing a resumed optimizer."""
    if checkpoint is None:
        return TrainingState(0, 0.0)
    path, state = context.checkpoints.restore(
        checkpoint.id,
        metadata_type=TrainingState,
        destination=context.scratch / "resume.json",
    )
    if json.loads(path.read_text()) != asdict(state):
        raise ValueError("Checkpoint bytes disagree with their metadata")
    print(f"Resuming after step {state.step}")
    return state


@app.function(memory=512, timeout=60)
def main(context: RunContext, steps: int = 16, checkpoint: Checkpoint | None = None) -> TrainingResult:
    """Fit y = 2x, retaining a midpoint snapshot and per-step loss."""
    if not 2 <= steps <= 64:
        raise ValueError("Choose between 2 and 64 optimization steps")
    rows = [(x, 2.0 * x) for x in (-1.0, -0.5, 0.0, 0.5, 1.0)]
    state = restore(context, checkpoint)
    if state.step >= steps:
        raise ValueError("Choose a step count beyond the checkpoint's saved step")
    weight = state.weight
    path = context.scratch / "weights.json"
    for step in range(state.step + 1, steps + 1):
        gradient = 2.0 * sum(x * (weight * x - y) for x, y in rows) / len(rows)
        weight -= 0.5 * gradient
        loss = sum((weight * x - y) ** 2 for x, y in rows) / len(rows)
        context.log_metrics({"train/loss": loss}, step=step)
        state = TrainingState(step, weight)
        path.write_text(json.dumps(asdict(state), sort_keys=True))
        if step == steps // 2:
            checkpoint = context.checkpoints.publish(path, state, step=step, key="midpoint")
    if checkpoint is None:
        raise ValueError("Training did not produce a midpoint checkpoint")
    loss = sum((weight * x - y) ** 2 for x, y in rows) / len(rows)
    weights = context.assets.publish(path, media_type="application/json", name="weights", step=steps)
    return TrainingResult(weights, checkpoint, loss, steps)
```

#### `resume.py`

```python
"""Select a prior result's checkpoint and submit the training function normally."""

from labqoat import Client, RunHandle, compute

from records import TrainingResult
from app import main as train

app = compute.App("checkpoint-resume", image=compute.Image.debian_slim())


@app.local_entrypoint()
def main(client: Client, run_id: str, steps: int = 16) -> RunHandle[TrainingResult]:
    """Pass saved state explicitly to the current training function."""
    trained = client.runs.handle(run_id, result_type=TrainingResult).result()
    return client.runs.submit(train, steps=steps, checkpoint=trained.checkpoint)
```
