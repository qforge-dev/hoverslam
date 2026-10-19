# Retry-safe workflow

Demonstrate retry recovery, not just a `retries` declaration. The parent accepts
three children, prints their IDs, and deliberately fails on its first attempt.
On retry, the same child keys and unchanged arguments recover the same handles.
The result contains the successful attempt, child IDs, and `[1, 4, 9]`.
Compare the parent logs across attempts to observe reuse. Stable submission keys
do not make arbitrary external side effects exactly-once; those need their own
idempotency strategy. No third-party dependencies are needed.

```sh
lab run app.py
```


#### `records.py`

```python
"""Expose child run identities so replayed submission is observable."""

from dataclasses import dataclass


@dataclass(frozen=True)
class WorkflowResult:
    """Return the successful parent attempt and its reused children in input order."""

    attempt: int
    child_run_ids: list[str]
    values: list[int]
```

#### `app.py`

```python
"""Run `lab run app.py`; the parent deliberately fails after accepting its children."""

import asyncio

from labqoat import RunContext, compute

from records import WorkflowResult

app = compute.App("retry-safe-workflow", image=compute.Image.debian_slim())


@app.function(memory=256)
def square(context: RunContext, value: int) -> int:
    """An ordinary child whose durable result survives the parent's failed attempt."""
    print(f"Child {context.run_id}: squaring {value}", flush=True)
    return value * value


@app.function(memory=256, retries=1)
async def main(context: RunContext, fail_first_attempt: bool = True) -> WorkflowResult:
    """Replay unchanged submissions under stable keys instead of creating duplicate children."""
    children = await asyncio.gather(
        *(context.runs.with_options(key=f"square/{value}").submit_async(square, value=value) for value in (1, 2, 3))
    )
    ids = [child.id for child in children]
    print(f"Parent attempt {context.fence}: accepted children {ids}", flush=True)
    if fail_first_attempt and context.fence == 1:
        raise RuntimeError("Deliberate failure after durable child acceptance")
    values = list(await asyncio.gather(*(child.result_async() for child in children)))
    return WorkflowResult(context.fence, ids, values)
```
