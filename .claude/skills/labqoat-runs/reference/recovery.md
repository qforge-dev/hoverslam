# Checkpoints, resume and recovery

## Checkpoint and resume

```python
@app.function(cpu=2, memory=4096, timeout=7200)
def train(context: RunContext, resume: Checkpoint[Meta] | None = None) -> Trained:
    if resume is not None:
        path, meta = context.checkpoints.restore(resume.id, metadata_type=Meta, destination=state_path)
    ...
    context.checkpoints.publish(state_path, Meta(step=step), step=step, key=f"checkpoint-{step}")
```

That parameter is also how the platform resumes the run by itself. When the
machine is lost or replaced, on an authored retry (`retries=`), or on
`lab run attempts resume RUN`, the next attempt of the same run gets the newest
checkpoint whose upload finished in `resume`, and the log says
`continuing from step N` (or why it starts from the beginning). A lost machine
is resumed up to three times without `retries`; an error in your code is not.
This needs exactly one `Checkpoint[...] | None` parameter. With several (say
`latest` and `best`), name the one to fill and which keys it may take:

```python
@app.function(gpu="l40s", timeout=21600).with_resume("resume", key_prefix="latest-")
def train(
    context: RunContext,
    resume: Checkpoint[Meta] | None = None,
    resume_best: Checkpoint[Meta] | None = None,
) -> Trained: ...
```

`.with_resume(None)` turns this off. Only checkpoints of the interrupted
execution are used, never ones from another run.

Save model, optimizer and RNG state to one file (at most 512 MiB). `publish`
copies the file aside and returns at once; the upload happens behind training
and the run log shows `checkpoint ... saved`. Do not move saving to your own
thread. Give every save its own key (`checkpoint-{step}`): reusing a key with
different bytes is rejected. Reading the returned checkpoint's `id`, or
returning it, waits for its upload; `wait=True` uploads before returning.
Restore verifies the payload and returns its path and decoded metadata.

```sh
lab run attempts resume "$RUN" --wait          # same run, newest checkpoint
lab --json checkpoint list --run "$RUN" --limit 20
lab --json run --seed 42 --key "$NEW_KEY" train.py::train --resume "$CHECKPOINT_ID"
```

Resuming the same run keeps its ID, metrics and budget. Launching with
`--resume` is new work under a new run: give it a new `--key`. Checkpoints are immutable and
separate from the final model artifact.
A resumed run records only the steps it executes itself: report the run that
did the training when asked for curves, and never resume from a checkpoint that
is already at the final step just to produce a result.

## Recover a failed workflow under the same run

For failures outside the code (outage, lost capacity). Finished children keep
their results and do not run again.

```sh
lab run recover "$RUN" --failed-descendants --dry-run
lab run recover "$RUN" --failed-descendants --include-cancelled --reason "outage over" --wait
lab --json run attempts list "$RUN"
```

The dry run classifies each child: `preserve-success` is reused,
`replay-parent` and `restart-never-started` run again, `blocked` stops the plan
and says why. `--include-cancelled` covers siblings cancelled when the first
child failed.

Recovery replays retained source, so it must be declared before the first
launch, on the coordinator and on every child that may need to run again:

```python
@app.function(cpu=1, memory=512, timeout=3600).with_workflow_replay()
async def nightly(context: RunContext) -> int: ...
```

Without it recovery answers `workflow_replay_required` and the only fix is a new
launch. Replayable functions must reach the same children with the same keys on
every execution. A bug in the code is not recoverable: fix it and launch again.
