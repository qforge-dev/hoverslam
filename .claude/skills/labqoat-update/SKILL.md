---
name: labqoat-update
description: Bring an existing Labqoat project up to current best practice. Use when asked to update, modernize, audit or clean up a project that already has Labqoat apps, or when invoked as /lab-update.
---

# Update a Labqoat project to current practice

Change how the code uses the platform, not what it computes. Work in this order
and stop when the report is written.

## 1. Inventory, launching nothing

- Find every file declaring `compute.App` and every script or note that launches one.
- `lab run FILE.py --help` for each; a file that cannot be imported is fixed first.
- Check `git status`; keep the work reviewable and do not commit unless asked.

## 2. Audit every function

| Look for | Change it to |
| --- | --- |
| A token, password or key in source, arguments or image | `secrets=[Secret.from_name("NAME")]`; remove the literal and tell the user to rotate it |
| `load_dataset`, `from_pretrained`, `hf_hub_download` without a secret or `revision=` | `secrets=[Secret.from_name("HF_TOKEN")]` and a pinned revision |
| Dependencies without exact versions | `uv_sync(".")` with a lockfile, or `uv_pip_install("pkg==X.Y.Z")` |
| Third-party imports at module top that the local environment lacks | import inside the remote function |
| No `timeout`, or resources far above use | explicit `timeout`; CPU, memory and GPU sized to the work |
| A coordinator that only awaits children but reserves cores, memory or a GPU | the same function with at most one core and little memory (or a group inside it); never delete it |
| `gather(...)` that fails on the first child error | `return_exceptions=True`, failures reported in the result |
| Metrics named `validation/...`, `training/...` or custom prefixes | `context.training()` with `train/`, `val/`, `test/` |
| Fixed or missing seed | seeded from `context.seed` |
| Weights or reports left in scratch, or returned as paths or `str` | `context.assets.publish(...)` returned as `Artifact` |
| Training over a few minutes without checkpoints | periodic `context.checkpoints.publish(...)` and a `Checkpoint[...] \| None` resume input |
| Data cut to fit a limit (`[:10000]`, sampling) without saying so | keep all rows (`publish` takes any size) and say what was done |
| Child submissions without stable keys | `with_options(key=...)` per logical child |
| Splits published as separate datasets (`NAME-train`, `NAME-validation`) | one dataset whose rows carry a `split` field, read with `rows(context, split=...)` |
| A semaphore or serial loop limiting trials without a limit from the user | submit the trials together |
| A thread or queue of your own around `checkpoints.publish` | plain `publish` (it uploads in the background) with a key unique per save |

Leave alone what already complies. Keep every function and its name: change
declarations and bodies, never remove or rename an app or function, change
hyperparameters or defaults, or remove work a function does. Read
`labqoat-runs` or `labqoat-data` only for an item you have to change.

## 3. Verify cheaply

- `lab run FILE.py --help` passes for every file again.
- Smoke each changed function once with tiny settings on its cheapest hardware
  and an explicit `--seed`, returning and publishing what a real run would.
- No full-length or GPU runs, no workspace setting changes, no deleting runs,
  datasets or memory to make the update look clean.

## 4. Report

What you changed and why; what you found but left, with the reason; what the
user must do themselves (rotate a leaked secret, create a platform secret,
approve a long run); the smoke run IDs.
