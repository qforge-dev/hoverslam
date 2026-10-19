# Keep GPUs busy

A GPU is paid by the second whether it works or waits. Aim for at least 90%
utilization, measured, not estimated:

```sh
lab run machine RUN        # CPU, memory, GPU utilization and GPU memory, its sandboxes included
```

A run whose GPUs average under 50% for ten minutes gets a `GPUs underused`
warning in its log and in `lab run watch`. Read it as a bug report: fix the
cause, then relaunch or let the next stage use the fix. Report throughput
(tokens, episodes or games per second) next to utilization: a GPU can be busy
with useless work.

## What keeps a GPU busy

- **Large batches.** One prompt, one game or one sample per forward pass leaves
  a GPU almost idle. Put every pending item of a step into one call.
- **Generation through an inference engine.** For language models generate with
  vLLM (`LLM.generate` over all prompts and samples at once, or its server with
  many requests in flight), not a Hugging Face `generate` loop.
- **Many episodes at once.** Run hundreds of episodes, games or tool
  conversations concurrently and send their model calls together.
- **Overlap.** Produce the next batch while the current one trains, in the same
  process or on the same machine; never wait on a verifier, a file transfer or
  a checkpoint with the GPU idle.
- **One warm worker.** Load the model once per run and keep it: evaluations of
  a few questions run on the worker that already holds the model, not on a new
  GPU each. Use `@app.cls` with `workers=` or one long function.
- **Cheap state saves.** Checkpoint every few minutes for resuming, not after
  every step, and never read a checkpoint back only to check it.
- **Data off the GPU's path.** Load and tokenize on CPU workers or in a
  background thread; keep tensors on the device between steps.

## Start fast

A new worker that builds a vLLM engine from nothing spends about 2.5 minutes
before its first request: about 45 s importing torch and vLLM (twice, since the
engine runs in its own process), 35 s in `torch.compile`, 25 s capturing CUDA
graphs and the rest profiling memory. Every new run, retry and pool worker pays
it again. Cut it:

- **Serve from a memory snapshot.** Put the engine in an `@app.cls` with
  `workers=compute.Workers(memory_snapshot=True)` and build it in
  `@compute.enter(snap=True)`. The first worker on a kind of machine saves its
  memory, GPU memory included, right after that initializer; every later worker
  of the class on that kind of machine continues from the snapshot instead of
  importing, compiling and capturing again (`labqoat-examples`
  `examples/memory-snapshot.md`). Measured on an L40S with a 0.5B model: the
  engine took 113 s to build; a worker restored on a fresh machine of another
  region served its first prompt 12 s after its container started, the
  snapshot's download (about 10 s) coming before. What every worker must do itself (open
  clients, check the GPU) goes in a plain `@compute.enter()`, which runs after
  a restore too. The capturing worker pauses while its memory is written (about
  25 s for a small model on an L40S); a snapshot that cannot be taken or
  restored is dropped and workers start as usual. Rules for a `snap=True`
  initializer: keep no `context`, connection or open file from it (a restored
  worker is another run, on another machine), use one GPU per worker, and
  expect every restored worker to start with the same random state. Changing
  the code, the class parameters or the image makes a new snapshot.
- **Bake the weights into the image** with
  `Image.huggingface_model(repo, revision=...)` (`labqoat-examples`
  `examples/composed-model-cache.md`), not `snapshot_download` at run time.
- **Keep the compile caches on a volume.** The first run compiles and commits
  them; later runs on any machine load the compiled graphs (vLLM logs `Directly
  load AOT compilation`) instead of compiling for half a minute:

  ```python
  caches = compute.Volume("compile-cache")
  image = compute.Image.rl().env(
      {"VLLM_CACHE_ROOT": "/caches/vllm", "TRITON_CACHE_DIR": "/caches/triton", "TORCHINDUCTOR_CACHE_DIR": "/caches/inductor"}
  )

  @app.function(gpu="l40s", volumes={"/caches": caches})
  ```

  Runs sharing the volume may compile at the same time; the files are keyed by
  content, so the last commit of a path wins harmlessly.
- **Capture only the batch sizes you use.** vLLM captures a graph for about 70
  sizes by default; a run with at most 64 requests in flight needs
  `compilation_config={"cudagraph_capture_sizes": [1, 2, 4, 8, 16, 32, 64]}`.
  Do not pass `enforce_eager=True` to save the capture: generation gets slower
  for the whole run.

## Reinforcement learning

Start from a tested template instead of writing the loop from scratch:

- Language models (GRPO, tools, multi-turn): `labqoat-examples`
  `examples/rl-grpo.md`.
- Self-play without a language model (board games, simulators):
  `labqoat-examples` `examples/self-play.md`.

| Use a sandbox | Don't use a sandbox |
|---|---|
| Running code or tools the model wrote | Running the trainer or the policy |
| Untrusted environments (shells, the web, task images) | Trusted simulators (chess, a math checker) |
| An episode that needs a clean, isolated state | Anything that needs the GPU for training |

- The trainer and the policy run in the function itself, on its GPU. A sandbox
  only checks what the model produced, and gets each sample as soon as it is
  generated: a pool of warm verifier servers (`labqoat.rl.Verifiers`, below
  in `reference/authoring.md`), not a fresh sandbox per sample.
- Size the replay buffer to what self-play produces per round; keeping a small
  fraction of generated positions throws away the compute that made them.
- The goal is an outcome (win rate, reward on held-out tasks), never hours of
  training. Evaluate on a fixed schedule on the training worker, keep the best
  weights, and stop, or change the recipe, when the evaluation gets worse.
- Pick tasks the starting model solves 20-80% of the time: always or never
  solved teaches nothing. Scale one design before trying another.
- Before fixing `max_tokens`, sample the untrained model with a generous cap
  and look at its answer lengths. A reasoning model cut off before its answer
  scores zero for the cap, not for its skill: when more than about one answer in
  ten is truncated, raise the cap (or shorten the task) before comparing setups,
  or the comparison measures who fits the budget.
- Check that every reward term moves on a handful of hand-made good and bad
  samples before training: a term that is constant (a patched scorer, a wrong
  key) trains nothing while the run looks healthy.
