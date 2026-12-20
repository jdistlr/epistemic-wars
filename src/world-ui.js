import { actionTitle, advanceWorld, axes, beginWorld, choicesAt, factionResult, rounds, sites, tribes } from './world.js?v=0.6.0';

const byId = id => document.getElementById(id);
const siteName = id => sites[id]?.name ?? 'Die Welt';
const tribeName = id => tribes[id].name;
const collective = id => id === 'dissent' || id === 'order' ? tribeName(id) + 'n' : tribeName(id);
const IDs = Object.keys(tribes);
const effectPriority = {
  rule: 0, counter: 1, work: 2, alliance: 3, campaign: 4, commission: 5,
  blocked: 6, finding: 7, influence: 8, move: 9, narrative: 10, income: 11, pass: 12
};

let history = [beginWorld()];
let plan = {};
let actor = 'reform';
let singleActor = 'reform';
let site = 'science';
let mode = 'single';
let timer = null;
const current = () => history.at(-1);

function element(tag, value = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function ruleLabel(rule) {
  if (rule.type === 'open') return 'Offener Zugang';
  if (rule.type === 'license') return 'Lizenz durch ' + tribeName(rule.operator);
  return 'Zugang durch die bisherigen Träger';
}

function titleAndText(line) {
  const faction = 'Die ' + collective(line.actor);
  const local = siteName(line.site);
  switch (line.type) {
    case 'rule': {
      const copied = line.origin !== line.site;
      return [
        copied ? 'Die Ausnahme hat jetzt eine Zweigstelle' : line.to.type === 'license' ? 'Zugang für alle Berechtigten' : 'Die Akten gehen auf',
        (copied ? siteName(line.origin) + ' → ' + local + '. ' + faction + ' übernehmen die Regel. ' : faction + ' ändern die Regel im Bereich ' + local + '. ') + ruleLabel(line.to) + '.'
      ];
    }
    case 'counter':
      return [
        line.amplified ? 'Die Widerlegung bringt beiden Publikum' : 'Widerspruch auf der Bühne',
        faction + ' greifen im Bereich ' + local + ' die Erzählung der Seite ' + tribeName(line.peer) + ' an. '
          + (line.amplified ? 'Auch die angegriffene Geschichte gewinnt Reichweite.' : line.proof ? 'Ein Prüfbericht stützt den öffentlichen Einwand.' : 'Der Gegenruf verändert die Aufmerksamkeit.')
      ];
    case 'work':
      return [
        line.blocked ? 'Der Zuschlag gilt leider nur am Schreibtisch' : 'Das Geld kommt am anderen Ende an',
        siteName(line.origin) + ' → ' + local + '. ' + faction + ' haben den Betrieb finanziert. '
          + (line.blocked ? 'Die dortige Lizenz blockiert den Start.' : 'Der Betrieb startet und verändert die Infrastruktur.')
      ];
    case 'alliance':
      return [
        line.accepted ? 'Ein Bündnis wird handlungsfähig' : 'Das Bündnis kommt nicht zustande',
        faction + ' und die ' + collective(line.peer) + ' ' + (line.accepted ? 'legen Mittel und Zugriff zusammen.' : 'haben am gewählten Ort noch zu wenig gemeinsam.')
      ];
    case 'campaign':
      return [
        line.established ? 'Die Reaktion auf die Reaktion' : 'Die Debatte wechselt den Ort',
        local + ' → ' + siteName(line.target) + '. ' + faction + ' tragen die Debatte weiter. '
          + (line.proof ? 'Ein Prüfbericht geht mit.' : 'Die Reichweite wächst auch ohne Prüfbericht.')
      ];
    case 'commission':
      return [
        'Budget ist eine Ansage mit Personal',
        local + ' → ' + siteName(line.target) + '. ' + faction + ' finanzieren den Betrieb. Über den Start entscheidet in der nächsten Runde die Regel am Ziel.'
      ];
    case 'influence':
      return [
        axes[line.axis] + ' · ' + local,
        (line.from.owner !== line.to.owner
          ? 'Die ' + collective(line.to.owner) + ' übernehmen den Zugriff'
          : faction + ' verschieben den Einfluss von ' + line.from.grip + ' auf ' + line.to.grip) + '.'
      ];
    case 'finding': return ['Ein Prüfbericht liegt vor', faction + ' legen im Bereich ' + local + ' einen eigenen Bericht vor.'];
    case 'narrative': return ['Reichweite · ' + local, faction + ' erreichen ' + line.to + ' Reichweitenpunkte.'];
    case 'blocked': return ['Der Zug verliert seine Grundlage', 'Ein früherer Eingriff in derselben Runde versperrt den geplanten Zug der Seite ' + tribeName(line.actor) + '.'];
    case 'income': return ['Mehr Mittel', faction + ' erhalten ' + line.amount + ' Budget.'];
    case 'move': return [actionTitle(line.action), faction + ' ziehen im Bereich ' + local + '.'];
    default: return ['Ohne Zug', faction + ' finden keinen weiteren Zug.'];
  }
}

function logItem(line, withTitle) {
  const [title, body] = titleAndText(line);
  const li = element('li');
  li.append(element('strong', withTitle ? title : 'Runde ' + line.round + ' · ' + title + '. '), body);
  return li;
}

function populate() {
  for (const id of IDs) {
    const option = element('option', tribeName(id));
    option.value = id;
    byId('actor').append(option);
  }
  for (const [id, info] of Object.entries(sites)) {
    const option = element('option', info.name);
    option.value = id;
    byId('where').append(option);
  }
}

function renderPlaces(world) {
  const latest = world.events.filter(event => event.round === world.round);
  byId('places').replaceChildren(...Object.entries(sites).map(([id, info]) => {
    const node = element('article', '', 'place');
    const button = element('button', info.name, 'place-button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(id === site));
    button.dataset.site = id;
    button.onclick = () => {
      site = id;
      render();
      byId('places').querySelector('[data-site="' + id + '"]').focus();
    };
    const currentSite = world.sites[id];
    const list = element('dl', '', 'axis-list');
    for (const [axis, label] of Object.entries(axes)) {
      const track = currentSite.tracks[axis];
      const changed = latest.some(event => event.type === 'influence' && event.site === id && event.axis === axis);
      const entry = element('div', '', 'axis' + (changed ? ' changed' : ''));
      entry.style.setProperty('--tribe', tribes[track.owner].color);
      entry.append(element('dt', label), element('dd', tribeName(track.owner) + (track.grip ? ' · ' + track.grip : ' · umkämpft')));
      list.append(entry);
    }
    node.append(button, element('p', ruleLabel(currentSite.rule), 'rule'), list);
    return node;
  }));
}

function renderScore(world) {
  byId('seat').replaceChildren(...IDs.map(id => {
    const result = factionResult(world, id);
    const card = element('div', '', 'score');
    card.style.setProperty('--tribe', tribes[id].color);
    card.append(element('b', tribeName(id)));
    const budget = world.factions[id].budget;
    card.append(element('span', budget + ' Budget · ' + result.centers + ' von 24 Feldern'), element('span', result.rules + ' Regeln · ' + result.works + ' Betriebe'));
    return card;
  }));
}

function moveButton(move) {
  const button = element('button', '', 'move');
  button.type = 'button';
  button.dataset.move = move.id;
  const active = plan[actor]?.id === move.id && plan[actor]?.site === move.site;
  button.setAttribute('aria-pressed', String(active));
  button.append(element('b', move.title), element('span', move.description), element('small', move.cost + ' Budget'));
  button.onclick = () => {
    if (active) delete plan[actor];
    else plan[actor] = move;
    const wasOpen = byId('more').open;
    render();
    byId('more').open = wasOpen;
    [...document.querySelectorAll('[data-move]')].find(item => item.dataset.move === move.id)?.focus();
  };
  return button;
}

function renderMovements(world, finished) {
  byId('mode').value = mode;
  byId('actor').value = actor;
  byId('where').value = site;
  byId('actor-label').hidden = mode === 'observer';
  byId('move-area').hidden = mode === 'observer' || finished;
  const actorLine = mode === 'observer'
    ? 'Die vier Tribes ziehen eigenständig. Du kannst jederzeit übernehmen.'
    : tribes[actor].doctrine;
  byId('doctrine').textContent = finished ? 'Die Partie ist beendet. Die Regeln, Betriebe und Einflussfelder stehen auf dem Brett.' : actorLine;
  const available = mode === 'observer' || finished ? [] : choicesAt(world, actor, site);
  const listed = available.slice(0, 3);
  const more = available.slice(3);
  byId('moves').replaceChildren(...listed.map(moveButton));
  byId('more-moves').replaceChildren(...more.map(moveButton));
  byId('more').hidden = !more.length;
  if (!more.length) byId('more').open = false;
  byId('queued').textContent = Object.entries(plan).map(([id, move]) => tribeName(id) + ' · ' + move.title + ' · ' + siteName(move.site)).join(' / ');
  byId('advance').textContent = mode === 'observer' ? 'Eine Runde ansehen' : 'Runde spielen';
  byId('advance').disabled = finished || timer !== null || (mode !== 'observer' && !Object.keys(plan).length);
  byId('play').hidden = mode !== 'observer' || timer !== null;
  byId('play').disabled = finished;
  byId('intervene').hidden = mode !== 'observer' || finished;
  byId('pause').hidden = timer === null;
  byId('undo').disabled = history.length <= 1;
  byId('reset').disabled = history.length <= 1;
  byId('evaluate').disabled = finished || !Object.keys(plan).length || timer !== null;
}

function renderNarratives(world) {
  const text = Object.entries(world.sites).flatMap(([id, panel]) =>
    Object.entries(panel.claims).map(([owner, value]) => {
      const basis = { review: 'mit Prüfbericht', counter: 'Widerspruch', claim: 'Behauptung' }[value.basis];
      return element('p', siteName(id) + ' · ' + tribeName(owner) + ' · Gehör ' + value.reach + ' · ' + basis);
    })
  );
  byId('claims').replaceChildren(...(text.length ? text : [element('p', 'Die erste öffentliche Aussage steht noch aus.')]));
  byId('pacts').textContent = world.pacts.length ? world.pacts.map(pair => pair.map(tribeName).join(' und ')).join(' · ') : 'Noch kein Bündnis.';
}

function render() {
  const world = current();
  const finished = world.round >= rounds;
  byId('round-status').textContent = finished ? '6 von 6 Runden' : 'Runde ' + (world.round + 1) + ' von ' + rounds;
  byId('run-status').textContent = finished ? 'Endstand' : timer !== null ? 'Läuft' : world.round ? 'Bereit' : 'Startlage';
  renderPlaces(world);
  renderScore(world);
  renderMovements(world, finished);
  renderNarratives(world);

  const feed = world.events.filter(line => line.round === world.round && line.type !== 'income');
  const major = feed.map((line, index) => ({ index, line }))
    .sort((a, b) => effectPriority[a.line.type] - effectPriority[b.line.type])
    .slice(0, 4)
    .sort((a, b) => a.index - b.index);
  byId('scene').hidden = !major.length;
  byId('beats').replaceChildren(...major.map(({ line }) => logItem(line, true)));
  byId('journal').replaceChildren(...world.events.map(line => logItem(line, false)));
  byId('variants').replaceChildren();
}

function step(usePlan = true) {
  const next = advanceWorld(current(), usePlan ? plan : {});
  if (next === current()) return;
  history.push(next);
  plan = {};
  if (next.round === rounds) stop();
  render();
}

function changeMode(value) {
  stop();
  plan = {};
  mode = value;
  if (mode === 'single') actor = singleActor;
  render();
}

function projection(world, orders) {
  let result = advanceWorld(world, orders);
  while (result.round < rounds) result = advanceWorld(result);
  return result;
}

function projectionCard(world, label) {
  const article = element('article', '', 'variant');
  article.append(element('h3', label));
  for (const id of IDs) {
    const result = factionResult(world, id);
    article.append(element('p', tribeName(id) + ' · ' + result.centers + ' Felder · ' + result.rules + ' Regeln · ' + result.works + ' Betriebe'));
  }
  const rules = Object.entries(world.sites).filter(([, panel]) => panel.rule.type !== 'existing');
  if (rules.length) article.append(element('p', rules.map(([id, panel]) => siteName(id) + ' · ' + ruleLabel(panel.rule)).join(' / ')));
  return article;
}

populate();
byId('mode').onchange = e => changeMode(e.target.value);
byId('actor').onchange = e => {
  actor = e.target.value;
  if (mode === 'single') {
    singleActor = actor;
    plan = {};
  }
  render();
};
byId('where').onchange = e => { site = e.target.value; render(); };
byId('advance').onclick = () => step(mode !== 'observer');
byId('play').onclick = () => {
  if (timer !== null || current().round === rounds) return;
  timer = setInterval(() => step(false), 3500);
  step(false);
  if (timer !== null) byId('pause').focus();
};
byId('pause').onclick = () => { stop(); render(); byId('play').focus(); };
byId('intervene').onclick = () => { changeMode('single'); byId('actor').focus(); };
byId('undo').onclick = () => {
  stop();
  if (history.length > 1) history.pop();
  plan = {};
  render();
};
byId('reset').onclick = () => {
  stop();
  history = [beginWorld()];
  plan = {};
  render();
};
byId('evaluate').onclick = () => {
  const start = current();
  const a = projection(start, {});
  const b = projection(start, plan);
  byId('variants').replaceChildren(projectionCard(a, 'Alle handeln eigenständig'), projectionCard(b, 'Mit deinem Eingriff'));
};
render();
