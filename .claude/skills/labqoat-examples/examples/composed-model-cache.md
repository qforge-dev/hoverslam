# Composed model cache

Download only a public tiny model's `config.json` at image build time, pinned to
an immutable Hugging Face commit. Copy the whole cache into a separate runtime
image, preserving snapshot symlinks and their blobs. The runtime reads the
cached configuration with the standard library and performs no network calls;
it does not install the build-stage Hugging Face dependency or perform model
inference. The first build requires public Hugging Face access, but no token.
This project uses pinned `uv_pip_install`, not `uv_sync`, so no project lockfile
is needed. In a real model image, download the required weights and tokenizer
files and install the inference dependencies separately.

```sh
lab run app.py
```


#### `app.py`

```python
"""Run `lab run app.py`: inspect a pinned tiny model config from an offline composed image."""

import json
from pathlib import Path

from labqoat import RunContext, compute

repository = "sshleifer/tiny-gpt2"
revision = "5f91d94bd9cd7190a9f3216ff93cd1dd95f2c7be"
hub_cache = "/opt/labqoat-models/huggingface"
base = compute.Image.debian_slim()
downloads = base.uv_pip_install("huggingface-hub==2.1.1").huggingface_model(
    repository, revision=revision, allow_patterns=("config.json",)
)
runtime = base.copy_from(downloads, hub_cache, hub_cache).env({"HF_HUB_CACHE": hub_cache, "HF_HUB_OFFLINE": "1"})
app = compute.App("model-cache", image=runtime)


@app.function(memory=256)
def main(_context: RunContext) -> dict[str, str]:
    """Read the build-time snapshot with no runtime network calls or Hugging Face dependency."""
    snapshot = Path(hub_cache) / "models--sshleifer--tiny-gpt2" / "snapshots" / revision
    config = json.loads((snapshot / "config.json").read_text())
    return {
        "repository": repository,
        "revision": revision,
        "model_type": config["model_type"],
        "layers": str(config["n_layer"]),
    }
```
