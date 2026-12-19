/* =====================================================================
   TRAINER LANGUAGE KIT: what the Vocab Trainer and the Grammar Trainer
   need to know about the language of the page they are on.
   One file for the Latin and the Greek pages. Load it after the page's
   data, core and ui scripts:
     Latin: latin-data.js, latin-core.js, ui.js, then ../shared/trainer-lang.js
     Greek: greek-data.js, greek-core.js, ui.js, then ../../shared/trainer-lang.js
   It knows it is on a Greek page when GK (the Greek helpers) is loaded.

   TL.words()       every word on the syllabus lists, in one shape:
                    { id, head, dict, en, pos, tier, sub: {decl, gender, conj...},
                      ans: [what may be typed], pp: 'principal parts' or '' }
   TL.LISTS         the word lists pupils can choose (one per level)
   TL.POS           the parts of speech, with their sub-groups
   TL.matchTarget(typed, word)    is the typed Latin / Greek right?
   TL.matchEnglish(typed, en)     is the typed English right? (meanings,
                                  ignoring "I", "to", "the", small slips,
                                  and taking "stay" for "remain": SYN_GROUPS)
   House style: verbs are listed as "duco (3)", not with the infinitive,
   except where three or more principal parts are listed: then in full.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, UI = root.UI, GK = root.GK;
const GREEK = !!GK;
const LANG = GREEK ? 'Greek' : 'Latin';
const uniq = a => [...new Set(a)];

/* ---------------- parts of speech ---------------- */
const POS = GREEK ? [
  { id: 'noun', label: 'Nouns', one: 'noun', subs: [
    { key: 'decl', label: 'Declension', opts: [['1f', '1st declension feminine (-η, -α)'], ['1m', '1st declension masculine (-ης, -ας)'], ['2', '2nd declension'], ['3', '3rd declension']] },
    { key: 'gender', label: 'Gender', opts: [['m', 'masculine'], ['f', 'feminine'], ['n', 'neuter']] }] },
  { id: 'verb', label: 'Verbs', one: 'verb', subs: [] },
  { id: 'adjective', label: 'Adjectives', one: 'adjective', subs: [] },
  { id: 'adverb', label: 'Adverbs', one: 'adverb', subs: [] },
  { id: 'conjunction', label: 'Conjunctions and particles', one: 'conjunction', subs: [] },
  { id: 'preposition', label: 'Prepositions', one: 'preposition', subs: [
    { key: 'case', label: 'Case', opts: [['gen', '+ genitive'], ['dat', '+ dative'], ['acc', '+ accusative']] }] },
  { id: 'pronoun', label: 'Pronouns', one: 'pronoun', subs: [] },
  { id: 'number', label: 'Numbers', one: 'number', subs: [] },
  { id: 'other', label: 'Other little words', one: 'word', subs: [] }
] : [
  { id: 'noun', label: 'Nouns', one: 'noun', subs: [
    { key: 'decl', label: 'Declension', opts: [['1', '1st declension'], ['2', '2nd declension'], ['3', '3rd declension'], ['4', '4th declension'], ['5', '5th declension']] },
    { key: 'gender', label: 'Gender', opts: [['m', 'masculine'], ['f', 'feminine'], ['n', 'neuter']] }] },
  { id: 'verb', label: 'Verbs', one: 'verb', subs: [
    { key: 'conj', label: 'Conjugation', opts: [['1', '1st conjugation'], ['2', '2nd conjugation'], ['3', '3rd conjugation'], ['4', '4th conjugation'], ['mixed', 'mixed conjugation'], ['dep', 'deponent'], ['irr', 'irregular']] }] },
  { id: 'adjective', label: 'Adjectives', one: 'adjective', subs: [
    { key: 'adj', label: 'Type', opts: [['212', '-us, -a, -um (2-1-2)'], ['3', '3rd declension']] }] },
  { id: 'adverb', label: 'Adverbs', one: 'adverb', subs: [] },
  { id: 'conjunction', label: 'Conjunctions', one: 'conjunction', subs: [] },
  { id: 'preposition', label: 'Prepositions', one: 'preposition', subs: [
    { key: 'case', label: 'Case', opts: [['acc', '+ accusative'], ['abl', '+ ablative'], ['both', '+ accusative or ablative']] }] },
  { id: 'pronoun', label: 'Pronouns', one: 'pronoun', subs: [] },
  { id: 'question', label: 'Question words', one: 'question word', subs: [] },
  { id: 'number', label: 'Numbers', one: 'number', subs: [] },
  { id: 'other', label: 'Other GCSE words', one: 'word', subs: [] }
];
const POS_OF = Object.fromEntries(POS.map(p => [p.id, p]));

/* ---------------- word lists (one per level) ---------------- */
const LISTS = GREEK ? [
  { tier: 0, label: 'Level 1 words (Questions 1–6)', level: 'l1' },
  { tier: 1, label: 'Level 1 words for the passage (Questions 7–8)', level: 'l1' },
  { tier: 2, label: 'Level 2 words', level: 'l2' },
  { tier: 3, label: 'GCSE words', level: 'gcse', teacher: true }
] : [
  { tier: 0, label: 'Year 5 words', level: 'y5' },
  { tier: 2, label: 'CE Level 1 words (also Year 6)', level: 'ce1' },
  { tier: 3, label: 'CE Level 2 words', level: 'ce2' },
  { tier: 4, label: 'CE Level 3 words', level: 'ce3' },
  { tier: 5, label: 'Scholarship words', level: 'sch' },
  { tier: 6, label: 'GCSE words', level: 'gcse', teacher: true }
];
const levelTier = lv => (LC.LEVEL[lv] ? LC.LEVEL[lv].tier : 0);
/* the lists that a level covers: everything up to it */
const listsFor = lv => LISTS.filter(l => l.tier <= levelTier(lv)).map(l => l.tier);

/* ---------------- the words ---------------- */
const NUM_EN = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 13: 'thirteen',
  14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty',
  70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'a hundred', 1000: 'a thousand' };
const IRR_PP = { sum: 'sum, esse, fui', possum: 'possum, posse, potui', eo: 'eo, ire, ii, itum', volo: 'volo, velle, volui', nolo: 'nolo, nolle, nolui', fero: 'fero, ferre, tuli, latum' };
const iForm = en => en.split(/,\s*/).map(m => /^I /.test(m) ? m : 'I ' + m.replace(/^be\b/, 'am')).join(', ');

function latinWords() {
  const D = LC.D, out = [];
  const add = w => { w.id = w.pos + ':' + w.head + ':' + w.en; w.pp = w.pp || ''; out.push(w); };
  D.NOUNS.forEach(n => add({ head: n.nom, dict: `${n.nom}, ${n.gen}, ${n.g}.`, en: n.en, pos: 'noun', tier: n.tier, sub: { decl: String(n.decl), gender: n.g }, ans: [n.nom] }));
  D.VERBS.forEach(v => add({ head: v.lemma, dict: LC.verbDict(v), en: v.gl, pos: 'verb', tier: v.tier, sub: { conj: v.conj === 5 ? 'mixed' : String(v.conj) }, ans: [v.lemma],
    pp: [v.lemma, v.inf, v.perf + 'i'].concat(v.sup ? [v.sup] : []).join(', ') }));
  D.DEPONENTS.forEach(v => add({ head: v.lemma, dict: LC.verbDict(v), en: v.gl, pos: 'verb', tier: v.tier, sub: { conj: 'dep' }, ans: [v.lemma], pp: `${v.lemma}, ${v.inf}, ${v.ppp} sum` }));
  Object.values(LC.IRR).forEach(v => add({ head: v.lemma, dict: `${v.lemma} (irregular)`, en: v.gl, pos: 'verb', tier: v.tier, sub: { conj: 'irr' }, ans: [v.lemma], pp: IRR_PP[v.lemma] || '' }));
  D.ADJECTIVES.forEach(a => add({ head: a.lemma, dict: a.dict.split(' ').join(', '), en: a.en, pos: 'adjective', tier: a.tier, sub: { adj: a.type === 12 ? '212' : '3' }, ans: [a.lemma] }));
  D.ADVERBS.forEach(r => add({ head: r[0], dict: r[0], en: r[1], pos: 'adverb', tier: +r[2], sub: {}, ans: [r[0]] }));
  D.CONJUNCTIONS.forEach(r => add({ head: r[0], dict: r[0], en: r[1], pos: 'conjunction', tier: +r[2], sub: {}, ans: [r[0]] }));
  D.PREPOSITIONS.forEach(r => add({ head: r[0], dict: `${r[0]} + ${r[2] === 'both' ? 'acc. / abl.' : r[2] + '.'}`, en: r[1], pos: 'preposition', tier: +r[3], sub: { case: r[2] }, ans: r[0].split(/\s*\/\s*/) }));
  D.OTHERS.forEach(r => add({ head: r[0], dict: r[0], en: r[1], pos: ['ego', 'tu', 'nos', 'vos'].includes(r[0]) ? 'pronoun' : 'question', tier: +r[2], sub: {}, ans: [r[0].replace(/[?-]/g, '')] }));
  D.NUMBERS.forEach(r => add({ head: r[0], dict: `${r[0]} (${r[1]})`, en: NUM_EN[r[1]] || r[1], pos: 'number', tier: +r[2], sub: {}, ans: [r[0]] }));
  D.GCSE_OTHERS.forEach(r => add({ head: r[0], dict: r[0], en: r[1], pos: 'other', tier: +r[2], sub: {}, ans: [r[0].replace(/\s*\(.*\)/, '').replace(/\?/g, '')] }));
  return out;
}
function greekWords() {
  const D = root.GREEK_DATA, out = [];
  const add = w => { w.id = w.pos + ':' + w.head + ':' + w.en; w.pp = w.pp || ''; out.push(w); };
  const declOf = n => n.t[0] === '3' ? '3' : n.t[0] === '2' ? '2' : (n.t === '1m' || n.t === '1ma') ? '1m' : '1f';
  const ansOf = h => uniq([h].concat(h.split(/,\s*|\s*;\s*|\s*…\s*/)).map(x => x.replace(/[;…]/g, '').trim()).filter(x => x && !x.startsWith('-')));
  GK.NOUNS.forEach(n => add({ head: n.nom, dict: GK.nounDict(n), en: n.en, pos: 'noun', tier: n.tier, sub: { decl: declOf(n), gender: n.g === 'c' ? 'mf' : n.g }, ans: [n.nom] }));
  GK.VERBS.forEach(v => {
    let pp = '';
    if (!v.irr) { const f = GK.tenseForms(v, 'fut'), a = GK.tenseForms(v, 'aor'); if (f && a) pp = [v.lemma, f[0], a[0]].join(', '); }
    add({ head: v.lemma, dict: v.lemma, en: iForm(v.en), pos: 'verb', tier: v.tier, sub: {}, ans: [v.lemma], pp });
  });
  GK.ADJ.forEach(a => add({ head: a.lemma, dict: GK.adjDict(a), en: a.en, pos: 'adjective', tier: a.tier, sub: {}, ans: [a.lemma] }));
  const P = { conj: 'conjunction', prep: 'preposition', adv: 'adverb', pron: 'pronoun', num: 'number', other: 'other' };
  D.OTHER.forEach(r => { if (r[2] === 'art') return;
    add({ head: r[0], dict: r[0] + (r[4] ? ' ' + r[4] : ''), en: r[1], pos: P[r[2]] || 'other', tier: r[3], sub: r[2] === 'prep' && r[4] ? { case: r[4].replace(/[^a-z]/g, '') } : {}, ans: ansOf(r[0]) }); });
  (D.GCSE_WORDS || []).forEach(r => add({ head: r[0], dict: r[0], en: r[1], pos: POS_OF[r[2]] ? r[2] : 'other', tier: 3, sub: {}, ans: ansOf(r[0]) }));
  return out;
}
let WORDS = null;
const words = () => WORDS || (WORDS = GREEK ? greekWords() : latinWords());

/* a word fits a sub-group filter ({decl: ['1','2'], gender: ['f']}) */
function fitsSub(w, subs) {
  return Object.entries(subs || {}).every(([k, vals]) => !vals || !vals.length || (w.sub[k] != null && vals.some(v => String(w.sub[k]).includes(v))));
}

/* ---------------- marking typed answers ---------------- */
const normT = GREEK ? (s => GK.bare(String(s).replace(/[()]/g, ''))) : (s => UI.norm(s));
/* every way an answer may be written: "ἐκ, ἐξ", "a / ab", "ἄγουσι(ν)" (with or without ν) */
function variants(a) {
  const out = [];
  String(a).split(/\s*\/\s*|,\s*/).forEach(x => { if (!x) return; if (/\(ν\)/.test(x)) { out.push(x.replace(/\(ν\)/g, 'ν'), x.replace(/\(ν\)/g, '')); } else out.push(x); });
  return out.map(normT).filter(Boolean);
}
function matchTarget(typed, answers) {
  const t = normT(typed); if (!t) return false;
  return [].concat(answers).some(a => variants(a).includes(t) || normT(a) === t);
}
/* English: any one meaning will do; "I", "to", "the", "a" are ignored, and so are small slips */
const normE = s => String(s).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[’']/g, '').replace(/[^a-z ]/g, ' ')
  .replace(/^\s*(i am|i|to be|to|the|a|an|am|be|o)\s+/, ' ').replace(/^\s*(the|a|an)\s+/, ' ').replace(/\s+/g, ' ').trim();
const sensesOf = en => uniq(String(en).replace(/\(.*?\)/g, ' ').split(/[,;\/]|\bor\b/).map(normE).filter(Boolean).concat([normE(en)]));
function lev(a, b) {
  if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return m || n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
/* English words that mean the same, so a pupil who types "stay" for maneo
   ("remain") is right. Only words that are fair answers wherever they appear:
   add a group here (one line, base forms) and every typed-English check uses it. */
const SYN_GROUPS = `
remain stay | wait await | fear dread | big large great | small little tiny
kill slay | begin start | finish end | build construct | reply answer respond
hurry hasten rush | throw hurl fling | warn advise | order command | help aid assist
save rescue | wound injure hurt | destroy demolish | want wish desire | hear listen
conquer defeat | overcome overpower | hide conceal | climb ascend | collect gather
choose select pick | try attempt | seize grab snatch | rule reign | terrify frighten scare
frightened scared afraid | shout yell | storm tempest | ship boat | road street
house home | money cash | crowd throng mob | anger rage fury | journey trip
master lord | god deity | weapons arms | famous renowned celebrated | brave courageous
happy glad joyful cheerful | tired weary | safe unharmed | beautiful pretty lovely
quick fast swift rapid | quickly swiftly rapidly | often frequently | immediately instantly
finally lastly | afterwards later | although though | wretched miserable | enemy foe
sleep slumber | walk stroll | dinner meal | ask enquire inquire | leader chief
`.trim().split(/[|\n]/).map(g => g.trim().split(/\s+/)).filter(g => g.length > 1);
const SYN = {};
SYN_GROUPS.forEach(g => g.forEach(w => { SYN[w] = uniq((SYN[w] || [w]).concat(g)); }));
const synonymsOf = w => SYN[String(w).toLowerCase()] || [String(w).toLowerCase()];
/* "stay" and "remain", "great city" and "big city": the same words, or words that mean the same */
function sameMeaning(a, b) {
  const A = normE(a).split(' '), B = normE(b).split(' ');
  return !!A[0] && A.length === B.length && A.every((x, i) => x === B[i] || synonymsOf(x).includes(B[i]));
}
/* returns 'exact', 'close' (a small spelling slip) or '' */
function matchEnglish(typed, en) {
  /* a number may be typed in figures: "8" for "eight" */
  const tn = UI.numberIn(typed);
  if (tn != null && String(en).replace(/\(.*?\)/g, ' ').split(/[,;\/]|\bor\b/).some(x => UI.numberIn(x) === tn)) return 'exact';
  const t = normE(UI.digitsToWords(typed)); if (!t) return '';
  const S = sensesOf(en);
  if (S.includes(t)) return 'exact';
  /* "wait" for "wait for", "catch sight" for "catch sight of": a missing little word at the end */
  if (S.some(s => s.startsWith(t + ' ') && /^(for|of|to|at|on|up|down|back|out|with)$/.test(s.slice(t.length + 1)))) return 'exact';
  if (S.some(s => s.replace(/ /g, '') === t.replace(/ /g, ''))) return 'exact';
  if (S.some(s => sameMeaning(s, t))) return 'exact';
  if (S.some(s => (s.length >= 5 && lev(s, t) <= (s.length >= 9 ? 2 : 1)) || (t + 's' === s || s + 's' === t || t + 'es' === s || s + 'es' === t))) return 'close';
  return '';
}
/* two meanings overlap ("now" and "now, already"): never offer one as a wrong answer to the other */
const overlaps = (a, b) => { const A = sensesOf(a), B = sensesOf(b); return A.some(x => B.includes(x)); };

/* the "Progressus meus" grammar point a word is recorded under */
function topicOf(w) {
  if (w.tier === (GREEK ? 3 : 6) && LC.TOPIC.voc_gcse) return 'voc_gcse';
  if (GREEK) return { noun: 'voc_noun', verb: 'voc_verb', adjective: 'voc_adj' }[w.pos] || 'voc_other';
  return { noun: 'voc_noun', verb: 'voc_verb', adjective: 'voc_adj', adverb: 'voc_adv', conjunction: 'voc_conj', preposition: 'voc_prep' }[w.pos] || 'voc_other';
}
const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
/* the address a link was opened from, unless the page was reloaded or reached with Back */
function freshLink() {
  try { const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0]; if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return null; } catch (e) {}
  return new URLSearchParams(location.search);
}

root.TL = { GREEK, LANG, POS, POS_OF, LISTS, levelTier, listsFor, words, fitsSub, matchTarget, matchEnglish, synonymsOf, sameMeaning, normT, normE, lev, overlaps, sensesOf, topicOf, isTeacher, freshLink,
  storeKey: name => (GREEK ? 'greekGames-' : 'latinGames-') + name };
})(window);
