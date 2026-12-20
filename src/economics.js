export const baseline = {
  established: { units: 100, price: 100, hoursPerUnit: 10, extraCost: 10 },
  newWork: { units: 0, price: 0, hoursPerUnit: 0, extraCost: 0 },
  acquired: { units: 0, price: 0, hoursPerUnit: 0, extraCost: 0 }
};

export const scenarios = [
  {
    id: 'renewals',
    title: 'Neues Geschäft fängt den Preisrückgang ab',
    explanation: 'Das Bestandsgeschäft wird günstiger. Neue Aufträge im eigenen Geschäft gleichen die Lücke aus.',
    discriminator: 'Vergleiche Preise und Umfang bei Verlängerungen. Prüfe, wie viel tatsächlich aus neuen Leistungen stammt.',
    inputs: {
      established: { units: 100, price: 85, hoursPerUnit: 7, extraCost: 15 },
      newWork: { units: 15, price: 120, hoursPerUnit: 12, extraCost: 12 },
      acquired: baseline.acquired
    }
  },
  {
    id: 'volume',
    title: 'Der niedrigere Preis bringt mehr Aufträge',
    explanation: 'Das alte Angebot kostet weniger pro Einheit. Kunden nutzen es häufiger und der Erlös aus neuen Leistungen bleibt klein.',
    discriminator: 'Prüfe, ob die Menge vergleichbarer Leistungen bei sinkenden Stückpreisen wächst. Qualität und Vertragsumfang müssen vergleichbar bleiben.',
    inputs: {
      established: { units: 120, price: 85, hoursPerUnit: 7, extraCost: 15 },
      newWork: { units: 1, price: 100, hoursPerUnit: 10, extraCost: 10 },
      acquired: baseline.acquired
    }
  },
  {
    id: 'acquisitions',
    title: 'Ein Zukauf trägt den gesamten Zuwachs',
    explanation: 'Das bestehende Geschäft stagniert im Modell. Die zusätzliche Leistung stammt aus einem erworbenen Betrieb.',
    discriminator: 'Trenne Beiträge der neuen Gesellschaften vom vergleichbaren Bestand. Prüfe später, ob erworbene Fähigkeiten auch eigenes Folgegeschäft erzeugen.',
    inputs: {
      established: { units: 100, price: 100, hoursPerUnit: 7, extraCost: 15 },
      newWork: baseline.newWork,
      acquired: { units: 3, price: 100, hoursPerUnit: 9, extraCost: 12 }
    }
  }
];

const laborRate = 7;

export function evaluate(inputs) {
  const segments = Object.fromEntries(Object.entries(inputs).map(([id, input]) => {
    const { units, price, hoursPerUnit, extraCost } = input;
    if (![units, price, hoursPerUnit, extraCost].every(value => Number.isFinite(value) && value >= 0)) {
      throw new RangeError('Ungültiger Modellwert');
    }
    const revenue = units * price;
    const hours = units * hoursPerUnit;
    const deliveryCost = hours * laborRate + units * extraCost;
    return [id, { units, price, hours, revenue, deliveryCost }];
  }));
  const items = Object.values(segments);
  const sum = key => items.reduce((total, entry) => total + entry[key], 0);
  const revenue = sum('revenue');
  const comparableRevenue = segments.established.revenue + segments.newWork.revenue;
  const deliveryCost = sum('deliveryCost');
  return {
    segments,
    revenue,
    comparableRevenue,
    acquiredRevenue: segments.acquired.revenue,
    hours: sum('hours'),
    deliveryCost,
    contribution: revenue - deliveryCost
  };
}

export function growth(current, base) {
  if (base <= 0) throw new RangeError('Die Ausgangsbasis muss positiv sein');
  return (current - base) / base * 100;
}
