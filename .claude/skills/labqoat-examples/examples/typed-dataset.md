# Typed dataset

Publish rows → pass an immutable dataset handle → read typed rows.
This small CPU example needs only the installed Labqoat SDK and configured CLI;
it does not use `uv_sync` or require a project lockfile. Copy `app.py` and
`records.py` into one directory and run from there.

```sh
lab run app.py
lab run app.py --count 5
```

The default result includes `dataset_id`, `row_count: 3`, and `total: 6.0`.
Five rows produce `row_count: 5` and `total: 15.0`. Each invocation publishes a
new revision; previously returned handles still identify their exact data.
Use the returned dataset ID to inspect or consume that same revision:

```sh
lab dataset revision get "$DATASET_ID"
lab run app.py::summarize --dataset "$DATASET_ID"
```

The CLI resolves the selector into `Dataset[Sample]` before submission.
See labqoat-data for dataset inspection and revision operations.


#### `app.py`

```python
"""Publish typed rows and pass their immutable dataset handle to another Run."""

from labqoat import Dataset, RunContext, compute

from records import Sample, Summary

app = compute.App("dataset", image=compute.Image.debian_slim())


@app.function(memory=512, timeout=60)
def summarize(context: RunContext, dataset: Dataset[Sample]) -> Summary:
    """Read validated rows from the exact revision received by this worker."""
    rows = list(dataset.rows(context))
    return Summary(dataset.id, len(rows), sum(row.value for row in rows))


@app.function(memory=512, retries=1)
async def main(context: RunContext, count: int = 3) -> Summary:
    """Publish a tiny dataset, then consume it in an independently owned child Run."""
    if not 1 <= count <= 20:
        raise ValueError("Choose between 1 and 20 rows")
    rows = [Sample(float(value)) for value in range(1, count + 1)]
    dataset = context.datasets.publish("examples/numbers", row_type=Sample, rows=rows, key="numbers")
    calls = summarize.with_context(context).with_options(key="summary")
    return await calls.remote_async(dataset)
```

#### `records.py`

```python
"""Typed rows and the small summary returned by the dataset consumer."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Sample:
    """One number retained in an immutable dataset revision."""

    value: float


@dataclass(frozen=True)
class Summary:
    """The consumed revision identity and its aggregate values."""

    dataset_id: str
    row_count: int
    total: float
```
