import { cases, tribes } from './cases.js';

export const actors = Object.keys(tribes);
const dataOf = state => cases[state.caseId];
export const rulesOf = state => dataOf(state).rules;
export const isFinished = state => state.round > rulesOf(state).end;

export function offerDetails(state, id) {
  const { awardCost, reviewCost, independent, operator } = rulesOf(state);
  if (id === 'exclusive') {
    return { name: 'Schnell und exklusiv', cost: awardCost, reserve: 0, reviewProvider: operator, leadTime: 0 };
  }
  return {
    name: 'Mit unabhängigem Prüfweg', cost: awardCost + reviewCost,
    reserve: reviewCost, reviewProvider: independent, leadTime: 1
  };
}

export function begin(caseId = 'industry') {
  if (!Object.hasOwn(cases, caseId)) throw new RangeError('Unbekannter Schauplatz');
  const data = cases[caseId];
  return {
    caseId,
    round: 1,
    budget: data.rules.budget,
    fileOpen: false,
    offersPublic: true,
    contract: null,
    work: null,
    review: null,
    objection: null,
    reply: null,
    appeal: null,
    claimVersions: [
      { id: 'v1', parent: null, text: data.source, coverage: [...data.observed], direction: data.observedDirection },
      { id: 'v2', parent: 'v1', text: data.draft, coverage: [...data.proposed], direction: data.claimDirection }
    ],
    reportPublic: false,
    history: []
  };
}

function log(state, actor, focus, axis, type, title, detail, parent = null) {
  const event = { id: 'e' + (state.history.length + 1), round: state.round, actor, focus, axis, type, title, detail, parent };
  state.history.push(event);
  return event.id;
}

export function canRead(state, actor) {
  return state.fileOpen || rulesOf(state).readers.includes(actor);
}

export function canSeeReport(state, actor = null) {
  return Boolean(state.review?.status === 'finished'
    && (state.reportPublic || state.review.admitted || (actor && canRead(state, actor))));
}

export function reviewAccess(state) {
  const rules = rulesOf(state);
  const provider = state.contract?.reviewProvider ?? rules.independent;
  if (provider === rules.operator) {
    return { available: false, provider, reason: 'Nur der Betreiber darf prüfen. Der Einwand betrifft seine eigene Bescheinigung.' };
  }
  if (!canRead(state, provider)) {
    return { available: false, provider, reason: 'Der unabhängigen Prüfstelle fehlen die Originaldaten.' };
  }
  const funded = (state.contract?.reserve ?? 0) >= rules.reviewCost || state.budget >= rules.reviewCost;
  return { available: funded, provider, reason: funded ? '' : 'Für den Prüftermin ist kein Budget frei.' };
}

function disabled(...checks) {
  return checks.find(([failed]) => failed)?.[1] ?? '';
}

function move(id, label, detail, axis, reason = '', emphasis = 0) {
  return { id, label, detail, axis, reason, available: !reason, emphasis };
}

export function movesFor(state, actor, focus) {
  if (isFinished(state) || !actors.includes(actor)) return [];
  const rules = rulesOf(state);
  const list = [];
  if (focus === 'project') {
    if (actor === rules.mandate) {
      for (const id of ['exclusive', 'open']) {
        const offer = offerDetails(state, id);
        const description = id === 'exclusive'
          ? offer.cost + ' Budget. Betrieb eine Runde früher. Bei Streit prüft ausschließlich der Betreiber.'
          : offer.cost + ' Budget. Ein unabhängiger Prüftermin ist reserviert. Der Betrieb braucht eine Runde länger.';
        list.push(move('award-' + id, offer.name, description, 'authority', disabled(
          [state.contract, 'Der Vertrag ist bereits unterschrieben.'],
          [state.round > rules.signBy, 'Die Vergabefrist ist abgelaufen.'],
          [state.budget < offer.cost, 'Es fehlt freies Budget.']
        ), 3));
      }
    }
    if (actor === rules.operator && !state.work) {
      list.push(move('start-work', 'Betrieb vorbereiten', 'Der Auftrag wird umgesetzt. Der Vertrag bestimmt den Starttermin.', 'operations', disabled(
        [state.contract?.operator !== actor, 'Für den Start fehlt der unterschriebene Auftrag.'],
        [state.round + (state.contract?.leadTime ?? 0) > rules.end, 'Der Betrieb würde erst nach der letzten Runde starten.']
      ), 2));
      if (state.round <= rules.signBy && state.offersPublic === true && !state.contract) {
        list.push(move('publish-offers', 'Schnellen Vertrag empfehlen', 'Bringt den früheren Start und seine Prüfauflage in die öffentliche Debatte.', 'voice'));
      }
    }
  } else if (focus === 'review') {
    const access = reviewAccess(state);
    list.push(
      move('request-review', 'Unabhängige Prüfung beauftragen', rules.reviewCost + ' Budget oder der reservierte Termin. Das Ergebnis kommt zu Beginn der nächsten Runde.', 'review', disabled(
        [state.review, 'Zu dieser Aussage liegt bereits ein Auftrag oder Bericht vor.'],
        [state.round >= rules.reviewBy, 'Das Ergebnis würde nach der Prüfungsfrist eintreffen.'],
        [!rules.commissioners.includes(actor), 'Nur Reformer und Institutionelle verfügen hier über dieses Prüfmandat.'],
        [!access.available, access.reason]
      ), 3),
      move('publish-objection', 'Einwand öffentlich machen', 'Die zuständige Stelle muss zur Aussage Stellung nehmen. Der Einwand ersetzt keinen Bericht.', 'voice', disabled(
        [state.objection, 'Der Einwand steht bereits öffentlich auf der Tagesordnung.'],
        [state.round >= rules.end, 'Für eine Antwort bleibt keine Runde mehr.']
      ), 2)
    );
    if (state.contract && rules.appellants.includes(actor)) {
      list.push(move('file-appeal', 'Einspruch gegen die Prüfklausel', 'Das Verfahren protokolliert, ob noch ein unabhängiger Prüfweg zulässig ist.', 'authority', disabled(
        [state.appeal, 'Ein Einspruch zur Prüfklausel liegt bereits vor.'],
        [state.round >= rules.reviewBy, 'Die Frist für einen unabhängigen Prüfauftrag ist abgelaufen.']
      )));
    }
    if (actor === rules.mandate) {
      if (!state.fileOpen) list.push(move('open-file', 'Originale freigeben',
        rules.disclosureCost + ' Budget für die Veröffentlichung. Die Regeln über zulässige Prüfer gelten weiter.', 'access',
        state.budget < rules.disclosureCost ? 'Es fehlt Budget für die Freigabe.' : ''));
      if (canSeeReport(state, actor) && !state.review.admitted) {
        list.push(move('admit-review', 'Prüfbericht berücksichtigen', 'Die unabhängige Prüfung geht in die Entscheidung ein. Ein offener Einwand erhält dieselbe Antwort.', 'authority',
          state.round > rules.reviewBy ? 'Die Frist für diese Prüfung ist abgelaufen.' : '', 4));
      }
      if (state.objection && !state.reply) {
        list.push(move('answer-objection', 'Zum Einwand Stellung nehmen', 'Die Stellungnahme wird veröffentlicht. Die Akte zeigt, ob dabei ein Prüfbericht vorlag.', 'authority', '', 3));
      }
    }
    if (state.review?.status === 'finished' && !state.reportPublic) {
      list.push(move('publish-finding', 'Prüfergebnis veröffentlichen', 'Der geprüfte Ausschnitt wird als eigene Fassung neben der breiten Aussage sichtbar.', 'voice', canSeeReport(state, actor) ? '' : 'Für die Veröffentlichung brauchst du Zugang zum Bericht.', 2));
    }
  }
  return list;
}

function apply(state, actor, command) {
  const id = command.id;
  const data = dataOf(state);
  const rules = data.rules;
  if (id.startsWith('award-')) {
    const type = id.slice(6);
    const offer = offerDetails(state, type);
    state.budget -= offer.cost;
    const event = log(state, actor, 'project', 'authority', 'contract', 'Vertrag unterschrieben',
      type === 'exclusive'
        ? 'Der Betreiber ist jetzt allein als Prüfer zugelassen. Eine unabhängige Prüfung seiner eigenen Bescheinigung ist damit gesperrt.'
        : 'Ein unabhängiger Termin bleibt zugelassen und ist bezahlt.');
    state.contract = { type, operator: rules.operator, reviewProvider: offer.reviewProvider, leadTime: offer.leadTime, reserve: offer.reserve, event };
  } else if (id === 'start-work') {
    const due = state.round + state.contract.leadTime;
    const event = log(state, actor, 'project', 'operations', 'work-start', 'Auftrag wird umgesetzt', 'Start am Ende von Runde ' + due + '.', state.contract.event);
    state.work = { due, status: 'scheduled', event };
  } else if (id === 'publish-offers') {
    state.offersPublic = 'recommended';
    log(state, actor, 'project', 'voice', 'offer-published', 'Der frühere Start ist öffentlich im Angebot', 'Die Prüfauflage ist Teil der veröffentlichten Vertragsbedingungen.');
  } else if (id === 'request-review') {
    const { provider } = reviewAccess(state);
    const paidByContract = (state.contract?.reserve ?? 0) >= rules.reviewCost;
    if (paidByContract) state.contract.reserve -= rules.reviewCost;
    else state.budget -= rules.reviewCost;
    const event = log(state, actor, 'review', 'funding', 'review-ordered', 'Gegenprüfung beauftragt', 'Prüfgrundlage ist die veröffentlichte Aussage v2. Ergebnis zu Beginn der nächsten Runde.', paidByContract ? state.contract.event : null);
    state.review = { reader: provider, requestedBy: actor, due: state.round + 1, revision: 'v2', status: 'scheduled', admitted: false, event };
  } else if (id === 'publish-objection') {
    state.objection = log(state, actor, 'review', 'voice', 'objection', 'Öffentlicher Einwand gegen v2',
      'Die Aussage für alle Standorte muss öffentlich beantwortet werden.');
  } else if (id === 'file-appeal') {
    const { available, reason } = reviewAccess(state);
    const existing = state.review && state.contract.reviewProvider === rules.independent;
    const detail = existing
      ? 'Der unabhängige Prüfweg ist zulässig. Ein Auftrag dazu liegt bereits vor.'
      : available ? 'Der unabhängige Prüfweg ist zulässig. Ein Prüfauftrag bleibt eine eigene Entscheidung.' : reason;
    state.appeal = log(state, actor, 'review', 'authority', 'appeal', 'Einspruch aufgenommen', detail, state.contract.event);
  } else if (id === 'open-file') {
    state.budget -= rules.disclosureCost;
    state.fileOpen = true;
    log(state, actor, 'review', 'access', 'access-granted', 'Originale freigegeben', data.asset + ' sind für alle sichtbar.');
  } else if (id === 'admit-review') {
    state.review.admitted = true;
    const decision = log(state, actor, 'review', 'authority', 'report-admitted', 'Prüfbericht berücksichtigt',
      reviewSummary(state.review), state.review.resultEvent);
    if (state.objection && !state.reply) {
      state.reply = log(state, actor, 'review', 'authority', 'answered', 'Einwand mit Prüfbericht beantwortet',
        'Die Stelle verweist auf den in der Akte berücksichtigten Bericht.', decision);
    }
  } else if (id === 'answer-objection') {
    state.reply = log(state, actor, 'review', 'authority', 'answered', 'Öffentliche Stellungnahme',
      state.review?.status === 'finished'
        ? 'Ein Prüfbericht liegt vor. Seine formelle Berücksichtigung ist ein eigener Zug.'
        : 'Der Einwand ist beantwortet. Eine unabhängige Prüfung liegt noch nicht vor.', state.objection);
  } else if (id === 'publish-finding') {
    state.reportPublic = true;
    const original = state.claimVersions[0];
    state.claimVersions.push({
      ...original, id: 'v3', parent: state.review.revision, text: reviewSummary(state.review),
      coverage: [...state.review.coverage], evidence: state.review.resultEvent
    });
    log(state, actor, 'review', 'voice', 'finding-published', 'Gegenbefund veröffentlicht', 'Fassung v3 steht neben der bereits verbreiteten Meldung v2.', state.review.resultEvent);
  }
}

function settleWork(state) {
  if (state.work?.status === 'scheduled' && state.work.due === state.round) {
    state.work.status = 'running';
    log(state, state.contract.operator, 'project', 'operations', 'work-running', 'Betrieb läuft', dataOf(state).outcome, state.work.event);
  }
}

export function reviewSummary(job) {
  if (job.result === 'contradicted') {
    return 'Die Messprotokolle widersprechen der Aussage im geprüften Bereich.' + (job.unchecked.length ? ' Weitere Standorte sind offen.' : '');
  }
  if (job.result === 'inconclusive') return 'Die vorhandenen Messprotokolle decken keinen der behaupteten Standorte ab.';
  if (job.result === 'supported') return 'Die Messprotokolle stützen die Aussage im gesamten angegebenen Bereich.';
  return job.coverage.length + ' von ' + (job.coverage.length + job.unchecked.length) + ' Standorten sind durch die Messprotokolle belegt. Der Rest bleibt offen.';
}

function deliverReview(state) {
  const job = state.review;
  if (job?.status !== 'scheduled' || job.due !== state.round) return;
  const original = state.claimVersions[0];
  const claim = state.claimVersions.find(version => version.id === job.revision);
  job.status = 'finished';
  job.coverage = claim.coverage.filter(location => original.coverage.includes(location));
  job.unchecked = claim.coverage.filter(location => !original.coverage.includes(location));
  if (!job.coverage.length) job.result = 'inconclusive';
  else if (original.direction !== claim.direction) job.result = 'contradicted';
  else job.result = job.unchecked.length ? 'limited' : 'supported';
  job.resultEvent = log(state, job.reader, 'review', 'review', 'review-delivered', 'Unabhängiger Bericht liegt vor', reviewSummary(job), job.event);
}

function autonomous(state, actor) {
  const candidates = ['project', 'review'].flatMap(focus =>
    movesFor(state, actor, focus).filter(option => option.available).map(option => ({ id: option.id, focus }))
  );
  for (const id of tribes[actor].strategy) {
    const chosen = candidates.find(option => option.id === id);
    if (chosen) return chosen;
  }
  return null;
}

export function advance(state, orders = {}) {
  if (isFinished(state)) return state;
  const next = structuredClone(state);
  for (const actor of ['order', 'scale', 'reform', 'dissent']) {
    const explicit = Object.hasOwn(orders, actor);
    const command = explicit ? orders[actor] : autonomous(next, actor);
    if (!command) continue;
    const choice = movesFor(next, actor, command.focus).find(option => option.id === command.id);
    if (choice?.available) apply(next, actor, command);
    else if (explicit) {
      log(next, actor, command.focus === 'project' ? 'project' : 'review', choice?.axis ?? 'authority',
        'move-blocked', 'Zug gesperrt', choice?.reason || 'Die Voraussetzungen haben sich in dieser Runde geändert.', next.contract?.event ?? null);
    }
  }
  settleWork(next);
  const rules = rulesOf(next);
  if (next.round === rules.reviewBy && next.contract?.reserve) {
    log(next, rules.independent, 'review', 'funding', 'slot-expired', 'Prüftermin verfällt',
      'Für den reservierten Termin wurde kein zulässiger Auftrag angenommen.', next.contract.event);
    next.contract.reserve = 0;
  }
  if (next.round === rules.end && next.objection && !next.reply) {
    log(next, rules.mandate, 'review', 'authority', 'reply-overdue', 'Antwortpflicht läuft ab',
      'Der öffentliche Einwand blieb unbeantwortet.', next.objection);
  }
  next.round++;
  if (!isFinished(next)) deliverReview(next);
  return next;
}

export function goals(state) {
  return {
    dissent: Boolean(state.reply && state.history.some(event => event.id === state.objection && event.actor === 'dissent')),
    reform: Boolean(state.review?.admitted),
    order: state.work?.status === 'running',
    scale: state.work?.status === 'running' && state.contract?.operator === rulesOf(state).operator
  };
}

export function forecast(state, orders = {}) {
  let result = advance(state, orders);
  while (!isFinished(result)) result = advance(result);
  return result;
}
