# Memory commands, statuses, attention and files

## Single-record commands

```sh
lab memory node create --type result --title "Recipe A held-out accuracy" \
  --summary "Improves accuracy by 0.8 points at matched compute" --properties-file result.json \
  --experiment "$EXPERIMENT" --link supports:"$HYPOTHESIS" --run "$RUN" --attach table.csv
lab memory node show "$NODE" [--revision REV]          # also history, revise
lab memory decide --title "BDH only from now on" --rationale "User narrowed scope" \
  --affects "$OLD_HYPOTHESIS" --alternative "Keep Transformer controls"
lab memory experiment start --node "$EXPERIMENT" --run "$RUN"     # memory notices when the run ends
lab memory set-status "$HYPOTHESIS" parked --note "Out of scope" [--evidence "$RESULT"]
lab memory link "$CONCLUSION" answers "$QUESTION"
lab memory brief edit --body-file brief.md
lab memory catchup [--since SEQ]
```

Record decisions as nodes with `--affects`, not as brief prose. One step takes at
most 64 links.

## Node properties and links

| Kind | Properties (text or list of text unless noted) |
| --- | --- |
| `question` | `scope`, `success_criteria`, `constraints`, `kind`, `uncertainty` |
| `source` | `url` (http/https), `commit`, `access` (`read`, `snippet`, `inaccessible`), `scope` |
| `hypothesis` | `assumptions`, `predictions`, `test_design`, `decision_rule` |
| `experiment` | `method`, `variables`, `comparison`, `input_versions`, `protocol` |
| `result` | `metric`, `value` (number), `unit`, `run_id` (run UUID), `setup` (object), `uncertainty`, `limitations` |
| `conclusion` | `applicability`, `limitations` |
| `decision` | `alternatives`, `criteria`, `rationale`, `affects` (node IDs it leaves to park or drop) |
| `note` | `scope` |

Other keys or shapes are rejected; the error names the property and what it
accepts. Link kinds: `supports`, `contradicts`, `tests` (experiment to
hypothesis only), `answers` (conclusion to question only), `supersedes`,
`cites`, `related`.

## Statuses

| Kind | Statuses |
| --- | --- |
| question | `open`, `answered`, `parked`, `dropped` |
| hypothesis | `untested`, `testing`, `supported`, `refuted`, `inconclusive`, `parked` |
| experiment | `planned`, `running`, `done`, `abandoned` |
| others | `current`, `superseded` |

## Attention items

`lab --json memory attention` returns items with a `fix` command:
`objective_unset`, `finished_run` (experiment still running after its runs
ended), `untracked_experiment`, `untested_hypothesis`, `undecided_hypothesis`
(still testing after its experiments ended), `unlinked_result`,
`changed_evidence`, `decision_affects_active`, `shadow_file` (a brief or handoff
note kept as a project file). Resolve what your work caused before ending;
park or drop work you will not do.

## Evidence files

Anything cited must be retrievable by another agent: a memory file, attachment,
run ID or public URL, never a local path. Text up to 1 MiB is searchable.

```sh
lab memory files push research/                     # or several files: push a.md b.json
lab memory files ls
lab memory files pull --directory recovered
lab memory files log research/dossier.md
```

Files hold dossiers, raw evidence, tables and code; nodes interpret them. Cite a
file from a link as `files:research/report.md`.
