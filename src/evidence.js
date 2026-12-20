import { baseline, evaluate, growth, scenarios } from './economics.js?v=0.2.0';

const labels = {
  established: 'Bestand',
  newWork: 'Neue Leistungen',
  acquired: 'Zugekauft'
};
const numbers = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const byId = id => document.getElementById(id);
const base = evaluate(baseline);

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function render(scenario) {
  const out = evaluate(scenario.inputs);
  byId('scenario-title').textContent = scenario.title;
  byId('scenario-explanation').textContent = scenario.explanation;
  byId('scenario-discriminator').textContent = 'Daran lassen sich die Erklärungen unterscheiden. ' + scenario.discriminator;
  byId('ledger-body').replaceChildren(...Object.entries(out.segments).map(([id, part]) => {
    const row = document.createElement('tr');
    const heading = element('th', labels[id]);
    heading.scope = 'row';
    row.append(heading, ...[part.units, part.price, part.revenue, part.hours].map(value => element('td', part.units ? numbers.format(value) : '–')));
    return row;
  }));
  const summary = [
    ['Umsatzwachstum', numbers.format(growth(out.revenue, base.revenue)) + ' %'],
    ['Wachstum ohne Zukäufe', numbers.format(growth(out.comparableRevenue, base.revenue)) + ' %'],
    ['Arbeitszeit', numbers.format(out.hours) + ' Stunden'],
    ['Umsatz abzüglich modellierter Lieferkosten', numbers.format(out.contribution) + ' GE']
  ];
  byId('scenario-summary').replaceChildren(...summary.map(([label, value]) => {
    const item = document.createElement('div');
    item.append(element('dt', label), element('dd', value));
    return item;
  }));
}

byId('scenario-options').replaceChildren(...scenarios.map((scenario, index) => {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'scenario';
  input.value = scenario.id;
  input.checked = index === 0;
  input.addEventListener('change', () => render(scenario));
  label.append(input, scenario.title);
  return label;
}));
render(scenarios[0]);
