# Training

Conversation 2 of the plan adds these:
- A JAX twin of `src/sim/catch.ts`, kept bit-for-bit equal by a float64 parity test, as Falcon 9's is.
- `params.py`, which generates `public/params.json` from the rows now in `src/sim/params.ts`.
- PPO, shared with Falcon 9 through a `packages/rl` uv workspace member.

The observation and action layouts are fixed in `catch.ts`; see the app README.
