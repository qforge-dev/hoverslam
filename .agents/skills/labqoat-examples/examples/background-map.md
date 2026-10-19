# Background map

Fully consume `spawn_map` to accept every job before the launcher exits.
`max_in_flight` bounds submission requests, not the number of remotely running
jobs. Unlike `map`, this call does not wait for job completion.

```sh
lab run app.py
lab run watch "$RUN_ID" --silent
lab run result "$RUN_ID"
```

The first command returns four run IDs in input order. Their results are
`2.0`, `4.0`, `6.0`, and `8.0`; save each ID to reconnect.

#### `app.py`

```python
"""Accept multiple independent jobs and return their durable Run IDs."""

import time

from labqoat import Client, RunContext, compute

app = compute.App("background-map", image=compute.Image.debian_slim())


@app.function(memory=256, timeout=60)
def multiply(_context: RunContext, left: float, right: float = 2.0) -> float:
    """Stand in for a few seconds of independent remote work."""
    time.sleep(5)
    return left * right


@app.local_entrypoint()
def main(client: Client) -> list[str]:
    """Finish accepting every job before returning, without waiting for its result."""
    handles = multiply.with_client(client).spawn_map([1.0, 2.0, 3.0, 4.0], max_in_flight=2)
    return [handle.id for handle in handles]
```
