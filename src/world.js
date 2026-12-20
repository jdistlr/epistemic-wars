export const tribes = {
  dissent: { name: 'Entzauberte', color: '#ffc393', budget: 4, specialties: ['voice', 'access'], doctrine: 'Erst öffentlich, dann unvermeidlich.' },
  reform: { name: 'Reformer', color: '#a8dac5', budget: 4, specialties: ['review', 'access'], doctrine: 'Der Einwand gilt auch gegen uns.' },
  order: { name: 'Institutionelle', color: '#d3bdf2', budget: 5, specialties: ['mandate', 'funding'], doctrine: 'Wer unterschreibt, trägt die Folgen.' },
  scale: { name: 'Disruptoren', color: '#bdd2f5', budget: 5, specialties: ['infrastructure'], doctrine: 'Was alle brauchen, bestimmt die Bedingungen.' }
};

export const sites = {
  science: { name: 'Wissenschaft', route: 'public', opening: ['reform', 'reform', 'order', 'dissent', 'order', 'scale'] },
  public: { name: 'Plattformen', route: 'company', opening: ['dissent', 'reform', 'scale', 'dissent', 'dissent', 'scale'] },
  company: { name: 'Konzern', route: 'council', opening: ['order', 'scale', 'order', 'scale', 'order', 'scale'] },
  council: { name: 'Verwaltung', route: 'science', opening: ['order', 'reform', 'order', 'dissent', 'order', 'order'] }
};

export const axes = {
  access: 'Daten & Archive',
  review: 'Prüfung',
  funding: 'Geld & Personal',
  voice: 'Öffentliche Bühne',
  mandate: 'Titel & Mandate',
  infrastructure: 'Infrastruktur'
};

export const rounds = 6;
const factionIds = Object.keys(tribes);
const siteIds = Object.keys(sites);
const axisIds = Object.keys(axes);
const budgetLimit = 12;
const maxGrip = 4;
const clamp = (amount, limit) => Math.min(limit, amount);
const maxReach = 12;
const control = (world, site, axis) => world.sites[site].tracks[axis].owner;

export function beginWorld() {
  return {
    round: 0,
    factions: Object.fromEntries(factionIds.map(id => [id, { budget: tribes[id].budget, works: 0 }])),
    sites: Object.fromEntries(siteIds.map(id => [id, {
      tracks: Object.fromEntries(axisIds.map((axis, index) => [axis, { owner: sites[id].opening[index], grip: 2 }])),
      rule: { type: 'existing', owner: null, operator: null },
      findings: [],
      claims: {},
      works: []
    }])),
    pacts: [],
    pipeline: [],
    events: []
  };
}

function event(world, data) {
  world.events.push({ round: world.round + 1, ...data });
}

function allied(world, a, b) {
  return a === b || world.pacts.some(pair => pair.includes(a) && pair.includes(b));
}

function support(world, actor, site, axis) {
  return allied(world, actor, control(world, site, axis));
}

export function canAccess(world, actor, site) {
  const { rule } = world.sites[site];
  if (rule.type === 'open') return true;
  if (rule.type === 'license') return allied(world, actor, rule.operator);
  return support(world, actor, site, 'access') || support(world, actor, site, 'review');
}

function grip(world, actor, site, axis, force, origin = site) {
  const track = world.sites[site].tracks[axis];
  const before = { ...track };
  if (track.owner === actor) {
    track.grip = clamp(track.grip + force, maxGrip);
  } else if (force > track.grip) {
    track.owner = actor;
    track.grip = clamp(force - track.grip, maxGrip);
  } else {
    track.grip -= force;
  }
  if (track.owner !== before.owner || track.grip !== before.grip) {
    event(world, { type: 'influence', actor, site, origin, axis, from: before, to: { ...track } });
  }
}

function leverage(actor, axis) {
  return tribes[actor].specialties.includes(axis) ? 3 : 2;
}

function licensedOut(world, actor, site) {
  const { rule } = world.sites[site];
  return rule.type === 'license' && !allied(world, actor, rule.operator);
}

function reach(world, actor, site, amount, basis, origin) {
  const panel = world.sites[site];
  const previous = panel.claims[actor]?.reach ?? 0;
  panel.claims[actor] = { reach: clamp(previous + amount, maxReach), basis };
  event(world, { type: 'narrative', actor, site, origin, from: previous, to: panel.claims[actor].reach, basis });
}

function opponentClaim(world, actor, site) {
  const claims = Object.entries(world.sites[site].claims).filter(([id]) => !allied(world, actor, id));
  claims.sort((a, b) => b[1].reach - a[1].reach);
  return claims[0]?.[0];
}

function ruleSource(site) {
  return siteIds.find(origin => sites[origin].route === site);
}

const actions = {
  campaign: {
    title: 'Thema auf die Bühne bringen', cost: 1,
    description: 'Gehör am gewählten Ort und auf den Plattformen. Eine vorhandene Prüfung verstärkt den öffentlichen Zug.',
    allow: () => true,
    run(world, actor, site) {
      const proof = world.sites[site].findings.includes(actor);
      const target = site === 'public' ? sites.public.route : 'public';
      grip(world, actor, site, 'voice', leverage(actor, 'voice'));
      const established = (world.sites[target].claims[actor]?.reach ?? 0) >= 3;
      grip(world, actor, target, 'voice', proof ? 3 : 2, site);
      reach(world, actor, site, 2, proof ? 'review' : 'claim', site);
      reach(world, actor, target, established ? 3 : 2, proof ? 'review' : 'claim', site);
      event(world, { type: 'campaign', actor, site, target, proof, established });
    }
  },
  challenge: {
    title: 'Rivalen öffentlich widersprechen', cost: 1,
    description: 'Gewinnt Gehör. Eine verbreitete Gegenerzählung kann durch den Widerspruch zusätzlich zirkulieren.',
    allow: (w, a, s) => Boolean(opponentClaim(w, a, s)),
    run(world, actor, site) {
      const peer = opponentClaim(world, actor, site);
      const claim = world.sites[site].claims[peer];
      const proof = world.sites[site].findings.includes(actor);
      const amplified = !proof && claim.reach >= 3;
      reach(world, actor, site, proof ? 3 : 2, proof ? 'review' : 'counter', site);
      grip(world, actor, site, 'voice', proof ? 3 : 2);
      if (amplified) reach(world, peer, site, 1, claim.basis, site);
      event(world, { type: 'counter', actor, site, peer, proof, amplified });
    }
  },
  demand: {
    title: 'Zugang durchsetzen', cost: 1,
    description: 'Greift die Kontrolle über Originale an. Später lässt sich mit einem Mandat offener Zugang festschreiben.',
    allow: (w, a, s) => support(w, a, s, 'voice') || support(w, a, s, 'access'),
    run(world, actor, site) {
      grip(world, actor, site, 'access', leverage(actor, 'access'));
    }
  },
  verify: {
    title: 'Unabhängig prüfen', cost: 1,
    description: 'Erzeugt einen Prüfbericht. Er hilft beim Mandat und verleiht einer späteren Kampagne Gewicht.',
    allow: (w, a, s) => canAccess(w, a, s) && !w.sites[s].findings.includes(a),
    run(world, actor, site) {
      world.sites[site].findings.push(actor);
      grip(world, actor, site, 'review', leverage(actor, 'review'));
      event(world, { type: 'finding', actor, site });
    }
  },
  fund: {
    title: 'Personal und Betrieb finanzieren', cost: 2,
    description: 'Stärkt den Zugriff auf Geld. Die Mittel finanzieren in der nächsten Runde einen Betrieb am verbundenen Ort.',
    allow: (w, a, s) => w.round < rounds - 1 && ['funding', 'voice', 'mandate'].some(axis => support(w, a, s, axis)),
    run(world, actor, site) {
      const target = sites[site].route;
      grip(world, actor, site, 'funding', leverage(actor, 'funding'));
      world.pipeline.push({ actor, origin: site, target, due: world.round + 1 });
      event(world, { type: 'commission', actor, site, target });
    }
  },
  appointment: {
    title: 'Mandat einfordern', cost: 2,
    description: 'Verwandelt einen eigenen Prüfbericht, ein Bündnis mit der Prüfstelle oder Gehör mit Budget in Zugriff auf die Unterschrift.',
    allow: (w, a, s) => w.sites[s].findings.includes(a)
      || (control(w, s, 'review') !== a && support(w, a, s, 'review'))
      || (support(w, a, s, 'voice') && support(w, a, s, 'funding')),
    run(world, actor, site) {
      grip(world, actor, site, 'mandate', leverage(actor, 'mandate'));
    }
  },
  open: {
    title: 'Zugang für alle beschließen', cost: 1,
    description: 'Öffnet Prüfung und Betrieb für alle. Du brauchst das Mandat und einen Prüfbericht oder die Prüfstelle als Partner.',
    allow: (w, a, s) => control(w, s, 'mandate') === a && (w.sites[s].findings.includes(a) || support(w, a, s, 'review'))
      && w.sites[s].rule.type !== 'open',
    run(world, actor, site) {
      changeRule(world, actor, site, 'open', null);
    }
  },
  license: {
    title: 'Zugang an Betreiber binden', cost: 1,
    description: 'Die Prüfdaten und neue Betriebe sind danach für den Betreiber und seine Verbündeten zugänglich.',
    allow: (w, a, s) => control(w, s, 'mandate') === a && support(w, a, s, 'infrastructure')
      && (w.sites[s].rule.type !== 'license' || w.sites[s].rule.operator !== control(w, s, 'infrastructure')),
    run(world, actor, site) {
      changeRule(world, actor, site, 'license', control(world, site, 'infrastructure'));
    }
  },
  copy: {
    title: 'Regel des Nachbarn übernehmen', cost: 1,
    description: 'Übernimmt die Klausel vom verbundenen Ort, wenn dort ein Verbündeter unterschrieben hat.',
    allow(w, a, s) {
      const rule = w.sites[ruleSource(s)].rule;
      return control(w, s, 'mandate') === a && rule.owner && allied(w, a, rule.owner)
        && (rule.type !== w.sites[s].rule.type || rule.operator !== w.sites[s].rule.operator);
    },
    run(world, actor, site) {
      const origin = ruleSource(site);
      const rule = world.sites[origin].rule;
      changeRule(world, actor, site, rule.type, rule.operator, origin);
    }
  }
};

function changeRule(world, actor, site, type, operator, origin = site) {
  const from = { ...world.sites[site].rule };
  const to = { type, owner: actor, operator };
  world.sites[site].rule = to;
  event(world, { type: 'rule', actor, site, origin, from, to });
}

function allyChoice(world, actor, site, peer) {
  const complementary = axisIds.some(axis => control(world, site, axis) === peer);
  if (!allied(world, actor, peer) && complementary && world.factions[actor].budget >= 1) {
    return {
      id: 'ally:' + peer, site, title: 'Bündnis mit ' + tribes[peer].name, cost: 1,
      description: 'Biete einen Budgetpunkt. Ein Bündnis teilt Zugriff, sofern die Gegenseite in dir einen nützlichen Partner sieht.'
    };
  }
  return null;
}

export function choicesAt(world, actor, site) {
  if (world.round >= rounds || !Object.hasOwn(tribes, actor) || !Object.hasOwn(sites, site)) return [];
  const moves = Object.entries(actions).filter(([, action]) =>
    action.cost <= world.factions[actor].budget && action.allow(world, actor, site)
  ).map(([id, action]) => ({ id, site, title: action.title, cost: action.cost, description: action.description }));
  for (const peer of factionIds) {
    const offer = allyChoice(world, actor, site, peer);
    if (offer) moves.push(offer);
  }
  return moves;
}

const priorities = {
  dissent: ['challenge', 'campaign', 'demand', 'appointment', 'open', 'verify', 'ally', 'copy', 'fund', 'license'],
  reform: ['verify', 'open', 'appointment', 'challenge', 'ally', 'copy', 'fund', 'demand', 'campaign', 'license'],
  order: ['copy', 'appointment', 'license', 'fund', 'ally', 'open', 'verify', 'challenge', 'demand', 'campaign'],
  scale: ['fund', 'copy', 'ally', 'license', 'appointment', 'verify', 'open', 'campaign', 'challenge', 'demand']
};
const favored = {
  campaign: 'voice', challenge: 'voice', demand: 'access', verify: 'review', fund: 'funding',
  appointment: 'mandate', open: 'mandate', license: 'mandate'
};

function rated(world, actor, move) {
  const kind = move.id.startsWith('ally:') ? 'ally' : move.id;
  const priority = priorities[actor].indexOf(kind);
  let rating = 9 - priority;
  const local = world.sites[move.site];
  const axis = favored[kind];
  if (axis) {
    const { owner, grip: strength } = local.tracks[axis];
    // Contest weak opponents and avoid donating effort to already secure seats.
    if (owner !== actor && strength <= 2) rating += 2;
    if (owner === actor && strength >= 3 && !['open', 'license', 'fund', 'verify', 'challenge'].includes(kind)) rating -= 5;
  }
  if (kind === 'challenge' && local.findings.includes(actor)) rating += 2;
  if (kind === 'fund') {
    if (licensedOut(world, actor, sites[move.site].route)) rating -= 5;
    if (world.pipeline.some(job => job.actor === actor && job.origin === move.site)) rating -= 4;
  }
  if (kind === 'ally') {
    const peer = move.id.slice(5);
    if (world.sites[move.site].rule.operator === peer) rating += 3;
    if (local.tracks.funding.owner === peer || local.tracks.mandate.owner === peer) rating += 1;
    if (world.pacts.some(pair => pair.includes(actor))) rating -= 4;
  }
  return rating;
}

function chooseMove(world, actor) {
  const options = siteIds.flatMap(site => choicesAt(world, actor, site));
  const ordered = options.map(move => ({ move, score: rated(world, actor, move) }));
  ordered.sort((a, b) => b.score - a.score);
  return ordered[0]?.move ?? null;
}

function resolveAlliance(world, actor, site, peer) {
  const target = sites[site].route;
  const contributes = ['funding', 'voice', 'review', 'infrastructure'].some(axis =>
    control(world, site, axis) === actor || control(world, target, axis) === actor
  );
  if (contributes) {
    world.factions[actor].budget -= 1;
    world.factions[peer].budget = clamp(world.factions[peer].budget + 1, budgetLimit);
    world.pacts.push([actor, peer]);
  }
  event(world, { type: 'alliance', actor, peer, site, accepted: contributes });
}

function execute(world, actor, move) {
  if (!move) {
    event(world, { type: 'pass', actor });
    return;
  }
  if (move.id.startsWith('ally:')) {
    resolveAlliance(world, actor, move.site, move.id.slice(5));
    return;
  }
  const action = actions[move.id];
  world.factions[actor].budget -= action.cost;
  event(world, { type: 'move', actor, site: move.site, action: move.id });
  action.run(world, actor, move.site);
}

function tick(world) {
  for (const actor of world.round < rounds - 1 ? factionIds : []) {
    const extra = Number(siteIds.some(site => control(world, site, 'funding') === actor));
    const previous = world.factions[actor].budget;
    world.factions[actor].budget = clamp(previous + 1 + extra, budgetLimit);
    const amount = world.factions[actor].budget - previous;
    if (amount) event(world, { type: 'income', actor, amount });
  }
  const due = world.pipeline.filter(project => project.due === world.round);
  world.pipeline = world.pipeline.filter(project => project.due !== world.round);
  for (const { actor, origin, target } of due) {
    const blocked = licensedOut(world, actor, target);
    if (!blocked) {
      world.factions[actor].works++;
      world.sites[target].works.push({ actor, origin });
      grip(world, actor, target, 'infrastructure', leverage(actor, 'infrastructure'), origin);
    }
    event(world, { type: 'work', actor, site: target, origin, blocked });
  }
}

export function advanceWorld(world, orders = {}) {
  if (world.round >= rounds) return world;
  const next = structuredClone(world);
  // Rotate priority so no faction always commits before everyone else.
  const queue = factionIds.map((_, index) => factionIds[(index + world.round) % factionIds.length]);
  for (const actor of queue) {
    const planned = orders[actor];
    const valid = planned && choicesAt(next, actor, planned.site).find(move => move.id === planned.id);
    if (planned && !valid) {
      event(next, { type: 'blocked', actor, site: Object.hasOwn(sites, planned.site) ? planned.site : null });
      continue;
    }
    execute(next, actor, valid || chooseMove(next, actor));
  }
  // Income and deliveries close the current round, after all clauses take effect.
  tick(next);
  next.round++;
  return next;
}

export function factionResult(world, actor) {
  return {
    centers: siteIds.reduce((count, site) => count + axisIds.filter(axis => control(world, site, axis) === actor).length, 0),
    rules: siteIds.filter(site => world.sites[site].rule.owner === actor).length,
    works: world.factions[actor].works
  };
}

export function actionTitle(id) {
  return actions[id]?.title ?? 'Bündnis';
}
