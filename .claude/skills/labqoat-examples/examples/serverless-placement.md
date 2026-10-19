# Serverless placement

Separate callable resource requirements from per-call location selectors.
Start with the CPU function; inspect configured locations and budget before
running GPU examples. The local `main` below submits multiple workloads,
including four H100s with 256 GiB host memory: do not run it blindly.
Child calls inherit parent placement unless explicitly overridden. Worker
scaling, input concurrency, and batching configure reusable class capacity.

```sh
lab run app.py::prepare --shard 1
lab run app.py::fan_out --shards 2
lab run app.py --help
```

The fan-out explicitly selects `aws`; only use it if that provider is configured.
Replace example exact-location selectors with actual configured location IDs.

#### `app.py`

```python
"""Declare resources per function and choose placement per call; capacity is acquired on demand."""

from labqoat import Client, RunContext, compute

app = compute.App("serverless-examples", image=compute.Image.debian_slim())


@app.function(cpu=4, memory=16_384)
def prepare(context: RunContext, shard: int) -> int:
    """Run on the cheapest CPU machine in any allowed location."""
    return shard


@app.function(cpu=8, memory=65_536, gpu_count=2, gpu_memory=16_384)
def infer(context: RunContext, batch: int) -> int:
    """Request any two GPUs with at least 16 GiB each, independent of model."""
    return batch


@app.function(cpu=32, memory=262_144, gpu="h100", gpu_count=4, queue_timeout=3600)
def train(context: RunContext, epochs: int) -> int:
    """Request four H100s and wait up to an hour for admitted capacity."""
    return epochs


@app.function(cpu=1, memory=1024)
def fan_out(context: RunContext, shards: int) -> int:
    """Child calls inherit the parent's location unless a broader selector is chosen per call."""
    first = context.runs.with_options(key="first", location="aws").submit(prepare, 0).result()
    calls = prepare.with_context(context).with_options(key="shards", location="aws")
    return first + sum(calls.map(range(1, shards)))


@app.cls(
    workers=compute.Workers(
        scaling=compute.Scaling(max_containers=2, scaledown_window=60),
        concurrency=compute.Concurrency(max_inputs=8, target_inputs=8),
        batching=compute.Batching(handler="predict_batch", max_batch_size=8, wait_ms=20),
    ),
)
class Predictor:
    """Eight concurrent inputs share one reusable worker footprint; idle workers scale to zero."""

    def __init__(self, factor: float = 2.0) -> None:
        """Capture an immutable parameter without loading state on the host."""
        self.factor = factor

    @compute.enter()
    def load(self, context: RunContext) -> None:
        """Initialize worker-owned state once."""
        self.weight = self.factor

    @compute.method()
    def predict(self, context: RunContext, value: float) -> float:
        """Expose a scalar API to each caller."""
        return self.weight * value

    def predict_batch(self, contexts: list[RunContext], value: list[float]) -> list[float]:
        """Serve a vectorized batch of independent inputs."""
        return [self.weight * item for item in value]


@app.local_entrypoint()
def main(client: Client) -> None:
    """Submit with default placement, a provider selector, and an exact configured location."""
    client.runs.submit(prepare, 1).result()
    client.runs.submit(infer, 1)
    client.runs.with_options(location="aws").submit(train, 1)
    client.runs.with_options(location="location:us-east-2").submit(train, 1)
    client.runs.submit(fan_out, 2)
    list(Predictor().predict.with_client(client).map([1.0, 2.0, 3.0]))
```
