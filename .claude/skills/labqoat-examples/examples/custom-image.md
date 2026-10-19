# Custom image

Choose a digest-pinned registry base and capture a local file into the image.
No local Docker build or push is needed. Preserve the declared Python version.

```sh
lab run app.py
```

Result: `Hello from a custom image.`

#### `greeting.txt`

```text
Hello from a custom image.
```

#### `app.py`

```python
"""Start from a pinned Docker registry image and bake a local file into it."""

from pathlib import Path

from labqoat import RunContext, compute

image = compute.Image.from_registry(
    "docker.io/library/python:3.13.8-slim-bookworm@sha256:"
    "61169c2bdb8e6bb44a8dfad33f569d324d52f079fded9a204b322a6fb9c9f799"
).add_local_file("greeting.txt", "/opt/example/greeting.txt")
app = compute.App("custom-image", image=image)


@app.function()
def main(_context: RunContext) -> str:
    """Read the file copied into the built image, rather than the submitting machine."""
    return Path("/opt/example/greeting.txt").read_text().strip()
```
