// A small support agent with a memory you can inspect.
//
//   pnpm demo            http://localhost:4330
//
// A Mastra agent with three tools and Observational Memory, set to compress early so a short
// chat shows it happening. The page shows the chat, the agent's observation log, the pinned
// values the add-on carried, and an audit of which tool values are still in memory.
//
// Models: local Ollama by default (free). `pnpm demo --model anthropic/claude-haiku-5-5`
// (or DEMO_MODEL) runs a hosted model through Mastra's router; it needs ANTHROPIC_API_KEY
// in .env.
import { createServer } from 'node:http'
import { readFileSync, rmSync, mkdirSync } from 'node:fs'
import { Agent } from '@mastra/core/agent'
import { createTool } from '@mastra/core/tools'
import { LibSQLStore } from '@mastra/libsql'
import { Memory } from '@mastra/memory'
import { createOllama } from 'ollama-ai-provider-v2'
import { z } from 'zod'
import { type MessageLike, auditRetention, pinnedValues, splitPinned } from '../packages/pinned-values/src/index.js'
import { customers, orders } from './store.js'

try {
  process.loadEnvFile('.env')
} catch {}

const PORT = Number(process.env.PORT ?? 4330)
const flag = (name: string) => {
  const i = process.argv.indexOf(name)
  return i === -1 ? undefined : process.argv[i + 1]
}
const MODEL_ID = flag('--model') ?? process.env.DEMO_MODEL ?? ''
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? 'llama3.1:8b'
const ollama = createOllama({ baseURL: process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434/api' })
const model = () => (MODEL_ID ? MODEL_ID : ollama(OLLAMA_MODEL))
// The chat is public-facing once deployed: bound what one visitor can spend.
const MAX_MESSAGE_CHARS = 500
const MAX_TURNS = 40

// ---- tools over a tiny in-memory store
const fresh = () => ({ customers: structuredClone(customers), orders: structuredClone(orders) })
let db = fresh()

const tools = {
  findCustomer: createTool({
    id: 'findCustomer',
    description: 'Find a customer by email address. Returns their profile and order IDs.',
    inputSchema: z.object({ email: z.string() }),
    execute: async ({ email }) => db.customers.find(c => c.email.toLowerCase() === String(email).trim().toLowerCase()) ?? { error: 'No customer with that email.' },
  }),
  getOrder: createTool({
    id: 'getOrder',
    description: 'Look up an order by ID (for example ORD-4471): items, total, status, tracking number, shipping address.',
    inputSchema: z.object({ orderId: z.string() }),
    execute: async ({ orderId }) => db.orders.find(o => o.order_id === String(orderId).trim().toUpperCase()) ?? { error: 'No order with that ID.' },
  }),
  updateShippingAddress: createTool({
    id: 'updateShippingAddress',
    description: 'Change the shipping address of an order that has not shipped yet. Returns the updated order.',
    inputSchema: z.object({ orderId: z.string(), line1: z.string(), city: z.string(), state: z.string(), zip: z.string() }),
    execute: async ({ orderId, line1, city, state, zip }) => {
      const order = db.orders.find(o => o.order_id === String(orderId).trim().toUpperCase())
      if (!order) return { error: 'No order with that ID.' }
      if (order.status !== 'processing') return { error: `Order is ${order.status}; the address can no longer be changed.` }
      order.ship_to = { line1, city, state, zip }
      return order
    },
  }),
}

const INSTRUCTIONS = `You are a support agent for a small online electronics store.
Use the tools to look things up; never guess an order's details. Ask for the customer's email if you need to find their account.
Keep replies short and in plain text, with no markdown. When you give an ID, tracking number, amount or address, copy it exactly from the tool result or from your memory.
If something is not in a tool result or your memory, say you don't know.`

// ---- one conversation at a time: this is a demo, not a multi-tenant service
const stats = { observations: 0, reflections: 0 }
let session = 0
let turns = 0
let busy = false
let memory: Memory
let agent: Agent
let storage: LibSQLStore
// messages the Observer has been given so far: the audit covers these, not the recent
// messages the agent still reads in full
let observed: MessageLike[] = []
const RESOURCE = 'demo-visitor'
const thread = () => `demo-${session}`

async function reset() {
  session++
  turns = 0
  stats.observations = stats.reflections = 0
  observed = []
  db = fresh()
  mkdirSync('runs/demo', { recursive: true })
  const file = `runs/demo/${Date.now()}-${session}.db`
  storage = new LibSQLStore({ id: `demo-${session}`, url: `file:${file}` })
  const pins = pinnedValues()
  memory = new Memory({
    storage,
    options: {
      lastMessages: 40,
      observationalMemory: {
        model: model(),
        // far below the defaults (30,000 / 40,000) so a five-minute chat gets compressed
        observation: { messageTokens: 900, bufferTokens: false },
        reflection: { observationTokens: 1_200 },
        hooks: {
          ...pins,
          beforeObservation: input => {
            observed.push(...input.messages)
            pins.beforeObservation(input)
          },
          onObservationEnd: () => void stats.observations++,
          onReflectionEnd: () => void stats.reflections++,
        },
      },
    },
  })
  agent = new Agent({ id: 'support', name: 'support', instructions: INSTRUCTIONS, model: model(), tools, memory })
  await memory.createThread({ threadId: thread(), resourceId: RESOURCE, title: 'demo' })
}

async function memoryView() {
  const om = await memory.omEngine
  const log = (await om?.getObservations(thread(), RESOURCE)) ?? ''
  const { text: notes, lines: pinned } = splitPinned(log)
  // the audit is run twice: against the Observer's own notes, and against the whole log
  const strip = (a: ReturnType<typeof auditRetention>) => ({ total: a.total, kept: a.kept, lost: a.lost.map(l => ({ tool: l.toolName, path: l.path, value: l.value })) })
  return {
    notes, pinned, ...stats, turns,
    model: MODEL_ID || `ollama/${OLLAMA_MODEL}`,
    audit: { notesOnly: strip(auditRetention(observed, notes)), withPins: strip(auditRetention(observed, log)) },
  }
}

async function chat(message: string) {
  const res: any = await agent.generate(message, { memory: { thread: thread(), resource: RESOURCE }, maxSteps: 5 })
  // observe at the end of each turn; OM only acts once its threshold is crossed
  const om = await memory.omEngine
  await om?.observe({ threadId: thread(), resourceId: RESOURCE })
  const calls = (res.steps ?? []).flatMap((s: any) => s.toolCalls ?? []).map((t: any) => t.payload ?? t)
  return { reply: String(res.text ?? '').trim(), tools: calls.map((t: any) => ({ name: t.toolName, args: t.args })) }
}

// ---- http
const page = () => readFileSync(new URL('./public/index.html', import.meta.url), 'utf8')
const json = (res: import('node:http').ServerResponse, status: number, body: unknown) => {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' })
  res.end(JSON.stringify(body))
}
const body = (req: import('node:http').IncomingMessage) =>
  new Promise<any>((resolve, reject) => {
    let data = ''
    req.on('data', chunk => {
      data += chunk
      if (data.length > 4_000) reject(new Error('request too large'))
    })
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch {
        reject(new Error('invalid JSON'))
      }
    })
  })

await reset()
createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost')
    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'" })
      return res.end(page())
    }
    if (req.method === 'GET' && url.pathname === '/api/memory') return json(res, 200, await memoryView())
    if (req.method === 'POST' && url.pathname === '/api/reset') {
      if (busy) return json(res, 409, { error: 'The agent is still answering.' })
      await reset()
      return json(res, 200, await memoryView())
    }
    if (req.method === 'POST' && url.pathname === '/api/chat') {
      const { message } = await body(req)
      if (typeof message !== 'string' || !message.trim()) return json(res, 400, { error: 'Send a message.' })
      if (message.length > MAX_MESSAGE_CHARS) return json(res, 400, { error: `Keep messages under ${MAX_MESSAGE_CHARS} characters.` })
      if (busy) return json(res, 409, { error: 'The agent is still answering the last message.' })
      if (turns >= MAX_TURNS) return json(res, 429, { error: 'This demo conversation has reached its limit. Start a new one.' })
      busy = true
      try {
        turns++
        const out = await chat(message.trim())
        return json(res, 200, { ...out, memory: await memoryView() })
      } finally {
        busy = false
      }
    }
    json(res, 404, { error: 'Not found.' })
  } catch (e) {
    // details stay in the server log
    console.error(e)
    json(res, 500, { error: 'The agent could not answer. Check that the model is running, then try again.' })
  }
}).listen(PORT, () => console.log(`demo agent on http://localhost:${PORT} (${MODEL_ID || `ollama/${OLLAMA_MODEL}`})`))

process.on('exit', () => {
  try {
    rmSync('runs/demo', { recursive: true, force: true })
  } catch {}
})
