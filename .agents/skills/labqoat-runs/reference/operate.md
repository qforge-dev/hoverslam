# Inspect, diagnose and manage runs

## Contents
- Run commands
- Watching and logs
- Builds
- Telling failures apart
- Cleanup

## Run commands

```sh
lab --json run list --app "$APP" --limit 20            # --state, --kind, --created-by, --all-projects
lab --json run list --owner "$PARENT"                  # the child runs one run started
lab --json run status|result|placement|machine "$RUN"  # status for state, result for the typed output
lab --json run get "$RUN" --select status,manifest.args # get is the full record; --select keeps what you need
lab --json run logs|metrics|assets|outputs "$RUN" --limit 100   # page with --cursor (max 200)
lab --json run result "$RUN"
lab --json run attempts list "$RUN"                    # per-attempt cost
lab --json run cancel "$RUN" --key "$KEY"
lab --json run delete "$RUN_ID" --yes --key "$KEY"
```

In `run get`, artifact, checkpoint and dataset arguments read by identity
(`id`, `repository@revision`); pass outputs on from `run result`, which keeps
the full descriptors. `--select a,b.c` works on every command's JSON and applies inside each item of a
list, so no script is needed to cut output down. `--app` is the exact
`compute.App` name. A successful read does not mean the work
succeeded: keep `completed`, `completed_with_errors`, `failed` and `cancelled`
apart. A missing metric is not zero. `lab import ...` has the same read commands
for dataset imports (no `metrics`).

## Watching and logs

```sh
lab run watch "$RUN" --wait-timeout 60 --metrics 'train/loss,val/*'
lab run watch "$RUN" --every 500 --depth 0 --build-output full
lab run logs "$RUN" -f --run 'model-*' --level warning
lab run logs "$RUN" --source app -t abs
```

`watch` follows lifecycle, application logs and sampled metrics of the run and
its descendants; resume a JSON stream with `--cursor`. `-t rel|abs` adds
timestamps. `--build-output` is `auto`, `full`, `errors-only` or `none`. Failed
or cancelled runs exit 1; a watch timeout exits 3.

Wait on a run's state, not on a line you expect in its logs: a loop that greps
for a success marker never fires when the run fails, and reports "still waiting"
on a dead run. Run `lab run watch RUN` in the background and act on its exit
code, or read `lab --json run status RUN --select status`. Launch arms as
children of one parent: `lab run watch PARENT` then names the first failed
child, and `lab run list --owner PARENT` lists them with their `KEY` (the child
key, such as `arm/L2/single`), so no per-run `get` is needed to tell them apart.

## Builds

```sh
lab --json build list --limit 20                       # --state, --kind, --family-name
lab --json build get|progress "$BUILD"
lab --json build logs "$BUILD" --limit 100
```

## Telling failures apart

- **Build**: status failed in `waiting_build`; the detail quotes the builder's
  error lines. Usually a dependency pin; fix the image or lock and relaunch.
- **Placement**: stuck `queued` (`lab run list --state pending`), or a lease expired while queued.
  `lab run placement RUN` shows the blocker, and the log says `Waiting for ...`
  (a machine, quota, or a free container in the function's pool). Change the
  request, not the code.
- **Machine**: `gpu_fault`, `runtime_lost` or `node_replaced` are the machine's,
  not your code's. A function with a `Checkpoint | None` resume input continues
  from its newest checkpoint by itself (`Recovery resumed · continuing from
  step N`); without one, `lab run attempts restart RUN` runs it again under its ID.
- **Code**: failed while `running`. Read `lab run logs RUN --level warning`. A
  `SIGKILL` usually means the memory limit; `lab run machine RUN` confirms it.

Fix the specific cause and launch new work with a new key.

## Cleanup

Deleting uses exact IDs and `--yes`; resources still referenced refuse it. Keep
evidence the research needs.

```sh
lab --json checkpoint delete "$CHECKPOINT_ID" --yes --key "$KEY"
```

Workers load the SDK captured at submission; inside a worker
`importlib.metadata.version("labqoat")` gives its version (old images raise
`PackageNotFoundError`).
