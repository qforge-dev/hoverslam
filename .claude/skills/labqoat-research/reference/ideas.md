# Ideas: many, different, never repeated

Asked the same open question, a model gives the same handful of answers every
time. Six agents asked for five ideas each return the same five, six times.
Different ideas come from one long list, from forced angles and from new
information, never from asking again.

## One list, one pass

1. **Read what is taken.** `lab --json memory brief`, search the hypotheses and
   results, and pull the idea pool (`lab memory files pull`, then
   `research/ideas.md`). Anything there is not a new idea.
2. **Bring in something new.** Read recent entries on the benchmark, a paper or
   codebase from a different model family, and a sample of the model's worst
   errors. New input is the only real source of new ideas.
3. **Write 30 ideas in one numbered list**, one line each, without judging
   them. The first ten are what anyone would say; the value starts after them,
   so keep going. Each idea differs from every line above it and from the pool
   in what it does, not in a setting: two learning rates are one idea.
4. **Force the spread.** At least two ideas per lever, and at least one from
   each angle:
   - each term of the score formula on its own: what moves that term, and
     what trading one term for another is worth;
   - remove or simplify something;
   - do the opposite of the current approach;
   - borrow from another model family or another field;
   - ten times more or ten times less of one resource (data, parameters,
     steps, resolution, context);
   - change the data and leave the model alone;
   - change how the output is produced or how the score is measured;
   - what the worst errors point at;
   - what the leaders are not doing.
5. **Then rank** the whole list top to bottom by expected gain for its cost,
   with one line of reasoning and how each would be proven.
6. **Save all of it**, not only the winners, to `research/ideas.md` with a
   status per idea (`open`, `assigned LABEL`, `done`, `dropped`) and
   `lab memory files push research/`. Ideas you will run become hypotheses
   (`labqoat-memory`); the rest wait in the pool.
7. **Take from the top, plus one from the bottom half** each round. The ranking
   is a guess, and the unlikely idea is the one nobody else tries.

## Several agents, no repeated work

- The lead brainstorms; subagents run. Hand each subagent one idea or one
  lever by its number in the pool, and set its hypothesis to `testing` before
  the work starts. A hypothesis that is `testing` or settled is taken.
- A subagent that thinks of new ideas returns them in its hand-back note. The
  lead adds them to the pool; nobody starts a second list.
- To use more agents for generating, give each a different lever, angle or
  source to read, never the same prompt. Merge their lists into the pool and
  remove duplicates before ranking.
- When gains flatten, extend the same list with 30 more ideas that are not in
  it. Never start over from an empty page.
