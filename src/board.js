export const roles = {
  dissent: { label: 'Entzauberte', aim: 'Bring den Befund in die Öffentlichkeit und halte die Geschichte auch nach einer Korrektur im Gespräch.', color: '#f3aa7a', funds: 2 },
  reform: { label: 'Reformer', aim: 'Sichere eine unabhängige Prüfung und erstreite dasselbe Recht für das nächste Team.', color: '#a9cab5', funds: 3 },
  order: { label: 'Institutionelle', aim: 'Bring den Befund ins offizielle Verfahren und behalte die Zuständigkeit für den nächsten Fall.', color: '#d8bcf2', funds: 4 },
  scale: { label: 'Disruptoren', aim: 'Räume die Warteschlange ab und mach deinen Prüfdienst zur Anlaufstelle für den nächsten Fall.', color: '#b2c9ec', funds: 5 }
};

const keys = Object.keys(roles);
export const rounds = [
  'Erste Meldung', 'Prüfauftrag', 'Förderrunde',
  'Neue Regel', 'Zweiter Fall', 'Gegenprobe'
];

export const settings = {
  science: {
    label: 'Das offene Archiv',
    subject: 'Zwei auffällige Messreihen',
    premise: 'Eine Studie gerät wegen zweier auffälliger Messreihen unter Verdacht. Die Originaldaten sind zugänglich. Ein Magazin will noch heute berichten, die Redaktion verlangt eine Prüfung.',
    evidence: ['Eine Messreihe wurde fehlerhaft ausgewertet.', 'Die zweite Auffälligkeit beruht auf einer irreführenden Zuordnung.'],
    second: 'Eine Nachwuchsgruppe verlangt die Originaldaten eines Prüfsiegels. Es stammt ausgerechnet von dem Netzwerk, das den ersten Fehler aufgedeckt hat.',
    settlement: 'Die Redaktion hinterlegt die Korrektur am Artikel.',
    authority: 'Redaktion',
    gate: 'Freigabe durch die Redaktion',
    sources: [
      ['Blacklight: Untersuchung publizierter Daten', 'https://blacklight.science/posts/papers-report-rng-data/'],
      ['Institute for Protein Design: Stellungnahme und Nachmessungen', 'https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/']
    ]
  },
  company: {
    label: 'Transformation im Konzern',
    subject: 'Zwei grüne Fortschrittsmeldungen',
    premise: 'Ein seit Jahren miteinander verbundener Führungskreis erklärt zwei Digitalprojekte zum Erfolg. Ein Netzwerk aus Fachleuten und Beschäftigtenvertretung legt eine andere Messung vor. Die entscheidenden Budgets bleiben im alten Kreis.',
    evidence: ['Ein Ablauf wartet tatsächlich länger auf eine Freigabe.', 'Im zweiten Bereich ist die Verzögerung durch einen einmaligen Umzug erklärbar.'],
    second: 'Ein Standort meldet unbearbeitete Anträge. In der neuen Fortschrittsampel des Reformnetzwerks haben alle den Status „erledigt“.',
    settlement: 'Der Lenkungskreis berichtigt den offiziellen Statusbericht.',
    authority: 'Lenkungskreis',
    gate: 'Freigabe durch den Lenkungskreis',
    sources: [
      ['Robert Burgelman: Strategiebildung und interne Initiativen', 'https://www.gsb.stanford.edu/faculty-research/working-papers/intraorganizational-ecology-strategy-making-organizational']
    ]
  }
};

const title = id => roles[id]?.label ?? 'Unabhängige Stellen';
const matchPact = (pact, a, b) => pact.includes(a) && pact.includes(b);
const hasPartner = (state, role) => state.pacts.some(pact => pact.includes(role));
const hasOpenPower = state => state.infrastructure === 'shared' || state.right === 'open';

export function beginBoard(setting = 'science', player = 'reform') {
  if (!Object.hasOwn(settings, setting)) throw new RangeError('Unbekannter Fall');
  if (!Object.hasOwn(roles, player)) throw new RangeError('Unbekannte Perspektive');
  return {
    setting, player, turn: 0,
    actors: Object.fromEntries(keys.map(id => [id, { funds: roles[id].funds, reach: 0 }])),
    checks: [], accepted: false, reviewedBy: [], copies: false, checkTurn: -1,
    infrastructure: 'baseline', right: 'editor', signed: false,
    pacts: [], requests: [], pressure: 0, queue: 4,
    second: 'pending', secondChannel: null,
    log: []
  };
}

function add(state, actor, verb, consequence) {
  state.log.push({ turn: state.turn, actor, verb, consequence });
}

function spend(state, actor, amount) {
  state.actors[actor].funds -= amount;
}

function allowedAccess(state, actor) {
  if (state.turn < 4) return true;
  return state.right === 'open' || actor === (state.right === 'licensed' ? 'scale' : 'order');
}

const actions = {
  secure: {
    label: 'Originale und Herkunft sichern',
    cost: 1,
    detail: () => 'Die unabhängige Prüfung kann sofort anfangen. Die Meldung bleibt zunächst beim Prüfteam.',
    allow: s => s.turn === 0 && !s.copies,
    run(s) {
      s.copies = true;
      return 'Das Team dokumentiert Herkunft und Version des Datensatzes. Die Prüfer können sich auf dieselben Originale beziehen.';
    }
  },
  spread: {
    label: 'Befund verbreiten',
    cost: 0,
    detail: s => s.checks.length ? 'Reichweite für das, was geprüft wurde. Die Korrektur erreicht einen Teil des Publikums.' : 'Schneller öffentlicher Druck. Die Vermutung kann sich vor der Prüfung verselbständigen.',
    allow: () => true,
    run(s, a) {
      s.actors[a].reach += s.checks.length ? 1 : 2;
      if (!s.checks.length) s.pressure += 1;
      return s.checks.length ? 'Der Beitrag verbreitet den engeren Befund.' : 'Die Vermutung gewinnt Reichweite, bevor Originale geprüft wurden.';
    }
  },
  review: {
    label: 'Originale prüfen',
    cost: 1,
    detail: s => s.turn >= 4 ? 'Prüft den zweiten Hinweis, wenn dein Team laut Beschluss Zugang hat.' : 'Prüft eine konkrete Behauptung anhand der Originale.',
    allow: (s, a) => s.turn < 4 ? (s.turn > 0 || s.copies) && s.checkTurn !== s.turn && s.checks.length < 2 && !s.reviewedBy.includes(a) : s.second === 'pending' && allowedAccess(s, a),
    run(s, a) {
      if (s.turn >= 4) {
        s.second = 'reviewed';
        s.secondChannel = a;
        return 'Eine zugangsberechtigte Stelle konnte den zweiten Hinweis tatsächlich prüfen.';
      }
      const index = s.checks.length;
      s.checkTurn = s.turn;
      s.checks.push(index === 0 ? 'bestätigt' : 'entkräftet');
      s.reviewedBy.push(a);
      return settings[s.setting].evidence[index];
    }
  },
  shared: {
    label: 'Gemeinsame Prüfkapazität finanzieren',
    cost: 2,
    detail: () => 'Zwei Hinweise wandern aus der Warteschlange. Die Methode bleibt für weitere Prüfteams zugänglich.',
    allow: (s, a) => s.turn >= 2 && s.infrastructure === 'baseline' && hasPartner(s, a) && (s.turn < 4 || s.right === 'open'),
    run(s) {
      s.infrastructure = 'shared';
      s.queue = Math.max(0, s.queue - 2);
      return 'Ein Bündnis stellt Mittel bereit. Zwei Hinweise sind bearbeitet und weitere Teams können die Methode verwenden.';
    }
  },
  license: {
    label: 'Prüfdienst beauftragen',
    cost: 1,
    detail: () => 'Bearbeitet drei Hinweise. Der Dienst kontrolliert die Schnittstelle, bis ein anderes Recht beschlossen wird.',
    allow: s => s.turn >= 2 && s.infrastructure === 'baseline' && (s.turn < 4 || s.right !== 'open'),
    run(s) {
      s.infrastructure = 'licensed';
      s.queue = Math.max(0, s.queue - 3);
      return 'Drei Prüfaufträge verlassen die Warteschlange. Der neue Zugang läuft über den Dienst.';
    }
  },
  publish: {
    label: 'Korrektur beantragen',
    cost: 1,
    detail: () => 'Legt die geprüften Ergebnisse ins offizielle Verfahren. Die Korrektur wird offiziell festgehalten.',
    allow: s => s.turn >= 2 && s.checks.length === 2 && !s.accepted,
    run(s) {
      s.accepted = true;
      return settings[s.setting].settlement;
    }
  },
  charter: {
    label: 'Unabhängiges Prüfungsrecht festschreiben',
    cost: 1,
    detail: () => 'Ein Bündnis und eine bestätigte Korrektur tragen den Antrag. Das nächste Team kann ohne Freigabe prüfen.',
    allow: (s, a) => s.turn === 3 && !s.signed && s.accepted && s.checks.length === 2 && hasPartner(s, a) && s.infrastructure !== 'baseline',
    run(s) {
      s.right = 'open';
      s.signed = true;
      return 'Das nächste Team kann selbst Einsicht nehmen und prüfen.';
    }
  },
  gate: {
    label: 'Prüfweg unter Aufsicht festlegen',
    cost: 0,
    detail: () => 'Die zuständige Stelle erhält einen festen Auftrag und entscheidet, welche Folgeprüfungen sie zulässt.',
    allow: (s, a) => s.turn >= 3 && s.turn < 4 && !s.signed && s.accepted && (a === 'order' || a === 'scale'),
    run(s) {
      s.right = s.infrastructure === 'licensed' ? 'licensed' : 'editor';
      s.signed = true;
      return 'Der Prüfträger behält beim nächsten Antrag die Freigabe. Unterstützung für eine Korrektur wurde zur Regel über künftigen Widerspruch.';
    }
  },
  appeal: {
    label: 'Sonderprüfung bezahlen',
    cost: 2,
    detail: () => 'Umgeht den Freigabevorbehalt für diesen Fall. Der Beschluss bleibt für andere Anträge bestehen.',
    allow: (s, a) => s.turn >= 4 && s.second === 'pending' && !allowedAccess(s, a),
    run(s, a) {
      s.second = 'exception';
      s.secondChannel = a;
      return 'Der zweite Hinweis ist durch eine Sonderprüfung geklärt. Das reguläre Zugangsrecht wurde nicht geändert.';
    }
  },
  wait: {
    label: 'Mittel sammeln',
    cost: 0,
    detail: () => 'Legt ein Mittel für einen späteren Zug zurück.',
    allow: () => true,
    run(s, a) {
      s.actors[a].funds = Math.min(7, s.actors[a].funds + 1);
      return 'Die Fraktion hält sich zurück und bekommt Handlungsspielraum für später.';
    }
  }
};

function eligiblePact(state, actor, peer) {
  return actor !== peer && state.actors[actor].funds >= 1
    && !state.pacts.some(item => matchPact(item, actor, peer))
    && !state.requests.some(item => item.actor === actor && item.peer === peer);
}

export function boardChoices(state, actor = state.player) {
  if (state.turn >= rounds.length || !Object.hasOwn(roles, actor)) return [];
  const moves = Object.entries(actions).filter(([, action]) =>
    action.allow(state, actor) && state.actors[actor].funds >= action.cost
  ).map(([id, action]) => ({
    id, label: action.label, detail: action.detail(state), cost: action.cost
  }));
  for (const peer of keys) {
    if (eligiblePact(state, actor, peer)) moves.push({
      id: 'offer:' + peer,
      label: 'Bündnis mit ' + title(peer) + ' anbieten',
      detail: 'Ein Mittel wird angeboten. Die Gegenseite entscheidet nach Mandat, Belegen und Reichweite.',
      cost: 1
    });
  }
  return moves;
}

function apply(state, actor, id) {
  if (id.startsWith('offer:')) {
    const peer = id.slice(6);
    spend(state, actor, 1);
    state.requests.push({ actor, peer });
    add(state, actor, 'Bündnis angeboten', 'Ein Mittel für eine Zusammenarbeit mit ' + title(peer) + ' ist reserviert.');
    return;
  }
  const action = actions[id];
  spend(state, actor, action.cost);
  add(state, actor, action.label, action.run(state, actor));
}

function resolveRequests(state) {
  for (const { actor, peer } of state.requests) {
    const alreadyAgreed = state.pacts.some(item => matchPact(item, actor, peer));
    const jointInterest = {
      dissent: state.actors[actor].reach > 0 || state.signed,
      reform: state.checks.length > 0 || actor === 'order',
      order: state.accepted || (actor === 'reform' && state.checks.length > 0),
      scale: state.actors[actor].reach > 1 || state.accepted
    }[peer];
    if (alreadyAgreed || !jointInterest) {
      state.actors[actor].funds = Math.min(7, state.actors[actor].funds + 1);
      add(state, peer, 'Bündnis abgelehnt', alreadyAgreed ? 'Die Zusammenarbeit ist bereits vereinbart.' : 'Die Bedingungen passen noch nicht zu den Interessen der Gegenseite. Das reservierte Mittel geht zurück.');
      continue;
    }
    state.actors[peer].funds = Math.min(7, state.actors[peer].funds + 1);
    state.pacts.push([actor, peer]);
    add(state, peer, 'Bündnis angenommen', title(actor) + ' und ' + title(peer) + ' bündeln Mittel. Ein gemeinsamer Prüfauftrag kann jetzt beantragt werden.');
  }
  state.requests = [];
}

const policies = {
  dissent: ['offer:reform', 'spread', 'appeal', 'review', 'wait'],
  reform: ['secure', 'review', 'offer:order', 'shared', 'publish', 'charter', 'appeal', 'wait'],
  order: ['publish', 'gate', 'charter', 'review', 'offer:reform', 'wait'],
  scale: ['license', 'review', 'offer:order', 'gate', 'spread', 'wait']
};

function bestMove(state, actor) {
  const valid = new Set(boardChoices(state, actor).map(action => action.id));
  const order = [...policies[actor]];
  if (state.turn >= 4) order.unshift('review', 'appeal');
  // Give an unaddressed cue priority over publicity and give proof priority over a pact.
  if (actor === 'dissent' && state.checks.length === 0 && state.actors.dissent.reach < 3) order.unshift('spread');
  if (actor === 'reform' && state.turn === 3 && state.accepted) order.unshift('charter');
  if (actor === 'order' && state.pressure >= 2 && state.checks.length < 2) order.unshift('review');
  return order.find(id => valid.has(id)) ?? 'wait';
}

function cue(state) {
  if (state.turn === 2) {
    const receiver = state.pacts.length ? state.pacts[0][0] : 'order';
    state.actors[receiver].funds = Math.min(7, state.actors[receiver].funds + 2);
    add(state, receiver, 'Förderrunde', 'Zwei Mittel gehen an das erste vereinbarte Bündnis. Ohne Bündnis behält die zuständige Stelle die Reserve.');
  }
  if (state.turn === 4) {
    add(state, 'reform', 'Zweiter Hinweis', settings[state.setting].second);
  }
}

export function boardTurn(state, moveId = null) {
  if (state.turn >= rounds.length) return state;
  if (moveId !== null && !boardChoices(state).some(action => action.id === moveId)) return state;
  const next = structuredClone(state);
  cue(next);
  apply(next, next.player, moveId ?? bestMove(next, next.player));
  for (const actor of keys.filter(id => id !== next.player)) {
    apply(next, actor, bestMove(next, actor));
  }
  resolveRequests(next);
  if (next.turn === 3 && !next.signed) {
    next.right = next.infrastructure === 'licensed' ? 'licensed' : 'editor';
    add(next, 'order', 'Vorläufige Regel wird Standard', 'Ohne gemeinsamen Beschluss entscheidet der bisherige Träger über die nächste Prüfung.');
  }
  next.turn += 1;
  return next;
}

export function finishBoard(state, firstMove = null) {
  let next = boardTurn(state, firstMove);
  if (next === state && state.turn < rounds.length) return state;
  while (next.turn < rounds.length) next = boardTurn(next);
  return next;
}

export function boardOutcome(state) {
  const ordered = [...keys].sort((a, b) => state.actors[b].reach - state.actors[a].reach);
  const reach = state.actors[ordered[0]].reach;
  const leaders = reach === 0 ? [] : ordered.filter(id => state.actors[id].reach === reach);
  const second = {
    pending: 'Der zweite Hinweis bleibt offen.',
    reviewed: 'Der zweite Hinweis wurde geprüft. Prüfstelle: ' + title(state.secondChannel) + '.',
    exception: 'Der zweite Hinweis wurde per Sonderprüfung geklärt. Das Zugangsrecht blieb bestehen.'
  }[state.second];
  return {
    attention: leaders.length ? leaders.map(title).join(' und ') : 'Keine öffentliche Deutung',
    evidence: state.checks.length === 2 ? 'Ein Befund bestätigt, einer entkräftet' : state.checks.length ? 'Ein Befund bestätigt' : 'Ungeprüft',
    mandate: state.right === 'open' ? 'Direkte unabhängige Prüfung' : state.right === 'licensed' ? 'Freigabe durch den Prüfdienst' : settings[state.setting].gate,
    infrastructure: state.infrastructure === 'shared' ? 'Gemeinsame Methode' : state.infrastructure === 'licensed' ? 'Prüfdienst' : settings[state.setting].authority,
    alliance: state.pacts.length ? state.pacts.map(pair => pair.map(title).join(' und ')).join(' · ') : 'Keine Zusage',
    second
  };
}
