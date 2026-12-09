/* =====================================================================
   WORD LOOKUP (Greek): type any form of a word and see every way it could
   be parsed, the dictionary word it comes from and what it means, for the
   words on the site's lists (CE Level 1, Level 2 and GCSE).
   Needs greek-data.js and greek-core.js loaded first.

   The same entry points as the Latin lookup (shared/lookup-latin.js), so
   both sites share the page (shared/lookup-page.js):
     GL.lookup(text), GL.english(text), GL.table(h), GL.headwords
   Forms are matched without accents or breathings (so λυει finds λύει);
   a form typed in English letters (luei) is matched by its transliteration.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, GK = root.GK, D = LC.D;

const key = s => GK.bare(s).replace(/\s+/g, ' ');
const isGreek = s => /[Ͱ-Ͽἀ-῿]/.test(s);
const latKey = s => GK.latinish(String(s).split(' ').map(w => isGreek(w) ? GK.transliterate(w) : w).join(''));
const TIER_NAME = { 0: 'Level 1', 1: 'Level 1 (passages)', 2: 'Level 2', 3: 'GCSE' };
const CASES = GK.CASES, CASE_NAME = GK.CASE_NAME;
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const G_NAME = { m: 'masculine', f: 'feminine', n: 'neuter', c: 'masculine or feminine' };
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const SUBJ = ['I', 'you (sg.)', 'he/she/it', 'we', 'you (pl.)', 'they'];
const TN = { pres: 'present', impf: 'imperfect', fut: 'future', aor: 'aorist' };
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
const head = en => String(en).split(',')[0].replace(/\(.*?\)/g, '').trim();

const INDEX = new Map(), LATIDX = new Map(), HEADS = [], RAW = [];
let order = 0;
function headword(o) { o.id = HEADS.length; o.forms = []; HEADS.push(o); return o; }
/* λύουσι(ν) is filed as both λύουσι and λύουσιν; ἦ / ἦν as both */
const variants = f => String(f).split(/\s*\/\s*/).map((x, i, a) => i && !x.includes(' ') && a[0].includes(' ') ? a[0].replace(/\S+$/, x) : x).flatMap(x => /\(ν\)/.test(x) ? [x.replace('(ν)', ''), x.replace('(ν)', 'ν')] : [x]);
function add(h, f, p, en, group) {
  if (!f) return;
  variants(f).forEach((form, i) => {
    const k = key(form); if (!k) return;
    const e = { h, f: form, p, en: en || '', o: order++ };
    if (!INDEX.has(k)) INDEX.set(k, []); INDEX.get(k).push(e);
    const lk = latKey(form); if (!LATIDX.has(lk)) LATIDX.set(lk, new Set()); LATIDX.get(lk).add(k);
  });
  if (group) h.forms.push({ f, p, en: en || '', group });
}
function addCase(h, f, pre, c, num, g, en) { if (f) variants(f).forEach(x => RAW.push({ h, f: x, pre: pre || '', c, num, g: g || '', en: en || '', o: order++ })); }
function addAdj(h, F, pre, en) {
  ['m', 'f', 'n'].forEach(g => ['sg', 'pl'].forEach(num => { const a = F[g] && F[g][num]; if (a) a.forEach((f, i) => f && addCase(h, f, pre, CASES[i], num, g, en)); }));
}

/* ---------------- NOUNS ---------------- */
const DECL = n => n.t[0] === '3' ? '3rd declension' : n.t[0] === '2' ? '2nd declension' : '1st declension';
const caseEn = (c, w) => ({ nom: `the ${w}`, voc: `O ${w}!`, acc: `the ${w}`, gen: `of the ${w}`, dat: `to / for the ${w}` })[c];
const PL = w => ({ man: 'men', woman: 'women', child: 'children', life: 'lives', 'young man': 'young men', 'old man': 'old men' })[w] || (/(s|sh|ch|x)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
/* the stem: λογ- from λόγος; ἀνδρ- from ἀνδρός */
const NCUT = { '2m': 2, '2n': 2, '1h': 1, '1a': 1, '1s': 1, '1m': 2, '1ma': 2 };
function nounHead(n) {
  const T = GK.decline(n), sg = n.enS || head(n.en), pl = n.pl ? head(n.en) : n.enP || PL(sg);
  const h = headword({ lat: n.nom, dict: GK.nounDict(n), pos: 'noun', cls: `${n.t === 'x' ? 'irregular' : DECL(n)} noun, ${G_NAME[n.g]}`, en: n.en, tier: n.tier,
    note: n.pl ? 'Only found in the plural.' : n.proper ? 'A proper name.' : '' });
  ['sg', 'pl'].forEach(num => { if (T[num]) T[num].forEach((f, i) => addCase(h, f, '', CASES[i], num, '', caseEn(CASES[i], num === 'pl' ? pl : sg))); });
  h.table = { type: 'noun', T };
  const gen = n.gen || (T.sg ? T.sg[3] : T.pl[3]);
  const st = n.t === 'x' || n.t === '3' ? GK.noAccents(gen).normalize('NFC').replace(/(ος|ως|ους|ης|ας|εως|ων)$/, '') : GK.noAccents(n.nom).normalize('NFC').slice(0, -(n.pl ? 2 : NCUT[n.t] || 0) || undefined);
  if (n.t !== 'x' || n.gen) { h.stems = [st]; h.stemInfo = `stem: ${st}-`; }
  return h;
}
D.NOUNS.forEach(nounHead);

/* ---------------- ADJECTIVES ---------------- */
function adjHead(a) {
  const h = headword({ lat: a.lemma, dict: GK.adjDict(a), pos: 'adjective', cls: '2-1-2 adjective (like ' + (a.f === 'h' ? 'σοφός, -ή, -όν' : 'δίκαιος, -α, -ον') + ')', en: a.en, tier: a.tier });
  const F = GK.adjForms(a);
  addAdj(h, F, '', head(a.en));
  h.table = { type: 'adj', F };
  if (a.cmp) {
    const [c, s] = a.cmp, [ec, es] = a.en2 || ['', ''];
    addAdj(h, GK.adjForms({ lemma: c, f: 'a' }), 'comparative', ec);
    addAdj(h, GK.adjForms({ lemma: s, f: 'h' }), 'superlative', es + (es ? ', very ' + head(a.en) : ''));
    h.comp = [c, s];
  }
  const st = GK.noAccents(a.lemma).normalize('NFC').slice(0, -2);
  h.stems = [st].concat(h.comp ? h.comp.map(x => GK.noAccents(x).normalize('NFC').slice(0, -2)) : []);
  h.stemInfo = `stem: ${st}-`;
  return h;
}
D.ADJECTIVES.forEach(adjHead);

/* ---------------- VERBS ---------------- */
const PP = { write: 'written', hide: 'hidden', find: 'found', leave: 'left', send: 'sent', lead: 'led', say: 'said', have: 'had', hear: 'heard', 'set free': 'set free', 'look after': 'looked after', 'wait for': 'waited for', stop: 'stopped' };
const BEP = ['am', 'are', 'is', 'are', 'are', 'are'], BEW = ['was', 'were', 'was', 'were', 'were', 'were'];
const MID = { pres: ['ομαι', 'ῃ', 'εται', 'ομεθα', 'εσθε', 'ονται'], impf: ['ομην', 'ου', 'ετο', 'ομεθα', 'εσθε', 'οντο'] };
const first = (v, t) => { const F = GK.tenseForms(v, t); return F ? F[0] : null; };
function verbHead(v) {
  const parts = v.irr ? [] : [first(v, 'fut'), first(v, 'aor')].filter(Boolean);
  const h = headword({ lat: v.lemma, dict: [...new Set([v.lemma].concat(parts))].join(', '), pos: 'verb', cls: v.irr ? 'irregular verb' : v.aorOnly ? 'aorist (the aorist of ἔρχομαι, “I go”)' : (v.a && v.a[0] === 's' ? 'verb (strong aorist)' : v.a && v.a[0] === 'r' ? 'verb (root aorist)' : 'verb'),
    en: v.en.split(/,\s*/).map(m => /^I /.test(m) ? m : 'I ' + m.replace(/^be\b/, 'am')).join(', '), tier: v.tier,
    note: v.dat ? 'Takes the dative.' : v.inf ? 'Often followed by an infinitive.' : '' });
  LC.verbCells(v, ['pres', 'impf', 'fut', 'aor']).forEach(c => add(h, c.f, `${c.desc} indicative${v.irr ? '' : ' active'}`, c.en, { g: v.irr ? 'Indicative' : 'Indicative active', t: c.tense, p: c.p }));
  const imp = GK.imperatives(v);
  if (imp) { add(h, imp[0], 'present imperative, singular', `${v.e}! (to one person)`, { g: 'Imperative' }); add(h, imp[1], 'present imperative, plural', `${v.e}! (to more than one)`, { g: 'Imperative' }); }
  const inf = GK.presInf(v);
  if (inf && !v.aorOnly) add(h, inf, 'present infinitive', `to ${v.e}`, { g: 'Infinitive' });
  /* the present and imperfect middle and passive (GCSE) */
  if (!v.irr && !v.aorOnly) {
    const pp = PP[v.e] || GK.enTense(v.e, 'aor', 0, '');
    [['pres', v.p], ['impf', v.i]].forEach(([t, stem]) => { if (!stem) return; MID[t].forEach((x, p) => add(h, GK.recessive(stem + x), `${PERS[p]}, ${TN[t]} indicative middle or passive`, `${SUBJ[p]} ${t === 'pres' ? BEP[p] : BEW[p] + ' being'} ${pp} (passive)`, { g: 'Indicative middle or passive', t, p })); });
  }
  h.table = { type: 'verb' };
  if (!v.irr) {
    const nf = x => GK.noAccents(x).normalize('NFD').replace(/\u0304/g, '').normalize('NFC');
    const st = [], info = [];
    if (v.p) { st.push(nf(v.p)); info.push(`present stem ${nf(v.p)}-`); }
    if (v.i) st.push(nf(v.i));
    if (v.f) { st.push(nf(v.f)); info.push(`future stem ${nf(v.f)}-`); }
    if (v.a) { st.push(nf(v.a[1])); info.push(`aorist stem ${nf(v.a[1])}-`); }
    h.stems = st; h.stemInfo = info.join('; ');
  }
  return h;
}
D.VERBS.forEach(verbHead);

/* ---------------- THE ARTICLE, PRONOUNS AND NUMBERS ---------------- */
{ const h = headword({ lat: 'ὁ', dict: 'ὁ, ἡ, τό', pos: 'article', cls: 'the definite article', en: 'the', tier: 0, note: 'ὁ μέν … ὁ δέ …: “one man … another …”; ὁ δέ at the start of a sentence: “and he …”.' });
  const F = {}; ['m', 'f', 'n'].forEach(g => { F[g] = { sg: GK.ART[g].sg, pl: GK.ART[g].pl }; });
  addAdj(h, F, '', 'the'); h.table = { type: 'adj', F, noVoc: true }; }
const OTHER_EN = Object.fromEntries(D.OTHER.map(r => [r[0], r[1]]));
[['ego', 'ἐγώ', 'ἐγώ, ἐμοῦ (μου)', 'I, me; (plural) we, us', 'personal pronoun'], ['su', 'σύ', 'σύ, σοῦ', 'you (singular and plural)', 'personal pronoun'],
 ['autos', 'αὐτός', 'αὐτός, αὐτή, αὐτό', OTHER_EN['αὐτός, -ή, -ό'], 'pronoun'], ['tis', 'τίς;', 'τίς; τί;', 'who? what?', 'interrogative pronoun'], ['tis2', 'τις', 'τις, τι', OTHER_EN['τις, τι'], 'indefinite pronoun (enclitic)']].forEach(([k, lat, dict, en, cls]) => {
  const P = D.PRONOUNS[k];
  const h = headword({ lat, dict, pos: 'pronoun', cls, en, tier: 2, note: k === 'autos' ? 'In the nominative, or with the article in front of a noun, it means “-self”; ὁ αὐτός means “the same”. In the other cases on its own it means “him, her, it, them”.' : k === 'tis' ? 'It always has an acute accent on the first syllable.' : k === 'tis2' ? 'It never comes first, and usually has no accent of its own.' : '' });
  if (P.m) { const F = {}; ['m', 'f', 'n'].forEach(g => { const src = P[g] || P.m; F[g] = { sg: src.sg, pl: src.pl }; }); if (!P.f) F.f = F.m; addAdj(h, F, '', ''); h.table = { type: 'adj', F, noVoc: true }; }
  else { ['sg', 'pl'].forEach(num => P[num].forEach((f, i) => f && f.split(/,\s*/).forEach(x => addCase(h, x, '', CASES[i], num, '', P.en[num][i])))); h.table = { type: 'list' }; }
});
Object.entries(D.NUMBERS).forEach(([k, N]) => {
  const lat = N.m[0], h = headword({ lat, dict: [N.m[0], N.f[0], N.n[0]].filter((x, i, a) => a.indexOf(x) === i).join(', '), pos: 'number', cls: 'number (declines)', en: N.en, tier: 2 });
  const C4 = ['nom', 'acc', 'gen', 'dat'], num = k === 'heis' || k === 'oudeis' ? 'sg' : 'pl';
  ['m', 'f', 'n'].forEach(g => N[g].forEach((f, i) => addCase(h, f, '', C4[i], num, g, N.en)));
  const F = {}; ['m', 'f', 'n'].forEach(g => { F[g] = { [num]: [N[g][0], '', N[g][1], N[g][2], N[g][3]] }; });
  h.table = { type: 'adj', F, noVoc: true };
});

/* ---------------- WORDS THAT DO NOT CHANGE ---------------- */
const POS_NAME = { conj: 'conjunction', adv: 'adverb', prep: 'preposition', other: 'particle', pron: 'pronoun', art: 'article', num: 'number' };
D.OTHER.forEach(([gk, en, pos, tier, note]) => {
  if (pos === 'art' || pos === 'num' || (pos === 'pron' && !['οἱ μέν …, οἱ δέ …'].includes(gk))) return;   /* these are above, with all their forms */
  const forms = gk.split(/[,;…\s]+/).map(x => x.trim()).filter(x => x && !x.startsWith('-'));
  const name = pos === 'other' ? (gk.endsWith(';') ? 'question word' : 'particle') : POS_NAME[pos];
  const h = headword({ lat: gk, dict: gk, pos: name, cls: pos === 'prep' ? `preposition (${note.replace('+ ', '+ the ').replace('gen.', 'genitive').replace('acc.', 'accusative').replace('dat.', 'dative')})` : note === '2nd word' ? `${name} (never the first word: it comes second)` : `${name} (does not change)`, en, tier,
    note: gk === 'οὐ, οὐκ, οὐχ' ? 'οὐ before a consonant, οὐκ before a smooth breathing, οὐχ before a rough breathing.' : gk === 'ἐκ, ἐξ' ? 'ἐξ is used before a vowel.' : '' });
  [...new Set(forms)].forEach(f => add(h, f, pos === 'prep' ? `preposition ${note}` : name, en, { g: 'Forms' }));
  h.table = { type: 'list' };
});
/* GCSE words: only the dictionary form */
const HAVE = new Set(HEADS.map(h => key(h.lat)));
const GPOS = { noun: 'noun', verb: 'verb', adjective: 'adjective', adverb: 'adverb', conjunction: 'conjunction', preposition: 'preposition', pronoun: 'pronoun' };
D.GCSE_WORDS.forEach(([gk, en, pos]) => {
  if (HAVE.has(key(gk))) return;
  const h = headword({ lat: gk, dict: gk, pos: GPOS[pos] || pos, cls: `${GPOS[pos] || pos} (GCSE list)`, en, tier: 3, note: 'On the GCSE word list. The lookup only knows the dictionary form of this word, not its other forms.' });
  gk.replace(/[;?]/g, '').split(/,\s*/).filter(x => x && !x.startsWith('-')).forEach(f => add(h, f, 'dictionary form', en, { g: 'Forms' }));
  h.table = { type: 'list' };
});

/* ---------------- WORDS BEYOND THE SYLLABUS ----------------
   Added by a teacher on the λέξεις καιναί page (greek/verba-nova/). Published
   ones are in greek/shared/extra-words.js (root.EXTRA_WORDS_GREEK); a teacher's
   unpublished ones stay on her own device until she publishes them.
     noun       'λίθος, λίθου, ὁ'  (1st and 2nd declension nouns get all their forms;
                3rd declension nouns are found by the forms given)
     adjective  'σοφός, -ή, -όν' or 'δίκαιος, -α, -ον'
     verb       'λύω' or 'λύω, λύσω, ἔλυσα' (present, future and weak or strong aorist)
     anything else: the word as written                                       */
const EXTRA_KEY = 'lookup-extra-greek';
const nfc = x => String(x).normalize('NFC').trim();
const bareEnd = (w, e) => GK.bare(w).endsWith(e);
function extraHead(x) {
  const P = nfc(x.dict).replace(/[.;]$/, '').split(/\s*,\s*/).filter(Boolean), en = String(x.en || '').trim(), pos = (x.pos || '').toLowerCase();
  if (!P.length || !en) throw new Error('Give the word and its meaning.');
  let h;
  if (pos === 'noun') {
    const [nom, gen, art] = P, g = art === 'ὁ' ? 'm' : art === 'ἡ' ? 'f' : art === 'τό' ? 'n' : null;
    if (!gen || !g) throw new Error('For a noun, give the nominative, genitive and article, e.g. “λίθος, λίθου, ὁ”.');
    let t = null;
    if (bareEnd(nom, 'ον') && bareEnd(gen, 'ου')) t = '2n';
    else if (bareEnd(nom, 'οσ') && bareEnd(gen, 'ου')) t = '2m';
    else if (bareEnd(nom, 'η') && bareEnd(gen, 'ησ')) t = '1h';
    else if (bareEnd(nom, 'α') && bareEnd(gen, 'ασ')) t = '1a';
    else if (bareEnd(nom, 'α') && bareEnd(gen, 'ησ')) t = '1s';
    else if (bareEnd(nom, 'ησ') && bareEnd(gen, 'ου')) t = '1m';
    else if (bareEnd(nom, 'ασ') && bareEnd(gen, 'ου')) t = '1ma';
    if (t) h = nounHead({ nom, t, g, en, tier: 9 });
    else {   /* 3rd declension: only the forms given */
      h = headword({ lat: nom, dict: `${nom}, ${gen}, ${art}`, pos: 'noun', cls: `3rd declension noun, ${G_NAME[g]}`, en, tier: 9, note: 'Only the nominative and genitive singular are known for this word.' });
      addCase(h, nom, '', 'nom', 'sg', '', 'the ' + head(en)); addCase(h, gen, '', 'gen', 'sg', '', 'of the ' + head(en));
      const st = GK.noAccents(gen).normalize('NFC').replace(/(ος|ως|ους)$/, ''); h.stems = [st]; h.stemInfo = `stem: ${st}-`; h.table = { type: 'list' };
    }
  } else if (pos === 'adjective') {
    const f = P[1] && GK.bare(P[1]).endsWith('η') ? 'h' : 'a';
    if (!bareEnd(P[0], 'οσ')) throw new Error('Only adjectives like σοφός, -ή, -όν or δίκαιος, -α, -ον can be added.');
    h = adjHead({ lemma: P[0], f, en, tier: 9 });
  } else if (pos === 'verb') {
    const [lemma, fut, aor] = P, strip = w => GK.noAccents(w).normalize('NFC');
    if (!bareEnd(lemma, 'ω')) throw new Error('Only verbs ending in -ω can be added (λύω, λύσω, ἔλυσα).');
    const p = strip(lemma).slice(0, -1);
    const v = { lemma, p, i: /^[βγδζθκλμνξπρστφχψ]/.test(GK.bare(p)) ? 'ἐ' + p : '', f: fut ? strip(fut).slice(0, -1) : '', a: aor ? (bareEnd(aor, 'ον') ? ['s', strip(aor).slice(0, -2)] : ['w', strip(aor).slice(0, -1)]) : null,
      en: en.replace(/^I /, ''), e: head(en.replace(/^I /, '')), tier: 9 };
    h = verbHead(v);
  } else {
    h = headword({ lat: nfc(x.dict), dict: nfc(x.dict), pos: pos || 'word', cls: `${pos || 'word'} (does not change)`, en, tier: 9 });
    P.forEach(f => add(h, f, pos || 'word', en, { g: 'Forms' })); h.table = { type: 'list' };
  }
  h.beyond = true; if (x.note) h.note = (h.note ? h.note + ' ' : '') + x.note;
  return h;
}
const EXTRA_ERRORS = [];
(function loadExtras() {
  const list = (root.EXTRA_WORDS_GREEK || []).map(x => Object.assign({}, x, { draft: false }));
  try { (JSON.parse(root.localStorage && root.localStorage.getItem(EXTRA_KEY) || '[]') || []).forEach(x => list.push(Object.assign({}, x, { draft: true }))); } catch (e) {}
  list.forEach(x => { try { const h = extraHead(x); h.draft = x.draft; } catch (e) { EXTRA_ERRORS.push([x, e.message]); } });
})();

/* ---------------- merge the case forms ---------------- */
const G_ORDER = ['m', 'f', 'n'];
(function merge() {
  const by = new Map();
  RAW.forEach(r => { const k = r.h.id + '|' + r.f.normalize('NFC') + '|' + r.pre; if (!by.has(k)) by.set(k, []); by.get(k).push(r); });
  by.forEach(rows => {
    const h = rows[0].h, f = rows[0].f, pre = rows[0].pre, cell = new Map();
    rows.forEach(r => { const k = r.num + '|' + r.c; if (!cell.has(k)) cell.set(k, { num: r.num, c: r.c, gs: [], en: r.en }); const x = cell.get(k); if (!x.gs.includes(r.g)) x.gs.push(r.g); });
    const groups = new Map();
    [...cell.values()].forEach(x => { x.gs.sort((a, b) => G_ORDER.indexOf(a) - G_ORDER.indexOf(b)); const k = x.num + '|' + x.gs.join(); if (!groups.has(k)) groups.set(k, { num: x.num, gs: x.gs, cs: [], ens: [] }); const g = groups.get(k); g.cs.push(x.c); if (x.en && !g.ens.includes(x.en)) g.ens.push(x.en); });
    [...groups.values()].sort((a, b) => (a.num === b.num ? 0 : a.num === 'sg' ? -1 : 1) || CASES.indexOf(a.cs[0]) - CASES.indexOf(b.cs[0])).forEach(g => {
      g.cs.sort((a, b) => CASES.indexOf(a) - CASES.indexOf(b));
      const gl = !g.gs.length || g.gs[0] === '' ? '' : g.gs.length === 3 ? 'all genders' : orList(g.gs.map(x => G_NAME[x]));
      add(h, f, `${pre ? pre + ', ' : ''}${orList(g.cs.map(c => CASE_NAME[c]))} ${NUM_NAME[g.num]}${gl ? ', ' + gl : ''}`, g.ens.join('; '), { g: pre || 'Forms' });
    });
  });
})();

/* ---------------- English derivatives ---------------- */
const DER = {};
D.DERIVATIVES.forEach(d => { DER[d.gk] = (DER[d.gk] || []).concat(d.words); });
if (root.Deriv && root.Deriv.allEntries) root.Deriv.allEntries().forEach(e => { DER[e.key] = [...new Set((DER[e.key] || []).concat(e.words))]; });
HEADS.forEach(h => { h.words = h.beyond ? [] : DER[h.lat] || []; h.level = h.beyond ? 'Beyond the syllabus' : TIER_NAME[h.tier] || ''; });

/* ---------------- looking up ---------------- */
const POS_ORDER = ['verb', 'noun', 'adjective', 'article', 'pronoun', 'number', 'adverb', 'preposition', 'conjunction', 'particle', 'question word'];
const sameAccents = (a, b) => String(a).normalize('NFC') === String(b).normalize('NFC');
function hitsFor(keys, typed) {
  const by = new Map();
  keys.forEach(k => (INDEX.get(k) || []).forEach(e => { if (!by.has(e.h)) by.set(e.h, { h: e.h, parses: [], exact: false }); const b = by.get(e.h); if (sameAccents(e.f, typed)) b.exact = true; if (!b.parses.some(x => x.p === e.p && x.f === e.f)) b.parses.push({ p: e.p, en: e.en, f: e.f, o: e.o, exact: sameAccents(e.f, typed) }); }));
  let hits = [...by.values()];
  /* if the word was typed with its accents, the forms that match them exactly come first */
  hits.forEach(b => { if (hits.some(x => x.exact) && b.parses.some(p => p.exact)) b.parses = b.parses.filter(p => p.exact); b.parses.sort((x, y) => x.o - y.o); });
  return hits.sort((a, b) => (b.exact - a.exact) || (a.h.tier - b.h.tier) || POS_ORDER.indexOf(a.h.pos) - POS_ORDER.indexOf(b.h.pos));
}
function keysFor(w) {
  if (isGreek(w)) { const k = key(w); return INDEX.has(k) ? [k] : []; }
  const lk = GK.latinish(w); return LATIDX.has(lk) ? [...LATIDX.get(lk)] : [];
}
function dist1(a, b) {
  if (a.length === b.length) { const d = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i); return d.length === 1 || (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]); }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  for (let i = 0; i < l.length; i++) if (l.slice(0, i) + l.slice(i + 1) === s) return true;
  return false;
}
function near(w) {
  const k = isGreek(w) ? key(w) : null, lk = isGreek(w) ? null : GK.latinish(w);
  if ((k || lk).length < 3) return [];
  const out = [];
  if (k) INDEX.forEach((v, x) => { if (Math.abs(x.length - k.length) <= 1 && dist1(x, k)) out.push(v[0].f); });
  else LATIDX.forEach((ks, x) => { if (Math.abs(x.length - lk.length) <= 1 && dist1(x, lk)) ks.forEach(kk => out.push(INDEX.get(kk)[0].f)); });
  return [...new Set(out)].slice(0, 8);
}
function lookWord(input) {
  const w = input.trim(), ks = keysFor(w);
  const res = { input: w, key: ks[0] || '', hits: hitsFor(ks, w), enclitic: null, near: [] };
  if (!res.hits.length) res.near = near(w);
  return res;
}
function lookup(text) {
  const t = String(text || '').trim(); if (!t) return { words: [] };
  const ws = t.split(/[\s,.;:!?·“”"'()\[\]’]+/).filter(Boolean);
  return { words: ws.map(lookWord) };
}
function english(text) {
  const w = String(text || '').toLowerCase().replace(/[^a-z' -]/g, '').trim(); if (!w) return [];
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exact = new RegExp(`(^|[^a-z])(I |to )?${esc}($|[^a-z])`), loose = new RegExp(`(^|[^a-z])${esc}`);
  const score = h => { const en = h.en.toLowerCase(); const f = en.split(/[,;]/)[0].replace(/^i /, '').trim(); return f === w ? 0 : exact.test(en) ? 1 : loose.test(en) ? 2 : 9; };
  return HEADS.map(h => [h, score(h)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].tier - b[0].tier).map(x => x[0]).slice(0, 30);
}

/* ---------------- full tables ---------------- */
const TORDER = ['pres', 'impf', 'fut', 'aor'], P_SHORT = ['1st sg.', '2nd sg.', '3rd sg.', '1st pl.', '2nd pl.', '3rd pl.'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function grid(title, list) {
  const ts = TORDER.filter(t => list.some(x => x.t === t)); if (!ts.length) return null;
  return { title, rows: P_SHORT, cols: ts.map(t => cap(TN[t])), cells: P_SHORT.map((_, p) => ts.map(t => list.filter(x => x.t === t && x.p === p).map(x => x.f).join(' / '))) };
}
function table(h) {
  const T = h.table || { type: 'list' }, out = [];
  const rows = T.noVoc ? CASES.filter(c => c !== 'voc') : CASES;
  if (T.type === 'noun') {
    const cols = ['sg', 'pl'].filter(n => T.T[n]);
    out.push({ title: 'All the forms', rows: rows.map(c => cap(CASE_NAME[c])), cols: cols.map(n => cap(NUM_NAME[n])), cells: rows.map(c => cols.map(n => T.T[n][CASES.indexOf(c)])) });
  } else if (T.type === 'adj') {
    ['sg', 'pl'].forEach(n => { if (!['m', 'f', 'n'].some(g => T.F[g] && T.F[g][n])) return;
      out.push({ title: cap(NUM_NAME[n]), rows: rows.map(c => cap(CASE_NAME[c])), cols: ['Masculine', 'Feminine', 'Neuter'], cells: rows.map(c => G_ORDER.map(g => ((T.F[g] || {})[n] || [])[CASES.indexOf(c)] || '')) }); });
    if (h.comp) out.push({ title: 'Comparison', items: [[h.comp[0], 'comparative', ''], [h.comp[1], 'superlative', '']] });
  } else if (T.type === 'verb') {
    ['Indicative active', 'Indicative', 'Indicative middle or passive'].forEach(g => { const s = grid(g, h.forms.filter(x => x.group.g === g).map(x => ({ t: x.group.t, p: x.group.p, f: x.f }))); if (s) out.push(s); });
    ['Imperative', 'Infinitive'].forEach(g => { const it = h.forms.filter(x => x.group.g === g).map(x => [x.f, x.p, x.en]); if (it.length) out.push({ title: g, items: it }); });
  } else {
    const it = h.forms.map(x => [x.f, x.p, x.en]); if (it.length) out.push({ title: 'All the forms', items: it });
  }
  return out;
}

/* stem and ending of a form, matched on the letters alone (accents move about):
   ['λόγ', 'ους', ''] for λόγους with the stem λογ */
function split(h, f) {
  const [w, ...rest] = String(f).split(' '), tail = rest.length ? ' ' + rest.join(' ') : '';
  const bw = GK.bare(w), st = (h.stems || []).map(x => GK.bare(x)).filter(x => x && bw.startsWith(x) && bw.length > x.length).sort((a, b) => b.length - a.length)[0];
  if (!st) return null;
  /* walk the decomposed form, counting letters, and cut after the stem's last letter (keeping its marks) */
  const d = w.normalize('NFD'); let n = 0, i = 0;
  for (; i < d.length; i++) { if (!/[\u0300-\u036f\u0345]/.test(d[i])) { if (n === st.length) break; n++; } }
  return [d.slice(0, i).normalize('NFC'), d.slice(i).normalize('NFC'), tail];
}
root.GL = { split, extraHead, EXTRA_KEY, EXTRA_ERRORS,  lookup, english, table, key, headwords: HEADS, INDEX, TIER_NAME };
})(typeof window !== 'undefined' ? window : globalThis);
