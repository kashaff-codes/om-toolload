// Pinned values for Mastra Observational Memory.
//
// The Observer and Reflector are language models: they paraphrase. An order ID, a tracking
// number or an amount that a tool returned can be dropped or altered when the conversation
// is compressed. These hooks copy such values out of tool results with plain code, append
// them to the observation log verbatim, and carry them across every reflection.
//
// No model calls, no storage of its own: the pinned block lives in the observation log, so
// it survives restarts and works across processes.

/** The parts of a stored Mastra message this package reads. */
export interface MessageLike {
  createdAt?: Date | string
  content?: unknown
}

export interface ToolCall {
  toolName: string
  args: unknown
  result: unknown
  /** When the message holding the call was created, if known. */
  at?: Date
}

export interface Pin {
  toolName: string
  args: unknown
  at?: Date
  /** `[path, value]` pairs copied from the tool result, in the order they appear. */
  values: [string, string][]
  /** The line written to the observation log. */
  line: string
}

export interface PinnedValuesOptions {
  /** Only pin results of these tools. Default: every tool. */
  tools?: readonly string[]
  /**
   * Keys to pin, matched against each key of the tool result (exact string or RegExp).
   * Replaces the default matcher, which pins identifiers, money, statuses, contact details
   * and dates (see `isPinnedByDefault`).
   */
  fields?: readonly (string | RegExp)[]
  /**
   * Keys never read or descended into. Replaces the default, which skips operational
   * metadata (`DEFAULT_SKIP`: audit logs, debug and trace data, caches, rate limits).
   * Secrets are always skipped.
   */
  skip?: readonly (string | RegExp)[]
  /**
   * Take over extraction for a call. Return key/value pairs or finished lines; return
   * `undefined` to fall back to field matching, `null` to pin nothing for this call.
   */
  extract?: (call: ToolCall) => Record<string, unknown> | string[] | null | undefined
  /** Children read per array or keyed collection. Default 3. */
  maxItems?: number
  /** How deep to descend into a result. Default 4. */
  maxDepth?: number
  /** Values pinned per tool call; the most deeply nested are dropped first. Default 24. */
  maxValuesPerCall?: number
  /** Longer values are skipped: they are prose, not identifiers. Default 120. */
  maxValueLength?: number
  /** Lines kept per thread; the oldest are dropped first. Default 400. */
  maxLines?: number
  /**
   * Size budget for the pinned block, in estimated tokens; the oldest lines are dropped
   * first. The block counts toward `reflection.observationTokens`, so keep this well below
   * it. Default 20,000 (half of OM's default reflection threshold).
   */
  maxTokens?: number
  /** Keep only the newest line for each `tool(args)`. Default false: history is kept. */
  latestOnly?: boolean
  /** Prefix each line with the date of the message it came from. Default true. */
  dates?: boolean
  /** First line of the pinned block. Change it only if it collides with your own text. */
  heading?: string
}

export const DEFAULT_HEADING = 'Pinned values (copied verbatim from tool results, oldest first):'

// Never copied into memory, whatever `fields` says.
const SECRET = /pass(word|phrase)?|secret|token|api[_-]?key|authorization|credential|cvv|cvc|ssn|card[_-]?number|private[_-]?key/i

/** Keys skipped unless `skip` is given: operational metadata, not facts about the user's data. */
export const DEFAULT_SKIP: readonly RegExp[] = [/^_/, /audit/i, /(^|_)logs?$/i, /debug/i, /trace/i, /(^|_)meta(data)?$/i, /snapshot/i, /rate_?limit/i, /cache/i]

const ID_LAST = new Set(['id', 'ids', 'number', 'no', 'num', 'code', 'sku', 'ref', 'reference', 'uuid', 'guid'])
const ANY_WORD = new Set([
  'tracking', 'total', 'subtotal', 'amount', 'price', 'cost', 'fee', 'tax', 'balance', 'refund', 'discount', 'paid', 'due',
  'status', 'email', 'phone', 'zip', 'postal', 'postcode', 'date', 'eta', 'deadline', 'expires', 'expiry', 'name', 'title',
])
const TIME_LAST = new Set(['at', 'on', 'date', 'time', 'until', 'since'])
const ADDRESS_KEYS = ['line1', 'address1', 'street', 'line2', 'address2', 'city', 'state', 'province', 'region', 'zip', 'postal_code', 'postcode', 'country']

const words = (key: string) => key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)

/** The default rule for which keys are pinned. */
export function isPinnedByDefault(key: string): boolean {
  const w = words(key)
  if (!w.length) return false
  const last = w[w.length - 1]!
  return ID_LAST.has(last) || TIME_LAST.has(last) || w.some(x => ANY_WORD.has(x))
}

const matches = (key: string, list: readonly (string | RegExp)[]) => list.some(f => (typeof f === 'string' ? f === key : f.test(key)))
const isPrimitive = (v: unknown): v is string | number | boolean => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean'
const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

function addressOf(o: Record<string, unknown>): string | null {
  const present = ADDRESS_KEYS.filter(k => isPrimitive(o[k]) && String(o[k]).trim() !== '')
  if (present.length < 2 || !present.some(k => ['line1', 'address1', 'street'].includes(k))) return null
  return present.map(k => String(o[k]).trim()).join(', ')
}

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

function fieldValues(result: unknown, o: Required<Pick<PinnedValuesOptions, 'maxItems' | 'maxDepth' | 'maxValuesPerCall' | 'maxValueLength'>> & PinnedValuesOptions): [string, string][] {
  const found: { path: string; value: string; depth: number }[] = []
  let depthNow = 0
  const wanted = (key: string) => (o.fields ? matches(key, o.fields) : isPinnedByDefault(key))
  const skipped = (key: string) => SECRET.test(key) || matches(key, o.skip ?? DEFAULT_SKIP)
  const push = (path: string, v: string | number | boolean) => {
    const s = oneLine(String(v))
    if (s === '' || s.length > o.maxValueLength) return
    found.push({ path, value: s, depth: depthNow })
  }
  const visit = (node: unknown, path: string, depth: number) => {
    if (depth > o.maxDepth) return
    depthNow = depth
    if (Array.isArray(node)) {
      node.slice(0, o.maxItems).forEach((item, i) => visit(item, `${path}[${i}]`, depth + 1))
      return
    }
    if (!isRecord(node)) return
    let children = 0
    for (const [key, v] of Object.entries(node)) {
      if (skipped(key)) continue
      const p = path ? `${path}.${key}` : key
      depthNow = depth
      if (isPrimitive(v)) {
        if (wanted(key)) push(p, v)
      } else if (Array.isArray(v) && v.every(isPrimitive)) {
        if (wanted(key) && v.length) push(p, v.slice(0, o.maxItems).join(', '))
      } else if (isRecord(v)) {
        const address = addressOf(v)
        if (address && (!o.fields || wanted(key))) push(p, address)
        else if (children++ < o.maxItems) visit(v, p, depth + 1)
      } else if (Array.isArray(v)) {
        visit(v, p, depth + 1)
      }
    }
  }
  visit(result, '', 0)
  // shallow values first (the record's own ID and status before its line items), in the
  // order they appear; the cap then cuts the deepest
  return found
    .map((f, i) => ({ ...f, i }))
    .sort((a, b) => a.depth - b.depth || a.i - b.i)
    .slice(0, o.maxValuesPerCall)
    .map(f => [f.path, f.value] as [string, string])
}

// `items[0].name=A; items[0].price=1` -> `items[0]{name=A, price=1}`: same values, fewer tokens
function formatValues(values: readonly [string, string][]): string {
  const groups: { parent: string; parts: string[] }[] = []
  for (const [path, value] of values) {
    const cut = path.lastIndexOf('.')
    const parent = cut === -1 ? '' : path.slice(0, cut)
    const leaf = cut === -1 ? path : path.slice(cut + 1)
    const last = groups[groups.length - 1]
    if (last && last.parent === parent && parent !== '') last.parts.push(`${leaf}=${value}`)
    else groups.push({ parent, parts: [`${leaf}=${value}`] })
  }
  return groups.map(g => (g.parent ? `${g.parent}{${g.parts.join(', ')}}` : g.parts[0]!)).join('; ')
}

const asDate = (v: unknown): Date | undefined => {
  if (v instanceof Date) return v
  if (typeof v === 'string' || typeof v === 'number') {
    const d = new Date(v)
    return Number.isNaN(d.getTime()) ? undefined : d
  }
  return undefined
}

const parseMaybeJson = (v: unknown): unknown => {
  if (typeof v !== 'string') return v
  const s = v.trim()
  if (!s.startsWith('{') && !s.startsWith('[')) return v
  try {
    return JSON.parse(s)
  } catch {
    return v
  }
}

/** Finished tool calls in stored messages (Mastra message format 2). */
export function toolCalls(messages: readonly MessageLike[]): ToolCall[] {
  const out: ToolCall[] = []
  for (const m of messages) {
    const parts = (m.content as { parts?: unknown[] } | undefined)?.parts
    if (!Array.isArray(parts)) continue
    for (const part of parts) {
      const p = part as { type?: string; toolInvocation?: { state?: string; toolName?: string; args?: unknown; result?: unknown } }
      const inv = p?.type === 'tool-invocation' ? p.toolInvocation : undefined
      if (!inv || inv.state !== 'result' || typeof inv.toolName !== 'string') continue
      out.push({ toolName: inv.toolName, args: inv.args, result: parseMaybeJson(inv.result), at: asDate(m.createdAt) })
    }
  }
  return out
}

const argText = (args: unknown) => {
  const s = isRecord(args) ? Object.values(args).filter(isPrimitive).map(String).join(', ') : isPrimitive(args) ? String(args) : ''
  return oneLine(s).slice(0, 80)
}

const withDefaults = (options: PinnedValuesOptions = {}) => ({
  maxItems: 3, maxDepth: 4, maxValuesPerCall: 24, maxValueLength: 120, maxLines: 400, maxTokens: 20_000, latestOnly: false, dates: true, heading: DEFAULT_HEADING,
  ...options,
})

/** What would be pinned from these messages. Pure; useful for tuning `fields` and `skip`. */
export function extractPins(messages: readonly MessageLike[], options: PinnedValuesOptions = {}): Pin[] {
  const o = withDefaults(options)
  const pins: Pin[] = []
  for (const call of toolCalls(messages)) {
    if (o.tools && !o.tools.includes(call.toolName)) continue
    const custom = o.extract?.(call)
    if (custom === null) continue
    const head = `${call.toolName}(${argText(call.args)})`
    const date = o.dates && call.at ? `[${call.at.toISOString().slice(0, 10)}] ` : ''
    if (Array.isArray(custom)) {
      for (const text of custom) if (oneLine(text)) pins.push({ ...call, values: [], line: `- ${date}${head}: ${oneLine(text)}` })
      continue
    }
    const values: [string, string][] = custom
      ? Object.entries(custom).filter(([k, v]) => isPrimitive(v) && !SECRET.test(k)).map(([k, v]) => [k, oneLine(String(v))])
      : fieldValues(call.result, o)
    if (values.length) pins.push({ ...call, values, line: `- ${date}${head}: ${formatValues(values)}` })
  }
  return pins
}

/** Splits an observation log into its prose and the pinned lines it carries. */
export function splitPinned(observations: string, heading: string = DEFAULT_HEADING): { text: string; lines: string[] } {
  const src = observations.split('\n')
  const text: string[] = []
  const lines: string[] = []
  for (let i = 0; i < src.length; i++) {
    if (src[i]!.trim() !== heading) {
      text.push(src[i]!)
      continue
    }
    while (i + 1 < src.length && src[i + 1]!.startsWith('- ')) lines.push(src[++i]!)
    // the blank line written before the block belongs to it
    if (text.length && text[text.length - 1]!.trim() === '') text.pop()
  }
  return { text: text.join('\n'), lines }
}

const DATE_PREFIX = /^- \[\d{4}-\d{2}-\d{2}\] /
const lineBody = (line: string) => line.replace(DATE_PREFIX, '- ')
const lineCall = (line: string) => lineBody(line).split('): ')[0]!

/** A rough token count for ID-heavy text, which tokenizes worse than prose. */
export const estimateTokens = (text: string) => Math.ceil(text.length / 3)

/** Drops repeats (keeping the newest position), then applies `latestOnly`, `maxLines` and `maxTokens`. */
export function mergeLines(lines: readonly string[], options: Pick<PinnedValuesOptions, 'latestOnly' | 'maxLines' | 'maxTokens'> = {}): string[] {
  const key = options.latestOnly ? lineCall : lineBody
  const lastAt = new Map<string, number>()
  lines.forEach((l, i) => lastAt.set(key(l), i))
  const kept = lines.filter((l, i) => lastAt.get(key(l)) === i)
  const max = options.maxLines ?? 400
  let out = kept.length > max ? kept.slice(kept.length - max) : kept
  const budget = options.maxTokens ?? 20_000
  let size = out.reduce((n, l) => n + estimateTokens(l) + 1, 0)
  while (out.length > 1 && size > budget) {
    size -= estimateTokens(out[0]!) + 1
    out = out.slice(1)
  }
  return out
}

const block = (lines: readonly string[], heading: string) => (lines.length ? `\n\n${heading}\n${lines.join('\n')}` : '')

interface HookContext {
  threadId?: string
  resourceId?: string
}

/**
 * Transform hooks for `observationalMemory.hooks`.
 *
 * ```ts
 * new Memory({
 *   options: { observationalMemory: { model: 'google/gemini-2.5-flash', hooks: pinnedValues() } },
 * })
 * ```
 */
export function pinnedValues(options: PinnedValuesOptions = {}) {
  const o = withDefaults(options)
  // Each map only bridges a before-hook to its after-hook inside one cycle.
  const observed = new Map<string, string[]>()
  const reflected = new Map<string, string[]>()
  const id = (c: HookContext) => c.threadId ?? c.resourceId ?? ''

  return {
    beforeObservation(input: { messages: MessageLike[] } & HookContext): void {
      observed.set(id(input), extractPins(input.messages, o).map(p => p.line))
    },
    afterObservation(input: { observations: string } & HookContext): { observations: string } | undefined {
      const lines = mergeLines(observed.get(id(input)) ?? [], o)
      observed.delete(id(input))
      return lines.length ? { observations: input.observations + block(lines, o.heading) } : undefined
    },
    // The Reflector rewrites the whole log. Take the pinned lines out before it reads the
    // log (it cannot alter what it never sees, and it is not billed for them)...
    beforeReflection(input: { observations: string } & HookContext): { observations: string } | undefined {
      const { text, lines } = splitPinned(input.observations, o.heading)
      reflected.set(id(input), lines)
      return lines.length ? { observations: text } : undefined
    },
    // ...and put them back, merged into one block, after it has written the new log.
    afterReflection(input: { observations: string } & HookContext): { observations: string } | undefined {
      const carried = reflected.get(id(input)) ?? []
      reflected.delete(id(input))
      const { text, lines } = splitPinned(input.observations, o.heading)
      const all = mergeLines([...carried, ...lines], o)
      return all.length ? { observations: text + block(all, o.heading) } : undefined
    },
  }
}

// ---- Retention audit: which tool values has a memory log lost?

export interface AuditValue {
  toolName: string
  path: string
  value: string
  at?: Date
}

export interface RetentionAudit {
  /** Distinct values found in tool results. */
  total: number
  kept: number
  /** kept / total, or 1 when there was nothing to keep. */
  rate: number
  lost: AuditValue[]
}

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '')

/**
 * Checks an observation log against the tool results it was built from: every value the
 * extractor would pin is looked up in the log, ignoring case, spacing and punctuation.
 * Run it on the messages the Observer has been given (collect them in `beforeObservation`)
 * and the thread's current observations to see what compression dropped. Messages not yet
 * observed are still read in full by the agent, so leave them out. It makes no model calls.
 *
 * Booleans and values shorter than `minLength` (default 4) are left out: they match by chance.
 */
export function auditRetention(messages: readonly MessageLike[], observations: string, options: PinnedValuesOptions & { minLength?: number } = {}): RetentionAudit {
  const minLength = options.minLength ?? 4
  const haystack = squash(observations)
  const seen = new Set<string>()
  const lost: AuditValue[] = []
  let total = 0
  for (const pin of extractPins(messages, options)) {
    for (const [path, value] of pin.values) {
      // an address or a list is written as "a, b, c"; a log that keeps the first part
      // (the street line, the first ID) is counted as keeping it
      const needle = squash(value.split(', ')[0]!)
      if (needle.length < minLength || value === 'true' || value === 'false' || seen.has(needle)) continue
      seen.add(needle)
      total++
      if (!haystack.includes(needle)) lost.push({ toolName: pin.toolName, path, value, at: pin.at })
    }
  }
  const kept = total - lost.length
  return { total, kept, rate: total ? kept / total : 1, lost }
}
