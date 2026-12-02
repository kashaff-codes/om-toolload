// C1-C6 memory configurations. Only the Memory config changes between conditions; the
// actor model, instructions and seeded threads are identical.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { LibSQLStore, LibSQLVector } from '@mastra/libsql'
import { Memory } from '@mastra/memory'
import { estimateTokenCount } from 'tokenx'
import { env, omModel } from './models.js'
import { messageText } from './seed.js'
import { LONG, TAU } from './suite.js'
import { pinnedValues } from '../packages/pinned-values/src/index.js'

// C7 exists only in the long suite, where C2 is dropped.
// C10 exists only in the tau suite: the add-on at OM's default thresholds, an exploratory
// follow-up added after the main tau run (PREREGISTRATION-TAU.md).
export type ConditionId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'C6' | 'C7' | 'C10'
export const ALL_CONDITIONS: ConditionId[] = LONG ? ['C1', 'C3', 'C4', 'C6', 'C7', 'C5', ...(TAU ? (['C10'] as const) : [])] : ['C1', 'C2', 'C3', 'C4', 'C5', 'C6']
export const MAIN_CONDITIONS: ConditionId[] = LONG ? ALL_CONDITIONS.filter(k => k !== 'C10') : ['C1', 'C2', 'C3', 'C4']

export const CONDITION_LABELS: Record<ConditionId, string> = LONG
  ? {
      C1: 'Full context',
      C2: 'Truncated (last 4)',
      C3: 'Semantic recall',
      C4: 'OM, default thresholds',
      C5: 'OM, frequent compression + pinned values',
      C6: 'OM, default thresholds + retrieval',
      C7: 'OM, frequent compression',
      C10: 'OM, default thresholds + pinned values',
    }
  : {
      C1: 'Full context',
      C2: 'Truncated (last 4)',
      C3: 'Semantic recall',
      C4: 'Observational Memory',
      C5: 'OM + pinned values',
      C6: 'OM + retrieval',
      C7: 'OM, frequent compression',
      C10: 'OM, default thresholds + pinned values',
    }

// Other memory approaches, run by src/run-baselines.ts on the long and tau suites.
export type BaselineId = 'C8' | 'C9'
export const BASELINE_CONDITIONS: BaselineId[] = ['C8', 'C9']
export const BASELINE_LABELS: Record<BaselineId, string> = { C8: 'Rolling summary (8k recent + LLM summary)', C9: 'Mem0 (open source, defaults)' }

// OM defaults are 30k/40k. Threads here are ~4-9k tokens (sized for a 16k local context),
// so thresholds are scaled down until both observation and reflection fire. Recorded in
// every ledger row and in the README.
export const OM_THRESHOLDS = { messageTokens: 3_000, observationTokens: 1_500 }
// Long suite: C4 and C6 run OM's defaults, under which a ~50k-token thread is observed once
// and never reflected. C7 and C5 lower both thresholds so the same thread passes through
// about ten observation cycles and several reflections: the question is what survives
// repeated compression, and that needs cycles, not a particular thread length.
export const OM_DEFAULTS = { messageTokens: 30_000, observationTokens: 40_000 }
export const OM_FREQUENT = { messageTokens: 5_000, observationTokens: 2_000 }
export const omThresholds = (cond: ConditionId) => (!LONG ? OM_THRESHOLDS : cond === 'C5' || cond === 'C7' ? OM_FREQUENT : OM_DEFAULTS)

// Tool calls are stored inside assistant messages, so a thread is only 8-12 messages
// (median 10). The PRD's "last 10" would be full context here; 4 is about the last one
// or two sessions, which keeps C2 a floor and makes C3's recall do work.
export const RECENT_MESSAGES = 4

// Which seeded database a condition reads. C4 and C6 read copies of one ingestion, so the
// recall tool is the only difference between them.
export const INGEST_GROUP: Record<ConditionId, string> = { C1: 'plain', C2: 'plain', C3: 'vector', C4: 'om', C5: 'om-pinned', C6: 'om', C7: 'om-frequent', C10: 'om-pinned-default' }

export interface OMStats {
  observerInputTokens: number
  observerOutputTokens: number
  reflectorInputTokens: number
  reflectorOutputTokens: number
  observationCycles: number
  reflectionCycles: number
  observedMessageTokens: number
  observationOutputTokens: number
}
export const emptyStats = (): OMStats => ({ observerInputTokens: 0, observerOutputTokens: 0, reflectorInputTokens: 0, reflectorOutputTokens: 0, observationCycles: 0, reflectionCycles: 0, observedMessageTokens: 0, observationOutputTokens: 0 })

// ---- C5: pinned values. beforeObservation copies identifiers, amounts, addresses and
// dates out of tool results verbatim; afterObservation appends them to the observation
// text; afterReflection re-appends every pinned line, since a reflection rewrites the log.
// Deterministic, no extra model calls (the PRD's pre-registered fallback for C5).
const PIN_FIELDS = ['order_id', 'tracking_number', 'status', 'ticket_id', 'refund_amount', 'total', 'delivered_at', 'estimated_delivery', 'placed_at', 'email', 'customer_id', 'name']
function pinLines(messages: any[]): string[] {
  const lines: string[] = []
  for (const m of messages) for (const p of m.content?.parts ?? []) {
    if (p.type !== 'tool-invocation') continue
    const { toolName, args, result } = p.toolInvocation
    const rows: Record<string, unknown>[] = Array.isArray(result?.results) ? result.results : [result]
    for (const r of rows) {
      const kv: string[] = []
      const visit = (o: any, prefix = '') => {
        if (!o || typeof o !== 'object') return
        for (const [k, v] of Object.entries(o)) {
          if (k.startsWith('_') || k === 'audit_log' || k === 'inventory_snapshot' || k === 'events') continue
          if (PIN_FIELDS.includes(k) && v !== null && typeof v !== 'object') kv.push(`${prefix}${k}=${v}`)
          else if ((k === 'destination' || k === 'ship_to' || k === 'default_address') && v && typeof v === 'object') {
            const a = v as any
            kv.push(`${k}=${a.line1}, ${a.city}, ${a.state} ${a.zip}`)
          } else if (k === 'amounts' || k === 'line_items') visit(Array.isArray(v) ? v[0] : v, '')
        }
      }
      visit(r)
      if (kv.length) lines.push(`- ${toolName}(${Object.values(args ?? {}).join(', ')}): ${kv.join('; ')}`)
    }
  }
  return lines
}

// `pinFile` (long suite only) keeps every pinned line beside the database. The question is
// asked from a copy of the ingested database in a fresh Memory, and a reflection can fire
// there; without the file that reflection would rewrite the pinned block away.
function hooks(stats: OMStats, pin: boolean, pinFile: string | null = null) {
  const pending = new Map<string, string[]>()
  const all = new Map<string, string[]>(pin && pinFile && existsSync(pinFile) ? Object.entries(JSON.parse(readFileSync(pinFile, 'utf8'))) : [])
  const block = (lines: string[]) => `\n\nPinned values (copied verbatim from tool results):\n${lines.join('\n')}`
  return {
    onObservationEnd: ({ usage }: any) => {
      stats.observationCycles++
      stats.observerInputTokens += usage?.inputTokens ?? 0
      stats.observerOutputTokens += usage?.outputTokens ?? 0
    },
    onReflectionEnd: ({ usage }: any) => {
      stats.reflectionCycles++
      stats.reflectorInputTokens += usage?.inputTokens ?? 0
      stats.reflectorOutputTokens += usage?.outputTokens ?? 0
    },
    beforeObservation: ({ messages, threadId }: any) => {
      stats.observedMessageTokens += messages.reduce((n: number, m: any) => n + estimateTokenCount(messageText(m)), 0)
      if (pin) {
        const lines = pinLines(messages)
        pending.set(threadId, lines)
        all.set(threadId, [...(all.get(threadId) ?? []), ...lines])
        if (pinFile) writeFileSync(pinFile, JSON.stringify(Object.fromEntries(all)))
      }
    },
    afterObservation: ({ observations, threadId }: any) => {
      let text: string = observations
      if (pin) {
        const lines = pending.get(threadId) ?? []
        pending.delete(threadId)
        if (lines.length) text += block(lines)
      }
      stats.observationOutputTokens += estimateTokenCount(text)
      return pin ? { observations: text } : undefined
    },
    afterReflection: ({ observations, threadId }: any) => {
      const lines = all.get(threadId) ?? []
      return pin && lines.length ? { observations: observations + block(lines) } : undefined
    },
  }
}

// Mastra memory embeds through AI SDK v2/v3 embedding models; the Ollama provider ships
// v4, so this is a minimal v2 adapter over Ollama's /api/embed.
const embedder = () => ({
  specificationVersion: 'v2' as const,
  provider: 'ollama',
  modelId: 'nomic-embed-text',
  maxEmbeddingsPerCall: 64,
  supportsParallelCalls: false,
  async doEmbed({ values }: { values: string[] }) {
    const res = await fetch(`${env.ollamaBaseURL}/embed`, { method: 'POST', body: JSON.stringify({ model: 'nomic-embed-text', input: values }) })
    if (!res.ok) throw new Error(`ollama embed failed: ${res.status} ${await res.text()}`)
    const json = (await res.json()) as { embeddings: number[][]; prompt_eval_count?: number }
    return { embeddings: json.embeddings, usage: { tokens: json.prompt_eval_count ?? 0 } }
  },
})

export const pinFileFor = (dbFile: string) => `${dbFile}.pins.json`

// tau suite: C5 is the published add-on (packages/pinned-values) at its defaults, not the
// extractor above, whose field list was written for this benchmark's own mock tools.
function addonHooks(stats: OMStats, pin: boolean) {
  const base = hooks(stats, false)
  if (!pin) return base
  const addon = pinnedValues()
  return {
    ...base,
    beforeObservation: (input: any) => {
      base.beforeObservation(input)
      addon.beforeObservation(input)
    },
    afterObservation: (input: any) => {
      const out = addon.afterObservation(input)
      stats.observationOutputTokens += estimateTokenCount(out?.observations ?? input.observations)
      return out
    },
    beforeReflection: addon.beforeReflection,
    afterReflection: addon.afterReflection,
  }
}

export function buildMemory(cond: ConditionId, dbFile: string, stats: OMStats, phase: 'ingest' | 'ask') {
  const storage = new LibSQLStore({ id: `om-${cond}-${phase}`, url: `file:${dbFile}` })
  if (cond === 'C1') return { storage, memory: new Memory({ storage, options: { lastMessages: 1000 } }) }
  if (cond === 'C2') return { storage, memory: new Memory({ storage, options: { lastMessages: RECENT_MESSAGES } }) }
  if (cond === 'C3') {
    const vector = new LibSQLVector({ id: `vec-${phase}`, url: `file:${dbFile}` })
    return {
      storage,
      memory: new Memory({ storage, vector, embedder: embedder() as any, options: { lastMessages: RECENT_MESSAGES, semanticRecall: { topK: 5, messageRange: 1, scope: 'thread' } } }),
    }
  }
  // C4 / C5 / C6 / C7. Ingestion for the shared C4/C6 database runs with retrieval on, so
  // observation groups carry message ranges; C4 then asks without the recall tool.
  const retrieval = cond === 'C6' || (cond === 'C4' && phase === 'ingest')
  const thresholds = omThresholds(cond)
  return {
    storage,
    memory: new Memory({
      storage,
      options: {
        observationalMemory: {
          model: omModel(),
          observation: { messageTokens: thresholds.messageTokens, bufferTokens: false },
          reflection: { observationTokens: thresholds.observationTokens },
          ...(retrieval ? { retrieval: { scope: 'thread' as const } } : {}),
          hooks: TAU ? addonHooks(stats, cond === 'C5' || cond === 'C10') : hooks(stats, cond === 'C5', LONG ? pinFileFor(dbFile) : null),
        },
      },
    }),
  }
}
