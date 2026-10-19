# Method: splitting work and trusting results

## Split the work

Parts that do not share state run in parallel as subagents or child runs:

- a survey of the leaderboard, papers and existing models;
- building or cleaning a dataset;
- the evaluation harness and its fast proxy;
- profiling and speeding up training;
- one idea or one lever each, against the same baseline;
- checking a claimed gain, by an agent that did not produce it and reads the
  run's logs and code, not a summary.

Keep tightly coupled work, such as several edits to one training loop, in one
agent. Brief each agent with the goal, the metric, its budget, its idea from
the pool, what is already known and what to bring back (`labqoat-cli`,
"Several agents on one task").

## The loop

1. Run the same configuration twice first. The difference between the two is
   the noise; a gain smaller than it is not a gain.
2. The smallest run that gives a trustworthy signal, compared with a baseline
   trained under the same budget.
3. Change one thing, keep or discard, record both outcomes. A method that did
   not work is a result.
4. Repeat a win with a different seed before building on it.
5. Scale up only what survived. What helps a small model can hurt a large one,
   so re-check at the new size.

## Stop a losing line

Before starting a line, write what result would end it. When three honest
attempts have not beaten the noise, record the result, set the hypothesis to
`refuted` or `parked`, and take the next idea from the pool. Returning later
with new information is fine; grinding on is not.

## What does not bend

These protect whether a result can be believed, so they hold whatever else you
decide:

- Data the benchmark scores is never trained on. Log the benchmark's own score
  for every candidate, and choose between candidates on validation data the
  benchmark does not score (`labqoat-runs`, "A training task").
- Every reported number comes from a recorded run, never from memory or
  estimate.
- A gain is measured against a baseline given the same budget and tuning.
- Removed, subsampled or synthetic data is stated with how much.
