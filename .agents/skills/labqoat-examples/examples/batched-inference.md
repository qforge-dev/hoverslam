# Batched inference

Expose scalar requests while the runtime forms vectorized batches. One worker
has four input slots, waits up to 20 ms for a batch, and stays warm for 30 seconds.
Actual batch sizes depend on arrival timing; they need not always be four.
Each input retains its own run and metrics even when executed in a batch.

```sh
lab run app.py
```

Result: `[0.0, 2.0, 4.0, 6.0, 8.0, 10.0, 12.0, 14.0]`.

#### `app.py`

```python
"""Reuse initialized worker state and batch independent scalar requests."""

from labqoat import Client, RunContext, compute

app = compute.App("batched-inference", image=compute.Image.debian_slim())


@app.cls(
    memory=256,
    workers=compute.Workers(
        scaling=compute.Scaling(max_containers=1, scaledown_window=30),
        concurrency=compute.Concurrency(max_inputs=4),
        batching=compute.Batching(handler="predict_batch", max_batch_size=4, wait_ms=20),
    ),
)
class Doubler:
    """Initialize once per worker, then serve independent inputs in small batches."""

    def __init__(self, factor: float = 2.0) -> None:
        """Capture an immutable parameter without initializing a model on the host."""
        self.factor = factor

    @compute.enter()
    def load(self, _context: RunContext) -> None:
        """Stand in for loading expensive model state."""
        self.weight = self.factor

    @compute.method()
    def predict(self, _context: RunContext, x: float) -> float:
        """Expose a scalar API to each caller."""
        return self.weight * x

    def predict_batch(self, contexts: list[RunContext], x: list[float]) -> list[float]:
        """Execute a vectorized batch while each input retains its own telemetry."""
        for context in contexts:
            context.log_metrics({"inference/batch_size": float(len(x))})
        return [self.weight * value for value in x]


@app.local_entrypoint()
def main(client: Client) -> list[float]:
    """Send eight scalar inputs through one reusable model worker."""
    return list(Doubler().predict.with_client(client).map([float(x) for x in range(8)], max_in_flight=4))
```
