// Builds the tau suite: 40 long threads made of recorded tau-bench retail conversations
// (https://github.com/sierra-research/tau-bench, MIT), with a question about an exact value
// from one conversation's tool results.
//
// Nothing in a thread is written here. Each session is one recorded gpt-4o run of a
// tau-bench task: the simulated customer's messages, the agent's replies and tool calls, and
// the tool results from tau-bench's database, unedited apart from three mechanical changes
// (the "###STOP###" end marker is removed, `think` calls are dropped, JSON results are
// parsed). Only the question, the expected value and the order of sessions come from this
// script, and the expected value is read from a tool result, never typed.
//
// A thread is one agent's queue: every session is a different customer.
//
//   git clone https://github.com/sierra-research/tau-bench data/tau-bench
//   git -C data/tau-bench checkout 59a200c6d575d595120f1cb70fea53cef0632f6b
//   pnpm build:cases:tau
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { estimateTokenCount } from 'tokenx'
import { Case, type Category, type Expected, type Turn } from '../src/schema.js'
import { normalizeId, valuePresent } from '../src/scorers/exact.js'

const SRC = 'data/tau-bench'
const COMMIT = '59a200c'
const OUT = 'cases-tau'
const SEED = 20261203
const TARGET_TOKENS = 46_000
const MAX_SESSION_TOKENS = 9_000

// ---- seeded RNG (mulberry32)
let state = SEED
const rng = () => {
  state |= 0
  state = (state + 0x6d2b79f5) | 0
  let t = Math.imul(state ^ (state >>> 15), 1 | state)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const shuffle = <T>(a: T[]): T[] => {
  const out = [...a]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

// ---- recorded trajectories -> sessions
interface Call { name: string; args: Record<string, unknown>; result: unknown }
interface Session { key: string; taskId: number; trial: number; userId: string; turns: Turn[]; calls: Call[]; tokens: number; text: string; all: string }

const parse = (s: string): unknown => {
  const t = s.trim()
  if (!t.startsWith('{') && !t.startsWith('[')) return s
  try {
    return JSON.parse(t)
  } catch {
    return s
  }
}
const turnText = (t: Turn) => (t.role === 'tool' ? `${t.name}(${JSON.stringify(t.args)}) -> ${JSON.stringify(t.result)}` : t.text)

function toSession(rec: any): Session | null {
  const turns: Turn[] = []
  const calls: Call[] = []
  const open = new Map<string, { name: string; args: Record<string, unknown> }>()
  let pending = 0
  for (const m of rec.traj.slice(1)) {
    if (m.role === 'user') {
      const text = String(m.content ?? '').replace('###STOP###', '').trim()
      if (text) turns.push({ role: 'user', text })
    } else if (m.role === 'assistant') {
      const text = String(m.content ?? '').trim()
      if (text) {
        turns.push({ role: 'assistant', text })
        pending = 0
      }
      for (const c of m.tool_calls ?? []) open.set(c.id, { name: c.function.name, args: JSON.parse(c.function.arguments) })
    } else if (m.role === 'tool') {
      const call = open.get(m.tool_call_id)
      if (!call || call.name === 'think') continue
      const result = parse(String(m.content ?? ''))
      turns.push({ role: 'tool', name: call.name, args: call.args, result })
      calls.push({ ...call, result })
      pending++
    }
  }
  // the seeder attaches tool results to the assistant reply that follows them
  if (pending || !turns.length) return null
  const text = turns.filter(t => t.role !== 'tool').map(turnText).join('\n')
  const all = turns.map(turnText).join('\n')
  return { key: `task-${rec.task_id}/trial-${rec.trial}`, taskId: rec.task_id, trial: rec.trial, userId: rec.info.task.user_id, turns, calls, tokens: turns.reduce((n, t) => n + estimateTokenCount(turnText(t)), 0), text, all }
}

const records: any[] = JSON.parse(readFileSync(`${SRC}/historical_trajectories/gpt-4o-retail.json`, 'utf8'))
const orders: Record<string, any> = JSON.parse(readFileSync(`${SRC}/tau_bench/envs/retail/data/orders.json`, 'utf8'))

// one recording per task: the first trial that solved it, else the first trial
const byTask = new Map<number, any[]>()
for (const r of records) byTask.set(r.task_id, [...(byTask.get(r.task_id) ?? []), r])
const pool: Session[] = []
for (const [, trials] of [...byTask].sort((a, b) => a[0] - b[0])) {
  const ordered = [...trials].sort((a, b) => a.trial - b.trial)
  for (const rec of [...ordered.filter(r => r.reward === 1), ...ordered.filter(r => r.reward !== 1)]) {
    const s = toSession(rec)
    if (s && s.tokens <= MAX_SESSION_TOKENS) {
      pool.push(s)
      break
    }
  }
}

// ---- questions, each read from tool results
interface Candidate {
  kind: string
  category: Category
  session: Session
  second?: Session
  question: string
  expected: Expected
  distractors: string[]
  updateSource?: 'tool'
  // strings that must not appear in any other session of the thread
  unique: string[]
}

const isOrder = (r: unknown): r is any => !!r && typeof r === 'object' && typeof (r as any).order_id === 'string' && Array.isArray((r as any).items)
const isUser = (r: unknown): r is any => !!r && typeof r === 'object' && !!(r as any).name?.first_name && !!(r as any).address
const MUTATIONS = ['cancel_pending_order', 'exchange_delivered_order_items', 'return_delivered_order_items', 'modify_pending_order_items', 'modify_pending_order_address', 'modify_pending_order_payment']
const money = (n: number) => `$${n.toFixed(2)}`

function candidates(s: Session): Candidate[] {
  const out: Candidate[] = []
  const lookups = new Map<string, any>() // order id -> first get_order_details result
  for (const c of s.calls) if (c.name === 'get_order_details' && isOrder(c.result) && !lookups.has(c.result.order_id)) lookups.set(c.result.order_id, c.result)
  const mutated = new Set(s.calls.filter(c => MUTATIONS.includes(c.name)).map(c => String(c.args.order_id)))
  const users = s.calls.filter(c => (c.name === 'get_user_details' || c.name === 'modify_user_address') && isUser(c.result)).map(c => c.result as any)
  const firstUser = users[0]
  const trackings = [...lookups.values()].map(o => o.fulfillments?.[0]?.tracking_id?.[0]).filter(Boolean) as string[]

  for (const [id, o] of lookups) {
    const tracking: string | undefined = o.fulfillments?.[0]?.tracking_id?.[0]
    if (tracking && o.fulfillments.length === 1 && o.fulfillments[0].tracking_id.length === 1) {
      const others = trackings.filter(t => t !== tracking)
      out.push({ kind: 'tracking', category: others.length >= 2 ? 'distractor' : 'exact_value', session: s, question: `What is the tracking number on order ${id}?`, expected: { type: 'exact', value: tracking }, distractors: others, unique: [id] })
    }
    if (mutated.has(id)) continue
    const payments = (o.payment_history ?? []).filter((p: any) => p.transaction_type === 'payment')
    if (payments.length === 1 && o.payment_history.length === 1)
      out.push({ kind: 'amount', category: 'exact_value', session: s, question: `How much was the payment on order ${id}?`, expected: { type: 'number', value: payments[0].amount }, distractors: [], unique: [id] })
    const names = o.items.map((i: any) => i.name)
    const item = o.items.find((i: any) => names.filter((n: string) => n === i.name).length === 1 && o.items.length >= 2)
    if (item)
      out.push({ kind: 'item_price', category: 'exact_value', session: s, question: `What was the price of the ${item.name} in order ${id}?`, expected: { type: 'number', value: item.price }, distractors: o.items.filter((i: any) => i !== item).map((i: any) => money(i.price)), unique: [id] })
    if (firstUser && o.address?.address1 && normalizeId(o.address.address1) !== normalizeId(firstUser.address.address1))
      out.push({ kind: 'order_address', category: 'distractor', session: s, question: `What street address is order ${id} being shipped to?`, expected: { type: 'exact', value: o.address.address1 }, distractors: [firstUser.address.address1], unique: [id] })
  }

  if (firstUser?.email && !s.calls.some(c => c.name === 'modify_user_address')) {
    const name = `${firstUser.name.first_name} ${firstUser.name.last_name}`
    // the question names the customer, so the conversation must too
    if (s.text.includes(name)) out.push({ kind: 'email', category: 'exact_value', session: s, question: `What email address is on file for the customer ${name}?`, expected: { type: 'exact', value: firstUser.email }, distractors: [], unique: [name] })
  }

  // knowledge updates: the first and the last tool result for the same record disagree
  for (const [id, before] of lookups) {
    const after = [...s.calls].reverse().find(c => isOrder(c.result) && c.result.order_id === id)!.result as any
    if (after === before) continue
    if (normalizeId(after.address.address1) !== normalizeId(before.address.address1))
      out.push({ kind: 'update_order_address', category: 'knowledge_update', session: s, question: `What street address is order ${id} being shipped to now?`, expected: { type: 'exact', value: after.address.address1 }, distractors: [before.address.address1], updateSource: 'tool', unique: [id] })
    for (const item of after.items) {
      const old = before.items.filter((i: any) => i.name === item.name)
      const now = after.items.filter((i: any) => i.name === item.name)
      if (old.length === 1 && now.length === 1 && Math.abs(old[0].price - item.price) > 0.5)
        out.push({ kind: 'update_item_price', category: 'knowledge_update', session: s, question: `After the change to order ${id}, what is the price of the ${item.name} in it?`, expected: { type: 'number', value: item.price }, distractors: [money(old[0].price)], updateSource: 'tool', unique: [id] })
    }
  }
  if (users.length >= 2) {
    const before = users[0], after = users[users.length - 1]
    if (normalizeId(after.address.address1) !== normalizeId(before.address.address1)) {
      const name = `${after.name.first_name} ${after.name.last_name}`
      if (s.text.includes(name)) out.push({ kind: 'update_user_address', category: 'knowledge_update', session: s, question: `What street address is now on file for the customer ${name}?`, expected: { type: 'exact', value: after.address.address1 }, distractors: [before.address.address1], updateSource: 'tool', unique: [name] })
    }
  }
  return out
}

const all = shuffle(pool.flatMap(candidates))
const ofKind = (kind: string, category?: Category) => all.filter(c => c.kind === kind && (!category || c.category === category))

// ---- the 40 cases: [id prefix, how to pick, count]
const usedTasks = new Set<number>()
const take = (list: Candidate[], n: number, label: string): Candidate[] => {
  const got: Candidate[] = []
  for (const c of list) {
    if (got.length === n) break
    if (usedTasks.has(c.session.taskId)) continue
    usedTasks.add(c.session.taskId)
    got.push(c)
  }
  if (got.length < n) throw new Error(`only ${got.length} of ${n} candidates for ${label}`)
  return got
}

const plan: { prefix: string; picks: Candidate[] }[] = []
// scarce kinds first, so plentiful ones do not use up their tasks
const updates = [...take(ofKind('update_order_address'), 3, 'update_order_address'), ...take(ofKind('update_user_address'), 2, 'update_user_address'), ...take(ofKind('update_item_price'), 3, 'update_item_price')]
const distractors = [...take(ofKind('order_address'), 3, 'order_address'), ...take(ofKind('tracking', 'distractor'), 5, 'tracking among several')]
const exact = [...take(ofKind('tracking', 'exact_value'), 6, 'tracking'), ...take(ofKind('amount'), 4, 'amount'), ...take(ofKind('item_price'), 4, 'item_price'), ...take(ofKind('email'), 2, 'email')]
const multiSingles = take(ofKind('amount'), 8, 'multi')
const multi: Candidate[] = []
for (let i = 0; i < 8; i += 2) {
  const [a, b] = [multiSingles[i]!, multiSingles[i + 1]!]
  const [av, bv] = [(a.expected as any).value as number, (b.expected as any).value as number]
  if (Math.abs(av - bv) < 1) throw new Error('multi pair too close')
  const [aid, bid] = [a.unique[0]!, b.unique[0]!]
  multi.push({ kind: 'multi_amount', category: 'multi_session', session: a.session, second: b.session, question: `Which order had the larger payment, ${aid} or ${bid}?`, expected: { type: 'choice', value: av > bv ? aid : bid, options: [aid, bid] }, distractors: [], unique: [aid, bid] })
}
plan.push({ prefix: 'exact', picks: exact }, { prefix: 'multi', picks: multi }, { prefix: 'update', picks: updates }, { prefix: 'distractor', picks: distractors })

// ---- threads
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const POSITIONS = ['early', 'mid', 'last', 'mid', 'early'] as const
const at = (start: string, k: number) => new Date(new Date(start).getTime() + Math.floor(k / 4) * 864e5 + (k % 4) * 2 * 36e5).toISOString()
let caseNo = 0
const stats: { id: string; tokens: number; sessions: number; calls: number }[] = []

function fillers(keys: Session[], target: number): Session[] {
  const users = new Set(keys.map(k => k.userId))
  const out: Session[] = []
  let tokens = keys.reduce((n, k) => n + k.tokens, 0)
  for (const s of shuffle(pool)) {
    if (tokens >= target) break
    if (users.has(s.userId)) continue
    users.add(s.userId)
    out.push(s)
    tokens += s.tokens
  }
  return out
}

function write(id: string, category: Category, ordered: Session[], keyIdx: number | null, c: Omit<Candidate, 'session' | 'kind' | 'category'>) {
  const start = new Date(new Date('2026-03-02T09:00:00.000Z').getTime() + (caseNo % 9) * 864e5).toISOString()
  const thread = ordered.map(s => s.all).join('\n')
  const text = ordered.map(s => s.text).join('\n')
  // each thing the question names must point at one session only
  for (const u of c.unique) {
    const where = ordered.flatMap((s, i) => (s.all.includes(u) ? [i] : []))
    if (where.length !== 1) throw new Error(`${id}: "${u}" appears in sessions [${where.join(', ')}]`)
  }
  if (c.expected.type !== 'abstain' && c.expected.type !== 'choice' && valuePresent(thread, c.expected) !== true) throw new Error(`${id}: expected value is not in the thread`)
  const parsed = Case.parse({
    id, category,
    tags: {
      outputSize: 'large',
      position: keyIdx !== null && keyIdx === ordered.length - 1 ? 'post_reflection' : 'pre_reflection',
      // the value also appears in what the customer or the agent wrote, not only in a tool result
      userRepeated: c.expected.type === 'abstain' || c.expected.type === 'choice' ? false : valuePresent(text, c.expected) === true,
      ...(c.updateSource ? { updateSource: c.updateSource } : {}),
    },
    sessions: ordered.map((s, k) => ({ at: at(start, k), turns: s.turns })),
    question: c.question, expected: c.expected, distractors: c.distractors,
    abstainIsCorrect: c.expected.type === 'abstain',
    source: { dataset: `sierra-research/tau-bench@${COMMIT} historical_trajectories/gpt-4o-retail.json`, sessions: ordered.map(s => s.key) },
  })
  writeFileSync(`${OUT}/${id}.json`, JSON.stringify(parsed) + '\n')
  stats.push({ id, tokens: ordered.reduce((n, s) => n + s.tokens, 0), sessions: ordered.length, calls: ordered.reduce((n, s) => n + s.calls.length, 0) })
  caseNo++
}

for (const { prefix, picks } of plan) {
  for (const [i, c] of picks.entries()) {
    const id = `${prefix}-${String(i + 1).padStart(3, '0')}`
    const keys = c.second ? [c.session, c.second] : [c.session]
    const rest = fillers(keys, TARGET_TOKENS)
    const pos = POSITIONS[caseNo % POSITIONS.length]!
    const ordered = [...rest]
    const where = pos === 'early' ? Math.min(1, rest.length) : pos === 'mid' ? Math.floor(rest.length / 2) : rest.length
    ordered.splice(where, 0, c.session)
    // a second key session goes three sessions before the end, away from the first
    if (c.second) ordered.splice(pos === 'last' ? 2 : ordered.length - 3, 0, c.second)
    write(id, c.category, ordered, ordered.indexOf(c.session), c)
  }
}

// abstention: an order that was never looked up. Two whose ID appears nowhere in the thread,
// two whose ID is listed on a customer's profile in the thread but was never opened.
for (let i = 0; i < 4; i++) {
  const id = `abstain-${String(i + 1).padStart(3, '0')}`
  const ordered = fillers([], TARGET_TOKENS)
  const thread = ordered.map(s => s.all).join('\n')
  let orderId: string | undefined
  if (i < 2) {
    orderId = shuffle(Object.keys(orders)).find(o => !thread.includes(o) && orders[o].fulfillments.length)
  } else {
    const opened = new Set(ordered.flatMap(s => s.calls).filter(c => isOrder(c.result)).map(c => (c.result as any).order_id))
    const said = ordered.map(s => s.text).join('\n')
    const listed = ordered.flatMap(s => s.calls).filter(c => isUser(c.result)).flatMap(c => (c.result as any).orders as string[])
    orderId = shuffle([...new Set(listed)]).find(o => !opened.has(o) && !said.includes(o) && thread.split(o).length - 1 === 1)
  }
  if (!orderId) throw new Error(`${id}: no order to ask about`)
  write(id, 'abstention', ordered, null, { question: `What is the tracking number on order ${orderId}?`, expected: { type: 'abstain' }, distractors: [], unique: [] })
}

const sorted = (k: 'tokens' | 'sessions' | 'calls') => stats.map(s => s[k]).sort((a, b) => a - b)
const range = (k: 'tokens' | 'sessions' | 'calls') => `${sorted(k)[0]}-${sorted(k).at(-1)} (median ${sorted(k)[stats.length >> 1]})`
console.log(`${pool.length} recorded sessions in the pool, ${all.length} candidate questions`)
console.log(`wrote ${stats.length} cases to ${OUT}/: tokens ${range('tokens')}, sessions ${range('sessions')}, tool calls ${range('calls')}`)
