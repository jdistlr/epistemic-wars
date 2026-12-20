import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beginBoard, boardChoices, boardOutcome, boardTurn, finishBoard, roles, rounds, settings } from '../src/board.js';

const replay = (initial, moves) => moves.reduce((state, move) => {
  const next = boardTurn(state, move);
  assert.notStrictEqual(next, state, 'each selected move is legal');
  return next;
}, initial);

test('science opens first and company uses identical rules with its own institutional context', () => {
  assert.deepEqual(Object.keys(settings), ['science', 'company']);
  assert.equal(beginBoard().setting, 'science');
  assert.match(boardOutcome(beginBoard('company')).mandate, /Lenkungskreis/);
  const route = ['secure', 'review', 'shared', 'charter'];
  const science = replay(beginBoard(), route);
  const company = replay(beginBoard('company'), route);
  assert.equal(science.right, 'open');
  assert.equal(company.right, science.right);
  assert.deepEqual(company.pacts, science.pacts);
  assert.notDeepEqual(company.log, science.log);
});

test('same board can lead to open review or a licensed gate with a single-case exception', () => {
  const origin = beginBoard();
  const open = finishBoard(replay(origin, ['secure', 'review', 'shared', 'charter']));
  const gate = replay(origin, ['secure', 'spread', 'spread', 'spread', 'spread', 'spread']);
  assert.equal(open.second, 'reviewed');
  assert.equal(open.right, 'open');
  assert.equal(gate.second, 'exception');
  assert.equal(gate.right, 'licensed');
  assert.equal(open.queue, 2);
  assert.equal(gate.queue, 1);
  assert.deepEqual(open.checks, ['bestätigt', 'entkräftet']);
  assert.equal(origin.turn, 0);
  assert.equal(origin.log.length, 0);
});

test('coalition offers can fail and return the reserved budget', () => {
  const origin = beginBoard('science', 'dissent');
  const next = boardTurn(origin, 'offer:scale');
  assert.equal(next.pacts.some(pair => pair.includes('dissent') && pair.includes('scale')), false);
  assert.equal(next.actors.dissent.funds, origin.actors.dissent.funds);
  assert.ok(next.log.some(line => line.actor === 'scale' && line.verb === 'Bündnis abgelehnt'));
});

test('all perspectives finish and each available branch from a snapshot is repeatable', () => {
  for (const setting of Object.keys(settings)) {
    for (const actor of Object.keys(roles)) {
      let state = beginBoard(setting, actor);
      const initialCopy = structuredClone(state);
      for (let turn = 0; turn < rounds.length; turn++) {
        const choices = boardChoices(state);
        assert.ok(choices.length);
        for (const { id } of choices) {
          const outcome = finishBoard(state, id);
          assert.equal(outcome.turn, rounds.length);
          assert.deepEqual(finishBoard(state, id), outcome);
          assert.ok(Object.values(outcome.actors).every(({ funds }) => funds >= 0 && funds <= 7));
        }
        assert.equal(boardTurn(state, 'unavailable'), state);
        state = boardTurn(state);
        assert.equal(state.turn, turn + 1);
      }
      assert.equal(boardTurn(state), state);
      assert.deepEqual(boardChoices(state), []);
      assert.deepEqual(beginBoard(setting, actor), initialCopy);
    }
  }
});
