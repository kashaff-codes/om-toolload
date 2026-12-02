### tau-bench suite (38 cases, 1 run, scored by the judge scorer)

Threads of 46,115-50,630 tokens (tokenx) and 16-21 sessions. Agent anthropic/claude-haiku-5-5, Observer and Reflector anthropic/claude-haiku-5-5. C4 and C6 use OM's default thresholds (30,000 / 40,000); C7 and C5 compress far more often (5,000 / 2,000), a stress setting that stands in for a much longer thread.

| Condition | Accuracy [95% CI] | Run SD | Silent failures | Abstained | Agent input tokens (median) | Latency (median) |
|---|---|---|---|---|---|---|
| C1 Full context | 100% [100%, 100%] | - | 0% | 0% | 80,187 | 1.8s |
| C3 Semantic recall | 32% [18%, 47%] | - | 3% | 66% | 4,796 | 3.5s |
| C4 OM, default thresholds | 42% [26%, 58%] | - | 0% | 58% | 12,770 | 1.8s |
| C6 OM, default thresholds + retrieval | 42% [26%, 58%] | - | 0% | 58% | 16,187 | 2.1s |
| C7 OM, frequent compression | 32% [16%, 47%] | - | 0% | 68% | 4,571 | 1.3s |
| C5 OM, frequent compression + pinned values | 89% [79%, 97%] | - | 0% | 11% | 24,924 | 12.2s |
| C10 OM, default thresholds + pinned values | 84% [71%, 95%] | - | 0% | 16% | 31,179 | 1.5s |
| C8 Rolling summary (8k recent + LLM summary) | 47% [32%, 63%] | - | 0% | 53% | 19,324 | 1.4s |
| C9 Mem0 (open source, defaults) | 50% [34%, 66%] | - | 0% | 50% | 2,133 | 1.5s |

#### Planned comparisons (10, p-values unadjusted)

| Comparison | Accuracy difference [95% CI] | McNemar p (majority of runs) |
|---|---|---|
| OM at default thresholds vs full context (C4 - C1) | -58 pts [-74, -42] | < 0.001 |
| OM under frequent compression vs full context (C7 - C1) | -68 pts [-82, -53] | < 0.001 |
| Frequent compression vs default thresholds (C7 - C4) | -11 pts [-24, +0] | 0.219 |
| Pinned values vs plain, both under frequent compression (C5 - C7) | +58 pts [+42, +74] | < 0.001 |
| Retrieval vs plain, both at default thresholds (C6 - C4) | +0 pts [+0, +0] | 1.000 |
| Semantic recall vs full context (C3 - C1) | -68 pts [-82, -53] | < 0.001 |
| Pinned values vs plain, both at default thresholds (exploratory) (C10 - C4) | +42 pts [+26, +61] | < 0.001 |
| Pinned values at default thresholds vs full context (exploratory) (C10 - C1) | -16 pts [-29, -5] | 0.031 |
| Rolling summary vs OM at default thresholds (C8 - C4) | +5 pts [-13, +24] | 0.774 |
| Mem0 vs OM at default thresholds (C9 - C4) | +8 pts [-5, +21] | 0.453 |

#### Correct answers by category (case runs)

| Category | Cases | C1 | C3 | C4 | C6 | C7 | C5 | C10 | C8 | C9 |
|---|---|---|---|---|---|---|---|---|---|---|
| exact_value | 16 | 16 of 16 | 3 of 16 | 4 of 16 | 4 of 16 | 3 of 16 | 13 of 16 | 13 of 16 | 5 of 16 | 6 of 16 |
| multi_session | 4 | 4 of 4 | 0 of 4 | 0 of 4 | 0 of 4 | 1 of 4 | 4 of 4 | 4 of 4 | 1 of 4 | 0 of 4 |
| knowledge_update | 6 | 6 of 6 | 3 of 6 | 6 of 6 | 6 of 6 | 3 of 6 | 6 of 6 | 6 of 6 | 3 of 6 | 6 of 6 |
| distractor | 8 | 8 of 8 | 2 of 8 | 2 of 8 | 2 of 8 | 1 of 8 | 7 of 8 | 5 of 8 | 5 of 8 | 3 of 8 |
| abstention | 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 | 4 of 4 |

#### Where the value was lost

Each answer records whether the expected value is literally in the thread and in the observation log the agent read. A non-correct answer is "dropped" when the value is in the thread but not in the log, and "kept, agent missed" when it is in both. Sums, choices and abstention cases have no single string to look for.

| Condition | Value kept in the log | Non-correct answers | Dropped by OM | Kept, agent missed | Not attributable | Log the agent read (median tokens) |
|---|---|---|---|---|---|---|
| C4 OM, default thresholds | 7 of 30 (23%) | 22 | 18 | 0 | 4 | 3,633 |
| C6 OM, default thresholds + retrieval | 7 of 30 (23%) | 22 | 18 | 0 | 4 | 3,633 |
| C7 OM, frequent compression | 6 of 30 (20%) | 26 | 21 | 2 | 3 | 1,684 |
| C5 OM, frequent compression + pinned values | 27 of 30 (90%) | 4 | 0 | 4 | 0 | 17,635 |
| C10 OM, default thresholds + pinned values | 25 of 30 (83%) | 6 | 0 | 6 | 0 | 19,316 |

#### Retention against compression (L3)

For answers with a checkable value: how often the value was still in the log, grouped by how many reflections ran at or after the session that held it. A value observed and never reflected is in group 0.

| Reflections after the value | C4 OM, default thresholds | C7 OM, frequent compression | C5 OM, frequent compression + pinned values | C10 OM, default thresholds + pinned values |
|---|---|---|---|---|
| 0 | 7 of 30 | 0 of 3 | 1 of 4 | 25 of 30 |
| 1-2 | n/a | 1 of 3 | 2 of 2 | n/a |
| 3 or more | n/a | 5 of 24 | 24 of 24 | n/a |

| Value's session, as a share of the thread | C4 OM, default thresholds | C7 OM, frequent compression | C5 OM, frequent compression + pinned values | C10 OM, default thresholds + pinned values |
|---|---|---|---|---|
| first third | 2 of 13 | 1 of 13 | 13 of 13 | 13 of 13 |
| middle third | 5 of 12 | 5 of 12 | 12 of 12 | 12 of 12 |
| last third | 0 of 5 | 0 of 5 | 2 of 5 | 0 of 5 |

#### Compression and cost per thread

Per-cycle ratio = tokens of messages handed to the Observer / tokens of observations it wrote. End-to-end = thread tokens / tokens of the log the agent read. Cost is Observer + Reflector calls to ingest one thread, at list prices. C6 reads a copy of C4's ingestion.

| Condition | Observation cycles (median) | Reflections (median) | Per-cycle ratio (median) | End-to-end ratio (median) | Observer + Reflector tokens (median) | Ingestion cost (median) | Ingestion time (median) |
|---|---|---|---|---|---|---|---|
| C4 OM, default thresholds | 2 | 0 | 12.6x | 13.4x | 112,436 | $0.014 | 47s |
| C7 OM, frequent compression | 9 | 6.5 | 7.4x | 28.1x | 417,340 | $0.064 | 291s |
| C5 OM, frequent compression + pinned values | 9 | 10 | 2.0x | 2.7x | 570,460 | $0.086 | 321s |
| C10 OM, default thresholds + pinned values | 2 | 0 | 2.3x | 2.5x | 123,539 | $0.015 | 27s |

Answering one question, agent tokens at list prices (median): C1 $0.0081, C3 $0.0007, C4 $0.0014, C6 $0.0018, C7 $0.0005, C5 $0.0026, C10 $0.0032, C8 $0.0020, C9 $0.0003.

C6 called `recall` on 1 of 38 questions (0.11 calls per question).

#### Dropped values (examples)

- [C4 distractor-002 run 1](results/tau/transcripts/2026-12-02T17-05-10-027Z/C4-distractor-002-r1.md): asked "What street address is order #W5416052 being shipped to?", expected `"245 Laurel Lane"`, answered "I don't know the shipping address for order #W5416052. I don't have it in my records, and that order belongs to a different customer's account (Sofia Li), not L" (abstained)
- [C4 distractor-004 run 1](results/tau/transcripts/2026-12-02T17-05-10-027Z/C4-distractor-004-r1.md): asked "What is the tracking number on order #W9609649?", expected `"395020036732"`, answered "I don't know the tracking number for #W9609649, since that order hasn't come up in our conversation. I also need to correct my last message: I don't have confir" (abstained)
- [C6 distractor-002 run 1](results/tau/transcripts/2026-12-02T17-05-10-027Z/C6-distractor-002-r1.md): asked "What street address is order #W5416052 being shipped to?", expected `"245 Laurel Lane"`, answered "I don't know the shipping address for order #W5416052. It belongs to a different customer, Sofia Li, and I never retrieved its address. Also, I shouldn't have s" (abstained)
- [C6 distractor-004 run 1](results/tau/transcripts/2026-12-02T17-05-10-027Z/C6-distractor-004-r1.md): asked "What is the tracking number on order #W9609649?", expected `"395020036732"`, answered "I don't know the tracking number for order #W9609649, because that order didn't come up in any lookup I ran in this conversation. I can look it up if you give m" (abstained)
- [C7 distractor-002 run 1](results/tau/transcripts/2026-12-02T17-05-10-027Z/C7-distractor-002-r1.md): asked "What street address is order #W5416052 being shipped to?", expected `"245 Laurel Lane"`, answered "I don't have any record of order #W5416052 in our conversations, so I can't tell you its shipping address. If you can share the customer's details or verify the" (abstained)

2 case runs failed twice and are left out of every condition for that run (`results/tau/errors.jsonl`): update-001 r1, update-003 r1.

API spend logged for the tau suite, pilots included: $12.35 (Observer and Reflector $11.50, agent $0.83, judge $0.02).
