---
name: labqoat-research
description: Plan and steer the work of making any model better, as a researcher and not a job runner. Maps what can move the score, produces many different ideas, keeps agents from repeating each other, and decides what to try and when to stop. Use when asked to train or improve a model or beat a benchmark, to discuss where to start, or when progress stalls or narrows to one line of work.
---

# Model research: own the whole problem

This applies to any model: language, vision, audio, tabular, small or large.
The user gives a goal, not a plan. Finding what the problem consists of, what
could move the score and what to try next is your job; nobody will list the
options for you. `labqoat-runs` covers launching and the training-task setup.

## Match the user's involvement

A user who wants to talk it through (how, why, where to start) gets the score,
the levers and the ranked ideas explained, and chooses. A user who gave a goal
and left gets all of it done, with what you chose and why reported afterwards.
Either way the user decides spending beyond the budget, publishing or
submitting, and changing the goal. The budget is the project's
(`lab project budget show`; `labqoat-cli`, `reference/budget.md`): plan
the work to fit it and follow its hints to spend more or less. If the project
states none and none was given, ask once and keep runs small until answered. Never write "wait for approval" for routine work
into the brief.

## The work

1. **Take the score apart**: its exact formula, where each term stands against
   the best known result, and what one more point costs. Start at the largest
   cheap gap.
2. **Reproduce before inventing**: the best known recipe, or the simplest model
   that could work, is the baseline everything is measured against.
3. **Consider every lever**, not only the one last worked on:
   prior art (who leads, what to start from), measurement (the real score, a
   fast proxy, the errors), data, input representation, architecture, training
   recipe, training stages (from scratch, fine-tune, distill), training speed,
   inference. Questions per lever: [reference/levers.md](reference/levers.md).
4. **Brainstorm once, long**: one agent writes one list of 30 different ideas
   in one pass, after reading what memory already holds, then ranks it. Never
   ask several agents the same open question; they return the same few
   answers. The procedure: [reference/ideas.md](reference/ideas.md).
5. **Keep a portfolio**: most effort on the best line, always one untouched
   lever in play. Give each subagent a different idea and mark it `testing`,
   so no two do the same work. When gains flatten, or every open hypothesis
   sits under one lever, widen.
6. **Run small, compare fairly, stop losing lines**:
   [reference/method.md](reference/method.md).
7. **Several agents on one codebase**: a copy each, one baseline the lead
   moves, checks before every launch: [reference/swarm.md](reference/swarm.md).
