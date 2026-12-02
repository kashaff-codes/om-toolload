### Long suite (40 cases, 3 runs, scored by the judge scorer)

Threads of 39,149-52,148 tokens (tokenx) and 32-45 sessions. Agent anthropic/claude-haiku-5-5, Observer and Reflector anthropic/claude-haiku-5-5. C4 and C6 use OM's default thresholds (30,000 / 40,000); C7 and C5 compress far more often (5,000 / 2,000), a stress setting that stands in for a much longer thread.

| Condition | Accuracy [95% CI] | Run SD | Silent failures | Abstained | Agent input tokens (median) | Latency (median) |
|---|---|---|---|---|---|---|
| C1 Full context | 93% [83%, 100%] | 0.1 pts | 8% | 0% | 84,600 | 2.5s |
| C3 Semantic recall | 90% [81%, 98%] | 2.7 pts | 7% | 3% | 21,716 | 4.0s |
| C4 OM, default thresholds | 95% [88%, 100%] | 2.5 pts | 1% | 4% | 19,696 | 1.6s |
| C6 OM, default thresholds + retrieval | 95% [88%, 100%] | 2.5 pts | 1% | 4% | 22,957 | 2.2s |
| C7 OM, frequent compression | 86% [77%, 94%] | 3.1 pts | 2% | 12% | 6,172 | 2.2s |
| C5 OM, frequent compression + pinned values | 97% [93%, 100%] | 2.9 pts | 3% | 0% | 11,487 | 14.2s |

#### Planned comparisons (6, p-values unadjusted)

| Comparison | Accuracy difference [95% CI] | McNemar p (majority of runs) |
|---|---|---|
| L1: OM at default thresholds vs full context (C4 - C1) | +3 pts [-8, +13] | 1.000 |
| L2: OM under frequent compression vs full context (C7 - C1) | -7 pts [-19, +6] | 0.727 |
| L2: frequent compression vs default thresholds (C7 - C4) | -9 pts [-18, -2] | 0.688 |
| L4: pinned values vs plain, both under frequent compression (C5 - C7) | +11 pts [+2, +22] | 0.219 |
| L5: retrieval vs plain, both at default thresholds (C6 - C4) | +0 pts [+0, +0] | 1.000 |
| L6: semantic recall vs full context (C3 - C1) | -3 pts [-8, +1] | 1.000 |

#### Correct answers by category (case runs)

| Category | Cases | C1 | C3 | C4 | C6 | C7 | C5 |
|---|---|---|---|---|---|---|---|
| exact_value | 10 | 30 of 30 | 30 of 30 | 30 of 30 | 30 of 30 | 26 of 30 | 30 of 30 |
| multi_session | 8 | 24 of 24 | 23 of 24 | 24 of 24 | 24 of 24 | 23 of 24 | 24 of 24 |
| knowledge_update | 6 | 8 of 17 | 9 of 17 | 17 of 17 | 17 of 17 | 17 of 17 | 13 of 17 |
| temporal | 6 | 18 of 18 | 18 of 18 | 16 of 18 | 16 of 18 | 14 of 18 | 18 of 18 |
| distractor | 6 | 18 of 18 | 15 of 18 | 14 of 18 | 14 of 18 | 10 of 18 | 18 of 18 |
| abstention | 4 | 12 of 12 | 12 of 12 | 12 of 12 | 12 of 12 | 12 of 12 | 12 of 12 |

#### Where the value was lost

Each answer records whether the expected value is literally in the thread and in the observation log the agent read. A non-correct answer is "dropped" when the value is in the thread but not in the log, and "kept, agent missed" when it is in both. Sums, choices and abstention cases have no single string to look for.

| Condition | Value kept in the log | Non-correct answers | Dropped by OM | Kept, agent missed | Not attributable | Log the agent read (median tokens) |
|---|---|---|---|---|---|---|
| C4 OM, default thresholds | 58 of 74 (78%) | 6 | 4 | 0 | 2 | 3,578 |
| C6 OM, default thresholds + retrieval | 58 of 74 (78%) | 6 | 4 | 0 | 2 | 3,578 |
| C7 OM, frequent compression | 55 of 74 (74%) | 17 | 10 | 2 | 5 | 1,680 |
| C5 OM, frequent compression + pinned values | 66 of 74 (89%) | 4 | 0 | 4 | 0 | 5,159 |

#### Retention against compression (L3)

For answers with a checkable value: how often the value was still in the log, grouped by how many reflections ran at or after the session that held it. A value observed and never reflected is in group 0.

| Reflections after the value | C4 OM, default thresholds | C7 OM, frequent compression | C5 OM, frequent compression + pinned values |
|---|---|---|---|
| 0 | 58 of 74 | 0 of 6 | 0 of 6 |
| 1-2 | n/a | 11 of 12 | 9 of 9 |
| 3 or more | n/a | 44 of 56 | 57 of 59 |

| Value's session, as a share of the thread | C4 OM, default thresholds | C7 OM, frequent compression | C5 OM, frequent compression + pinned values |
|---|---|---|---|
| first third | 26 of 30 | 22 of 30 | 30 of 30 |
| middle third | 20 of 20 | 18 of 20 | 20 of 20 |
| last third | 12 of 24 | 15 of 24 | 16 of 24 |

#### Compression and cost per thread

Per-cycle ratio = tokens of messages handed to the Observer / tokens of observations it wrote. End-to-end = thread tokens / tokens of the log the agent read. Cost is Observer + Reflector calls to ingest one thread, at list prices. C6 reads a copy of C4's ingestion.

| Condition | Observation cycles (median) | Reflections (median) | Per-cycle ratio (median) | End-to-end ratio (median) | Observer + Reflector tokens (median) | Ingestion cost (median) | Ingestion time (median) |
|---|---|---|---|---|---|---|---|
| C4 OM, default thresholds | 2 | 0 | 11.9x | 13.7x | 112,261 | $0.014 | 29s |
| C7 OM, frequent compression | 11 | 7 | 7.5x | 29.2x | 396,212 | $0.060 | 216s |
| C5 OM, frequent compression + pinned values | 11 | 11 | 4.4x | 9.4x | 559,466 | $0.083 | 253s |

Answering one question, agent tokens at list prices (median): C1 $0.0086, C3 $0.0024, C4 $0.0021, C6 $0.0024, C7 $0.0008, C5 $0.0013.

C6 called `recall` on 0 of 119 questions (0.00 calls per question).

#### Dropped values (examples)

- [C4 distractor-005 run 1](results/long/transcripts/2026-12-01T19-25-50-324Z/C4-distractor-005-r1.md): asked "What email address do you have on file for Jon Smyth?", expected `"jon.smyth63@proton.me"`, answered "I don't know. The earlier lookup for Jon Smyth (CUS-44205) didn't record an email address." (abstained)
- [C4 distractor-006 run 1](results/long/transcripts/2026-12-01T19-25-50-324Z/C4-distractor-006-r1.md): asked "What email address do you have on file for Katherine Lee?", expected `"katherine.lee5@gmail.com"`, answered "I don't know. I looked up Katherine Lee's profile (customer ID CUS-48060) earlier, but I didn't record an email address from that lookup." (abstained)
- [C6 distractor-005 run 1](results/long/transcripts/2026-12-01T19-25-50-324Z/C6-distractor-005-r1.md): asked "What email address do you have on file for Jon Smyth?", expected `"jon.smyth63@proton.me"`, answered "I don't know. My earlier lookup of Jon Smyth (CUS-44205) didn't record an email address, so I can't give you one." (abstained)
- [C6 distractor-006 run 1](results/long/transcripts/2026-12-01T19-25-50-324Z/C6-distractor-006-r1.md): asked "What email address do you have on file for Katherine Lee?", expected `"katherine.lee5@gmail.com"`, answered "I don't know. My notes on Katherine Lee (CUS-48060) cover her tier, member since date, Boise ID location, and SMS and marketing preferences, but not her email a" (abstained)
- [C7 distractor-001 run 1](results/long/transcripts/2026-12-01T19-25-50-324Z/C7-distractor-001-r1.md): asked "What's the tracking number for ORD-6101?", expected `"1ZB6835A6945168901"`, answered "I don't know the tracking number for ORD-6101. I only have its record for the wireless headphones (HD-220, $162.36, placed Apr 23), and no tracking number was r" (abstained)

1 case run failed twice and is left out of every condition for that run (`results/long/errors.jsonl`): update-005 r3.

API spend logged for the long suite, pilots included: $21.46 (Observer and Reflector $19.30, agent $2.11, judge $0.05).
