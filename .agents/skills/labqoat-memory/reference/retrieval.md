# Searching memory

```sh
lab --json memory search --query "batch size throughput" --depth 2 --limit 20
lab --json memory search --query "..." --mode lexical --kind result --run "$RUN"
```

Hybrid search combines keyword and semantic matches; `--mode lexical` requires
every term. Filters: `--kind`, `--run`, `--node`. Bounds: `--depth` 0-4,
`--limit` 1-50, `--max-bytes` 16,384-262,144, at most 200 candidates per query.
Scores are relevance, not confidence. Page with `--after` and unchanged query
and filters; `next_cursor: null` ends it (cursors last seven days).

Check `retrieval.mode` and `warnings` even on exit 0:

| Warning | Meaning and action |
| --- | --- |
| `semantic_unconfigured`, `semantic_unavailable` | keyword fallback: use distinctive terms |
| `index_incomplete` | recent records may be missing from semantic results |
| `attachments_unindexed` | listed attachments are not searched: read them directly |
| `no_confident_match` | nothing related is recorded: rephrase once, then treat it as unknown |
| `context_limit`, `candidate_limit` | narrow the query or raise the budget |
| `needs_review`, `reassessment_required`, `evidence_revision_changed` | evidence it rests on was revised or superseded: compare, then reassess; the flag refutes nothing |

The brief shows 8 rows a section within 24 KiB; `truncated_fields` names the
sections cut to fit. Read more with `search`, or `brief --limit N --max-bytes B`.
