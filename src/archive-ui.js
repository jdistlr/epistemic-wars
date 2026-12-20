import {
  archiveChoices,
  archiveExample,
  archiveLedger,
  archiveScene,
  archiveTurn,
  beginArchive,
  stages
} from './archive.js?v=0.3.1';

const byId = id => document.getElementById(id);
let history = [beginArchive()];
let saved = null;
let timer = null;
const current = () => history.at(-1);

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function advance(id, focus = false) {
  const next = archiveTurn(current(), id);
  if (next === current()) return;
  history.push(next);
  render(focus);
}

function results(state) {
  return [
    ['Erster Befund', state.correction],
    ['Prüfträger', state.holder],
    ['Widerspruchsrecht', state.rule],
    ['Nächster Hinweis', state.second]
  ];
}

function rows(values) {
  return values.map(([label, copy]) => {
    const row = document.createElement('div');
    row.append(element('dt', label), element('dd', copy));
    return row;
  });
}

function comparisonCard(title, state) {
  const card = document.createElement('article');
  const list = document.createElement('dl');
  list.append(...rows(results(state)));
  card.append(element('h3', title), list);
  return card;
}

function render(focus = false) {
  const state = current();
  const scene = archiveScene(state);
  const completed = !scene;
  const previous = history.at(-2);
  const actionLog = state.log.at(-1);
  byId('archive-stages').replaceChildren(...stages.map((title, index) => {
    const item = element('li', title);
    if (index === state.step) item.setAttribute('aria-current', 'step');
    if (index < state.step) item.className = 'complete';
    return item;
  }));
  byId('archive-scene-title').textContent = scene?.title ?? 'Was der nächste Fall erbt';
  byId('archive-description').textContent = scene?.description ?? 'Der erste Befund ist aufgearbeitet. An der Gegenprobe zeigt sich, wer den nächsten Hinweis überprüfen kann.';
  byId('archive-question').textContent = scene?.question ?? '';
  byId('archive-question').hidden = completed;
  byId('archive-consequence').textContent = actionLog?.consequence ?? '';
  byId('archive-consequence').hidden = !actionLog;
  byId('archive-actions').hidden = completed || timer !== null;
  byId('archive-actions').replaceChildren(...archiveChoices(state).map(action => {
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = Boolean(action.blocked);
    button.append(element('strong', action.label), element('span', action.blocked || action.help));
    button.onclick = () => advance(action.id, true);
    return button;
  }));
  byId('archive-results').hidden = !completed;
  byId('archive-results').replaceChildren(...rows(results(state)));
  byId('archive-clock').textContent = state.days + (state.days === 1 ? ' Tag' : ' Tage') + ' seit dem Fund · ' + state.mobilized + (state.mobilized === 1 ? ' beteiligte Gruppe' : ' beteiligte Gruppen');
  const oldLedger = previous ? archiveLedger(previous) : [];
  byId('archive-ledger').replaceChildren(...archiveLedger(state).map(({ center, value }, i) => {
    const row = document.createElement('div');
    if (oldLedger[i] && oldLedger[i].value !== value) {
      row.className = 'archive-changed';
      row.title = 'Vorher: ' + oldLedger[i].value;
    }
    row.append(element('dt', center), element('dd', value));
    return row;
  }));
  const log = state.log.map(entry => {
    const line = document.createElement('li');
    line.append(element('strong', entry.title + ' · ' + entry.choice), element('p', entry.consequence));
    return line;
  });
  byId('archive-log').replaceChildren(...(log.length ? log : [element('li', 'Noch kein Zug.')]));
  byId('archive-watch').hidden = state.step !== 0 || timer !== null;
  byId('archive-pause').hidden = timer === null;
  byId('archive-replay').hidden = state.step === 0;
  byId('archive-back').disabled = history.length === 1;
  byId('archive-compare').hidden = !saved;
  if (saved) {
    byId('archive-compare').replaceChildren(comparisonCard('Gemerkter Verlauf', saved), comparisonCard('Dein Verlauf', state));
  }
  if (focus) byId('archive-scene-title').focus();
}

byId('archive-back').onclick = () => {
  stop();
  if (history.length > 1) history.pop();
  render(true);
};
byId('archive-replay').onclick = () => {
  stop();
  saved = current();
  history = [beginArchive()];
  render(true);
};
byId('archive-watch').onclick = () => {
  if (current().step !== 0 || timer !== null) return;
  timer = setInterval(() => {
    if (byId('play').hidden) {
      stop();
      render();
      return;
    }
    const next = archiveExample[current().step];
    if (next) advance(next);
    if (current().step >= archiveExample.length) {
      stop();
      render();
    }
  }, 2900);
  render();
};
byId('archive-pause').onclick = () => {
  stop();
  render(true);
};
addEventListener('hashchange', () => {
  if (location.hash !== '#play' && timer !== null) {
    stop();
    render();
  }
});
render();
