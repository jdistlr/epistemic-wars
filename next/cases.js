export const tribes = {
  dissent: {
    name: 'Entzauberte', role: 'Öffentlichkeit herstellen', color: '#ffc090',
    aim: 'Die zuständige Stelle antwortet öffentlich auf deinen Einwand.',
    asset: 'Eine Veröffentlichung, die eine Antwortpflicht auslöst.',
    start: 'Veröffentliche den Einwand zur Aussage über den gesamten Betrieb.',
    risk: 'Die Antwort kann zeigen, dass deine öffentliche Anklage zu weit ging.',
    focus: 'review', strategy: ['publish-objection', 'file-appeal', 'publish-finding']
  },
  reform: {
    name: 'Reformer', role: 'Gegenprüfung ermöglichen', color: '#aadbca',
    aim: 'Ein unabhängiger Prüfbericht liegt vor und die zuständige Stelle führt ihn in der Entscheidung an.',
    asset: 'Zugriff auf die Originale und einen unabhängigen Prüfweg, solange er zugelassen ist.',
    start: 'Beantrage eine Gegenprüfung, solange ein Termin frei ist.',
    risk: 'Ein exklusiver Vertrag kann den nächsten Prüfauftrag an den Betreiber binden.',
    focus: 'review', strategy: ['request-review', 'publish-finding', 'publish-objection']
  },
  order: {
    name: 'Institutionelle', role: 'Entscheidungen umsetzen', color: '#d9c4fa',
    aim: 'Der Betrieb startet bis Ende Runde 4.',
    asset: 'Das Mandat zur Vergabe und Zugriff auf das gemeinsame Budget.',
    start: 'Vergleiche, was der schnelle Vertrag und der zweite Prüfweg kosten.',
    risk: 'Deine Unterschrift kann dem Betreiber die Kontrolle über seine eigene Prüfung verschaffen.',
    focus: 'project', strategy: ['admit-review', 'answer-objection', 'award-open', 'award-exclusive', 'open-file']
  },
  scale: {
    name: 'Disruptoren', role: 'Einen Betrieb übernehmen', color: '#a9caff',
    aim: 'Der Betrieb läuft unter deiner Zuständigkeit.',
    asset: 'Die Kapazität, einen erteilten Auftrag auszuführen.',
    start: 'Lege die Vertragsbedingungen offen. Nach dem Zuschlag kannst du den Betrieb vorbereiten.',
    risk: 'Ein zugelassener zweiter Prüfweg macht deine Bescheinigung unabhängig überprüfbar.',
    focus: 'project', strategy: ['start-work', 'publish-offers', 'publish-finding', 'publish-objection']
  }
};

export const axes = [
  { id: 'access', name: 'Daten & Archive', question: 'Wer hat die Originale?', effect: 'Zugriff erlaubt die Arbeit mit einer konkreten Fassung.' },
  { id: 'review', name: 'Prüfung', question: 'Was ist geprüft?', effect: 'Ein Bericht zeigt, was die Daten für genau diese Aussage hergeben.' },
  { id: 'voice', name: 'Öffentliche Bühne', question: 'Welche Fassung ist angekommen?', effect: 'Ein veröffentlichter Einwand löst in diesem Verfahren eine öffentliche Antwortpflicht aus.' },
  { id: 'funding', name: 'Geld & Personal', question: 'Was kann noch bezahlt werden?', effect: 'Gebundene Mittel fehlen beim anderen Vorgang.' },
  { id: 'authority', name: 'Titel & Mandate', question: 'Wer kann verbindlich entscheiden?', effect: 'Das Mandat bestimmt, wer unterschreibt. Die Vertragsklausel bestimmt, wer prüfen darf.' },
  { id: 'operations', name: 'Infrastruktur', question: 'Wer kann liefern?', effect: 'Erst die Ausführung macht einen unterschriebenen Auftrag zum Betrieb.' }
];

export const cases = {
  industry: {
    name: 'Konzerntransformation',
    short: 'Konzern',
    project: 'Qualitätsprüfung vergeben',
    review: 'Erfolgsbericht gegenprüfen',
    setting: 'Die neue Qualitätsprüfung soll in sechs Werken laufen. Vor der Vergabe kursiert bereits ein Erfolgsbericht des Anbieters.',
    asset: 'Messprotokolle der Pilotwerke',
    metric: 'weniger Fehlalarme bei der Qualitätsprüfung',
    observed: ['Werk Nord', 'Werk West', 'Werk Süd'],
    proposed: ['Werk Nord', 'Werk West', 'Werk Süd', 'Werk Ost', 'Werk Mitte', 'Werk Hafen'],
    draft: 'In allen sechs Werken wurden nach Einführung der Qualitätsprüfung weniger Fehlalarme beobachtet.',
    observedDirection: 'decrease', claimDirection: 'decrease',
    source: 'Im Pilot wurden in drei Werken weniger Fehlalarme beobachtet.',
    outcome: 'Die neue Qualitätsprüfung läuft.',
    rules: {
      budget: 3, signBy: 2, reviewBy: 3, end: 4, reviewCost: 1, disclosureCost: 1,
      awardCost: 2, mandate: 'order', operator: 'scale', independent: 'reform',
      readers: ['order', 'reform'], commissioners: ['order', 'reform'], appellants: ['dissent', 'reform']
    }
  },
  science: {
    name: 'Wissenschaft und Förderung',
    short: 'Wissenschaft',
    project: 'Prüfdienst für die Studienreihe vergeben',
    review: 'Vorläufigen Studienbefund gegenprüfen',
    setting: 'Vier Labore sollen auf dasselbe Messverfahren umsteigen. Ein Bericht erklärt es bereits für alle Standorte als erprobt.',
    asset: 'Messreihen der beiden Pilotlabore',
    metric: 'geringere Schwankung der Messwerte',
    observed: ['Labor Nord', 'Labor Süd'],
    proposed: ['Labor Nord', 'Labor Süd', 'Labor Ost', 'Labor West'],
    draft: 'In allen vier Laboren wurde mit dem Verfahren eine geringere Schwankung der Messwerte beobachtet.',
    observedDirection: 'decrease', claimDirection: 'decrease',
    source: 'Geringere Schwankungen wurden in zwei Pilotlaboren gemessen.',
    outcome: 'Der Prüfdienst für die Studienreihe arbeitet.',
    rules: {
      budget: 4, signBy: 3, reviewBy: 4, end: 4, reviewCost: 2, disclosureCost: 1,
      awardCost: 2, mandate: 'order', operator: 'scale', independent: 'reform',
      readers: ['order', 'reform', 'dissent'], commissioners: ['order', 'reform'], appellants: ['dissent', 'reform']
    }
  }
};
