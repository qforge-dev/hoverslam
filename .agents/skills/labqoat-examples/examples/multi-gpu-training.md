# Training on several GPUs of one machine

One worker takes four GPUs and trains a model with PyTorch's
DistributedDataParallel, one process per GPU, over NCCL. The platform sets
`NCCL_P2P_DISABLE=1` and `NCCL_SHM_DISABLE=1` for workers with more than one
GPU, because those NCCL transports do not work in its sandboxing runtime;
gradients travel through sockets instead.

```sh
lab run app.py::train
```

The result is the final loss averaged over the four processes, near zero; the
log shows the first process's loss falling from about 250 at step 0.

#### `app.py`

```python
"""Data-parallel training across every GPU of one worker."""

import os

from labqoat import RunContext, compute

app = compute.App(
    "multi-gpu-training",
    image=compute.Image.debian_slim().uv_pip_install("torch==2.8.0"),
)


def worker(rank: int, world: int, steps: int, losses: dict[int, float]) -> None:
    """Train one replica on one GPU; gradients are averaged across replicas at every step."""
    import torch
    import torch.distributed as dist
    from torch.nn.parallel import DistributedDataParallel

    os.environ.update({"MASTER_ADDR": "127.0.0.1", "MASTER_PORT": "29500"})
    dist.init_process_group("nccl", rank=rank, world_size=world)
    torch.cuda.set_device(rank)
    torch.manual_seed(0)  # every replica learns the same target
    target = torch.randn(256, 1, device="cuda")
    torch.manual_seed(rank + 1)  # and sees its own data
    model = DistributedDataParallel(torch.nn.Linear(256, 1).cuda(), device_ids=[rank])
    optimizer = torch.optim.SGD(model.parameters(), lr=0.05)
    for step in range(steps):
        inputs = torch.randn(512, 256, device="cuda")
        loss = torch.nn.functional.mse_loss(model(inputs), inputs @ target)
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
        if rank == 0 and step % 20 == 0:
            print(f"step {step}: loss {loss.item():.4f}")
    final = loss.detach().clone()
    dist.all_reduce(final)
    losses[rank] = final.item() / world
    dist.destroy_process_group()


@app.function(cpu=8, memory=32768, gpu="l4", gpu_count=4, timeout=1800)
def train(_context: RunContext, steps: int = 200) -> float:
    """Spawn one training process per GPU and return their averaged final loss."""
    import torch
    import torch.multiprocessing as mp

    world = torch.cuda.device_count()
    with mp.Manager() as manager:
        losses = manager.dict()
        mp.spawn(worker, args=(world, steps, losses), nprocs=world)
        return losses[0]
```
