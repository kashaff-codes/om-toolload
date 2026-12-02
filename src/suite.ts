// Which benchmark suite is running. v1 is the pre-registered 40-case run: short threads,
// local models. `--long` selects the follow-up: the same authored cases padded to long
// threads, with a hosted agent and Observer. `--tau` runs the long suite's models and
// conditions on threads built from tau-bench retail trajectories (scripts/build-cases-tau.ts).
// Suites never share cases, fixtures or ledgers.
export const TAU = process.argv.includes('--tau')
// the long suite's settings: hosted models, default and frequent-compression thresholds
export const LONG = process.argv.includes('--long') || TAU

export const suite = TAU
  ? { name: 'tau' as const, casesDir: 'cases-tau', fixturesDir: 'fixtures-long', resultsDir: 'results/tau' }
  : LONG
    ? { name: 'long' as const, casesDir: 'cases-long', fixturesDir: 'fixtures-long', resultsDir: 'results/long' }
    : { name: 'v1' as const, casesDir: 'cases', fixturesDir: 'fixtures', resultsDir: 'results' }
