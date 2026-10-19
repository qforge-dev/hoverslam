# Authoring details: images, resources, secrets, disk, limits

## Contents
- Images and dependencies
- Resources and GPUs
- Secrets and Hugging Face
- Logging and progress
- Worker filesystem and local disk
- Sandboxes
- Services between runs
- Size limits

## Images and dependencies

```python
compute.Image.debian_slim(python_version="3.13").uv_sync(".")  # locked project (run `uv lock` first)
compute.Image.debian_slim().uv_pip_install("torch==2.14.1")  # a few pinned packages
compute.Image.from_registry("NAME@sha256:...", python_version="3.12")  # pinned image with that python
```

Python 3.11, 3.12 or 3.13. Recipes also take files, directories, environment
values (`.env({...})`), build commands and pinned public Hugging Face snapshots.
Never bake credentials into an image. Your packages are installed first; the SDK
adds only what is missing. Newer versions of the SDK's direct dependencies
(certifi, click, keyring, jsonschema-rs, packaging, pyarrow, rfc8785, rich,
websockets) are kept; one older than the SDK's minimum fails the build naming
both versions, and the fix is to raise your pin. A `debian_slim` image that installs torch
also gets Debian's C compiler, which `torch.compile` needs at run time. A failed build's detail quotes the error lines; `lab build logs BUILD` has
the rest.

Packages install from wheels only. One published only as a source archive
fails the build; build it in a command step against the worker's interpreter,
`/opt/runtime/bin/python`:
`.run_commands("uv pip install --python /opt/runtime/bin/python NAME==VERSION")`.
`uv pip install --system` installs where the worker never imports from.

## Resources and GPUs

`@app.function` / `@app.cls` take `cpu` (cores), `memory` (MiB), `timeout` and
`queue_timeout` (seconds), `retries`, `location`, `ephemeral_disk` (MiB), and for
GPUs `gpu` (a model name or `"any"`), `gpu_count`, `gpu_memory` (MiB per device).
A function that takes every GPU on its machine also gets the machine's spare CPU
and memory as container limits at no extra cost; `exact_resources=True` keeps the
limits at the request.
`gpu="any"` needs `gpu_memory`; a model is a bare lowercase name such as `"t4"`,
not `"nvidia:t4"`. `location` is `"any"`, `"location:<id>"`, `"<provider>"` or
`"<provider>/<region>"` (`lab locations list`); omitted, it is `"any"`: the cheapest machine
that fits, in whichever allowed location has it. `lab compute offerings` lists hardware and prices;
it is what can be launched, not what is free now. `queue_timeout` bounds waiting
for a machine, `timeout` bounds execution; expiring while `queued` is a placement
failure, not a code failure (`lab run placement RUN` names the blocker).
`retries=N` reruns from the beginning: fine for short idempotent work, not for
long training.

`timeout` is at most 604800 seconds (seven days). A longer job checkpoints and
submits its own continuation.

Several GPUs on one machine (`gpu="l4", gpu_count=4`) are all visible to the
worker. Workers run in a sandboxing runtime where NCCL's peer-to-peer and
shared-memory transports do not work, so a worker with more than one GPU gets
`NCCL_P2P_DISABLE=1` and `NCCL_SHM_DISABLE=1`: `torch.distributed` with the
`nccl` backend works, through sockets, at lower bandwidth than on bare metal.
Prefer one large-memory GPU to several small ones when the model fits.

## Secrets and Hugging Face

```python
@app.function(memory=4096, timeout=1800, secrets=[Secret.from_name("HF_TOKEN")])
def train(context: RunContext) -> float:
    from datasets import load_dataset

    rows = load_dataset("org/name", revision="<commit>", split="train")
```

A secret's keys arrive as environment variables. `lab secret list` shows what
exists; `lab secret create HF_TOKEN --env HF_TOKEN` stores a value from the
user's environment. Never print a secret. Download once: import the dataset with
`lab dataset import-hf`, or cache a model snapshot in the image or in a volume
(below).

## Volumes

A volume is a project's named filesystem kept in platform storage. Any run of
the project mounts it, on any machine:

```python
from labqoat import compute

weights = compute.Volume("weights")


@app.function(volumes={"/weights": weights})
def train(context: RunContext) -> float: ...
```

- A mount starts from the volume's latest committed state; mounting a volume
  that does not exist yet creates it empty. The first mount on a machine
  downloads it; later mounts there reuse the machine's copy and are fast.
- Writes reach the volume when committed: at the end of every call (also one
  that raised), every 30 seconds in the background, and on
  `weights.commit()`. A worker killed before a commit loses what it wrote
  since the last one, so commit after anything expensive.
- Another run sees committed changes when it next mounts the volume or calls
  `weights.reload()`, which keeps its own uncommitted changes.
- Writers of different files never conflict. Of two writers of one file the
  later commit wins; a commit never undoes paths its writer did not touch.
- `compute.Volume("weights", read_only=True)` mounts without committing;
  `commit()` and `reload()` refuse there.
- From a laptop: `lab volume create|list|delete NAME`, `lab volume ls NAME
  [PATH] [-r]`, `lab volume put NAME LOCAL [REMOTE]` (a directory's contents,
  or a file into `REMOTE/` when it ends with `/`), `lab volume get NAME REMOTE
  [LOCAL]`, `lab volume rm NAME PATH [-r]`. Large files move in 64 MiB blocks
  and repeated puts and gets resume. In Python: `Client(...).volumes`.

## Logging and progress

Use Python `logging` for messages, `context.log_metrics({...}, step=n)` for
other scalars, `context.progress(step, total=n)`, and
`context.milestone("new best", {"val/loss": loss})`. `context.training()` also
has `.test({...})`; `context.lightning_logger()` serves Lightning. Do not report
training loss as held-out performance. A printed line longer than 4000 bytes
arrives as several log lines, so a long JSON record cannot be parsed back from
the logs: publish transcripts and samples as an asset instead.

## Worker filesystem and local disk

Workers run as non-root `labqoat` (UID 10001), `HOME=/home/labqoat`. Writable:
`$HOME`, `/workspace`, `/tmp`, mounted volumes. Image paths are read-only.
`context.scratch` is temporary.

The default disk is the machine's shared root volume (about 100 GiB).
`ephemeral_disk=N` reserves N MiB for the worker (up to about 1.8 TiB on
cloud machines) and is a hard limit: writes beyond it fail with `ENOSPC`.
`context.resources.ephemeral_storage_mb` reports the reservation. The disk is
lost when the worker exits.

Images built by old SDK releases can fail with `Permission denied: '/.cache'` or
`getpwuid(): uid not found`: set `HOME`, `USER`, `XDG_CACHE_HOME`, `HF_HOME` to
`/tmp` paths with `.env({...})`.

## Sandboxes

A sandbox is an isolated container started from any image and used through
processes and files. Start one from a laptop or from any run; the platform
places it on a machine it runs for the project:

```python
import labqoat

with labqoat.Sandbox.create(image="python:3.12-slim", memory=512, timeout=600) as sb:
    sb.write_file("/tmp/task.py", b"print(6 * 7)")
    print(sb.exec("python3", "/tmp/task.py").stdout.read())
```

- `image` is a registry reference (`python:3.12-slim`, `org/tool:tag`,
  `REGISTRY/NAME@sha256:...`), pulled anonymously, or a `compute.Image`,
  which the platform builds into its own registry first (from a laptop).
- `secrets=[labqoat.Secret("name")]` sets their values as environment
  variables; a run gives only secrets it was given. Every other option, the
  entrypoint and the handle (`exec`, files, `wait`, `terminate`) are those of
  a function's own sandboxes below; volumes are not available.
- `labqoat.Sandbox.from_id(sb.id)` reaches it from any other process of the
  project. Outside a run the CLI's default profile and the selected project
  (`LABQOAT_PROJECT`, then `pyproject.toml`) are used.
- The first sandbox of a project waits minutes while a machine starts (up to
  `wait=900` seconds); later ones start in about a second. Machines with no
  sandbox for three minutes are stopped; their runs appear as
  `labqoat-sandboxes/host` in the project.
- `gpu="a10g"` (or `"l4:2"`: model, then count) runs the sandbox on a machine
  started for sandboxes asking exactly that, with the GPUs its own. The model is
  a bare name from `lab compute offerings`; `"any"` is not accepted. A model or
  count no machine offers is refused at once, or within a minute when only
  the machine's acquisition can tell.

### On the function's own machine

A function that drives many sandboxes can host them itself, which skips the
platform on every call. Size the function as the whole machine and list the images its sandboxes may
start from. Sizes and the image are stated there and nowhere else.

```python
from labqoat.sandbox import SandboxClient


@app.function(cpu=8, memory=16384, sandboxes=["registry/image:tag"])
def episodes(context: RunContext) -> str:
    with SandboxClient().create() as sandbox:
        sandbox.write_file("/tmp/task.txt", b"...")
        process = sandbox.exec("sh", "-c", "cat /tmp/task.txt", timeout=60)
        output = process.stdout.read()  # everything until the process exits
        return f"{process.wait()}: {output}"  # the exit code is a result
```

The listed images are pulled onto the machine before the function runs and
are the only ones its sandboxes start from. With one image `create()` uses
it; with several, name one: `create(image="registry/other:tag")`.

The function keeps 1 CPU and 1024 MiB for itself and its sandboxes share the
rest. A sandbox defaults to what a function defaults to, `cpu=1` and
`memory=1024`, in the same units; pass `create(memory=256)` to fit more or
`cpu=4` to let one use more cores. A function that needs more for itself says
so with `sandboxes=compute.Sandboxes([...], driver_cpu=2,
driver_memory=4096)`.

A GPU function keeps all its GPUs unless it declares how many it keeps:
`sandboxes=compute.Sandboxes([...], driver_gpu=0)` gives all of them to its
sandboxes, and `create(gpu=1)` gives one sandbox one GPU that no other sandbox
holds.

A `create` the budget has no room for waits until earlier sandboxes end,
15 minutes by default, so starting more episodes than fit queues them
instead of failing; `create(wait=0)` raises `SandboxCapacityError` at once.

A sandbox is root inside. Memory is reserved: requests add up to the budget
at most. CPU is shared: `cpu` is one sandbox's ceiling and all of them
together get the budget, so many mostly idle sandboxes fit on few cores. It
ends when its `with` block ends, on `terminate()`, when the worker stops, or
when the host reclaims it: `timeout` seconds after it started (5 minutes by
default, 24 hours at most) and, with `idle_timeout=60`, after a minute with no
process of its own running and no request about it. `sb.detach()` keeps it
running past its `with` block.

Processes, as in Modal (`Probe`, `StreamType` and the errors import from
`labqoat.sandbox`):

- `p = sb.exec("python3", "-c", "...", timeout=, workdir=, env=, user=)`
  starts at once and returns a process: `p.stdout`/`p.stderr` read whole
  (`.read()`) or line by line as lines are printed (`for line in p.stdout`),
  `p.stdin.write(...)`, `p.stdin.write_eof()`, `p.stdin.drain()` feed it,
  and `p.wait()`, `p.poll()`, `p.returncode`, `p.kill()` follow it. Output is
  text unless `text=False`. `stdin`, `stdout` and `stderr` take
  `StreamType.PIPE` (default), `StreamType.DEVNULL`, or for `stderr`
  `StreamType.STDOUT`. Unbuffered output (`python3 -u`) arrives as printed.
- A process past its `timeout` is killed with everything it started and
  `wait()` raises `SandboxTimeoutError`. Without one it may run as long as the
  sandbox. Output stays readable about ten minutes after a process exits; the
  host keeps the latest 32-64 MiB of each stream.
- `create("python3", "-m", "http.server", "8000",
  readiness_probe=Probe.with_tcp(8000))` runs an entrypoint; the sandbox ends
  when it exits. `sb.wait_until_ready()` returns once the probe passes
  (`Probe.with_exec("test", "-f", "/ready")` works too), `sb.stdout` reads
  its output, and `sb.wait()`, `sb.poll()`, `sb.returncode` give its exit code
  (124 when a timeout ended the sandbox, 137 when it was terminated).
- `create(name="web", tags={"team": "rl"})`, then `client.from_name("web")`,
  `client.list(tags={"team": "rl"})`, `client.from_id(id)`, `sb.set_tags`,
  `sb.get_tags`. Names are unique among the host's running sandboxes. For
  platform sandboxes `labqoat.Sandbox.from_name("web")` and
  `labqoat.Sandbox.list(tags={...})` search every host of the project, where a
  name is the project's once.

Files:

- `write_file`/`read_file` move whole files, `upload_dir`/`download_dir`
  directories, so one image serves many tasks. `sb.open(path, "r"|"w"|"a")`
  (or `"rb"`, `"wb"`, `"ab"`) behaves like a local file: reading downloads it
  once (large files spill to local disk), writing sends it on `flush` and
  `close`. `sb.ls(path)`, `sb.mkdir(path, parents=True)`,
  `sb.rm(path, recursive=True)`. `sb.scandir(path).entries` adds each entry's
  kind, size and modification time (up to 500). Large transfers travel in
  64 MiB pieces.
- `sb.processes()` lists the entrypoint (`main`) and every process started from
  anywhere, with its command, state and times, for about ten minutes after it
  ends; `sb.process(id)` opens one to read its output, `wait()` or `kill()`.
- `volumes={"/in/sandbox": "/data"}` shows the function's volume mounted at
  `/data` inside the sandbox, read-only and as the function sees it: a place
  for task sets, caches, or wheels to install without a network (`pip install
  --no-index --find-links /wheels ...`).

Network and capacity:

- `network=True` gives the sandbox the function's outbound network. Without it
  the sandbox reaches nothing. Sandboxes never reach each other.
  `network=["pypi.org", "files.pythonhosted.org"]` lets it reach only those
  hosts: exact names or IPv4 addresses, public ones only, over TCP. Every
  host a download redirects to must be listed too.
- `wait=120` keeps asking for up to that many seconds while the budget is
  full, so more concurrent episodes than fit simply queue. A sandbox larger
  than the whole budget is refused at once.
- `client.capacity()` reports the budget, what holds it, and the images and
  volumes sandboxes may use. Every call that talks to the host has an
  `_async` twin (`await sb.exec_async(...)`, `await p.stdout.read_async()`,
  `async for line in p.stdout`). Cancelling an awaited `exec_async` before
  it answered kills the process; `p.kill_async()` ends one later.

Snapshots, as in Modal, on any sandbox (the function's own or the
platform's), each with an `_async` twin:

- `image = sb.snapshot_filesystem()` captures the whole filesystem (about 8 s
  for a Python image with a few packages) and returns an image reference.
  `create(image=image)` starts new sandboxes from it in about 2 s, with the
  original image's environment and working directory, on any machine of the
  project, including a function's own host whose declared images do not list it.
- `image = sb.snapshot_directory("/work")` captures one directory;
  `sb.mount_image("/data", image)` replaces what `/data` holds in any running
  sandbox with it, creating the directory if needed.
- Mounted volumes, `/proc`, `/sys` and `/dev` are never captured; processes,
  memory and environment variables set by `exec` are not either. The sandbox
  needs `tar` (and `sh` and `find` for `mount_image`). Snapshots are kept 30
  days.

Prepare an environment once and start every episode from it:

```python
async with await SandboxClient().create_async(network=True) as setup:
    installed = await setup.exec_async("sh", "-c", "pip install -q -r /tasks/requirements.txt", timeout=900)
    await installed.wait_async()
    prepared = await setup.snapshot_filesystem_async()

rollouts = Rollouts(SandboxClient(), SandboxTemplate(image=prepared, memory=512), concurrency=32)
```

A warm create, exec and terminate takes about 0.1 s, so start one per episode
rather than reusing them.

For a batch of episodes (an evaluation, or one step of reinforcement
learning) use `labqoat.rl` rather than a loop of your own:

```python
from labqoat.rl import EpisodeLedger, Rollouts, SandboxTemplate


async def episode(sandbox, task) -> float:  # or (reward, json_to_keep)
    await sandbox.write_file_async("/tmp/prompt.txt", task["prompt"].encode())
    process = await sandbox.exec_async("sh", "/tasks/verify.sh", timeout=600)
    return float(await process.wait_async() == 0)


ledger = EpisodeLedger(Path("/ledgers") / f"step-{step}.jsonl")  # a volume mounted at /ledgers
rollouts = Rollouts(SandboxClient(), SandboxTemplate(memory=512), concurrency=32, ledger=ledger)
report = await rollouts.run(tasks, episode)  # tasks: {key: task}; the function is `async def`
context.log_metrics(report.metrics(), step=step)
```

- Without a client a rollout uses the function's own sandbox machine when it
  declares one and the platform otherwise, from a laptop as well; the
  platform needs the template's image.
- Every task gets a fresh sandbox that is terminated whatever happens, and
  that the host ends a minute after `episode_timeout` should the run go. A lost
  host or sandbox starts the episode again (`attempts`). A command past its
  timeout, a missing file or `episode_timeout` ends it with a record without
  a reward, listed in `report.failed`. A template the host refuses, or any
  other exception in the episode, stops the rollout.
- A ledger records each episode as it ends, so running the same tasks over
  it again, after the rollout stopped on an error for instance, skips those
  that already have a reward. Use one file per policy version. On a volume the
  ledger is committed as the rollout runs and outlasts the worker; under
  `context.scratch` it lasts only as long as the worker.
- `report.mean_reward()` leaves failed episodes out; pass `missing=0.0` to
  count them when comparing policies. `report.solve_rate()` near 0 or 1 means
  the task set teaches little. `record.detail` holds the JSON an episode
  returned beside its reward, such as a transcript.

A server inside a sandbox (a verifier, a judge, a tool) is reached from the
function hosting it through a port: `create(..., ports=[8000])`, then
`with sandbox.tunnel(8000) as tunnel:` gives `tunnel.url`
(`http://127.0.0.1:PORT`) for any HTTP client. Only that worker reaches it, and
ports give the sandbox no outbound network. Have the server write each response
in one piece (`wbufsize = 65536` on `http.server` handlers): split writes cost
40 ms each.

To check samples as a trainer produces them, keep warm verifier servers rather
than one sandbox per sample:

```python
from labqoat.rl import Verifiers

with Verifiers(["python3", "/srv/check.py"], 8000, size=4, files={"/srv/check.py": SERVER}) as pool:
    client = pool.client()  # picklable: hand it to a trainer's reward process
    reward = client.check({"code": completion, "tests": tests})["reward"]
```

Four warm servers answered 200 code checks per second. `client.stats()` gives
the checks made and their mean time, waiting included.

To drive sandboxes from another run or from outside the platform, the block's
function serves its sandbox host for as long as it should be reachable:
`with context.serve("sandboxes", unix_socket=SandboxClient.socket_path()):`.
Another run of the project then uses `SandboxClient.served(service.url,
service.headers)` with `service = context.service("sandboxes")`. Outside the
platform, set `LABQOAT_SANDBOX_URL=https://HOST/api/v1/services/sandboxes/http`,
`LABQOAT_SANDBOX_AUTHORIZATION` to the management `Basic ...` value and
optionally `LABQOAT_SANDBOX_PROJECT`; `SandboxClient()` and Harbor's Labqoat
environment then use that host. Several blocks may serve one name, and each
sandbox stays on the block that created it.

Harbor runs its trials in these sandboxes: `harbor run --env
labqoat.harbor:LabqoatEnvironment ...` from a laptop (install `labqoat` and
`harbor` together) uses platform sandboxes, and from a function that declares
`sandboxes=[...]` its own. Each task names a prebuilt image in
`[environment].docker_image` and gets the public network, none, or exactly
its `allowed_hosts`, as its `network_mode` says; Dockerfile builds, Compose,
wildcard hosts or address ranges in an allowlist, and GPUs are rejected when
the trial is set up.

## Services between runs

A run serves a local HTTP server to its project under a name, and other runs
of the project call it by that name. Nothing listens on the network: requests
travel through the platform under each run's own credentials.

```python
@app.function(gpu="l4", timeout=604800)
def sampler(context: RunContext, model: str) -> None:
    server = subprocess.Popen(["vllm", "serve", model, "--port", "8000"])
    with context.serve("sampler", port=8000):  # waits until the port answers
        server.wait()


@app.function()
def train(context: RunContext) -> None:
    service = context.service("sampler").wait(600)
    client = OpenAI(
        base_url=service.url + "/v1",
        api_key="unused",
        default_headers=dict(service.headers),
    )
```

- The service lasts as long as its `with` block, so give the serving function
  a `timeout` that covers the work and start it with
  `sampler.with_context(context).with_options(key="sampler").spawn()`.
- Bodies and streamed responses pass through unchanged, in both directions.
  `service.headers` stop at the platform; any other header reaches the service.
- When several runs serve one name, a request goes to any of them; requests
  with the same `X-Labqoat-Session` header go to the same one.
- A request nobody serves gets 503 with an `x-labqoat-service-status` header,
  which `service.wait()` watches for.
- From outside the platform, call
  `https://HOST/api/v1/services/NAME/http/...` with the management credentials
  and `X-Labqoat-Project`.

## Size limits

One artifact or checkpoint file: 512 MiB. Publish large models as weights only,
in half precision, or as several files. `context.datasets.publish` takes any
number of rows; pass a generator for a large table.
