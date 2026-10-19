# A volume every run of the project shares

A volume keeps files between runs on any machine: the first run downloads
into it and commits, later runs find the file there. Writes are committed
when each call ends; `commit()` publishes them earlier.

```sh
lab run app.py
lab run app.py
lab volume ls cache
lab volume get cache downloads/README.md
```

The first result has `fetched: True`, the second `fetched: False` with two
runs in the shared log.

#### `app.py`

```python
"""Keep a cache and a log in a volume that every run of the project mounts, on any machine."""

import time
import urllib.request
from pathlib import Path

from labqoat import RunContext, compute

app = compute.App("volumes", image=compute.Image.debian_slim())
cache = compute.Volume("cache")
URL = "https://raw.githubusercontent.com/python/cpython/v3.13.0/README.rst"


@app.function(volumes={"/cache": cache})
def main(_context: RunContext) -> dict[str, str]:
    """Download once into the volume, then append to a log every run shares."""
    target = Path("/cache/downloads/README.md")
    fetched = not target.exists()
    if fetched:
        target.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(URL, target)
        cache.commit()  # visible to other runs now, not only when this call ends
    with Path("/cache/runs.log").open("a") as log:
        log.write(f"{time.strftime('%Y-%m-%dT%H:%M:%S')} fetched={fetched}\n")
    runs = Path("/cache/runs.log").read_text().splitlines()
    return {
        "fetched": str(fetched),
        "bytes": str(target.stat().st_size),
        "runs": str(len(runs)),
    }
```
