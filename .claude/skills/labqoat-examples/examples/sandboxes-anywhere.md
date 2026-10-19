# Sandboxes from a laptop or any run

`labqoat.Sandbox.create` starts an isolated container from a public image or
a `compute.Image`, wherever the code runs; the platform places it. Write files
into it, run commands, read their output, find it again by id, name or tags,
and snapshot it: its whole filesystem to start new sandboxes from, or one
directory to put into other sandboxes.

```sh
python app.py
lab run app.py::inside
```

The laptop part prints the sandbox's Python version, the same sandbox found
again by id, name and tags, `built image answers 42`, then
`restored: prepared` from a sandbox started from a filesystem snapshot and
`mounted: prepared` from a directory snapshot. `inside` returns the version
from a run.

#### `app.py`

```python
"""Start sandboxes from anywhere, laptop or run, find them again, and snapshot them."""

import labqoat
from labqoat import RunContext, compute

app = compute.App("sandboxes-anywhere")
tools = compute.Image.debian_slim().run_commands("echo 'print(6 * 7)' > /opt/answer.py")


def solve(sandbox: labqoat.Sandbox) -> str:
    """Hand the sandbox a task file and run it."""
    sandbox.write_file("/tmp/task.py", b"import sys; print(sys.version.split()[0])")
    return sandbox.exec("python3", "/tmp/task.py", timeout=60).stdout.read().strip()


def snapshots() -> None:
    """Prepare a sandbox once, then start another from its filesystem and give a third its directory."""
    with labqoat.Sandbox.create(image="python:3.12-slim", memory=512) as prepared:
        prepared.exec("sh", "-c", "mkdir -p /work && echo prepared > /work/state").wait()
        filesystem = prepared.snapshot_filesystem()  # an image reference
        directory = prepared.snapshot_directory("/work")
    with labqoat.Sandbox.create(image=filesystem, memory=512) as restored:
        print("restored:", restored.exec("cat", "/work/state").stdout.read().strip())
    with labqoat.Sandbox.create(image="python:3.12-slim", memory=512) as other:
        other.mount_image("/data", directory)  # replaces what /data held
        print("mounted:", other.exec("cat", "/data/state").stdout.read().strip())


@app.function(timeout=900)
def inside(_context: RunContext) -> str:
    """Start a sandbox from a run that declares none; the run's credentials decide the project."""
    with labqoat.Sandbox.create(image="python:3.12-slim", memory=512) as sandbox:
        return solve(sandbox)


if __name__ == "__main__":
    with labqoat.Sandbox.create(
        image="python:3.12-slim",
        memory=512,
        timeout=600,
        name="demo",
        tags={"team": "rl"},
    ) as sandbox:
        print("python", solve(sandbox))
        print("found again:", labqoat.Sandbox.from_id(sandbox.id).id)
        print("by name:", labqoat.Sandbox.from_name("demo").id)
        print(
            "by tags:",
            [found.id for found in labqoat.Sandbox.list(tags={"team": "rl"})],
        )
    with labqoat.Sandbox.create(image=tools) as sandbox:
        print(
            "built image answers",
            sandbox.exec("python", "/opt/answer.py").stdout.read().strip(),
        )
    snapshots()
```
