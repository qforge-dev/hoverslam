---
name: labqoat-runs
description: Author, launch, watch and manage Labqoat runs (`lab run FILE.py::NAME`): training, evaluation, RL with sandboxes, volumes, dicts and queues, sweeps, checkpoints, recovery, cancellation, results. Use for any Labqoat workload.
---

# Run work on Labqoat

## Author

```python
from dataclasses import dataclass

from labqoat import Artifact, Dataset, RunContext, Secret, compute

app = compute.App("my-app", image=compute.Image.debian_slim().uv_pip_install("numpy==2.3.4"))


@dataclass(frozen=True)
class Row:
    x: float
    y: float


@dataclass(frozen=True)
class Trained:
    model: Artifact
    val_loss: float


@app.function(cpu=1, memory=1024, timeout=900, queue_timeout=600)
def train(context: RunContext, rows: Dataset[Row], epochs: int = 10) -> Trained:
    import numpy  # heavy imports inside the function

    numpy.random.seed(context.seed)  # --seed is not applied to libraries for you
    track = context.training()
    for step in range(1, epochs + 1):
        loss = ...
        track.step(step, loss=loss)  # train/loss
        track.validation(step, {"loss": loss})  # val/loss
        context.progress(step, total=epochs)
    path = context.scratch / "model.npz"
    return Trained(context.assets.publish(path, name="model.npz"), loss)
```

- First parameter is `RunContext`; the others become flags (`--rows`, `--epochs`).
- Parameters and results are typed: `int float str bool`, `Literal`, `T | None`,
  `list[T]`, `dict[str, T]`, dataclasses, `Artifact`, `Dataset[Row]`,
  `Checkpoint[Meta]`. A bare `dict`, `list` or `object` is rejected. Dataclass,
  list and dict flags take JSON or `@file.json`.
- Metrics: only the prefixes `train/`, `val/`, `test/` (never `boosting/val_loss`
  or `search/...`; put the variant in the app name or arguments). Log
  `train/loss` every step or epoch and `val/loss` at every evaluation: runs are
  ranked by `val/loss` unless the project has an objective. Log each metric
  once per step. Log what was measured; a dashboard computes a score formula
  over it (`--derive`), so never launch a run only to re-log a score.
- Scratch is temporary. Return weights, predictions and reports as published
  `Artifact`s and derived tables as `Dataset[Row]`, never as paths or `str`.
- Every function that calls `load_dataset`, `from_pretrained`,
  `hf_hub_download` or `snapshot_download` declares
  `secrets=[Secret.from_name("HF_TOKEN")]` and pins `revision=`; anonymous
  downloads fail with HTTP 429.
- `gpu` is a bare model name from `lab compute offerings` (`"t4"`, `"h100"`) or
  `"any"` with `gpu_memory`. `timeout` ≤ 7 days.

Images, GPU, disk, limits, sandboxes: [reference/authoring.md](reference/authoring.md).

## Launch and watch

```sh
uvx ruff check . && uvx ty check --ignore unresolved-import  # before each launch
lab run train.py::train --help                 # flags; submits nothing
lab --json run --seed 42 --key "$KEY" --detach train.py::train --rows "$REVISION" --epochs 100
lab run watch "$RUN" --wait-timeout 60 --metrics 'val/*'
lab --json run result "$RUN"
lab run cancel "$RUN"
```

Launch options (`--seed`, `--key`, `--detach`, `--wait-timeout`) go before the
file, authored flags after. Without `--detach` the command follows the run and
prints its result. A timed-out watch (exit 3) leaves the run going.

Act on what the stream tells you while the run is live:

- `hint` lines before upload (missing `HF_TOKEN`, an unrecoverable fan-out,
  strict `gather`): fix the code first.
- `warn` lines, once per attempt, with measured numbers: `Memory nearly full`,
  `CPU throttled`, `GPUs underused`, `Diverging from siblings`, `Metric logged
  twice`, `Costlier host`. Resize, fix the device or data loading, or cancel that one child.
- A failed child prints its own `done` line at once. Repair only that child
  (`lab run recover`, or one new run), never the parent or healthy siblings.
- `uploading`, `checkpoint ... saved`, `function returned`: what a quiet run does.

`lab run machine RUN` reports measured CPU, memory and GPU against the limits:
size requests from it. Busy GPUs, fast start, RL:
[reference/gpu-use.md](reference/gpu-use.md).

## Use the compute you have

Wall-clock time is the scarce resource. The only limits are the user's and
`lab --json compute settings` (`gpu_limits`); never invent a lower ceiling,
an approval step or slot bookkeeping.

1. Smoke the function once, tiny and on the cheapest hardware; it is not a
   gate before every launch.
2. Then answer every open question at once: one child per question under one
   parent, submitted together. Eight open questions and sixteen allowed GPUs
   means eight runs now.
3. Launch what depends on a result from the parent that produces it (train,
   then evaluate, then the follow-up), so each stage starts the moment its
   input exists, not when you next look. Use `context.group` for the stages;
   a parent that only waits holds a quarter core.
4. Never sit waiting on a run: `--detach`, then prepare the next work.
5. Size a training to finish: pick steps so its schedule completes in its
   time. One cut off at a tenth of its schedule answers nothing; short
   complete trials first, long ones for the winners.
6. Evaluate on the GPU that trains, not on CPU.
7. Over 30 minutes: save checkpoints and take one `Checkpoint[...] | None`
   resume input; a lost machine resumes from it (`reference/recovery.md`).
8. Give scarce GPUs `queue_timeout >= 1800`, or `gpu="any"` with `gpu_memory`.

## A training task, even when the prompt does not say so

1. Name the goal metric first. For a benchmark or leaderboard, reproduce its
   evaluation and exact score formula as a function before training, and run
   it on every candidate, logging the benchmark's own number, not a proxy. A public benchmark's score is the target,
   not a test set to save for the end. Rank the project by it:
   `lab project objective set --metric NAME --direction max`.
2. Before the first real run, publish the project's one dashboard with that
   goal across all candidates as its first panel (`labqoat-data`
   `reference/dashboards.md`). New runs appear in it by themselves.
3. Put the data on the platform once, with a `split` field (`labqoat-data`).
4. Baseline first; select on validation data the benchmark does not score.
5. Record each result with its run in memory (`labqoat-memory`).

## Child runs and sweeps

Run trials as children of one parent, never as separate root runs: one tree is
watched, cancelled and recovered as a unit.

```python
@app.function(cpu=0.25, memory=256, timeout=3600).with_workflow_replay()
async def sweep(context: RunContext, rows: Dataset[Row]) -> list[float]:
    async def submit(i: int):
        return await context.runs.with_options(key=f"trial/{i}", seed=context.seed + i).submit_async(train, rows=rows)

    canary = asyncio.ensure_future((await submit(0)).result_async())
    await asyncio.wait([canary], timeout=30)  # a shared bug fails once, not eight times
    if canary.done() and canary.exception():
        raise canary.exception()
    rest = [await submit(i) for i in range(1, 8)]
    done = await asyncio.gather(canary, *(h.result_async() for h in rest), return_exceptions=True)
    if errors := [r for r in done if isinstance(r, Exception)]:
        raise errors[0]
    return [r.val_loss for r in done]
```

- Each child needs a stable `key`.
- `return_exceptions=True` lets siblings finish; raise after, or it ends `Completed`.
- `.with_workflow_replay()` lets `lab run recover` reuse finished children.

Groups, reuse, entrypoints, dicts, queues, lifecycle: [reference/workflows.md](reference/workflows.md).

## More

- Checkpoints, resume, recover a failed workflow: [reference/recovery.md](reference/recovery.md)
- Inspect, log, build and delete commands; telling failures apart:
  [reference/operate.md](reference/operate.md)
- Batched inference: copy `labqoat-examples` `examples/batched-inference.md`.
- Other complete projects: `labqoat-examples`
