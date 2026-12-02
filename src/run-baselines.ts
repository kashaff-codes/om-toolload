// Other memory approaches on the same cases, scored the same way, for comparison with
// Mastra's Observational Memory. Rows go into the suite's ledger under the run id of the
// main run they sit beside, so the report shows them in one table.
//
//   C8  Rolling summary: the last BUFFER_TOKENS of messages verbatim plus one running
//       summary that an LLM rewrites whenever older messages are pushed out. This is the
//       pattern behind LangChain's ConversationSummaryBufferMemory and most hand-rolled
//       "summarize old turns" code.
//   C9  Mem0 (open source, default prompts): each session is passed to `memory.add`; the
//       question is answered from `memory.search` results plus the last few messages.
//
//   pnpm bench:baselines --tau --run-id <main run id> [--conditions C8,C9] [--cases a,b] [--cap 3]
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { AsyncLocalStorage } from 'node:async_hooks'
import { parseArgs } from 'node:util'
import { Agent } from '@mastra/core/agent'
import type { MastraDBMessage } from '@mastra/core/agent'
import { estimateTokenCount } from 'tokenx'
import { BASELINE_CONDITIONS, type BaselineId, RECENT_MESSAGES } from './conditions.js'
import { actorModel, actorName, anthropicClient, env, hostedId, usd } from './models.js'
import { ACTOR_INSTRUCTIONS } from './instructions.js'
import { Case, LedgerRow } from './schema.js'
import { judgeLabel, judgeScorer, spend } from './scorers/judge.js'
import { scoreExact, valuePresent } from './scorers/exact.js'
import { messageText, sessionMessages } from './seed.js'
import { suite } from './suite.js'

const { values: args } = parseArgs({
  options: {
    'run-id': { type: 'string' }, run: { type: 'string', default: '1' }, conditions: { type: 'string' }, cases: { type: 'string' },
    cap: { type: 'string', default: '3' }, concurrency: { type: 'string', default: '4' }, ledger: { type: 'string' },
    long: { type: 'boolean', default: false }, tau: { type: 'boolean', default: false },
  },
})
if (suite.name === 'v1') throw new Error('run with --long or --tau')
if (!args['run-id']) throw new Error('--run-id <id of the main run these rows belong to> is required')

export const BUFFER_TOKENS = 8_000
const SUMMARY_MODEL = hostedId(env.observerModel) ?? 'claude-haiku-5-5'
const tokens = (msgs: MastraDBMessage[]) => msgs.reduce((n, m) => n + estimateTokenCount(messageText(m)), 0)
const render = (msgs: MastraDBMessage[]) => msgs.map(m => `${m.role === 'user' ? 'Customer' : 'Agent'} (${new Date(m.createdAt).toISOString().slice(0, 16).replace('T', ' ')}): ${messageText(m)}`).join('\n')

interface Ingested { context: string; memoryText: string; writerIn: number; writerOut: number; calls: number; ingestMs: number }

// ---- C8: rolling summary
const SUMMARY_PROMPT = `You maintain the running summary of a customer support agent's conversation history. Below are the current summary and the next lines of the conversation, which include the results of tools the agent called. Write the new summary: keep what the current summary says and add what the new lines contain. Return only the new summary.`

async function ingestSummary(sessions: MastraDBMessage[][]): Promise<Ingested> {
  const t0 = Date.now()
  let summary = ''
  let buffer: MastraDBMessage[] = []
  let writerIn = 0, writerOut = 0, calls = 0
  for (const msgs of sessions) {
    buffer.push(...msgs)
    if (tokens(buffer) <= BUFFER_TOKENS) continue
    // push the oldest messages out until the buffer fits, and fold them into the summary
    const out: MastraDBMessage[] = []
    while (buffer.length > 1 && tokens(buffer) > BUFFER_TOKENS) out.push(buffer.shift()!)
    const res = await anthropicClient().messages.create({
      model: SUMMARY_MODEL, max_tokens: 8_000,
      messages: [{ role: 'user', content: `${SUMMARY_PROMPT}\n\n<current_summary>\n${summary || '(empty)'}\n</current_summary>\n\n<new_lines>\n${render(out)}\n</new_lines>` }],
    })
    summary = res.content.flatMap(b => (b.type === 'text' ? [b.text] : [])).join('').trim()
    writerIn += res.usage.input_tokens
    writerOut += res.usage.output_tokens
    calls++
  }
  const context = `## Summary of earlier conversations\n\n${summary || '(none)'}\n\n## Most recent messages\n\n${render(buffer)}`
  return { context, memoryText: summary, writerIn, writerOut, calls, ingestMs: Date.now() - t0 }
}

// Mem0 does not report token usage, so its Anthropic calls are metered here: every
// /v1/messages response made while a case is being ingested adds its usage to that case.
const meter = new AsyncLocalStorage<{ input: number; output: number; calls: number }>()
const realFetch = globalThis.fetch
globalThis.fetch = async (input: any, init?: any) => {
  const res = await realFetch(input, init)
  const tally = meter.getStore()
  if (tally && String(typeof input === 'string' ? input : (input?.url ?? input)).includes('/v1/messages')) {
    try {
      const usage = ((await res.clone().json()) as any)?.usage
      if (usage) {
        tally.input += usage.input_tokens ?? 0
        tally.output += usage.output_tokens ?? 0
        tally.calls++
      }
    } catch {}
  }
  return res
}

// ---- C9: Mem0. Loaded on demand so C8 runs without the package installed.
async function ingestMem0(caseId: string, sessions: MastraDBMessage[][], question: string, dir: string): Promise<Ingested> {
  const t0 = Date.now()
  const { Memory } = (await import('mem0ai/oss' as string)) as any
  const memory = new Memory({
    // Mem0's Anthropic wrapper always sends a temperature (0.1 unless set) and caps output at
    // 2,000 tokens; claude-haiku-5-5 only accepts the default temperature, so both are set here.
    llm: { provider: 'anthropic', config: { apiKey: env.anthropicKey, model: SUMMARY_MODEL, temperature: 1, maxTokens: 8000 } },
    embedder: { provider: 'ollama', config: { model: 'nomic-embed-text', url: env.ollamaBaseURL.replace(/\/api$/, '') } },
    vectorStore: { provider: 'memory', config: { collectionName: caseId, dimension: 768, dbPath: `${dir}/mem0-${caseId}.db` } },
    disableHistory: true,
  })
  const tally = { input: 0, output: 0, calls: 0 }
  await meter.run(tally, async () => {
    for (const msgs of sessions) {
      await memory.add(msgs.map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: messageText(m) })), { userId: caseId, timestamp: msgs[0]!.createdAt })
    }
  })
  const found = await memory.search(question, { filters: { user_id: caseId }, topK: 10 })
  const everything = await memory.getAll({ filters: { user_id: caseId }, topK: 1000 })
  const text = (r: any) => (r.results ?? r).map((x: any) => `- ${x.memory}`).join('\n')
  const recent = sessions.flat().slice(-RECENT_MESSAGES)
  const context = `## Memories relevant to the question\n\n${text(found) || '(none)'}\n\n## Most recent messages\n\n${render(recent)}`
  return { context, memoryText: text(everything), writerIn: tally.input, writerOut: tally.output, calls: tally.calls, ingestMs: Date.now() - t0 }
}

async function main() {
  const runId = args['run-id']!
  const run = Number(args.run)
  const conds = (args.conditions?.split(',') ?? BASELINE_CONDITIONS) as BaselineId[]
  for (const k of conds) if (!BASELINE_CONDITIONS.includes(k)) throw new Error(`unknown baseline ${k}`)
  const LEDGER = args.ledger ?? `${suite.resultsDir}/ledger.jsonl`
  const all = readdirSync(suite.casesDir).filter(f => f.endsWith('.json')).sort().map(f => Case.parse(JSON.parse(readFileSync(`${suite.casesDir}/${f}`, 'utf8'))))
  const cases = args.cases ? all.filter(c => args.cases!.split(',').includes(c.id)) : all
  const done = new Set<string>()
  if (existsSync(LEDGER)) for (const l of readFileSync(LEDGER, 'utf8').split('\n').filter(Boolean)) {
    const r = JSON.parse(l)
    if (r.runId === runId && r.run === run) done.add(`${r.condition}|${r.caseId}`)
  }
  const v = (p: string) => JSON.parse(readFileSync(`node_modules/${p}/package.json`, 'utf8')).version as string
  const hostedActor = hostedId(env.actorModel)
  let writerUsd = 0, actorUsd = 0
  const spent = () => writerUsd + actorUsd + spend.usd
  const dir = `runs/${runId}-baselines`
  mkdirSync(dir, { recursive: true })
  mkdirSync(`${suite.resultsDir}/transcripts/${runId}`, { recursive: true })
  console.log(`baselines for run ${runId}: ${cases.length} cases x ${conds.join(',')}`)

  const queue = cases.flatMap(c => conds.filter(k => !done.has(`${k}|${c.id}`)).map(k => ({ c, k })))
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      if (spent() >= Number(args.cap)) return console.error(`spend $${spent().toFixed(2)} reached the cap; stopping`)
      const { c, k } = job
      // as in the main runner: one retry, then the case is logged and left out
      for (let attempt = 1; attempt <= 2; attempt++) try {
        const sessions = await sessionMessages(c)
        const thread = sessions.flat().map(messageText).join('\n')
        const ing = k === 'C8' ? await ingestSummary(sessions) : await ingestMem0(c.id, sessions, c.question, dir)
        writerUsd += usd(SUMMARY_MODEL, ing.writerIn, ing.writerOut)
        const agent = new Agent({ id: `actor-${k}`, name: 'actor', instructions: ACTOR_INSTRUCTIONS, model: actorModel() })
        const t0 = Date.now()
        const res: any = await agent.generate(`${ing.context}\n\n## Question\n\n${c.question}`, { maxSteps: 1 })
        const latencyMs = Date.now() - t0
        const usage = res.totalUsage ?? res.usage ?? {}
        if (hostedActor) actorUsd += usd(hostedActor, usage.inputTokens ?? 0, usage.outputTokens ?? 0, usage.inputTokens ?? 0)
        const answer = String(res.text ?? '').trim()
        const exact = scoreExact(answer, c.expected, c.distractors)
        const judged = env.anthropicKey ? await judgeScorer.run({ input: { question: c.question, expected: c.expected }, output: answer }) : null
        const verdict = (judged?.analyzeStepResult as any) ?? null
        const keyIdx = sessions.findIndex(s => valuePresent(s.map(messageText).join('\n'), c.expected) === true)
        const row = LedgerRow.parse({
          runId, run, condition: k, caseId: c.id, category: c.category, question: c.question, answer,
          exactLabel: exact.label, judgeLabel: judgeLabel(verdict, c.expected), judgeValueStated: verdict?.valueStated ?? null,
          threadTokens: estimateTokenCount(thread), actorInputTokens: usage.inputTokens ?? 0, actorOutputTokens: usage.outputTokens ?? 0,
          // the summary writer's tokens are recorded in the Observer's columns
          observerInputTokens: ing.writerIn, observerOutputTokens: ing.writerOut, reflectorInputTokens: 0, reflectorOutputTokens: 0,
          observationCycles: ing.calls, reflectionCycles: 0, observedMessageTokens: 0, observationOutputTokens: 0,
          finalObservationTokens: estimateTokenCount(ing.memoryText), firstReflectionAfterSession: null,
          valueInThread: valuePresent(thread, c.expected), valueInObservations: valuePresent(ing.memoryText, c.expected),
          ingestMs: ing.ingestMs, sessionCount: sessions.length, keySession: keyIdx === -1 ? null : keyIdx, observationSessions: [], reflectionSessions: [],
          recallCalls: 0, latencyMs, judgeUsd: +spend.usd.toFixed(6),
          versions: { '@mastra/core': v('@mastra/core'), actor: actorName(), observer: SUMMARY_MODEL, judge: env.judgeModel, ...(k === 'C8' ? { bufferTokens: String(BUFFER_TOKENS) } : { mem0ai: v('mem0ai') }) },
          seed: run, at: new Date().toISOString(),
        })
        appendFileSync(LEDGER, JSON.stringify(row) + '\n')
        writeFileSync(`${suite.resultsDir}/transcripts/${runId}/${k}-${c.id}-r${run}.md`, `# ${k} ${c.id} run ${run}\n\n**Q:** ${c.question}\n\n**Expected:** ${JSON.stringify(c.expected)}\n\n**Answer:** ${answer}\n\n**Exact:** ${exact.label} · **Judge:** ${row.judgeLabel ?? 'n/a'}\n\n## Memory the agent read (${row.finalObservationTokens} tokens)\n\n\`\`\`\n${ing.memoryText}\n\`\`\`\n`)
        console.log(`  [${c.id}] ${k}: exact=${exact.label} judge=${row.judgeLabel ?? '-'} ($${spent().toFixed(2)}) "${answer.slice(0, 90).replace(/\n/g, ' ')}"`)
        break
      } catch (e) {
        console.error(`  [${c.id}] ${k} attempt ${attempt} failed: ${e instanceof Error ? e.message : e}`)
        if (attempt === 1) continue
        appendFileSync(`${suite.resultsDir}/errors-baselines.jsonl`, JSON.stringify({ runId, run, condition: k, caseId: c.id, error: String(e), at: new Date().toISOString() }) + '\n')
      }
    }
  }
  await Promise.all(Array.from({ length: Number(args.concurrency) }, worker))
  appendFileSync(`${suite.resultsDir}/costs.jsonl`, JSON.stringify({ runId: `${runId}-baselines`, judgeUsd: +spend.usd.toFixed(4), observerUsd: +writerUsd.toFixed(4), actorUsd: +actorUsd.toFixed(4), at: new Date().toISOString() }) + '\n')
  console.log(`done. summary writer $${writerUsd.toFixed(4)}; agent $${actorUsd.toFixed(4)}; judge $${spend.usd.toFixed(4)}`)
  process.exit(0)
}

main().catch(e => {
  console.error(e)
  process.exit(1)
})
