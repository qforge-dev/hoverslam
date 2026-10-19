# Local views, tags and deletion

## Mount or materialize a dataset locally

Run inside a directory pinned to a project (`lab project init NAME`). Select with
`namespace/name@REVISION_OR_TAG`.

```sh
lab --json dataset mount "$SELECTOR" --include '*.parquet'         # managed view over verified cached files
lab --json dataset materialize "$SELECTOR" --include '*.parquet'   # standalone copies
lab --json dataset path "$SELECTOR"                                # the managed path, not proof of a download
lab --json dataset mounts
lab --json dataset unmount "$SELECTOR"                             # keeps the cache
```

Quote globs; repeated `--include` is a union and every glob must match. Local
views are immutable inputs: write derived data elsewhere and publish a new
revision.

## Tags

```sh
lab --json dataset tag create "$REVISION" "$TAG" --key "$KEY"
```

A tag is immutable and cannot be moved to other data. `import-hf --tag` creates
one at import.

## Delete

```sh
lab --json dataset revision delete "$REVISION" --yes --key "$KEY"
lab --json dataset delete "$DATASET" --yes --key "$KEY"            # repository must be empty
```

Revisions still used by runs or other resources are refused. Report the
conflict; do not delete dependent runs or memory to force it.
