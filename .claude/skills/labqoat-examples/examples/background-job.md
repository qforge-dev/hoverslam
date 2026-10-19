# Background job

Detachment changes observation, not execution ownership. Save the accepted run
ID and reconnect later; submitting again creates another job.

```sh
lab run --detach app.py --x 12
lab run watch "$RUN_ID" --silent
lab run result "$RUN_ID"
```

Result: `144` after a short simulated delay.

#### `app.py`

```python
"""A finite job whose lifetime is independent of the submitting terminal."""

import time

from labqoat import RunContext, compute

app = compute.App("background-job", image=compute.Image.debian_slim())


@app.function(memory=256, timeout=60)
def square(_context: RunContext, x: int = 12, seconds: int = 5) -> int:
    """Simulate a short job, then return a durable result."""
    if not 0 <= seconds <= 30:
        raise ValueError("Choose a delay between zero and thirty seconds")
    time.sleep(seconds)
    return x * x
```
