// Offline check of the add-on's default extractor against a suite's threads: for each case
// with a checkable expected value, is that value among the lines it would pin, and how
// large is the pinned block? No model calls.
//   npx tsx scripts/pin-coverage.ts [--long | --tau]
import { readdirSync, readFileSync } from 'node:fs'
import { estimateTokenCount } from 'tokenx'
import { extractPins, mergeLines } from '../packages/pinned-values/src/index.js'
import { Case } from '../src/schema.js'
import { valuePresent } from '../src/scorers/exact.js'
import { messageText, sessionMessages } from '../src/seed.js'
import { suite } from '../src/suite.js'

const cases = readdirSync(suite.casesDir).filter(f => f.endsWith('.json')).sort().map(f => Case.parse(JSON.parse(readFileSync(`${suite.casesDir}/${f}`, 'utf8'))))
let checkable = 0, covered = 0
const sizes: number[] = [], threads: number[] = [], lineCounts: number[] = []
const missed: string[] = []
for (const c of cases) {
  const messages = (await sessionMessages(c)).flat()
  const lines = mergeLines(extractPins(messages).map(p => p.line))
  const text = lines.join('\n')
  sizes.push(estimateTokenCount(text))
  lineCounts.push(lines.length)
  threads.push(messages.reduce((n, m) => n + estimateTokenCount(messageText(m)), 0))
  const inThread = valuePresent(messages.map(messageText).join('\n'), c.expected)
  if (inThread !== true) continue
  checkable++
  if (valuePresent(text, c.expected)) covered++
  else missed.push(`${c.id} ${JSON.stringify(c.expected)}`)
}
const med = (a: number[]) => [...a].sort((x, y) => x - y)[a.length >> 1]
console.log(`${suite.name}: ${cases.length} cases; expected value pinned in ${covered} of ${checkable} checkable cases`)
console.log(`pinned block: median ${med(sizes)} tokens (${med(lineCounts)} lines) against a median thread of ${med(threads)} tokens; max ${Math.max(...sizes)}`)
if (missed.length) console.log('not pinned:\n  ' + missed.join('\n  '))
