import { describe, expect, it } from 'vitest'
import { DEFAULT_HEADING, auditRetention, extractPins, isPinnedByDefault, mergeLines, pinnedValues, splitPinned, toolCalls } from '../src/index.js'

const msg = (toolName: string, args: unknown, result: unknown, at = '2026-03-04T15:00:00.000Z') => ({
  createdAt: new Date(at),
  content: { format: 2, parts: [{ type: 'tool-invocation', toolInvocation: { state: 'result', toolCallId: 'c1', toolName, args, result } }, { type: 'text', text: 'ok' }] },
})

const order = {
  order_id: '#W2378156',
  user_id: 'yusuf_rossi_9620',
  address: { address1: '763 Broadway', address2: 'Suite 135', city: 'Philadelphia', country: 'USA', state: 'PA', zip: '19122' },
  items: [{ name: 'Mechanical Keyboard', product_id: '1656367028', item_id: '1151293680', price: 272.33, options: { 'switch type': 'linear', backlight: 'RGB' } }],
  fulfillments: [{ tracking_id: ['843053632392'], item_ids: ['1151293680'] }],
  status: 'delivered',
  payment_history: [{ transaction_type: 'payment', amount: 272.33, payment_method_id: 'credit_card_9513926' }],
  api_token: 'do-not-copy',
  notes: 'x'.repeat(300),
}

describe('default field rule', () => {
  it('pins identifiers, money, status, contact details and dates', () => {
    for (const k of ['order_id', 'orderId', 'tracking_number', 'trackingId', 'total', 'refund_amount', 'status', 'email', 'placed_at', 'deliveredAt', 'zip', 'sku'])
      expect(isPinnedByDefault(k), k).toBe(true)
  })
  it('leaves prose and flags alone', () => {
    for (const k of ['description', 'notes', 'available', 'options', 'message', 'format']) expect(isPinnedByDefault(k), k).toBe(false)
  })
})

describe('extractPins', () => {
  const [pin] = extractPins([msg('get_order_details', { order_id: '#W2378156' }, order)])
  it('copies values verbatim, with nested paths', () => {
    const v = Object.fromEntries(pin!.values)
    expect(v.order_id).toBe('#W2378156')
    expect(v['fulfillments[0].tracking_id']).toBe('843053632392')
    expect(v['payment_history[0].amount']).toBe('272.33')
    expect(v['items[0].price']).toBe('272.33')
  })
  it('writes an address as one value', () => {
    expect(Object.fromEntries(pin!.values).address).toBe('763 Broadway, Suite 135, Philadelphia, PA, 19122, USA')
  })
  it('never copies secrets or long prose', () => {
    expect(pin!.line).not.toContain('do-not-copy')
    expect(pin!.line).not.toContain('xxxx')
  })
  it('dates the line and names the call', () => {
    expect(pin!.line.startsWith('- [2026-03-04] get_order_details(#W2378156): order_id=#W2378156')).toBe(true)
  })
  it('reads a result that is a JSON string', () => {
    const [p] = extractPins([msg('get_order_details', {}, JSON.stringify(order))])
    expect(Object.fromEntries(p!.values).status).toBe('delivered')
  })
  it('pins nothing from a plain-text or failed result', () => {
    expect(extractPins([msg('find_user', {}, 'Error: user not found')])).toEqual([])
  })
  it('honours tools, fields, skip and extract', () => {
    expect(extractPins([msg('a', {}, order)], { tools: ['b'] })).toEqual([])
    expect(extractPins([msg('a', {}, order)], { fields: ['status'] })[0]!.values).toEqual([['status', 'delivered']])
    expect(extractPins([msg('a', {}, order)], { skip: ['items', /^payment/] })[0]!.line).not.toContain('price')
    expect(extractPins([msg('a', {}, order)], { extract: c => ({ id: (c.result as typeof order).order_id }) })[0]!.values).toEqual([['id', '#W2378156']])
    expect(extractPins([msg('a', {}, order)], { extract: () => null })).toEqual([])
  })
  it('caps what one call can pin', () => {
    const big = { rows: Array.from({ length: 50 }, (_, i) => ({ id: `R-${i}`, total: i })) }
    expect(extractPins([msg('list', {}, big)])[0]!.values.length).toBe(6) // 3 rows x 2 fields
    expect(extractPins([msg('list', {}, big)], { maxItems: 50 })[0]!.values.length).toBe(24)
  })
  it('keeps top-level fields when the cap cuts, and groups nested values', () => {
    const wide = { items: Array.from({ length: 3 }, (_, i) => ({ item_id: `I-${i}`, price: i + 1 })), order_id: 'ORD-9', status: 'pending' }
    const [p] = extractPins([msg('get', {}, wide)], { maxValuesPerCall: 4 })
    expect(p!.values.map(v => v[0])).toEqual(['order_id', 'status', 'items[0].item_id', 'items[0].price'])
    expect(p!.line).toContain('order_id=ORD-9; status=pending; items[0]{item_id=I-0, price=1}')
  })
  it('skips operational metadata by default', () => {
    const noisy = { order_id: 'ORD-1', audit_log: [{ request_id: 'req_1', at: '2026-01-01' }], _meta: { request_id: 'req_2' }, inventory_snapshot: [{ sku: 'X' }] }
    expect(extractPins([msg('a', {}, noisy)])[0]!.values).toEqual([['order_id', 'ORD-1']])
    expect(extractPins([msg('a', {}, noisy)], { skip: [] })[0]!.line).toContain('req_1')
  })
  it('ignores calls that have not finished', () => {
    const m = { content: { parts: [{ type: 'tool-invocation', toolInvocation: { state: 'call', toolName: 'x', args: {} } }] } }
    expect(toolCalls([m])).toEqual([])
  })
})

describe('splitPinned and mergeLines', () => {
  it('round-trips a log with two pinned blocks', () => {
    const log = `Day 1 notes\n\n${DEFAULT_HEADING}\n- a(1): id=1\n- b(2): id=2\n\nDay 2 notes\n\n${DEFAULT_HEADING}\n- c(3): id=3`
    const { text, lines } = splitPinned(log)
    expect(text).toBe('Day 1 notes\n\nDay 2 notes')
    expect(lines).toEqual(['- a(1): id=1', '- b(2): id=2', '- c(3): id=3'])
  })
  it('keeps the newest position of a repeated line, ignoring its date', () => {
    expect(mergeLines(['- [2026-01-01] a(1): s=x', '- b(2): s=y', '- [2026-02-01] a(1): s=x'])).toEqual(['- b(2): s=y', '- [2026-02-01] a(1): s=x'])
  })
  it('keeps history by default and only the latest per call with latestOnly', () => {
    const lines = ['- a(1): status=pending', '- a(1): status=shipped']
    expect(mergeLines(lines)).toEqual(lines)
    expect(mergeLines(lines, { latestOnly: true })).toEqual(['- a(1): status=shipped'])
  })
  it('drops the oldest lines past the token budget', () => {
    const lines = Array.from({ length: 10 }, (_, i) => `- a(${i}): id=${'9'.repeat(27)}`) // about 13 tokens each
    const kept = mergeLines(lines, { maxTokens: 50 })
    expect(kept.length).toBe(3)
    expect(kept.at(-1)).toBe(lines.at(-1))
  })
  it('drops the oldest lines past maxLines', () => {
    expect(mergeLines(['- a: x=1', '- b: x=2', '- c: x=3'], { maxLines: 2 })).toEqual(['- b: x=2', '- c: x=3'])
  })
})

describe('hooks', () => {
  it('appends a pinned block after an observation', () => {
    const h = pinnedValues()
    h.beforeObservation({ messages: [msg('get_order_details', { order_id: '#W2378156' }, order)], threadId: 't' })
    const out = h.afterObservation({ observations: 'The customer asked about a keyboard.', threadId: 't' })!
    expect(out.observations).toContain('The customer asked about a keyboard.')
    expect(out.observations).toContain('fulfillments[0]{tracking_id=843053632392, item_ids=1151293680}')
  })
  it('leaves an observation alone when no tool ran', () => {
    const h = pinnedValues()
    h.beforeObservation({ messages: [{ content: { parts: [{ type: 'text', text: 'hi' }] } }], threadId: 't' })
    expect(h.afterObservation({ observations: 'Greeting.', threadId: 't' })).toBeUndefined()
  })
  it('hides pins from the Reflector and restores them, even if it writes its own', () => {
    const h = pinnedValues()
    const log = `Old notes, long.\n\n${DEFAULT_HEADING}\n- a(1): tracking_id=843053632392\n\nMore notes.\n\n${DEFAULT_HEADING}\n- b(2): total=272.33`
    const seen = h.beforeReflection({ observations: log, threadId: 't' })!
    expect(seen.observations).not.toContain('843053632392')
    // a Reflector that drops everything and invents a block of its own
    const out = h.afterReflection({ observations: `Short summary.\n\n${DEFAULT_HEADING}\n- a(1): tracking_id=843053632392`, threadId: 't' })!
    expect(out.observations).toBe(`Short summary.\n\n${DEFAULT_HEADING}\n- b(2): total=272.33\n- a(1): tracking_id=843053632392`)
  })
  it('needs no state between processes: a fresh instance carries pins through a reflection', () => {
    const first = pinnedValues()
    first.beforeObservation({ messages: [msg('get_order_details', {}, order)], threadId: 't' })
    const stored = first.afterObservation({ observations: 'Notes.', threadId: 't' })!.observations
    const second = pinnedValues() // e.g. after a restart
    second.beforeReflection({ observations: stored, threadId: 't' })
    const out = second.afterReflection({ observations: 'Rewritten.', threadId: 't' })!
    expect(out.observations).toContain('843053632392')
  })
  it('keeps threads apart', () => {
    const h = pinnedValues()
    h.beforeObservation({ messages: [msg('a', {}, { order_id: 'ORD-1' })], threadId: 't1' })
    h.beforeObservation({ messages: [msg('a', {}, { order_id: 'ORD-2' })], threadId: 't2' })
    expect(h.afterObservation({ observations: '', threadId: 't1' })!.observations).not.toContain('ORD-2')
  })
})

describe('auditRetention', () => {
  const messages = [msg('get_order_details', { order_id: '#W2378156' }, order)]
  it('reports the values a log dropped', () => {
    const log = 'Yusuf has order W2378156 (delivered), a mechanical keyboard for $272.33, shipped to 763 Broadway.'
    const audit = auditRetention(messages, log)
    expect(audit.lost.map(l => l.value)).toContain('843053632392')
    expect(audit.lost.map(l => l.path)).not.toContain('address')
    expect(audit.lost.map(l => l.value)).not.toContain('272.33')
    expect(audit.kept + audit.lost.length).toBe(audit.total)
  })
  it('is 100% for a log carrying the pinned block', () => {
    const h = pinnedValues()
    h.beforeObservation({ messages, threadId: 't' })
    const log = h.afterObservation({ observations: 'Notes.', threadId: 't' })!.observations
    expect(auditRetention(messages, log).rate).toBe(1)
  })
})
