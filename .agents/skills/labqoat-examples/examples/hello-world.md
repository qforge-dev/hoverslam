# Hello world

One remote function is enough; its name can be omitted when it is the only
function. Worker context is supplied automatically, and parameters become flags.

```sh
lab run app.py
lab run app.py --name Michal
```

The results are `Hello, world!` and `Hello, Michal!`.

#### `app.py`

```python
"""Run one ordinary Python function in a remote worker."""

from labqoat import RunContext, compute

app = compute.App("hello-world", image=compute.Image.debian_slim())


@app.function(memory=256)
def hello(_context: RunContext, name: str = "world") -> str:
    """Greet someone from the cloud."""
    print("Running in a remote worker")
    return f"Hello, {name}!"
```
