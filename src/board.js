export const roles = {
  dissent: { label: 'Entzauberte', aim: 'Öffne die Archive. Wenn deine Anklage zu groß war, kostet dich die Korrektur einen Teil des Publikums.', color: '#f3aa7a', funds: 2 },
  reform: { label: 'Reformer', aim: 'Mach den Befund wiederholbar. Auch wenn er den eigenen Verbündeten schadet.', color: '#a9cab5', funds: 3 },
  order: { label: 'Institutionelle', aim: 'Halte die Verfahren arbeitsfähig. Wer von dir Geld und Titel bekommt, soll dir das letzte Wort lassen.', color: '#d8bcf2', funds: 4 },
  scale: { label: 'Disruptoren', aim: 'Prüfe schneller als die alte Ordnung. Wer deine Technik braucht, soll auch deinen Vertrag brauchen.', color: '#b2c9ec', funds: 5 }
};

const keys = Object.keys(roles);
export const rounds = [
  'Der Fund', 'Der Gegenbefund', 'Das Angebot',
  'Die Unterschrift', 'Die eigene Akte', 'Gegenprobe'
];

export const settings = {
  science: {
    label: 'Das offene Archiv',
    subject: 'Zwei auffällige Messreihen',
    premise: 'Ein KI-Audit markiert zwei Messreihen einer begutachteten Studie. Das Journal hat seine Rohdaten geöffnet. Das Labor im Nachbarjournal gibt seine Daten gar nicht erst heraus.',
    opening: 'Der Beitrag hat unser Begutachtungsverfahren durchlaufen.',
    sweeping: 'Der Befund erledigt das ganze Fach.',
    appointment: 'Sitz im Prüfbeirat',
    appointmentOffer: 'Wir holen die Kritiker in den Prüfbeirat.',
    appointmentRecord: 'Der Sitz kommt mit bis zu zwei Budgetpunkten. Die Redaktion behält die Freigabe.',
    evidence: ['Eine Messreihe wurde fehlerhaft ausgewertet.', 'Die zweite Auffälligkeit beruht auf einer irreführenden Zuordnung.'],
    second: 'Eine Doktorandin verlangt Rohdaten zu einem Prüfsiegel der Reformer. Ihr Labor wartet auf einen Förderentscheid. Im Beirat sitzen jetzt ihre alten Verbündeten.',
    settlement: 'Die Redaktion hinterlegt die Korrektur am Artikel.',
    authority: 'Redaktion',
    gate: 'Die Redaktion gibt den Zugang frei',
    sources: [
      ['Blacklight: Untersuchung publizierter Daten', 'https://blacklight.science/posts/papers-report-rng-data/'],
      ['Institute for Protein Design: Stellungnahme und Nachmessungen', 'https://www.ipd.uw.edu/2026/12/statement-on-this-weeks-blacklight-findings/']
    ]
  },
  company: {
    label: 'Transformation im Konzern',
    subject: 'Zwei grüne Fortschrittsmeldungen',
    premise: 'Seit Jahren berufen sich dieselben Führungskräfte gegenseitig in die entscheidenden Gremien. Ein internes Netzwerk zeigt, wo Zukunftsprojekte auf Personal und Freigaben warten. Am nächsten Morgen feiert der Vorstand auf LinkedIn eine Transformation von unten.',
    opening: 'Die Transformation kommt aus der Mitte der Belegschaft.',
    sweeping: 'Das ganze Transformationsprogramm ist ein Schaukasten.',
    appointment: 'Sitz im Transformationsrat',
    appointmentOffer: 'Wir geben der Initiative einen Platz am Tisch.',
    appointmentRecord: 'Der Sitz kommt mit bis zu zwei Budgetpunkten. Der Lenkungskreis behält die Freigabe.',
    evidence: ['Ein Ablauf wartet tatsächlich länger auf eine Freigabe.', 'Im zweiten Bereich ist die Verzögerung durch einen einmaligen Umzug erklärbar.'],
    second: 'Ein Standort legt unbearbeitete Anträge für einen Technologiewechsel vor. Die neue Kennzahl der Reformer zählt sie als erledigt. Die nächste Budgetrunde steht an.',
    settlement: 'Der Lenkungskreis berichtigt den offiziellen Statusbericht.',
    authority: 'Lenkungskreis',
    gate: 'Der Lenkungskreis gibt den Zugang frei',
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
    story: settings[setting].opening, counterStory: '', accusation: false, withdrawn: false,
    seat: 'none',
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
    label: 'Originaldaten sichern',
    cost: 1,
    detail: () => 'Hält die Dateien für eine Nachprüfung fest. Die Meldung bleibt beim Prüfteam.',
    allow: s => s.turn === 0 && !s.copies,
    run(s) {
      s.copies = true;
      return 'Die Prüfteams können jetzt dieselben Dateien verwenden.';
    }
  },
  spread: {
    label: 'Meldung veröffentlichen',
    cost: 0,
    detail: s => s.checks.length ? 'Veröffentlicht, was bisher geprüft wurde.' : 'Macht den Verdacht bekannt, bevor er geprüft ist.',
    allow: () => true,
    run(s, a) {
      s.actors[a].reach += s.checks.length ? 1 : 2;
      if (!s.checks.length) s.pressure += 1;
      return s.checks.length ? 'Der Beitrag verbreitet den engeren Befund.' : 'Die Vermutung gewinnt Reichweite, bevor Originale geprüft wurden.';
    }
  },
  indict: {
    label: 'Den Verdacht zum Urteil machen',
    cost: 0,
    detail: () => 'Gewinnt drei Reichweitenpunkte und setzt die zuständige Stelle unter Druck. Die Behauptung geht über den bisherigen Befund hinaus.',
    allow: (s, a) => a === 'dissent' && s.turn <= 1 && s.checks.length < 2 && !s.accusation,
    run(s, a) {
      s.accusation = true;
      s.actors[a].reach += 3;
      s.pressure += 2;
      s.counterStory = settings[s.setting].sweeping;
      return 'Die Anklage wird zum öffentlichen Urteil. Der stärkste Satz ist der am wenigsten geprüfte.';
    }
  },
  retract: {
    label: 'Die eigene Anklage korrigieren',
    cost: 0,
    detail: () => 'Macht den Gegenbefund auf derselben Bühne sichtbar. Kostet zwei Reichweitenpunkte.',
    allow: (s, a) => a === 'dissent' && s.accusation && s.checks.length === 2 && !s.withdrawn,
    run(s, a) {
      s.withdrawn = true;
      s.actors[a].reach = Math.max(0, s.actors[a].reach - 2);
      s.counterStory = 'Ein Fehler bleibt. Unsere weitergehende Anklage ziehen wir zurück.';
      return 'Die Entzauberten beziehen die Korrektur auf ihre eigene Behauptung. Ein Teil des Publikums zieht weiter.';
    }
  },
  review: {
    label: 'Daten nachprüfen',
    cost: 1,
    detail: s => s.turn >= 4 ? 'Prüft den zweiten Hinweis, wenn dein Team laut Beschluss Zugang hat.' : 'Geht einem Verdacht in den Originaldaten nach.',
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
      const evidence = settings[s.setting].evidence[index];
      return index === 1 && s.accusation
        ? evidence + ' Die öffentliche Anklage geht weiter als dieser Befund.'
        : evidence;
    }
  },
  shared: {
    label: 'Gemeinsame Prüfung bezahlen',
    cost: 2,
    detail: () => 'Erledigt zwei Prüfaufträge. Weitere Teams können die Methode verwenden.',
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
    detail: () => 'Erledigt drei Prüfaufträge. Der Zugang läuft über die Firma, bis ihr eine neue Regel beschließt.',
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
    detail: () => 'Hält die geprüften Ergebnisse offiziell fest.',
    allow: s => s.turn >= 2 && s.checks.length === 2 && !s.accepted,
    run(s) {
      s.accepted = true;
      return settings[s.setting].settlement;
    }
  },
  invite: {
    label: 'Den Reformern einen Sitz anbieten',
    cost: 0,
    detail: s => settings[s.setting].appointmentRecord,
    allow: (s, a) => a === 'order' && s.turn === 2 && s.actors[a].funds >= 2 && s.seat === 'none',
    run(s) {
      s.seat = 'offered';
      s.story = settings[s.setting].appointmentOffer;
      return settings[s.setting].appointmentRecord;
    }
  },
  takeSeat: {
    label: 'Sitz und Budget annehmen',
    cost: 0,
    detail: s => settings[s.setting].appointmentRecord,
    allow: (s, a) => a === 'reform' && s.turn >= 2 && s.turn <= 3 && s.seat === 'offered' && !s.signed && s.actors.order.funds >= 2,
    run(s) {
      const grant = Math.min(2, 7 - s.actors.reform.funds);
      spend(s, 'order', grant);
      s.actors.reform.funds += grant;
      s.seat = 'accepted';
      s.right = 'editor';
      s.signed = true;
      return 'Die Reformer erhalten Geld und einen Sitz. Künftige Prüfanträge laufen weiter über die alte Stelle.';
    }
  },
  refuseSeat: {
    label: 'Die Klausel offenlegen',
    cost: 0,
    detail: () => 'Schlägt den Sitz aus. Die Bedingung für das Budget wird öffentlich.',
    allow: (s, a) => a === 'reform' && s.turn >= 2 && s.turn <= 3 && s.seat === 'offered',
    run(s, a) {
      s.seat = 'refused';
      s.actors[a].reach += 1;
      return 'Die Reformer legen die Freigabeklausel offen und weisen den Sitz zurück. Das Geld bleibt im alten Kreis.';
    }
  },
  charter: {
    label: 'Datenzugang für alle Teams beschließen',
    cost: 1,
    detail: () => 'Mit Bündnis und offizieller Korrektur kannst du auch anderen Teams direkten Zugang geben.',
    allow: (s, a) => s.turn === 3 && !s.signed && s.accepted && s.checks.length === 2 && hasPartner(s, a) && s.infrastructure !== 'baseline',
    run(s) {
      s.right = 'open';
      s.signed = true;
      if (s.seat === 'offered') s.seat = 'refused';
      return 'Das nächste Team kann selbst Einsicht nehmen und prüfen.';
    }
  },
  gate: {
    label: 'Freigabe für neue Prüfungen verlangen',
    cost: 0,
    detail: () => 'Die zuständige Stelle entscheidet, wer im nächsten Fall an die Daten kommt.',
    allow: (s, a) => s.turn >= 3 && s.turn < 4 && !s.signed && s.accepted && (a === 'order' || a === 'scale'),
    run(s) {
      s.right = s.infrastructure === 'licensed' ? 'licensed' : 'editor';
      s.signed = true;
      s.story = 'Für Hinweise von außen steht unser neues Prüfverfahren offen.';
      return 'Wer im nächsten Fall prüfen will, muss die zuständige Stelle fragen.';
    }
  },
  appeal: {
    label: 'Sonderprüfung bezahlen',
    cost: 2,
    detail: () => 'Ermöglicht eine Prüfung in diesem Fall. Für die nächste Akte gilt wieder die bisherige Regel.',
    allow: (s, a) => s.turn >= 4 && s.second === 'pending' && !allowedAccess(s, a),
    run(s, a) {
      s.second = 'exception';
      s.secondChannel = a;
      return 'Der zweite Hinweis ist durch eine Sonderprüfung geklärt. Das reguläre Zugangsrecht wurde nicht geändert.';
    }
  },
  wait: {
    label: 'Geld zurücklegen',
    cost: 0,
    detail: () => 'Bringt einen Budgetpunkt für einen späteren Zug.',
    allow: () => true,
    run(s, a) {
      s.actors[a].funds = Math.min(7, s.actors[a].funds + 1);
      return 'Ein Budgetpunkt kommt dazu, bis das Konto voll ist.';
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
      label: title(peer) + ' um ein Bündnis bitten',
      detail: 'Bietet einen Budgetpunkt an. Die andere Seite entscheidet nach ihren Interessen.',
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
    add(state, actor, 'Bündnis angeboten', 'Ein Budgetpunkt für die Zusammenarbeit mit ' + title(peer) + ' ist reserviert.');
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
      add(state, peer, 'Bündnis abgelehnt', alreadyAgreed ? 'Die Zusammenarbeit ist bereits vereinbart.' : 'Die Bedingungen passen noch nicht zu den Interessen der Gegenseite. Der Budgetpunkt geht zurück.');
      continue;
    }
    state.actors[peer].funds = Math.min(7, state.actors[peer].funds + 1);
    state.pacts.push([actor, peer]);
    add(state, peer, 'Bündnis angenommen', title(actor) + ' und ' + title(peer) + ' legen zusammen. Sie können eine gemeinsame Prüfung bezahlen.');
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
  if (actor === 'dissent' && state.checks.length === 0 && state.actors.dissent.reach < 3) order.unshift('indict', 'spread');
  if (actor === 'order' && state.pressure >= 2 && state.infrastructure === 'baseline') order.unshift('invite');
  if (actor === 'reform' && state.seat === 'offered') {
    order.unshift(state.actors.reform.funds <= 2 || !hasPartner(state, 'reform') ? 'takeSeat' : 'refuseSeat');
  }
  if (actor === 'reform' && state.turn === 3 && state.accepted) order.unshift('charter');
  if (actor === 'order' && state.pressure >= 2 && state.checks.length < 2) order.unshift('review');
  return order.find(id => valid.has(id)) ?? 'wait';
}

function cue(state) {
  if (state.turn === 2) {
    const receiver = state.pacts.length ? state.pacts[0][0] : 'order';
    state.actors[receiver].funds = Math.min(7, state.actors[receiver].funds + 2);
    add(state, receiver, 'Geld für die Prüfung', 'Zwei Budgetpunkte gehen ans erste Bündnis. Gibt es keins, erhalten die Institutionellen das Geld.');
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
    add(next, 'order', 'Die bisherige Regel bleibt', 'Die bisher zuständige Stelle vergibt weiter den Zugang zu den Daten.');
  }
  if (next.turn === 3 && next.seat === 'offered') next.seat = 'expired';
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
    reviewed: 'Den neuen Hinweis geprüft hat ' + title(state.secondChannel) + '.',
    exception: 'Der zweite Hinweis wurde per Sonderprüfung geklärt. Das Zugangsrecht blieb bestehen.'
  }[state.second];
  return {
    attention: leaders.length ? leaders.map(title).join(' und ') : 'Die Meldung ist noch intern',
    evidence: state.checks.length === 2 ? 'Ein Fehler bestätigt, ein Verdacht entkräftet' : state.checks.length ? 'Ein Fehler bestätigt' : 'Ungeprüft',
    mandate: state.right === 'open' ? 'Alle Prüfteams bekommen Zugang' : state.right === 'licensed' ? 'Der KI-Anbieter gibt den Zugang frei' : settings[state.setting].gate,
    infrastructure: state.infrastructure === 'shared' ? 'Offene Prüfwerkzeuge' : state.infrastructure === 'licensed' ? 'Lizenz des KI-Anbieters' : settings[state.setting].authority,
    alliance: state.pacts.length ? state.pacts.map(pair => pair.map(title).join(' und ')).join(' · ') : 'Keine Zusage',
    stage: state.story,
    counterStage: state.counterStory,
    status: {
      none: settings[state.setting].authority + ' bestimmt die Besetzung.',
      offered: settings[state.setting].appointment + ' angeboten.',
      accepted: 'Reformer mit ' + settings[state.setting].appointment + '.',
      refused: 'Reformer lehnen den Sitz ab.',
      expired: 'Das Sitzangebot ist verfallen.'
    }[state.seat],
    second
  };
}
