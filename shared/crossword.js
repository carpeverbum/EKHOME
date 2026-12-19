/* =====================================================================
   CROSSWORDS AND WORD SEARCHES (Verba Decussata / Verba Latentia;
   λέξεις χιασταί / λέξεις κρυπταί). A new puzzle every time, made from
   the site's own word lists and grammar.

   Choose a level and one thing to practise (1st declension nouns, the
   perfect tense, -us -a -um adjectives...). Then:
     Crossword:   the ACROSS clues are vocabulary, English into Latin
                  ("I capture" → capio); the DOWN clues are grammar
                  ("3rd person plural, present tense of facio" → faciunt).
     Word search: the same two kinds of clue; find the Latin in the grid.
   Both can be printed, with the answers on a second page.

   One file for the Latin and the Greek pages, like word-ladder.js. It uses
   the page's LC (latin-core.js or greek-core.js), UI (ui.js) and TL
   (trainer-lang.js). Greek pages type with the Greek keyboard (UI.KEYMAP)
   and get an on-screen keyboard. Greek letters go into the grid without
   accents, but (unless the pupil turns them off) with their breathings and
   iota subscripts: one square holds ἁ or ᾳ. The pupil types the letter and
   then [ (rough), ] (smooth) or \ (iota subscript); see addMark().

   Hangman:     the same clues, one word at a time; guess its letters.

   The page sets window.PUZZLE_MODE = 'crossword', 'search' or 'hangman'
   before loading this file; the pupil can switch on the settings screen.
   House rules: UK case order (nom, voc, acc, gen, dat, abl); verbs are
   named by their first principal part (capio), never the infinitive.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const GREEK = !!UI.greekInput;
const esc = UI.esc;
const pick = LC.pick, shuffle = LC.shuffle, uniq = a => [...new Set(a)];
const LANG = GREEK ? 'Greek' : 'Latin';

const NAMES = {
  crossword: { title: 'Crosswords', sub: GREEK ? 'λέξεις χιασταί · a new crossword every time' : 'Verba Decussata · a new crossword every time' },
  search: { title: 'Word Searches', sub: GREEK ? 'λέξεις κρυπταί · find the hidden words' : 'Verba Latentia · find the hidden words' },
  hangman: null /* set with STORY, in the Save Rome from the Gauls section */
};
const MODES = ['crossword', 'search', 'hangman'];
const OPTKEY = GREEK ? 'gk-puzzle-opts' : 'puzzle-opts';
const opt = { mode: MODES.includes(window.PUZZLE_MODE) ? window.PUZZLE_MODE : 'crossword', lives: 8, set: GREEK ? 'n2' : 'n1', marks: 'on', conj: 'all', size: 'm', dirs: '', showWords: false, onlyNew: false, answers: true };
try { Object.assign(opt, JSON.parse(localStorage.getItem(OPTKEY) || '{}')); } catch (e) {}
if (window.PUZZLE_MODE) opt.mode = MODES.includes(window.PUZZLE_MODE) ? window.PUZZLE_MODE : 'crossword';
if (!MODES.includes(opt.mode)) opt.mode = 'crossword';
const saveOpt = () => { try { localStorage.setItem(OPTKEY, JSON.stringify(opt)); } catch (e) {} };

/* ---------------- the level (shared with every other activity) ---------------- */
const level = () => UI.loadSettings().level;
const setLevel = lv => { const s = UI.loadSettings(); s.level = lv; UI.saveSettings(s); };
const lvI = id => LC.lvIndex(id);
const atLeast = id => lvI(level()) >= lvI(id);
const tier = () => TL.levelTier(level());
/* the tier of the level before this one, for "only this level's new words" */
function prevTier() {
  const t = tier(); let p = -1;
  LC.ALL_LEVELS.forEach(l => { if (l.tier < t && l.tier > p) p = l.tier; });
  return p;
}

/* ---------------- letters in the grid ---------------- */
/* Latin: lower case a–z. Greek: never accents, and σ for every sigma (it is
   shown as ς at the end of a word). "(ν)" endings are left without the ν.
   Greek breathings and iota subscripts stay in the grid unless the pupil turns
   them off: each square is then one precomposed letter (ἀ, ἁ, ᾳ, ᾠ, ῥ), so a
   word is still a string with one character per square, and two words can
   only cross on exactly the same letter (ἀ never crosses a plain α). */
const SMOOTH = '̓', ROUGH = '̔', ISUB = 'ͅ';
const marksOn = () => GREEK && opt.marks !== 'off';
const greekGrid = s => String(s).replace(/\(ν\)/g, '').toLowerCase().normalize('NFD')
  .replace(marksOn() ? /[^α-ως̓̔ͅ]/g : /[^α-ως]/g, '').replace(/ς/g, 'σ').normalize('NFC');
const gridOf = GREEK ? greekGrid
  : s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
/* the bare letter of a square (ἁ → α) */
const baseOf = ch => String(ch).normalize('NFD').charAt(0);
/* every square one whole letter: a breathing on a consonant would be left loose, and the word is skipped */
const okLetters = GREEK ? g => g.length > 0 && [...g].every(c => c.length === 1 && /^[α-ω]$/.test(baseOf(c)) )
  : g => /^[a-z]+$/.test(g);
const showForm = s => GREEK ? String(s).replace(/\(ν\)/g, '') : s;
/* a typed key as a grid letter, or '' (a Greek letter typed with its breathing keeps it) */
function keyLetter(k) {
  if (!k || k.length !== 1) return '';
  if (GREEK) {
    const m = UI.KEYMAP[k.toLowerCase()];
    if (m && m !== ';') return m === 'ς' ? 'σ' : m;
    const g = gridOf(k);
    return g.length === 1 && okLetters(g) ? g : '';
  }
  const l = k.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  return /^[a-z]$/.test(l) ? l : '';
}
/* the keys for the marks: [ rough, ] smooth, \ (or |) iota subscript */
const MARK_KEY = { '[': ROUGH, ']': SMOOTH, '\\': ISUB, '|': ISUB };
/* put a mark on a letter, or take it off if it is already there; '' if the letter cannot take it */
function withMark(ch, m) {
  const d = String(ch).normalize('NFD'), b = d.charAt(0);
  if (m === ISUB ? !'αηω'.includes(b) : !'αεηιουωρ'.includes(b)) return '';
  const br = d.includes(ROUGH) ? ROUGH : d.includes(SMOOTH) ? SMOOTH : '', is = d.includes(ISUB);
  const nb = m === ISUB ? br : (br === m ? '' : m), ni = m === ISUB ? !is : is;
  return (b + nb + (ni ? ISUB : '')).normalize('NFC');
}

/* ---------------- what to practise ---------------- */
const CASE_NAME = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const G_NAME = { m: 'masculine', f: 'feminine', n: 'neuter' };
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const TENSE_NAME = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', plup: 'pluperfect', aor: 'aorist' };

const SETS = GREEK ? [
  { id: 'n1f', group: 'Nouns', label: '1st declension feminine (-η, -α)', from: 'l1', kind: 'noun', decl: ['1f'], topic: 'n1f' },
  { id: 'n1m', group: 'Nouns', label: '1st declension masculine (-ης, -ας)', from: 'l1', kind: 'noun', decl: ['1m'], topic: 'n1m' },
  { id: 'n2', group: 'Nouns', label: '2nd declension (-ος, -ον)', from: 'l1', kind: 'noun', decl: ['2'], topic: 'n2' },
  { id: 'n3', group: 'Nouns', label: '3rd declension', from: 'l2', kind: 'noun', decl: ['3'], topic: 'n3' },
  { id: 'nall', group: 'Nouns', label: 'Nouns of every declension', from: 'l1', kind: 'noun', decl: null },
  { id: 'v_pres', group: 'Verbs', label: 'Present tense', from: 'l1', kind: 'verb', tenses: ['pres'], topic: 'v_pres' },
  { id: 'v_fut', group: 'Verbs', label: 'Future tense', from: 'l1', kind: 'verb', tenses: ['fut'], topic: 'v_fut' },
  { id: 'v_impf', group: 'Verbs', label: 'Imperfect tense', from: 'l1', kind: 'verb', tenses: ['impf'], topic: 'v_impf' },
  { id: 'v_aor', group: 'Verbs', label: 'Aorist tense', from: 'l2', kind: 'verb', tenses: ['aor'], topic: 'v_aor' },
  { id: 'v_all', group: 'Verbs', label: 'Every tense at this level', from: 'l1', kind: 'verb', tenses: null },
  { id: 'adj', group: 'Adjectives', label: 'Adjectives (-ος, -η, -ον and -ος, -α, -ον)', from: 'l1', kind: 'adj', topic: 'adj' },
  { id: 'mix', group: 'Vocabulary', label: 'Mixed: nouns, verbs and adjectives', from: 'l1', kind: 'mix' },
  { id: 'small', group: 'Vocabulary', label: 'Little words: conjunctions, prepositions, adverbs and pronouns', from: 'l1', kind: 'small' },
  { id: 'names', group: 'The alphabet', label: 'Greek names: gods, heroes and places, spelt in Greek letters', from: 'l1', kind: 'names', topic: 'tr_gk' }
] : [
  { id: 'n1', group: 'Nouns', label: '1st declension nouns', from: 'y5', kind: 'noun', decl: [1] },
  { id: 'n2', group: 'Nouns', label: '2nd declension nouns', from: 'y5', kind: 'noun', decl: [2] },
  { id: 'n3', group: 'Nouns', label: '3rd declension nouns', from: 'ce2', kind: 'noun', decl: [3], topic: 'n3' },
  { id: 'n5', group: 'Nouns', label: '5th declension nouns', from: 'ce3', kind: 'noun', decl: [5], topic: 'n5' },
  { id: 'n4', group: 'Nouns', label: '4th declension nouns', from: 'sch', kind: 'noun', decl: [4], topic: 'n4' },
  { id: 'nall', group: 'Nouns', label: 'Nouns of every declension', from: 'y5', kind: 'noun', decl: null },
  { id: 'v_pres', group: 'Verbs', label: 'Present tense', from: 'y5', kind: 'verb', tenses: ['pres'] },
  { id: 'v_impf', group: 'Verbs', label: 'Imperfect tense', from: 'ce1', kind: 'verb', tenses: ['impf'], topic: 'v_impf' },
  { id: 'v_perf', group: 'Verbs', label: 'Perfect tense', from: 'ce1', kind: 'verb', tenses: ['perf'], topic: 'v_perf' },
  { id: 'v_fut', group: 'Verbs', label: 'Future tense', from: 'ce2', kind: 'verb', tenses: ['fut'], topic: 'v_fut' },
  { id: 'v_plup', group: 'Verbs', label: 'Pluperfect tense', from: 'ce2', kind: 'verb', tenses: ['plup'], topic: 'v_plup' },
  { id: 'v_pass', group: 'Verbs', label: 'Passive: present, imperfect and future', from: 'ce3', kind: 'verb', tenses: ['pres', 'impf', 'fut'], pass: true, topic: 'v_pass' },
  { id: 'v_all', group: 'Verbs', label: 'Every tense at this level', from: 'ce1', kind: 'verb', tenses: null },
  { id: 'a12', group: 'Adjectives', label: '-us, -a, -um adjectives', from: 'y5', kind: 'adj', type: 12, topic: 'adj12' },
  { id: 'a3', group: 'Adjectives', label: '3rd declension adjectives', from: 'ce2', kind: 'adj', type: 3, topic: 'adj3' },
  { id: 'comp', group: 'Adjectives', label: 'Comparatives and superlatives', from: 'ce2', kind: 'comp', topic: 'comp' },
  { id: 'mix', group: 'Vocabulary', label: 'Mixed: nouns, verbs and adjectives', from: 'y5', kind: 'mix' },
  { id: 'small', group: 'Vocabulary', label: 'Adverbs, conjunctions and prepositions', from: 'y5', kind: 'small' }
];
const SET = Object.fromEntries(SETS.map(s => [s.id, s]));
/* sets with one kind of clue only (no grammar forms): the little words, and the Greek names */
const oneWay = set => set.kind === 'small' || set.kind === 'names';
const setsNow = () => SETS.filter(s => atLeast(s.from));
const curSet = () => { const s = SET[opt.set]; return s && atLeast(s.from) ? s : setsNow()[0]; };
const CONJ = [['all', 'All'], ['1', '1st'], ['2', '2nd'], ['3', '3rd'], ['4', '4th'], ['5', 'Mixed (3½)']];

/* A teacher's link (?lv=ce1&t=v_perf) or the homepage's grammar-point chooser picks the set. */
(function fromLink() {
  const u = TL.freshLink(); if (!u) return;
  const t = (u.get('t') || '').split(',').filter(Boolean);
  const MAP = GREEK ? { n1f: 'n1f', n1m: 'n1m', n2: 'n2', n3: 'n3', v_pres: 'v_pres', v_fut: 'v_fut', v_impf: 'v_impf', v_aor: 'v_aor', adj: 'adj', voc_noun: 'mix', voc_verb: 'mix', voc_adj: 'mix', voc_other: 'small' }
    : { n1_na: 'n1', n1_all: 'n1', n2_na: 'n2', n2_all: 'n2', n3: 'n3', n4: 'n4', n5: 'n5', v_pres12: 'v_pres', v_pres345: 'v_pres', v_sum: 'v_pres', v_impf: 'v_impf', v_perf: 'v_perf',
        v_fut: 'v_fut', v_plup: 'v_plup', v_pass: 'v_pass', adj12: 'a12', adj3: 'a3', comp: 'comp', voc_noun: 'mix', voc_verb: 'mix', voc_adj: 'mix', voc_adv: 'small', voc_conj: 'small', voc_prep: 'small' };
  const sets = uniq(t.map(x => MAP[x]).filter(Boolean));
  if (sets.length === 1) opt.set = sets[0];
  else if (sets.length > 1 && sets.every(s => /^v_/.test(s))) opt.set = 'v_all';
  else if (sets.length > 1 && sets.every(s => /^n/.test(s))) opt.set = 'nall';
  if (SET[u.get('set')]) opt.set = u.get('set');
  /* the Greek names are for the Alphabet area: opened from anywhere else, go back to the usual words */
  else if (opt.set === 'names' && u.get('from') && u.get('from') !== 'grammata') opt.set = 'mix';
  if (MODES.includes(u.get('mode'))) opt.mode = u.get('mode');
})();

/* ---------------- clues: vocabulary (across) ---------------- */
function vocabWords(pos, test) {
  const t = tier(), p = prevTier();
  const base = TL.words().filter(w => pos.includes(w.pos) && (!test || test(w)));
  let list = base.filter(w => w.tier <= t && (!opt.onlyNew || w.tier > p));
  if (list.length < 8) list = base.filter(w => w.tier <= t);
  for (let tt = t + 1; list.length < 8 && tt <= 6; tt++) list = base.filter(w => w.tier <= tt);
  return list;
}
function vocabClue(w) {
  const head = String(w.ans[0] || w.head).split(/\s*\/\s*|,\s*/)[0];
  const g = gridOf(head);
  if (!okLetters(g) || g.length < 2) return null;
  return { g, show: GREEK ? head : head, clue: w.en, kind: 'voc', lem: 'voc:' + g, topic: TL.topicOf(w), dict: w.dict, en: w.en, pos: w.pos };
}
/* the Greek names (CE Questions 1 and 2): the clue is the name in English letters, the answer the Greek */
function namePool() {
  const NM = LC.D.NAMES || [], EN = LC.D.ENGLISH_NAMES || {};
  const long = w => GK.translitLong ? GK.translitLong(w) : GK.transliterate(w, true);
  return shuffle(NM.map(r => {
    const g = gridOf(r[0]); if (!okLetters(g) || g.length < 3) return null;
    const lit = long(r[0]), fam = (EN[r[1]] || [])[0];
    const plain = x => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const usual = fam && plain(fam) !== plain(lit) && plain(fam) !== plain(r[1]) ? ` (${fam})` : '';
    const what = (/^[aeiou]/.test(r[2]) ? 'an ' : 'a ') + r[2];
    return { g, show: r[0], clue: `${lit}${usual}, ${what}`, kind: 'voc', name: true, lem: 'nm:' + g, topic: 'tr_gk', en: `${fam || r[1]}, ${what}`, pos: 'name' };
  }).filter(Boolean));
}
function acrossPool(set) {
  if (set.kind === 'names') return namePool();
  let pos, test = null;
  if (set.kind === 'noun') { pos = ['noun'];
    if (set.decl) test = GREEK ? (w => set.decl.includes(w.sub.decl)) : (w => set.decl.map(String).includes(w.sub.decl)); }
  else if (set.kind === 'verb') { pos = ['verb'];
    if (!GREEK && opt.conj !== 'all') test = w => w.sub.conj === (opt.conj === '5' ? 'mixed' : opt.conj); }
  else if (set.kind === 'adj' || set.kind === 'comp') { pos = ['adjective'];
    if (!GREEK && set.type) test = w => w.sub.adj === (set.type === 12 ? '212' : '3');
    /* comparatives: the adjectives that have them on the list */
    if (set.kind === 'comp') { const has = new Set(LC.D.COMPARISON.map(r => r[0])); if (vocabWords(['adjective'], w => has.has(w.head)).length >= 6) test = w => has.has(w.head); } }
  else if (set.kind === 'small') pos = ['adverb', 'conjunction', 'preposition'].concat(GREEK ? ['pronoun'] : []);
  else pos = ['noun', 'verb', 'adjective'];
  /* Greek proper names (Ἀθῆναι) are not vocabulary to test */
  const list = vocabWords(pos, w => (!test || test(w)) && !(GREEK && /^[Α-ΩἈ-Ὧ]/.test(w.head) && w.pos === 'noun'));
  return dedupeEnglish(list.map(vocabClue).filter(Boolean));
}
/* two words that mean the same in English would make a clue with two answers */
function dedupeEnglish(list) {
  const out = [];
  shuffle(list).forEach(c => { if (!out.some(o => o.g === c.g || TL.overlaps(o.en, c.en))) out.push(c); });
  return out;
}

/* ---------------- clues: grammar (down) ---------------- */
function nounsFor(set) {
  const t = tier();
  if (GREEK) {
    const declOf = n => n.t[0] === '3' ? '3' : n.t[0] === '2' ? '2' : (n.t === '1m' || n.t === '1ma') ? '1m' : '1f';
    let tt = t, list = [];
    for (; tt <= 3 && list.length < 4; tt++) list = GK.NOUNS.filter(n => n.t !== 'x' && !n.proper && n.tier <= tt && (!set.decl || set.decl.includes(declOf(n))));
    return list.map(n => ({ lem: n.nom, dict: GK.nounDict(n), en: n.enS || n.en, forms: GK.decline(n), cases: GK.CASES, decl: declOf(n), g: n.g }));
  }
  let tt = t, list = [];
  for (; tt <= 6 && list.length < 4; tt++) list = LC.D.NOUNS.filter(n => n.tier <= tt && (!set.decl || set.decl.includes(n.decl)));
  return list.map(n => ({ lem: n.nom, dict: `${n.nom}, ${n.gen}, ${n.g}.`, en: n.en, forms: LC.decline(n), cases: LC.kit.CASES, decl: n.decl, g: n.g }));
}
/* Year 5 learns the subject and object (nominative and accusative) only */
const casesAllowed = () => (!GREEK && level() === 'y5') ? ['nom', 'acc'] : ['nom', 'voc', 'acc', 'gen', 'dat', 'abl'];
function nounTopic(n) {
  if (GREEK) return { '1f': 'n1f', '1m': 'n1m', '2': 'n2', '3': 'n3' }[n.decl];
  if (n.decl <= 2) return `n${n.decl}_${level() === 'y5' ? 'na' : 'all'}`;
  return 'n' + n.decl;
}
/* For Save Rome from the Gauls: every way a form can be parsed (puellae: genitive or dative singular, or nominative or vocative plural),
   so that any right answer to the bonus question counts. */
const gendersOf = g => g === 'c' ? ['m', 'f'] : String(g || '').split(/[\/ ]/).filter(x => 'mfn'.includes(x) && x);
function nounParses(n) {
  const map = new Map();
  ['sg', 'pl'].forEach(num => (n.forms[num] || []).forEach((f, i) => {
    if (!f) return; const k = gridOf(f); if (!map.has(k)) map.set(k, []);
    gendersOf(n.g).forEach(gender => map.get(k).push({ case: n.cases[i], num, gender }));
  }));
  return map;
}
function nounDowns(set) {
  const out = [], allowed = casesAllowed();
  nounsFor(set).forEach(n => { const pm = nounParses(n); ['sg', 'pl'].forEach(num => {
    const arr = n.forms[num]; if (!arr) return;
    arr.forEach((f, i) => {
      const c = n.cases[i]; if (!allowed.includes(c) || !f) return;
      /* the nominative singular is the word itself: that is the vocabulary clue's job */
      if (gridOf(f) === gridOf(n.lem) && ['nom', 'voc', 'acc'].includes(c)) return;
      /* a vocative is only worth asking for where it differs from the nominative (serve, λόγε) */
      if (c === 'voc' && gridOf(f) === gridOf(arr[n.cases.indexOf('nom')])) return;
      out.push({ g: gridOf(f), show: showForm(f), clue: `${CASE_NAME[c]} ${NUM_NAME[num]} of ${n.lem}`, kind: 'gram', lem: n.lem, topic: nounTopic(n),
        explain: `${showForm(f)} is the ${CASE_NAME[c]} ${NUM_NAME[num]} of ${n.dict} (${n.en}).`,
        pos: 'noun', fields: ['case', 'num', 'gender'], parses: pm.get(gridOf(f)), dict: n.dict, en: n.en });
    });
  }); });
  return out;
}
function tensesFor(set) {
  if (set.tenses) return set.tenses;
  if (GREEK) return ['pres', 'fut', 'impf'].concat(atLeast('l2') ? ['aor'] : []);
  return ['pres'].concat(atLeast('ce1') ? ['impf', 'perf'] : [], atLeast('ce2') ? ['fut', 'plup'] : []);
}
function verbTopic(v, tense, pass) {
  if (GREEK) return 'v_' + tense;
  if (pass) return 'v_pass';
  if (v.irr) return v.lemma === 'sum' ? (tense === 'pres' ? 'v_sum' : 'v_sumpast') : (['possum', 'eo'].includes(v.lemma) ? 'v_irreg2' : 'v_irreg3');
  if (tense === 'pres') return v.conj <= 2 ? 'v_pres12' : 'v_pres345';
  return 'v_' + tense;
}
function verbDowns(set) {
  const out = [], tenses = tensesFor(set), t = tier();
  if (GREEK) {
    let list = [];
    for (let tt = t; tt <= 3 && list.length < 4; tt++) list = GK.VERBS.filter(v => v.tier <= tt && !/\s/.test(v.lemma) && GK.tenseForms(v, 'pres'));
    const allT = uniq(tenses.concat(tensesFor({ tenses: null })));
    list.forEach(v => {
      const pm = new Map();
      allT.forEach(tn => (GK.tenseForms(v, tn) || []).forEach((f, p) => { if (!f) return; const k = gridOf(f); if (!pm.has(k)) pm.set(k, []); pm.get(k).push({ person: String(p % 3 + 1), num: p < 3 ? 'sg' : 'pl', tense: tn }); }));
      tenses.forEach(tn => {
      const F = GK.tenseForms(v, tn); if (!F) return;
      F.forEach((f, p) => {
        if (!f || (tn === 'pres' && p === 0)) return;
        out.push({ g: gridOf(f), show: showForm(f), clue: `${PERS[p]}, ${TENSE_NAME[tn]} tense of ${v.lemma}`, kind: 'gram', lem: v.lemma, topic: verbTopic(v, tn),
          explain: `${showForm(f)} is the ${PERS[p]}, ${TENSE_NAME[tn]} tense of ${v.lemma} (I ${v.en}).`,
          pos: 'verb', fields: ['person', 'num', 'tense'], parses: pm.get(gridOf(f)), dict: v.lemma, en: 'I ' + v.en });
      });
    }); });
    return out;
  }
  const conjOK = v => opt.conj === 'all' || String(v.conj) === opt.conj;
  let list = [];
  for (let tt = t; tt <= 6 && list.length < 4; tt++) list = LC.D.VERBS.filter(v => v.tier <= tt && conjOK(v) && (!set.pass || v.t));
  if (opt.conj === 'all' && !set.pass) list = list.concat(Object.values(LC.IRR).filter(v => v.tier <= t && tenses.some(tn => v.t[tn])));
  const allT = uniq(tenses.concat(tensesFor({ tenses: null })));
  list.forEach(v => {
    const cells = LC.verbCells(v, { tenses: tenses.filter(tn => !v.irr || v.t[tn]), pass: !!set.pass }).filter(c => c.voice === (set.pass ? 'pass' : 'act'));
    const pm = new Map();
    LC.verbCells(v, { tenses: allT.filter(tn => !v.irr || v.t[tn]), pass: !!set.pass }).filter(c => c.voice === (set.pass ? 'pass' : 'act') && (!c.mood || c.mood === 'ind') && c.p != null)
      .forEach(c => { const k = gridOf(c.f); if (!pm.has(k)) pm.set(k, []); pm.get(k).push({ person: String(c.p % 3 + 1), num: c.p < 3 ? 'sg' : 'pl', tense: c.tense }); });
    cells.forEach(c => {
      if (/\s/.test(c.f) || c.f === v.lemma) return;
      out.push({ g: gridOf(c.f), show: c.f, clue: `${PERS[c.p]}, ${TENSE_NAME[c.tense]} ${set.pass ? 'passive' : 'tense'} of ${v.lemma}`, kind: 'gram', lem: v.lemma, topic: verbTopic(v, c.tense, set.pass),
        explain: `${c.f} is the ${PERS[c.p]}, ${TENSE_NAME[c.tense]} ${set.pass ? 'passive' : 'tense'} of ${v.lemma}${c.en ? `: “${c.en}”` : ''}.`,
        pos: 'verb', fields: ['person', 'num', 'tense'], parses: pm.get(gridOf(c.f)), dict: v.lemma, en: 'I ' + v.en });
    });
  });
  return out;
}
function adjDowns(set) {
  const out = [], allowed = casesAllowed(), t = tier();
  const ADJ = GREEK ? GK.ADJ : LC.kit.ADJ;
  let list = [];
  for (let tt = t; tt <= 6 && list.length < 3; tt++) list = ADJ.filter(a => a.tier <= tt && (GREEK || !set.type || a.type === set.type));
  const CASES = GREEK ? GK.CASES : LC.kit.CASES;
  list.forEach(a => {
    const F = GREEK ? GK.adjForms(a) : LC.adjForms(a);
    const pm = new Map();
    ['m', 'f', 'n'].forEach(gd => ['sg', 'pl'].forEach(num => ((F[gd] && F[gd][num]) || []).forEach((f, i) => { if (!f) return; const k = gridOf(f); if (!pm.has(k)) pm.set(k, []); pm.get(k).push({ gender: gd, case: CASES[i], num }); })));
    ['m', 'f', 'n'].forEach(gd => ['sg', 'pl'].forEach(num => {
      const arr = F[gd] && F[gd][num]; if (!arr) return;
      arr.forEach((f, i) => {
        const c = CASES[i]; if (!allowed.includes(c) || !f || gridOf(f) === gridOf(a.lemma)) return;
        if (c === 'voc' && gridOf(f) === gridOf(arr[CASES.indexOf('nom')])) return;
        out.push({ g: gridOf(f), show: showForm(f), clue: `${G_NAME[gd]} ${CASE_NAME[c]} ${NUM_NAME[num]} of ${a.lemma}`, kind: 'gram', lem: a.lemma,
          topic: GREEK ? 'adj' : (a.type === 12 ? 'adj12' : 'adj3'), explain: `${showForm(f)} is the ${G_NAME[gd]} ${CASE_NAME[c]} ${NUM_NAME[num]} of ${a.lemma} (${a.en}).`,
          pos: 'adjective', fields: ['gender', 'case', 'num'], parses: pm.get(gridOf(f)), dict: a.lemma, en: a.en });
      });
    }));
  });
  return out;
}
function compDowns() {
  const t = tier(), out = [];
  const tierOfAdj = lem => { const a = LC.kit.ADJ.find(x => x.lemma === lem); return a ? a.tier : 3; };
  LC.D.COMPARISON.filter(r => tierOfAdj(r[0]) <= Math.max(t, 3)).forEach(r => {
    out.push({ g: gridOf(r[1]), show: r[1], clue: `comparative of ${r[0]} (nominative singular)`, kind: 'gram', lem: r[0], topic: 'comp', explain: `${r[1]} is the comparative of ${r[0]}: “${r[4]}”.`, pos: 'adjective', fields: ['degree'], parses: [{ degree: 'comp' }] });
    out.push({ g: gridOf(r[2]), show: r[2], clue: `superlative of ${r[0]} (masculine nominative singular)`, kind: 'gram', lem: r[0], topic: 'comp', explain: `${r[2]} is the superlative of ${r[0]}: “${r[5]}”.`, pos: 'adjective', fields: ['degree'], parses: [{ degree: 'sup' }] });
  });
  return out;
}
function downPool(set) {
  let list;
  if (set.kind === 'noun') list = nounDowns(set);
  else if (set.kind === 'verb') list = verbDowns(set);
  else if (set.kind === 'adj') list = adjDowns(set);
  else if (set.kind === 'comp') list = compDowns();
  else if (set.kind === 'mix') list = nounDowns({ decl: null }).concat(verbDowns({ tenses: null }), adjDowns({}));
  else return null; /* small words: both directions are vocabulary */
  const seen = new Set();
  return mixKinds(shuffle(list).filter(c => okLetters(c.g) && c.g.length >= 2 && !seen.has(c.g) && seen.add(c.g)));
}
/* deal the clues out by kind ("genitive plural", "3rd person singular, perfect tense"...) so one puzzle asks for many different forms */
function mixKinds(list) {
  const by = new Map();
  list.forEach(c => { const k = c.clue.replace(/ of \S+.*$/, ''); if (!by.has(k)) by.set(k, []); by.get(k).push(c); });
  const piles = shuffle([...by.values()]), out = [];
  for (let i = 0; out.length < list.length; i++) piles.forEach(p => { if (p[i]) out.push(p[i]); });
  return out;
}
/* the two sets of clues: [across (vocabulary), down (grammar)] */
function cluePools(set) {
  const A = acrossPool(set).filter(c => c.g.length >= 3), D = downPool(set);
  if (D) return [A, D.filter(c => c.g.length >= 3)];
  const half = Math.ceil(A.length / 2);
  return [A.slice(0, half), A.slice(half)];
}

/* ======================= MAKING A CROSSWORD ======================= */
const SIZES = { s: { words: 8, max: 11, label: 'Small' }, m: { words: 12, max: 13, label: 'Medium' }, l: { words: 16, max: 15, label: 'Large' } };
function buildCrossword(A, D, target, maxN) {
  let best = null;
  const score = r => r.words.length * 100 + r.cross * 6 - r.area * .4 - Math.abs(r.nA - r.nD) * 25;
  for (let attempt = 0; attempt < 70; attempt++) {
    const r = tryCrossword(shuffle(A), mixKinds(shuffle(D)), target, maxN);
    if (r && (!best || score(r) > score(best))) best = r;
    if (best && best.words.length >= target && attempt >= 20) break;
  }
  return best;
}
function tryCrossword(A, D, target, maxN) {
  const cells = new Map(), words = [], used = new Set(), perLem = {};
  const key = (r, c) => r + ',' + c;
  let minR = 0, maxR = 0, minC = 0, maxC = 0, cross = 0;
  const fits = w => w.g.length <= maxN && !used.has(w.g) && (perLem[w.lem] || 0) < (w.kind === 'gram' ? 2 : 1);
  function place(w, r, c, dir) {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0;
    const word = Object.assign({}, w, { r, c, dir });
    for (let i = 0; i < w.g.length; i++) {
      const k = key(r + dr * i, c + dc * i);
      const cell = cells.get(k) || { ch: w.g[i] };
      if (cell[dir === 'a' ? 'd' : 'a'] != null) cross++;
      cell[dir] = words.length; cells.set(k, cell);
    }
    words.push(word); used.add(w.g); perLem[w.lem] = (perLem[w.lem] || 0) + 1;
    minR = Math.min(minR, r); minC = Math.min(minC, c);
    maxR = Math.max(maxR, r + dr * (w.g.length - 1)); maxC = Math.max(maxC, c + dc * (w.g.length - 1));
  }
  function check(w, r, c, dir) {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0, L = w.g.length;
    if (Math.max(maxR, r + dr * (L - 1)) - Math.min(minR, r) >= maxN) return -1;
    if (Math.max(maxC, c + dc * (L - 1)) - Math.min(minC, c) >= maxN) return -1;
    if (cells.has(key(r - dr, c - dc)) || cells.has(key(r + dr * L, c + dc * L))) return -1;
    let n = 0;
    for (let i = 0; i < L; i++) {
      const rr = r + dr * i, cc = c + dc * i, cell = cells.get(key(rr, cc));
      if (cell) { if (cell.ch !== w.g[i] || cell[dir] != null) return -1; n++; }
      else if (cells.has(key(rr + dc, cc + dr)) || cells.has(key(rr - dc, cc - dr))) return -1;
    }
    return n;
  }
  function bestSpot(pool, dir) {
    let best = null;
    const other = dir === 'a' ? 'd' : 'a';
    const cand = pool.filter(fits).slice(0, 40);
    cand.forEach(w => {
      for (const [k, cell] of cells) {
        if (cell[dir] != null || cell[other] == null) continue;
        const [r, c] = k.split(',').map(Number);
        for (let i = 0; i < w.g.length; i++) {
          if (w.g[i] !== cell.ch) continue;
          const r0 = dir === 'd' ? r - i : r, c0 = dir === 'a' ? c - i : c;
          const n = check(w, r0, c0, dir);
          if (n < 1) continue;
          const s = n * 10 + Math.random() * 8 + Math.min(w.g.length, 8) * .6;
          if (!best || s > best.s) best = { s, w, r: r0, c: c0 };
        }
      }
    });
    return best;
  }
  const first = A.find(w => w.g.length >= 5 && w.g.length <= Math.min(9, maxN)) || A.find(w => w.g.length <= maxN);
  if (!first) return null;
  place(first, 0, 0, 'a');
  while (words.length < target) {
    const nA = words.filter(w => w.dir === 'a').length, nD = words.length - nA;
    const order = nD <= nA ? ['d', 'a'] : ['a', 'd'];
    let done = false;
    for (const dir of order) {
      const s = bestSpot(dir === 'a' ? A : D, dir);
      if (s) { place(s.w, s.r, s.c, dir); done = true; break; }
    }
    if (!done) break;
  }
  const nA = words.filter(w => w.dir === 'a').length;
  return { words, cells, minR, minC, H: maxR - minR + 1, W: maxC - minC + 1, area: (maxR - minR + 1) * (maxC - minC + 1), cross, nA, nD: words.length - nA };
}
/* turn the layout into a numbered grid */
function finishCrossword(r) {
  const H = r.H, W = r.W;
  const grid = Array.from({ length: H }, () => Array(W).fill(null));
  r.words.forEach(w => { w.r -= r.minR; w.c -= r.minC; w.cells = [];
    for (let i = 0; i < w.g.length; i++) { const rr = w.r + (w.dir === 'd' ? i : 0), cc = w.c + (w.dir === 'a' ? i : 0);
      grid[rr][cc] = grid[rr][cc] || { ch: w.g[i], val: '', a: null, d: null, num: 0 };
      grid[rr][cc][w.dir] = w; w.cells.push([rr, cc]); } });
  let n = 0;
  for (let rr = 0; rr < H; rr++) for (let cc = 0; cc < W; cc++) {
    const starts = r.words.filter(w => w.r === rr && w.c === cc);
    if (starts.length) { n++; grid[rr][cc].num = n; starts.forEach(w => { w.num = n; }); }
  }
  const words = r.words.slice().sort((a, b) => (a.dir === b.dir ? a.num - b.num : a.dir === 'a' ? -1 : 1));
  return { grid, H, W, words };
}

/* ======================= MAKING A WORD SEARCH ======================= */
const WS = { s: { n: 10, words: 8 }, m: { n: 12, words: 12 }, l: { n: 14, words: 16 } };
const DIRS = {
  easy: { label: 'Easy: across and down', d: [[0, 1], [1, 0]] },
  diag: { label: 'Diagonals too', d: [[0, 1], [1, 0], [1, 1], [-1, 1]] },
  hard: { label: 'Backwards too', d: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] }
};
const dirsNow = () => DIRS[opt.dirs] ? opt.dirs : (['y5', 'y6'].includes(level()) || GREEK ? 'easy' : 'diag');
function buildSearch(A, D) {
  const Z = WS[opt.size] || WS.m, N = Z.n, dirs = DIRS[dirsNow()].d;
  const grid = Array.from({ length: N }, () => Array(N).fill(''));
  const chosen = [];
  const clash = g => chosen.some(w => w.g.includes(g) || g.includes(w.g) || w.g.includes([...g].reverse().join('')));
  const perLem = {};
  const take = (pool, n) => { let k = 0; for (const w of pool) { if (k >= n) break; if (w.g.length < 3 || w.g.length > N || clash(w.g) || (perLem[w.lem] || 0) >= 2) continue; if (tryPlace(w)) { k++; perLem[w.lem] = (perLem[w.lem] || 0) + 1; } } };
  function tryPlace(w) {
    let best = null;
    for (let t = 0; t < 250; t++) {
      const [dr, dc] = pick(dirs), L = w.g.length;
      const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      const er = r + dr * (L - 1), ec = c + dc * (L - 1);
      if (er < 0 || er >= N || ec < 0 || ec >= N) continue;
      let ok = true, over = 0;
      for (let i = 0; i < L; i++) { const ch = grid[r + dr * i][c + dc * i]; if (ch && ch !== w.g[i]) { ok = false; break; } if (ch) over++; }
      if (!ok) continue;
      const s = over + Math.random();
      if (!best || s > best.s) best = { s, r, c, dr, dc };
      if (t > 60 && best) break;
    }
    if (!best) return false;
    const cells = [];
    for (let i = 0; i < w.g.length; i++) { const rr = best.r + best.dr * i, cc = best.c + best.dc * i; grid[rr][cc] = w.g[i]; cells.push([rr, cc]); }
    chosen.push(Object.assign({}, w, { cells, found: false }));
    return true;
  }
  const half = Math.ceil(Z.words / 2);
  /* the first few of each kind, longest placed first so they all fit */
  const firsts = (p, n) => p.slice(0, n * 3).sort((a, b) => b.g.length - a.g.length).concat(p.slice(n * 3));
  take(firsts(D, Z.words - half), Z.words - half);
  take(firsts(A, half), half);
  /* fill the gaps with letters from the hidden words, so the gaps give nothing away */
  let bag = chosen.map(w => w.g).join('') || (GREEK ? 'αβγδεζηθικλμνξοπρστυφχψω' : 'abcdefghilmnopqrstuv');
  /* Greek with breathings: a few more ἀ, ἁ, ᾳ among the gaps, so a breathing does not give away where a word starts */
  if (marksOn()) bag += [...bag].filter(c => c !== baseOf(c)).join('').repeat(2);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!grid[r][c]) grid[r][c] = bag[Math.floor(Math.random() * bag.length)];
  return { grid, N, words: chosen };
}

/* ======================= SETTINGS SCREEN ======================= */
function setup() {
  const N = NAMES[opt.mode];
  if (document.querySelector('.cw-wrap')) window.scrollTo(0, 0);
  UI.topbar(N.title, N.sub);
  const lv = level(), set = curSet();
  const groups = uniq(setsNow().map(s => s.group));
  const later = SETS.filter(s => !atLeast(s.from));
  const across = opt.mode === 'crossword' ? 'Across clues' : 'Half the clues';
  const HMN = opt.mode === 'hangman';
  const how = HMN && set.kind === 'names' ? `There are no clues: guess the hidden Greek name letter by letter. ${STORY.how}`
    : set.kind === 'names' ? 'All the clues are names of gods, heroes and places in English letters: spell them in Greek letters (ē is η, ō is ω, an h at the start is a rough breathing).'
    : HMN ? `There are no clues: guess the hidden ${LANG} word letter by letter. ${STORY.how} Then win bonus points: what part of speech is it?${opt.hmWords === 'forms' && !oneWay(set) ? ' With forms of the words, say its case, number and gender, or its person, number and tense, for more.' : ''}`
    : oneWay(set)
    ? `All the clues are vocabulary: English into ${LANG}.`
    : `<b>${across}</b> are vocabulary: English into ${LANG} (“${GREEK ? 'I loosen' : 'I capture'}” → <span class="lat">${GREEK ? 'λύω' : 'capio'}</span>). <b>${opt.mode === 'crossword' ? 'Down clues' : 'The rest'}</b> are grammar: the forms of the words (“3rd person plural, present tense of ${GREEK ? 'λύω' : 'facio'}” → <span class="lat">${GREEK ? 'λύουσι' : 'faciunt'}</span>).`;
  app.innerHTML = `<div class="pz-setup">
    <section class="panel"><h2>Which puzzle?</h2>
      <div class="chips" id="pzMode">${[['crossword', '✏️ Crossword'], ['search', '🔎 Word search'], ['hangman', STORY.chip]].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${opt.mode === v}">${l}</button>`).join('')}</div>
      <p class="muted small">${HMN ? STORY.myth : 'Every puzzle is new: the words and the clues are chosen afresh each time, even for the same grammar.'}</p></section>
    <section class="panel"><h2>Level <span>the words on your list up to this level</span></h2>
      <div class="chips" id="pzLv">${LC.levelsFor(lv).map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === lv}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(LC.LEVEL[lv].about)}</p>
      ${GREEK ? `<div class="label">Accents in the clues and answers</div><div class="chips" id="pzAcc">${[['auto', 'As in the syllabus'], ['on', 'Always show'], ['off', 'Never show']].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${UI.loadSettings().accents === v}">${l}</button>`).join('')}</div>
      <div class="label">Breathings and iota subscripts in the grid</div><div class="chips" id="pzMarks">${[['on', 'Put them in'], ['off', 'Leave them out']].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${(opt.marks === 'off' ? 'off' : 'on') === v}">${l}</button>`).join('')}</div>
      <p class="muted small">${HMN ? (opt.marks === 'off' ? 'The word is shown with plain letters: no accents, breathings or iota subscripts.' : 'The word is shown with its breathings and iota subscripts but no accents. You only guess the letter: guess α and every α, ἀ, ἁ and ᾳ in the word appears.') : `The grid never has accents, and you never type them. ${opt.marks === 'off' ? 'With breathings and iota subscripts left out, every square is a plain letter (ἁ, ἀ and ᾳ are all just α).' : `Breathings and iota subscripts are part of the word: ${opt.mode === 'crossword' ? 'type the letter, then <kbd>[</kbd> for a rough breathing, <kbd>]</kbd> for a smooth one or <kbd>\\</kbd> for an iota subscript (or use the buttons under the grid). Press the same key again to take it off.' : 'look for ἁ, ἀ or ᾳ, not just α.'}`}`}</p>` : ''}</section>
    <section class="panel"><h2>What do you want to practise?</h2>
      ${groups.map(g => `<div class="pz-group"><h4>${esc(g)}</h4><div class="chips">${setsNow().filter(s => s.group === g).map(s => `<button class="chip" data-set="${s.id}" aria-pressed="${s.id === set.id}">${esc(s.label)}</button>`).join('')}</div></div>`).join('')}
      ${set.kind === 'verb' && !GREEK ? `<div class="pz-group"><h4>Which conjugation?</h4><div class="chips" id="pzConj">${CONJ.map(([v, l]) => `<button class="chip" data-conj="${v}" aria-pressed="${opt.conj === v}">${l}</button>`).join('')}</div></div>` : ''}
      ${later.length ? `<p class="muted small">Later levels add: ${later.map(s => `${esc(s.label.charAt(0).toLowerCase() + s.label.slice(1))} (${esc(LC.LEVEL[s.from].short)})`).join('; ')}.</p>` : ''}
      <p class="pz-how">${how}${!GREEK && lv === 'y5' && ['noun', 'adj', 'mix'].includes(set.kind) ? ' At Year 5 the grammar clues use the nominative and accusative only.' : ''}</p></section>
    ${HMN ? hmSetupPanels(set) : ''}
    <section class="panel"><h2>Options</h2>
      <div class="label">${HMN ? 'How many words?' : 'Size'}</div>
      <div class="chips" id="pzSize">${Object.entries(SIZES).map(([v, z]) => `<button class="chip" data-v="${v}" aria-pressed="${opt.size === v}">${HMN ? hmSizeLabel(v) : `${z.label} (${opt.mode === 'crossword' ? 'about ' + z.words : WS[v].words} words)`}</button>`).join('')}</div>
      ${HMN ? `<div class="label">Wrong guesses allowed for each word</div>
      <div class="chips" id="pzLives">${LIVES.map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${livesNow() === v}">${l}</button>`).join('')}</div>` : ''}
      <div class="label">Words from</div>
      <div class="chips" id="pzNew"><button class="chip" data-v="0" aria-pressed="${!opt.onlyNew}">Every list up to ${esc(LC.LEVEL[lv].name)}</button><button class="chip" data-v="1" aria-pressed="${!!opt.onlyNew}">Only the new words for ${esc(LC.LEVEL[lv].name)}</button></div>
      ${opt.mode === 'search' ? `<div class="label">Which ways can words run?</div>
      <div class="chips" id="pzDirs">${Object.entries(DIRS).map(([v, d]) => `<button class="chip" data-v="${v}" aria-pressed="${dirsNow() === v}">${d.label}</button>`).join('')}</div>
      <div class="label">The list of words to find</div>
      <div class="chips" id="pzShow"><button class="chip" data-v="0" aria-pressed="${!opt.showWords}">Clues only: work out the ${LANG} first</button><button class="chip" data-v="1" aria-pressed="${!!opt.showWords}">Show the ${LANG} words too (easier)</button></div>` : ''}
    </section>
    <div class="row end"><button class="btn primary big" id="go">${opt.mode === 'crossword' ? 'Make my crossword' : HMN ? STORY.go : 'Make my word search'}</button></div></div>`;
  const chipRow = (id, fn) => { const el = $(id); if (el) el.onclick = e => { const c = e.target.closest('.chip'); if (!c) return; fn(c); saveOpt(); setup(); }; };
  chipRow('pzMode', c => { opt.mode = c.dataset.v; });
  chipRow('pzLv', c => { setLevel(c.dataset.lv); });
  chipRow('pzAcc', c => { const s = UI.loadSettings(); s.accents = c.dataset.v; UI.saveSettings(s); });
  chipRow('pzMarks', c => { opt.marks = c.dataset.v; });
  chipRow('pzConj', c => { opt.conj = c.dataset.conj; });
  chipRow('pzSize', c => { opt.size = c.dataset.v; });
  chipRow('pzNew', c => { opt.onlyNew = c.dataset.v === '1'; });
  chipRow('pzDirs', c => { opt.dirs = c.dataset.v; });
  chipRow('pzShow', c => { opt.showWords = c.dataset.v === '1'; });
  chipRow('pzLives', c => { opt.lives = +c.dataset.v; });
  chipRow('pzWords', c => { opt.hmWords = c.dataset.v; });
  chipRow('pzPlay', c => { opt.hmPlay = c.dataset.v; });
  chipRow('pzPlayers', c => { opt.hmN = +c.dataset.v; });
  app.querySelectorAll('.hm-name').forEach(inp => { inp.oninput = () => { opt.hmNames = opt.hmNames || []; opt.hmNames[+inp.dataset.i] = inp.value; saveOpt(); }; });
  hmTeams = null;
  if ($('pzTeams')) hmTeams = UI.teamSetup($('pzTeams'), { min: 1, max: 4, n: 1 });
  app.querySelectorAll('[data-set]').forEach(b => { b.onclick = () => { opt.set = b.dataset.set; saveOpt(); setup(); }; });
  $('go').onclick = () => { opt.set = curSet().id; saveOpt(); opt.mode === 'crossword' ? newCrossword() : opt.mode === 'hangman' ? newHangman() : newSearch(); };
}

/* ======================= PLAYING A CROSSWORD ======================= */
let P = null;
function noPuzzle() {
  app.innerHTML = `<section class="panel"><p>Sorry: there are not enough words at this level to make a puzzle from that. Try another grammar point, or every list up to this level.</p><button class="btn" id="b">Back to the settings</button></section>`;
  $('b').onclick = setup;
}
function newCrossword() {
  const set = curSet(), [A, D] = cluePools(set), Z = SIZES[opt.size] || SIZES.m;
  const r = (A.length && D.length) ? buildCrossword(A, D, Z.words, Z.max) : null;
  if (!r || r.words.length < 4) return noPuzzle();
  P = Object.assign(finishCrossword(r), { set, sel: null, done: false, checks: 0 });
  UI.topbar(NAMES.crossword.title, NAMES.crossword.sub, { level: level() });
  drawCrossword();
  window.scrollTo(0, 0);
  selectWord(P.words[0]);
}
function drawCrossword() {
  const G = P.grid;
  const across = P.words.filter(w => w.dir === 'a'), down = P.words.filter(w => w.dir === 'd');
  const small = oneWay(P.set);
  const clueLi = w => `<li data-w="${P.words.indexOf(w)}" class="${w.solved ? 'solved' : ''}"><b>${w.num}</b> <span class="ct">${esc(w.clue)}</span> <span class="len">(${w.g.length})</span>${w.revealed || w.solved ? ` <span class="lat ans">${esc(w.show)}</span>` : ''}</li>`;
  app.innerHTML = `<div class="pz-head"><span class="pz-topic">${esc(P.set.label)}${!GREEK && P.set.kind === 'verb' && opt.conj !== 'all' ? ` · ${esc(CONJ.find(c => c[0] === opt.conj)[1])} conjugation` : ''}</span>
      <span class="muted small">${across.length} across · ${down.length} down</span></div>
    <div class="cw-wrap">
      <div class="cw-left">
        <div class="cw-bar" id="cwBar" aria-live="polite"></div>
        <div class="cw-grid${GREEK ? ' gk' : ''}" id="cwGrid" style="--cols:${P.W};--rows:${P.H}" role="grid" aria-label="Crossword grid">
          ${G.map((row, r) => row.map((c, k) => c ? `<div class="cwc" data-r="${r}" data-c="${k}" role="gridcell">${c.num ? `<span class="n">${c.num}</span>` : ''}<span class="l"></span></div>` : '<div class="cwc blk"></div>').join('')).join('')}
          <input id="cwIn" class="cw-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type a letter" ${GREEK ? 'lang="el"' : ''}>
        </div>
        <div id="cwKb"></div>
        ${marksOn() ? '<p class="muted small cw-marks-tip">Breathings and iota subscripts: type the letter, then <kbd>[</kbd> rough (ἁ), <kbd>]</kbd> smooth (ἀ) or <kbd>\\</kbd> iota subscript (ᾳ). In a diphthong the breathing goes on the second vowel (οἰ). Press the key again to take it off.</p>' : ''}
        <div class="feedback" id="fb" role="status"></div>
        <div class="row cw-btns">
          <button class="btn primary" id="cwCheck">Check my answers</button>
          <button class="btn" id="cwLetter">Show a letter</button>
          <button class="btn" id="cwWord">Show this word</button>
          <button class="btn" id="cwAll">Show every answer</button>
        </div>
        <div class="row cw-btns">
          <button class="btn" id="cwNew">🔄 New crossword</button>
          <button class="btn" id="cwPrint">🖨️ Print</button>
          <button class="btn" id="cwSet">Change the settings</button>
        </div>
      </div>
      <div class="cw-clues">
        <section><h3>Across <small>${P.set.kind === 'names' ? 'names: into Greek letters' : small ? 'vocabulary' : `vocabulary: English into ${LANG}`}</small></h3><ol id="cwA">${across.map(clueLi).join('')}</ol></section>
        <section><h3>Down <small>${P.set.kind === 'names' ? 'names: into Greek letters' : small ? 'vocabulary' : 'grammar: give the form'}</small></h3><ol id="cwD">${down.map(clueLi).join('')}</ol></section>
      </div>
    </div>
    <div id="pzPrint" class="pz-print" aria-hidden="true"></div>`;
  P.el = Array.from({ length: P.H }, () => Array(P.W));
  app.querySelectorAll('.cwc[data-r]').forEach(d => { P.el[+d.dataset.r][+d.dataset.c] = d; });
  for (let r = 0; r < P.H; r++) for (let c = 0; c < P.W; c++) if (G[r][c]) paintCell(r, c);
  const inp = $('cwIn');
  $('cwGrid').addEventListener('click', e => {
    const d = e.target.closest('.cwc[data-r]'); if (!d) return;
    const r = +d.dataset.r, c = +d.dataset.c, cell = G[r][c];
    let dir = P.sel ? P.sel.dir : 'a';
    if (P.sel && P.sel.r === r && P.sel.c === c && cell.a && cell.d) dir = dir === 'a' ? 'd' : 'a';
    if (!cell[dir]) dir = dir === 'a' ? 'd' : 'a';
    select(r, c, dir);
  });
  app.querySelectorAll('.cw-clues li').forEach(li => { li.onclick = () => selectWord(P.words[+li.dataset.w]); });
  inp.addEventListener('keydown', onKey);
  inp.addEventListener('input', () => { const v = inp.value; inp.value = ''; [...v].forEach(ch => { if (marksOn() && MARK_KEY[ch]) return addMark(MARK_KEY[ch]); const l = keyLetter(ch); if (l) typeLetter(l); }); });
  if (GREEK) {
    const kb = $('cwKb'); kb.className = 'gkb cw-kb';
    kb.innerHTML = UI.KEYROWS.map(row => `<div class="gkr">${row.filter(ch => ch !== 'ς').map(ch => `<button type="button" class="gkk" data-c="${ch}">${ch}</button>`).join('')}</div>`).join('') +
      `<div class="gkr">${marksOn() ? `<button type="button" class="gkk wide" data-m="${ROUGH}" title="Rough breathing on the letter you have just typed (or press [)">῾ rough <small>[</small></button><button type="button" class="gkk wide" data-m="${SMOOTH}" title="Smooth breathing on the letter you have just typed (or press ])">᾿ smooth <small>]</small></button><button type="button" class="gkk wide" data-m="${ISUB}" title="Iota subscript under the α, η or ω you have just typed (or press \\)">ᾳ iota sub. <small>\\</small></button>` : ''}<button type="button" class="gkk wide" data-b="1">⌫ delete</button></div>`;
    kb.addEventListener('mousedown', e => e.preventDefault());
    kb.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || P.done) return; if (b.dataset.c) typeLetter(b.dataset.c); else if (b.dataset.m) addMark(b.dataset.m); else backspace(); });
  }
  $('cwCheck').onclick = checkAll;
  $('cwLetter').onclick = showLetter;
  $('cwWord').onclick = () => { const w = curWord(); if (w) revealWord(w); focusIn(); };
  $('cwAll').onclick = () => { P.words.forEach(w => { if (!w.solved) revealWord(w, true); }); finishCw(true); };
  $('cwNew').onclick = newCrossword;
  $('cwPrint').onclick = () => printPuzzle('crossword');
  $('cwSet').onclick = setup;
}
/* a letter in the grid: Greek σ at the end of a word is shown as ς */
function shownLetter(r, c, ch) {
  if (!ch) return '';
  if (GREEK && ch === 'σ') {
    const cell = P.grid[r][c], ends = ['a', 'd'].filter(d => cell[d]).map(d => { const w = cell[d], last = w.cells[w.cells.length - 1]; return last[0] === r && last[1] === c; });
    if (ends.length && ends.every(Boolean)) return 'ς';
  }
  return ch;
}
function paintCell(r, c) {
  const cell = P.grid[r][c], d = P.el[r][c];
  d.querySelector('.l').textContent = shownLetter(r, c, cell.val);
  d.classList.toggle('bad', !!cell.bad);
  d.classList.toggle('shown', !!cell.shown);
  d.classList.toggle('ok', !!cell.ok);
}
const curWord = () => P.sel ? P.grid[P.sel.r][P.sel.c][P.sel.dir] : null;
function focusIn() { const i = $('cwIn'); if (!i) return; try { i.focus({ preventScroll: true }); } catch (e) { i.focus(); } }
function select(r, c, dir) {
  P.sel = { r, c, dir }; P.last = null;
  const w = curWord();
  app.querySelectorAll('.cwc.on, .cwc.cur').forEach(d => d.classList.remove('on', 'cur'));
  if (w) w.cells.forEach(([rr, cc]) => P.el[rr][cc].classList.add('on'));
  P.el[r][c].classList.add('cur');
  app.querySelectorAll('.cw-clues li').forEach(li => li.classList.toggle('active', P.words[+li.dataset.w] === w));
  if (w) {
    $('cwBar').innerHTML = `<b>${w.num} ${w.dir === 'a' ? 'Across' : 'Down'}</b> ${esc(w.clue)} <span class="len">(${w.g.length} letters)</span>`;
    const li = app.querySelector(`.cw-clues li[data-w="${P.words.indexOf(w)}"]`);
    if (li && li.scrollIntoView && window.innerWidth > 820) li.scrollIntoView({ block: 'nearest' });
  }
  /* the hidden box that takes the typing sits over the cell, so phones keep it in view */
  const inp = $('cwIn'), d = P.el[r][c];
  inp.style.left = d.offsetLeft + 'px'; inp.style.top = d.offsetTop + 'px';
  focusIn();
}
function selectWord(w) {
  select(w.cells[0][0], w.cells[0][1], w.dir);
}
function move(dr, dc) {
  let r = P.sel.r + dr, c = P.sel.c + dc;
  while (r >= 0 && r < P.H && c >= 0 && c < P.W) { if (P.grid[r][c]) return select(r, c, P.grid[r][c][P.sel.dir] ? P.sel.dir : (P.sel.dir === 'a' ? 'd' : 'a')); r += dr; c += dc; }
}
function nextWord(back) {
  const i = P.words.indexOf(curWord()), n = P.words.length;
  for (let k = 1; k <= n; k++) { const w = P.words[(i + (back ? -k : k) + n * 2) % n]; if (!w.solved && !w.revealed) return selectWord(w); }
  selectWord(P.words[(i + (back ? -1 : 1) + n) % n]);
}
function onKey(e) {
  if (!P || P.done || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); backspace(); return; }
  if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); if (P.sel.dir !== 'a' && P.grid[P.sel.r][P.sel.c].a) return select(P.sel.r, P.sel.c, 'a'); move(0, k === 'ArrowLeft' ? -1 : 1); return; }
  if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); if (P.sel.dir !== 'd' && P.grid[P.sel.r][P.sel.c].d) return select(P.sel.r, P.sel.c, 'd'); move(k === 'ArrowUp' ? -1 : 1, 0); return; }
  if (k === 'Tab' || k === 'Enter') { e.preventDefault(); nextWord(e.shiftKey); return; }
  if (k === ' ') { e.preventDefault(); const cell = P.grid[P.sel.r][P.sel.c]; if (cell.a && cell.d) select(P.sel.r, P.sel.c, P.sel.dir === 'a' ? 'd' : 'a'); return; }
  if (marksOn() && MARK_KEY[k]) { e.preventDefault(); addMark(MARK_KEY[k]); return; }
  const l = keyLetter(k);
  if (l) { e.preventDefault(); typeLetter(l); }
}
/* a breathing or iota subscript goes on the letter just typed (the cursor has
   already moved on), or else on the square the cursor is in. So ἀ is a then ],
   and οἰ is ο, ι then ], as the breathing sits on the second vowel of a diphthong. */
function addMark(m) {
  if (!P.sel || P.done) return;
  const [r, c] = P.last || [P.sel.r, P.sel.c], cell = P.grid[r][c];
  if (!cell || !cell.val || cell.shown) return;
  const v = withMark(cell.val, m);
  if (!v) { UI.say($('fb'), m === ISUB ? 'An iota subscript goes only under α, η or ω.' : 'A breathing goes only on a vowel or ρ.', null); return; }
  cell.val = v; cell.bad = cell.ok = false; paintCell(r, c);
  if (P.words.every(x => wordDone(x))) finishCw(false);
}
function typeLetter(l) {
  if (!P.sel || P.done) return;
  const { r, c } = P.sel, cell = P.grid[r][c];
  if (!cell.shown) { cell.val = l; cell.bad = false; cell.ok = false; paintCell(r, c); }
  const w = curWord(), i = w.cells.findIndex(([rr, cc]) => rr === r && cc === c);
  /* on to the next square of the word (letters already there are typed over, so a whole word can be typed in one go) */
  const nx = w.cells[i + 1];
  if (nx) select(nx[0], nx[1], w.dir);
  P.last = [r, c];
  if (P.words.every(x => x.cells.every(([rr, cc]) => P.grid[rr][cc].val === P.grid[rr][cc].ch))) finishCw(false);
}
function backspace() {
  if (!P.sel || P.done) return;
  const { r, c } = P.sel, cell = P.grid[r][c];
  if (cell.val && !cell.shown) { cell.val = ''; cell.bad = cell.ok = false; paintCell(r, c); return; }
  const w = curWord(), i = w.cells.findIndex(([rr, cc]) => rr === r && cc === c);
  if (i > 0) { const [pr, pc] = w.cells[i - 1]; select(pr, pc, w.dir); const pcell = P.grid[pr][pc]; if (!pcell.shown) { pcell.val = ''; pcell.bad = pcell.ok = false; paintCell(pr, pc); } }
}
/* a word is "solved" once every letter is right; it is not marked until the pupil checks or finishes */
function wordDone(w) { return w.cells.every(([r, c]) => P.grid[r][c].val === P.grid[r][c].ch); }
function markClue(w) {
  const li = app.querySelector(`.cw-clues li[data-w="${P.words.indexOf(w)}"]`); if (!li) return;
  li.classList.toggle('solved', !!w.solved); li.classList.toggle('revealed', !!w.revealed);
  if ((w.solved || w.revealed) && !li.querySelector('.ans')) li.insertAdjacentHTML('beforeend', ` <span class="lat ans">${esc(w.show)}</span>`);
}
function checkAll() {
  P.checks++;
  let wrong = 0, empty = 0, marks = 0;
  for (let r = 0; r < P.H; r++) for (let c = 0; c < P.W; c++) {
    const cell = P.grid[r][c]; if (!cell) continue;
    if (!cell.val) { empty++; continue; }
    cell.bad = cell.val !== cell.ch; cell.ok = !cell.bad; if (cell.bad) { wrong++; if (baseOf(cell.val) === baseOf(cell.ch)) marks++; } paintCell(r, c);
  }
  P.words.forEach(w => { if (!w.solved && !w.revealed && wordDone(w)) { w.solved = true; markClue(w); record(w, true); } });
  const n = P.words.filter(w => w.solved).length;
  const markNote = marks ? ` ${marks === wrong ? (wrong === 1 ? 'It is the right letter, but' : 'They are the right letters, but') : `${marks} of them ${marks === 1 ? 'is the right letter, but' : 'are the right letters, but'}`} look again at the ${marks === 1 ? 'breathing or iota subscript' : 'breathings and iota subscripts'}.` : '';
  UI.say($('fb'), wrong ? `✗ ${wrong} letter${wrong === 1 ? ' is' : 's are'} not right yet (shown in red).${markNote} ${n} word${n === 1 ? '' : 's'} right so far.` : empty ? `✓ Everything you have written is right. ${n} word${n === 1 ? '' : 's'} finished; ${empty} square${empty === 1 ? '' : 's'} still to fill.` : '✓ All correct!', !wrong);
  focusIn();
}
function showLetter() {
  if (!P.sel || P.done) return;
  const w = curWord();
  const cellRC = w.cells.find(([r, c]) => P.grid[r][c].val !== P.grid[r][c].ch) || [P.sel.r, P.sel.c];
  const [r, c] = cellRC, cell = P.grid[r][c];
  cell.val = cell.ch; cell.shown = true; cell.bad = false; paintCell(r, c);
  [cell.a, cell.d].forEach(x => { if (x) x.helped = true; });
  select(r, c, w.dir);
  if (P.words.every(x => wordDone(x))) finishCw(false);
}
function revealWord(w, quiet) {
  w.cells.forEach(([r, c]) => { const cell = P.grid[r][c]; if (cell.val !== cell.ch) { cell.val = cell.ch; cell.shown = true; cell.bad = false; paintCell(r, c); } });
  if (!w.solved) { w.revealed = true; markClue(w); record(w, false); }
  if (!quiet && P.words.every(x => wordDone(x))) finishCw(false);
}
function record(w, ok) {
  if (w.recorded || !window.Progress) return; w.recorded = true;
  ok = ok && !w.helped;
  try {
    if (w.kind === 'voc') Progress.record({ ok, ask: `${LANG} for this English`, prompt: w.en, answer: w.show, lat: true, explain: `${w.dict || w.show} means “${w.en}”.`, topic: w.topic, topicLabel: LC.TOPIC[w.topic] ? LC.TOPIC[w.topic].label : 'Vocabulary' });
    else Progress.record({ ok, ask: 'Give the form', prompt: w.clue, answer: w.show, lat: true, explain: w.explain || '', topic: w.topic, topicLabel: LC.TOPIC[w.topic] ? LC.TOPIC[w.topic].label : (P || H).set.label });
  } catch (e) {}
}
function finishCw(gaveUp) {
  if (P.done) return; P.done = true;
  P.words.forEach(w => { if (!w.solved && !w.revealed && wordDone(w)) { w.solved = true; markClue(w); record(w, true); } else if (!w.solved && !w.revealed) revealWord(w, true); });
  for (let r = 0; r < P.H; r++) for (let c = 0; c < P.W; c++) { const cell = P.grid[r][c]; if (cell) { cell.bad = false; cell.ok = !cell.shown; paintCell(r, c); } }
  const own = P.words.filter(w => w.solved && !w.helped).length, N = P.words.length;
  const help = P.words.filter(w => w.revealed || w.helped);
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  if (gaveUp) { UI.say($('fb'), `Here are all the answers. You solved <b>${own}</b> of ${N} words by yourself.`, null); return; }
  if (own / N >= .8) UI.confetti();
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card pz-done"><h2>${GREEK ? 'Εὖγε!' : 'Optime!'} Crossword finished</h2>
    <div class="score">${own} / ${N}</div><p>words solved without help</p>
    ${help.length ? `<div class="review"><h3>Worth another look</h3><ul>${help.map(w => `<li>${esc(w.clue)}: <b class="lat">${esc(w.show)}</b></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="ovNew">Another crossword</button><button class="btn" id="ovSee">See the grid</button><button class="btn" id="ovSet">Change the settings</button></div></div>`;
  document.body.appendChild(ov);
  $('ovNew').onclick = () => { ov.remove(); newCrossword(); };
  $('ovSee').onclick = () => ov.remove();
  $('ovSet').onclick = () => { ov.remove(); setup(); };
  $('ovNew').focus();
}

/* ======================= PLAYING A WORD SEARCH ======================= */
let S = null;
function newSearch() {
  const set = curSet(), [A, D] = cluePools(set);
  const r = buildSearch(A, D);
  if (r.words.length < 4) return noPuzzle();
  S = Object.assign(r, { set, anchor: null, done: false, t0: Date.now(), hintsUsed: 0 });
  S.words.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'voc' ? -1 : 1));
  UI.topbar(NAMES.search.title, NAMES.search.sub, { level: level() });
  drawSearch();
  window.scrollTo(0, 0);
}
const COLOURS = ['#f2a93b', '#5b9be0', '#6fbf73', '#e2655a', '#b583e0', '#41b8b0', '#e889b5', '#c9a227'];
function drawSearch() {
  const N = S.N, small = oneWay(S.set);
  const voc = S.words.filter(w => w.kind === 'voc'), gram = S.words.filter(w => w.kind !== 'voc');
  const li = w => `<li data-w="${S.words.indexOf(w)}" class="${w.found ? 'found' : ''}${w.shown ? ' shown' : ''}"><span class="ct">${esc(w.clue)}</span> <span class="len">(${w.g.length})</span> <span class="lat ans">${w.found || w.shown || opt.showWords ? esc(w.show) : ''}</span></li>`;
  const lists = small ? `<section><h3>Find the ${LANG} for these</h3><ol>${S.words.map(li).join('')}</ol></section>`
    : `<section><h3>Vocabulary <small>English into ${LANG}</small></h3><ol>${voc.map(li).join('')}</ol></section>
       <section><h3>Grammar <small>find the form</small></h3><ol>${gram.map(li).join('')}</ol></section>`;
  app.innerHTML = `<div class="pz-head"><span class="pz-topic">${esc(S.set.label)}</span><span class="muted small" id="wsCount"></span></div>
    <div class="cw-wrap">
      <div class="cw-left">
        <div class="ws-grid${GREEK ? ' gk' : ''}" id="wsGrid" style="--cols:${N}">
          ${S.grid.map((row, r) => row.map((ch, c) => `<div class="wsc" data-r="${r}" data-c="${c}">${esc(ch)}</div>`).join('')).join('')}
          <svg class="ws-lines" id="wsLines" viewBox="0 0 ${N} ${N}" preserveAspectRatio="none" aria-hidden="true"></svg>
        </div>
        <p class="muted small">${marksOn() ? 'Breathings and iota subscripts are part of the letter: look for ἁ, ἀ or ᾳ, not just α. ' : ''}Drag from the first letter to the last, or tap the first letter and then the last. Words run ${{ easy: 'across and down', diag: 'across, down and diagonally', hard: 'in every direction, backwards too' }[dirsNow()]}.</p>
        <div class="feedback" id="fb" role="status"></div>
        <div class="row cw-btns">
          <button class="btn" id="wsHint">Show me one</button>
          <button class="btn" id="wsAll">Show every word</button>
          <button class="btn" id="wsNew">🔄 New word search</button>
          <button class="btn" id="wsPrint">🖨️ Print</button>
          <button class="btn" id="wsSet">Change the settings</button>
        </div>
      </div>
      <div class="cw-clues ws-clues">${lists}</div>
    </div>
    <div id="pzPrint" class="pz-print" aria-hidden="true"></div>`;
  S.el = Array.from({ length: N }, () => Array(N));
  app.querySelectorAll('.wsc').forEach(d => { S.el[+d.dataset.r][+d.dataset.c] = d; });
  S.words.forEach(w => { if (w.found || w.shown) drawLine(w); });
  countFound();
  const grid = $('wsGrid');
  const cellAt = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest ? t.closest('.wsc') : null; };
  let dragging = false;
  grid.addEventListener('pointerdown', e => {
    const d = cellAt(e); if (!d || S.done) return;
    e.preventDefault();
    const rc = [+d.dataset.r, +d.dataset.c];
    if (S.anchor && (S.anchor[0] !== rc[0] || S.anchor[1] !== rc[1])) { tryPick(S.anchor, rc); S.anchor = null; paintSel(null); return; }
    S.anchor = rc; dragging = true; paintSel(lineCells(rc, rc));
  });
  grid.addEventListener('pointermove', e => {
    if (!dragging || !S.anchor) return;
    const d = cellAt(e); if (!d) return;
    paintSel(lineCells(S.anchor, [+d.dataset.r, +d.dataset.c]));
  });
  const up = e => {
    if (!dragging) return; dragging = false;
    const d = cellAt(e); if (!d || !S.anchor) return;
    const rc = [+d.dataset.r, +d.dataset.c];
    if (rc[0] === S.anchor[0] && rc[1] === S.anchor[1]) { paintSel([rc]); return; } /* tapped: wait for the last letter */
    tryPick(S.anchor, rc); S.anchor = null; paintSel(null);
  };
  grid.addEventListener('pointerup', up);
  grid.addEventListener('pointercancel', () => { dragging = false; });
  $('wsHint').onclick = () => { const w = S.words.find(x => !x.found && !x.shown); if (!w) return; S.hintsUsed++; w.cells.forEach(([r, c], i) => { if (i === 0) S.el[r][c].classList.add('hint'); }); UI.say($('fb'), `Look for the word that starts on the flashing letter: <b>${esc(w.clue)}</b>.`, null); w.hinted = true; setTimeout(() => app.querySelectorAll('.wsc.hint').forEach(x => x.classList.remove('hint')), 4000); };
  $('wsAll').onclick = () => { S.words.forEach(w => { if (!w.found) { w.shown = true; drawLine(w); markWs(w); recordWs(w, false); } }); endSearch(true); };
  $('wsNew').onclick = newSearch;
  $('wsPrint').onclick = () => printPuzzle('search');
  $('wsSet').onclick = setup;
}
function lineCells(a, b) {
  const dr = b[0] - a[0], dc = b[1] - a[1];
  if (dr && dc && Math.abs(dr) !== Math.abs(dc)) {
    /* snap to the nearest of the eight directions */
    if (Math.abs(dr) > Math.abs(dc) * 2) return lineCells(a, [b[0], a[1]]);
    if (Math.abs(dc) > Math.abs(dr) * 2) return lineCells(a, [a[0], b[1]]);
    const m = Math.min(Math.abs(dr), Math.abs(dc));
    return lineCells(a, [a[0] + Math.sign(dr) * m, a[1] + Math.sign(dc) * m]);
  }
  const n = Math.max(Math.abs(dr), Math.abs(dc)), out = [];
  for (let i = 0; i <= n; i++) out.push([a[0] + Math.sign(dr) * i, a[1] + Math.sign(dc) * i]);
  return out;
}
function paintSel(cells) {
  app.querySelectorAll('.wsc.sel').forEach(d => d.classList.remove('sel'));
  (cells || []).forEach(([r, c]) => { if (S.el[r] && S.el[r][c]) S.el[r][c].classList.add('sel'); });
}
function tryPick(a, b) {
  const cells = lineCells(a, b), s = cells.map(([r, c]) => S.grid[r][c]).join(''), rev = [...s].reverse().join('');
  const w = S.words.find(x => !x.found && !x.shown && (x.g === s || x.g === rev));
  if (!w) { if (cells.length > 2) UI.say($('fb'), '✗ That is not one of the words. Keep looking!', false); return; }
  w.found = true; w.cells = s === w.g ? cells : cells.slice().reverse();
  drawLine(w); markWs(w); recordWs(w, !w.hinted);
  UI.say($('fb'), `✓ <span class="lat">${esc(w.show)}</span>: ${esc(w.clue)}.`, true);
  countFound();
  if (S.words.every(x => x.found || x.shown)) endSearch(false);
}
function drawLine(w) {
  const i = S.words.indexOf(w), col = w.shown ? '#9aa0a6' : COLOURS[i % COLOURS.length];
  const [r0, c0] = w.cells[0], [r1, c1] = w.cells[w.cells.length - 1];
  $('wsLines').insertAdjacentHTML('beforeend', `<line x1="${c0 + .5}" y1="${r0 + .5}" x2="${c1 + .5}" y2="${r1 + .5}" stroke="${col}" stroke-width=".72" stroke-linecap="round" opacity=".45" vector-effect="none"/>`);
  w.cells.forEach(([r, c]) => S.el[r][c].classList.add('got'));
}
function markWs(w) {
  const li = app.querySelector(`.ws-clues li[data-w="${S.words.indexOf(w)}"]`); if (!li) return;
  li.classList.add(w.found ? 'found' : 'shown'); li.querySelector('.ans').textContent = w.show;
}
function countFound() { const n = S.words.filter(w => w.found).length; const el = $('wsCount'); if (el) el.textContent = `${n} of ${S.words.length} found`; }
function recordWs(w, ok) {
  if (w.recorded || !window.Progress) return; w.recorded = true;
  try {
    if (w.kind === 'voc') Progress.record({ ok, ask: `${LANG} for this English`, prompt: w.en, answer: w.show, lat: true, explain: `${w.dict || w.show} means “${w.en}”.`, topic: w.topic, topicLabel: LC.TOPIC[w.topic] ? LC.TOPIC[w.topic].label : 'Vocabulary' });
    else Progress.record({ ok, ask: 'Find the form', prompt: w.clue, answer: w.show, lat: true, explain: w.explain || '', topic: w.topic, topicLabel: LC.TOPIC[w.topic] ? LC.TOPIC[w.topic].label : S.set.label });
  } catch (e) {}
}
function endSearch(gaveUp) {
  if (S.done) return; S.done = true;
  const found = S.words.filter(w => w.found).length, N = S.words.length;
  const secs = Math.round((Date.now() - S.t0) / 1000), time = `${Math.floor(secs / 60)} min ${secs % 60} s`;
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  if (gaveUp) { UI.say($('fb'), `Here are all the words. You found <b>${found}</b> of ${N}.`, null); return; }
  if (found === N && !S.hintsUsed) UI.confetti();
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card pz-done"><h2>${GREEK ? 'Εὖγε!' : 'Optime!'} You found them all</h2>
    <div class="score">${found} / ${N}</div><p>in ${time}${S.hintsUsed ? `, with ${S.hintsUsed} hint${S.hintsUsed === 1 ? '' : 's'}` : ''}</p>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="ovNew">Another word search</button><button class="btn" id="ovSee">See the grid</button><button class="btn" id="ovSet">Change the settings</button></div></div>`;
  document.body.appendChild(ov);
  $('ovNew').onclick = () => { ov.remove(); newSearch(); };
  $('ovSee').onclick = () => ov.remove();
  $('ovSet').onclick = () => { ov.remove(); setup(); };
  $('ovNew').focus();
}

/* ======================= SAVE ROME FROM THE GAULS (hangman) ======================= */
/* Latin: Save Rome from the Gauls! (the Capitoline geese, 390 BC: Livy 5.47).
   Greek: Sail past the Sirens! (Odyssey 12).
   No clues: the pupil guesses the hidden word letter by letter. Each wrong
   letter brings the Gauls further up the cliff (or the ship nearer the
   Sirens' rocks); the drawing is in hangman-scenes.js. Guess the word and the
   geese wake (the crew rows clear). Then the bonus: the part of speech, and,
   with "forms of the words", the case, number and gender or the person, number
   and tense. Any right parsing counts (puellae can be genitive singular or
   nominative plural).
   Solo, 2–4 players taking turns on one screen, or the whole class on the
   board (one team, or up to four teams). Words go round the players in turn.
   Greek: the pupil guesses only the bare letter; α brings out every α, ἀ, ἁ
   and ᾳ, with its breathing or iota subscript (unless those are turned off). */
const STORY = GREEK ? {
  title: 'Sail past the Sirens!', chip: '⛵ Sail past the Sirens', go: 'Set sail',
  sub: 'αἱ Σειρῆνες · guess the word before the ship reaches the rocks',
  myth: 'Odysseus wanted to hear the Sirens sing, so he had his crew tie him to the mast and stop their own ears with wax. Guess each word to keep the ship off the rocks.',
  how: 'Every wrong letter carries the ship nearer to the Sirens’ rocks. Guess the word and the crew row the ship safely past.',
  won: 'The crew row hard and the ship slips past the Sirens!', lost: 'The ship has drifted onto the Sirens’ rocks!', saved: n => `The ship got past the Sirens ${n} time${n === 1 ? '' : 's'}.`
} : {
  title: 'Save Rome from the Gauls!', chip: '🪿 Save Rome from the Gauls', go: 'Defend the Capitol',
  sub: 'Anseres Capitolini · guess the word before the Gauls reach the top',
  myth: 'In 390 BC the Gauls climbed the Capitoline Hill by night. The guards and even the dogs slept, but Juno’s sacred geese woke and cackled, and Marcus Manlius threw the Gauls back down the cliff.',
  how: 'Every wrong letter brings the Gauls further up the cliff. Guess the word and the geese wake up and save Rome.',
  won: 'The geese wake up and cackle: Manlius throws the Gauls back down the cliff!', lost: 'The Gauls have reached the top of the Capitol!', saved: n => `Rome was saved ${n} time${n === 1 ? '' : 's'}.`
};
NAMES.hangman = { title: STORY.title, sub: STORY.sub };
const HM = { s: { words: 5, each: 2, label: 'Short' }, m: { words: 8, each: 3, label: 'Medium' }, l: { words: 12, each: 4, label: 'Long' } };
const LIVES = [[10, '10 (easier)'], [8, '8'], [6, '6 (harder)']];
const livesNow = () => [6, 8, 10].includes(+opt.lives) ? +opt.lives : 8;
const hmPlay = () => ['solo', 'players', 'class'].includes(opt.hmPlay) ? opt.hmPlay : 'solo';
const hmPlayers = () => Math.min(4, Math.max(2, +opt.hmN || 2));
let hmTeams = null;
function hmSizeLabel(v) {
  const z = HM[v];
  return hmPlay() === 'players' ? `${z.label} (${z.each} words each)` : hmPlay() === 'class' ? `${z.label} (${z.words} words, or ${z.each} each for teams)` : `${z.label} (${z.words} words)`;
}
function hmSetupPanels(set) {
  const play = hmPlay(), n = hmPlayers(), names = opt.hmNames || [];
  return `<section class="panel"><h2>Which words?</h2>
      <div class="chips" id="pzWords">${[['words', `The words as they are on the list (${GREEK ? 'λόγος, λύω' : 'puella, capio'})`], ['forms', `Challenge: forms of the words (${GREEK ? 'λόγους, λύουσι' : 'puellas, capiunt'})`]].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${(opt.hmWords === 'forms' ? 'forms' : 'words') === v}">${l}</button>`).join('')}</div>
      <p class="muted small">${set.kind === 'names' ? 'Names are always spelt as they are on the list. There is no bonus question: just spell the name.' : set.kind === 'small' ? 'Adverbs, conjunctions and prepositions do not change their endings, so these are always the words as they are on the list.' : 'Bonus points for every word you guess: 1 for its part of speech. In the challenge, 1 more for each of its case, number and gender (nouns and adjectives) or its person, number and tense (verbs).'}</p></section>
    <section class="panel"><h2>Who is playing?</h2>
      <div class="chips" id="pzPlay">${[['solo', '🙋 On my own'], ['players', '👥 2–4 players, taking turns'], ['class', '🏫 The whole class, on the board']].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${play === v}">${l}</button>`).join('')}</div>
      ${play === 'players' ? `<div class="label">How many players?</div><div class="chips" id="pzPlayers">${[2, 3, 4].map(k => `<button class="chip" data-v="${k}" aria-pressed="${n === k}">${k}</button>`).join('')}</div>
        <div class="label">Names</div><div class="hm-names">${Array.from({ length: n }, (_, i) => `<input class="hm-name" data-i="${i}" maxlength="20" placeholder="Player ${i + 1}" value="${esc(names[i] || '')}">`).join('')}</div>
        <p class="muted small">The words go round the players in turn. Each player guesses the letters of their own word and wins its points.</p>` : ''}
      ${play === 'class' ? `<div id="pzTeams" class="hm-teams"></div><p class="muted small">With 1 team the whole class plays together against ${GREEK ? 'the Sirens' : 'the Gauls'}: call out letters and the teacher taps them. With more teams, the words go round the teams in turn.</p>` : ''}
    </section>`;
}
function hangmanWords(set) {
  const forms = opt.hmWords === 'forms' && !oneWay(set);
  let pool = forms ? (downPool(set) || []) : acrossPool(set);
  if (!pool.length) pool = acrossPool(set);
  let list = pool.filter(c => c.g.length >= 4);
  if (list.length < 6) list = pool.filter(c => c.g.length >= 3);
  const play = hmPlay(), z = HM[opt.size] || HM.m;
  const teams = play === 'players' ? hmPlayers() : play === 'class' && H && H.players ? H.players.length : 1;
  const n = teams === 1 ? z.words : z.each * teams;
  const out = [], seenG = new Set(), seenLem = new Set();
  /* one form of each word first, then a second form if the list runs short */
  [true, false].forEach(strict => list.forEach(c => {
    if (out.length >= n || seenG.has(c.g) || (strict && seenLem.has(c.lem))) return;
    seenG.add(c.g); seenLem.add(c.lem); out.push(Object.assign({}, c));
  }));
  return shuffle(out);
}
const LATIN_ROWS = ['abcdefghi', 'jklmnopqr', 'stuvwxyz'].map(r => [...r]);
const GREEK_ROWS = UI.KEYROWS ? UI.KEYROWS.map(r => r.filter(ch => ch !== 'ς')) : [];
/* the bare letter that a guess is about: ἁ → α, ς → σ */
const hmBase = ch => { const b = baseOf(ch); return b === 'ς' ? 'σ' : b; };
const SOLVE_PTS = 3, HELPED_PTS = 1;
let H = null;

/* ---------- the bonus questions ---------- */
const POS = [['noun', 'Noun'], ['verb', 'Verb'], ['adjective', 'Adjective'], ['adverb', 'Adverb'], ['conjunction', 'Conjunction'], ['preposition', 'Preposition']].concat(GREEK ? [['pronoun', 'Pronoun']] : []);
const FIELD = {
  case: { label: 'Case', opts: () => (GREEK ? GK.CASES : casesAllowed()).map(c => [c, CASE_NAME[c]]) },
  num: { label: 'Number', opts: () => [['sg', 'singular'], ['pl', 'plural']] },
  gender: { label: 'Gender', opts: () => [['m', 'masculine'], ['f', 'feminine'], ['n', 'neuter']] },
  person: { label: 'Person', opts: () => [['1', '1st person'], ['2', '2nd person'], ['3', '3rd person']] },
  tense: { label: 'Tense', opts: () => uniq(tensesFor({ tenses: null }).concat(H ? H.tenses : [])).map(t => [t, TENSE_NAME[t]]) },
  degree: { label: 'Which is it?', opts: () => [['comp', 'comparative'], ['sup', 'superlative']] }
};
/* the questions worth asking about this word: a field with only one possible answer at this level is left out */
const hmFields = w => (opt.hmWords === 'forms' && w.fields && w.parses && w.parses.length ? w.fields : []).filter(f => FIELD[f].opts().length > 1);
function parseText(p, w) {
  const v = (f, x) => { const o = FIELD[f].opts().find(y => y[0] === x) || [x, f === 'tense' ? TENSE_NAME[x] : f === 'case' ? CASE_NAME[x] : x]; return o[1]; };
  if (w.pos === 'verb') return `${v('person', p.person)} ${v('num', p.num)}, ${v('tense', p.tense)} tense`;
  if (p.degree) return v('degree', p.degree);
  if (w.pos === 'noun') return `${v('case', p.case)} ${v('num', p.num)}`;
  return `${v('gender', p.gender)} ${v('case', p.case)} ${v('num', p.num)}`;
}
/* the right answers, said once each (puellae: genitive singular, dative singular or nominative plural) */
function parsesSaid(w) {
  const allowedCase = GREEK ? GK.CASES : casesAllowed();
  const ps = (w.parses || []).filter(p => !p.case || allowedCase.includes(p.case));
  const list = uniq(ps.map(p => parseText(p, w)));
  const out = list.length > 1 ? list.slice(0, -1).join(', ') + ' or ' + list[list.length - 1] : list[0] || '';
  const gens = w.pos === 'noun' ? uniq(ps.map(p => G_NAME[p.gender])) : [];
  return out + (gens.length ? ` (${gens.join(' or ')})` : '');
}

/* ---------- starting ---------- */
function newHangman() {
  const set = curSet(), play = hmPlay();
  let players;
  if (play === 'solo') players = [{ name: 'You', score: 0, icon: '🙋', solo: true }];
  else if (play === 'players') players = Array.from({ length: hmPlayers() }, (_, i) => ({ name: ((opt.hmNames || [])[i] || '').trim() || `Player ${i + 1}`, score: 0, icon: ['🔵', '🔴', '🟢', '🟡'][i], colour: ['#5b9be0', '#e2655a', '#6fbf73', '#e0b84a'][i] }));
  else {
    players = hmTeams ? hmTeams() : [{ name: 'Team 1', score: 0 }];
    if (players.length === 1) players = [{ name: 'The whole class', en: '', icon: '🏫', score: 0, colour: '#c9a227', whole: true }];
  }
  H = { set, players, idx: 0, lives: livesNow(), done: false, play, tenses: set.tenses || [] };
  H.words = hangmanWords(set);
  if (H.words.length < Math.max(3, players.length)) { H = null; return noPuzzle(); }
  /* everyone gets the same number of words */
  if (players.length > 1) H.words = H.words.slice(0, H.words.length - H.words.length % players.length);
  UI.topbar(STORY.title, STORY.sub, { level: level() });
  startWord();
  window.scrollTo(0, 0);
}
const hmWho = () => H.players[H.idx % H.players.length];
const hmName = p => p.solo ? 'You' : `${p.icon ? p.icon + ' ' : ''}${esc(p.name)}`;
function startWord() {
  const w = H.words[H.idx];
  w.guessed = new Set(); w.wrong = 0; w.over = false; w.phase = 'guess'; w.pts = 0; w.who = H.idx % H.players.length;
  drawHangman();
}
/* the letters still hidden in the word, as bare letters */
const hmLeft = w => uniq([...w.g].map(hmBase).filter(b => !w.guessed.has(b)));
function hmShow(w, ch, i) {
  let c = marksOn() ? ch : hmBase(ch);
  if (GREEK && hmBase(ch) === 'σ' && i === [...w.g].length - 1) c = 'ς';
  return c;
}
function drawHangman() {
  const w = H.words[H.idx], N = H.words.length, multi = H.players.length > 1, board = H.play === 'class';
  const rows = GREEK ? GREEK_ROWS : LATIN_ROWS;
  const who = hmWho();
  const li = (x, k) => `<li class="${x.over ? (x.solved ? 'solved' : 'revealed') : ''}${k === H.idx ? ' active' : ''}"><b>${k + 1}</b> ${x.over ? `<span class="lat ans">${esc(showForm(x.show))}</span>${x.pts ? ` <span class="hm-pts">+${x.pts}</span>` : ''}` : k === H.idx ? '<span class="ct">guessing now…</span>' : '<span class="ct muted">…</span>'}${multi ? ` <span class="hm-whose">${hmName(H.players[k % H.players.length])}</span>` : ''}</li>`;
  app.innerHTML = `<div class="pz-head"><span class="pz-topic">${esc(H.set.label)}${opt.hmWords === 'forms' && !oneWay(H.set) ? ' · challenge' : ''}</span>
      <span class="muted small">Word ${H.idx + 1} of ${N}</span></div>
    ${multi ? `<div class="hm-teams-bar">${UI.teamsBar(H.players, w.who)}</div>` : ''}
    <div class="cw-wrap hm-wrap${board ? ' hm-board' : ''}">
      <div class="cw-left hm-left">
        <div class="cw-bar" id="hmBar">${multi && !who.whole ? `<b>${hmName(who)}</b>: your word. ` : ''}Guess the ${LANG} word: <b>${[...w.g].length} letters</b>.</div>
        <div class="hm-scene" id="hmScene">${HangmanScene.html(GREEK)}</div>
        <div class="hm-word${GREEK ? ' gk' : ''}" id="hmWord" aria-live="polite"></div>
        <p class="hm-lives" id="hmLives"></p>
        <div class="feedback" id="fb" role="status"></div>
        <div id="hmPlayArea"></div>
        <div class="row cw-btns">
          <button class="btn" id="hmLetter">Show a letter</button>
          <button class="btn" id="hmGive">Give up on this word</button>
          <button class="btn primary" id="hmNext" hidden>${H.idx + 1 < N ? 'Next word →' : 'See the scores'}</button>
        </div>
        <div class="row cw-btns">
          <button class="btn" id="hmNew">🔄 New game</button>
          <button class="btn" id="hmSet">Change the settings</button>
        </div>
      </div>
      <div class="cw-clues hm-clues">
        ${!multi ? `<section class="hm-score"><h3>Score</h3><div class="hm-big" id="hmScore">${H.players[0].score}</div><p class="muted small">${SOLVE_PTS} points for each word, plus the bonus. Only ${HELPED_PTS} if you used <i>Show a letter</i>.</p></section>` : `<section><h3>Points</h3><p class="muted small">${SOLVE_PTS} for each word guessed (${HELPED_PTS} with <i>Show a letter</i>), plus the bonus.</p></section>`}
        <section><h3>The words <small>${N} in this game</small></h3><ol>${H.words.map(li).join('')}</ol></section>
      </div>
    </div>`;
  $('hmLetter').onclick = hmShowLetter;
  $('hmGive').onclick = () => { if (w.phase === 'guess') endWord(false, true); };
  $('hmNext').onclick = nextHangman;
  $('hmNew').onclick = () => { H = null; newHangman(); };
  $('hmSet').onclick = () => { H = null; setup(); };
  H.rows = rows;
  paintHangman();
}
function paintHangman() {
  const w = H.words[H.idx];
  $('hmWord').innerHTML = [...w.g].map((ch, i) => {
    const got = w.guessed.has(hmBase(ch)), show = got || w.over;
    return `<span class="hm-l${show && !got ? ' missed' : ''}">${show ? esc(hmShow(w, ch, i)) : '&nbsp;'}</span>`;
  }).join('');
  HangmanScene.update($('hmScene'), { t: w.wrong / H.lives, outcome: w.over ? (w.solved ? 'won' : 'lost') : null });
  const left = H.lives - w.wrong;
  $('hmLives').textContent = w.over ? '' : `${left} wrong guess${left === 1 ? '' : 'es'} left`;
  const area = $('hmPlayArea');
  if (w.phase === 'guess') {
    if (!area.querySelector('.hm-kb')) {
      area.innerHTML = `<div class="hm-kb${GREEK ? ' gk' : ''}" id="hmKb">${H.rows.map(r => `<div class="hm-kr">${r.map(ch => `<button type="button" class="hm-key" data-c="${ch}" aria-label="${ch}">${ch}</button>`).join('')}</div>`).join('')}</div>`;
      $('hmKb').addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if (b) guess(b.dataset.c); });
    }
    area.querySelectorAll('button[data-c]').forEach(b => {
      const c = b.dataset.c, tried = w.guessed.has(c), there = [...w.g].some(ch => hmBase(ch) === c);
      b.disabled = tried; b.classList.toggle('hit', tried && there); b.classList.toggle('miss', tried && !there);
    });
  }
  $('hmLetter').hidden = $('hmGive').hidden = w.phase !== 'guess';
  $('hmNext').hidden = w.phase !== 'done';
  const sc = $('hmScore'); if (sc) sc.textContent = H.players[0].score;
}
function guess(ch) {
  if (!H || H.done) return;
  const w = H.words[H.idx]; if (w.phase !== 'guess') return;
  const b = hmBase(ch); if (!b || w.guessed.has(b)) return;
  w.guessed.add(b);
  const n = [...w.g].filter(x => hmBase(x) === b).length;
  if (n) UI.say($('fb'), `✓ ${n === 1 ? 'There is one' : `There are ${n}`} <span class="lat">${esc(b === 'σ' && GREEK ? 'σ/ς' : b)}</span>.`, true);
  else { w.wrong++; UI.say($('fb'), `✗ No <span class="lat">${esc(b)}</span> in this word.`, false); }
  paintHangman();
  if (!hmLeft(w).length) endWord(true);
  else if (w.wrong >= H.lives) endWord(false);
}
function hmShowLetter() {
  const w = H.words[H.idx]; if (!w || w.phase !== 'guess') return;
  const left = hmLeft(w); if (!left.length) return;
  w.helped = true;
  const b = pick(left); w.guessed.add(b);
  UI.say($('fb'), `Here is a letter: <span class="lat">${esc(b)}</span>. This word is now worth ${HELPED_PTS} point${HELPED_PTS === 1 ? '' : 's'} (the bonus still counts).`, null);
  paintHangman();
  if (!hmLeft(w).length) endWord(true);
}
const hmWord = w => `<b class="lat">${esc(showForm(w.show))}</b>`;
function addPts(w, n) { w.pts += n; H.players[w.who].score += n; }
function endWord(won, gaveUp) {
  const w = H.words[H.idx]; if (w.over) return;
  w.over = true; w.solved = won;
  $('hmPlayArea').innerHTML = '';
  if (!won) {
    w.phase = 'done';
    UI.say($('fb'), `${gaveUp ? '' : '✗ '}${STORY.lost} The word was ${hmWord(w)}.${hmMeaning(w)}`, false);
    paintHangman(); hmListUpdate();
    const nx = $('hmNext'); if (nx) nx.focus();
    return;
  }
  addPts(w, w.helped ? HELPED_PTS : SOLVE_PTS);
  UI.say($('fb'), `✓ ${STORY.won} The word is ${hmWord(w)}. <b>+${w.helped ? HELPED_PTS : SOLVE_PTS}</b>`, true);
  paintHangman();
  if (HangmanScene.celebrate) HangmanScene.celebrate($('hmScene'));
  askPos();
}
function hmMeaning(w) {
  if (w.name) return ` ${esc(w.show)} is ${esc(w.en)}.`;
  if (w.kind === 'voc') return ` ${esc(w.dict || w.show)} means “${esc(w.en)}”.`;
  return w.dict ? ` It comes from ${esc(w.dict)} (${esc(w.en)}).` : '';
}
/* bonus 1: the part of speech */
function askPos() {
  const w = H.words[H.idx];
  if (!POS.some(p => p[0] === w.pos)) return askParse();
  w.phase = 'pos'; paintHangman();
  const area = $('hmPlayArea');
  area.innerHTML = `<div class="hm-bonus"><h3>⭐ Bonus: what part of speech is ${hmWord(w)}?</h3>
    <div class="chips" id="hmPos">${POS.map(([v, l]) => `<button class="chip" data-v="${v}">${l}</button>`).join('')}</div><div class="feedback" id="hmBfb"></div></div>`;
  $('hmPos').onclick = e => {
    const c = e.target.closest('.chip'); if (!c || w.posDone) return; w.posDone = true;
    const ok = c.dataset.v === w.pos; w.posOk = ok;
    $('hmPos').querySelectorAll('.chip').forEach(b => { b.disabled = true; if (b.dataset.v === w.pos) b.classList.add('right'); else if (b === c) b.classList.add('wrong'); });
    if (ok) addPts(w, 1);
    const name = POS.find(p => p[0] === w.pos)[1].toLowerCase();
    const an = /^[aeiou]/.test(name) ? 'an' : 'a';
    UI.say($('hmBfb'), ok ? `✓ Yes, it is ${an} ${name}. <b>+1</b>` : `✗ It is ${an} ${name}.`, ok);
    paintHangman();
    setTimeout(askParse, ok ? 700 : 1300);
  };
}
/* bonus 2 (challenge only): case, number and gender, or person, number and tense */
function askParse() {
  const w = H.words[H.idx], fields = hmFields(w);
  if (!fields.length) return finishWord();
  w.phase = 'parse'; paintHangman();
  const pick1 = {};
  $('hmPlayArea').innerHTML = `<div class="hm-bonus"><h3>⭐ Bonus: parse ${hmWord(w)}</h3><p class="muted small">1 point for each one you get right.${(w.parses || []).length > 1 ? ' Careful: this form can be more than one thing. Any right answer counts.' : ''}</p>
    ${fields.map(f => `<div class="hm-field"><div class="label">${FIELD[f].label}</div><div class="chips" data-f="${f}">${FIELD[f].opts().map(([v, l]) => `<button class="chip" data-v="${v}">${esc(l)}</button>`).join('')}</div></div>`).join('')}
    <div class="row"><button class="btn primary" id="hmCheck" disabled>Check</button></div><div class="feedback" id="hmBfb"></div></div>`;
  const area = $('hmPlayArea');
  area.querySelectorAll('[data-f]').forEach(row => { row.onclick = e => {
    const c = e.target.closest('.chip'); if (!c || w.parseDone) return;
    pick1[row.dataset.f] = c.dataset.v;
    row.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b === c));
    $('hmCheck').disabled = fields.some(f => !pick1[f]);
  }; });
  $('hmCheck').onclick = () => {
    if (w.parseDone) return; w.parseDone = true;
    const ps = w.parses;
    /* the parsing closest to what was chosen decides which answers are right */
    const best = ps.slice().sort((a, b) => fields.filter(f => b[f] === pick1[f]).length - fields.filter(f => a[f] === pick1[f]).length)[0];
    let got = 0;
    area.querySelectorAll('[data-f]').forEach(row => { const f = row.dataset.f, ok = best[f] === pick1[f]; if (ok) got++;
      row.querySelectorAll('.chip').forEach(b => { b.disabled = true; if (b.dataset.v === best[f]) b.classList.add('right'); else if (b.dataset.v === pick1[f]) b.classList.add('wrong'); }); });
    w.parseOk = got === fields.length;
    if (got) addPts(w, got);
    UI.say($('hmBfb'), `${got === fields.length ? '✓ ' : got ? '' : '✗ '}${got} of ${fields.length} right${got ? ` <b>+${got}</b>` : ''}. ${hmWord(w)} is ${esc(parsesSaid(w))}.`, got === fields.length ? true : got ? null : false);
    paintHangman();
    finishWord();
  };
}
function finishWord() {
  const w = H.words[H.idx];
  w.phase = 'done';
  const fb = $('fb'); if (fb) fb.innerHTML += `<br><span class="muted">${hmMeaning(w)}</span>`;
  hmRecord(w);
  paintHangman(); hmListUpdate();
  if (H.players.length > 1) { const bar = app.querySelector('.hm-teams-bar'); if (bar) bar.innerHTML = UI.teamsBar(H.players, w.who); }
  const nx = $('hmNext'); if (nx) nx.focus();
}
function hmListUpdate() {
  const w = H.words[H.idx], li = app.querySelectorAll('.hm-clues ol li')[H.idx]; if (!li) return;
  li.classList.add(w.solved ? 'solved' : 'revealed');
  const ct = li.querySelector('.ct'); if (ct) ct.outerHTML = `<span class="lat ans">${esc(showForm(w.show))}</span>${w.pts ? ` <span class="hm-pts">+${w.pts}</span>` : ''}`;
}
/* Progressus meus: only a pupil playing on their own (not the class on the teacher's screen) */
function hmRecord(w) {
  if (H.play !== 'solo' || w.recorded || !window.Progress) return; w.recorded = true;
  try {
    const topicLabel = LC.TOPIC[w.topic] ? LC.TOPIC[w.topic].label : H.set.label;
    if (hmFields(w).length) Progress.record({ ok: !!(w.posOk && w.parseOk), ask: 'Parse this form', prompt: showForm(w.show), answer: parsesSaid(w), lat: true, explain: w.explain || '', topic: w.topic, topicLabel });
    else if (w.posDone) Progress.record({ ok: !!w.posOk, ask: 'What part of speech is this?', prompt: showForm(w.show), answer: w.pos, lat: true, explain: hmMeaning(w).trim(), topic: w.topic, topicLabel });
  } catch (e) {}
}
function nextHangman() {
  if (H.idx + 1 < H.words.length) { H.idx++; startWord(); return; }
  H.done = true;
  const N = H.words.length, saved = H.words.filter(w => w.solved).length;
  const review = H.words.filter(w => !w.solved);
  if (window.Progress && Progress.gameOver && H.play === 'solo') try { Progress.gameOver(); } catch (e) {}
  if (saved / N >= .8) UI.confetti();
  const multi = H.players.length > 1;
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card pz-done"><h2>${GREEK ? 'Εὖγε!' : 'Optime!'} ${GREEK ? 'The voyage is over' : 'The night is over'}</h2>
    ${multi ? `${UI.teamsBar(H.players, -1)}<p><b>${UI.winnerLine(H.players)}</b></p>` : `<div class="score">${H.players[0].score}</div><p>points</p>`}
    <p>${saved} of ${N} words guessed. ${STORY.saved(saved)}</p>
    ${review.length ? `<div class="review"><h3>Worth another look</h3><ul>${review.map(w => `<li><b class="lat">${esc(showForm(w.show))}</b>${hmMeaning(w)}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="ovNew">Play again</button><button class="btn" id="ovSee">See the words</button><button class="btn" id="ovSet">Change the settings</button></div></div>`;
  document.body.appendChild(ov);
  $('ovNew').onclick = () => { ov.remove(); H = null; newHangman(); };
  $('ovSee').onclick = () => ov.remove();
  $('ovSet').onclick = () => { ov.remove(); H = null; setup(); };
  $('ovNew').focus();
}
/* the computer keyboard: a letter guesses it (Greek pages use the Greek keyboard), Enter goes on to the next word */
document.addEventListener('keydown', e => {
  if (!H || H.done || !$('hmPlayArea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (document.querySelector('.overlay')) return;
  const w = H.words[H.idx];
  if (e.key === 'Enter' && w.phase === 'done') { e.preventDefault(); nextHangman(); return; }
  if (t && t.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  if (w.phase !== 'guess') return;
  const l = keyLetter(e.key);
  if (l) { e.preventDefault(); guess(l); }
});

/* ======================= PRINTING ======================= */
/* A blank puzzle with its clues, then (if wanted) the answers on a second page. */
function printPuzzle(kind) {
  const box = $('pzPrint'); if (!box) return;
  const set = kind === 'crossword' ? P.set : S.set;
  const head = `<div class="pp-head"><h1>${kind === 'crossword' ? 'Crossword' : 'Word search'}: ${esc(set.label)}</h1><p>${esc(LC.LEVEL[level()].name)} · Name: <span class="pp-line"></span></p></div>`;
  let page1 = '', page2 = '';
  if (kind === 'crossword') {
    const grid = filled => `<div class="pp-cw" style="--cols:${P.W}">${P.grid.map((row, r) => row.map((c, k) => c ? `<div class="pc">${c.num ? `<span class="n">${c.num}</span>` : ''}${filled ? `<span class="l">${esc(shownLetter(r, k, c.ch))}</span>` : ''}</div>` : '<div class="pc blk"></div>').join('')).join('')}</div>`;
    const list = (dir, title) => `<section><h2>${title}</h2><ol>${P.words.filter(w => w.dir === dir).map(w => `<li value="${w.num}">${esc(w.clue)} (${w.g.length})</li>`).join('')}</ol></section>`;
    const small = oneWay(set);
    page1 = head + grid(false) + `<div class="pp-clues">${list('a', small ? 'Across' : `Across: English into ${LANG}`)}${list('d', small ? 'Down' : 'Down: grammar')}</div>`;
    page2 = `<div class="pp-head"><h1>Answers</h1></div>` + grid(true) + `<div class="pp-clues">${['a', 'd'].map(d => `<section><h2>${d === 'a' ? 'Across' : 'Down'}</h2><ol>${P.words.filter(w => w.dir === d).map(w => `<li value="${w.num}">${esc(w.show)}</li>`).join('')}</ol></section>`).join('')}</div>`;
  } else {
    const grid = mark => `<div class="pp-ws" style="--cols:${S.N}">${S.grid.map((row, r) => row.map((ch, c) => `<div class="pc${mark && S.words.some(w => w.cells.some(([rr, cc]) => rr === r && cc === c)) ? ' hit' : ''}">${esc(ch)}</div>`).join('')).join('')}</div>`;
    const voc = S.words.filter(w => w.kind === 'voc'), gram = S.words.filter(w => w.kind !== 'voc');
    const list = (ws, title) => ws.length ? `<section><h2>${title}</h2><ol>${ws.map(w => `<li>${esc(w.clue)} (${w.g.length})${opt.showWords ? ` <b>${esc(w.show)}</b>` : ''}</li>`).join('')}</ol></section>` : '';
    page1 = head + grid(false) + `<div class="pp-clues">${oneWay(set) ? list(S.words, `Find the ${LANG}`) : list(voc, `Vocabulary: English into ${LANG}`) + list(gram, 'Grammar: find the form')}</div>`;
    page2 = `<div class="pp-head"><h1>Answers</h1></div>` + grid(true) + `<div class="pp-clues"><section><ol>${S.words.map(w => `<li>${esc(w.clue)}: <b>${esc(w.show)}</b></li>`).join('')}</ol></section></div>`;
  }
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card" style="max-width:460px"><h2>Print this ${kind === 'crossword' ? 'crossword' : 'word search'}</h2>
    <p>The ${kind === 'crossword' ? 'grid is printed empty' : 'grid is printed'} with its clues.</p>
    <label class="pz-check"><input type="checkbox" id="ppAns"${opt.answers ? ' checked' : ''}> Add the answers on a second page</label>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary" id="ppGo">Print</button><button class="btn" id="ppNo">Cancel</button></div></div>`;
  document.body.appendChild(ov);
  $('ppNo').onclick = () => ov.remove();
  $('ppGo').onclick = () => {
    opt.answers = $('ppAns').checked; saveOpt(); ov.remove();
    box.innerHTML = `<div class="pp-page">${page1}</div>${opt.answers ? `<div class="pp-page pp-break">${page2}</div>` : ''}`;
    document.body.classList.add('pz-printing');
    const done = () => { document.body.classList.remove('pz-printing'); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => { window.print(); setTimeout(done, 1500); }, 60);
  };
}

/* expose the generators for testing in node or the console */
window.PuzzleMaker = { cluePools: s => cluePools(SET[s] || curSet()), buildCrossword, finishCrossword, buildSearch, hangmanWords: s => hangmanWords(SET[s] || curSet()), SETS, opt, state: () => ({ P, S, H }) };
/* typing reaches the crossword even after a click on a clue or a button */
document.addEventListener('keydown', e => {
  const inp = $('cwIn'); if (!inp || !P || e.target === inp) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (document.querySelector('.overlay')) return;
  if (t && t.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
  onKey(e);
  if (e.defaultPrevented) focusIn();
});
setup();
})();
