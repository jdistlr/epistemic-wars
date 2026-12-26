import test from 'node:test';
import assert from 'node:assert/strict';
import { actors, advance, begin, canRead, canSeeReport, forecast, goals, isFinished, movesFor, reviewAccess, rulesOf } from '../next/engine.js';

const action = (id, focus) => ({ id, focus });
const approve = type => action('award-' + type, 'project');
const review = action('request-review', 'review');
const object = action('publish-objection', 'review');
const admit = action('admit-review', 'review');
const idle = () => Object.fromEntries(actors.map(actor => [actor, null]));
const step = (state, orders = {}) => advance(state, { ...idle(), ...orders });
const allowed = (state, actor, action) =>
  movesFor(state, actor, action.focus).find(option => option.id === action.id);

for (const caseId of ['industry', 'science']) {
  test(caseId + ' · the contract changes an actual later option on the same board', () => {
    const start = begin(caseId);
    const quick = step(start, { order: approve('exclusive'), scale: action('start-work', 'project') });
    const checkable = step(start, { order: approve('open'), scale: action('start-work', 'project') });
    assert.equal(start.contract, null);
    assert.equal(quick.work.status, 'running');
    assert.equal(checkable.work.status, 'scheduled');
    assert.equal(allowed(quick, 'reform', review).available, false);
    assert.match(allowed(quick, 'reform', review).reason, /seine eigene Bescheinigung/);
    assert.equal(allowed(checkable, 'reform', review).available, true);

    const blockedRun = step(quick, { reform: review });
    assert.equal(blockedRun.review, null);
    assert.ok(blockedRun.history.some(event => event.type === 'move-blocked' && event.parent === quick.contract.event));

    const checkedRun = step(checkable, { reform: review });
    assert.equal(checkedRun.review.status, 'finished');
    assert.equal(checkedRun.review.result, 'limited');
    assert.equal(checkedRun.review.revision, 'v2');
    assert.ok(checkedRun.review.unchecked.length > 0);
    assert.equal(checkedRun.work.status, 'running');
    assert.equal(goals(checkedRun).reform, false);

    const acknowledged = step(checkedRun, { order: admit, reform: action('publish-finding', 'review') });
    assert.equal(goals(acknowledged).reform, true);
    assert.equal(acknowledged.claimVersions[2].parent, 'v2');
    assert.deepEqual(acknowledged.claimVersions[1], start.claimVersions[1]);
  });
}

test('the second case supplies different rights, resource costs and a different review deadline', () => {
  const industry = begin('industry');
  const science = begin('science');
  assert.equal(allowed(industry, 'dissent', review).available, false);
  assert.equal(allowed(science, 'dissent', review).available, false);
  assert.equal(science.budget - industry.budget, 1);
  assert.equal(canRead(industry, 'dissent'), false);
  assert.equal(canRead(science, 'dissent'), true);
  const a = step(step(industry));
  const b = step(step(science));
  assert.equal(allowed(a, 'reform', review).available, false);
  assert.equal(allowed(b, 'reform', review).available, true);
});

test('a budget reservation is spent only by a real request and otherwise expires', () => {
  let world = step(begin(), { order: approve('open') });
  assert.equal(world.contract.reserve, rulesOf(world).reviewCost);
  assert.equal(world.review, null);
  while (!isFinished(world)) world = step(world);
  assert.equal(world.contract.reserve, 0);
  assert.equal(world.review, null);
  assert.ok(world.history.some(event => event.type === 'slot-expired'));
});

test('an appeal records an available or blocked path but does not produce a finding', () => {
  const appeal = action('file-appeal', 'review');
  for (const type of ['open', 'exclusive']) {
    const contract = step(begin(), { order: approve(type) });
    const result = step(contract, { dissent: appeal });
    assert.equal(result.review, null);
    assert.equal(result.history.at(-1).type, 'appeal');
    assert.match(result.history.at(-1).detail, type === 'open' ? /zulässig/ : /Bescheinigung/);
  }
});

test('using a reserved audit slot does not revoke the independent path', () => {
  const funded = step(begin(), { order: approve('open'), reform: review });
  assert.equal(funded.contract.reserve, 0);
  assert.equal(funded.review.status, 'finished');
  const challenged = step(funded, { dissent: action('file-appeal', 'review') });
  assert.match(challenged.history.at(-1).detail, /zulässig.*bereits/);
  assert.equal(challenged.review.resultEvent, funded.review.resultEvent);
});

test('the appointed operator cannot see the private report before admission', () => {
  const draft = step(begin(), { reform: review });
  assert.equal(canSeeReport(draft, 'scale'), false);
  assert.equal(canSeeReport(draft), false);
  assert.equal(canSeeReport(draft, 'reform'), true);
  const admitted = step(draft, { order: admit });
  assert.equal(canSeeReport(admitted, 'scale'), true);
  assert.equal(canSeeReport(admitted), true);
});

test('a report cannot answer a future objection', () => {
  const checked = step(begin(), { reform: review });
  const result = step(checked, { order: admit, dissent: object });
  assert.equal(result.review.admitted, true);
  assert.equal(result.reply, null);
  assert.equal(goals(result).dissent, false);
  const answer = step(result, { order: action('answer-objection', 'review') });
  assert.equal(goals(answer).dissent, true);
  assert.equal(answer.history.find(event => event.id === answer.reply).parent, result.objection);
});

test('equal scope alone cannot confirm a reversed measurement claim', () => {
  const initial = begin();
  initial.claimVersions[1].coverage = [...initial.claimVersions[0].coverage];
  initial.claimVersions[1].direction = 'increase';
  const world = step(initial, { reform: review });
  assert.equal(world.review.result, 'contradicted');
});

test('speaker, delegated authority and scientific support remain distinct', () => {
  const initial = begin();
  const world = step(initial, { dissent: review });
  assert.equal(world.budget, initial.budget);
  assert.equal(world.review, null);
  const heard = step(initial, { dissent: object });
  assert.equal(heard.review, null);
  assert.equal(heard.contract, null);
  assert.equal(goals(heard).dissent, false);
});

test('an observer, one intervention and all explicit orders use one deterministic transition', () => {
  const start = begin();
  assert.deepEqual(advance(start), advance(start, {}));
  assert.deepEqual(advance(start, { order: approve('open') }), advance(start));
  const planned = { order: approve('open'), reform: review, scale: action('start-work', 'project'), dissent: object };
  assert.deepEqual(advance(start, planned), advance(start, structuredClone(planned)));
  assert.equal(start.round, 1);
  assert.deepEqual(start.history, []);
});

test('each tribe has both success and failure available in a solo game', () => {
  const id = 'industry';
  for (const actor of actors) {
    const terminal = new Set();
    function visit(state) {
      if (isFinished(state)) {
        terminal.add(goals(state)[actor]);
        return;
      }
      const possible = ['project', 'review'].flatMap(focus =>
        movesFor(state, actor, focus).filter(move => move.available).map(move => action(move.id, focus))
      );
      for (const command of [null, ...possible]) {
        visit(advance(state, { [actor]: command }));
        if (terminal.size === 2) break;
      }
    }
    visit(begin(id));
    assert.deepEqual(terminal, new Set([true, false]), actor);
  }
});

test('the game concludes and retains the actual cost and outcome of each forecast', () => {
  const base = begin();
  const finalA = forecast(base, { order: approve('exclusive') });
  const finalB = forecast(base, { order: approve('open') });
  assert.equal(isFinished(finalA), true);
  assert.equal(advance(finalA), finalA);
  assert.notEqual(finalA.contract.type, finalB.contract.type);
  assert.ok(finalA.budget >= 0 && finalB.budget >= 0);
  assert.equal(base.budget, rulesOf(base).budget);
});
