---
name: labqoat-examples
description: Index of small complete Labqoat projects to copy (remote function, images, mapping, background jobs, datasets, training, checkpoints, inference, placement, evaluation, sweeps, retry-safe workflows, reinforcement learning, sandboxes, GPUs, volumes, work queues). Use when starting a new Labqoat workload that resembles one of them; read the index, then only one example file.
---

# Copy one small Labqoat project

Pick the closest row and read only that file; it holds every source file and
the launch commands. Do not read the others.

| Need | File |
| --- | --- |
| One remote function with CLI flags | `examples/hello-world.md` |
| Locked Python dependencies in the image | `examples/uv-dependencies.md` |
| Pinned registry image with a baked-in file | `examples/custom-image.md` |
| Ordered results from a bounded parallel map | `examples/parallel-map.md` |
| Detached job, reconnect later | `examples/background-job.md` |
| Many independent detached jobs | `examples/background-map.md` |
| Fetch HTTPS pages with a remote map | `examples/web-scraper.md` |
| Prepare data, train, keep weights, predict | `examples/simple-training.md` |
| Resume training from a checkpoint | `examples/checkpoint-and-resume.md` |
| Model class reusing loaded weights | `examples/model-inference.md` |
| Batched inference with worker state | `examples/batched-inference.md` |
| vLLM workers that start from a memory snapshot | `examples/memory-snapshot.md` |
| Resources and locations per call | `examples/serverless-placement.md` |
| Artifact flow, placement, cancellation and recovery checks (long) | `examples/cross-region-compute.md` |
| Publish typed rows, consume the revision in another run | `examples/typed-dataset.md` |
| Uploaded inputs, retained predictions, rescoring | `examples/evaluation-and-rescoring.md` |
| Seeded sweep with per-call resources | `examples/deterministic-sweep.md` |
| Parent retry without duplicate children | `examples/retry-safe-workflow.md` |
| Model snapshot cached at build time | `examples/composed-model-cache.md` |
| RL for language models: GRPO, vLLM and training on one GPU, sandbox verifiers | `examples/rl-grpo.md` |
| RL by self-play (games, simulators): many games at once on one GPU | `examples/self-play.md` |
| Sandboxes anywhere: names, tags, snapshots | `examples/sandboxes-anywhere.md` |
| Sandboxes with GPUs | `examples/gpu-sandboxes.md` |
| Training on several GPUs of one machine | `examples/multi-gpu-training.md` |
| Files every run of a project shares (volume) | `examples/shared-volume.md` |
| Many runs draining one work queue, with a stop flag | `examples/work-queue.md` |

For `uv_sync` projects (`uv-dependencies.md`, `cross-region-compute.md`):
declare published dependencies in `pyproject.toml` and run `uv lock`;
do not copy an example lockfile or add repository-local editable sources.
