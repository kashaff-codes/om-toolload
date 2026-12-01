// Which benchmark suite is running. v1 is the pre-registered 40-case run: short threads,
// local models. `--long` selects the follow-up: the same authored cases padded to long
// threads, with a hosted agent and Observer. The two never share cases, fixtures or ledgers.
export const LONG = process.argv.includes('--long')

export const suite = LONG
  ? { name: 'long' as const, casesDir: 'cases-long', fixturesDir: 'fixtures-long', resultsDir: 'results/long' }
  : { name: 'v1' as const, casesDir: 'cases', fixturesDir: 'fixtures', resultsDir: 'results' }
