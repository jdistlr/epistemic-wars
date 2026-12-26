import { actors, advance, begin, canRead, canSeeReport, forecast, goals, isFinished, movesFor, offerDetails, reviewAccess, reviewSummary, rulesOf } from './engine.js';
import { axes, cases, tribes } from './cases.js';

const byId = id => document.getElementById(id);
let history = [begin()];
let actor = 'order';
let mode = 'single';
let manualMode = 'single';
let focus = 'project';
let plans = {};
let playing = null;
let pendingCase = null;
const current = () => history.at(-1);

function element(tag, value = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function stop() {
  clearInterval(playing);
  playing = null;
}

function roleLabel(id) {
  return tribes[id].name;
}

function caseInfo(state) {
  return cases[state.caseId];
}

function projectStatus(state) {
  if (state.work?.status === 'running') return 'Betrieb läuft';
  if (state.work) return 'Start in Runde ' + state.work.due;
  if (state.contract) return 'Beauftragt';
  if (state.round > rulesOf(state).signBy) return 'Frist verstrichen';
  return 'Vergabe offen';
}

function reviewStatus(state) {
  if (state.review?.admitted) return 'Bericht berücksichtigt';
  if (state.review?.status === 'finished') return 'Bericht liegt vor';
  if (state.review) return 'Bericht in Runde ' + state.review.due;
  if (state.contract?.type === 'exclusive') return 'Unabhängige Prüfung gesperrt';
  if (state.round >= rulesOf(state).reviewBy) return 'Prüffrist erreicht';
  return 'Prüfung offen';
}

function addOption(id, value, label) {
  const node = element('option', label);
  node.value = value;
  byId(id).append(node);
}

function initialize() {
  for (const id of actors) {
    addOption('actor', id, roleLabel(id));
    addOption('table-actor', id, roleLabel(id));
  }
  for (const [id, info] of Object.entries(cases)) addOption('case', id, info.short);

  byId('fact-cards').replaceChildren(...axes.map(axis => {
    const box = element('article', '', 'sheet');
    box.append(element('h3', axis.name), element('p', axis.question), element('p', axis.effect));
    return box;
  }));
}

function jump(id) {
  byId(id).focus();
}

function setActor(id) {
  stop();
  actor = id;
  if (mode !== 'table') focus = tribes[id].focus;
  render();
}

function switchMode(value) {
  stop();
  if (value !== mode) plans = {};
  mode = value;
  if (mode !== 'observer') manualMode = mode;
  render();
}

function chooseCase(id) {
  stop();
  history = [begin(id)];
  plans = {};
  focus = tribes[actor].focus;
  render();
}

function step(orders) {
  if (isFinished(current())) return;
  history.push(advance(current(), orders));
  plans = {};
  if (isFinished(current())) stop();
  render();
}

function pickMove(id) {
  const command = { id, focus };
  if (mode === 'single') {
    step({ [actor]: command });
    jump('decision');
  } else if (mode === 'table') {
    if (plans[actor]?.id === id && plans[actor].focus === focus) delete plans[actor];
    else plans[actor] = command;
    render();
    byId('actions').querySelector('[data-move="' + id + '"]')?.focus();
  }
}

function renderBriefs(state) {
  const data = caseInfo(state);
  const items = [
    { id: 'project', name: data.project, status: projectStatus(state) },
    { id: 'review', name: data.review, status: reviewStatus(state) }
  ];
  byId('briefs').replaceChildren(...items.map(item => {
    const button = element('button', '', 'brief');
    button.type = 'button';
    button.dataset.focus = item.id;
    button.setAttribute('aria-pressed', String(focus === item.id));
    button.append(element('b', item.name), element('span', item.status));
    button.onclick = () => {
      focus = item.id;
      render();
      byId('briefs').querySelector('[data-focus="' + focus + '"]').focus();
    };
    return button;
  }));
}

function renderDecision(state) {
  const data = caseInfo(state);
  const rules = rulesOf(state);
  const project = focus === 'project';
  const finished = isFinished(state);
  byId('decision-title').textContent = project ? data.project : data.review;
  byId('deadline').textContent = finished ? 'Endstand' : (project ? 'Vergabe' : 'Prüfung') + ' bis Runde ' + (project ? rules.signBy : rules.reviewBy);
  byId('question').textContent = project
    ? 'Wie schnell soll der Betrieb starten, und wer darf den Anbieter danach überprüfen?'
    : state.claimVersions[1].text;
  byId('facts').replaceChildren(...[
    state.budget + ' Budget frei',
    project ? projectStatus(state) : reviewStatus(state),
    project ? 'Mandat bei den Institutionellen' : state.fileOpen ? 'Originale öffentlich' : 'Originale mit Zugang'
  ].map(text => element('span', text, 'fact')));

  let explanation = '';
  if (project && state.contract?.type === 'exclusive') {
    explanation = 'Prüfklausel: Nur der Betreiber ist zugelassen. Geht es um ihn selbst, steht keine unabhängige Prüfung zur Verfügung.';
  } else if (project && state.contract?.type === 'open') {
    explanation = 'Prüfklausel: Eine externe Prüfstelle darf die Aussage des Betreibers untersuchen.';
  } else if (!project && state.review?.status === 'finished') {
    explanation = canSeeReport(state, mode === 'observer' ? null : actor)
      ? reviewSummary(state.review) : 'Ein Bericht liegt vor. Sein Inhalt ist für diese Ansicht noch nicht freigegeben.';
  } else if (!project && state.contract?.type === 'exclusive' && !state.review) {
    explanation = reviewAccess(state).reason;
  }
  byId('explanation').textContent = explanation;
  byId('explanation').hidden = !explanation;
  byId('table-picker').hidden = mode !== 'table' || finished;

  const choices = mode === 'observer' || finished ? [] : movesFor(state, actor, focus);
  const valid = choices.filter(option => option.available).sort((a, b) => b.emphasis - a.emphasis);
  const blocked = choices.filter(option => !option.available);
  byId('actions').replaceChildren(...valid.map(option => {
    const button = element('button', '', 'action');
    button.type = 'button';
    button.dataset.move = option.id;
    button.append(element('b', option.label), element('span', option.detail));
    if (mode === 'table') button.setAttribute('aria-pressed', String(plans[actor]?.id === option.id && plans[actor]?.focus === focus));
    button.onclick = () => pickMove(option.id);
    return button;
  }));
  byId('blocked').replaceChildren(...blocked.map(option => {
    const item = element('li');
    item.append(element('b', option.label), ' · ' + option.reason);
    return item;
  }));
  byId('blocked-panel').hidden = !blocked.length;
  byId('blocked-panel').open = blocked.length > 0 && !valid.length;
}

function renderLedger(state) {
  const previous = history.at(-2);
  const recent = state.history.slice(previous?.history.length ?? 0);
  const data = caseInfo(state);
  const rules = rulesOf(state);
  const values = {
    access: state.fileOpen ? data.asset + ' öffentlich' : 'Zugang für ' + rules.readers.map(roleLabel).join(' und '),
    review: reviewStatus(state),
    voice: state.reply ? 'Stellungnahme liegt vor' : state.objection ? 'Öffentlicher Einwand gegen v2' : 'Aussage v2 veröffentlicht',
    funding: state.budget + ' Budget frei' + (state.contract?.reserve ? ' · ' + state.contract.reserve + ' für Prüfung gebunden' : ''),
    authority: state.contract ? offerDetails(state, state.contract.type).name : 'Vergabe durch ' + roleLabel(rules.mandate),
    operations: state.work?.status === 'running' ? 'Betrieb durch ' + roleLabel(state.contract.operator) : projectStatus(state)
  };
  byId('axes').replaceChildren(...axes.map(axis => {
    const row = element('div', '', 'axis' + (recent.some(event => event.axis === axis.id) ? ' changed' : ''));
    row.append(element('dt', axis.name), element('dd', values[axis.id]));
    return row;
  }));

  const evidence = byId('evidence-content');
  const access = mode === 'observer' ? state.fileOpen : canRead(state, actor);
  evidence.replaceChildren();
  for (const version of state.claimVersions) {
    const publicVersion = version.id !== 'v1';
    if (!access && !publicVersion) continue;
    const line = element('p');
    line.append(element('b', version.id + ' · '), version.text);
    evidence.append(line);
  }
  if (!access) evidence.append(element('p', 'Originale nur mit Zugangsrecht.'));
  if (canSeeReport(state, mode === 'observer' ? null : actor)) {
    evidence.append(element('p', reviewSummary(state.review)));
    if (state.review.unchecked.length) evidence.append(element('p', 'Offen bleiben: ' + state.review.unchecked.join(', ') + '.'));
  }

  byId('compare').replaceChildren();
  const valid = movesFor(state, rules.mandate, 'project').filter(option => option.available && option.id.startsWith('award-'));
  if (valid.length < 2) {
    byId('compare').append(element('p', 'Für einen Vergleich müssen beide Verträge noch zur Wahl stehen. Mit „Runde zurück“ gelangst du zu einer früheren Entscheidung.'));
  } else {
    const button = element('button', 'Zwei Varianten durchspielen', 'compact');
    button.type = 'button';
    button.onclick = () => {
      const results = valid.map(option => {
        const orders = { [rules.mandate]: { id: option.id, focus: 'project' } };
        const first = advance(state, orders);
        const end = forecast(state, orders);
        const box = element('div');
        const access = reviewAccess(first);
        box.append(
          element('p', option.label),
          element('p', first.review
            ? 'Gegenprüfung beauftragt. Der reservierte Termin ist genutzt.'
            : access.available ? 'Ein unabhängiger Prüfweg steht offen.' : access.reason),
          element('p', projectStatus(end) + ' · ' + reviewStatus(end))
        );
        return box;
      });
      byId('compare').replaceChildren(element('p', 'Beide Läufe beginnen mit derselben Lage. Nach der Vergabe ziehen die übrigen Seiten eigenständig.'), ...results);
    };
    byId('compare').append(button);
  }
}

function eventEntry(event) {
  const li = element('li');
  const reportRestricted = event.type === 'review-delivered' && !canSeeReport(current(), mode === 'observer' ? null : actor);
  const detail = reportRestricted ? 'Ergebnis noch nicht freigegeben.' : event.detail;
  li.append(element('b', event.title), element('span', roleLabel(event.actor) + ' · ' + detail));
  if (event.parent) {
    const cause = current().history.find(candidate => candidate.id === event.parent);
    if (cause) li.append(element('span', ' · Anlass: ' + cause.title));
  }
  return li;
}

function renderTimeline(state) {
  const previous = history.at(-2);
  const fresh = state.history.slice(previous?.history.length ?? 0);
  const priority = ['contract', 'review-delivered', 'move-blocked', 'work-running', 'report-admitted', 'appeal', 'slot-expired', 'review-ordered', 'objection'];
  const rank = event => priority.includes(event.type) ? priority.indexOf(event.type) : priority.length;
  const featured = [...fresh].sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  byId('timeline').hidden = !state.history.length;
  byId('beats').replaceChildren(...fresh.filter(event => featured.includes(event)).map(eventEntry));
  byId('history').replaceChildren(...state.history.map(eventEntry));
}

function renderTribes(state) {
  const result = goals(state);
  byId('tribe-cards').replaceChildren(...actors.map(id => {
    const info = tribes[id];
    const card = element('article', '', 'tribe');
    const select = element('button', id === actor && mode !== 'observer' ? 'Aktiver Tribe' : 'Diesen Tribe spielen', 'compact');
    select.type = 'button';
    select.disabled = id === actor && mode !== 'observer' || isFinished(state);
    select.onclick = () => { if (mode === 'observer') switchMode('single'); setActor(id); jump('decision'); };
    card.append(element('h3', info.name + ' · ' + info.role), element('p', info.aim), element('p', info.asset), element('p', info.start), element('p', info.risk), select);
    return card;
  }));
  byId('results').hidden = !isFinished(state);
  byId('scores').replaceChildren(...actors.map(id => {
    const card = element('div', '', 'result');
    card.append(element('h3', roleLabel(id)), element('p', result[id] ? 'Ziel erreicht' : 'Ziel offen'), element('p', tribes[id].aim));
    return card;
  }));
}

function render() {
  const state = current();
  const rules = rulesOf(state);
  const finished = isFinished(state);
  const data = caseInfo(state);
  byId('round-status').textContent = finished ? 'Partie beendet' : 'Runde ' + state.round + ' von ' + rules.end;
  byId('setting-title').textContent = data.name;
  byId('setting').textContent = data.setting;
  byId('actor-name').textContent = mode === 'observer' ? 'Du schaust zu' : (mode === 'table' ? 'Du planst für ' : 'Dein Tribe · ') + roleLabel(actor);
  byId('objective').textContent = mode === 'observer' ? 'Alle vier Seiten entscheiden eigenständig.' : tribes[actor].aim;
  byId('switch-mode').textContent = mode === 'observer' ? 'Übernehmen' : 'Zuschauen';
  byId('mode').value = mode;
  byId('actor').value = actor;
  byId('table-actor').value = actor;
  byId('case').value = state.caseId;
  byId('setup-note').textContent = 'Tribe und Spielweise wechseln im selben Spielstand. Ein anderer Schauplatz beginnt eine neue Partie.';

  byId('step').hidden = mode === 'single' || finished;
  byId('step').textContent = mode === 'observer' ? 'Eine Runde ansehen' : 'Runde ausführen';
  byId('step').disabled = Boolean(playing);
  byId('autoplay').hidden = mode !== 'observer' || finished;
  byId('autoplay').textContent = playing ? 'Pause' : 'Abspielen';
  byId('intervene').hidden = mode !== 'observer' || finished;
  byId('pass').hidden = mode === 'observer' || finished;
  byId('undo').disabled = history.length <= 1;
  byId('reset').disabled = history.length <= 1;
  const queue = Object.entries(plans).map(([id, command]) =>
    roleLabel(id) + ' · ' + (command ? (movesFor(state, id, command.focus).find(option => option.id === command.id)?.label ?? command.id) : 'passe')
  );
  byId('queue').hidden = mode !== 'table' || !queue.length;
  byId('queue').textContent = queue.join(' / ');

  renderBriefs(state);
  renderDecision(state);
  renderTimeline(state);
  renderLedger(state);
  renderTribes(state);
}

initialize();
document.querySelector('.header-link').onclick = () => { byId('fact-sheet').open = true; };
byId('switch-mode').onclick = () => switchMode(mode === 'observer' ? manualMode : 'observer');
byId('intervene').onclick = () => { switchMode(manualMode); jump('decision'); };
byId('mode').onchange = e => switchMode(e.target.value);
byId('actor').onchange = e => setActor(e.target.value);
byId('table-actor').onchange = e => setActor(e.target.value);
byId('case').onchange = e => {
  const selected = e.target.value;
  if (history.length === 1) chooseCase(selected);
  else {
    pendingCase = selected;
    byId('case').value = current().caseId;
    stop();
    render();
    byId('case-dialog').showModal();
  }
};
byId('case-dialog').onclose = () => {
  if (byId('case-dialog').returnValue === 'switch' && pendingCase) chooseCase(pendingCase);
  pendingCase = null;
  byId('case-dialog').returnValue = '';
};
byId('step').onclick = () => step(mode === 'observer' ? {} : plans);
byId('pass').onclick = () => {
  if (mode === 'single') step({ [actor]: null });
  else if (mode === 'table') { plans[actor] = null; render(); }
};
byId('autoplay').onclick = () => {
  if (playing) { stop(); render(); return; }
  playing = setInterval(() => step({}), 3600);
  step({});
};
byId('undo').onclick = () => {
  stop();
  if (history.length > 1) history.pop();
  plans = {};
  render();
};
byId('reset').onclick = () => chooseCase(current().caseId);
render();
