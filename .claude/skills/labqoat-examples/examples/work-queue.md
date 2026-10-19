# A work queue drained by many runs

A coordinator fills a project queue; parallel child runs take jobs a hundred
at a time, each job going to exactly one of them, and a flag in a shared
dict stops them early.

```sh
lab run app.py::main
lab run app.py::main --jobs 50000 --workers 40
lab queue len jobs
```

The result reports the jobs put, taken and distinct; all three are equal.

#### `app.py`

```python
"""Hand jobs from one run to many through a queue, and stop them with a flag in a shared dict."""

import queue

from labqoat import RunContext, compute

app = compute.App("queue", image=compute.Image.debian_slim())


@app.function(memory=256, timeout=1800)
def consume(context: RunContext, worker: int) -> list[int]:
    """Take jobs a hundred at a time until the queue stays empty or the coordinator raises the stop flag."""
    jobs, state = context.queue("jobs"), context.dict("state")
    done: list[int] = []
    while not state.get("stop", False):
        try:
            done.extend(jobs.get_many(100, timeout=10))
        except queue.Empty:
            break
    print(f"worker {worker} took {len(done)} jobs")
    return done


@app.function(memory=512, timeout=1800)
async def main(context: RunContext, jobs: int = 10_000, workers: int = 20) -> dict[str, int]:
    """Fill the queue, let the workers drain it together, and check that every job was taken exactly once."""
    work, state = context.queue("jobs"), context.dict("state")
    await work.clear_async()
    await state.put_async("stop", False)
    await work.put_many_async(range(jobs))
    calls = consume.with_context(context).with_options(key="workers")
    taken = [job async for done in calls.map_async(range(workers)) for job in done]
    await state.put_async("stop", True)
    return {"jobs": jobs, "taken": len(taken), "distinct": len(set(taken))}
```
