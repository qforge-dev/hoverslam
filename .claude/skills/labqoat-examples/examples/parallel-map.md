# Parallel map

A durable remote `main` maps child runs: `map_async` supplies scalar inputs and
`starmap_async` expands tuples into positional arguments. Both collect results in
input order, bound outstanding children and use replayable child keys. `local.py`
collects the same maps from a local entrypoint on the submitting machine.

```sh
lab run app.py
lab run --detach app.py
lab run watch "$RUN_ID" --silent
lab run result "$RUN_ID"
lab run local.py
```

Result: `[2.0, 4.0, 6.0, 6.0, 20.0]` for both files. Save the accepted detached run ID.

#### `app.py`

```python
"""Map scalar inputs and positional tuples from one durable remote workflow."""

from labqoat import RunContext, compute

app = compute.App("parallel-map", image=compute.Image.debian_slim())


@app.function(memory=256, timeout=60)
def multiply(_context: RunContext, left: float, right: float = 2.0) -> float:
    """Run the same scalar calculation independently for every input."""
    return left * right


@app.function(memory=256, retries=1)
async def main(context: RunContext) -> list[float]:
    """Run both maps as child runs with replayable keys and a two-invocation window."""
    calls = multiply.with_context(context)
    doubles = calls.with_options(key="doubles").map_async([1.0, 2.0, 3.0], max_in_flight=2)
    products = calls.with_options(key="products").starmap_async([(2.0, 3.0), (4.0, 5.0)], max_in_flight=2)
    return [value async for value in doubles] + [value async for value in products]
```

#### `local.py`

```python
"""Collect the same maps from the submitting machine instead of a remote workflow."""

from labqoat import Client

from app import app, multiply


@app.local_entrypoint()
def main(client: Client) -> list[float]:
    """Submit each input as its own run and gather ordered results locally."""
    calls = multiply.with_client(client)
    doubled = list(calls.map([1.0, 2.0, 3.0], max_in_flight=2))
    products = list(calls.starmap([(2.0, 3.0), (4.0, 5.0)], max_in_flight=2))
    return doubled + products
```
