# Levers: everything you can change

Every one of these is yours to explore without being told, for any kind of
model. The list is a prompt, not a boundary; add levers the problem suggests.

| Lever | Questions that open it |
| --- | --- |
| Prior art | Who leads this benchmark or task, and how? Which published models, checkpoints, recipes or codebases can you start from, copy, compare against or learn from as a teacher? Is a far simpler kind of model already good enough? |
| Measurement | Is the real score reproduced as a function? Is there a fast proxy that agrees with it? How much do two identical runs differ? Which examples fail, and what do they share? |
| Data | What is trained on, and why that? Better sources, cleaning, filtering, deduplication, label quality, class balance, mixing ratios, ordering, augmentation, synthetic or task-shaped examples. |
| Input representation | How raw inputs become what the model sees: tokenization, features, resolution, normalization, context or window length. |
| Architecture | Size and shape for the budget, the building blocks, parameter sharing, what the score rewards or penalizes about size. |
| Training recipe | Loss, optimizer, learning rate and schedule, batch size, regularization, length of training, initialization. |
| Training stages | From scratch, or from an existing pretrained model? General pretraining, a short phase on the best data, fine-tuning to the task, distilling from a stronger model. Which stages exist here, and which are missing? |
| Reinforcement learning | Can the score be checked automatically (tests, a verifier, an environment)? Then train on that reward: many attempts generated together, each checked as it arrives, the policy updated while the next batch generates. Which tasks sit between always and never solved, how many samples per task, and how far may the policy drift from where it started? On Labqoat start from the `rl-grpo` (language models) or `self-play` (games, simulators) example; a sandbox checks untrusted output only, never runs the trainer. |
| Training speed | Compilation, mixed precision, data loading, batch size, cheaper proxies. Twice as fast is twice as many experiments. |
| Inference | How outputs are produced and scored: decoding, thresholds, input format, test-time augmentation, averaging checkpoints or models, quantization and pruning when size or speed counts. |

Looking at the data and at the model's wrong answers is the cheapest research
there is. Do it before proposing fixes.
