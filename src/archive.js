export const stages = ['Fund', 'Prüfung', 'Infrastruktur', 'Abkommen', 'Gegenprobe'];

const scenes = [
  {
    title: 'Das offene Archiv',
    description: 'Die Messwerte in einer veröffentlichten Studie fallen einem Prüfkollektiv auf. Am Abend tagt die Redaktion. Ein anderes Journal hat seine Originaldaten geschlossen. In dessen Akte ist nichts Auffälliges vermerkt.',
    question: 'Wie bringst du den Fund zur Prüfung?',
    actions: [
      { id: 'public', label: 'Den Befund öffentlich einordnen', help: 'Die Redaktion reagiert schnell. Die erste Deutung macht bereits die Runde.' },
      { id: 'quiet', label: 'Die Originale zuerst sichern', help: 'Das Kollektiv behält Zugriff. Die Redaktion bekommt weniger öffentlichen Druck.' },
      { id: 'letter', label: 'Redaktion und Labor gemeinsam anschreiben', help: 'Du nutzt das Verfahren des Journals. Das Labor erhält ein Recht auf Stellungnahme.' }
    ]
  },
  {
    title: 'Eine Auffälligkeit, zwei Geschichten',
    description: 'Der Hinweis betrifft zwei Messreihen. Auf der öffentlichen Bühne wird daraus bereits ein Urteil über die ganze Studie. Wer tatsächlich nachmisst, entscheidet auch, welche Erklärung übrig bleibt.',
    question: 'Wer bekommt den Prüfauftrag?',
    actions: [
      { id: 'independent', label: 'Zwei unabhängige Teams beauftragen', help: 'Kostet 2 Mittel und 4 Tage. Beide Teams erhalten Zugang.' },
      { id: 'institution', label: 'Die Nachmessung der Redaktion nutzen', help: 'Kostet 1 Mittel und 2 Tage. Die Redaktion verwahrt die Originale.' },
      { id: 'vendorCheck', label: 'Den Prüfdienst einsetzen', help: 'Kostet 1 Mittel und 1 Tag. Der Vertrag gibt dem Dienst Zugang, die Zuordnung bleibt offen.' }
    ]
  },
  {
    title: 'Der nächste Fund wartet schon',
    description: 'Ein Verdacht ist geklärt, ein anderer entkräftet. Gleichzeitig liegen sechs neue Hinweise an. Der Förderrat bietet Mittel für einen dauerhaften Prüfweg an. Der Anbieter hat die erste Vertragsfassung bereits geschrieben.',
    question: 'Welche Prüfung kann dauerhaft arbeiten?',
    actions: [
      { id: 'network', label: 'Ein gemeinsames Prüflabor finanzieren', help: 'Kostet 2 Mittel. Zwei unabhängige Teams können die Methode verwenden.' },
      { id: 'vendor', label: 'Rechenkapazität im Paket einkaufen', help: 'Der Förderrat gibt 2 Mittel dazu. Ein Anbieter bearbeitet die Warteschlange.' },
      { id: 'journal', label: 'Beim Verfahren der Redaktion bleiben', help: 'Kostet jetzt keine Mittel. Die Redaktion vergibt weiter jeden Prüfauftrag.' }
    ]
  },
  {
    title: 'Die Klausel im Anhang',
    description: 'Auf dem Podium heißt es: »Ab heute kann uns jeder überprüfen.« Im Anhang steht, wer beim nächsten Fall Originale sehen darf und welche Hinweise im Verfahren überhaupt zählen.',
    question: 'Welche Regel schreibst du in den Beschluss?',
    actions: [
      { id: 'open', label: 'Unabhängigen Widerspruch absichern', help: 'Kostet 1 Mittel. Ein qualifiziertes Team kann ohne Freigabe prüfen.' },
      { id: 'delegate', label: 'Freigaben beim Prüfträger belassen', help: 'Der Träger bleibt für den Betrieb zuständig und kann weitere Einwände zurückstellen.' },
      { id: 'dissent', label: 'Den Vorbehalt öffentlich protokollieren', help: 'Der Befund bleibt sichtbar. Ein neuer Prüfweg kommt vorerst nicht zustande.' }
    ]
  },
  {
    title: 'Die Gegenprobe',
    description: 'Eine Nachwuchsgruppe meldet einen neuen Fehlerhinweis. Die Studie stammt diesmal aus dem Prüfnetzwerk selbst. Es sind dieselben Originale, dieselbe Anfrage und dieselbe Frist in jedem Verlauf.',
    question: 'Wie setzt du die neue Ordnung unter Belastung?',
    actions: [
      { id: 'test', label: 'Den vorgesehenen Prüfweg nutzen', help: 'Die gerade beschlossenen Zugangsrechte entscheiden über den Ausgang.' },
      { id: 'appeal', label: 'Eine alternative Prüfung finanzieren', help: 'Kostet 2 Mittel und 2 Tage. Klärt den Einzelfall auch ohne regulären Zugang.' },
      { id: 'whistle', label: 'Die Zugangsfrage öffentlich machen', help: 'Die Gruppe wird gehört. Eine öffentliche Nachfrage ersetzt die Prüfung nicht.' }
    ]
  }
];

const costs = { independent: 2, institution: 1, vendorCheck: 1, network: 2, open: 1, appeal: 2 };

export function beginArchive() {
  return {
    step: 0,
    days: 0,
    funds: 5,
    access: 'öffentliches Archiv',
    checked: 0,
    confirmed: 0,
    rejected: 0,
    review: 'offen',
    holder: 'Redaktion',
    queue: 6,
    correction: 'ausstehend',
    rule: 'vorläufig',
    second: 'offen',
    narrative: 'interner Hinweis',
    mobilized: 1,
    log: []
  };
}

export function archiveScene(state) {
  return scenes[state.step] ?? null;
}

function reasonUnavailable(state, id) {
  if (id === 'appeal' && state.rule === 'direktes Einsichtsrecht') return 'Der direkte Prüfweg ist bereits offen.';
  if ((costs[id] ?? 0) > state.funds) return 'Dafür fehlen freie Mittel.';
  if (id === 'open' && state.holder === 'Prüfdienst' && state.review === 'Prüfdienst') {
    return 'Prüfvertrag und Infrastruktur liegen beim selben Anbieter. Das Gremium unterzeichnet das Zugangsrecht ohne zweite Prüfstelle nicht.';
  }
  return '';
}

export function archiveChoices(state) {
  return (archiveScene(state)?.actions ?? []).map(action => ({
    ...action,
    blocked: reasonUnavailable(state, action.id)
  }));
}

function applyArchiveAction(next, id) {
  switch (id) {
    case 'public':
      next.narrative = 'Verdacht auf die ganze Studie';
      next.mobilized += 2;
      return 'Der Fund wird geteilt. Ein reichweitenstarker Account spricht von einer manipulierten Studie. Die Redaktion eröffnet eine Prüfung.';
    case 'quiet':
      next.access = 'Originale beim Prüfkollektiv';
      next.days += 1;
      next.mobilized += 1;
      return 'Das Kollektiv sichert Originale und Herkunft. Die Fachöffentlichkeit erfährt erst beim Prüfauftrag vom Fall.';
    case 'letter':
      next.access = 'Archiv und Redaktion';
      next.days += 1;
      return 'Die Redaktion nimmt den Hinweis an. Sie verspricht eine Entscheidung nach der Stellungnahme des Labors.';
    case 'independent':
    case 'institution':
    case 'vendorCheck': {
      const review = {
        independent: ['zwei unabhängige Teams', 'zwei Prüfteams', 4],
        institution: ['Redaktion', 'Redaktion', 2],
        vendorCheck: ['Prüfdienst', 'Prüfdienst', 1]
      }[id];
      next.review = review[0];
      next.access = review[1];
      next.days += review[2];
      next.checked = 2;
      next.confirmed = 1;
      next.rejected = 1;
      return 'Die Wiederholungsprüfung bestätigt einen Fehler in einer Messreihe. Die zweite Auffälligkeit entpuppt sich als fehlerhafte Zuordnung. Der weitergehende Vorwurf bleibt unbelegt.';
    }
    case 'network':
      next.holder = 'Prüfverbund';
      next.access = 'zwei Prüfteams';
      next.queue -= 2;
      next.mobilized += 1;
      next.days += 2;
      return 'Der Förderrat finanziert den Aufbau eines gemeinsamen Prüfwegs. Ein zweites Team kann die Methode unabhängig einsetzen.';
    case 'vendor':
      next.holder = 'Prüfdienst';
      next.access = 'Prüfdienst';
      next.queue -= 4;
      next.funds += 2;
      return 'Die Förderung übernimmt die Vorfinanzierung. Der Dienst bearbeitet vier Hinweise und liefert die Zugangsregeln mit.';
    case 'journal':
      next.holder = 'Redaktion';
      next.access = 'Redaktion';
      next.queue -= 1;
      return 'Das Journal schließt einen weiteren Fall ab. Jede zusätzliche Einsicht braucht weiterhin einen eigenen redaktionellen Auftrag.';
    case 'open':
      next.rule = 'direktes Einsichtsrecht';
      next.access = 'qualifizierte externe Prüfteams';
      next.correction = 'mit Prüfbericht veröffentlicht';
      next.narrative = 'Korrektur und ursprünglicher Verdacht';
      return 'Das Gremium veröffentlicht die Korrektur. Ein qualifiziertes externes Team darf künftige Fälle ohne Freigabe des Prüfträgers einreichen.';
    case 'delegate':
      next.rule = 'Freigabe durch den Prüfträger';
      next.correction = 'mit kurzer Stellungnahme veröffentlicht';
      next.narrative = 'Korrektur und ursprünglicher Verdacht';
      return 'Die Korrektur erscheint. Der Prüfträger behält das Recht, Einsicht und Aufnahme neuer Hinweise zu genehmigen.';
    case 'dissent':
      next.rule = 'kein gemeinsames Verfahren';
      next.correction = 'Gegenbefund öffentlich dokumentiert';
      next.narrative = 'öffentlicher Streit um die Entscheidung';
      next.mobilized += 1;
      return 'Das Kollektiv legt seinen Gegenbefund und den strittigen Vertrag offen. Das Gremium vertagt den Beschluss über das Zugangsrecht.';
    case 'test':
      if (next.rule === 'direktes Einsichtsrecht') {
        next.second = 'direkter Zugang · Gegenprobe möglich';
        next.days += 1;
        return 'Die Nachwuchsgruppe erhält die Originale am nächsten Tag. Auch der Fall aus dem eigenen Prüfnetzwerk kann unabhängig nachgemessen werden.';
      }
      next.second = 'Anfrage offen · keine unabhängige Prüfung';
      next.days += 3;
      return 'Die Gruppe erhält bis zur Frist keinen unabhängigen Zugang. Die vorliegende Meldung bleibt ein Verdacht.';
    case 'appeal':
      next.second = 'Sonderprüfung · Regel bleibt bestehen';
      next.days += 2;
      return 'Eine separate Finanzierung öffnet den Datensatz für diesen Fall. Der reguläre Zugang bleibt so, wie er im Beschluss steht.';
    case 'whistle':
      next.second = 'öffentliche Meldung · Verdacht ungeklärt';
      next.narrative = 'Streit um den Zugang';
      next.mobilized += 1;
      return 'Die Nachwuchsgruppe bekommt Aufmerksamkeit. Ohne die Originale kann sie den neuen Hinweis bis zur Frist nicht prüfen.';
  }
}

export function archiveTurn(state, id) {
  const action = archiveChoices(state).find(item => item.id === id);
  if (!action || action.blocked) return state;
  const next = { ...state, step: state.step + 1, funds: state.funds - (costs[id] ?? 0) };
  const consequence = applyArchiveAction(next, id);
  next.log = [...state.log, { title: stages[state.step], choice: action.label, consequence }];
  return next;
}

export function archiveLedger(state) {
  return [
    { center: 'Datenarchiv', value: state.access },
    { center: 'Fachprüfung', value: state.checked ? state.confirmed + ' bestätigt · ' + state.rejected + ' entkräftet' : 'Zwei Auffälligkeiten offen' },
    { center: 'Redaktion', value: state.correction },
    { center: 'Förderung', value: state.funds + ' freie Mittel' },
    { center: 'Prüfinfrastruktur', value: state.holder + ' · ' + state.queue + ' Hinweise offen' },
    { center: 'Öffentliche Bühne', value: state.narrative }
  ];
}

export const archiveExample = ['public', 'independent', 'vendor', 'delegate'];
