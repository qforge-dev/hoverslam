# Sandboxes with GPUs

A sandbox can have GPUs of its own, for an agent that runs CUDA code or an
episode that evaluates a model. A GPU function can hand its GPUs to the
sandboxes it starts, or a sandbox the platform places can ask for a GPU model.

```sh
lab run app.py::lend
python app.py
```

`lend` returns that its own process sees no GPU, that its sandbox sees an
`NVIDIA A10G`, and that a second GPU sandbox is refused while the only GPU is
taken. The laptop part prints the GPU of a sandbox the platform started on a
GPU machine. Both rent a GPU for a few minutes.

#### `app.py`

```python
"""Give sandboxes GPUs: from a GPU function's own machine, or from the platform by model."""

import json
import shutil

import labqoat
from labqoat import RunContext, compute
from labqoat.sandbox import SandboxCapacityError, SandboxClient

IMAGE = "docker.io/library/python:3.12-slim"
QUERY = ("nvidia-smi", "--query-gpu=name,memory.total", "--format=csv,noheader")
app = compute.App("gpu-sandboxes")


@app.function(
    cpu=4,
    memory=16384,
    gpu="a10g",
    timeout=1200,
    sandboxes=compute.Sandboxes([IMAGE], driver_gpu=0),
)
async def lend(_context: RunContext) -> str:
    """Keep no GPU for this process and give the machine's one to a sandbox."""
    client = SandboxClient()
    out: dict[str, object] = {"driver_sees_gpu": shutil.which("nvidia-smi") is not None}
    async with await client.create_async(memory=2048, gpu=1) as sandbox:
        process = await sandbox.exec_async(*QUERY, timeout=120)
        out["sandbox_gpu"] = (await process.stdout.read_async()).strip()
        try:
            await client.create_async(memory=512, gpu=1, wait=0)
        except SandboxCapacityError:
            out["second_gpu_sandbox"] = "refused: the only GPU is taken"
    return json.dumps(out)


if __name__ == "__main__":
    # "a10g" is one GPU of that model; "l4:2" would be two. The first such sandbox waits for a GPU machine.
    with labqoat.Sandbox.create(image="python:3.12-slim", gpu="a10g", memory=8192, timeout=600) as sandbox:
        print("platform sandbox GPU:", sandbox.exec(*QUERY).stdout.read().strip())
```
