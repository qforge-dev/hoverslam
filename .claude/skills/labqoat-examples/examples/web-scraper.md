# Web scraper

Map independent static pages with a two-invocation window. Workers need outbound
HTTPS; this small scraper does not execute JavaScript. Results depend on current
page contents. Use trusted URLs; a scheme check is not a complete SSRF policy.

```sh
lab run app.py
lab run app.py::links --url https://example.com
```

#### `app.py`

```python
"""Fetch independent pages concurrently using a bounded remote map."""

import re
from urllib.request import urlopen

from labqoat import Client, RunContext, compute

app = compute.App("webscraper", image=compute.Image.debian_slim())


@app.function(memory=256)
def links(_context: RunContext, url: str) -> list[str]:
    """Read links from a static HTML page using the Python standard library."""
    if not url.startswith("https://"):
        raise ValueError("Expected an HTTPS page URL")
    with urlopen(url, timeout=30) as response:
        html = response.read().decode("utf-8")
    return re.findall(r'href\s*=\s*["\']?([^"\'\s>]+)', html)


@app.local_entrypoint()
def main(client: Client) -> list[list[str]]:
    """Fetch two pages concurrently and return their links in input order."""
    urls = [
        "https://www.iana.org/help/example-domains",
        "https://www.iana.org/domains/reserved",
    ]
    return list(links.with_client(client).map(urls, max_in_flight=2))
```
