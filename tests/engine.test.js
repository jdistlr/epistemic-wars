import {test} from 'node:test';import assert from 'node:assert/strict';import {createGame,turn,choose,aggregate,powers,outcome,runTrial,summarize,validateImpulses} from '../src/engine.js';
function validate(s){for(const node of s.nodes){for(const a of node.shares){assert.ok(Math.abs(a.reduce((x,y)=>x+y,0)-100)<1e-8);assert.ok(a.every(x=>x>=0&&x<=100+1e-8))}for(const m of ['trust','evidence','heat'])assert.ok(node[m]>=0&&node[m]<=100);assert.ok(node.activation.every(x=>x>=0&&x<=100))}assert.ok(s.capital.every(x=>x>=0&&x<=10));for(const p of powers(s))assert.ok(Object.values(p).every(Number.isFinite))}
test('seven regional nodes, six arenas, all four playable tribes',()=>{for(let i=0;i<4;i++){const s=createGame({seed:11+i,player:i,rounds:8});assert.equal(s.nodes.length,7);assert.equal(s.nodes[0].shares.length,6);while(!s.done){turn(s,choose(s,i));validate(s)}assert.equal(s.round,8);assert.ok(outcome(s).winners.length>0)}});
test('identical seeds reproduce the same agent trajectories',()=>assert.deepEqual(runTrial({seed:321,rounds:8}),runTrial({seed:321,rounds:8})));
test('different parameter assumptions and seed change trajectory',()=>{const a=runTrial({seed:321,rounds:8});assert.notDeepEqual(a,runTrial({seed:322,rounds:8}));assert.notDeepEqual(a,runTrial({seed:321,rounds:8,overrides:{compute:1,open:1,shock:1}}))});
test('summary represents all wins, ties and collapses',()=>{const trials=Array.from({length:20},(_,seed)=>runTrial({seed,rounds:8}));const summary=summarize(trials);assert.ok(Math.abs(summary.wins.reduce((a,b)=>a+b,0)+summary.collapse-100)<1e-8);assert.equal(summary.total,20);assert.equal(summary.regions.length,7);assert.ok(summary.metrics.trust.p10<=summary.metrics.trust.median&&summary.metrics.trust.median<=summary.metrics.trust.p90)});
test('user impulses validate source and effect bounds',()=>{const good=[{title:'Test',round:2,region:1,arena:0,source:'https://example.com',trust:3}];assert.equal(validateImpulses(good).length,1);assert.throws(()=>validateImpulses([{...good[0],trust:99}]));assert.throws(()=>validateImpulses([{...good[0],source:'javascript:alert(1)'}]));const a=createGame({seed:5}),b=createGame({seed:5,impulses:validateImpulses(good)});turn(a,choose(a,1));turn(b,choose(b,1));assert.notDeepEqual(aggregate(a),aggregate(b));});

test('policy, data access, and friction do not change external events', () => {
  const options = { seed: 20261220, rounds: 12, player: -1 };
  const eventsFor = (overrides = {}, strategies) => {
    const state = createGame({ ...options, overrides, strategies });
    while (!state.done) turn(state);
    return state.events.map(({ id, region, severity }) => ({ id, region, severity }));
  };
  const baseline = eventsFor();
  assert.equal(baseline.length, 12);
  assert.deepEqual(eventsFor({ open: .8 }), baseline);
  assert.deepEqual(eventsFor({ friction: .8 }), baseline);
  assert.deepEqual(eventsFor({}, ['adaptive', 'attack', 'stability', 'scale']), baseline);
});

test('round zero precedes the first event and recorded turns exclude the next event', () => {
  const left = createGame({ seed: 42, player: 1 });
  const right = createGame({ seed: 42, player: 1, impulses: [
    { round: 2, title: 'Runde zwei', region: 1, arena: 0, source: 'https://example.com', trust: -10 }
  ] });
  assert.equal(left.history[0].round, 0);
  assert.notEqual(left.history[0].trust, aggregate(left).trust);
  const decision = { region: 1, arena: 0, action: 'audit' };
  turn(left, decision);
  turn(right, decision);
  assert.deepEqual(left.history[1], right.history[1]);
  assert.notEqual(aggregate(left).trust, aggregate(right).trust);
});

test('impulse provenance requires an actual HTTP(S) URL', () => {
  const entry = { title: 'Signal', round: 1, region: 1, arena: 0 };
  assert.throws(() => validateImpulses([{ ...entry, source: 'https://' }]), /gültige HTTP/);
  assert.equal(validateImpulses([{ ...entry, source: 'https://example.com' }])[0].source, 'https://example.com/');
});
