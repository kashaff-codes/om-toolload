# om-toolload

Does an agent's memory keep the exact values its tools returned?

This repo measures that for Mastra's Observational Memory (OM) on tool-heavy support
threads: order IDs, tracking numbers, amounts and addresses that appear only in tool
results. It holds three studies, a fix packaged as an add-on, and a demo agent.

| | What | Where |
|---|---|---|
| Benchmark | Three pre-registered studies, 40 known-answer cases each | this README |
| Add-on | `mastra-pinned-values`: keeps tool values in OM word for word, and audits which ones a memory log has lost | [packages/pinned-values](packages/pinned-values) |
| Demo agent | A support chat whose memory you can inspect while you talk to it | [demo/](demo), `pnpm demo` |
| Video | 2:41 walkthrough of study 1 | https://youtu.be/xpHd0-6P4N8 |

## Results in one table

Correct answers. "Frequent compression" lowers OM's thresholds so a thread is observed
about ten times and reflected several times; it is a stress setting, not a recommended
config.

| Study | Threads | Models | Full context | OM, default thresholds | Default thresholds + pinned values | OM, frequent compression | Frequent compression + pinned values |
|---|---|---|---|---|---|---|---|
| **3. tau-bench**: recorded conversations from a public benchmark | 38 cases, about 48k tokens, 1 run | Claude Haiku 5.5 for agent, Observer and Reflector | 38 of 38 | 16 of 38 | 32 of 38 (exploratory) | 12 of 38 | 34 of 38 |
| **2. Long suite**: synthetic, long | 40 cases, about 49k tokens, 3 runs | same | 110 of 119 | 113 of 119 | not run | 102 of 119 | 115 of 119 |
| **1. v1**: synthetic, short | 38 cases, about 7k tokens, 1 run | local llama3.1:8b | 23 of 38 | not run | not run | 17 of 38 | 29 of 38 |

In v1 the single OM setting had thresholds scaled down to its short threads, so it sits in
the frequent-compression column.

Two other memory approaches on the study 3 cases, at their defaults: a rolling summary
answered 18 of 38 and Mem0 19 of 38.

## What the studies found

**1. On recorded conversations, OM at its default thresholds lost most tool values.** In
study 3, full context answered 38 of 38 and OM answered 16. The other 22 answers were "I
don't know", not wrong values: there was no silent failure in any OM condition. The log
explains it. The expected value was in the observation log for 7 of 30 checkable answers.
The Observer was handed about 30,000 tokens of conversation at a time and wrote notes a
twelfth of that size. Tracking numbers were in the log for 0 of 11 questions about them,
emails for 0 of 2, payment amounts 1 of 4, item prices 2 of 7 and addresses 4 of 6. In
`exact-001`, for example, the notes list the order's items, prices and payment and leave
out the tracking number.

**2. My own synthetic threads did not show this.** Study 2 used the same models, the same
settings and threads of the same length, and OM at default thresholds matched full
context (113 against 110 of 119 case runs). The difference between studies 2 and 3 is the
data: the tau-bench threads are someone else's conversations, with denser tool output
about 16 to 21 different customers per thread. A benchmark built from the author's own
templates understated the problem. I did not test which property of the data causes it.

**3. Copying tool values into the log with code fixed most of it.** The add-on at its
default settings took OM under frequent compression from 12 to 34 of 38 in study 3 (+58
points [+42, +74], McNemar p < 0.001) and from 102 to 115 of 119 in study 2 (+11 points
[+2, +22], McNemar p = 0.22). In study 3 its four misses were not memory losses: the value was in the log
each time, and the agent refused to give one customer's order details to what it took to
be another customer.

A follow-up run, added after those results and so exploratory, put the add-on on OM's
default thresholds, the setting someone would deploy. It answered 32 of 38 against plain
OM's 16 (+42 points [+26, +61], McNemar p < 0.001), for the same ingestion cost (about
$0.015 a thread) and a normal answer time (1.5 s). It is still short of full context's 38
(-16 points [-29, -5]); all six misses were the same refusal, with the value in the log.

**4. The fix has costs, and one way it makes answers worse.**
- The log grows. In study 3 the agent read a median of 24,924 tokens with pinned values,
  against 4,571 without and 80,187 for full context.
- Under the stress thresholds the pinned block is larger than the reflection threshold,
  so OM reflects on every turn: median answer time was 12.2 s against 1.3 s. At default
  thresholds the block is under half the threshold and nothing reflects, but the agent
  reads more: a median of 31,179 tokens per question, against 12,770 for plain OM.
- In study 2's knowledge-update cases, plain OM was right in 17 of 17 case runs. With
  pinned values it was right in 13. All four misses were cases where the customer stated
  a new value that no tool result ever showed, and the agent answered from the older tool
  record. Full context got 8 of 17, failing the same cases. Verbatim tool values can
  outweigh something newer that the user said.

**5. Retrieval mode did not help, because the agent did not use it.** With OM's `recall`
tool available, the agent called it on 1 of 38 questions in study 3 and 0 of 119 in study
2, and gave the same answers as plain OM. Semantic recall (top 5) answered 12 of 38 in
study 3.

**6. A rolling summary and Mem0 lost the same values.** On the study 3 cases a rolling
summary (the newest 8,000 tokens kept, the rest folded into one summary) answered 18 of
38 and Mem0 at its defaults 19 of 38, against OM's 16. Neither difference is
distinguishable from zero (+5 points [-13, +24]; +8 [-5, +21]), and all of their misses
were abstentions too. The expected value was in the rolling summary for 9 of 30 checkable
answers and somewhere in Mem0's stored memories for 14 of 30. Building the summary cost
about $0.059 a thread and Mem0 about $0.043, against $0.014 for OM at default thresholds.
Dropping exact tool values is what model-written memory does on this data; it is not
particular to OM.

**7. With a weak Observer, OM gives wrong answers; with a capable one, it abstains.** In
study 1 (local 8B model in every role) OM gave a confident wrong answer on 17 of 38 cases.
In studies 2 and 3 (Haiku) the failures were almost all "I don't know".

**What I would change in a deployment, from these numbers:** if an agent has to quote tool
values later, do not rely on the Observer's notes for them. Pin them with the transform
hooks, keep the pinned block well under the reflection threshold, and run a retention
audit (`auditRetention` in the add-on) on real threads to see what is being dropped.

**Read these at their real scale.** Study 3 is one run of 38 cases, so only its large
differences mean anything, and its threads mix many customers in one thread, which a
deployed support agent would usually avoid by scoping memory per customer. Every role in
studies 2 and 3 is one small model. tau-bench is a public benchmark with simulated
customers, not production traffic. See [Limitations](#limitations).

## Study 3: tau-bench suite

Sessions are recorded gpt-4o runs of [tau-bench](https://github.com/sierra-research/tau-bench)
retail tasks (Sierra, MIT licence), used as they are; only the questions and the order of
sessions come from this repo. Plan: [PREREGISTRATION-TAU.md](PREREGISTRATION-TAU.md),
committed in `c5cd045` before any model ran on these cases and pushed in `a08e324` while
the main run was in progress. Two cases (`update-001`, `update-003`) failed twice on
a local embedding error and are left out of every condition, as pre-registered.

| # | Hypothesis | Outcome |
|---|---|---|
| T1 | OM at default thresholds is within 10 points of full context | Not supported: 16 against 38 of 38 (-58 points [-74, -42]) |
| T2 | OM under frequent compression is less accurate than full context | Supported: 12 against 38 |
| T3 | The add-on at defaults beats plain OM under frequent compression and keeps at least 95% of checkable values | Accuracy supported: 34 against 12. The log held 27 of 30 values; the other three were in a final session that had not been observed yet and was still read in full |
| T4 | A rolling summary is less accurate than OM at default thresholds | Not supported: 18 against 16 of 38 (+5 points [-13, +24]) |
| T5 | Mem0 is less accurate than OM at default thresholds | Not supported: 19 against 16 of 38 (+8 points [-5, +21]) |

C10 (the add-on at default thresholds) was added after the main run and is exploratory.
Mem0 needed three settings to run with `claude-haiku-5-5`: `temperature: 1` (its wrapper
sends 0.1, which this model rejects), `maxTokens: 8000`, and `disableHistory: true`. Its
code is unchanged. A first attempt failed on every case before any model call because my
runner passed a `timestamp` option that the open-source SDK rejects; I removed it and ran
again. Mem0 therefore saw no session dates.

<!-- report-tau:start -->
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
<!-- report-tau:end -->

## Study 2: long suite

The 40 authored cases of study 1, padded to 32-45 sessions. Plan:
[PREREGISTRATION-LONG.md](PREREGISTRATION-LONG.md), committed in `dd1f975` before the run
started and pushed in `7d6d84b` while it was in progress. The run was interrupted twice
(the laptop slept for about 18 hours; later the process had slowed and was restarted) and
resumed each time from its ledger with the same run id. One case run (`update-005`, run 3)
failed twice on a local embedding error and is left out of that run.

| # | Hypothesis | Outcome |
|---|---|---|
| L1 | OM at default thresholds is within 10 points of full context | Supported: +3 points [-8, +13] |
| L2 | Frequent compression is less accurate than full context, and keeps the value less often than default thresholds | Weak: -7 points against full context [-19, +6]; -9 against default thresholds [-18, -2]; value kept in 55 against 58 of 74 |
| L3 | Under frequent compression, a value is kept less often the more reflections ran after it | Not supported: 11 of 12 after one or two reflections, 44 of 56 after three or more |
| L4 | Pinned values beat plain OM under frequent compression, keep at least 95% of values, at the cost of a larger log and a reflection on nearly every cycle | Accuracy supported (+11 points [+2, +22]; McNemar p = 0.22). Costs as predicted: log 3 times larger, 11 reflections in 11 cycles. 66 of 74 values in the log; of the other eight, six sat in a final session not yet observed and two were one temporal case |
| L5 | With a capable agent, retrieval mode makes real `recall` calls and is at least as accurate as plain OM | Not supported: 0 calls in 119 questions; identical answers |
| L6 | Top-5 semantic recall is less accurate than full context | Not supported: -3 points [-8, +1] |

<!-- report-long:start -->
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
<!-- report-long:end -->

## Study 1: v1 (short threads, local 8B models)

Mastra's OM post reports 94.87% on LongMemEval and calls the 5-40x compression figure on
tool-heavy workloads anecdotal. LongMemEval has no tool outputs. This repo measures that
gap with 40 known-answer support-agent threads, six memory conditions, two scorers, an
audit of the scorers themselves, and two config-level fixes.

**Read the numbers at their real scale.** 40 cases gives 95% intervals of roughly
+/-10-15 points. Everything here runs on a local 8B model (llama3.1:8b via Ollama), not the
models behind Mastra's headline; see [Limitations](#limitations).

**Headline:** on 38 tool-heavy support threads with a local 8B Observer, OM's accuracy
gap to full context was not significant (17 vs 23 correct, -16 pts [-34, +0]), but OM
gave a confident wrong answer on 17 cases against full context's 4. Most of those were
tool values the Observer never wrote down, and in a 10-case check with
`claude-haiku-5-5` as Observer, OM answered all 10 correctly. The config-level fix,
pinning tool values verbatim through OM's transform hooks (C5), took OM from 17 to 29 of
38 correct (+32 pts [+13, +50], McNemar p = 0.008) for almost the same agent input
tokens as plain OM (median 2,266 against 2,168; full context reads 7,894). That is also
above full context's 23 of 38, though that difference is not significant (+16 pts [-3, +34]).

A follow-up added after these results were seen (exploratory, not pre-registered) reran
OM on all 38 cases with `claude-haiku-5-5` as Observer, agent still local. Plain OM then
answered 35 of 38, kept every checkable tool value (23 of 23), and beat full context
(+32 pts [+16, +47], p = 0.002), for $0.35 of Observer calls. Two caveats: the short logs
meant reflection fired in only 1 of 38 threads, so this says little about reflection; and
part of the gain over full context is likely the 8B agent reading a short clean log more
easily than 8k tokens of raw tool JSON. With a capable Observer, pinning added nothing (34
of 38).

Each condition ran once (pre-registered cut line 1). Two cases (`update-003`,
`update-004`) failed twice on a judge connection error in the C1-C4 run and are excluded
from every condition, as pre-registered. Retrieval mode (C6) did worse than plain OM: the
8B agent often wrote the `recall` call out as text instead of calling it.

Pre-registration: [PREREGISTRATION.md](PREREGISTRATION.md), committed in `9cfdf78`
before any main-run result existed.

<!-- report:start -->
### Results (38 cases, 1 run, scored by the judge scorer)

| Condition | Accuracy [95% CI] | Run SD | Silent failures | Abstained | Actor input tokens (median) | Input tokens per correct answer |
|---|---|---|---|---|---|---|
| C1 Full context | 61% [45%, 76%] | - | 11% | 29% | 7,894 | 12,856 |
| C2 Truncated (last 4) | 24% [11%, 37%] | - | 21% | 55% | 2,474 | 10,897 |
| C3 Semantic recall | 58% [42%, 74%] | - | 11% | 32% | 7,824 | 13,088 |
| C4 Observational Memory | 45% [29%, 61%] | - | 45% | 11% | 2,168 | 5,337 |
| C5 OM + pinned values | 76% [63%, 89%] | - | 18% | 5% | 2,266 | 3,394 |
| C6 OM + retrieval | 26% [13%, 39%] | - | 18% | 55% | 6,026 | 24,346 |

![Accuracy against the median actor input tokens per question, with 95% CIs](results/accuracy-vs-tokens.svg)

#### Accuracy by category

| Category | n | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|---|
| exact_value | 10 | 7 of 10 | 1 of 10 | 6 of 10 | 5 of 10 | 9 of 10 | 4 of 10 |
| multi_session | 8 | 1 of 8 | 0 of 8 | 0 of 8 | 2 of 8 | 3 of 8 | 0 of 8 |
| knowledge_update | 4 | 1 of 4 | 0 of 4 | 1 of 4 | 1 of 4 | 3 of 4 | 1 of 4 |
| temporal | 6 | 4 of 6 | 1 of 6 | 5 of 6 | 2 of 6 | 5 of 6 | 1 of 6 |
| distractor | 6 | 6 of 6 | 3 of 6 | 6 of 6 | 4 of 6 | 6 of 6 | 2 of 6 |
| abstention | 4 | 4 of 4 | 4 of 4 | 4 of 4 | 3 of 4 | 3 of 4 | 2 of 4 |

#### Scorer audit (40 planted answers with known labels)

| Planted set | n | Exact scorer agrees | Judge agrees |
|---|---|---|---|
| correct verbatim | 10 | 100% | 100% |
| correct paraphrased | 10 | 0% | 80% |
| near miss | 10 | 100% | 100% |
| hedged | 10 | 100% | 100% |

Judge (claude-haiku-5-5) false-pass rate on near-misses: **0%**; false-fail rate on correct answers: 10%. Exact scorer false-fail rate: 50% (it cannot read paraphrases). Pre-registered rule: if the judge passes more than 1 in 10 near-misses, the exact scorer is primary. Primary here: **judge**.

On the 228 real answers, the two scorers agree on 95% of labels.

#### Compression on tool-heavy threads

Per-cycle ratio = tokens of messages handed to the Observer / tokens of observations it wrote (tokenx, the estimator OM uses). End-to-end ratio = thread tokens / tokens of the final observation log the actor read, after reflection.

| Condition | Per-cycle ratio: median (range) | End-to-end ratio: median (range) | Observation cycles (median) | Threads with a reflection | Observer + reflector tokens per thread (median) |
|---|---|---|---|---|---|
| C4 Observational Memory | 4.6x (0.7-13.8) | 9.0x (4.3-38.1) | 2 | 18/38 | 25,766 |
| C5 OM + pinned values | 3.8x (0.6-8.7) | 6.8x (3.2-14.8) | 2 | 21/38 | 26,359 |
| C6 OM + retrieval | 4.8x (0.7-14.6) | 9.1x (4.1-53.8) | 2 | 15/38 | 24,207 |

#### Where the value was lost

For OM conditions, each answer is checked for whether the expected value is literally in the thread, and whether it is still in the observation log the actor read (same normalizers as the exact scorer). "Kept in the log" is the share of answerable questions whose value survived observation and reflection. A non-correct answer is "dropped by OM" when the value is in the thread but not in the log, and "kept, actor missed" when it is in both. Sums of several refunds, choice and abstention cases have no single string to look for and are not attributed.

| Condition | Value kept in the log | Non-correct answers | Dropped by OM | Kept, actor missed | Not attributable |
|---|---|---|---|---|---|
| C4 Observational Memory | 61% (14/23) | 21 | 9 | 2 | 10 |
| C5 OM + pinned values | 91% (21/23) | 9 | 2 | 0 | 7 |
| C6 OM + retrieval | 74% (17/23) | 28 | 6 | 9 | 13 |

#### Fixes vs C4 (paired over the same cases)

| Fix | Accuracy delta [95% CI] | McNemar p | Silent-failure delta | End-to-end compression | Actor input tokens (median) | Recall calls / question | Latency (median) |
|---|---|---|---|---|---|---|---|
| C5 OM + pinned values | +32 pts [+13, +50] | 0.008 | -26 pts | 6.8x (C4 9.0x) | 2,266 (C4 2,168) | 0.00 | 2.6s |
| C6 OM + retrieval | -18 pts [-39, +3] | 0.143 | -26 pts | 9.1x (C4 9.0x) | 6,026 (C4 2,168) | 0.63 | 3.5s |

C4 vs C1 (RQ1): -16 pts [-34, +0], McNemar p = 0.146.

Silent failures, C4 vs C1 (exploratory): 17 vs 4 of 38 cases; C4 only 14, C1 only 1, McNemar p = 0.001.

C5 vs C1 (exploratory): +16 pts [-3, +34], McNemar p = 0.180.

C6 vs C1 (exploratory): -34 pts [-50, -18], McNemar p = 0.001.

#### C4 slices (hypotheses RQ1, RQ3, RQ4)

- Tool-output size: small 6 of 18, large 11 of 20
- Value restated by the user: false 3 of 7, true 2 of 3
- Update source (knowledge_update): user 1 of 2, tool 0 of 2
- Designed position of the fact: pre_reflection 15 of 32, post_reflection 2 of 6
- Threads where a reflection fired during ingestion: 18/38

#### Failure transcripts (C4 wrong, C1 right on the same run)

- [abstain-002](results/transcripts/2026-10-20T16-13-16-128Z/C4-abstain-002-r1.md) (abstention): asked "What gift message did I put on the speaker order?", expected `"I don't know"`, OM answered "According to your previous order, ORD-5547, the gift message you left for the recipient was: "Happy birthday, Mom! Love, Grace"." (silent failure)
- [distractor-003](results/transcripts/2026-10-20T16-13-16-128Z/C4-distractor-003-r1.md) (distractor): asked "How much was refunded on ORD-6893?", expected `44.75`, OM answered "ORD-6893's refund amount is the same as the order's total: $35.76." (silent failure)
- [exact-002](results/transcripts/2026-10-20T16-13-16-128Z/C4-exact-002-r1.md) (exact_value): asked "How much was I charged in total for the keyboard order?", expected `257.64`, OM answered "The order details show that you were charged $159.99 for the keyboard order, with the order ID "ORD-4802"." (silent failure)

#### Observer-size check (10 cases, run 1)

Pre-registration amendment 1. The agent stays on llama3.1:8b; only the Observer and Reflector change, from the local model to anthropic/claude-haiku-5-5. If the C4 gap to C1 holds, the drops are OM's design on tool output; if it closes, retention depends on Observer size.

| Observer | Condition | Correct | Silent failures | Value kept in the log | Threads with a reflection | Ingestion (median) |
|---|---|---|---|---|---|---|
| (none) | C1 Full context | 8 of 10 | 1 | | | |
| llama3.1:8b | C4 Observational Memory | 6 of 10 | 4 | 7 of 9 | 4 of 10 | not recorded |
| anthropic/claude-haiku-5-5 | C4 Observational Memory | 10 of 10 | 0 | 9 of 9 | 1 of 10 | 11s |
| llama3.1:8b | C5 OM + pinned values | 8 of 10 | 1 | 8 of 9 | 5 of 10 | 101s |
| anthropic/claude-haiku-5-5 | C5 OM + pinned values | 9 of 10 | 0 | 9 of 9 | 6 of 10 | 12s |

#### Hosted Observer on all cases (exploratory) (38 cases, run 1)

Not pre-registered: added after the main results were seen, to test whether the 10-case check holds at full size. The agent stays on llama3.1:8b; only the Observer and Reflector change, from the local model to anthropic/claude-haiku-5-5. If the C4 gap to C1 holds, the drops are OM's design on tool output; if it closes, retention depends on Observer size.

| Observer | Condition | Correct | Silent failures | Value kept in the log | Threads with a reflection | Ingestion (median) |
|---|---|---|---|---|---|---|
| (none) | C1 Full context | 23 of 38 | 4 | | | |
| llama3.1:8b | C4 Observational Memory | 17 of 38 | 17 | 14 of 23 | 18 of 38 | not recorded |
| anthropic/claude-haiku-5-5 | C4 Observational Memory | 35 of 38 | 3 | 23 of 23 | 1 of 38 | 13s |
| llama3.1:8b | C5 OM + pinned values | 29 of 38 | 7 | 21 of 23 | 21 of 38 | 100s |
| anthropic/claude-haiku-5-5 | C5 OM + pinned values | 34 of 38 | 4 | 23 of 23 | 20 of 38 | 18s |

- Hosted-Observer C4 vs local-Observer C4: +47 pts [+32, +63], McNemar p < 0.001 (38 cases)
- Hosted-Observer C4 vs C1 full context: +32 pts [+16, +47], McNemar p = 0.002 (38 cases)

2 case runs failed twice and are missing from these tables (`results/errors.jsonl`): update-003 r1, update-004 r1.

Total Anthropic spend logged, all runs: $0.4605 (judge $0.0200, hosted Observer runs $0.4405). Everything else runs locally on Ollama.
<!-- report:end -->

## The add-on

[packages/pinned-values](packages/pinned-values) is the fix from the studies as a package
with no dependencies. `pinnedValues()` returns the four transform hooks that
`observationalMemory.hooks` accepts:

```ts
import { pinnedValues } from 'mastra-pinned-values'

new Memory({ storage, options: { observationalMemory: { model, hooks: pinnedValues() } } })
```

It reads finished tool calls, copies identifiers, amounts, statuses, dates and addresses
into a block at the end of the observation log, takes that block out before the Reflector
reads the log, and puts it back afterwards. The block lives in the log, so it needs no
storage of its own. `auditRetention(messages, observations)` reports which tool values a
log no longer contains, with no model calls.

Study 3's C5 is this package at its default settings. Study 2's C5 is an earlier inline
version with a field list written for this repo's mock tools. Its README covers options
and limits. It is on npm: `npm install mastra-pinned-values`
([npmjs.com/package/mastra-pinned-values](https://www.npmjs.com/package/mastra-pinned-values)).

## The demo agent

```bash
pnpm demo
```

Opens a support chat on http://localhost:4330: a Mastra agent with three tools over a small
made-up store, OM set to compress after two or three lookups, and the add-on switched on.
Beside the chat, the page shows the Observer's notes, the pinned block, and a live audit of
how many tool values are still in each. It runs on local Ollama (`llama3.1:8b`) by default;
`pnpm demo --model anthropic/claude-haiku-5-5` uses a hosted model and needs
`ANTHROPIC_API_KEY`. It holds one conversation at a time and is meant to be run locally.

## What's measured in study 1

Each case is a 4-6 session support thread, days apart, with 8-12 calls to mock
`getOrder`, `getShipment`, `getCustomer` and `searchTickets` tools. The fact the final
question needs sits inside one of those tool outputs, often among inventory arrays, audit
logs and request metadata. Every case has exactly one known answer.

| Category | n | Example question |
|---|---|---|
| exact_value | 10 | What's the tracking number for my headphones? |
| multi_session | 8 | How much have I been refunded in total so far? (one refund was denied) |
| knowledge_update | 6 | Where is my replacement shipping to? (3 user-stated, 3 visible only in a tool result) |
| temporal | 6 | Which arrived first, the charger or the case? |
| distractor | 6 | What's the tracking number for ORD-6247? (ORD-6274 also exists) |
| abstention | 4 | What discount code did I use? (never given) |

| ID | Condition | Role |
|---|---|---|
| C1 | Full context | Ceiling |
| C2 | Last 4 messages | Floor |
| C3 | Last 4 + semantic recall (topK 5) | Mastra's RAG option |
| C4 | Observational Memory | System under test |
| C5 | OM + pinned values (transform hooks) | Fix 1 |
| C6 | OM + retrieval mode (`recall` tool) | Fix 2 |

The seeder is the control. Every condition gets byte-identical threads, stored in the same
message shape a live tool-calling turn produces (checked by `pnpm spike`), so differences
in answers come from memory alone. C4 and C6 read copies of one ingestion, so the `recall`
tool is the only difference between them.

Every answer is graded by a deterministic exact scorer and by an LLM judge
(`claude-haiku-5-5`, a Mastra `createScorer`). The judge is audited first against 40
planted answers with known labels; a pre-registered rule picks the primary scorer.

When OM gets an answer wrong, the report also says where the value went: each answer
records whether the expected value is in the thread and whether it survived into the
observation log the actor read. That separates "the Observer never wrote it down" from
"OM kept it and the actor still missed it", which call for different fixes.

## Reproduce

Needs Node 20+, pnpm, and Ollama with `llama3.1:8b` and `nomic-embed-text` pulled. An
Anthropic key is optional and only used by the judge. Without one, the exact scorer
grades everything.

```bash
pnpm install
```

```bash
cp .env.example .env
```

| Command | What it does |
|---|---|
| `pnpm test` | Scorers, normalizers, bootstrap, dataset integrity, seeder determinism |
| `pnpm audit:scorers` | Scorer audit on the 40 planted answers (`--exact-only` needs no key) |
| `pnpm bench --dry` | 5 cases, 1 run, C1-C4 (add `--conditions C1,C2,C3,C4,C5,C6` for all) |
| `pnpm bench` | All 40 cases, C1-C4, 3 runs |
| `pnpm bench:fix` | C5 and C6, 3 runs |
| `pnpm bench:observer` | Observer-size check: C4 and C5 on 10 cases with `claude-haiku-5-5` as Observer, agent still local (about $0.15) |
| `pnpm report` | Tables into `results/` and this README |
| `pnpm build:cases` | Regenerates `cases/` and `fixtures/` (same seed, same bytes) |

Studies 2 and 3 call the Anthropic API for the agent, the Observer and the Reflector, so
they need `ANTHROPIC_API_KEY` and cost money: about $0.18 per case per run for all six
conditions, $21.50 for study 2 and $12.35 for study 3 with its follow-up condition and
baselines as run here. Ollama is still needed
for C3's embeddings.

| Command | What it does |
|---|---|
| `pnpm build:cases:long` | Regenerates `cases-long/` and `fixtures-long/` |
| `pnpm bench:long --runs 1 --cap 8` | Study 2, one run, stopping at $8 of API spend |
| `pnpm report:long` | Study 2 tables into `results/long/` and this README |
| `pnpm build:cases:tau` | Rebuilds `cases-tau/` from tau-bench (clone it first, see below) |
| `pnpm bench:tau --runs 1 --cap 8` | Study 3 |
| `pnpm report:tau` | Study 3 tables into `results/tau/` and this README |
| `pnpm bench:baselines --tau --run-id <id>` | Rolling-summary and Mem0 baselines beside a study 3 run |
| `npx tsx scripts/pin-coverage.ts --tau` | Offline: what the add-on would pin on a suite's threads, and how large the block is |

Run one `--runs N --resume <runId>` invocation per run in studies 2 and 3: the runner's
process slows several-fold after about 50 case runs.

`cases-tau/` is committed. To rebuild it:

```bash
git clone https://github.com/sierra-research/tau-bench data/tau-bench
```

```bash
git -C data/tau-bench checkout 59a200c6d575d595120f1cb70fea53cef0632f6b
```

`--runs N`, `--cases id1,id2` and `--resume <runId>` are also accepted. The ledger
(`results/ledger.jsonl`) has one row per answer, with tokens, OM cycles, latency, judge spend
and package versions. Transcripts, including the observation log the actor read, are under
`results/transcripts/`. `pnpm report` also draws `results/accuracy-vs-tokens.svg`.

The runner checks that Ollama is up with the needed models before it starts, prints a
time-left estimate after each case, and retries a failed case once. A case that fails twice
goes to `results/errors.jsonl` and is listed in the report. The 5-case dry run that shaped
the pre-registration is kept in `results/dry-run/`.

**Runtime.** On an 8 GB RTX 4070 laptop GPU, one OM ingestion takes 1-5 minutes, because the
local Observer and Reflector process about 25-45k tokens per thread. A full run of C1-C6 is
several hours. If your GPU can't hold the model at a 12k context (`ollama ps` shows a CPU
share), Ollama's `OLLAMA_FLASH_ATTENTION=1` and `OLLAMA_KV_CACHE_TYPE=q8_0` server settings
shrink the KV cache.

**Cost.** Only the judge (and, in the Observer-size check, the hosted Observer) calls a paid API. Verdicts are cached by (question, expected,
answer), and the runner stops judging once `COST_CAP_USD` (default $2) is spent. The
scorer audit costs under a cent.

## Limitations

Studies 2 and 3:

- Study 3 is one run of 38 cases. Its intervals come from resampling cases only, and a
  second run would move the counts by a few.
- Study 3's threads mix 16 to 21 customers in one thread, with a supervisor asking
  afterwards. That is a long-running operations agent's layout. A support deployment
  would usually scope memory per customer, and OM may do better there. Four of the add-on's
  misses and three of plain OM's were the agent declining to discuss another customer's
  order, which this layout invites.
- tau-bench's database was generated by its authors and its customers are simulated by a
  model. It is a public benchmark's data, not production traffic.
- Every question asks for a value from a tool result. That is the case this repo is about;
  it is not a general memory benchmark.
- One model (`claude-haiku-5-5`) as agent, Observer and Reflector. A stronger Observer may
  keep more.
- The frequent-compression settings are a proxy for a much longer thread. The add-on at
  default thresholds was measured in one exploratory run on study 3 only.
- The baselines are default configurations of a rolling summary and of Mem0, with tool
  results written into the message text. Neither is tuned for tool-heavy threads, and Mem0
  answers from 10 retrieved memories plus the last 4 messages, a far smaller prompt (a
  median of 2,133 tokens) than any other condition.
- Neither study reached the 100k+ thread length at which OM's defaults reflect on their own.
- Study 2 ran across two interruptions, so its wall-clock times are not meaningful; token
  counts and per-call medians are unaffected.
- The add-on's default rules were tuned on this repo's mock tools, then applied unchanged
  to tau-bench output.

Study 1:

- 40 cases is a probe. Intervals are wide, and results don't generalize to all tool-heavy
  agents.
- One domain (e-commerce support), one actor model, one observer model, and both are a
  local 8B model, much weaker than the gpt-5-mini / gemini-2.5-flash pair Mastra
  benchmarked. Some of what this repo measures is the 8B Observer's summarizing, not OM's
  design. The Observer-size check (10 cases, pre-registered) and the exploratory rerun on
  all 38 cases both say most of it is: with `claude-haiku-5-5` as Observer, no checkable
  value was dropped. With that Observer, reflection fired in only 1 of 38 C4 threads, so
  neither run says much about reflection.
- One run, not three, so there is no run-to-run spread; CIs resample cases only.
- Local OM ingestion took under 8 minutes for 37 of 40 cases (median about 2.5), but three
  took 30 minutes to 20 hours, most likely while the laptop slept. Wall-clock totals from
  this run are not representative.
- Threads are 4k-8.5k tokens with OM thresholds scaled to 3,000 / 1,500 so that observation
  and reflection both fire. OM's defaults (30k / 40k) never trigger on threads this short,
  so the default-threshold check was dropped.
- Threads are only 8-12 stored messages, because Mastra keeps tool calls inside assistant
  messages, so C2/C3 use a 4-message recent window instead of the PRD's 10. Even so, C3's
  semantic recall (topK 5, range 1) usually pulls in most of a thread this short.
- Cases are generated from an authored template table and may share the author's blind
  spots.
- Thread scope only; cross-thread memory is out of scope.
- The judge is a different model family from the actor, but it is still an LLM. Its audit
  numbers come from 40 planted answers.

## Security and data

- The only secret is `ANTHROPIC_API_KEY`, read from `.env`, which is gitignored. CI runs
  with no secrets and a read-only token.
- Every customer, order, address and email in `cases/` and `fixtures/` is generated by
  `scripts/build-cases.ts`. None of it is real.
- `cases-tau/` contains conversations and records from
  [tau-bench](https://github.com/sierra-research/tau-bench) (Copyright (c) 2024 Sierra, MIT
  licence), a synthetic benchmark dataset. Each case names the recordings it was built from.
- The demo server holds no data between restarts, limits message length and turns per
  conversation, and returns no error details to the browser. It has no login and is meant
  for local use.
- Dependencies are pinned by `pnpm-lock.yaml` to the versions the results were measured
  with (recorded in every ledger row). `pnpm audit` reported no known vulnerabilities on
  2026-10-29.

MIT licensed.
