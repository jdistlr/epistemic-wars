import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advanceWorld, axes, beginWorld, canAccess, choicesAt, factionResult, rounds, sites, tribes } from '../src/world.js';

const play = (world, actor, site, id) => {
  assert.ok(choicesAt(world, actor, site).some(move => move.id === id), id + ' is legal in ' + site);
  return advanceWorld(world, { [actor]: { site, id } });
};

test('a session can switch between automatic, one actor and all actors without changing the engine', () => {
  const opening = beginWorld();
  const automatic = advanceWorld(opening);
  assert.deepEqual(automatic, advanceWorld(opening));
  const one = play(automatic, 'reform', 'science', 'campaign');
  const orders = Object.fromEntries(Object.keys(tribes).map(actor => [actor, { id: 'campaign', site: 'public' }]));
  const all = advanceWorld(one, orders);
  assert.equal(opening.round, 0);
  assert.equal(all.round, 3);
  assert.equal(all.events.filter(e => e.round === 3 && e.type === 'campaign').length, 4);
  assert.equal(all.events.filter(e => e.round === 3 && e.type === 'narrative' && e.site === 'company').length, 4);
});

test('a funded project crosses arenas in the following round', () => {
  const funding = play(beginWorld(), 'scale', 'public', 'fund');
  assert.ok(funding.pipeline.some(e => e.actor === 'scale' && e.origin === 'public' && e.target === 'company'));
  assert.ok(!funding.events.some(e => e.type === 'work'));
  const delivery = advanceWorld(funding);
  assert.ok(delivery.events.some(e => e.round === 2 && e.type === 'work' && e.actor === 'scale'
    && e.site === 'company' && e.origin === 'public' && !e.blocked));
});

test('a neighboring authority can adopt a license with its actual access restrictions', () => {
  const initial = beginWorld();
  const closed = play(initial, 'order', 'council', 'license');
  assert.equal(canAccess(closed, 'reform', 'science'), true);
  const copied = play(closed, 'order', 'science', 'copy');
  const change = copied.events.find(e => e.round === 2 && e.type === 'rule' && e.site === 'science');
  assert.equal(change.origin, 'council');
  assert.equal(copied.sites.science.rule.operator, 'order');
  assert.equal(canAccess(copied, 'reform', 'science'), false);
  assert.equal(canAccess(copied, 'order', 'science'), true);
});

test('licensed access blocks the rival project at delivery even after it was funded', () => {
  const opening = beginWorld();
  const financed = play(opening, 'dissent', 'company', 'campaign');
  const recruited = play(financed, 'dissent', 'public', 'fund');
  const closed = play(recruited, 'order', 'company', 'license');
  const result = closed.events.find(e => e.round === 3 && e.type === 'work' && e.actor === 'dissent');
  assert.equal(result?.site, 'company');
  assert.equal(result?.blocked, true);
  assert.equal(closed.factions.dissent.works, 0);
});

test('an unchecked reply can increase the opposing story audience without changing verification', () => {
  const opening = beginWorld();
  const a = play(opening, 'dissent', 'company', 'campaign');
  const b = play(a, 'dissent', 'company', 'campaign');
  const c = play(b, 'scale', 'public', 'challenge');
  const reaction = c.events.find(e => e.round === 3 && e.type === 'counter' && e.actor === 'scale');
  assert.equal(reaction?.peer, 'dissent');
  assert.equal(reaction?.amplified, true);
  assert.ok(c.events.some(e => e.round === 3 && e.type === 'narrative' && e.actor === 'dissent'
    && e.site === 'public' && e.to > e.from));
  assert.deepEqual(c.sites.public.findings, b.sites.public.findings);
});

test('all six rounds settle with legal bounds and a final state', () => {
  let world = beginWorld();
  const initial = structuredClone(world);
  const first = advanceWorld(world);
  assert.deepEqual(world, initial);
  world = first;
  while (world.round < rounds) world = advanceWorld(world);

  assert.equal(advanceWorld(world), world);
  assert.equal(world.pipeline.length, 0);
  assert.deepEqual(choicesAt(world, 'dissent', 'public'), []);
  assert.ok(world.events.every(event => event.round >= 1 && event.round <= rounds));
  assert.equal(Object.keys(tribes).reduce((sum, id) => sum + factionResult(world, id).centers, 0), Object.keys(axes).length * Object.keys(sites).length);
  assert.ok(Object.values(world.factions).every(faction => faction.budget >= 0 && faction.budget <= 12));
});
