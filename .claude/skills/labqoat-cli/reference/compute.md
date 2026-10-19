# Compute settings, own machines and placement diagnosis

## Contents
- Inspect and configure workspace compute
- Use an existing machine
- Diagnose placement and worker activity
- Profiles, skills and completion

## Inspect and configure workspace compute

```sh
lab --json compute settings
lab --json compute usage
lab --json compute offerings          # hardware and prices that can be launched, not what is free now
lab --json compute location get "$LOCATION_ID"
lab --json compute settings set --cpu 8 --memory-gib 32 --gpus 1 --rate 2.50
lab --json compute settings set --gpu-family-limit "$GPU_FAMILY=1"
lab --json compute settings set --machine-idle-seconds 300 --worker-idle-seconds 60 --queue-timeout-seconds 600
lab --json compute location set "$LOCATION_ID" --allow "$INSTANCE_TYPE" --resume
lab --json compute location set "$LOCATION_ID" --pause
```

CPU is cores, memory GiB, GPUs whole devices. Family limits look like
`nvidia:h100=1` (repeatable); `FAMILY=none` removes one, `--clear-gpu-family-limits`
all. `none` removes a ceiling, it is not zero. `--rate` caps an instance's
USD/hour, not total spend. `--allow` replaces the location's instance allowlist.
Updates are conditional on a revision: on conflict reread and reconcile. Change
workspace settings only when the task asks; per-run requests belong in the
function declaration.

## Use an existing machine

```sh
lab --json compute hosts list
lab compute hosts enroll "$SSH_DESTINATION" --site "$SITE_ID" --agent-image "$AGENT_IMAGE" --dry-run
lab --json compute hosts enroll "$SSH_DESTINATION" --site "$SITE_ID" --agent-image "$AGENT_IMAGE" --wait-seconds 120
lab --json compute hosts share "$HOST_ID" --cpu 4 --memory-gib 16 --gpu "$GPU_UUID"   # or --no-gpus, --disk-gib N
lab --json compute hosts remove "$HOST_ID" --yes
lab --json compute sites remove "$SITE_ID" --yes
```

Enrollment needs local Docker with the digest-pinned agent image
(`name@sha256:...`) and root SSH access to a host with Docker, cgroup v2,
`curl` and `zstd`; it installs the sandbox runtime workloads run in.
`--dry-run` contacts nothing. Repeating `--gpu` replaces the whole GPU share.
Removing a host unenrolls it without shutting it down; a site must be empty to
be removed.

## Diagnose placement and worker activity

```sh
lab --json run placement "$RUN_REF"      # stage and blocker while a run waits
lab --json pool list --limit 20          # also: pool get|logs
lab --json node list --limit 20          # also: node get|logs
lab --json worker list --run-id "$RUN_REF" --limit 20   # also: worker get|logs
```

All three `logs` commands take `--follow`. A blocker of `no_matching_hardware`
means no purchasable machine fits the request: change cpu, memory, gpu or
location. `quota_insufficient` and `launch_failed` (often `capacity_unavailable`)
are provider-side: prefer `gpu="any"` with a memory floor over waiting longer.

## Profiles, skills and completion

```sh
lab --profile prod --base-url https://app.labqoat.com auth login --username "$USERNAME"
lab --profile prod doctor
lab skills install [--workspace DIR] [--agent claude] [--force]
lab completion install --shell zsh
```

Profiles default to `default` at `https://app.labqoat.com`; `--environment`
selects the logical workspace. Root `--timeout` bounds HTTP requests, not runs.
`skills install` writes `.agents/skills` (or `.claude/skills`); `--force`
replaces bundled files that differ.
