/* =====================================================================
   WORD LOOKUP (Latin): type any form of a word and see every way it could
   be parsed, the dictionary word it comes from and what it means, rather
   like Whitaker's Words, but only for the words on the site's lists
   (Year 5 to GCSE). Needs latin-data.js and latin-core.js loaded first.

   Every form of every word is made with the same morphology the games use
   (latin-core.js), so the lookup and the games always agree.

     LL.lookup(text)     -> { words: [{ input, key, hits, enclitic, near }] }
                            hits: [{ h: headword, parses: [{ p, en }] }]
     LL.english(text)    -> headwords whose meaning contains the English word
     LL.table(h)         -> every form of a headword, grouped for display
     LL.headwords        -> all headwords
   A headword: { id, lat, dict, pos, cls, en, tier, note, words (English derivatives) }
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, K = LC.kit, D = LC.D;

/* the key a form is filed under: no macrons or accents, i for j, u for v, lower case */
const key = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/j/g, 'i').replace(/v/g, 'u').replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();

const TIER_NAME = { 0: 'Year 5', 2: 'CE Level 1', 3: 'CE Level 2', 4: 'CE Level 3', 5: 'Scholarship', 6: 'GCSE' };
const CASES = K.CASES, CASE_NAME = K.CASE_NAME, CASE_ORDER = K.CASE_ORDER;
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const G_NAME = { m: 'masculine', f: 'feminine', n: 'neuter' };
const ORD = ['', '1st', '2nd', '3rd', '4th', '5th'];
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
const head = en => String(en).split(',')[0].trim();
const PERS = K.PERS, SUBJ = K.SUBJ;
/* English verb forms, with a few irregular pasts latin-core.js does not need */
const EN_FIX = { bring: ['brought', 'brought'], prefer: ['preferred', 'preferred'], begin: ['began', 'begun'], offer: ['offered', 'offered'], dare: ['dared', 'dared'] };
function enV(base) {
  const e = K.enVerb(base), w = base.split(' ')[0], tail = base.slice(w.length);
  if (EN_FIX[w]) { e.past = EN_FIX[w][0] + tail; e.pp = EN_FIX[w][1] + tail; }
  if (w === 'prefer') e.ing = 'preferring' + tail;
  return e;
}
const TN = Object.assign({}, K.TENSE_NAME, { futp: 'future perfect' });
const enT = (e, t, voice, p) => t === 'futp' ? `${SUBJ[p]} will have ${voice === 'pass' ? 'been ' : ''}${e.pp}` : K.enTense(e, t, voice, p);

/* ---------------- the index ---------------- */
const INDEX = new Map();            /* key -> [{ h, f, p, en, o }] */
const HEADS = [];
const RAW = [];                     /* case-bearing forms, merged at the end: { h, f, pre, c, num, g, en, o } */
let order = 0;
function headword(o) { o.id = HEADS.length; o.forms = []; HEADS.push(o); return o; }
function add(h, f, p, en, group) {
  if (!f) return;
  String(f).split(' / ').forEach(form => {
    const k = key(form); if (!k) return;
    const e = { h, f: form, p, en: en || '', o: order++ };
    if (!INDEX.has(k)) INDEX.set(k, []);
    INDEX.get(k).push(e);
    if (group) h.forms.push({ f: form, p, en: en || '', group });
  });
}
/* a form with a case: nouns, adjectives, pronouns, participles */
function addCase(h, f, pre, c, num, g, en) { if (f) RAW.push({ h, f, pre: pre || '', c, num, g: g || '', en: en || '', o: order++ }); }

/* ---------------- declension helpers ---------------- */
/* forms in the order nom, acc, gen, dat, abl, voc (as latin-core.js) */
const d212 = (s, voc) => ({
  m: { sg: [s + 'us', s + 'um', s + 'i', s + 'o', s + 'o', voc || s + 'e'], pl: [s + 'i', s + 'os', s + 'orum', s + 'is', s + 'is', s + 'i'] },
  f: { sg: [s + 'a', s + 'am', s + 'ae', s + 'ae', s + 'a', s + 'a'], pl: [s + 'ae', s + 'as', s + 'arum', s + 'is', s + 'is', s + 'ae'] },
  n: { sg: [s + 'um', s + 'um', s + 'i', s + 'o', s + 'o', s + 'um'], pl: [s + 'a', s + 'a', s + 'orum', s + 'is', s + 'is', s + 'a'] } });
/* nullus, solus, totus, unus, alius, alter: genitive -ius, dative -i in the singular */
function dPron(s, mNom, nNom, gen) {
  const F = d212(s);
  F.m.sg[0] = mNom || s + 'us'; F.m.sg[5] = F.m.sg[0];
  if (nNom) { F.n.sg[0] = F.n.sg[1] = F.n.sg[5] = nNom; }
  ['m', 'f', 'n'].forEach(g => { F[g].sg[2] = gen || s + 'ius'; F[g].sg[3] = s + 'i'; });
  return F;
}
/* comparatives: altior, altius */
function dComp(c) {
  const s = c.slice(0, -2);
  const mf = { sg: [c, s + 'orem', s + 'oris', s + 'ori', s + 'ore', c], pl: [s + 'ores', s + 'ores', s + 'orum', s + 'oribus', s + 'oribus', s + 'ores'] };
  return { m: mf, f: mf, n: { sg: [s + 'us', s + 'us', s + 'oris', s + 'ori', s + 'ore', s + 'us'], pl: [s + 'ora', s + 'ora', s + 'orum', s + 'oribus', s + 'oribus', s + 'ora'] } };
}
/* present participles: amans, amantis */
function dPres(nom, st) {
  const mf = { sg: [nom, st + 'em', st + 'is', st + 'i', st + 'e', nom], pl: [st + 'es', st + 'es', st + 'ium', st + 'ibus', st + 'ibus', st + 'es'] };
  return { m: mf, f: mf, n: { sg: [nom, nom, st + 'is', st + 'i', st + 'e', nom], pl: [st + 'ia', st + 'ia', st + 'ium', st + 'ibus', st + 'ibus', st + 'ia'] } };
}
function addAdj(h, F, pre, en) {
  ['m', 'f', 'n'].forEach(g => ['sg', 'pl'].forEach(num => { const a = F[g] && F[g][num]; if (a) a.forEach((f, i) => addCase(h, f, pre, CASES[i], num, g, en)); }));
}

/* ---------------- NOUNS ---------------- */
const DECL_NAME = { 1: '1st declension', 2: '2nd declension', 3: '3rd declension', 4: '4th declension', 5: '5th declension' };
const caseEn = (c, w) => ({ nom: `the ${w}`, voc: `O ${w}!`, acc: `the ${w}`, gen: `of the ${w}`, dat: `to / for the ${w}`, abl: `by / with / from the ${w}` })[c];
/* the stem a noun's endings are added to: reg- from regis */
const nounStem = n => n.gen.replace(/(arum|orum|ium|um|ae|ei|is|us|i)$/, '');
function nounHead(n) {
  const plOnly = n.flags.includes('pl');
  const h = headword({ lat: n.nom, dict: `${n.nom}, ${n.gen}, ${n.g}.`, pos: 'noun', cls: `${DECL_NAME[n.decl]} noun, ${G_NAME[n.g]}` + (n.nom === 'domus' ? ' (some forms from the 2nd declension)' : ''),
    en: n.en, tier: n.tier, note: plOnly ? 'Only found in the plural.' : n.nom === 'domus' ? 'domi means “at home”; domum “(to) home”; domo “from home”.' : '' });
  const T = LC.decline(n);
  ['sg', 'pl'].forEach(num => { if (T[num]) T[num].forEach((f, i) => addCase(h, f, '', CASES[i], num, '', caseEn(CASES[i], num === 'pl' ? K.enPlural(n) : n.en))); });
  h.table = { type: 'noun', T };
  h.stems = [nounStem(n)]; h.stemInfo = `stem: ${h.stems[0]}-`;
  return h;
}
D.NOUNS.forEach(nounHead);

/* ---------------- ADJECTIVES (and comparison) ---------------- */
const COMP = Object.fromEntries(D.COMPARISON.map(r => [r[0], r]));
function adjHead(a) {
  const h = headword({ lat: a.lemma, dict: a.dict.split(' ').join(', '), pos: 'adjective', cls: a.type === 12 ? '2-1-2 adjective (like bonus)' : '3rd declension adjective', en: a.en, tier: a.tier,
    note: a.lemma === 'ceteri' ? 'Only found in the plural.' : '' });
  const F = LC.adjForms(a);
  addAdj(h, F, '', head(a.en));
  h.table = { type: 'adj', F };
  const C = COMP[a.lemma];
  if (C) {
    const [, comp, sup, , enC, enS] = C;
    if (comp === 'plus') {
      addCase(h, 'plus', 'comparative', 'nom', 'sg', 'n', 'more'); addCase(h, 'plus', 'comparative', 'acc', 'sg', 'n', 'more'); addCase(h, 'pluris', 'comparative', 'gen', 'sg', 'n', 'of more');
      addAdj(h, { m: { pl: ['plures', 'plures', 'plurium', 'pluribus', 'pluribus', 'plures'] }, f: { pl: ['plures', 'plures', 'plurium', 'pluribus', 'pluribus', 'plures'] }, n: { pl: ['plura', 'plura', 'plurium', 'pluribus', 'pluribus', 'plura'] } }, 'comparative', 'more');
    } else addAdj(h, dComp(comp), 'comparative', enC);
    addAdj(h, d212(sup.slice(0, -2)), 'superlative', enS === 'very tired' ? enS : `${enS}, very ${head(a.en)}`);
    h.comp = [comp, sup];
  }
  const st = F.m.sg ? F.m.sg[2].replace(/is$|i$/, '') : F.m.pl[2].replace(/orum$/, '');
  h.stems = [st].concat(h.comp && h.comp[0] !== 'plus' ? [h.comp[0], h.comp[0].slice(0, -2), h.comp[1].slice(0, -2)] : []);
  h.stemInfo = `stem: ${st}-` + (h.comp && h.comp[0] !== 'plus' ? `; comparative ${h.comp[0]}-, superlative ${h.comp[1].slice(0, -2)}-` : '');
  return h;
}
K.ADJ.forEach(adjHead);

/* ---------------- VERBS ---------------- */
const CONJ_NAME = { 1: '1st conjugation', 2: '2nd conjugation', 3: '3rd conjugation', 4: '4th conjugation', 5: 'mixed conjugation (like capio)' };
const ALL_T = ['pres', 'impf', 'fut', 'perf', 'plup'];
const perfE = ['i', 'isti', 'it', 'imus', 'istis', 'erunt'], plupE = ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'], futpE = ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erint'];
/* amatus est -> amata est, amatum est; amati sunt -> amatae sunt, amata sunt */
function genderVariants(f) {
  let m = /^(\S+)us (\S+)$/.exec(f); if (m) return [[m[1] + 'a ' + m[2], 'feminine'], [m[1] + 'um ' + m[2], 'neuter']];
  m = /^(\S+)i (\S+)$/.exec(f); if (m) return [[m[1] + 'ae ' + m[2], 'feminine'], [m[1] + 'a ' + m[2], 'neuter']];
  return [];
}
function addFinite(h, f, p, en, group) {
  add(h, f, p, en, group);
  genderVariants(f).forEach(([g, gn]) => add(h, g, `${p} (${gn})`, en));
}
const presPasPl = v => v.conj === 1 || v.conj === 2 ? v.stem + 'mini' : v.stem + 'imini';
function verbForms(h, v, opts) {
  opts = opts || {};
  const e = v.e, noEn = opts.noEn;
  const en = x => noEn ? '' : x;
  LC.verbCells(v, { tenses: opts.tenses || ALL_T, pass: !v.dep && !v.irr ? v.t : true, showVoice: !v.dep }).forEach(c => {
    const grp = (v.dep ? 'Indicative' : c.voice === 'pass' ? 'Indicative passive' : 'Indicative active');
    addFinite(h, c.f, c.desc, en(c.en), { g: grp, t: c.tense, p: c.p });
  });
  /* the future perfect (not on the CE syllabus, but found in real Latin) */
  const tenses = opts.tenses || ALL_T;
  if (tenses.includes('perf')) {
    if (v.perf && !v.dep) futpE.forEach((x, p) => add(h, v.perf + x, `${PERS[p]}, future perfect indicative active`, en(enT(e, 'futp', 'act', p)), { g: 'Indicative active', t: 'futp', p }));
    if (v.ppp && (v.t || v.dep)) K.SUM.fut.forEach((x, p) => addFinite(h, (p < 3 ? v.ppp : v.ppp.slice(0, -2) + 'i') + ' ' + x, `${PERS[p]}, future perfect indicative ${v.dep ? '(deponent)' : 'passive'}`, en(enT(e, 'futp', v.dep ? 'act' : 'pass', p)), { g: v.dep ? 'Indicative' : 'Indicative passive', t: 'futp', p }));
  }
  /* a verb with no perfect stem (soleo, audeo, gaudeo) has no perfect or pluperfect subjunctive active */
  ['pres', 'impf', 'perf', 'plup'].forEach(t => K.subjCells(v, t).forEach(c => { if (!/\bnull|undefined/.test(c.f)) addFinite(h, c.f, c.desc, '', { g: 'Subjunctive', t }); }));
  if (v.dep) {   /* the present and perfect subjunctive of deponents (GCSE) */
    K.PAS.forEach((x, p) => add(h, K.presSubjStem(v) + x, `${PERS[p]}, present subjunctive (deponent)`, '', { g: 'Subjunctive', t: 'pres' }));
    K.SUM_PRES_SUBJ.forEach((x, p) => addFinite(h, (p < 3 ? v.ppp : v.ppp.slice(0, -2) + 'i') + ' ' + x, `${PERS[p]}, perfect subjunctive (deponent)`, '', { g: 'Subjunctive', t: 'perf' }));
  }
  const imp = v.dep ? [v.stem + (v.conj === 1 ? 're' : 'ere'), presPasPl(v)] : K.imperatives(v);
  if (imp) { add(h, imp[0], 'imperative singular', en(`${e.base}! (to one person)`), { g: 'Imperative' }); add(h, imp[1], 'imperative plural', en(`${e.base}! (to more than one)`), { g: 'Imperative' }); }
  const inf = [];
  if (v.dep) {
    inf.push([v.inf, 'present infinitive (deponent)', `to ${e.base}`], [v.ppp + ' esse', 'perfect infinitive (deponent)', `to have ${e.pp}`]);
    if (v.fap) inf.push([v.fap + ' esse', 'future infinitive', `to be about to ${e.base}`]);
  } else {
    inf.push([v.inf, 'present infinitive active', `to ${e.base}`]);
    if (v.t) inf.push([K.infPas(v), 'present infinitive passive', `to be ${e.pp}`]);
    if (v.perf) inf.push([v.perf + 'isse', 'perfect infinitive active', `to have ${e.pp}`]);
    if (v.t && v.ppp) inf.push([v.ppp + ' esse', 'perfect infinitive passive', `to have been ${e.pp}`]);
    if (v.fap) inf.push([v.fap + ' esse', 'future infinitive active', `to be about to ${e.base}`]);
  }
  inf.forEach(([f, p, x]) => add(h, f, p, en(x), { g: 'Infinitives' }));
  /* participles, gerundive and gerund */
  const ps = K.presPartStem(v);
  addAdj(h, dPres(K.presPart(v), ps), 'present participle', en(e.ing));
  h.parts = [[K.presPart(v), `${ps}is`, 'present participle', e.ing]];
  if (v.ppp) {
    const b = v.ppp.slice(0, -2), pen = v.dep ? `having ${e.pp}` : `(having been) ${e.pp}`;
    addAdj(h, d212(b), v.dep ? 'perfect participle (deponent)' : 'perfect passive participle', en(pen));
    h.parts.push([v.ppp, '', v.dep ? 'perfect participle' : 'perfect passive participle', pen]);
  }
  if (v.fap) { addAdj(h, d212(v.fap.slice(0, -2)), 'future participle', en(`about to ${e.base}`)); h.parts.push([v.fap, '', 'future participle', `about to ${e.base}`]); }
  const ger = v.conj <= 2 ? v.stem + 'nd' : v.conj === 4 ? v.stem + 'end' : v.conj === 5 ? v.stem + 'iend' : v.stem + 'end';
  if (v.t || v.dep) { addAdj(h, d212(ger), 'gerundive', en(`to be ${e.pp}, needing to be ${e.pp}`)); h.parts.push([ger + 'us', '', 'gerundive', `to be ${e.pp}`]); }
  [['acc', 'um'], ['gen', 'i'], ['dat', 'o'], ['abl', 'o']].forEach(([c, x]) => add(h, ger + x, `gerund, ${CASE_NAME[c]}`, en(c === 'acc' ? `${e.ing} (after ad: in order to ${e.base})` : c === 'gen' ? `of ${e.ing}` : `by ${e.ing}`)));
}
function ppLine(v) { return `${v.lemma}, ${v.inf}, ${v.perf ? v.perf + 'i' : '—'}, ${v.sup || '—'}`; }
/* the stems of a verb, for colouring and for the card: ama- (and am-), amav-, amat- */
function verbStems(h, v) {
  const st = [v.stem]; if (v.conj === 1) st.push(v.stem.slice(0, -1));
  const info = [`present stem ${v.stem}-`];
  if (v.perf && !v.dep) { st.push(v.perf); info.push(`perfect stem ${v.perf}-`); }
  if (v.ppp) { st.push(v.ppp.slice(0, -2)); info.push(`${v.dep ? 'participle' : 'supine'} stem ${v.ppp.slice(0, -2)}-`); }
  if (v.fap) st.push(v.fap.slice(0, -2));
  h.stems = st; h.stemInfo = info.join('; ');
}
const VERB_H = {};
function verbHead(v) {
  const h = v.dep
    ? headword({ lat: v.lemma, dict: `${v.lemma}, ${v.inf}, ${v.ppp} sum`, pos: 'verb', cls: `${CONJ_NAME[v.conj]}, deponent`, en: v.gl, tier: v.tier, note: 'Deponent: passive in form but active in meaning.' })
    : headword({ lat: v.lemma, dict: ppLine(v), pos: 'verb', cls: CONJ_NAME[v.conj], en: v.gl, tier: v.tier, note: v.t ? '' : v.sup ? 'Not usually found in the passive.' : '' });
  verbForms(h, v); h.table = { type: 'verb', v }; verbStems(h, v);
  if (!v.dep) VERB_H[v.lemma] = h;
  return h;
}
D.VERBS.forEach(verbHead);
D.DEPONENTS.forEach(verbHead);

/* ---------------- IRREGULAR VERBS ---------------- */
const ACTE = ['m', 's', 't', 'mus', 'tis', 'nt'];
const pers = (base, ends) => ends.map(x => base + x);
const bePast = ['was', 'were', 'was', 'were', 'were', 'were'], bePres = ['am', 'are', 'is', 'are', 'are', 'are'], have = ['have', 'have', 'has', 'have', 'have', 'have'];
/* English for "be" with a tail ("be away", "be able"): sum's own pattern */
const beEn = tail => (t, p) => ({ pres: `${SUBJ[p]} ${bePres[p]}${tail}`, impf: `${SUBJ[p]} ${bePast[p]}${tail}`, fut: `${SUBJ[p]} will be${tail}`, futp: `${SUBJ[p]} will have been${tail}`, perf: `${SUBJ[p]} ${have[p]} been${tail}`, plup: `${SUBJ[p]} had been${tail}` })[t];
/* add a full irregular verb from a description of its forms */
function irregular(spec) {
  const h = headword({ lat: spec.lemma, dict: spec.dict, pos: 'verb', cls: spec.cls || 'irregular verb', en: spec.en, tier: spec.tier, note: spec.note || '' });
  const e = enV(spec.base || 'be');
  const enF = (t, p) => (spec.english && spec.english(t, p)) || enT(e, t, 'act', p);
  spec.t = Object.assign({}, spec.t);
  if (spec.t.plup && !spec.t.futp) spec.t.futp = spec.t.plup.map((f, p) => f.replace(/eram$|eras$|erat$|eramus$|eratis$|erant$/, futpE[p]));
  Object.entries(spec.t).forEach(([t, forms]) => forms.forEach((f, p) => f && add(h, f, `${PERS[p]}, ${TN[t]} indicative${spec.pas ? ' active' : ''}`, enF(t, p), { g: spec.pas ? 'Indicative active' : 'Indicative', t, p })));
  if (spec.pas) Object.entries(spec.pas).forEach(([t, forms]) => forms.forEach((f, p) => addFinite(h, f, `${PERS[p]}, ${TN[t]} indicative passive`, enT(e, t, 'pass', p), { g: 'Indicative passive', t, p })));
  Object.entries(spec.subj || {}).forEach(([t, forms]) => forms.forEach((f, p) => addFinite(h, f, `${PERS[p]}, ${TN[t.replace(/P$/, '')]} subjunctive${t.endsWith('P') ? ' passive' : spec.pas ? ' active' : ''}`, '', { g: 'Subjunctive', t })));
  (spec.inf || []).forEach(([f, p, x]) => add(h, f, p, x, { g: 'Infinitives' }));
  (spec.imp || []).forEach(([f, p, x]) => add(h, f, p, x, { g: 'Imperative' }));
  (spec.part || []).forEach(([nom, stem, p, x]) => { if (stem) addAdj(h, dPres(nom, stem), p, x); else addAdj(h, d212(nom.slice(0, -2)), p, x); });
  h.table = { type: 'irr' };
  if (spec.stems) h.stems = spec.stems;
  return h;
}
const I = LC.IRR;
const perfSubjE = K.PERF_SUBJ, plupSubjE = ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'];
/* the sum family: prefix + sum, with the perfect stem given */
function sumFamily(pre, perfStem, lemma, dict, en, tail, tier, cls) {
  const P = f => pre + f;
  return irregular({ lemma, dict, en, tier, cls, english: beEn(tail),
    t: { pres: I.sum.t.pres.map(P), impf: I.sum.t.impf.map(P), fut: I.sum.t.fut.map(P), perf: pers(perfStem, perfE), plup: pers(perfStem, plupE) },
    subj: { pres: K.SUM_PRES_SUBJ.map(P), impf: I.sum.subj.map(P), perf: pers(perfStem, perfSubjE), plup: pers(perfStem, plupSubjE) },
    inf: [[P('esse'), 'present infinitive', `to be${tail}`], [perfStem + 'isse', 'perfect infinitive', `to have been${tail}`]],
    imp: pre ? [] : [['es', 'imperative singular', 'be!'], ['este', 'imperative plural', 'be!']],
    part: pre === '' ? [['futurus', '', 'future participle', 'about to be']] : [] });
}
const sumH = sumFamily('', 'fu', 'sum', 'sum, esse, fui', 'I am', '', 0);
add(sumH, 'fore', 'future infinitive (= futurus esse)', 'to be about to be');
add(sumH, 'futurus esse', 'future infinitive', 'to be about to be');
irregular({ lemma: 'possum', dict: 'possum, posse, potui', en: 'I am able, I can', base: 'be able', tier: 3, english: I.possum.english,
  t: I.possum.t, subj: { pres: K.SUM_PRES_SUBJ.map(f => 'pos' + f), impf: I.possum.subj, perf: pers('potu', perfSubjE), plup: pers('potu', plupSubjE) },
  inf: [['posse', 'present infinitive', 'to be able'], ['potuisse', 'perfect infinitive', 'to have been able']] });
/* eo and its compounds */
function eoFamily(pre, lemma, en, base, tier, note) {
  const P = f => pre + f, t = {};
  Object.entries(I.eo.t).forEach(([k, a]) => { t[k] = a.map(P); });
  const s = irregular({ lemma, dict: `${lemma}, ${pre}ire, ${pre}ii, ${pre}itum`, en, base, tier, note,
    t, subj: { pres: pers(P('ea'), ACTE), impf: I.eo.subj.map(P), perf: pers(P('i'), perfSubjE), plup: pers(P(''), plupSubjE) },
    inf: [[P('ire'), 'present infinitive', `to ${base}`], [P('isse'), 'perfect infinitive', `to have ${enV(base).pp}`]],
    imp: [[P('i'), 'imperative singular', `${base}!`], [P('ite'), 'imperative plural', `${base}!`]],
    part: [[P('iens'), P('eunt'), 'present participle', enV(base).ing], [P('iturus'), '', 'future participle', `about to ${base}`]] });
  /* the -iv- perfect (ivi, iverat) is also found */
  ['ivi', 'ivisti', 'ivit', 'ivimus', 'ivistis', 'iverunt'].forEach((f, p) => add(s, P(f), `${PERS[p]}, perfect indicative`, enT(enV(base), 'perf', 'act', p)));
  return s;
}
eoFamily('', 'eo', 'I go', 'go', 3);
irregular({ lemma: 'volo', dict: 'volo, velle, volui', en: 'I want, I wish', base: 'want', tier: 4, t: I.volo.t,
  subj: { pres: pers('veli', ACTE), impf: I.volo.subj, perf: pers('volu', perfSubjE), plup: pers('volu', plupSubjE) },
  inf: [['velle', 'present infinitive', 'to want'], ['voluisse', 'perfect infinitive', 'to have wanted']], part: [['volens', 'volent', 'present participle', 'wanting, willing']] });
irregular({ lemma: 'nolo', dict: 'nolo, nolle, nolui', en: 'I do not want, I refuse', base: 'refuse', tier: 4, t: I.nolo.t, english: I.nolo.english,
  subj: { pres: pers('noli', ACTE), impf: I.nolo.subj, perf: pers('nolu', perfSubjE), plup: pers('nolu', plupSubjE) },
  inf: [['nolle', 'present infinitive', 'to not want, to be unwilling']],
  imp: [['noli', 'imperative singular (+ infinitive)', 'do not …! (to one person)'], ['nolite', 'imperative plural (+ infinitive)', 'do not …! (to more than one)']] });
/* fero and its compounds: [present prefix, perfect stem, supine stem] */
function feroFamily(pre, perf, sup, lemma, en, base, tier) {
  const P = f => f.replace(/^fer/, pre + 'fer').replace(/^fe(?=r)/, pre + 'fe'), t = {}, pas = {};
  Object.entries(I.fero.t).forEach(([k, a]) => { t[k] = a.map(f => /^tul/.test(f) ? f.replace(/^tul/, perf) : P(f)); });
  Object.entries(I.fero.pas).forEach(([k, a]) => { pas[k] = a.map(f => /^lat/.test(f) ? f.replace(/^lat/, sup) : P(f)); });
  return irregular({ lemma, dict: `${lemma}, ${P('ferre')}, ${perf}i, ${sup}um`, en, base, tier, t, pas, stems: [P('fer'), perf, sup],
    subj: { pres: pers(P('fera'), ACTE), presP: pers(P('fera'), ['r', 'ris', 'tur', 'mur', 'mini', 'ntur']), impf: I.fero.subj.map(P), perf: pers(perf, perfSubjE), plup: pers(perf, plupSubjE) },
    inf: [[P('ferre'), 'present infinitive active', `to ${base}`], [P('ferri'), 'present infinitive passive', `to be ${enV(base).pp}`], [perf + 'isse', 'perfect infinitive active', `to have ${enV(base).pp}`],
      [sup + 'us esse', 'perfect infinitive passive', `to have been ${enV(base).pp}`], [sup + 'urus esse', 'future infinitive active', `to be about to ${base}`]],
    imp: [[P('fer'), 'imperative singular', `${base}!`], [P('ferte'), 'imperative plural', `${base}!`]],
    part: [[P('ferens'), P('ferent'), 'present participle', enV(base).ing], [sup + 'us', '', 'perfect passive participle', `(having been) ${enV(base).pp}`], [sup + 'urus', '', 'future participle', `about to ${base}`]] });
}
feroFamily('', 'tul', 'lat', 'fero', 'I carry, I bear, I bring', 'carry', 4);

/* ---------------- GCSE words that are not on the main lists ---------------- */
sumFamily('ab', 'afu', 'absum', 'absum, abesse, afui', 'I am absent, I am away', ' away', 6);
sumFamily('ad', 'adfu', 'adsum', 'adsum, adesse, adfui', 'I am here, I am present', ' here', 6);
eoFamily('ab', 'abeo', 'I go away', 'go away', 6);
eoFamily('ex', 'exeo', 'I go out', 'go out', 6);
eoFamily('red', 'redeo', 'I go back, I return', 'go back', 6);
eoFamily('per', 'pereo', 'I die, I perish', 'perish', 6);
eoFamily('ad', 'adeo', 'I go to, I approach', 'approach', 6, 'adeo is also an adverb, “so much, to such an extent”.');
feroFamily('ad', 'attul', 'allat', 'adfero', 'I bring to', 'bring', 6);
feroFamily('au', 'abstul', 'ablat', 'aufero', 'I take away, I carry off', 'take away', 6);
feroFamily('of', 'obtul', 'oblat', 'offero', 'I offer', 'offer', 6);
feroFamily('re', 'rettul', 'relat', 'refero', 'I bring back, I report', 'bring back', 6);
irregular({ lemma: 'malo', dict: 'malo, malle, malui', en: 'I prefer', base: 'prefer', tier: 6,
  t: { pres: ['malo', 'mavis', 'mavult', 'malumus', 'mavultis', 'malunt'], impf: pers('maleba', ACTE).map((f, i) => i ? f : 'malebam'), fut: pers('male', ACTE).map((f, i) => i ? f : 'malam'), perf: pers('malu', perfE), plup: pers('malu', plupE) },
  subj: { pres: pers('mali', ACTE), impf: pers('malle', ACTE), perf: pers('malu', perfSubjE), plup: pers('malu', plupSubjE) },
  inf: [['malle', 'present infinitive', 'to prefer'], ['maluisse', 'perfect infinitive', 'to have preferred']] });
/* regular-looking GCSE verbs: [lemma, inf, perf stem, supine, conj, English, perfect participle for semi-deponents] */
[['nescio', 'nescire', 'nesciv', 'nescitum', 4, 'not know', '', 'I do not know'],
 ['audeo', 'audere', '', null, 2, 'dare', 'ausus', 'I dare'],
 ['gaudeo', 'gaudere', '', null, 2, 'rejoice', 'gavisus', 'I rejoice'],
 ['soleo', 'solere', '', null, 2, 'be accustomed', 'solitus', 'I am accustomed, I usually …']].forEach(([lemma, inf, perf, sup, conj, en, semi, gl]) => {
  const v = { lemma, inf, perf: perf || null, sup, conj, en, tier: 6, t: false, pos: 'verb', gl };
  v.stem = inf.slice(0, -2); v.ppp = null; v.fap = null; v.e = enV(lemma === 'nescio' ? 'know' : en);
  const h = headword({ lat: lemma, dict: semi ? `${lemma}, ${inf}, ${semi} sum` : ppLine(v), pos: 'verb', cls: CONJ_NAME[conj] + (semi ? ', semi-deponent' : ''), en: gl, tier: 6,
    note: semi ? 'Semi-deponent: active forms in the present, imperfect and future; passive forms (with active meaning) in the perfect and pluperfect.' : '' });
  verbForms(h, v, { tenses: semi ? ['pres', 'impf', 'fut'] : ALL_T, noEn: lemma === 'nescio' || lemma === 'soleo' });
  if (semi) {
    const sp = semi.slice(0, -2) + 'i';
    K.SUM.pres.forEach((x, p) => addFinite(h, (p < 3 ? semi : sp) + ' ' + x, `${PERS[p]}, perfect indicative (semi-deponent)`, enT(v.e, 'perf', 'act', p), { g: 'Indicative', t: 'perf', p }));
    K.SUM.impf.forEach((x, p) => addFinite(h, (p < 3 ? semi : sp) + ' ' + x, `${PERS[p]}, pluperfect indicative (semi-deponent)`, enT(v.e, 'plup', 'act', p), { g: 'Indicative', t: 'plup', p }));
    K.SUM_PRES_SUBJ.forEach((x, p) => addFinite(h, (p < 3 ? semi : sp) + ' ' + x, `${PERS[p]}, perfect subjunctive (semi-deponent)`, '', { g: 'Subjunctive', t: 'perf' }));
    K.SUM.subj.forEach((x, p) => addFinite(h, (p < 3 ? semi : sp) + ' ' + x, `${PERS[p]}, pluperfect subjunctive (semi-deponent)`, '', { g: 'Subjunctive', t: 'plup' }));
    add(h, semi + ' esse', 'perfect infinitive (semi-deponent)', `to have ${v.e.pp}`, { g: 'Infinitives' });
    addAdj(h, d212(semi.slice(0, -2)), 'perfect participle (semi-deponent)', `having ${v.e.pp}`);
  }
  h.table = { type: 'verb', v: Object.assign({}, v, { semi }) };
  h.stems = [v.stem].concat(semi ? [semi.slice(0, -2)] : [v.perf, v.sup && v.sup.slice(0, -2)]).filter(Boolean);
});
{ /* regredior (like progredior) */
  const v = { lemma: 'regredior', inf: 'regredi', ppp: 'regressus', conj: 5, en: 'go back', tier: 6, dep: true, pos: 'verb' };
  v.gl = 'I go back'; v.stem = 'regred'; v.fap = 'regressurus'; v.e = enV('go back');
  const h = headword({ lat: 'regredior', dict: 'regredior, regredi, regressus sum', pos: 'verb', cls: `${CONJ_NAME[5]}, deponent`, en: v.gl, tier: 6, note: 'Deponent: passive in form but active in meaning.' });
  verbForms(h, v); h.table = { type: 'verb', v };
}
{ /* videor: the passive of video, which often means "I seem" */
  const h = headword({ lat: 'videor', dict: 'videor, videri, visus sum', pos: 'verb', cls: '2nd conjugation (the passive of video)', en: 'I seem, I am seen', tier: 6, note: 'The passive of video. With an infinitive it usually means “seem”: laetus esse videtur, “he seems to be happy”.' });
  const v = VERB_H.video;
  const seem = enV('seem');
  v.forms.filter(x => x.group.g === 'Indicative passive' || /passive/.test(x.p)).forEach(x => {
    const t = x.group.t, p = x.group.p, sm = t && p !== undefined ? enT(seem, t, 'act', p) : /^to be seen/.test(x.en) ? 'to seem' : '';
    add(h, x.f, x.p.replace(' passive', ''), [sm, x.en].filter(Boolean).join('; '), x.group);
  });
  h.table = { type: 'list' };
}
{ /* coepi: perfect forms only */
  const h = headword({ lat: 'coepi', dict: 'coepi, coepisse', pos: 'verb', cls: 'defective verb (perfect forms only)', en: 'I began', tier: 6, note: 'Only the perfect-stem forms exist: “I have begun, I began”.' });
  const e = enV('begin'); e.past = 'began'; e.pp = 'begun';
  perfE.forEach((x, p) => add(h, 'coep' + x, `${PERS[p]}, perfect indicative`, enT(e, 'perf', 'act', p), { g: 'Indicative', t: 'perf', p }));
  plupE.forEach((x, p) => add(h, 'coep' + x, `${PERS[p]}, pluperfect indicative`, enT(e, 'plup', 'act', p), { g: 'Indicative', t: 'plup', p }));
  add(h, 'coepisse', 'perfect infinitive', 'to have begun', { g: 'Infinitives' });
  h.table = { type: 'list' };
}
{ const h = headword({ lat: 'inquit', dict: 'inquam, inquit', pos: 'verb', cls: 'defective verb', en: 'he says, she says', tier: 6, note: 'Used with direct speech, usually after the first few words: “festina,” inquit, “…”.' });
  add(h, 'inquam', '1st person singular, present indicative', 'I say', { g: 'Indicative', t: 'pres', p: 0 });
  add(h, 'inquis', '2nd person singular, present indicative', 'you (sg.) say', { g: 'Indicative', t: 'pres', p: 1 });
  add(h, 'inquit', '3rd person singular, present (or perfect) indicative', 'he/she says, he/she said', { g: 'Indicative', t: 'pres', p: 2 });
  add(h, 'inquiunt', '3rd person plural, present indicative', 'they say', { g: 'Indicative', t: 'pres', p: 5 });
  h.table = { type: 'list' };
}
{ const h = headword({ lat: 'poenas do', dict: 'poenas do, dare, dedi, datum', pos: 'phrase', cls: 'phrase (with do)', en: 'I pay the penalty, I am punished', tier: 6 });
  ['poenas do', 'poenas dat', 'poenas dant', 'poenas dedit', 'poenas dederunt', 'poenas dare'].forEach(f => add(h, f, 'phrase', '', { g: 'Forms' }));
  h.table = { type: 'list' };
}

/* ---------------- PRONOUNS ---------------- */
const PRON_INFO = { is: ['is, ea, id', 'he, she, it; that', 3], hic: ['hic, haec, hoc', 'this; (as a pronoun) he, she, it', 4], ille: ['ille, illa, illud', 'that; (as a pronoun) he, she, it', 4],
  qui: ['qui, quae, quod', 'who, which (relative pronoun)', 4], idem: ['idem, eadem, idem', 'the same', 4], ipse: ['ipse, ipsa, ipsum', '-self (himself, herself, itself); very', 4] };
const PRON_EN = { m: 'he', f: 'she', n: 'it' };
Object.entries(K.PRON).forEach(([k, P]) => {
  const [dict, en, tier] = PRON_INFO[k];
  const h = headword({ lat: k, dict, pos: 'pronoun', cls: k === 'qui' ? 'relative pronoun' : 'pronoun / adjective', en, tier });
  const F = {};
  ['m', 'f', 'n'].forEach(g => { F[g] = { sg: P[g][0].split(' '), pl: P[g][1].split(' ') }; });
  addAdj(h, F, '', '');
  h.table = { type: 'adj', F, noVoc: true };
});
{ /* quis? quid? */
  const Q = K.PRON.qui;
  const h = headword({ lat: 'quis?', dict: 'quis? quid?', pos: 'pronoun', cls: 'interrogative pronoun', en: 'who? what?', tier: 2 });
  const F = { m: { sg: ['quis', 'quem', 'cuius', 'cui', 'quo'], pl: Q.m[1].split(' ') }, f: { sg: ['quis', 'quam', 'cuius', 'cui', 'qua'], pl: Q.f[1].split(' ') }, n: { sg: ['quid', 'quid', 'cuius', 'cui', 'quo'], pl: Q.n[1].split(' ') } };
  addAdj(h, F, '', ''); h.table = { type: 'adj', F, noVoc: true };
}
{ /* quidam */
  const Q = K.PRON.qui, dam = f => f === 'quem' ? 'quendam' : f === 'quam' ? 'quandam' : f === 'quorum' ? 'quorundam' : f === 'quarum' ? 'quarundam' : f + 'dam';
  const F = {}; ['m', 'f', 'n'].forEach(g => { F[g] = { sg: Q[g][0].split(' ').map(dam), pl: Q[g][1].split(' ').map(dam) }; });
  const h = headword({ lat: 'quidam', dict: 'quidam, quaedam, quoddam', pos: 'pronoun', cls: 'pronoun / adjective', en: 'a certain (man, woman, thing); someone', tier: 6, note: 'quiddam (“something”) is the neuter used as a pronoun.' });
  addAdj(h, F, '', ''); addCase(h, 'quiddam', '', 'nom', 'sg', 'n', 'something'); addCase(h, 'quiddam', '', 'acc', 'sg', 'n', 'something');
  h.table = { type: 'adj', F, noVoc: true };
}
/* personal and reflexive pronouns: [headword, dictionary line, English, tier, [[form, case, number, English]]] */
[['ego', 'ego, mei', 'I, me', 2, [['ego', 'nom', 'sg', 'I'], ['me', 'acc', 'sg', 'me'], ['mei', 'gen', 'sg', 'of me'], ['mihi', 'dat', 'sg', 'to / for me'], ['me', 'abl', 'sg', 'by / with / from me']]],
 ['nos', 'nos, nostrum', 'we, us', 2, [['nos', 'nom', 'pl', 'we'], ['nos', 'acc', 'pl', 'us'], ['nostrum', 'gen', 'pl', 'of us'], ['nostri', 'gen', 'pl', 'of us'], ['nobis', 'dat', 'pl', 'to / for us'], ['nobis', 'abl', 'pl', 'by / with / from us']]],
 ['tu', 'tu, tui', 'you (singular)', 2, [['tu', 'nom', 'sg', 'you'], ['tu', 'voc', 'sg', 'you!'], ['te', 'acc', 'sg', 'you'], ['tui', 'gen', 'sg', 'of you'], ['tibi', 'dat', 'sg', 'to / for you'], ['te', 'abl', 'sg', 'by / with / from you']]],
 ['vos', 'vos, vestrum', 'you (plural)', 2, [['vos', 'nom', 'pl', 'you'], ['vos', 'voc', 'pl', 'you!'], ['vos', 'acc', 'pl', 'you'], ['vestrum', 'gen', 'pl', 'of you'], ['vestri', 'gen', 'pl', 'of you'], ['vobis', 'dat', 'pl', 'to / for you'], ['vobis', 'abl', 'pl', 'by / with / from you']]],
 ['se', 'se, sui', 'himself, herself, itself, themselves (reflexive)', 6, [['se', 'acc', '', 'himself, herself, themselves'], ['sese', 'acc', '', 'himself, herself, themselves'], ['sui', 'gen', '', 'of himself, herself, themselves'], ['sibi', 'dat', '', 'to / for himself, herself, themselves'], ['se', 'abl', '', 'by / with / from himself, herself, themselves']]]
].forEach(([lat, dict, en, tier, rows]) => {
  const h = headword({ lat, dict, pos: 'pronoun', cls: lat === 'se' ? 'reflexive pronoun (singular or plural)' : 'personal pronoun', en, tier, note: lat === 'se' ? 'se refers back to the subject of the sentence (or of the main verb, in indirect speech).' : lat === 'nos' || lat === 'vos' ? 'nobiscum, vobiscum: “with us”, “with you”.' : lat === 'ego' ? 'mecum: “with me”.' : '' });
  rows.forEach(([f, c, num, x]) => addCase(h, f, '', c, num || 'sg', '', x));
  if (lat === 'se') addCase(h, 'secum', '', 'abl', 'sg', '', 'with himself, with herself, with themselves');
  if (lat === 'ego') addCase(h, 'mecum', '', 'abl', 'sg', '', 'with me');
  if (lat === 'tu') addCase(h, 'tecum', '', 'abl', 'sg', '', 'with you');
  if (lat === 'nos') addCase(h, 'nobiscum', '', 'abl', 'pl', '', 'with us');
  if (lat === 'vos') addCase(h, 'vobiscum', '', 'abl', 'pl', '', 'with you');
  h.table = { type: 'list' }; h.reflexive = lat === 'se';
});

/* ---------------- NUMBERS AND QUANTITY WORDS ---------------- */
const NUM_TIER = Object.fromEntries(D.NUMBERS.map(r => [r[0], +r[2]]));
{ const h = headword({ lat: 'unus', dict: 'unus, una, unum', pos: 'number', cls: 'number (declines: genitive unius, dative uni)', en: 'one', tier: 2 });
  const F = dPron('un'); addAdj(h, F, '', 'one'); h.table = { type: 'adj', F, noVoc: true }; }
{ const h = headword({ lat: 'duo', dict: 'duo, duae, duo', pos: 'number', cls: 'number (declines)', en: 'two', tier: 2 });
  const F = { m: { pl: ['duo', 'duos', 'duorum', 'duobus', 'duobus'] }, f: { pl: ['duae', 'duas', 'duarum', 'duabus', 'duabus'] }, n: { pl: ['duo', 'duo', 'duorum', 'duobus', 'duobus'] } };
  addAdj(h, F, '', 'two'); h.table = { type: 'adj', F, noVoc: true, plOnly: true }; }
{ const h = headword({ lat: 'tres', dict: 'tres, tria', pos: 'number', cls: 'number (declines like a 3rd declension adjective)', en: 'three', tier: 2 });
  const mf = { pl: ['tres', 'tres', 'trium', 'tribus', 'tribus'] }, F = { m: mf, f: mf, n: { pl: ['tria', 'tria', 'trium', 'tribus', 'tribus'] } };
  addAdj(h, F, '', 'three'); h.table = { type: 'adj', F, noVoc: true, plOnly: true }; }
D.NUMBERS.filter(r => !['unus', 'duo', 'tres'].includes(r[0])).forEach(([lat, val, tier]) => {
  const h = headword({ lat, dict: lat === 'mille' ? 'mille; plural milia, milium' : lat, pos: 'number', cls: lat === 'mille' ? 'number (mille does not change; milia is a 3rd declension neuter plural noun)' : 'number (does not change)', en: String(val), tier: +tier });
  add(h, lat, 'number (indeclinable)', String(val), { g: 'Forms' });
  if (lat === 'mille') [['milia', 'nominative or accusative plural'], ['milium', 'genitive plural'], ['milibus', 'dative or ablative plural']].forEach(([f, p]) => add(h, f, p + ' (thousands)', 'thousands', { g: 'Forms' }));
  h.table = { type: 'list' };
});
const ORD_EN = Object.fromEntries(D.ORDINALS);
D.ORDINALS.forEach(([lat, en]) => {
  if (lat === 'primus') return;   /* primus is on the adjective list */
  const s = lat.slice(0, -2), h = headword({ lat, dict: `${lat}, ${s}a, ${s}um`, pos: 'adjective', cls: 'ordinal number (2-1-2 adjective)', en, tier: 3 });
  const F = d212(s); addAdj(h, F, '', en); h.table = { type: 'adj', F };
});
/* GCSE words with pronoun-style endings: [lemma, dict, English, F] */
[['nullus', 'nullus, nulla, nullum', 'no, not any', dPron('null')], ['solus', 'solus, sola, solum', 'alone, only', dPron('sol')], ['totus', 'totus, tota, totum', 'whole', dPron('tot')],
 ['alius', 'alius, alia, aliud', 'other, another', dPron('ali', 'alius', 'aliud', 'alterius')], ['alter', 'alter, altera, alterum', 'the other, one (of two)', dPron('alter', 'alter')]].forEach(([lat, dict, en, F]) => {
  F.m.sg[5] = F.m.sg[0];
  const h = headword({ lat, dict, pos: 'adjective', cls: 'adjective (genitive -ius, dative -i in the singular)', en, tier: 6, note: lat === 'alius' ? 'alii … alii …: “some … others …”.' : lat === 'alter' ? 'alter … alter …: “the one … the other …”.' : '' });
  addAdj(h, F, '', head(en)); h.table = { type: 'adj', F, noVoc: true };
});
[['pauci', 'pauci, paucae, pauca', 'few, a few', 'pauc'], ['nonnulli', 'nonnulli, nonnullae, nonnulla', 'some, several', 'nonnull']].forEach(([lat, dict, en, s]) => {
  const h = headword({ lat, dict, pos: 'adjective', cls: '2-1-2 adjective (plural only)', en, tier: 6 });
  const F = d212(s); ['m', 'f', 'n'].forEach(g => { F[g].sg = null; }); addAdj(h, F, '', head(en)); h.table = { type: 'adj', F, plOnly: true };
});
{ const h = headword({ lat: 'nemo', dict: 'nemo, neminis (genitive usually nullius)', pos: 'pronoun', cls: 'pronoun', en: 'no one, nobody', tier: 6 });
  [['nemo', 'nom', 'no one'], ['neminem', 'acc', 'no one'], ['nullius', 'gen', 'of no one'], ['neminis', 'gen', 'of no one'], ['nemini', 'dat', 'to / for no one'], ['nullo', 'abl', 'by / with / from no one']].forEach(([f, c, x]) => addCase(h, f, '', c, 'sg', '', x));
  h.table = { type: 'list' }; }
{ const h = headword({ lat: 'nihil', dict: 'nihil (also nil)', pos: 'pronoun', cls: 'noun (does not change)', en: 'nothing', tier: 6 });
  ['nihil', 'nil'].forEach(f => { addCase(h, f, '', 'nom', 'sg', '', 'nothing'); addCase(h, f, '', 'acc', 'sg', '', 'nothing'); }); h.table = { type: 'list' }; }
[['quantus?', 'quantus? quanta? quantum?', 'how big? how much?', d212('quant')], ['qualis?', 'qualis? quale?', 'what sort of?', null]].forEach(([lat, dict, en, F]) => {
  if (!F) { const mf = { sg: ['qualis', 'qualem', 'qualis', 'quali', 'quali', 'qualis'], pl: ['quales', 'quales', 'qualium', 'qualibus', 'qualibus', 'quales'] }; F = { m: mf, f: mf, n: { sg: ['quale', 'quale', 'qualis', 'quali', 'quali', 'quale'], pl: ['qualia', 'qualia', 'qualium', 'qualibus', 'qualibus', 'qualia'] } }; }
  const h = headword({ lat, dict, pos: 'adjective', cls: 'question word (declines like an adjective)', en, tier: 6 });
  addAdj(h, F, '', head(en)); h.table = { type: 'adj', F, noVoc: true };
});

/* ---------------- WORDS THAT DO NOT CHANGE ---------------- */
function plain(lat, en, pos, tier, note) {
  const forms = lat.replace(/\?/g, '').split(/\s*\/\s*|,\s*/).map(x => x.trim()).filter(Boolean);
  const h = headword({ lat, dict: lat, pos, cls: pos === 'preposition' ? `preposition (${note})` : `${pos} (does not change)`, en, tier, note: pos === 'preposition' ? '' : note || '' });
  forms.forEach(f => add(h, f.replace(/^-/, ''), pos === 'preposition' ? `preposition + ${note}` : pos, en, { g: 'Forms' }));
  h.table = { type: 'list' };
  return h;
}
D.ADVERBS.forEach(([lat, en, tier]) => plain(lat, en, 'adverb', +tier, lat === 'domi' ? 'domi is the locative of domus: “at home”.' : ''));
D.CONJUNCTIONS.forEach(([lat, en, tier]) => plain(lat, en, 'conjunction', +tier, lat === 'cum' ? 'With a noun in the ablative, cum is a preposition, “with”.' : lat === 'ut' ? 'With the indicative ut means “as” or “when”; with the subjunctive, “in order to” or “that”.' : ''));
D.PREPOSITIONS.forEach(([lat, en, c, tier]) => {
  if (c === 'both') { const [ea, eb] = en.split(' / '); plain(lat, ea, 'preposition', +tier, 'accusative'); plain(lat, eb, 'preposition', +tier, 'ablative'); }
  else plain(lat, en, 'preposition', +tier, c === 'acc' ? 'accusative' : 'ablative');
});
D.OTHERS.filter(([lat]) => !['ego', 'tu', 'nos', 'vos', 'quis?', 'quid?'].includes(lat)).forEach(([lat, en, tier]) => {
  const h = plain(lat, en, lat === '-ne?' ? 'enclitic' : 'question word', +tier, lat === '-ne?' ? 'Added to the end of the first word of a question: venitne? “is he coming?”' : lat === 'num?' ? 'num also means “whether” in an indirect question.' : '');
  if (lat === '-ne?') h.cls = 'enclitic (added to the end of a word)';
});
[['tot', 'so many', 'adjective'], ['quot?', 'how many?', 'question word'], ['quomodo?', 'how?', 'question word']].forEach(([lat, en, pos]) => plain(lat, en, pos, 6));
[['que', 'and (added to the end of the second word: pueri puellaeque, “boys and girls”)'], ['ve', 'or (added to the end of a word)']].forEach(([lat, en]) => {
  const h = headword({ lat: '-' + lat, dict: '-' + lat, pos: 'enclitic', cls: 'enclitic (added to the end of a word)', en, tier: lat === 'que' ? 2 : 6 });
  add(h, lat, 'enclitic', en, { g: 'Forms' }); h.table = { type: 'list' };
});

/* ---------------- WORDS BEYOND THE SYLLABUS ----------------
   Added by a teacher on the Verba Nova page (verba-nova/). The published ones
   are in shared/extra-words.js (root.EXTRA_WORDS); a teacher's unpublished
   ones are kept on her own device (localStorage) until she publishes them.
   An entry: { pos: 'noun' | 'verb' | 'adjective' | other part of speech, dict, en, note }
     noun       'stella, stellae, f.'
     verb       'canto, cantare, cantavi, cantatum'  or  'conor, conari, conatus sum'
     adjective  'bonus, bona, bonum', 'fortis, forte', 'ingens, ingentis'
     anything else: the word as it is written (it does not change)          */
const EXTRA_KEY = 'lookup-extra-latin';
const parts = d => String(d).replace(/\.$/, '').split(/\s*,\s*/).map(x => x.trim().toLowerCase()).filter(Boolean);
function extraHead(x) {
  const P = parts(x.dict), en = String(x.en || '').trim(), pos = (x.pos || '').toLowerCase();
  if (!P.length || !en) throw new Error('Give the word and its meaning.');
  let h;
  if (pos === 'noun') {
    const [nom, gen, g0] = P; const g = (g0 || '').replace(/\./g, '')[0];
    if (!gen || !'mfn'.includes(g || '?')) throw new Error('For a noun, give the nominative, genitive and gender, e.g. “stella, stellae, f.”');
    const n = { nom, gen, g, en, tier: 9, flags: /(arum|orum)$/.test(gen) || (/um$/.test(gen) && /es$|a$/.test(nom) && !/ium$|um$/.test(nom)) ? ['pl'] : [], enpl: '' };
    if (/(ae|arum)$/.test(gen) && (nom.endsWith('a') || nom.endsWith('ae'))) n.decl = 1;
    else if (/(i|orum)$/.test(gen) && !/(is|ei)$/.test(gen) && !gen.endsWith('ium') || gen.endsWith('orum')) n.decl = 2;
    else if (/ei$/.test(gen) && nom.endsWith('es')) n.decl = 5;
    else if (/us$/.test(gen) && (nom.endsWith('us') || nom.endsWith('u'))) n.decl = 4;
    else { n.decl = 3; if (/ium$/.test(gen)) n.flags.push('i'); else if (/(is|es)$/.test(nom) && nom.length === gen.length || /[^aeiou][^aeiou]is$/.test(gen) && g !== 'n') n.flags.push('i'); else if (g === 'n' && /(e|al|ar)$/.test(nom)) n.flags.push('ni'); }
    n.pos = 'noun';
    h = nounHead(n);
  } else if (pos === 'verb') {
    const [lemma, inf, perf, sup] = P, meaning = en.replace(/^I /, '');
    if (!inf) throw new Error('For a verb, give the principal parts, e.g. “canto, cantare, cantavi, cantatum”.');
    if (/or$/.test(lemma)) {   /* deponent */
      const ppp = (perf || '').replace(/ sum$/, '');
      const conj = /ari$/.test(inf) ? 1 : /eri$/.test(inf) ? 2 : /iri$/.test(inf) ? 4 : /ior$/.test(lemma) ? 5 : 3;
      const v = { lemma, inf, ppp: ppp || null, conj, en: meaning, tier: 9, dep: true, pos: 'verb', gl: K.iForm(meaning) };
      v.stem = conj === 1 ? inf.slice(0, -2) : inf.slice(0, -1); v.fap = ppp ? ppp.slice(0, -2) + 'urus' : null; v.e = enV(meaning);
      h = verbHead(v);
    } else {
      const conj = /are$/.test(inf) ? 1 : /ire$/.test(inf) ? 4 : /eo$/.test(lemma) && /ere$/.test(inf) ? 2 : /io$/.test(lemma) ? 5 : 3;
      const s2 = sup && sup !== '-' && sup !== '—' ? sup : null;
      const v = { lemma, inf, perf: perf ? perf.replace(/i$/, '') : null, sup: s2, conj, en: meaning, tier: 9, t: !!s2, pos: 'verb', gl: K.iForm(meaning) };
      v.stem = (conj === 3 || conj === 5) ? inf.slice(0, -3) : inf.slice(0, -2);
      v.ppp = s2 ? s2.slice(0, -2) + 'us' : null; v.fap = s2 ? s2.slice(0, -2) + 'urus' : null; v.e = enV(meaning);
      h = verbHead(v);
    }
  } else if (pos === 'adjective') {
    const type = P.length === 3 && /a$/.test(P[1]) ? 12 : 3;
    if (P.length < 2) throw new Error('For an adjective, give the dictionary form, e.g. “bonus, bona, bonum” or “fortis, forte”.');
    h = adjHead({ dict: P.join(' '), en, tier: 9, type, lemma: P[0], pos: 'adj' });
  } else h = plain(String(x.dict).trim(), en, pos || 'word', 9);
  h.beyond = true; if (x.note) h.note = (h.note ? h.note + ' ' : '') + x.note;
  return h;
}
const EXTRA_ERRORS = [];
function loadExtras() {
  const list = [].concat((root.EXTRA_WORDS || []).map(x => Object.assign({}, x, { draft: false })));
  try { (JSON.parse(root.localStorage && root.localStorage.getItem(EXTRA_KEY) || '[]') || []).forEach(x => list.push(Object.assign({}, x, { draft: true }))); } catch (e) {}
  list.forEach(x => { try { const h = extraHead(x); h.draft = x.draft; } catch (e) { EXTRA_ERRORS.push([x, e.message]); } });
}
loadExtras();

/* ---------------- merge the case forms ----------------
   One line per number and set of genders: “dative or ablative plural, all genders”. */
const G_ORDER = ['m', 'f', 'n'];
function genderLabel(gs) {
  if (!gs.length || gs[0] === '') return '';
  if (gs.length === 3) return 'all genders';
  return orList(gs.map(g => G_NAME[g]));
}
(function merge() {
  const by = new Map();
  RAW.forEach(r => { const k = r.h.id + '|' + key(r.f) + '|' + r.pre; if (!by.has(k)) by.set(k, []); by.get(k).push(r); });
  by.forEach(rows => {
    const h = rows[0].h, f = rows[0].f, pre = rows[0].pre;
    /* for each number and case, the genders */
    const cell = new Map();
    rows.forEach(r => { const k = r.num + '|' + r.c; if (!cell.has(k)) cell.set(k, { num: r.num, c: r.c, gs: [], en: r.en }); const x = cell.get(k); if (!x.gs.includes(r.g)) x.gs.push(r.g); });
    /* group cases that share a number and the same genders */
    const groups = new Map();
    [...cell.values()].forEach(x => { x.gs.sort((a, b) => G_ORDER.indexOf(a) - G_ORDER.indexOf(b)); const k = x.num + '|' + x.gs.join(); if (!groups.has(k)) groups.set(k, { num: x.num, gs: x.gs, cs: [], ens: [] }); const g = groups.get(k); g.cs.push(x.c); if (x.en && !g.ens.includes(x.en)) g.ens.push(x.en); });
    [...groups.values()].sort((a, b) => (a.num === b.num ? 0 : a.num === 'sg' ? -1 : 1) || CASE_ORDER.indexOf(a.cs[0]) - CASE_ORDER.indexOf(b.cs[0])).forEach(g => {
      g.cs.sort((a, b) => CASE_ORDER.indexOf(a) - CASE_ORDER.indexOf(b));
      const gl = genderLabel(g.gs);
      const p = `${pre ? pre + ', ' : ''}${orList(g.cs.map(c => CASE_NAME[c]))}${h.reflexive ? '' : ' ' + NUM_NAME[g.num]}${gl ? ', ' + gl : ''}`;
      add(h, f, p, g.ens.join('; '), { g: pre || 'Forms' });
    });
  });
})();

/* ---------------- English derivatives ---------------- */
const DER = {};
(D.DERIVATIVES || []).forEach(d => { DER[d.lat] = (DER[d.lat] || []).concat(d.words); });
if (root.Deriv && root.Deriv.allEntries) root.Deriv.allEntries().forEach(e => { DER[e.key] = [...new Set((DER[e.key] || []).concat(e.words))]; });
HEADS.forEach(h => { const k = h.lat.replace(/\?/g, '').split(/ \/ |, /)[0]; h.words = h.beyond ? [] : DER[k] || []; h.level = h.beyond ? 'Beyond the syllabus' : TIER_NAME[h.tier] || ''; });

/* ---------------- looking up ---------------- */
const POS_ORDER = ['verb', 'noun', 'adjective', 'pronoun', 'number', 'adverb', 'preposition', 'conjunction', 'question word', 'enclitic', 'phrase'];
function hitsFor(k) {
  const list = INDEX.get(k); if (!list) return [];
  const by = new Map();
  list.forEach(e => { if (!by.has(e.h)) by.set(e.h, { h: e.h, parses: [] }); const b = by.get(e.h); if (!b.parses.some(x => x.p === e.p)) b.parses.push({ p: e.p, en: e.en, f: e.f, o: e.o }); });
  return [...by.values()].map(b => { b.parses.sort((x, y) => x.o - y.o); return b; })
    .sort((a, b) => (a.h.tier - b.h.tier) || POS_ORDER.indexOf(a.h.pos) - POS_ORDER.indexOf(b.h.pos));
}
/* words one letter away: a missing, extra, changed or swapped letter */
function near(k) {
  if (k.length < 3) return [];
  const out = [];
  INDEX.forEach((v, w) => { if (Math.abs(w.length - k.length) <= 1 && w !== k && dist1(w, k)) out.push(w); });
  return out.sort((a, b) => (INDEX.get(a)[0].h.tier - INDEX.get(b)[0].h.tier) || a.localeCompare(b)).slice(0, 8)
    .map(w => INDEX.get(w)[0].f);
}
function dist1(a, b) {
  if (a.length === b.length) {
    let d = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
    return d.length === 1 || (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]);
  }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  for (let i = 0; i < l.length; i++) if (l.slice(0, i) + l.slice(i + 1) === s) return true;
  return false;
}
const ENCLITICS = [['que', 'and'], ['ne', 'a question'], ['ve', 'or']];
function lookWord(input) {
  const k = key(input);
  const res = { input: input.trim(), key: k, hits: hitsFor(k), enclitic: null, near: [] };
  /* puellaque, venitne: try without the enclitic (as well, if the whole word is something else) */
  for (const [e, means] of ENCLITICS) {
    if (k.length > e.length + 1 && k.endsWith(e)) {
      const base = k.slice(0, -e.length), hits = hitsFor(base);
      if (hits.length && !(k === 'itaque' || k === 'neque' || k === 'atque' || k === 'quoque' || k === 'denique' || k === 'nonne' || k === 'quidne')) {
        res.enclitic = { e, means, base: hits[0].parses[0].f, hits };
        break;
      }
    }
  }
  if (!res.hits.length && !res.enclitic) res.near = near(k);
  return res;
}
function lookup(text) {
  const t = String(text || '').trim(); if (!t) return { words: [] };
  const whole = key(t);
  if (whole.includes(' ') && INDEX.has(whole)) return { words: [lookWord(t)] };   /* amatus est, poenas dat */
  /* look up each word in turn, but keep two-word forms (amatus est) together */
  const ws = t.split(/[\s,.;:!?“”"'()\[\]]+/).filter(Boolean), out = [];
  for (let i = 0; i < ws.length; i++) {
    if (i + 1 < ws.length && INDEX.has(key(ws[i] + ' ' + ws[i + 1]))) {
      out.push(lookWord(ws[i] + ' ' + ws[i + 1])); out.push(lookWord(ws[i])); i++; continue;
    }
    out.push(lookWord(ws[i]));
  }
  return { words: out };
}
/* English to Latin: headwords whose meaning has the English word in it */
function english(text) {
  const w = String(text || '').toLowerCase().replace(/[^a-z' -]/g, '').trim(); if (!w) return [];
  const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exact = new RegExp(`(^|[^a-z])(I |to )?${esc}($|[^a-z])`), loose = new RegExp(`(^|[^a-z])${esc}`);
  const score = h => { const en = h.en.toLowerCase(); const first = en.split(/[,;]/)[0].replace(/^i /, '').trim(); return first === w ? 0 : exact.test(en) ? 1 : loose.test(en) ? 2 : 9; };
  return HEADS.map(h => [h, score(h)]).filter(x => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0].tier - b[0].tier).map(x => x[0]).slice(0, 30);
}

/* ---------------- full tables ----------------
   table(h) -> sections for the page to draw:
     { title, rows: [row labels], cols: [column labels], cells: [[form]] }   a grid
     { title, items: [[form, description, English]] }                         a list */
const TORDER = ['pres', 'impf', 'fut', 'perf', 'futp', 'plup'];
const P_SHORT = ['1st sg.', '2nd sg.', '3rd sg.', '1st pl.', '2nd pl.', '3rd pl.'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function grid(title, list) {   /* list: [{ t, p, f }] */
  const ts = TORDER.filter(t => list.some(x => x.t === t));
  if (!ts.length) return null;
  const cells = P_SHORT.map((_, p) => ts.map(t => list.filter(x => x.t === t && x.p === p).map(x => x.f).filter((f, i, a) => a.indexOf(f) === i).join(' / ')));
  return { title, rows: P_SHORT, cols: ts.map(t => cap(TN[t])), cells };
}
function table(h) {
  const T = h.table || { type: 'list' }, out = [];
  const rowsC = T.noVoc ? CASE_ORDER.filter(c => c !== 'voc') : CASE_ORDER;
  if (T.type === 'noun') {
    const cols = ['sg', 'pl'].filter(n => T.T[n]);
    out.push({ title: 'All the forms', rows: rowsC.map(c => cap(CASE_NAME[c])), cols: cols.map(n => cap(NUM_NAME[n])), cells: rowsC.map(c => cols.map(n => T.T[n][CASES.indexOf(c)])) });
    return out;
  }
  if (T.type === 'adj') {
    ['sg', 'pl'].forEach(n => { if (!T.F.m[n] && !T.F.f[n]) return;
      out.push({ title: cap(NUM_NAME[n]), rows: rowsC.map(c => cap(CASE_NAME[c])), cols: ['Masculine', 'Feminine', 'Neuter'], cells: rowsC.map(c => G_ORDER.map(g => (T.F[g][n] || [])[CASES.indexOf(c)] || '')) }); });
    if (h.comp) out.push({ title: 'Comparison', items: [[h.comp[0], 'comparative', ''], [h.comp[1], 'superlative', '']] });
    return out;
  }
  if (T.type === 'verb' || T.type === 'irr') {
    ['Indicative active', 'Indicative', 'Indicative passive'].forEach(g => { const s = grid(g, h.forms.filter(x => x.group.g === g && x.group.t).map(x => ({ t: x.group.t, p: x.group.p, f: x.f }))); if (s) out.push(s); });
    const sub = h.forms.filter(x => x.group.g === 'Subjunctive').map(x => ({ t: x.group.t === 'presP' ? 'pres' : x.group.t, p: PERS.indexOf(x.p.split(',')[0]), f: x.f, pass: /passive/.test(x.p) }));
    const sa = grid(sub.some(x => x.pass) ? 'Subjunctive active' : 'Subjunctive', sub.filter(x => !x.pass)), sp = grid('Subjunctive passive', sub.filter(x => x.pass));
    if (sa) out.push(sa); if (sp) out.push(sp);
    ['Imperative', 'Infinitives'].forEach(g => { const it = h.forms.filter(x => x.group.g === g).map(x => [x.f, x.p, x.en]); if (it.length) out.push({ title: g, items: it }); });
    const parts = [];
    h.forms.filter(x => /participle|gerundive/.test(x.group.g)).forEach(x => { if (!parts.some(y => y[1] === x.group.g)) parts.push([x.f, x.group.g, x.en]); });
    if (parts.length) out.push({ title: 'Participles and gerundive', items: parts });
    return out;
  }
  const it = h.forms.map(x => [x.f, x.p, x.en]);
  if (it.length) out.push({ title: 'All the forms', items: it });
  return out;
}

/* stem and ending of a form, for colouring: ['amav', 'erant']; null if no stem fits (rex) */
function split(h, f) {
  const [w, ...rest] = String(f).split(' '), tail = rest.length ? ' ' + rest.join(' ') : '';
  const st = (h.stems || []).filter(s => s && w.startsWith(s) && w.length > s.length).sort((a, b) => b.length - a.length)[0];
  if (!st) return (h.stems || []).includes(w) && !tail ? [w, ''] : null;
  return [st, w.slice(st.length), tail];
}
root.LL = { split, extraHead, EXTRA_KEY, EXTRA_ERRORS, parts,  lookup, english, table, key, headwords: HEADS, INDEX, TIER_NAME, CASE_ORDER, CASES, CASE_NAME, PERS, verbCells: LC.verbCells };
})(typeof window !== 'undefined' ? window : globalThis);
