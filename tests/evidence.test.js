import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { baseline, evaluate, growth, scenarios } from '../src/economics.js';

test('the revenue total converges while its causes and labor hours differ', () => {
  const base = evaluate(baseline);
  const ledgers = scenarios.map(scenario => evaluate(scenario.inputs));
  assert.equal(base.revenue, 10_000);
  assert.equal(base.hours, 1000);
  assert.deepEqual(ledgers.map(ledger => growth(ledger.revenue, base.revenue)), [3, 3, 3]);
  assert.deepEqual(ledgers.map(ledger => growth(ledger.comparableRevenue, base.revenue)), [3, 3, 0]);
  assert.deepEqual(ledgers.map(ledger => ledger.hours), [880, 850, 727]);
  for (const ledger of ledgers) {
    assert.equal(ledger.comparableRevenue + ledger.acquiredRevenue, ledger.revenue);
    assert.equal(ledger.contribution + ledger.deliveryCost, ledger.revenue);
  }
  assert.throws(() => growth(12, 0), RangeError);
});

test('three cases share one decision rule and preserve source-specific consequences', () => {
  const html = readFileSync(new URL('../prototypes/falllabor.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
  const { cases, begin, takeTurn } = runInNewContext(
    script.slice(0, script.indexOf('const example')) + '\n;({ cases, begin, takeTurn })',
    {}
  );
  for (const id of Object.keys(cases)) {
    const quiet = ['request', 'agreement', 'review', 'petition'].reduce(takeTurn, begin(id));
    const sponsored = ['public', 'sponsor', 'review', 'petition', 'limit'].reduce(takeTurn, begin(id));
    assert.equal(quiet.dissent, 'angebotene Kontrolle');
    assert.equal(sponsored.dissent, 'angebotene Kontrolle');
    assert.strictEqual(takeTurn(sponsored, 'protect'), sponsored);
    assert(takeTurn(sponsored, 'enact').enacted);
    const protectedOutcome = takeTurn(takeTurn(quiet, 'protect'), 'enact');
    assert.equal(protectedOutcome.dissent, 'offen abgesichert');
    assert(protectedOutcome.enacted);
    assert(protectedOutcome.trace.at(-1).action.includes(cases[id].turning.protected));
    assert.equal(takeTurn(quiet, 'decline').enacted, false);
  }
  assert.equal(Object.keys(cases).length, 3);
});
