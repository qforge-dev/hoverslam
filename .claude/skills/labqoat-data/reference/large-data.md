# Large numeric data in runs (token corpora, embeddings)

Decoding rows one by one is slow for millions of token lists.
`data.files(context)` is a read-only directory of the revision's verified
Parquet files. Read columns or batches with pyarrow and build the training
array in the run that trains, instead of repacking into artifacts:

```python
import numpy as np, pyarrow.dataset as ds

table = ds.dataset(data.files(context)).to_table(columns=["tokens"], filter=ds.field("split") == "train")
tokens = table.column("tokens").combine_chunks().flatten().to_numpy().astype(np.uint16)
```

For more than fits in memory, iterate `ds.dataset(...).to_batches(columns=[...])`
and write a `np.memmap` under `context.scratch`. The files stay available until
the run ends; the revision is still recorded as the run's input.

If a derived form is still worth keeping (a packed corpus several runs share),
compute it in one step declared `.with_reuse()` (`labqoat-runs`,
`reference/workflows.md`): identical inputs never compute it twice, and every
workflow that asks for it gets the earlier result at once.
