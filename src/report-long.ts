// Report for the long suite (PREREGISTRATION-LONG.md): results/long/report.md,
// results/long/summary.json, and the README section between the report-long markers.
//   pnpm report:long                 latest run id in results/long/ledger.jsonl
//   pnpm report:long --run <id>      a specific run id
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { ALL_CONDITIONS, BASELINE_CONDITIONS, BASELINE_LABELS, CONDITION_LABELS, type ConditionId, OM_DEFAULTS, OM_FREQUENT } from './conditions.js'
import { PRICES, hostedId } from './models.js'
import { Case, type Category, type Label, LedgerRow } from './schema.js'
import { bootstrapMean, mcnemar, mean, median, pairedBootstrap, sd } from './stats.js'
import { suite } from './suite.js'

const { values: args } = parseArgs({ options: { run: { type: 'string' }, ledger: { type: 'string' }, long: { type: 'boolean', default: false }, tau: { type: 'boolean', default: false } } })
if (suite.name === 'v1') throw new Error('run with --long or --tau (pnpm report:long, pnpm report:tau)')
const TITLE = suite.name === 'tau' ? 'tau-bench suite' : 'Long suite'
const DIR = suite.resultsDir
const jsonl = (f: string) => (existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [])

const all = jsonl(args.ledger ?? `${DIR}/ledger.jsonl`).map(r => LedgerRow.parse(r))
const runId = args.run ?? all.map(r => r.runId).sort().at(-1)!
const errors = jsonl(`${DIR}/errors.jsonl`).filter(e => e.runId === runId)
// baselines (src/run-baselines.ts) are stored as conditions C8 and C9 of the same run
const LABELS: Record<string, string> = { ...CONDITION_LABELS, ...BASELINE_LABELS }
const conds = ([...ALL_CONDITIONS, ...BASELINE_CONDITIONS] as ConditionId[]).filter(k => all.some(r => r.runId === runId && r.condition === k))
const cases = new Map([...new Set(all.map(r => r.caseId))].map(id => [id, Case.parse(JSON.parse(readFileSync(`${suite.casesDir}/${id}.json`, 'utf8')))]))

// A case run that failed twice is dropped from every condition of that run. A run counts
// only if every other case has every condition; a run cut short by the spend cap does not.
let rows = all.filter(r => r.runId === runId && !errors.some(e => e.run === r.run && e.caseId === r.caseId))
const allRuns = [...new Set(rows.map(r => r.run))].sort()
const complete = allRuns.filter(run => [...cases.keys()].every(id => errors.some(e => e.run === run && e.caseId === id) || conds.every(k => rows.some(r => r.run === run && r.caseId === id && r.condition === k))))
const incomplete = allRuns.filter(run => !complete.includes(run))
rows = rows.filter(r => complete.includes(r.run))

const audit = existsSync('results/audit.json') ? JSON.parse(readFileSync('results/audit.json', 'utf8')) : null
const primary: 'exact' | 'judge' = audit?.primaryScorer ?? 'exact'
const label = (r: LedgerRow): Label => (primary === 'judge' ? r.judgeLabel ?? r.exactLabel : r.exactLabel)
const kRows = (k: ConditionId) => rows.filter(r => r.condition === k)
const ids = [...new Set(rows.map(r => r.caseId))].sort()
// a case's score under a condition: the mean over its runs
const perCase = (k: ConditionId, what: Label = 'correct', caseIds = ids) =>
  caseIds.map(id => mean(rows.filter(r => r.condition === k && r.caseId === id).map(r => (label(r) === what ? 1 : 0))))
const runAcc = (k: ConditionId) => complete.map(run => mean(rows.filter(r => r.condition === k && r.run === run).map(r => (label(r) === 'correct' ? 1 : 0))))

const pct = (x: number) => (Number.isNaN(x) ? 'n/a' : `${(x * 100).toFixed(0)}%`)
const ci = (c: { point: number; lo: number; hi: number }) => `${pct(c.point)} [${pct(c.lo)}, ${pct(c.hi)}]`
const signed = (c: { point: number; lo: number; hi: number }) => {
  const f = (x: number) => `${x >= 0 ? '+' : ''}${(x * 100).toFixed(0)}`
  return `${f(c.point)} pts [${f(c.lo)}, ${f(c.hi)}]`
}
const num = (x: number) => (Number.isNaN(x) ? 'n/a' : Math.round(x).toLocaleString('en-US'))
const pval = (p: number) => (p < 0.001 ? '< 0.001' : p.toFixed(3))
const of = (xs: boolean[]) => (xs.length ? `${xs.filter(Boolean).length} of ${xs.length}` : 'n/a')
const name = (k: ConditionId) => `${k} ${LABELS[k]}`
const om = conds.filter(k => ['C4', 'C5', 'C6', 'C7', 'C10'].includes(k))
const price = (model: string) => PRICES[hostedId(model) ?? ''] ?? { input: 0, output: 0 }

const out: string[] = []
const summary: Record<string, unknown> = { runId, primaryScorer: primary, runs: complete, incompleteRuns: incomplete, cases: ids.length, versions: rows[0]?.versions }

// ---- main table ----
const tokens = [...new Set(rows.map(r => r.threadTokens))]
out.push(`### ${TITLE} (${ids.length} cases, ${complete.length} run${complete.length === 1 ? '' : 's'}, scored by the ${primary} scorer)\n`)
out.push(`Threads of ${num(Math.min(...tokens))}-${num(Math.max(...tokens))} tokens (tokenx) and ${Math.min(...rows.map(r => r.sessionCount ?? 0))}-${Math.max(...rows.map(r => r.sessionCount ?? 0))} sessions. Agent ${rows[0]?.versions.actor}, Observer and Reflector ${rows[0]?.versions.observer}. C4 and C6 use OM's default thresholds (${num(OM_DEFAULTS.messageTokens)} / ${num(OM_DEFAULTS.observationTokens)}); C7 and C5 compress far more often (${num(OM_FREQUENT.messageTokens)} / ${num(OM_FREQUENT.observationTokens)}), a stress setting that stands in for a much longer thread.\n`)
out.push('| Condition | Accuracy [95% CI] | Run SD | Silent failures | Abstained | Agent input tokens (median) | Latency (median) |')
out.push('|---|---|---|---|---|---|---|')
const main: Record<string, unknown> = {}
for (const k of conds) {
  const acc = bootstrapMean(perCase(k))
  const rs = kRows(k)
  main[k] = { accuracy: acc, runSd: sd(runAcc(k)), silentFailureRate: mean(perCase(k, 'silent_failure')), abstentionRate: mean(perCase(k, 'abstained')), medianAgentInputTokens: median(rs.map(r => r.actorInputTokens)), medianLatencyMs: median(rs.map(r => r.latencyMs)) }
  out.push(`| ${name(k)} | ${ci(acc)} | ${complete.length > 1 ? `${(sd(runAcc(k)) * 100).toFixed(1)} pts` : '-'} | ${pct(mean(perCase(k, 'silent_failure')))} | ${pct(mean(perCase(k, 'abstained')))} | ${num(median(rs.map(r => r.actorInputTokens)))} | ${(median(rs.map(r => r.latencyMs)) / 1000).toFixed(1)}s |`)
}
summary.main = main

// ---- planned comparisons ----
const PLANNED: [ConditionId, ConditionId, string][] = [
  ['C4', 'C1', 'L1: OM at default thresholds vs full context'],
  ['C7', 'C1', 'L2: OM under frequent compression vs full context'],
  ['C7', 'C4', 'L2: frequent compression vs default thresholds'],
  ['C5', 'C7', 'L4: pinned values vs plain, both under frequent compression'],
  ['C6', 'C4', 'L5: retrieval vs plain, both at default thresholds'],
  ['C3', 'C1', 'L6: semantic recall vs full context'],
  ['C10', 'C4', 'Pinned values vs plain, both at default thresholds (exploratory)'],
  ['C10', 'C1', 'Pinned values at default thresholds vs full context (exploratory)'],
  ['C8' as ConditionId, 'C4', 'Rolling summary vs OM at default thresholds'],
  ['C9' as ConditionId, 'C4', 'Mem0 vs OM at default thresholds'],
]
const planned = PLANNED.filter(([a, b]) => conds.includes(a) && conds.includes(b))
if (planned.length) {
  out.push(`\n#### Planned comparisons (${planned.length}, p-values unadjusted)\n`)
  out.push('| Comparison | Accuracy difference [95% CI] | McNemar p (majority of runs) |')
  out.push('|---|---|---|')
  const cmp: Record<string, unknown> = {}
  for (const [a, b, what] of planned) {
    const d = pairedBootstrap(perCase(a), perCase(b))
    const m = mcnemar(perCase(a).map(x => x > 0.5), perCase(b).map(x => x > 0.5))
    cmp[`${a}-${b}`] = { difference: d, mcnemar: m }
    // the L-numbers are the long suite's hypotheses; the tau suite has its own
    out.push(`| ${suite.name === 'tau' ? what.replace(/^L\d: /, '').replace(/^./, c => c.toUpperCase()) : what} (${a} - ${b}) | ${signed(d)} | ${pval(m.p)} |`)
  }
  summary.comparisons = cmp
}

// ---- by category ----
const CATS: Category[] = ['exact_value', 'multi_session', 'knowledge_update', 'temporal', 'distractor', 'abstention']
out.push('\n#### Correct answers by category (case runs)\n')
out.push(`| Category | Cases | ${conds.join(' | ')} |`)
out.push(`|---|---|${conds.map(() => '---').join('|')}|`)
for (const cat of CATS) {
  const n = ids.filter(id => cases.get(id)!.category === cat).length
  if (n) out.push(`| ${cat} | ${n} | ${conds.map(k => of(kRows(k).filter(r => r.category === cat).map(r => label(r) === 'correct'))).join(' | ')} |`)
}

// ---- loss attribution ----
if (om.length) {
  out.push('\n#### Where the value was lost\n')
  out.push('Each answer records whether the expected value is literally in the thread and in the observation log the agent read. A non-correct answer is "dropped" when the value is in the thread but not in the log, and "kept, agent missed" when it is in both. Sums, choices and abstention cases have no single string to look for.\n')
  out.push('| Condition | Value kept in the log | Non-correct answers | Dropped by OM | Kept, agent missed | Not attributable | Log the agent read (median tokens) |')
  out.push('|---|---|---|---|---|---|---|')
  const loss: Record<string, unknown> = {}
  for (const k of om) {
    const checkable = kRows(k).filter(r => r.valueInThread === true && r.valueInObservations !== null)
    const wrong = kRows(k).filter(r => label(r) !== 'correct')
    const dropped = wrong.filter(r => r.valueInThread === true && r.valueInObservations === false).length
    const missed = wrong.filter(r => r.valueInThread === true && r.valueInObservations === true).length
    loss[k] = { kept: checkable.filter(r => r.valueInObservations).length, checkable: checkable.length, nonCorrect: wrong.length, dropped, missed }
    out.push(`| ${name(k)} | ${of(checkable.map(r => r.valueInObservations === true))} (${pct(mean(checkable.map(r => (r.valueInObservations ? 1 : 0))))}) | ${wrong.length} | ${dropped} | ${missed} | ${wrong.length - dropped - missed} | ${num(median(kRows(k).map(r => r.finalObservationTokens)))} |`)
  }
  summary.lossAttribution = loss
}

// ---- L3: retention against the compression a value went through ----
const afterKey = (r: LedgerRow, sessions: number[]) => sessions.filter(s => r.keySession !== null && s >= r.keySession).length
const BUCKETS: [string, (n: number) => boolean][] = [['0', n => n === 0], ['1-2', n => n >= 1 && n <= 2], ['3 or more', n => n >= 3]]
const l3 = om.filter(k => k !== 'C6')
if (l3.length) {
  out.push('\n#### Retention against compression (L3)\n')
  out.push("For answers with a checkable value: how often the value was still in the log, grouped by how many reflections ran at or after the session that held it. A value observed and never reflected is in group 0.\n")
  out.push(`| Reflections after the value | ${l3.map(name).join(' | ')} |`)
  out.push(`|---|${l3.map(() => '---').join('|')}|`)
  const ret: Record<string, unknown> = {}
  for (const [bucket, test] of BUCKETS) {
    const cells = l3.map(k => {
      const rs = kRows(k).filter(r => r.valueInThread === true && r.valueInObservations !== null && r.keySession !== null && test(afterKey(r, r.reflectionSessions)))
      ;(ret[k] ??= {} as Record<string, unknown>)
      ;(ret[k] as Record<string, unknown>)[bucket] = { kept: rs.filter(r => r.valueInObservations).length, n: rs.length }
      return of(rs.map(r => r.valueInObservations === true))
    })
    out.push(`| ${bucket} | ${cells.join(' | ')} |`)
  }
  summary.retentionByReflections = ret
  // the same split by where the value sits in the thread
  out.push(`\n| Value's session, as a share of the thread | ${l3.map(name).join(' | ')} |`)
  out.push(`|---|${l3.map(() => '---').join('|')}|`)
  for (const [bucket, lo, hi] of [['first third', 0, 1 / 3], ['middle third', 1 / 3, 2 / 3], ['last third', 2 / 3, 1.01]] as const) {
    out.push(`| ${bucket} | ${l3.map(k => of(kRows(k).filter(r => r.valueInThread === true && r.valueInObservations !== null && r.keySession !== null && r.sessionCount && r.keySession / r.sessionCount >= lo && r.keySession / r.sessionCount < hi).map(r => r.valueInObservations === true))).join(' | ')} |`)
  }
}

// ---- compression and cost ----
if (om.length) {
  out.push('\n#### Compression and cost per thread\n')
  out.push('Per-cycle ratio = tokens of messages handed to the Observer / tokens of observations it wrote. End-to-end = thread tokens / tokens of the log the agent read. Cost is Observer + Reflector calls to ingest one thread, at list prices. C6 reads a copy of C4\'s ingestion.\n')
  out.push('| Condition | Observation cycles (median) | Reflections (median) | Per-cycle ratio (median) | End-to-end ratio (median) | Observer + Reflector tokens (median) | Ingestion cost (median) | Ingestion time (median) |')
  out.push('|---|---|---|---|---|---|---|---|')
  const cost: Record<string, unknown> = {}
  for (const k of om.filter(k => k !== 'C6')) {
    const rs = kRows(k)
    const p = price(rs[0]?.versions.observer ?? '')
    const usd = rs.map(r => ((r.observerInputTokens + r.reflectorInputTokens) * p.input + (r.observerOutputTokens + r.reflectorOutputTokens) * p.output) / 1e6)
    const perCycle = rs.filter(r => r.observationOutputTokens > 0).map(r => r.observedMessageTokens / r.observationOutputTokens)
    const e2e = rs.filter(r => r.finalObservationTokens > 0).map(r => r.threadTokens / r.finalObservationTokens)
    cost[k] = { medianIngestUsd: median(usd), medianObservationCycles: median(rs.map(r => r.observationCycles)), medianReflections: median(rs.map(r => r.reflectionCycles)), endToEnd: median(e2e) }
    out.push(`| ${name(k)} | ${median(rs.map(r => r.observationCycles))} | ${median(rs.map(r => r.reflectionCycles))} | ${median(perCycle).toFixed(1)}x | ${median(e2e).toFixed(1)}x | ${num(median(rs.map(r => r.observerInputTokens + r.observerOutputTokens + r.reflectorInputTokens + r.reflectorOutputTokens)))} | $${median(usd).toFixed(3)} | ${(median(rs.map(r => r.ingestMs ?? NaN)) / 1000).toFixed(0)}s |`)
  }
  summary.cost = cost
  const p = price(rows[0]?.versions.actor ?? '')
  out.push(`\nAnswering one question, agent tokens at list prices (median): ${conds.map(k => `${k} $${median(kRows(k).map(r => (r.actorInputTokens * p.input + r.actorOutputTokens * p.output) / 1e6)).toFixed(4)}`).join(', ')}.`)
  if (conds.includes('C6')) out.push(`\nC6 called \`recall\` on ${of(kRows('C6').map(r => r.recallCalls > 0))} questions (${mean(kRows('C6').map(r => r.recallCalls)).toFixed(2)} calls per question).`)
}

// ---- failure transcripts ----
const fails = om.flatMap(k => kRows(k).filter(r => label(r) !== 'correct' && r.valueInThread === true && r.valueInObservations === false).slice(0, 2))
if (fails.length) {
  out.push('\n#### Dropped values (examples)\n')
  for (const r of fails.slice(0, 5)) out.push(`- [${r.condition} ${r.caseId} run ${r.run}](${DIR}/transcripts/${r.runId}/${r.condition}-${r.caseId}-r${r.run}.md): asked "${r.question}", expected \`${JSON.stringify((cases.get(r.caseId)!.expected as any).value)}\`, answered "${r.answer.replace(/\n/g, ' ').slice(0, 160)}" (${label(r).replace('_', ' ')})`)
}

if (errors.length) out.push(`\n${errors.length} case run${errors.length > 1 ? 's' : ''} failed twice and ${errors.length > 1 ? 'are' : 'is'} left out of every condition for that run (\`${DIR}/errors.jsonl\`): ${errors.map(e => `${e.caseId} r${e.run}`).join(', ')}.`)
if (incomplete.length) out.push(`\nRun${incomplete.length > 1 ? 's' : ''} ${incomplete.join(', ')} did not finish (spend cap) and ${incomplete.length > 1 ? 'are' : 'is'} not in these tables.`)
const costs = jsonl(`${DIR}/costs.jsonl`)
const total = (f: string) => costs.reduce((a, c) => a + (c[f] ?? 0), 0)
out.push(`\nAPI spend logged for the ${suite.name} suite, pilots included: $${(total('judgeUsd') + total('observerUsd') + total('actorUsd')).toFixed(2)} (Observer and Reflector $${total('observerUsd').toFixed(2)}, agent $${total('actorUsd').toFixed(2)}, judge $${total('judgeUsd').toFixed(2)}).`)

const md = out.join('\n')
writeFileSync(`${DIR}/report.md`, md + '\n')
writeFileSync(`${DIR}/summary.json`, JSON.stringify(summary, null, 2) + '\n')
if (existsSync('README.md')) {
  const readme = readFileSync('README.md', 'utf8')
  const [open, close] = [`<!-- report-${suite.name}:start -->`, `<!-- report-${suite.name}:end -->`]
  const [from, to] = [readme.indexOf(open), readme.indexOf(close)]
  if (from !== -1 && to > from) writeFileSync('README.md', `${readme.slice(0, from)}${open}\n${md}\n${readme.slice(to)}`)
}
console.log(md)
