import { beginBoard, boardChoices, boardOutcome, boardTurn, finishBoard, roles, rounds, settings } from './board.js?v=0.5.0';

const byId = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const requested = query.get('case');
const initialCase = Object.hasOwn(settings, requested) ? requested : 'science';
let stack = [beginBoard(initialCase)];
let timer = null;
const current = () => stack.at(-1);
const name = id => roles[id]?.label ?? 'Fall';

function item(tag, copy) {
  const node = document.createElement(tag);
  node.textContent = copy;
  return node;
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function advance(move = null, focus = false) {
  const before = current();
  const after = boardTurn(before, move);
  if (before === after) return;
  stack.push(after);
  if (after.turn === rounds.length) stop();
  render(focus);
}

function budgetText(points) {
  return points === 1 ? '1 Budgetpunkt' : points + ' Budgetpunkte';
}

function evidenceStatus(state, outcome) {
  return outcome.evidence + (state.accepted ? ' · offiziell korrigiert' : '');
}

function axisData(state) {
  const outcome = boardOutcome(state);
  const mostFunds = Math.max(...Object.values(state.actors).map(actor => actor.funds));
  const funded = Object.entries(state.actors).filter(([, actor]) => actor.funds === mostFunds);
  return [
    ['Daten & Archive', outcome.mandate],
    ['Peer Review', evidenceStatus(state, outcome)],
    ['Fördermittel', funded.map(([id]) => name(id)).join(' und ') + ' · ' + budgetText(mostFunds)],
    ['Öffentliche Bühne', outcome.attention],
    ['Titel & Mandate', outcome.status],
    ['KI-Infrastruktur', outcome.infrastructure + ' · ' + state.queue + ' Prüfungen offen']
  ];
}

function consequence(line) {
  const li = document.createElement('li');
  li.append(item('b', name(line.actor) + ' · ' + line.verb + '. '), line.consequence);
  return li;
}

function optionButton(move) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'action';
  button.append(item('b', move.label), item('span', move.detail));
  if (move.cost) button.append(item('em', budgetText(move.cost)));
  button.onclick = () => advance(move.id, true);
  return button;
}

const phaseInfo = [
  'Ein Fund aus offenen Daten kann die ganze Bühne besetzen. Über geschlossene Archive sagt er nichts.',
  'Zwei Verdachtsmomente, zwei Prüfungen. Die Nachprüfung kann auch der eigenen Anklage widersprechen.',
  'Wer die Prüfung finanziert, bekommt Gelegenheit, ihre Bedingungen zu schreiben.',
  'Jetzt zählt die Freigabeklausel. Wer darf beim nächsten Verdacht ohne Erlaubnis nachsehen?',
  '',
  'Der neue Hinweis betrifft die Leute, die das Verfahren mitgestaltet haben.'
];

function render(focus = false) {
  const state = current();
  const past = stack.at(-2);
  const scenario = settings[state.setting];
  const relay = boardOutcome(state);
  const finished = state.turn >= rounds.length;
  const waiting = state.turn < 4;
  const choices = boardChoices(state);
  byId('case-title').textContent = scenario.label;
  byId('premise').textContent = scenario.premise;
  byId('stage-line').textContent = relay.stage;
  byId('stage-counter').textContent = relay.counterStage;
  byId('counter-voice').hidden = !relay.counterStage;
  byId('stage-rule').textContent = relay.mandate;
  byId('stage-seat').textContent = state.seat === 'none' ? '' : relay.status;
  byId('aim').textContent = roles[state.player].aim;
  byId('round-count').textContent = finished ? '6 von 6 Zügen' : 'Zug ' + (state.turn + 1) + ' von 6';
  byId('subject').textContent = waiting ? scenario.subject : 'Ein neuer Hinweis';
  byId('case-label').textContent = waiting ? 'Die erste Akte' : 'Gegenprobe';
  byId('file-status').textContent = waiting
    ? evidenceStatus(state, relay)
    : relay.second;
  const oldValues = past ? axisData(past) : [];
  byId('axes').replaceChildren(...axisData(state).map(([label, value], index) => {
    const cell = document.createElement('div');
    cell.className = 'axis' + (oldValues[index] && oldValues[index][1] !== value ? ' is-changed' : '');
    cell.append(item('dt', label), item('dd', value));
    return cell;
  }));
  byId('factions').replaceChildren(...Object.entries(roles).map(([id, role]) => {
    const cell = document.createElement('div');
    cell.className = 'faction';
    cell.style.setProperty('--faction', role.color);
    cell.append(item('b', role.label + (id === state.player ? ' · du' : '')), item('span', budgetText(state.actors[id].funds) + ' · Gehör ' + state.actors[id].reach));
    return cell;
  }));
  byId('rounds').replaceChildren(...rounds.map((title, index) => {
    const li = item('li', title);
    if (index === state.turn) li.setAttribute('aria-current', 'step');
    return li;
  }));
  byId('phase').textContent = finished ? 'Wer konnte nachprüfen?' : rounds[state.turn];
  byId('round-context').textContent = finished ? relay.second : state.turn === 4 ? scenario.second : phaseInfo[state.turn];
  const ranked = [...choices].sort((a, b) => moveRank(state, a.id) - moveRank(state, b.id));
  const mainActions = ranked.slice(0, 3);
  const secondary = ranked.slice(3);
  byId('actions').hidden = finished || timer !== null;
  byId('actions').replaceChildren(...mainActions.map(optionButton));
  byId('more').hidden = finished || timer !== null || !secondary.length;
  byId('more').open = false;
  byId('more-actions').replaceChildren(...secondary.map(optionButton));
  byId('outcome').hidden = !finished;
  byId('outcome').replaceChildren(
    item('p', relay.status)
  );
  byId('watch').hidden = finished || timer !== null;
  byId('pause').hidden = timer === null;
  byId('undo').disabled = stack.length === 1;
  byId('reset').disabled = stack.length === 1;
  byId('scenario').disabled = timer !== null;
  byId('perspective').disabled = timer !== null;
  const latest = state.log.filter(line => line.turn === state.turn - 1);
  byId('reaction').hidden = !latest.length;
  byId('latest').replaceChildren(...latest.map(consequence));
  const latestDecision = latest.find(line => line.actor === state.player && line.verb !== 'Geld für die Prüfung' && line.verb !== 'Zweiter Hinweis');
  byId('last-move').textContent = latestDecision ? latestDecision.consequence : '';
  byId('last-move').hidden = !latestDecision || finished;
  byId('history').replaceChildren(...state.log.map(consequence));
  byId('sources').replaceChildren(...scenario.sources.map(([caption, href]) => {
    const li = document.createElement('li');
    const link = item('a', caption);
    link.href = href;
    li.append(link);
    return li;
  }));
  byId('evaluate').disabled = finished || timer !== null;
  byId('variants').replaceChildren();
  if (focus) byId('phase').focus();
}

function moveRank(state, id) {
  const order = [
    ['indict', 'secure', 'spread', 'offer:order'],
    ['indict', 'review', 'offer:reform', 'spread'],
    ['takeSeat', 'invite', 'refuseSeat', 'retract', 'shared', 'license', 'publish', 'review'],
    ['takeSeat', 'refuseSeat', 'charter', 'gate', 'publish', 'shared'],
    ['retract', 'review', 'appeal', 'spread', 'wait'],
    ['retract', 'review', 'appeal', 'spread', 'wait']
  ][state.turn] ?? [];
  const index = order.indexOf(id);
  return index < 0 ? order.length : index;
}

function reset(setting, actor) {
  stop();
  stack = [beginBoard(setting, actor)];
  render(true);
}

for (const [id, setting] of Object.entries(settings)) {
  const option = item('option', setting.label);
  option.value = id;
  byId('scenario').append(option);
}
for (const [id, role] of Object.entries(roles)) {
  const option = item('option', role.label);
  option.value = id;
  byId('perspective').append(option);
}
byId('scenario').value = initialCase;
byId('perspective').value = current().player;
byId('scenario').onchange = event => reset(event.target.value, current().player);
byId('perspective').onchange = event => reset(current().setting, event.target.value);
byId('reset').onclick = () => reset(current().setting, current().player);
byId('undo').onclick = () => {
  stop();
  if (stack.length > 1) stack.pop();
  render(true);
};
byId('watch').onclick = () => {
  if (timer !== null || current().turn >= rounds.length) return;
  timer = setInterval(() => advance(), 3200);
  advance(null, true);
  if (timer !== null) byId('pause').focus();
};
byId('pause').onclick = () => {
  stop();
  render(true);
};
byId('evaluate').onclick = () => {
  const state = current();
  byId('variants').replaceChildren(...boardChoices(state).map(move => {
    const end = boardOutcome(finishBoard(state, move.id));
    const card = document.createElement('article');
    card.className = 'variant';
    card.append(item('h3', move.label), item('blockquote', end.stage));
    if (end.counterStage) card.append(item('blockquote', end.counterStage));
    card.append(item('p', end.mandate), item('p', end.status), item('p', end.second));
    return card;
  }));
};
render();
