/* =====================================================================
   GRAMMAR KNOWLEDGE: grammar points for knowing about the language
   (parts of speech, declensions, conjugations, tenses, personal endings,
   case endings that look the same, grammar terms) and vocabulary in
   groups (1st declension nouns, 3rd conjugation verbs...).

   They are added to the site's question maker (LC.question), so every
   game that uses the grammar-point settings (Oh No!, Lost Kit, Quiz
   Board, the Teacher's Desk worksheets...) can ask them. The Grammar
   Trainer uses the same builders for its sorting games.

   One file for the Latin and the Greek pages. Load it after the page's
   data, core and ui scripts, then ../shared/trainer-lang.js and
   ../shared/grammar-terms.js:
     <script src="../shared/trainer-lang.js"></script>
     <script src="../shared/grammar-terms.js"></script>
     <script src="../shared/grammar-kinds.js"></script>

   The new grammar points are not switched on by default (extra: true),
   so the games play as before until a teacher or pupil chooses them.
   They do not win legion standards or cities (there is one of those
   for each of the original grammar points).

   GKinds.KINDS[id]   for the Grammar Trainer's sorting games:
     .bins(cfg)        [[key, label]] the boxes to sort into
     .item(cfg, opts)  one thing to sort: { text, from, keys: [box keys], why }
     .grid             (case endings) rows and columns of boxes
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, TL = root.TL, GK = root.GK;
if (!LC || !LC.addTopics || !TL) return;
const G = TL.GREEK, LANG = TL.LANG;
const pick = LC.pick, shuffle = LC.shuffle, uniq = a => [...new Set(a)];
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
const aOrAn = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const lvI = cfg => LC.lvIndex(cfg && LC.LEVEL[cfg.level] ? cfg.level : (G ? 'l1' : 'y5'));
const atLeast = (cfg, id) => lvI(cfg) >= LC.lvIndex(id);
const tierOf = cfg => TL.levelTier(cfg && LC.LEVEL[cfg.level] ? cfg.level : (G ? 'l1' : 'y5'));
const same = (a, b) => (G ? GK.bare(a) === GK.bare(b) : a === b);
/* words up to the level's list; wider if there are too few */
function poolOf(list, cfg, test, min) {
  min = min || 4;
  let t = tierOf(cfg), p = list.filter(w => w.tier <= t && test(w));
  while (p.length < min && t < 6) { t++; p = list.filter(w => w.tier <= t && test(w)); }
  return p;
}
function mcq(topic, ask, prompt, lat, answer, wrongs, explain, extra) {
  const ws = uniq(wrongs.filter(w => w && w !== answer));
  const opts = shuffle([answer].concat(ws.slice(0, 3)));
  return Object.assign({ topic, topicLabel: LC.TOPIC[topic] ? LC.TOPIC[topic].label : '', ask, prompt, lat, answer, options: opts, explain: explain || '' }, extra || {});
}
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const PERS_EN = ['I', 'you (sg.)', 'he, she, it', 'we', 'you (pl.)', 'they'];
const GENDER = { m: 'masculine', f: 'feminine', n: 'neuter' };

/* ======================= nouns and adjectives ======================= */
const NOUNS = G ? GK.NOUNS.filter(n => n.t !== 'x') : LC.D.NOUNS;
const nounDecl = n => G ? n.t[0] : String(n.decl);
const nounDict = n => G ? GK.nounDict(n) : `${n.nom}, ${n.gen}, ${n.g}.`;
/* the dictionary entry without the gender (for "which gender?") */
const nounBare = n => G ? GK.nounDict(n).split(', ').slice(0, 2).join(', ') : `${n.nom}, ${n.gen}`;
const DECL_NAME = { 1: '1st declension', 2: '2nd declension', 3: '3rd declension', 4: '4th declension', 5: '5th declension', 12: '1st and 2nd declension' };
/* the declensions taught by a level */
function declsAt(cfg) {
  if (G) return ['1', '2'].concat(atLeast(cfg, 'l2') ? ['3'] : []);
  return ['1', '2'].concat(atLeast(cfg, 'ce2') ? ['3'] : [], atLeast(cfg, 'ce3') ? ['5'] : [], atLeast(cfg, 'sch') ? ['4'] : []);
}
const ADJS = G ? GK.ADJ : LC.D.ADJECTIVES;
const adjDict = a => G ? GK.adjDict(a) : a.dict.split(' ').join(', ');
const adjDecl = a => (G || a.type === 12) ? '12' : '3';
function adjsAt(cfg) {
  if (G) return ADJS;
  if (!atLeast(cfg, 'y6')) return [];
  return ADJS.filter(a => a.type === 12 || atLeast(cfg, 'ce2'));
}
/* cases: in the order they are taught */
const CASE_ORDER = G ? ['nom', 'voc', 'acc', 'gen', 'dat'] : LC.kit.CASE_ORDER;
const CASE_STORE = G ? GK.CASES : LC.kit.CASES;   /* the order of the forms in decline() */
const CASE_NAME = G ? GK.CASE_NAME : LC.kit.CASE_NAME;
const NUM_NAME = { sg: 'singular', pl: 'plural' };
function casesAt(cfg, voc) {
  const all = G ? CASE_ORDER : (atLeast(cfg, 'y6') ? CASE_ORDER : ['nom', 'acc']);
  return voc ? all : all.filter(c => c !== 'voc');
}
function nounCells(n, cases) {
  const T = G ? GK.decline(n) : LC.decline(n), out = [];
  ['sg', 'pl'].forEach(num => { const arr = T[num]; if (arr) arr.forEach((f, i) => { if (f && cases.includes(CASE_STORE[i])) out.push({ f, c: CASE_STORE[i], num }); }); });
  return out;
}
/* "genitive or dative singular, or nominative or vocative plural" */
function caseDesc(cells) {
  return ['sg', 'pl'].map(num => {
    const cs = CASE_ORDER.filter(c => cells.some(x => x.num === num && x.c === c));
    return cs.length ? `${orList(cs.map(c => CASE_NAME[c]))} ${NUM_NAME[num]}` : '';
  }).filter(Boolean).join(', or ');
}
/* wrong answers that look like the right one: one possibility missing, one too many, or the wrong number */
function caseDecoys(cells, universe) {
  const key = x => x.c + x.num, A = cells.map(key), right = caseDesc(cells);
  const desc = keys => caseDesc(universe.filter(u => keys.includes(key(u))));
  const minus = A.length > 1 ? A.map(k => desc(A.filter(x => x !== k))) : [];
  const swap = cells.map(x => [key(x), x.c + (x.num === 'sg' ? 'pl' : 'sg')]).filter(([, sw]) => !A.includes(sw) && universe.some(u => key(u) === sw)).map(([k, sw]) => desc(A.filter(y => y !== k).concat([sw])));
  const plus = universe.filter(u => !A.includes(key(u)) && cells.some(x => x.c === u.c || x.num === u.num)).map(u => desc(A.concat([key(u)])));
  const single = universe.filter(u => !A.includes(key(u))).map(u => caseDesc([u]));
  /* one of each sort in turn, so the right answer is not simply the longest or the shortest */
  const types = shuffle([shuffle(minus), shuffle(swap), shuffle(plus), shuffle(single)]), out = [];
  for (let k = 0; k < 6; k++) types.forEach(t => { if (t[k]) out.push(t[k]); });
  return uniq(out).filter(d => d && d !== right);
}

/* ======================= verbs ======================= */
const VERBS = G ? GK.VERBS.filter(v => !v.irr && v.p) : LC.D.VERBS;
const CONJ_NAME = { 1: '1st conjugation', 2: '2nd conjugation', 3: '3rd conjugation', 4: '4th conjugation', 5: 'mixed conjugation' };
const CONJ_WHY = { 1: '-o, -are', 2: '-eo, -ere', 3: '-o, -ere', 4: '-io, -ire', 5: '-io, -ere (like capio)' };
/* the present tense: "I", "you" and "he, she, it" endings after the stem (amo → am-) */
const CONJ_PRES = { 1: ['o', 'as', 'at'], 2: ['eo', 'es', 'et'], 3: ['o', 'is', 'it'], 4: ['io', 'is', 'it'], 5: ['io', 'is', 'it'] };
const CONJ_PRES_WHY = { 1: '-o, -as, -at', 2: '-eo, -es, -et', 3: '-o, -is, -it', 4: '-io, -is, -it, like audio', 5: '-io, -is, -it, like capio (these look like the 4th conjugation in these forms, so learn which verbs are mixed)' };
const AOR_NAME = { w: 'weak (1st) aorist', s: 'strong (2nd) aorist', r: 'root aorist' };
const AOR_WHY = { w: 'its aorist has the -α endings (and usually -σα)', s: 'its aorist has the same endings as the imperfect, on a new stem', r: 'its aorist adds -ν, -ς straight on to the stem' };
const aorKind = v => v.a ? (v.a[0] === 'w0' ? 'w' : v.a[0]) : null;
/* principal parts in full (house style: three or more parts are listed in full) */
function verbParts(v) {
  if (!G) return [v.lemma, v.inf, v.perf + 'i'].concat(v.sup ? [v.sup] : []).join(', ');
  const f = GK.tenseForms(v, 'fut'), a = GK.tenseForms(v, 'aor');
  return uniq([v.lemma].concat(f ? [f[0]] : [], a ? [a[0]] : [])).join(', ');
}
const verbName = v => G ? v.lemma : LC.verbDict(v);
const TENSE_NAME = G ? { pres: 'present', impf: 'imperfect', fut: 'future', aor: 'aorist' } : LC.kit.TENSE_NAME;
function tensesAt(cfg) {
  if (G) return ['pres', 'impf', 'fut'].concat(atLeast(cfg, 'l2') ? ['aor'] : []);
  return ['pres'].concat(atLeast(cfg, 'ce1') ? ['impf', 'perf'] : [], atLeast(cfg, 'ce2') ? ['fut', 'plup'] : []);
}
const passiveAt = cfg => !G && atLeast(cfg, 'ce3');
/* every finite form of a verb at the level: { f, tense, voice, p } */
function verbForms(v, cfg) {
  if (G) {
    const out = [];
    tensesAt(cfg).forEach(t => { const F = GK.tenseForms(v, t); if (F) F.forEach((f, p) => out.push({ f, tense: t, voice: 'act', p })); });
    return out;
  }
  return LC.verbCells(v, { tenses: tensesAt(cfg), pass: passiveAt(cfg) && !!v.t }).map(c => ({ f: c.f, tense: c.tense, voice: c.voice, p: c.p }));
}
const voiceName = x => (x.voice === 'pass' ? ' passive' : '');

/* ======================= the kinds of thing to sort ======================= */
const POS_BINS = G ? [['noun', 'noun'], ['verb', 'verb'], ['adjective', 'adjective'], ['adverb', 'adverb'], ['conjunction', 'conjunction or particle'], ['preposition', 'preposition'], ['pronoun', 'pronoun']]
  : [['noun', 'noun'], ['verb', 'verb'], ['adjective', 'adjective'], ['adverb', 'adverb'], ['conjunction', 'conjunction'], ['preposition', 'preposition'], ['pronoun', 'pronoun']];
const POS_SKIP = ['meus', 'tuus', 'noster', 'vester', 'suus', 'hic', 'quod', 'cum', 'ubi', 'ut', 'ne', 'quam', 'qui', 'quid', 'quis', 'num', 'si', 'dum', 'ἤ', 'ὅτι'];
let POS_OF_HEAD = null;
/* a headword that is two parts of speech (cum: preposition and conjunction) is never asked */
function oneKind(w) {
  if (!POS_OF_HEAD) { POS_OF_HEAD = new Map(); TL.words().forEach(x => { const k = TL.normT(x.head); if (!POS_OF_HEAD.has(k)) POS_OF_HEAD.set(k, new Set()); POS_OF_HEAD.get(k).add(x.pos); }); }
  return (POS_OF_HEAD.get(TL.normT(w.head)) || new Set()).size === 1;
}
const posName = id => (POS_BINS.find(b => b[0] === id) || [id, id])[1];

const KINDS = {
  /* parts of speech */
  g_pos: {
    bins: cfg => POS_BINS.filter(b => TL.words().some(w => w.pos === b[0] && w.tier <= tierOf(cfg))),
    item(cfg) {
      const bins = this.bins(cfg).map(b => b[0]);
      const w = pick(poolOf(TL.words(), cfg, x => bins.includes(x.pos) && !POS_SKIP.includes(x.head) && oneKind(x)));
      return { text: w.head, from: '', keys: [w.pos], why: `${w.dict}: ${w.en}. It is ${aOrAn(posName(w.pos))}.`, w };
    }
  },
  /* declensions of nouns and adjectives */
  g_decl: {
    bins: cfg => declsAt(cfg).slice().sort().map(d => [d, DECL_NAME[d]]),
    item(cfg, opts) {
      const ds = declsAt(cfg), adjs = adjsAt(cfg);
      if (adjs.length && Math.random() < .3 && !(opts && opts.nounsOnly)) {
        const a = pick(poolOf(adjs, cfg, () => true)), d = adjDecl(a);
        const keys = d === '12' ? ['1', '2'] : ['3'];
        return { text: adjDict(a), from: 'adjective', keys, why: d === '12' ? `${adjDict(a)} (${a.en}) uses the 2nd declension for the masculine and neuter and the 1st declension for the feminine.` : `${adjDict(a)} (${a.en}) is a 3rd declension adjective.` };
      }
      const n = pick(poolOf(NOUNS, cfg, x => ds.includes(nounDecl(x))));
      const d = nounDecl(n);
      return { text: nounDict(n), from: 'noun', keys: [d], why: `${nounDict(n)} (${n.en}) is ${DECL_NAME[d]}: look at the genitive, ${G ? nounDict(n).split(', ')[1] : n.gen}.` };
    }
  },
  /* genders of nouns */
  g_gender: {
    bins: () => [['m', 'masculine'], ['f', 'feminine'], ['n', 'neuter']],
    item(cfg) {
      const n = pick(poolOf(NOUNS, cfg, x => declsAt(cfg).includes(nounDecl(x))));
      const keys = n.g === 'c' ? ['m', 'f'] : [n.g];
      return { text: nounBare(n), from: n.en, keys, why: `${nounDict(n)} (${n.en}) is ${orList(keys.map(k => GENDER[k]))}.` };
    }
  },
  /* conjugations (Latin); kinds of aorist (Greek) */
  g_conj: G ? {
    bins: cfg => ['w', 's', 'r'].filter(k => VERBS.some(v => aorKind(v) === k && v.tier <= tierOf(cfg))).map(k => [k, AOR_NAME[k]]),
    item(cfg) {
      const v = pick(poolOf(VERBS, cfg, x => !!aorKind(x))), k = aorKind(v);
      return { text: verbParts(v), from: iEn(v), keys: [k], why: `${verbParts(v)} has a ${AOR_NAME[k]}: ${AOR_WHY[k]}.` };
    }
  } : {
    bins: () => [1, 2, 3, 4, 5].map(c => [String(c), CONJ_NAME[c]]),
    item(cfg) {
      const v = pick(poolOf(VERBS, cfg, () => true));
      /* Years 5 and 6 have not met principal parts (or, in Year 5, the infinitive): they sort by the present tense endings */
      if (!atLeast(cfg, 'ce1')) {
        const st = v.lemma.slice(0, -({ 2: 2, 4: 2, 5: 2 }[v.conj] || 1)), E = CONJ_PRES[v.conj], t = [v.lemma, st + E[1], st + E[2]].join(', ');
        return { text: t, from: v.gl, keys: [String(v.conj)], why: `${t} is ${CONJ_NAME[v.conj]}: ${CONJ_PRES_WHY[v.conj]}.` };
      }
      return { text: verbParts(v), from: v.gl, keys: [String(v.conj)], why: `${verbParts(v)} is ${CONJ_NAME[v.conj]}: ${CONJ_WHY[v.conj]}.` };
    }
  },
  /* tenses */
  g_tense: {
    bins: cfg => tensesAt(cfg).map(t => [t, TENSE_NAME[t]]),
    item(cfg) {
      for (let i = 0; i < 40; i++) {
        const v = pick(poolOf(VERBS, cfg, () => true)), F = verbForms(v, cfg), x = pick(F);
        if (!x) continue;
        /* a form that two tenses share (defendit) is left out */
        if (F.some(y => y.tense !== x.tense && same(y.f, x.f))) continue;
        return { text: x.f, from: verbName(v), keys: [x.tense], why: `${x.f} (from ${verbName(v)}) is ${PERS[x.p]}, ${TENSE_NAME[x.tense]}${voiceName(x)}.` };
      }
      return null;
    }
  },
  /* personal endings */
  g_person: {
    bins: () => PERS.map((p, i) => [String(i), p]),
    item(cfg) {
      for (let i = 0; i < 40; i++) {
        const v = pick(poolOf(VERBS, cfg, () => true)), F = verbForms(v, cfg), x = pick(F);
        if (!x) continue;
        const ps = uniq(F.filter(y => y.tense === x.tense && y.voice === x.voice && same(y.f, x.f)).map(y => y.p)).sort();
        return { text: x.f, from: verbName(v), keys: ps.map(String), why: `${x.f} (from ${verbName(v)}) is ${orList(ps.map(p => `${PERS[p]} (${PERS_EN[p]})`))}, ${TENSE_NAME[x.tense]}${voiceName(x)}.` };
      }
      return null;
    }
  },
  /* case endings, mostly the ones that look the same */
  g_case: {
    voc: true,   /* the vocative is always in (UK order: nom., voc., acc., gen., dat., abl.) */
    bins(cfg) { const cs = casesAt(cfg, this.voc); return ['sg', 'pl'].flatMap(num => cs.map(c => [c + '_' + num, `${CASE_NAME[c]} ${NUM_NAME[num]}`])); },
    grid(cfg) { return { rows: casesAt(cfg, this.voc).map(c => [c, CASE_NAME[c]]), cols: [['sg', 'singular'], ['pl', 'plural']] }; },
    item(cfg, opts) {
      const voc = opts && opts.voc != null ? opts.voc : this.voc, cases = casesAt(cfg, voc);
      const n = opts && opts.noun ? opts.noun : pick(poolOf(NOUNS, cfg, x => declsAt(cfg).includes(nounDecl(x))));
      const cells = nounCells(n, cases);
      if (!cells.length) return null;
      const forms = uniq(cells.map(x => x.f)), shared = forms.filter(f => cells.filter(x => x.f === f).length > 1);
      const f = shared.length && Math.random() < .75 ? pick(shared) : pick(forms);
      const mine = cells.filter(x => x.f === f);
      return { text: f, from: nounDict(n), keys: mine.map(x => x.c + '_' + x.num), cells: mine, all: cells, noun: n, why: `${f} (from ${nounDict(n)}) can be ${caseDesc(mine)}.` };
    }
  }
};
const iEn = v => (v.en || '').split(',')[0].replace(/^/, 'I ');

/* ======================= questions for the games ======================= */
const Q = {
  g_pos(cfg, topic) {
    const it = KINDS.g_pos.item(cfg), opts = KINDS.g_pos.bins(cfg).map(b => b[1]);
    return mcq(topic, 'What part of speech is this word?', it.text, true, posName(it.keys[0]), opts, it.why);
  },
  g_decl(cfg, topic) {
    const it = KINDS.g_decl.item(cfg);
    const names = uniq(declsAt(cfg).concat(['3'])).map(d => DECL_NAME[d]).concat(adjsAt(cfg).length ? [DECL_NAME[12]] : []);
    const ans = it.keys.length > 1 ? DECL_NAME[12] : DECL_NAME[it.keys[0]];
    return mcq(topic, `Which declension is this ${it.from}?`, it.text, true, ans, shuffle(names), it.why);
  },
  g_gender(cfg, topic) {
    const it = KINDS.g_gender.item(cfg), ans = orList(it.keys.map(k => GENDER[k]));
    return mcq(topic, `What gender is this noun? (It means “${it.from}”.)`, it.text, true, ans, ['masculine', 'feminine', 'neuter', 'masculine or feminine'], it.why);
  },
  g_conj(cfg, topic) {
    const K = KINDS.g_conj, it = K.item(cfg), bins = K.bins(cfg);
    return mcq(topic, G ? 'Which kind of aorist does this verb have?' : 'Which conjugation is this verb?', it.text, true, bins.find(b => b[0] === it.keys[0])[1], bins.map(b => b[1]), it.why);
  },
  g_tense(cfg, topic) {
    const K = KINDS.g_tense, it = K.item(cfg); if (!it) return null;
    return mcq(topic, `What tense is this verb? (from ${it.from})`, it.text, true, TENSE_NAME[it.keys[0]], K.bins(cfg).map(b => b[1]), it.why);
  },
  g_person(cfg, topic) {
    if (Math.random() < .35) return endingQ(cfg, topic);
    const it = KINDS.g_person.item(cfg); if (!it) return null;
    const ps = it.keys.map(Number), ans = orList(ps.map(p => PERS[p]));
    return mcq(topic, `Which person is this verb? (from ${it.from})`, it.text, true, ans, personDecoys(ps), it.why);
  },
  g_case(cfg, topic) {
    const voc = G || atLeast(cfg, 'y6'), it = KINDS.g_case.item(cfg, { voc }); if (!it) return null;
    const universe = ['sg', 'pl'].flatMap(num => casesAt(cfg, voc).map(c => ({ c, num }))).filter(u => it.all.some(x => x.num === u.num));
    return mcq(topic, `Which case could this be? Choose the answer with every possibility. (from ${it.from})`, it.text, true, caseDesc(it.cells), caseDecoys(it.cells, universe), it.why, { long: true });
  },
  g_terms: termQ
};
/* wrong answers for a person: the other persons, and pairs, so that an answer with "or" in it does not stand out */
function personDecoys(ps) {
  const singles = shuffle(PERS.filter((_, i) => !ps.includes(i)));
  const pairs = shuffle([[0, 5], [0, 2], [2, 5], [1, 4], [0, 3], [2, 4]].filter(p => p.join() !== ps.join())).map(([a, b]) => `${PERS[a]} or ${PERS[b]}`);
  return ps.length > 1 ? pairs.slice(0, 2).concat(singles) : singles.slice(0, 2).concat(pairs.slice(0, 1));
}
/* personal endings on their own: "-mus", "-ον (imperfect)" */
const ENDINGS = G ? [
  ['-ω', [0], 'l1', 'present and future'], ['-εις', [1], 'l1', 'present and future'], ['-ει', [2], 'l1', 'present and future'], ['-ομεν', [3], 'l1'], ['-ετε', [4], 'l1'], ['-ουσι(ν)', [5], 'l1', 'present and future'],
  ['-ον', [0, 5], 'l1', 'imperfect'], ['-ες', [1], 'l1', 'imperfect'], ['-ε(ν)', [2], 'l1', 'imperfect'],
  ['-α', [0], 'l2', 'weak aorist'], ['-ας', [1], 'l2', 'weak aorist'], ['-αμεν', [3], 'l2', 'weak aorist'], ['-ατε', [4], 'l2', 'weak aorist'], ['-αν', [5], 'l2', 'weak aorist']
] : [
  ['-o', [0], 'y5'], ['-m', [0], 'y5', 'as in sum and portabam'], ['-s', [1], 'y5'], ['-t', [2], 'y5'], ['-mus', [3], 'y5'], ['-tis', [4], 'y5'], ['-nt', [5], 'y5'],
  ['-i', [0], 'ce1', 'perfect'], ['-isti', [1], 'ce1', 'perfect'], ['-it', [2], 'ce1', 'perfect'], ['-imus', [3], 'ce1', 'perfect'], ['-istis', [4], 'ce1', 'perfect'], ['-erunt', [5], 'ce1', 'perfect'],
  ['-r', [0], 'ce3', 'passive'], ['-ris', [1], 'ce3', 'passive'], ['-tur', [2], 'ce3', 'passive'], ['-mur', [3], 'ce3', 'passive'], ['-mini', [4], 'ce3', 'passive'], ['-ntur', [5], 'ce3', 'passive']
];
function endingQ(cfg, topic) {
  const [e, ps, , note] = pick(ENDINGS.filter(x => atLeast(cfg, x[2])));
  const ans = orList(ps.map(p => PERS[p]));
  return mcq(topic, `Which person does this verb ending show?${note ? ` (${note})` : ''}`, e, true, ans, personDecoys(ps),
    `${e} is the ending for the ${orList(ps.map(p => `${PERS[p]} (${PERS_EN[p]})`))}.`);
}
/* grammar terms (the list is in grammar-terms.js) */
function termQ(cfg, topic) {
  const GT = root.GrammarTerms; if (!GT) return null;
  topic = topic || 'g_terms';
  const li = lvI(cfg);
  const list = (G ? GT.greek : GT.latin).filter(t => LC.lvIndex(t.from) <= li && (t.from !== 'gcse' || li >= LC.lvIndex('gcse')));
  const spots = (G ? GT.spot.greek : GT.spot.latin).concat(GT.spot.english).filter(s => LC.lvIndex(s.from) <= li || (G && s.from[0] === 'y'));
  const kind = pick(['def', 'term', 'term', 'spot']);
  if (kind === 'spot' && spots.length) {
    const s = pick(spots), lang = (G ? GT.spot.greek : GT.spot.latin).includes(s) ? LANG : 'English';
    const opts = s.tags.map((t, i) => [t, s.words[i].replace(/[.,!?;]$/, '')]).filter(x => x[0] !== '-');
    const asks = uniq(opts.flatMap(([t]) => { const [c, r] = t.split(':'); return [c].concat(r ? [r] : []); })).filter(a => opts.filter(([t]) => t.split(':').includes(a)).length === 1);
    if (asks.length) {
      const a = pick(asks), right = opts.find(([t]) => t.split(':').includes(a))[1];
      const name = GT.TAG_NAME[a] || GT.ROLE_NAME[a], isRole = !!GT.ROLE_NAME[a];
      const wrong = shuffle(opts.filter(([t]) => !t.split(':').includes(a)).map(x => x[1]));
      return { topic, topicLabel: LC.TOPIC[topic] ? LC.TOPIC[topic].label : 'Grammar terms', ask: `Which word in this ${lang} sentence is ${isRole ? 'the ' + name : aOrAn(name)}?`, prompt: s.words.join(' ') + (s.en ? ` (${s.en})` : ''),
        lat: lang !== 'English' || undefined, answer: right, options: shuffle([right].concat(uniq(wrong).slice(0, 3))), explain: `${right} is ${isRole ? 'the ' + name : aOrAn(name)}.` };
    }
  }
  const t = pick(list);
  const wrong = shuffle(list.filter(x => x !== t && x.f === t.f)).concat(shuffle(list.filter(x => x !== t && x.f !== t.f))).slice(0, 3);
  const base = { topic, topicLabel: LC.TOPIC[topic] ? LC.TOPIC[topic].label : 'Grammar terms', explain: `${t.t}: ${t.d}`, long: true };
  if (kind === 'def') return Object.assign(base, { ask: 'Which grammar term is this?', prompt: t.d, answer: t.t, options: shuffle([t.t].concat(wrong.map(x => x.t))) });
  return Object.assign(base, { ask: 'What does this grammar term mean?', prompt: t.t, answer: t.d, options: shuffle([t.d].concat(wrong.map(x => x.d))) });
}

/* ======================= vocabulary in groups ======================= */
const VGROUPS = G ? [
  ['voc_n1', '1st declension nouns: meanings', 'noun', w => /^1/.test(w.sub.decl)],
  ['voc_n2', '2nd declension nouns: meanings', 'noun', w => w.sub.decl === '2'],
  ['voc_n3', '3rd declension nouns: meanings', 'noun', w => w.sub.decl === '3']
] : [
  ['voc_n1', '1st declension nouns: meanings', 'noun', w => w.sub.decl === '1'],
  ['voc_n2', '2nd declension nouns: meanings', 'noun', w => w.sub.decl === '2'],
  ['voc_n3', '3rd declension nouns: meanings', 'noun', w => w.sub.decl === '3'],
  ['voc_n45', '4th and 5th declension nouns: meanings', 'noun', w => w.sub.decl === '4' || w.sub.decl === '5'],
  ['voc_v1', '1st conjugation verbs: meanings', 'verb', w => w.sub.conj === '1'],
  ['voc_v2', '2nd conjugation verbs: meanings', 'verb', w => w.sub.conj === '2'],
  ['voc_v3', '3rd and mixed conjugation verbs: meanings', 'verb', w => w.sub.conj === '3' || w.sub.conj === 'mixed'],
  ['voc_v4', '4th conjugation verbs: meanings', 'verb', w => w.sub.conj === '4'],
  ['voc_vdep', 'Deponent verbs: meanings', 'verb', w => w.sub.conj === 'dep'],
  ['voc_adj212', 'Adjectives like bonus, -a, -um: meanings', 'adjective', w => w.sub.adj === '212'],
  ['voc_adj3', '3rd declension adjectives: meanings', 'adjective', w => w.sub.adj === '3']
];
const VG = Object.fromEntries(VGROUPS.map(g => [g[0], g]));
const vgWords = id => { const g = VG[id]; return TL.words().filter(w => w.pos === g[2] && g[3](w)); };
function vocabGroupQ(cfg, topic, dir) {
  const g = VG[topic], list0 = poolOf(vgWords(topic), cfg, () => true), w = pick(list0);
  const list = list0.filter(x => x !== w && !TL.overlaps(x.en, w.en) && x.head !== w.head);
  dir = dir === 'toLat' || dir === 'toEn' ? dir : pick(['toEn', 'toEn', 'toLat']);
  if (dir === 'toLat') return mcq(topic, `Which ${LANG} ${g[2]} means this?`, w.en, false, w.head, list.map(x => x.head), `${w.dict} means “${w.en}”.`);
  return mcq(topic, `What does this ${g[2]} mean?`, w.head, true, w.en, list.map(x => x.en), `${w.dict} means “${w.en}”.`);
}
/* a group starts at the first level whose word list has a few of its words */
function firstLevel(id) {
  const ws = vgWords(id);
  const lv = LC.LEVELS.find(l => ws.filter(w => w.tier <= l.tier).length >= 4);
  return lv ? lv.id : null;
}

/* ======================= add them to the site ======================= */
const KNOW = 'Knowing your grammar';
const TOPICS = [
  { id: 'g_pos', group: KNOW, label: 'Parts of speech: noun, verb, adjective…', from: G ? 'l1' : 'y5' },
  { id: 'g_terms', group: KNOW, label: 'Grammar terms: what they mean', from: G ? 'l1' : 'y5' },
  { id: 'g_decl', group: KNOW, label: 'Which declension? (nouns and adjectives)', from: G ? 'l1' : 'y5' },
  { id: 'g_gender', group: KNOW, label: 'Which gender? (nouns)', from: G ? 'l1' : 'y5' },
  G ? { id: 'g_conj', group: KNOW, label: 'Weak and strong aorists', from: 'l2' } : { id: 'g_conj', group: KNOW, label: 'Which conjugation? (verbs)', from: 'y5' },
  { id: 'g_tense', group: KNOW, label: 'Which tense?', from: G ? 'l1' : 'ce1' },
  { id: 'g_person', group: KNOW, label: 'Personal endings: which person?', from: G ? 'l1' : 'y5' },
  { id: 'g_case', group: KNOW, label: 'Case endings that look the same', from: G ? 'l1' : 'y5' }
].concat(VGROUPS.map(g => ({ id: g[0], group: 'Vocabulary in groups', label: g[1], from: firstLevel(g[0]) })).filter(t => t.from))
  .map(t => Object.assign(t, { extra: true }));
const GENS = {};
TOPICS.forEach(t => { GENS[t.id] = Q[t.id] || vocabGroupQ; });
LC.addTopics(TOPICS, GENS);

/* ui.js reads a Teacher's Desk link (?lv=ce1&t=g_case,n3) before this file has added these
   grammar points, so it would drop them: read the link again now */
(function () {
  try {
    const UI = root.UI; if (!UI || !UI.loadSettings || typeof location === 'undefined') return;
    const u = new URLSearchParams(location.search), lv = u.get('lv');
    if (!lv || !LC.LEVEL[lv]) return;
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return;
    const t = (u.get('t') || '').split(',').filter(x => LC.TOPIC[x]);
    if (!t.some(x => TOPICS.some(n => n.id === x))) return;
    const st = UI.loadSettings(); st.level = lv; st.topics[lv] = t; UI.saveSettings(st);
  } catch (e) {}
})();

root.GKinds = { KINDS, TOPICS, caseDesc, casesAt, declsAt, tensesAt, termQ, PERS, PERS_EN, poolOf, nounDict, NOUNS };
})(window);
