import { test } from 'node:test';
import assert from 'node:assert/strict';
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

