# mastra-pinned-values

Keep exact tool values in [Mastra Observational Memory](https://mastra.ai/docs/memory/observational-memory), and find out which ones your agent's memory has lost.

Observational Memory compresses a long conversation into notes written by a model. Models paraphrase, so an order ID, a tracking number or an amount that a tool returned can be dropped or changed on the way. This package copies those values out of tool results with plain code and keeps them in the observation log word for word.

- No model calls and no storage of its own.
- One line to add. It returns the four transform hooks that `observationalMemory.hooks` accepts.
- Also ships `auditRetention`, which reports the tool values a memory log no longer contains.

## Measured

From the [om-toolload](https://github.com/kashaff-codes/om-toolload) benchmark: long support threads of about 48,000 tokens, a question about one exact value from a tool result, `claude-haiku-5-5` as agent, Observer and Reflector, and, except in the first row, OM set to compress about ten times per thread.

| Threads | Plain OM | With pinned values | Full context |
|---|---|---|---|
| Recorded [tau-bench](https://github.com/sierra-research/tau-bench) conversations, 38 cases, 1 run, **OM's default thresholds** | 16 of 38 | 32 of 38 | 38 of 38 |
| Same cases, OM set to compress about ten times per thread | 12 of 38 | 34 of 38 | 38 of 38 |
| Synthetic, 40 cases, 3 runs (an earlier inline version of these hooks) | 102 of 119 | 115 of 119 | 110 of 119 |

What it cost: at default thresholds, the same to build as plain OM (about $0.015 a thread), a normal answer time (1.5 s), and a larger prompt: a median of 31,179 tokens per question against 12,770 for plain OM and 80,187 for full context. Under the heavy-compression setting, whose reflection threshold (2,000 tokens) is smaller than the pinned block, OM reflected on every turn and answers took a median of 12 s.

Every miss with the hooks on these cases (six at default thresholds, four under heavy compression) was the agent declining to share another customer's order, with the value in its memory. The default-threshold run was added after the main results and is exploratory.

One case where it hurt: when a customer stated a new value that no tool result ever showed, the agent sometimes answered from the older pinned tool record (4 of 17 case runs on the synthetic threads; plain OM got all 17).

## Install

```bash
npm install mastra-pinned-values
```

Tested with `@mastra/memory` 1.38.0. It needs a version whose `observationalMemory.hooks` accepts `beforeReflection` and `afterReflection`.

## Use

```ts
import { Memory } from '@mastra/memory'
import { pinnedValues } from 'mastra-pinned-values'

const memory = new Memory({
  storage,
  options: {
    observationalMemory: {
      model: 'google/gemini-2.5-flash',
      hooks: pinnedValues(),
    },
  },
})
```

After the next observation, the log ends with a block like this:

```
Pinned values (copied verbatim from tool results, oldest first):
- [2026-11-18] getOrder(ORD-4471): order_id=ORD-4471; status=shipped; total=166.24; tracking_number=1Z84A7F20391256604; ship_to=18 Alder Row, Portland, OR, 97205; items[0]{sku=KB-87M, name=mechanical keyboard, price=129}
```

If you already use hooks, spread the result and wrap the one you share:

```ts
const pins = pinnedValues()
hooks: {
  ...pins,
  beforeObservation: input => {
    myLogger(input)
    pins.beforeObservation(input)
  },
}
```

## What gets pinned

By default, from every finished tool call, the values whose key looks like one of these:

| Kind | Keys (snake_case or camelCase) |
|---|---|
| Identifiers | ends in `id`, `number`, `code`, `sku`, `ref`, `uuid` |
| Money | contains `total`, `subtotal`, `amount`, `price`, `cost`, `fee`, `tax`, `balance`, `refund`, `discount` |
| State and contact | contains `status`, `email`, `phone`, `zip`, `name`, `tracking` |
| Dates | ends in `at`, `on`, `date`, `time`, or contains `eta`, `deadline`, `expires` |
| Addresses | an object with a street line and at least one of city, state, zip, country becomes one value |

Left out by default: operational metadata (`audit_log`, `_meta`, `debug`, `trace`, `cache`, `rate_limit`, `snapshot`), values over 120 characters, and anything past the third item of a list. Keys that look like secrets (`password`, `token`, `api_key`, `card_number` and similar) are never copied, whatever you configure.

Check what your own tools would produce before turning it on:

```ts
import { extractPins } from 'mastra-pinned-values'
console.log(extractPins(messages).map(p => p.line).join('\n'))
```

## Options

```ts
pinnedValues({
  tools: ['getOrder', 'getShipment'],  // only these tools (default: all)
  fields: ['order_id', /_total$/],     // replace the default key rule
  skip: [/^internal_/],                // replace the default skip list
  extract: call => (call.toolName === 'search' ? null : undefined), // null: pin nothing; undefined: use the rules
  latestOnly: true,                    // keep one line per tool(args), the newest
  maxTokens: 12_000,                   // size budget for the block (default 20,000); oldest lines go first
  maxLines: 200,                       // default 400
  maxItems: 3, maxDepth: 4, maxValuesPerCall: 24, maxValueLength: 120,
  dates: true,                         // prefix each line with the message date
})
```

`extract` can also return your own key/value pairs or finished lines for a call.

## Audit a memory log

`auditRetention` answers "which tool values did compression drop?" for any Observational Memory log, with or without the hooks. It looks up every value the extractor finds in the log, ignoring case, spacing and punctuation.

```ts
import { auditRetention } from 'mastra-pinned-values'

const observed = []                       // the messages the Observer has been given
const memory = new Memory({
  options: { observationalMemory: { model, hooks: { beforeObservation: i => void observed.push(...i.messages) } } },
})

// later
const log = await (await memory.omEngine).getObservations(threadId, resourceId)
const audit = auditRetention(observed, log ?? '')
// { total: 62, kept: 48, rate: 0.77, lost: [{ toolName: 'getOrder', path: 'tracking_number', value: '774489120553' }, ...] }
```

Pass only messages that have been observed: newer ones are still read in full by the agent and are not memory's job yet.

## How it works

| Hook | What it does |
|---|---|
| `beforeObservation` | Reads the tool results in the messages about to be observed. |
| `afterObservation` | Appends the pinned lines to the Observer's text. |
| `beforeReflection` | Takes the pinned lines out of the log before the Reflector reads it, so it cannot rewrite them and is not billed for them. |
| `afterReflection` | Puts them back as one merged block. |

The pinned block lives in the observation log, so there is nothing else to persist: a new process, or a second server, picks the lines up from the log at the next reflection.

## Limits

- **The block counts toward `reflection.observationTokens`.** Keep `maxTokens` well below that threshold (the default is half of OM's default of 40,000). A block larger than the threshold makes OM reflect after every observation.
- **Size.** Tool-heavy threads carry a lot of values. On recorded tau-bench retail conversations the block was about a third of the thread's size before the budget applies. `tools`, `fields`, `latestOnly` and `maxTokens` are how you trade size for coverage.
- **Only tool results.** A value the user typed, or one the agent computed, is not pinned.
- **Past the budget, the oldest lines are dropped.** They then survive only in the Observer's notes.
- **Key names decide.** A tool that returns its values under unusual keys needs `fields` or `extract`.
- Reads Mastra's stored message format 2 (`tool-invocation` parts).

## Where it comes from

Built for [om-toolload](https://github.com/kashaff-codes/om-toolload), a benchmark of what Observational Memory keeps from tool outputs. The benchmark's results and method are in that repository's README.

MIT
