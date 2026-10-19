# Cross-region compute

Prepare an immutable input independently of compute acquisition, pass its
artifact to CPU or CUDA workers, verify retained output after worker cleanup,
and inspect actual placement. Optional entrypoints demonstrate queued/running
cancellation, warm submission timing, acquisition cancellation, and operator-led
recovery. These are manual workloads, not an infrastructure test suite.

Create both files and generate the dependency lock before any launch because
the GPU image declaration captures the uv project even for CPU-only selection.
Start with the small CPU path. GPU placement and acquisition experiments can
incur cloud charges; get the user's selected location and budget first. Do not
restart services merely because the optional `recovery` entrypoint exists.

```sh
uv lock
lab run app.py --cpu-only
lab run app.py::cancel
lab run app.py::verify --run-id "$COMPUTE_RUN_ID"
lab run app.py::placement --location "$LOCATION"
```

Set `COMPUTE_RUN_ID` to a completed `cpu` or `gpu` child run ID printed by the
launcher, not a preparation run ID. The retained sum of squares is `5559680`.
Set `LOCATION` to a configured location selector. Cancellation keeps the
previously published input unchanged; provider termination should also be
verified through location inspection when cancelling acquired cloud capacity.

#### `pyproject.toml`

```toml
[project]
name = "labqoat-cross-region-compute"
version = "0.1.0"
requires-python = ">=3.13,<3.14"
dependencies = ["torch==2.14.1"]

[tool.uv]
package = false
```

#### `app.py`

```python
"""Host-orchestrated CPU preparation and bounded GPU artifact verification."""

import json
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from time import perf_counter

from labqoat import Artifact, Client, RunContext, compute
from labqoat.errors.run_failed_error import RunFailedError

app = compute.App("cross-region-compute", image=compute.Image.debian_slim())
gpu_image = compute.Image.debian_slim().uv_sync(".")


@app.function(cpu=1, memory=256, timeout=60, queue_timeout=900)
def prepare(context: RunContext) -> Artifact:
    """Publish a tiny immutable input independently of GPU acquisition."""
    with TemporaryDirectory() as directory:
        path = Path(directory) / "input.json"
        path.write_text(json.dumps({"values": list(range(256))}))
        return context.assets.publish(path, media_type="application/json", name="input.json")


@app.function(cpu=1, memory=256, timeout=60, queue_timeout=900)
def cpu(context: RunContext, source: Artifact) -> Artifact:
    """Exercise the same artifact flow on current local CPU capacity."""
    with context.assets.local_file(source) as path:
        values = json.loads(path.read_text())["values"]
    return publish(context, sum(value * value for value in values), "cpu")


@app.function(
    image=gpu_image,
    cpu=1,
    memory=2048,
    gpu_count=1,
    gpu_memory=1024,
    timeout=60,
    queue_timeout=900,
)
def gpu(context: RunContext, source: Artifact) -> Artifact:
    """Compute on an actual CUDA device; unavailable GPUs must fail visibly."""
    import torch

    with context.assets.local_file(source) as path:
        values = json.loads(path.read_text())["values"]
    tensor = torch.tensor(values, dtype=torch.int64, device="cuda")
    result = int((tensor * tensor).sum().item())
    return publish(context, result, torch.cuda.get_device_name(0))


def publish(context: RunContext, result: int, device: str) -> Artifact:
    """Retain the numerical result before the worker can be cleaned up."""
    print(f"Verified computation: {result} on {device}", flush=True)
    with TemporaryDirectory() as directory:
        path = Path(directory) / "result.json"
        path.write_text(json.dumps({"sum_squares": result, "device": device}))
        return context.assets.publish(path, media_type="application/json", name="result.json")


@app.function(
    cpu=1,
    memory=256,
    timeout=60,
    queue_timeout=900,
    workers=compute.Workers(scaling=compute.Scaling(max_containers=0)),
)
def waiting(context: RunContext, source: Artifact) -> Artifact:
    """Keep demand queued with an explicit zero-container limit for cancellation."""
    raise RuntimeError("A zero-container function must never enter user code")


@app.function(cpu=1, memory=256, timeout=120, queue_timeout=900)
def holding(context: RunContext, source: Artifact) -> Artifact:
    """Keep one CPU invocation running briefly so cancellation can stop real work."""
    from time import sleep

    print("Cancellation target entered user code", flush=True)
    sleep(60)
    return source


@app.function(
    image=gpu_image,
    cpu=1,
    memory=2048,
    gpu_count=1,
    gpu_memory=1024,
    timeout=900,
    queue_timeout=900,
)
def holding_gpu(context: RunContext, source: Artifact) -> Artifact:
    """Occupy one GPU long enough to observe demand-driven acquisition and cancellation."""
    from time import sleep

    print("GPU holder entered user code", flush=True)
    sleep(600)
    return source


def wait_for_running(client: Client, run_id: str) -> None:
    with closing(client.runs.events(run_id)) as events:
        for _event in events:
            status = client.runs.get(run_id).status
            if status == "running":
                return
            if status in ("failed", "cancelled", "completed"):
                raise ValueError(f"Run terminated before running: {status}")
    raise ValueError("Run event stream ended before running")


@app.local_entrypoint()
def placement(client: Client, location: str = "aws") -> str:
    """Run the unchanged GPU callable under a broad selector and report where it actually executed."""
    source = client.runs.submit(prepare).result()
    run = client.runs.with_options(location=location).submit(gpu, source)
    artifact = run.result()
    result = json.loads(client.assets.download(str(artifact.id)))
    if result["sum_squares"] != 5559680:
        raise ValueError(f"Artifact verification failed: {result}")
    actual = client.runs.placement(run.id).to_dict()["observed"]["location_id"]
    return json.dumps(
        {
            "run_id": run.id,
            "selector": location,
            "actual_location": actual,
            "artifact_id": str(artifact.id),
            "result": result,
        }
    )


@app.local_entrypoint()
def cancel(client: Client, location: str = "", running: bool = False) -> str:
    """Cancel queued demand or a running CPU invocation and verify retained input."""
    source = client.runs.submit(prepare).result()
    retained = client.assets.download(str(source.id))
    run = client.runs.with_options(location=location or None).submit(holding if running else waiting, source)
    try:
        with closing(client.runs.events(run.id)) as events:
            for _event in events:
                status = client.runs.get(run.id).status
                if status == ("running" if running else "queued"):
                    break
                if status in ("failed", "cancelled", "completed"):
                    raise ValueError(f"Run terminated before requested cancellation stage: {status}")
    finally:
        client.runs.cancel(run.id)
    try:
        run.result()
    except RunFailedError as error:
        if error.run.status != "cancelled":
            raise
    if client.runs.get(run.id).status != "cancelled" or client.assets.download(str(source.id)) != retained:
        raise ValueError("Cancellation or retained input verification failed")
    return f"Cancelled {run.id}; retained artifact {source.id} is unchanged"


@app.local_entrypoint()
def verify(client: Client, run_id: str) -> str:
    """Reopen a completed run and verify retained output after worker cleanup."""
    artifact = client.runs.handle(run_id, result_type=Artifact).result()
    result = json.loads(client.assets.download(str(artifact.id)))
    if result["sum_squares"] != 5559680:
        raise ValueError(f"Incorrect retained result: {result}")
    return json.dumps({"run_id": run_id, "artifact_id": str(artifact.id), "result": result})


@app.local_entrypoint()
def main(client: Client, cpu_only: bool = False, repetitions: int = 1, location: str = "") -> str:
    """Wait on the host, verify durable bytes and report public placement data."""
    if not 1 <= repetitions <= 100:
        raise ValueError("repetitions must be between 1 and 100")
    runs = client.runs.with_options(location=location or None)
    preparation = runs.submit(prepare)
    print(f"preparing input with {preparation.id}", flush=True)
    source = preparation.result()
    for _ in range(repetitions):
        started = perf_counter()
        run = runs.submit(cpu if cpu_only else gpu, source)
        print(f"accepted {run.id} in {perf_counter() - started:.3f}s", flush=True)
        artifact = run.result()
        result = json.loads(client.assets.download(str(artifact.id)))
        if result["sum_squares"] != 5559680:
            raise ValueError(f"Incorrect result: {result}")
        print(
            json.dumps(
                {
                    "run_id": run.id,
                    "artifact_id": str(artifact.id),
                    "result": result,
                    "seconds": perf_counter() - started,
                    "placement": client.runs.placement(run.id).to_dict(),
                }
            ),
            flush=True,
        )
    return "Verified retained sum of squares: 5559680"


@app.function(
    cpu=1,
    memory=256,
    timeout=60,
    queue_timeout=900,
    workers=compute.Workers(
        scaling=compute.Scaling(max_containers=1),
        concurrency=compute.Concurrency(max_inputs=8, target_inputs=8),
    ),
)
def probe(context: RunContext, value: int) -> int:
    """Isolate warm invocation overhead from artifact transfer and GPU initialization."""
    return value * value


@app.local_entrypoint()
def benchmark(client: Client, location: str = "", repetitions: int = 30) -> str:
    """Compare scalar and bounded concurrent public submissions on the same host and release."""
    from concurrent.futures import ThreadPoolExecutor
    from statistics import quantiles

    if not 10 <= repetitions <= 1000:
        raise ValueError("repetitions must be between 10 and 1000")
    runs = client.runs.with_options(location=location or None)
    warmup = runs.submit(probe, 2)
    if warmup.result() != 4:
        raise ValueError("Warmup failed")
    measurements = []
    for value in range(repetitions):
        started = perf_counter()
        if runs.submit(probe, value).result() != value * value:
            raise ValueError("Scalar verification failed")
        measurements.append(perf_counter() - started)
    started = perf_counter()
    with ThreadPoolExecutor(max_workers=8) as executor:
        results = list(executor.map(lambda value: runs.submit(probe, value).result(), range(repetitions)))
    elapsed = perf_counter() - started
    if results != [value * value for value in range(repetitions)]:
        raise ValueError("Concurrent verification failed")
    percentiles = quantiles(measurements, n=100, method="inclusive")
    return json.dumps(
        {
            "warmup_run": warmup.id,
            "location": location,
            "samples": repetitions,
            "scalar_seconds": {
                "p50": percentiles[49],
                "p95": percentiles[94],
                "p99": percentiles[98],
            },
            "concurrent_per_second": repetitions / elapsed,
            "placement": client.runs.placement(warmup.id).to_dict(),
        }
    )


@app.local_entrypoint()
def cancel_acquiring(client: Client, location: str = "aws/us-east-1") -> str:
    """Cancel demand-driven GPU acquisition once provider ownership is visible, retaining the published input."""
    from time import sleep

    source = client.runs.submit(prepare).result()
    retained = client.assets.download(str(source.id))
    run = client.runs.with_options(location=location).submit(holding_gpu, source)
    print(f"acquisition cancellation target {run.id}", flush=True)
    operation = None
    try:
        deadline = perf_counter() + 900
        while perf_counter() < deadline:
            placement = client.runs.placement(run.id).to_dict()
            operation = (placement.get("acquisition") or {}).get("acquisition")
            if operation and operation.get("provider_ids"):
                break
            status = client.runs.get(run.id).status
            if status not in (
                "pending",
                "preparing",
                "validating",
                "queued",
                "starting",
            ):
                raise ValueError(f"Expected cold acquisition; observed run status: {status}")
            sleep(1)
        else:
            raise ValueError("No fulfilled acquisition within the bounded experiment")
    finally:
        client.runs.cancel(run.id)
    try:
        run.result()
    except RunFailedError as error:
        if error.run.status != "cancelled":
            raise
    if client.runs.get(run.id).status != "cancelled" or client.assets.download(str(source.id)) != retained:
        raise ValueError("Cancellation or retained input verification failed")
    return json.dumps(
        {
            "cancelled_run": run.id,
            "acquisition": operation,
            "retained_input": str(source.id),
            "cleanup": "Verify provider-confirmed termination in locations inspection",
        }
    )


@app.function(cpu=1, memory=256, timeout=300, queue_timeout=900)
def restart_probe(context: RunContext, source: Artifact) -> Artifact:
    """Leave time for an operator to restart the agent and control plane during one invocation."""
    from time import sleep

    print("Restart probe entered user code", flush=True)
    sleep(180)
    with context.assets.local_file(source) as path:
        values = json.loads(path.read_text())["values"]
    return publish(context, sum(value * value for value in values), "cpu")


@app.local_entrypoint()
def recovery(client: Client, location: str = "aws/us-east-1") -> str:
    """Report the running destination, then verify the retained result across an operator restart."""
    runs = client.runs.with_options(location=location)
    source = runs.submit(prepare).result()
    run = runs.submit(restart_probe, source)
    print(f"restart target {run.id}", flush=True)
    wait_for_running(client, run.id)
    print(
        json.dumps({"running": run.id, "placement": client.runs.placement(run.id).to_dict()}),
        flush=True,
    )
    artifact = run.result()
    result = json.loads(client.assets.download(str(artifact.id)))
    if result["sum_squares"] != 5559680:
        raise ValueError(f"Incorrect recovered result: {result}")
    return json.dumps({"run_id": run.id, "artifact_id": str(artifact.id), "result": result})
```
