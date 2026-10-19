# Self-play on one GPU (games, simulators)

Connect Four learned from scratch by self-play, everything on one GPU: 4,096
games at once, every legal move of every game scored in one batched forward
pass, a training step between plies, a replay buffer that keeps every position
self-play produced in the last rounds, a checkpoint on a volume every five
minutes for resuming, and an evaluation against a random and a blocking player
every few minutes on the same worker. No sandboxes: the game is trusted code.
On an A10G it played about 350 games per second at 100% measured GPU
utilization and beat the blocking player 97% of the time within minutes.

```sh
lab run app.py::train                      # stops at the target, on regression, or after `--minutes`
lab run app.py::train --name connect4      # a relaunch with the same name resumes from the volume
lab run machine RUN                        # measured GPU utilization
```

To adapt it, replace `connect4.py` with your game written as tensor
operations on the GPU (many boards at once, no Python per game) and keep the
loop: score moves in large batches, train between steps, size the replay
buffer to what self-play produces, evaluate on the worker, stop on the goal.
For games whose rules need Python (chess), run the search in several actor
processes on the same machine and send their positions to one learner.

#### `app.py`

```python
"""Self-play on one GPU: thousands of games at once, training in the same process, no sandboxes.

Every game, its moves and its replay buffer live on the GPU. Each step scores every legal move of every game
in one batched forward pass, and a training step runs between plies, so the GPU never waits for Python.
"""

import json
import subprocess
import threading
import time
from dataclasses import dataclass
from pathlib import Path

from labqoat import Artifact, RunContext, compute

from connect4 import COLUMNS, ROWS, Games

app = compute.App("self-play", image=compute.Image.rl())
state = compute.Volume("self-play-state")


@dataclass(frozen=True)
class SelfPlayResult:
    weights: Artifact
    games: int
    games_per_second: float
    win_rate_random: float
    win_rate_heuristic: float
    gpu_utilization: float
    stopped_because: str


def network(width: int, blocks: int):
    import torch.nn as nn

    class Residual(nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.body = nn.Sequential(
                nn.Conv2d(width, width, 3, padding=1),
                nn.GroupNorm(8, width),
                nn.ReLU(),
                nn.Conv2d(width, width, 3, padding=1),
                nn.GroupNorm(8, width),
            )

        def forward(self, x):
            return (x + self.body(x)).relu()

    class Network(nn.Module):
        def __init__(self) -> None:
            super().__init__()
            self.body = nn.Sequential(
                nn.Conv2d(2, width, 3, padding=1),
                nn.GroupNorm(8, width),
                nn.ReLU(),
                *[Residual() for _ in range(blocks)],
            )
            self.head = nn.Sequential(nn.Linear(width, 256), nn.ReLU(), nn.Linear(256, 1))
            # A zero last layer starts every value at 0, so early updates are small and no unit dies.
            nn.init.zeros_(self.head[-1].weight)
            nn.init.zeros_(self.head[-1].bias)

        def forward(self, x):
            return self.head(self.body(x).mean((2, 3)))

    return Network()


class Replay:
    """Positions and their final outcomes, kept on the GPU; sized to several rounds of self-play."""

    def __init__(self, capacity: int, device) -> None:
        import torch

        self.boards = torch.zeros(capacity, 2, ROWS, COLUMNS, dtype=torch.int8, device=device)
        self.targets = torch.zeros(capacity, device=device)
        self.capacity, self.size, self.cursor, self.seen = capacity, 0, 0, 0

    def add(self, boards, targets) -> None:
        import torch

        count = boards.shape[0]
        slots = (self.cursor + torch.arange(count, device=boards.device)) % self.capacity
        self.boards[slots] = boards.to(torch.int8)
        self.targets[slots] = targets
        self.cursor = (self.cursor + count) % self.capacity
        self.size = min(self.size + count, self.capacity)
        self.seen += count

    def sample(self, count: int):
        import torch

        index = torch.randint(0, self.size, (count,), device=self.targets.device)
        return self.boards[index].float(), self.targets[index]


class Trajectories:
    """Each running game's positions so far, turned into training rows when the game ends."""

    def __init__(self, games: int, device) -> None:
        import torch

        self.boards = torch.zeros(games, ROWS * COLUMNS, 2, ROWS, COLUMNS, dtype=torch.int8, device=device)

    def record(self, games: Games) -> None:
        import torch

        index = torch.arange(games.count, device=games.device)
        self.boards[index, games.plies] = games.boards.to(torch.int8)

    def finished(self, games: Games, done, outcome):
        """Rows of finished games: every position, valued +outcome for the last mover's turns and -outcome else."""
        import torch

        lengths = games.plies[done]
        plies = torch.arange(ROWS * COLUMNS, device=games.device)
        kept = plies[None, :] < lengths[:, None]
        sign = torch.where((lengths[:, None] - 1 - plies[None, :]) % 2 == 0, 1.0, -1.0)
        targets = (sign * outcome[done][:, None])[kept]
        return self.boards[done][kept], targets


def choose(model, games: Games, temperature: float):
    """Score every legal move of every game in one forward pass; sample by value, or take the best at 0."""
    import torch

    after = games.afterstates()
    flat = after.view(-1, 2, ROWS, COLUMNS)
    with torch.autocast(games.device.type, dtype=torch.bfloat16):
        opponent = model(flat.flip(1)).float().clamp(-1, 1).view(games.count, COLUMNS)
    wins = games.won(flat).view(games.count, COLUMNS)
    mine = torch.where(wins, torch.ones_like(opponent), -opponent).masked_fill(~games.legal(), -1e9)
    if temperature == 0:
        return mine.argmax(dim=1)
    return torch.multinomial(torch.softmax(mine / temperature, dim=1), 1).squeeze(1)


def heuristic(games: Games):
    """Win when possible, otherwise block the opponent's win, otherwise a random legal column."""
    import torch

    flat = games.afterstates().view(-1, 2, ROWS, COLUMNS)
    wins = games.won(flat).view(games.count, COLUMNS) & games.legal()
    threats = games.afterstates(opponent=True).view(-1, 2, ROWS, COLUMNS)
    blocked = games.won(threats).view(games.count, COLUMNS) & games.legal()
    noise = torch.rand(games.count, COLUMNS, device=games.device).masked_fill(~games.legal(), -1)
    return torch.where(
        wins.any(1),
        wins.float().argmax(1),
        torch.where(blocked.any(1), blocked.float().argmax(1), noise.argmax(1)),
    )


def random_moves(games: Games):
    import torch

    return torch.rand(games.count, COLUMNS, device=games.device).masked_fill(~games.legal(), -1).argmax(1)


def evaluate(model, opponent, count: int, device) -> float:
    """Win rate of the greedy policy against `opponent`, first in half the games; a draw counts half."""
    import torch

    model.eval()
    games = Games(count, device)
    learner_first = torch.arange(count, device=device) % 2 == 0
    score = torch.zeros(count, device=device)
    active = torch.ones(count, dtype=torch.bool, device=device)
    with torch.no_grad():
        for ply in range(ROWS * COLUMNS):
            learner_moves = (ply % 2 == 0) == learner_first
            actions = torch.where(learner_moves, choose(model, games, 0), opponent(games))
            won, drawn = games.play(actions)
            ended = active & (won | drawn)
            score = torch.where(ended & won, learner_moves.float(), score)
            score = torch.where(ended & drawn, torch.full_like(score, 0.5), score)
            active &= ~ended
            games.reset(won | drawn)
    model.train()
    return float(score.mean())


def gpu_sampler(samples: list[float], stop: threading.Event) -> None:
    while not stop.wait(5):
        out = subprocess.run(
            [
                "nvidia-smi",
                "--query-gpu=utilization.gpu",
                "--format=csv,noheader,nounits",
            ],
            capture_output=True,
            text=True,
            check=False,
        ).stdout.split()
        if out and out[0].isdigit():
            samples.append(float(out[0]))


@app.function(
    gpu="any",
    gpu_memory=22000,
    cpu=4,
    memory=16384,
    timeout=21600,
    queue_timeout=1800,
    volumes={"/state": state},
)
def train(
    context: RunContext,
    name: str = "connect4",
    minutes: float = 30,
    games: int = 4096,
    width: int = 128,
    blocks: int = 6,
    train_every: int = 1,
    batch: int = 4096,
    replay_rounds: int = 4,
    eval_minutes: float = 3,
    target: float = 0.97,
    patience: int = 3,
) -> SelfPlayResult:
    """Train until the heuristic opponent is beaten at `target`, evaluations regress `patience` times, or time ends."""
    import torch

    torch.manual_seed(context.seed)
    device = torch.device("cuda")
    model = network(width, blocks).to(device).to(memory_format=torch.channels_last)
    optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=1e-4)
    saved = Path("/state") / f"{name}.pt"
    played = 0
    if saved.exists():
        restored = torch.load(saved, map_location=device)
        model.load_state_dict(restored["model"])
        optimizer.load_state_dict(restored["optimizer"])
        played = int(restored["games"])
        print(f"resumed from {saved} after {played} games")

    board = Games(games, device)
    replay = Replay(games * ROWS * COLUMNS // 2 * replay_rounds, device)
    trajectories = Trajectories(games, device)
    samples: list[float] = []
    stop = threading.Event()
    threading.Thread(target=gpu_sampler, args=(samples, stop), daemon=True).start()
    started = time.monotonic()
    next_eval = next_save = started
    best, regressions, step, ply = -1.0, 0, 0, 0
    reason = "time"
    rates = {"random": 0.0, "heuristic": 0.0}
    while time.monotonic() - started < minutes * 60:
        with torch.no_grad():
            trajectories.record(board)
            actions = choose(model, board, temperature=0.3)
            won, drawn = board.play(actions)
        done = won | drawn
        if done.any():
            rows, targets = trajectories.finished(board, done, won.float())
            replay.add(rows, targets)
            played += int(done.sum())
            board.reset(done)
        ply += 1
        if replay.size >= batch and ply % train_every == 0:
            inputs, targets = replay.sample(batch)
            with torch.autocast(device.type, dtype=torch.bfloat16):
                loss = torch.nn.functional.mse_loss(model(inputs).float().squeeze(1), targets)
            optimizer.zero_grad(set_to_none=True)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            optimizer.step()
            step += 1
            if step % 100 == 0:
                context.training().step(step, loss=float(loss.detach()))
        now = time.monotonic()
        if now >= next_save:
            torch.save(
                {
                    "model": model.state_dict(),
                    "optimizer": optimizer.state_dict(),
                    "games": played,
                },
                saved,
            )
            next_save = now + 300
        if now >= next_eval and step > 0:
            rates = {
                "random": evaluate(model, random_moves, 1024, device),
                "heuristic": evaluate(model, heuristic, 1024, device),
            }
            elapsed = now - started
            with torch.no_grad():
                probe, wanted = replay.sample(4096)
                values = model(probe).float().squeeze(1)
            print(
                json.dumps(
                    {
                        "value_mean": float(values.mean()),
                        "value_std": float(values.std()),
                        "target_mean": float(wanted.mean()),
                        "finite": bool(values.isfinite().all()),
                    }
                ),
                flush=True,
            )
            context.training().validation(
                step,
                {
                    "win_rate_random": rates["random"],
                    "win_rate_heuristic": rates["heuristic"],
                },
            )
            print(
                json.dumps(
                    {
                        "minutes": round(elapsed / 60, 1),
                        "games": played,
                        "games_per_second": round(played / elapsed),
                        "positions_seen": replay.seen,
                        "gpu_utilization": round(sum(samples[-12:]) / max(len(samples[-12:]), 1)),
                        **rates,
                    }
                ),
                flush=True,
            )
            if rates["heuristic"] > best:
                best, regressions = rates["heuristic"], 0
                torch.save(model.state_dict(), context.scratch / "best.pt")
            else:
                regressions += 1
            if rates["heuristic"] >= target:
                reason = "target"
                break
            if regressions >= patience:
                reason = "regressed"
                break
            next_eval = now + eval_minutes * 60
    stop.set()
    torch.save(
        {
            "model": model.state_dict(),
            "optimizer": optimizer.state_dict(),
            "games": played,
        },
        saved,
    )
    if not (context.scratch / "best.pt").exists():
        torch.save(model.state_dict(), context.scratch / "best.pt")
    elapsed = time.monotonic() - started
    return SelfPlayResult(
        weights=context.assets.publish(context.scratch / "best.pt", name=f"{name}-best.pt"),
        games=played,
        games_per_second=played / elapsed,
        win_rate_random=rates["random"],
        win_rate_heuristic=max(best, rates["heuristic"]),
        gpu_utilization=sum(samples) / max(len(samples), 1),
        stopped_because=reason,
    )
```

#### `connect4.py`

```python
"""Connect Four for thousands of games at once, entirely on the GPU: no game waits on Python."""

import torch
import torch.nn.functional as F

ROWS, COLUMNS = 6, 7


class Games:
    """`count` boards seen by the player to move: plane 0 holds their stones, plane 1 the opponent's."""

    def __init__(self, count: int, device: torch.device) -> None:
        self.count = count
        self.device = device
        self.boards = torch.zeros(count, 2, ROWS, COLUMNS, device=device)
        self.heights = torch.zeros(count, COLUMNS, dtype=torch.long, device=device)
        self.plies = torch.zeros(count, dtype=torch.long, device=device)
        self.kernels = _line_kernels(device)

    def legal(self) -> torch.Tensor:
        """Columns with room, per game."""
        return self.heights < ROWS

    def afterstates(self, opponent: bool = False) -> torch.Tensor:
        """For every game and column, the board after the mover (or the opponent) drops a stone there.

        Shape (count, 7, 2, 6, 7), seen by whoever dropped the stone: it is on their plane 0.
        """
        boards = self.boards.flip(1) if opponent else self.boards
        after = boards.unsqueeze(1).repeat(1, COLUMNS, 1, 1, 1)
        rows = self.heights.clamp(max=ROWS - 1)
        games = torch.arange(self.count, device=self.device).repeat_interleave(COLUMNS)
        columns = torch.arange(COLUMNS, device=self.device).repeat(self.count)
        after.view(-1, 2, ROWS, COLUMNS)[
            torch.arange(games.numel(), device=self.device), 0, rows.flatten(), columns
        ] = 1
        return after

    def won(self, boards: torch.Tensor) -> torch.Tensor:
        """Whether plane 0 of each board holds four in a line."""
        lines = F.conv2d(boards[:, :1], self.kernels, padding=3)
        return (lines >= 4).flatten(1).any(dim=1)

    def play(self, actions: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
        """Drop each mover's stone; return (won, drawn) for the mover, then hand the move to the opponent."""
        rows = self.heights.gather(1, actions[:, None]).squeeze(1)
        games = torch.arange(self.count, device=self.device)
        self.boards[games, 0, rows, actions] = 1
        self.heights[games, actions] += 1
        self.plies += 1
        won = self.won(self.boards)
        drawn = ~won & (self.plies >= ROWS * COLUMNS)
        self.boards = self.boards.flip(1)
        return won, drawn

    def reset(self, finished: torch.Tensor) -> None:
        """Start new games where games finished."""
        self.boards[finished] = 0
        self.heights[finished] = 0
        self.plies[finished] = 0


def _line_kernels(device: torch.device) -> torch.Tensor:
    """Horizontal, vertical and both diagonal lines of four, as 7x7 convolution kernels."""
    kernels = torch.zeros(4, 1, 7, 7, device=device)
    for step in range(4):
        kernels[0, 0, 3, 3 + step] = 1
        kernels[1, 0, 3 + step, 3] = 1
        kernels[2, 0, 3 + step, 3 + step] = 1
        kernels[3, 0, 3 + step, 3 - step] = 1
    return kernels
```
