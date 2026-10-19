---
name: labqoat-data
description: Import, publish, query and manage Labqoat datasets and file artifacts, and publish dashboards. Use when a task needs data on the platform (Hugging Face imports, derived or cleaned datasets, row queries, uploads and downloads) or a dashboard comparing runs.
---

# Data, artifacts and dashboards

A dataset repository (`namespace/name`, lowercase) holds immutable revisions.
Always resolve a name or tag to an exact revision before training or comparing,
and pass that revision around. Mutations take `--key`; reuse a key only to retry
the identical request.

## Bring data in once

```sh
lab --json dataset import-hf "$HF_REPO" --revision "$HF_COMMIT" --split train --preview      # ten rows, nothing published
lab --json dataset import-hf "$HF_REPO" --name "$NAMESPACE/$NAME" --revision "$HF_COMMIT" \
  --split train --column text=text --column label=label --key "$KEY" --wait --wait-timeout 300
lab --json dataset import get "$IMPORT_ID" --wait --wait-timeout 300                          # after a timeout; do not import again
```

Pin `--revision`; a branch is resolved to a commit, so record the resolved
commit and the resulting revision (`lab dataset lineage REVISION`). Use columns
seen in the preview. Importing once keeps workers off Hugging Face.

## Use and derive datasets in runs

```python
@dataclass(frozen=True)
class Review:
    text: str
    label: str
    split: Literal["train", "validation", "test"]


@app.function(cpu=1, memory=2048, timeout=900)
def clean(context: RunContext, source: Dataset[Raw]) -> Dataset[Review]:
    rows = (Review(r.text.strip(), r.label, split_of(r)) for r in source.rows(context) if len(r.text) >= 120)
    return context.datasets.publish("team/reviews-clean", row_type=Review, rows=rows, key="clean")


@app.function(gpu="t4", memory=8192, timeout=3600)
def train(context: RunContext, data: Dataset[Review]) -> Trained:
    train_rows = list(data.rows(context, split="train"))
    val_rows = list(data.rows(context, split="validation"))
```

```sh
lab --json run clean.py::clean --source "$REVISION_ID"
```

- One dataset holds every split: give rows a `split` field and read one split
  with `rows(context, split=...)`. Never publish `NAME-train` and
  `NAME-validation` as separate datasets, and never publish a dataset of one or
  a few rows that only points at an artifact.
- Take platform data as a typed `Dataset[Row]` parameter (a revision ID on the
  command line), not as its Parquet asset: rows are validated and the revision
  is recorded as the run's input.
- `publish` accepts any number of rows: pass a generator, and never truncate,
  sample or shard rows to make them fit. The run log shows the upload.
- Row dataclasses must be importable by the launched file.
- A dataset published by a run records that run as its lineage.
- Large numeric data (token corpora, embeddings): read columns from
  `data.files(context)` with pyarrow, not rows one by one:
  [reference/large-data.md](reference/large-data.md).

## Inspect and verify

```sh
lab --json dataset list --limit 20                       # --prefix, --all-projects
lab --json dataset revision list "$DATASET" --limit 20   # also: revision get, tag list, validation, lineage
lab --json dataset sample "$REVISION" --limit 10
lab --json dataset query "$REVISION" '{"fields":[],"group_by":["label"],"measures":[{"op":"count","as":"rows"}],"limit":20}'
lab --json dataset query "$REVISION" '{"fields":["score","label"],"filters":{"label":{"op":"eq","value":"positive"}},"ordering":[{"field":"score","direction":"desc"}],"limit":20}'
```

Count rows per split with `"group_by":["split"]`. Queries are a JSON object, not SQL: `fields`, `filters` (field to
`{"op","value"}`), `ordering`, `group_by`, `measures` (`count`, or `avg sum min
max` with a `field`), `limit`. Verify a derived dataset with a grouped count
before reporting it. A sample does not describe the whole dataset. An absent
validation check is not a pass. A query has a short time limit: when it fails
with `query_timeout` on a large dataset, filter it or count inside a run.

## Files

```sh
lab --json asset upload ./input.json --key "$KEY"        # returns an immutable asset reference
lab --json asset download "$ASSET" --output ./result.json
lab asset cat "$ASSET"                                    # read a small text or JSON report in place
```

An `Artifact` parameter takes an asset ID or `sha256:` reference. In a function,
`context.assets.local_file(artifact)` gives a verified local path and
`context.assets.publish(path, name=...)` retains output. An uploaded file is not
a dataset.

## More

- Dashboards (definition, sources, charts, revising): [reference/dashboards.md](reference/dashboards.md).
  Quick path, goal metric first: `lab dashboard init APP/FUNCTION --metric val/GOAL --rank val/GOAL:desc --frontier val/parameters:min,val/GOAL:max > d.json && lab --json dashboard publish d.json`
- Local mounts, materialized copies, tags and deletion: [reference/local-and-cleanup.md](reference/local-and-cleanup.md)
- A complete two-file dataset project: `labqoat-examples` `typed-dataset.md`
