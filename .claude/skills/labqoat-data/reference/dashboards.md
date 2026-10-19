# Dashboards

People view dashboards in the UI; agents publish their definitions.

```sh
lab dashboard init APP/FUNCTION --metric val/loss --metric val/accuracy --rank val/loss:asc > dashboard.json
lab --json dashboard publish dashboard.json --key "$KEY"
lab --json dashboard list --limit 20          # also: get REF [--version V], versions REF
```

`init` prints a ready definition for every run of `APP/FUNCTION`; add
`--frontier X:min,Y:max` for a trade-off chart. To revise, add `dashboard_id`
and `previous_version_id` from the current dashboard and publish with a new key.

A ranked table and a `scatter` with `frontier` are watched: the platform records
each new leader and each move of the frontier, and the dashboard page lists them.

```sh
lab --json dashboard changes REF --limit 20                 # recorded changes, newest first
lab --json dashboard watch REF [--panel ID]... [--timeout 30m] # one JSON line per new change
```

`watch` waits for changes instead of polling runs: a `leader` change carries the
new and previous leader, a `frontier` change the points that joined and left.
Every change has a `cursor`; `watch --cursor CURSOR` replays the ones after it.

## The goal comes first

A project has one dashboard, and its first panel answers "how close are we to
the goal". For a benchmark, that is the benchmark's own score for every
candidate: a ranked table or, for a trade-off such as size against quality, a
`scatter` with `frontier` (the Pareto chart). Build it before the first real
run, from the function that evaluates candidates, for example
`lab dashboard init my-app/evaluate --metric val/efficiency --rank val/efficiency:desc --frontier val/parameters:min,val/overall:max`.

- Panels select runs by rule (`name` as `app/function`), so every new run of
  that function appears without publishing again. Do not republish to add points.
- A score that is a formula over logged metrics is a computed column, not
  another run: `--derive 'NAME=EXPRESSION'` (repeatable; later ones may use
  earlier names), then use NAME in `--rank` and `--frontier`. Change the
  formula by publishing a new version; every past run is rescored.
- One panel per question. No separate charts for the start, middle and end of
  training, no copies of the same metric, no dashboard per run or per stage.
  Loss curves and throughput go below the goal panel.

## Definition

```json
{
  "name": "Research runs",
  "description": "Recent experiments",
  "parameters": [],
  "panels": [
    {"id": "runs", "title": "Runs", "source": {"kind": "runs", "query": {"limit": 20}}, "chart": {"type": "table"}}
  ],
  "layout": [{"panel_id": "runs", "x": 0, "y": 0, "width": 12, "height": 4}]
}
```

Every panel needs a unique `id`, a `source`, a `chart` and a layout entry.

| Source `kind` | Query |
| --- | --- |
| `runs` | `limit`, filters, `tags`, `exclude_tags` |
| `run_metrics` | `run_id`, optional `metric` |
| `run_curves` | rule (`name` as `app/function`, `state`, `created_by`, `tags`, `exclude_tags`, `limit`), one `metric`, `axis` (`step`, `time`, `metric:<name>`), `label` argument path |
| `run_summaries` | same rule, `metrics`, `arguments`, `summary` (`latest`, `min`, `max`), optional `labels`, `derived`, `filters` and `rank` such as `val/loss:asc` |
| `dataset` | exact `dataset_revision_id` plus query fields |
| `costs` | spend |

| Chart `type` | Options |
| --- | --- |
| `table` | none |
| `line`, `bar` | `x`, `y`, optional `series`, `unit` |
| `scatter` | `x`, `y`, optional `label`, `series`, log `x_scale`/`y_scale`, `frontier` such as `{"x": "min", "y": "max"}` |
| `stat` | `column` and `reduce` (`min max mean sum count last`) |
| `matrix` | `rows`, `columns` (any two columns, e.g. arguments `variant` and `seed`), numeric `value`, optional `direction` (`max`/`min`: shading and ★ best), `reduce` for cells holding several rows (`min max mean last`, default the best), `unit` |

A `matrix` over `run_summaries` shows a sweep at a glance: select the runs that
each produce one measurement (often the child function, such as
`study/evaluate`), list both axes in `arguments`, the measured value in
`metrics`; each row's `status` marks failed cells. Combinations with
no run show as empty cells; at most 30 rows and 30 columns are drawn.

## Computed columns

`run_summaries` takes `"derived": [{"name": "val/efficiency", "expression": "..."}]`,
at most eight. An expression uses numbers, `+ - * / ^`, parentheses, column
references in square brackets (`[val/accuracy]`, an argument path, or an earlier
derived name; each referenced metric must be in `metrics`) and the functions
`log log10 log2 exp sqrt abs min max clip(x, low, high)`. A run missing an
input, or hitting a math error, has no value and ranks last.

```sh
lab dashboard init bench/evaluate --metric val/accuracy --metric val/wiki_ppl --metric val/parameters \
  --derive 'wiki=100 * clip(1 - log(min([val/wiki_ppl], 500) / 1.86) / log(500 / 1.86), 0, 1)' \
  --derive 'val/overall=([val/accuracy] + [wiki]) / 2' \
  --derive 'val/efficiency=[val/overall] * (1 + 0.5 * clip(log(150e6 / [val/parameters]) / log(150e6 / 960), 0, 1))' \
  --rank val/efficiency:desc --frontier val/parameters:min,val/overall:max > dashboard.json
```

## Leaving runs out

Never pin run IDs and never republish to drop a bad run. Record the finding on
the run and let the rule exclude it:

```sh
lab run tag RUN_ID [RUN_ID...] --add tainted        # works on finished runs; --remove undoes it
lab run list --exclude-tags tainted                 # also --tags a,b (a run must carry all)
lab dashboard init APP/FUNCTION --metric val/score --exclude-tag tainted > dashboard.json
```

Tags are lowercase letters, digits and `_ . : -` (`tainted`, `stage:adapt`), at
most 32 per run. Any run source takes `"exclude_tags": ["tainted"]` (no run
carrying any of them) and `"tags": ["final"]` (only runs carrying all of them);
the panel states the exclusion under its title, and a summary table shows each
run's `tags`. Tagging or untagging a run updates every dashboard at once.

`run_summaries` also filters rows by its own columns (`name`, `status`,
`created_by`, any listed argument, metric, label or derived column):

```json
"filters": {"withdrawn": {"op": "neq", "value": true}, "val/score": {"op": "gte", "value": 50}}
```

Operators: `eq neq gt gte lt lte in not_in contains`; every condition must hold.
`neq` and `not_in` keep a run that never recorded the column, so excluding
withdrawn results does not hide older runs that have no such argument. A
filtered argument must be listed in `arguments`.

## Text columns

`labels` derives a text column from `name`, `status`, `created_by` or a listed
argument: the first case whose `contains` text appears (ignoring case) gives the
label, otherwise `default`. `prefer` names an argument to use as it is when a
run recorded it, so one column covers new runs that state a value and older
runs where it only shows in the name:

```json
"arguments": ["stage"],
"labels": [{"name": "Stage", "prefer": "stage", "of": "name",
            "cases": [{"contains": "adapt", "label": "adapt"}, {"contains": "train", "label": "train"}],
            "default": "unknown"}]
```

A label is a column like any other: show it in a table, filter on it, or use it
as a scatter `series`.
