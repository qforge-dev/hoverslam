# Workflows: children, groups, local entrypoints, dicts and queues, lifecycle

## Contents
- Child runs
- Keys
- Reuse a step's earlier result
- Groups
- Local entrypoints
- Dicts and queues
- Lifecycle and cancellation

## Child runs

A remote function coordinates other runs through `context.runs`; each child is a
separate run with its own inputs, resources, logs, metrics and result. Calling a
Python function directly does not create a run. A child can submit its own
children the same way.

```python
handle = await context.runs.with_options(key="train", seed=context.seed).submit_async(train, rows=rows)
trained = await handle.result_async()  # await before using its result downstream
scored = await context.runs.with_options(key="evaluate").submit_async(evaluate, model=trained.model, rows=held_out)
```

`submit_async` returns after acceptance; `result_async()` waits. Synchronous
forms are `submit` and `result`. Define or import every callee in the launched
source; do not create remote declarations at run time. Each child uses its own
declared image and resources unless overridden with
`with_options(resources=..., location=...)`: a parent's GPU is not its child's.
Make a parent's `timeout` cover its children's queueing and execution. Child
documents carry `owner_run_id` and `child_operation_key`.

For independent trials, submit them all together, let one canary child pass
its first step first (a shared bug then fails once), and gather with
`return_exceptions=True`, then raise if any failed so the run does not end
`Completed` over a fraction of its work. Bound concurrency only to a limit the
user gave or `lab compute settings` reports; the platform queues what does not
fit, sandboxes included.

## Keys

A child's `key` is required and scoped to its parent. Replaying the same key
with identical inputs reconnects to the accepted child; different inputs, seed,
resources or code under that key is a conflict. Use `trial/0`, `trial/1` for
distinct trials. In log paths `~` and `/` inside a key are written `~0` and `~1`.

## Reuse a step's earlier result

A step whose result depends only on its code, image, arguments and seed (data
preparation, packing a dataset revision, tokenizer fits) should not run again
in every workflow that needs it:

```python
@app.function(cpu=4, memory=16384, timeout=3600).with_reuse()
def pack(context: RunContext, dataset: Dataset[TokenBlock]) -> PackedCorpus: ...
```

A run identical to an earlier successful run in the project completes at once
with that run's result (log: `Result reused · same function ... as run ID`),
without a machine. Changing the code, image, arguments or seed runs it again.
Do not use it for training or anything random without a fixed seed.

## Groups

A group is a named node with an outcome and no worker or cost. Use it when steps
belong together but need no run of their own, instead of a function that only
awaits others.

```python
async with context.group("model-1") as group:
    trained = await group.run(train, rows=rows)  # submit and await
    handle = await group.submit(evaluate, model=trained.model, rows=held_out)
    group.result(await handle.result_async())
```

This is how dependent stages chain without anyone polling: the coordinator
declares `cpu=0.25`, each model gets a group, and `evaluate` is submitted the
moment `train` returns. Run the groups themselves together with
`asyncio.gather` so models do not wait on each other. Never start a stage from
the terminal after watching the previous one finish.

Also `group.with_options(key=...)` for a second call to the same function,
`group.calls(fn, "scores").map_async(...)`, and `group.group("eval")` to nest.
Children get keys such as `model-1/train`. Leaving the block closes the group as
completed, failed or cancelled.

## Local entrypoints

`@app.local_entrypoint()` runs in the CLI process with a typed `Client` first
parameter and submits with `client.runs.submit(function, ...)`. `lab run` opens a
group for it and prints `run <group id> <file>/<name>`; watch or cancel that id.
`--seed` and `--key` apply only to remote functions: an entrypoint sets them with
`client.runs.with_options(key=..., seed=...)`. Return `RunHandle[Result]` to make
`--detach` and `--wait-timeout` usable. In SDK code `with client.group("nightly")
as group:` does the same.

## Dicts and queues

Runs of a project share named dicts and queues: job queues, stop flags, a
policy version. Results still go in return values and datasets. Use
`context.queue(name)` and `context.dict(name)` in a run, `client.queue(name)`
in an entrypoint; the first write creates one. Values are JSON data or bytes
(pickle anything else yourself); dict keys are text. Each method has an
`_async` twin.

```python
jobs = context.queue("jobs")
await jobs.put_many_async(range(10_000))  # 1,000 per request
batch = await jobs.get_many_async(100, timeout=30)  # raises queue.Empty after 30 s
await context.dict("state").put_async("stop", True)
```

- A queue value goes to exactly one taker; a waiting `get` wakes as soon as a
  value lands. `block=False` returns `None` (`get`) or `[]` (`get_many`).
  A taken value is gone: a run that dies with it loses it.
- `partition="episode-7"` is a separate FIFO, cleared `partition_ttl` seconds
  (default a day) after its last put; at most 100,000 values and 1 MiB per
  value. A `put` into a full partition waits; `block=False` raises `queue.Full`.
- Dicts: `d[k] = v`, `d.get(k, default)`, `k in d`, `pop`, `update`, `keys()`,
  `items()`, `len()`; `put(k, v, skip_if_exists=True)` lets the first writer
  win. An entry expires seven days after its last read or write.
- `with client.queues.ephemeral() as q:` is deleted after the block; pass
  `q.name` to the runs that share it.
- `lab dict list|get|put|delete|clear`, `lab queue list|len|put|get|clear|delete`.

## Lifecycle and cancellation

A parent can succeed only after every owned child has ended. A failed child
raises when its result is read; a parent that catches it may still succeed. A
failure the parent never read blocks its success. Accepted children survive a
disconnected CLI. Parent failure or `lab run cancel` cancels remaining owned
work, including nested branches; cancelling an asyncio wait stops only the wait.

```sh
lab --json run cancel "$ROOT_RUN" --key "$CANCEL_KEY"
lab --json run status "$ROOT_RUN"
```
