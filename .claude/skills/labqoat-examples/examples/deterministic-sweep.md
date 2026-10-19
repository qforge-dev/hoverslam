# Deterministic sweep

Run a bounded CPU experiment sweep with stable child keys and distinct seeds.
The parent seed propagates explicitly; each trial uses a local random generator
and returns its seed and effective resources. Repeating the same seed and
parameters reproduces numerical results, not run IDs. Setting `compact` to
false keeps the function's declared two CPUs and 512 MiB instead of the
per-call one-CPU, 256-MiB override. No GPU or third-party dependencies are needed.

```sh
lab run app.py --seed 7 --count 3
lab run app.py --seed 7 --count 3
lab run app.py --seed 7 --count 3 --no-compact
```

Keep `--seed` after `app.py`: it is this local entrypoint's argument, not the
launch option for a directly submitted remote function.


#### `records.py`

```python
"""Small experiment results expose seeds and effective assignment resources."""

from dataclasses import dataclass


@dataclass(frozen=True)
class TrialResult:
    """Retain enough evidence to compare deterministic trials and their resource overrides."""

    seed: int
    learning_rate: float
    weight: float
    loss: float
    cpu_millicores: int
    memory_mb: int
```

#### `app.py`

```python
"""Run `lab run app.py --count 3`; repeat with the same seed for the same numerical results."""

import asyncio
import random

from labqoat import Client, Resources, RunContext, RunHandle, compute

from records import TrialResult

app = compute.App("deterministic-sweep", image=compute.Image.debian_slim())


@app.function(cpu=2, memory=512)
def trial(context: RunContext, learning_rate: float) -> TrialResult:
    """Fit one weight from seeded initialization using the effective resource assignment."""
    if not 0.01 <= learning_rate <= 0.2:
        raise ValueError("Choose a learning rate between 0.01 and 0.2")
    weight = random.Random(context.seed).uniform(-1.0, 1.0)
    for step in range(1, 11):
        weight -= learning_rate * 2.0 * (weight - 2.0)
        context.log_metrics({"train/loss": (weight - 2.0) ** 2}, step=step)
    resources = context.resources
    return TrialResult(
        context.seed,
        learning_rate,
        weight,
        (weight - 2.0) ** 2,
        resources.cpu_millicores,
        resources.memory_mb,
    )


@app.function(memory=256, retries=1)
async def sweep(context: RunContext, count: int = 3, compact: bool = True) -> list[TrialResult]:
    """Accept a bounded fan-out with stable keys, explicit seeds, and optional CPU overrides."""
    if not 1 <= count <= 4:
        raise ValueError("Choose between one and four trials")
    selected = Resources(cpu_millicores=1000, memory_mb=256) if compact else None
    runs = await asyncio.gather(
        *(
            context.runs.with_options(key=f"trial/{index}", seed=context.seed + index, resources=selected).submit_async(
                trial, learning_rate=0.05 * (index + 1)
            )
            for index in range(count)
        )
    )
    return list(await asyncio.gather(*(run.result_async() for run in runs)))


@app.local_entrypoint()
def main(client: Client, seed: int = 7, count: int = 3, compact: bool = True) -> RunHandle[list[TrialResult]]:
    """Set the parent seed once; compact trials use one CPU rather than the declared two."""
    return client.runs.with_options(seed=seed).submit(sweep, count=count, compact=compact)
```
