# The project's budget

A project may state a money budget, a money-per-hour budget and a time budget.
Each is optional; money and time count from when the budget was first stated,
or from now when `--spent` or `--elapsed` says what was used before.

```sh
lab project budget show              # used, left, current USD/hour, then one hint per stated budget
lab project budget watch --every 5m  # the same on an interval (1m or more); run it in the background
lab project budget set --money 200 --rate 5 --hours 48   # states the whole budget; `clear` removes it
lab project budget set --money 200 --spent 100           # a budget that begins half used; --elapsed for hours
lab project budget set --money 450 --hours 8 --spent 0 --elapsed 0   # a new budget counted from now
```

Every hint starts with a direction: `more` (spending is behind the time left,
so larger or more parallel runs are affordable), `steady`, `less` (spending is
ahead; run smaller or fewer) or `stop` (money or time is used up: start no more
work and report). A hint states what is spent, what is left, the current
spending rate and the rate that fits the time left; compare the last two.

Hints judge the whole budget, not the last few minutes: a fresh budget or one
costly job leaves them at `steady`, so act on a `more` or `less` when it
appears and do not overreact to it. Each launch prints the same hints as
`hint budget ...` on stderr. Read the budget before planning, start the watch
for long work, and act on the latest hint: a budget blocks nothing, so keeping
to it is your job. Only the user changes a budget.
