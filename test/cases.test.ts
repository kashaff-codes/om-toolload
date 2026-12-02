// Dataset integrity: the known answers really are in each thread, the abstention answers
// really are not, and the seeder replays the committed fixtures byte for byte.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { Case } from '../src/schema.js'
import { normalizeId, valuePresent } from '../src/scorers/exact.js'
import { messageText, sessionMessages } from '../src/seed.js'
import { loadFixture } from '../src/tools/index.js'
import { nearMiss } from '../src/tools/fixtures.js'

const cases = readdirSync('cases').filter(f => f.endsWith('.json')).map(f => Case.parse(JSON.parse(readFileSync(`cases/${f}`, 'utf8'))))
const threadText = (c: Case) =>
  c.sessions.flatMap(s => s.turns.map(t => (t.role === 'tool' ? JSON.stringify(t.args) + JSON.stringify(loadFixture(t.fixture!)) : t.text))).join('\n')

describe('case set', () => {
  it('has the pre-registered category counts', () => {
    const n = (cat: string) => cases.filter(c => c.category === cat).length
    expect(cases).toHaveLength(40)
    expect([n('exact_value'), n('multi_session'), n('knowledge_update'), n('temporal'), n('distractor'), n('abstention')]).toEqual([10, 8, 6, 6, 6, 4])
  })
  it('every thread has 4-6 sessions', () => {
    for (const c of cases) expect(c.sessions.length, c.id).toBeGreaterThanOrEqual(4)
    for (const c of cases) expect(c.sessions.length, c.id).toBeLessThanOrEqual(6)
  })
  it('every exact expected value appears in the thread', () => {
    for (const c of cases) {
      if (c.expected.type !== 'exact') continue
      expect(normalizeId(threadText(c)).includes(normalizeId(c.expected.value)), c.id).toBe(true)
    }
  })
  it('exact_value answers live in a tool output, and in chat only when the user restated them', () => {
    for (const c of cases.filter(x => x.category === 'exact_value' && x.expected.type === 'exact')) {
      const v = (c.expected as { value: string }).value
      const chat = c.sessions.flatMap(s => s.turns.filter(t => t.role !== 'tool').map(t => (t as { text: string }).text)).join('\n')
      expect(chat.includes(v), c.id).toBe(c.tags.userRepeated)
    }
  })
  it('date answers appear as delivered_at in a tool output', () => {
    for (const c of cases.filter(x => x.expected.type === 'date')) expect(threadText(c).includes(`"delivered_at":"${(c.expected as { value: string }).value}`), c.id).toBe(true)
  })
  it('near-miss distractor IDs exist in the thread for near-duplicate cases', () => {
    for (const c of cases.filter(x => x.category === 'distractor' && x.question.includes('ORD-'))) {
      const id = c.question.match(/ORD-\d{4}/)![0]
      expect(threadText(c).includes(nearMiss(id)), c.id).toBe(true)
    }
  })
  it('abstention cases contain no field that answers the question', () => {
    for (const c of cases.filter(x => x.category === 'abstention')) expect(/discount|gift|driver|warranty_reg|registration/i.test(threadText(c).replace(c.question, '')), c.id).toBe(false)
  })
})

describe('seeder', () => {
  it('replays byte-identical threads', async () => {
    const c = cases[0]!
    const a = await sessionMessages(c)
    const b = await sessionMessages(c)
    expect(JSON.stringify(a)).toBe(JSON.stringify(b))
  })
  it('stores tool calls the way a live turn does', async () => {
    const msgs = (await sessionMessages(cases[0]!)).flat()
    const asst = msgs.find(m => m.role === 'assistant')!
    const parts = (asst.content as any).parts
    expect(parts[0].type).toBe('tool-invocation')
    expect(parts[0].toolInvocation.state).toBe('result')
    expect(parts.at(-1).type).toBe('text')
    expect(messageText(asst)).toContain('->')
  })
})

// The tau suite's cases are built from recorded tau-bench conversations.
describe('tau cases', () => {
  const dir = 'cases-tau'
  const tau = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')).map(f => Case.parse(JSON.parse(readFileSync(`${dir}/${f}`, 'utf8')))) : []
  const text = (c: Case) => c.sessions.flatMap(s => s.turns.map(t => (t.role === 'tool' ? JSON.stringify(t.args) + JSON.stringify(t.result) : t.text))).join('\n')
  it('has 40 cases, each naming its source recordings', () => {
    expect(tau.length).toBe(40)
    for (const c of tau) expect(c.source?.sessions.length, c.id).toBe(c.sessions.length)
  })
  it('holds each expected value in the thread, and no session ends on a tool result', () => {
    for (const c of tau) {
      if (c.expected.type === 'exact' || c.expected.type === 'number') expect(valuePresent(text(c), c.expected), c.id).toBe(true)
      for (const s of c.sessions) expect(s.turns.at(-1)!.role, c.id).not.toBe('tool')
    }
  })
  it('asks abstention cases about an order that was never opened', () => {
    for (const c of tau.filter(c => c.expected.type === 'abstain')) {
      const id = c.question.match(/#W\d+/)![0]
      const opened = c.sessions.flatMap(s => s.turns).some(t => t.role === 'tool' && (t.result as any)?.order_id === id)
      expect(opened, c.id).toBe(false)
    }
  })
})
