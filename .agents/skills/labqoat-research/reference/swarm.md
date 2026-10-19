# Swarm: many agents on one codebase

Agents that edit the same files at the same time break each other's runs and
make results incomparable. Each works alone on a copy, and the lead decides
what becomes shared.

## One baseline, one copy each

- The **baseline** is a named commit (tag `baseline-1`, `baseline-2`, ...)
  holding the current best recipe. Only the lead moves it.
- Each agent works on its own branch in its own git worktree, created by the
  lead from the baseline, beside the project directory and never inside it:
  `git worktree add ../PROJECT-NAME -b NAME baseline-3`. Nobody edits another
  agent's directory or the lead's.
- A worktree holds everything that is committed. In a `lab init` project that
  is the skills, the project pin in `pyproject.toml` and the code, and the
  pre-commit checks run there too. The agent works only inside it:
  `cd ../PROJECT-NAME`, `export LABQOAT_AGENT=NAME`, then `lab` as usual; its
  runs and memory land in the same project as everyone's.
- Commit before every launch, and record the commit in the experiment's
  `input_versions` and the result's `setup` (`labqoat-memory`). A result then
  names exact code, whatever anyone changes afterwards.
- An agent hands back its branch name, its commit and its result. It never
  merges into the baseline itself.

## Sync between ideas, never inside one

Start each new idea from the latest baseline. Do not pull changes in the
middle of an experiment: the thing you are measuring against would move, and
the comparison would mean nothing. A result is comparable only with results
from the same baseline.

## Integration rounds

The lead, every few results:

1. Takes the verified wins since the last baseline and merges them into one
   candidate, resolving textual conflicts there:
   `git switch -c candidate baseline-3`, then `git merge NAME` for each win.
2. Runs that candidate against the old baseline. Two wins often do not add
   up; this run, not the merge, decides what is kept.
3. Tags the new baseline (`git tag baseline-4`) and records a `decision`
   naming it and what went in. Every agent sees it on `lab memory catchup`
   and starts its next idea there: `git switch -c NEXT-IDEA baseline-4` in its
   own worktree.
4. Removes the worktree of an agent that is finished:
   `git worktree remove ../PROJECT-NAME`.

## Make conflicts rare

- Split the code by lever: data, model, training loop, evaluation, each in its
  own file. Two agents on different levers then touch different files.
- Add an idea as a new variant chosen by configuration, not as an edit to a
  shared function. The old behaviour stays runnable as the baseline.
- The evaluation and data preparation code is changed by the lead only. Every
  agent measures with the same instrument.

## Typed code, checked before it runs

A typo found locally costs seconds; found on a worker it costs a run and a
queue wait.

- Annotate every function's parameters and return value, and keep settings in
  typed dataclasses, not loose dictionaries. A misspelled field is then an
  error before launch, not a crash an hour into training.
- Before every commit and every launch, from the project directory:
  `uvx ruff check .` (syntax errors, undefined names, unused imports) and
  `uvx ty check --ignore unresolved-import` (wrong types and wrong calls; the
  flag skips libraries that exist only in the run's image). Use the project's
  own checker instead if it has one configured.
- A project made with `lab init` runs both as a git pre-commit hook, in every
  worktree, and starts tagged `baseline-1`.
- Fix what they report; do not silence it. Never hand back or merge code that
  fails them.
