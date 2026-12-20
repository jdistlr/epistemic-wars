import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archiveChoices, archiveExample, archiveLedger, archiveScene, archiveTurn, beginArchive, stages } from '../src/archive.js';

const play = (...ids) => ids.reduce(archiveTurn, beginArchive());

test('a disputed finding becomes one confirmed error and one rejected suspicion', () => {
  for (const review of ['independent', 'institution', 'vendorCheck']) {
    const checked = play('public', review);
    assert.deepEqual([checked.checked, checked.confirmed, checked.rejected], [2, 1, 1]);
    assert.match(archiveLedger(checked)[1].value, /1 bestätigt.*1 entkräftet/);
  }
  assert.equal(archiveLedger(beginArchive())[1].value, 'Zwei Auffälligkeiten offen');
});

test('the same new report has different consequences under different access rules', () => {
  const open = play('quiet', 'independent', 'network', 'open');
  const restricted = play('quiet', 'independent', 'network', 'delegate');
  assert.equal(archiveScene(open), archiveScene(restricted));
  assert.equal(open.correction, 'mit Prüfbericht veröffentlicht');
  assert.equal(archiveTurn(open, 'test').second, 'direkter Zugang · Gegenprobe möglich');
  assert.equal(archiveTurn(restricted, 'test').second, 'Anfrage offen · keine unabhängige Prüfung');
  const appealed = play('letter', 'institution', 'journal', 'delegate', 'appeal');
  assert.equal(appealed.rule, 'Freigabe durch den Prüfträger');
  assert.equal(appealed.second, 'Sonderprüfung · Regel bleibt bestehen');
});

test('more vendor throughput is compatible with a new access bottleneck', () => {
  const vendor = play('public', 'vendorCheck', 'vendor');
  const journal = play('public', 'institution', 'journal');
  assert(vendor.queue < journal.queue);
  assert.match(archiveChoices(vendor).find(action => action.id === 'open').blocked, /selben Anbieter/);
  assert.strictEqual(archiveTurn(vendor, 'open'), vendor);
});

test('every reachable state offers a legal move, and finished cases are immutable', () => {
  let endings = 0;
  function verify(state) {
    const options = archiveChoices(state).filter(action => !action.blocked);
    assert.ok(state.funds >= 0);
    assert.equal(state.log.length, state.step);
    assert.equal(state.confirmed + state.rejected, state.checked);
    if (state.step === stages.length) {
      assert.equal(options.length, 0);
      assert.strictEqual(archiveTurn(state, 'test'), state);
      endings++;
      return;
    }
    assert.ok(options.length > 0);
    for (const option of options) verify(archiveTurn(state, option.id));
  }
  verify(beginArchive());
  assert.ok(endings >= 100);
  const example = play(...archiveExample);
  assert.equal(stages[example.step], 'Gegenprobe');
  assert.equal(example.rule, 'Freigabe durch den Prüfträger');
});
