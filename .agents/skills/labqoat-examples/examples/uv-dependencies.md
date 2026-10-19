# uv dependencies

Create both files, then generate `uv.lock` with uv using Python 3.13. The image
captures frozen dependencies; ordinary launches do not resolve new versions.
Heavy or worker-only imports stay inside the remote function.

```sh
uv lock
lab run app.py
lab run app.py --number 987654321
```

Results: `1,234,567` and `987,654,321`. Do not hand-author or embed a lockfile.

#### `pyproject.toml`

```toml
[project]
name = "labqoat-uv-dependencies"
version = "0.1.0"
requires-python = ">=3.13,<3.14"
dependencies = ["humanize==4.16.0"]

[tool.uv]
package = false
```

#### `app.py`

```python
"""Install a locked uv project's dependencies into the remote worker image."""

from labqoat import RunContext, compute

image = compute.Image.debian_slim().uv_sync(".")
app = compute.App("uv-dependencies", image=image)


@app.function()
def main(_context: RunContext, number: int = 1234567) -> str:
    """Use the image's installed dependency without requiring it in the local CLI environment."""
    import humanize

    return humanize.intcomma(number)
```
