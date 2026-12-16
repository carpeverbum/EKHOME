/* =====================================================================
   LATIN CORE: levels, grammar points (topics), morphology and question
   generators shared by all the levelled activities.
   Needs latin-data.js loaded first.

   Main entry points used by the activities:
     LC.LEVELS, LC.TOPICS             level definitions and grammar points
     LC.question(cfg, opts)           one multiple-choice question
     LC.sortRound(cfg)                a "hit every X" round (Whack-a-Mole)
     LC.paradigm(cfg)                 a table of forms (Dice, Battleships)
     LC.sentence(cfg)                 a sentence in chunks (Unseen Builder)
     LC.wordleWords(cfg), LC.dictionary()
     LC.derivativeQuestion(cfg)
   cfg = { level: 'y5' | 'y6' | 'ce1' | 'ce2' | 'ce3' | 'sch' | 'gcse', topics: [topic ids] }

   GCSE (OCR J282 language: the Defined Vocabulary List and its grammar) is a
   teacher-only level for now. It is not in LC.LEVELS, which the pupils' level
   choosers show; it is in LC.ALL_LEVELS. LC.levelsFor(current) gives the
   levels to show: GCSE appears only for a teacher (the Legatus password has
   been entered in this tab) or when a teacher's link has already set it.
   ===================================================================== */
(function (root) {
'use strict';
const D = root.LATIN_DATA;

/* ---------------- small helpers ---------------- */
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const head = en => en.split(',')[0].trim();

/* ---------------- levels and topics ---------------- */
const LEVELS = [
  { id: 'y5', name: 'Year 5', short: 'Y5', tier: 0, about: 'Present tense of all conjugations and sum; subject and object endings of 1st and 2nd declension nouns; high-frequency adjectives, adverbs and conjunctions.' },
  { id: 'y6', name: 'Year 6', short: 'Y6', tier: 2, about: 'Everything in CE Level 1 except the past tenses: all cases of 1st and 2nd declension nouns, adjectives, pronouns, prepositions, numbers, imperatives and infinitives.' },
  { id: 'ce1', name: 'CE Level 1', short: 'CE1', tier: 2, about: 'Adds the imperfect and perfect tenses and principal parts.' },
  { id: 'ce2', name: 'CE Level 2', short: 'CE2', tier: 3, about: 'Adds the 3rd declension, 3rd declension adjectives, comparison, is / ea / id, future and pluperfect tenses, possum and eo.' },
  { id: 'ce3', name: 'CE Level 3', short: 'CE3', tier: 4, about: 'Adds the 5th declension, the passive, hic / ille / qui / idem / ipse, volo / nolo / fero, participles, the imperfect subjunctive, purpose clauses and indirect commands.' },
  { id: 'sch', name: 'Scholarship', short: 'Sch', tier: 5, about: 'Adds the 4th declension, deponents, the pluperfect subjunctive, all infinitives, future participles, ablative absolutes, indirect statement and cum clauses.' }
];
const GCSE = { id: 'gcse', name: 'GCSE', short: 'GCSE', tier: 6, teacher: true, about: 'GCSE language (OCR J282): everything up to Scholarship, the rest of the OCR Defined Vocabulary List, the present and perfect subjunctive, indirect questions, result clauses, fear clauses and the gerundive of obligation. Teachers only for now.' };
const ALL_LEVELS = LEVELS.concat([GCSE]);
const LEVEL = Object.fromEntries(ALL_LEVELS.map(l => [l.id, l]));
const teacherOn = () => { try { return root.sessionStorage && root.sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
/* the levels a level chooser should show: GCSE only for a teacher, or if a teacher's link chose it */
const levelsFor = current => (teacherOn() || current === 'gcse') ? ALL_LEVELS : LEVELS;
/* grammar points a level chooser should show: the GCSE ones only with the GCSE level */
const topicsFor = current => levelsFor(current) === ALL_LEVELS ? TOPICS : TOPICS.filter(t => t.from !== 'gcse');

/* group: shown as a heading in the settings panel. from: the level where it is first taught. */
const TOPICS = [
  { id: 'voc_noun', group: 'Vocabulary', label: 'Nouns: meanings', from: 'y5' },
  { id: 'voc_verb', group: 'Vocabulary', label: 'Verbs: meanings', from: 'y5' },
  { id: 'voc_adj', group: 'Vocabulary', label: 'Adjectives: meanings', from: 'y5' },
  { id: 'voc_adv', group: 'Vocabulary', label: 'Adverbs: meanings', from: 'y5' },
  { id: 'voc_conj', group: 'Vocabulary', label: 'Conjunctions: meanings', from: 'y5' },
  { id: 'voc_prep', group: 'Vocabulary', label: 'Prepositions: meanings', from: 'y6' },
  { id: 'voc_other', group: 'Vocabulary', label: 'Pronouns and question words', from: 'y6' },
  { id: 'voc_pp', group: 'Vocabulary', label: 'Principal parts (perfect stems)', from: 'ce1' },

  { id: 'v_pres12', group: 'Verbs', label: 'Present tense: 1st and 2nd conjugations', from: 'y5' },
  { id: 'v_pres345', group: 'Verbs', label: 'Present tense: 3rd, 4th and mixed conjugations', from: 'y5' },
  { id: 'v_sum', group: 'Verbs', label: 'sum: present tense', from: 'y5' },
  { id: 'v_imper', group: 'Verbs', label: 'Imperatives', from: 'y6' },
  { id: 'v_inf', group: 'Verbs', label: 'Present infinitive', from: 'y6' },
  { id: 'v_impf', group: 'Verbs', label: 'Imperfect tense (active)', from: 'ce1' },
  { id: 'v_perf', group: 'Verbs', label: 'Perfect tense (active)', from: 'ce1' },
  { id: 'v_sumpast', group: 'Verbs', label: 'sum: imperfect and perfect', from: 'ce1' },
  { id: 'v_fut', group: 'Verbs', label: 'Future tense (active)', from: 'ce2' },
  { id: 'v_plup', group: 'Verbs', label: 'Pluperfect tense (active)', from: 'ce2' },
  { id: 'v_irreg2', group: 'Verbs', label: 'possum and eo', from: 'ce2' },
  { id: 'v_pass', group: 'Verbs', label: 'Passive voice (all indicative tenses)', from: 'ce3' },
  { id: 'v_irreg3', group: 'Verbs', label: 'volo, nolo and fero', from: 'ce3' },
  { id: 'v_part', group: 'Verbs', label: 'Present and perfect participles', from: 'ce3' },
  { id: 'v_subj1', group: 'Verbs', label: 'Imperfect subjunctive', from: 'ce3' },
  { id: 'v_dep', group: 'Verbs', label: 'Deponent verbs', from: 'sch' },
  { id: 'v_subj2', group: 'Verbs', label: 'Pluperfect subjunctive', from: 'sch' },
  { id: 'v_infall', group: 'Verbs', label: 'Perfect, future and passive infinitives', from: 'sch' },
  { id: 'v_futpart', group: 'Verbs', label: 'Future participle', from: 'sch' },

  { id: 'n1_na', group: 'Nouns', label: '1st declension: subject and object (nom. and acc.)', from: 'y5' },
  { id: 'n2_na', group: 'Nouns', label: '2nd declension: subject and object (nom. and acc.)', from: 'y5' },
  { id: 'n1_all', group: 'Nouns', label: '1st declension: all cases', from: 'y6', ext: ['y5'] },
  { id: 'n2_all', group: 'Nouns', label: '2nd declension: all cases', from: 'y6', ext: ['y5'] },
  { id: 'n3', group: 'Nouns', label: '3rd declension', from: 'ce2' },
  { id: 'n5', group: 'Nouns', label: '5th declension', from: 'ce3' },
  { id: 'n4', group: 'Nouns', label: '4th declension', from: 'sch' },

  { id: 'adj12', group: 'Adjectives, pronouns and other words', label: 'Adjective agreement (-us, -a, -um)', from: 'y6' },
  { id: 'adj3', group: 'Adjectives, pronouns and other words', label: '3rd declension adjectives', from: 'ce2' },
  { id: 'comp', group: 'Adjectives, pronouns and other words', label: 'Comparatives and superlatives', from: 'ce2' },
  { id: 'pron1', group: 'Adjectives, pronouns and other words', label: 'ego, tu, nos, vos', from: 'y6' },
  { id: 'pron2', group: 'Adjectives, pronouns and other words', label: 'is, ea, id', from: 'ce2' },
  { id: 'pron3', group: 'Adjectives, pronouns and other words', label: 'hic, ille, qui, idem and ipse', from: 'ce3' },
  { id: 'prep', group: 'Adjectives, pronouns and other words', label: 'Prepositions and their cases', from: 'y6' },
  { id: 'num', group: 'Adjectives, pronouns and other words', label: 'Numbers', from: 'y6' },

  { id: 's_svo', group: 'Sentences', label: 'Subject, object and verb sentences', from: 'y5' },
  { id: 's_purp', group: 'Sentences', label: 'Purpose clauses', from: 'ce3' },
  { id: 's_indcom', group: 'Sentences', label: 'Indirect commands', from: 'ce3' },
  { id: 's_ablabs', group: 'Sentences', label: 'Ablative absolutes', from: 'sch' },
  { id: 's_indst', group: 'Sentences', label: 'Indirect statement', from: 'sch' },
  { id: 's_cum', group: 'Sentences', label: 'cum clauses', from: 'sch' },

  /* GCSE (teacher-only for now). Kept at the end so the legion standards of the
     grammar points above keep their names. They do not win standards. */
  { id: 'voc_gcse', group: 'Vocabulary', label: 'GCSE words: irregular verbs, pronouns and quantity words', from: 'gcse' },
  { id: 'v_subj3', group: 'Verbs', label: 'Present and perfect subjunctive', from: 'gcse' },
  { id: 's_indq', group: 'Sentences', label: 'Indirect questions', from: 'gcse' },
  { id: 's_result', group: 'Sentences', label: 'Result clauses', from: 'gcse' },
  { id: 's_fear', group: 'Sentences', label: 'Fear clauses', from: 'gcse' },
  { id: 's_gerv', group: 'Sentences', label: 'Gerundive of obligation', from: 'gcse' }
];
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const LEVEL_ORDER = ALL_LEVELS.map(l => l.id);
const lvIndex = id => LEVEL_ORDER.indexOf(id);
/* Ready-made choices of grammar points for part of a level. "Year 5 part 1" is
   the first half of Year 5: 1st declension nouns (subject and object) and the
   present tense of 1st and 2nd conjugation verbs and sum. The 2nd declension,
   the other conjugations, adjectives, adverbs and conjunctions come later in
   the year. Ids that a page has not loaded (voc_n1… are in grammar-kinds.js)
   are left out, and voc_noun / voc_verb stand in for them. */
const PRESETS = {
  y5: [{ id: 'y5p1', label: 'Year 5 part 1', about: 'The first half of Year 5: 1st declension nouns (subject and object), and the present tense of 1st and 2nd conjugation verbs and sum.',
    topics: ['voc_n1', 'voc_v1', 'voc_v2', 'v_pres12', 'v_sum', 'n1_na', 's_svo'], fallback: { voc_n1: 'voc_noun', voc_v1: 'voc_verb', voc_v2: 'voc_verb' } }]
};
function presetsFor(level) { return PRESETS[level] || []; }
function presetTopics(p) { return uniq(p.topics.map(id => TOPIC[id] ? id : (p.fallback || {})[id]).filter(id => id && TOPIC[id])); }
/* At Year 5 the words follow the grammar points switched on: with only the
   1st declension on, no 2nd declension nouns turn up in vocabulary questions or
   sentences; with only the 1st and 2nd conjugations on, no 3rd, 4th or mixed
   conjugation verbs. (With no noun or verb grammar point on, every word is used.) */
function y5Decls(cfg) {
  if (!cfg || cfg.level !== 'y5' || !cfg.topics) return null;
  const d = uniq(cfg.topics.map(t => (nounTopicInfo(t) || [])[0]).filter(Boolean));
  return d.length ? d : null;
}
function y5Conjs(cfg) {
  if (!cfg || cfg.level !== 'y5' || !cfg.topics) return null;
  const a = cfg.topics.includes('v_pres12'), b = cfg.topics.includes('v_pres345');
  return a === b ? null : a ? [1, 2] : [3, 4, 5];
}
const nounOK = (cfg, n) => { const d = y5Decls(cfg); return !d || d.includes(n.decl); };
const verbOK = (cfg, v) => { const c = y5Conjs(cfg); return !c || c.includes(v.conj); };

/* Year 5 and Year 6 leave out some things by default; they can be added back */
const DEFAULT_OFF = { y5: [], y6: ['v_impf', 'v_perf', 'v_sumpast', 'voc_pp'] };

/* GCSE starts with the vocabulary, the GCSE grammar and the later constructions it builds on */
const GCSE_DEFAULT = ['voc_noun', 'voc_verb', 'voc_adj', 'voc_adv', 'voc_conj', 'voc_gcse', 'v_pass', 'v_subj1', 'v_subj2', 'v_subj3', 'v_dep', 'v_part',
  's_purp', 's_indcom', 's_ablabs', 's_indst', 's_cum', 's_indq', 's_result', 's_fear', 's_gerv'];
function defaultTopics(level) {
  if (level === 'gcse') return GCSE_DEFAULT.slice();
  const li = lvIndex(level);
  return TOPICS.filter(t => !t.extra && lvIndex(t.from) <= li && !(DEFAULT_OFF[level] || []).includes(t.id)).map(t => t.id);
}
/* Topics offered as "extensions" for a level: Year 5 extras + Year 6 tenses */
function extensionTopics(level) {
  return TOPICS.filter(t => (t.ext || []).includes(level) || (DEFAULT_OFF[level] || []).includes(t.id)).map(t => t.id);
}
const tierOf = cfg => LEVEL[cfg.level] ? LEVEL[cfg.level].tier : 0;
const on = (cfg, id) => cfg.topics.includes(id);

/* ======================= ENGLISH ======================= */
const IRREG_EN = {
  be: ['was', 'been'], see: ['saw', 'seen'], give: ['gave', 'given'], have: ['had', 'had'], hold: ['held', 'held'], say: ['said', 'said'],
  lead: ['led', 'led'], send: ['sent', 'sent'], write: ['wrote', 'written'], read: ['read', 'read'], run: ['ran', 'run'], drink: ['drank', 'drunk'],
  eat: ['ate', 'eaten'], come: ['came', 'come'], sleep: ['slept', 'slept'], take: ['took', 'taken'], make: ['made', 'made'], throw: ['threw', 'thrown'],
  hear: ['heard', 'heard'], find: ['found', 'found'], flee: ['fled', 'fled'], fight: ['fought', 'fought'], sing: ['sang', 'sung'], stand: ['stood', 'stood'],
  build: ['built', 'built'], leave: ['left', 'left'], seek: ['sought', 'sought'], drive: ['drove', 'driven'], meet: ['met', 'met'], catch: ['caught', 'caught'],
  tell: ['told', 'told'], go: ['went', 'gone'], overcome: ['overcame', 'overcome'], speak: ['spoke', 'spoken'], set: ['set', 'set'], show: ['showed', 'shown'],
  do: ['did', 'done'], know: ['knew', 'known'], bear: ['bore', 'borne'], bring: ['brought', 'brought'],
  think: ['thought', 'thought'], weep: ['wept', 'wept'], beg: ['begged', 'begged'], teach: ['taught', 'taught'], lie: ['lay', 'lain'], sit: ['sat', 'sat'],
  fall: ['fell', 'fallen'], buy: ['bought', 'bought'], wear: ['wore', 'worn'], understand: ['understood', 'understood'], drag: ['dragged', 'dragged'],
  sell: ['sold', 'sold'], feel: ['felt', 'felt'], rise: ['rose', 'risen'], hide: ['hid', 'hidden']
};
const ING_EN = { run: 'running', set: 'setting', die: 'dying', flee: 'fleeing', free: 'freeing', see: 'seeing', be: 'being', lie: 'lying', sit: 'sitting', beg: 'begging', drag: 'dragging' };
function en1(w) {
  const vowel = c => 'aeiou'.includes(c);
  const s = w === 'have' ? 'has' : w === 'be' ? 'is' : /(s|sh|ch|x|o)$/.test(w) ? w + 'es' : (/y$/.test(w) && !vowel(w[w.length - 2])) ? w.slice(0, -1) + 'ies' : w + 's';
  let past, pp;
  if (IRREG_EN[w]) [past, pp] = IRREG_EN[w];
  else { past = /e$/.test(w) ? w + 'd' : (/y$/.test(w) && !vowel(w[w.length - 2])) ? w.slice(0, -1) + 'ied' : w + 'ed'; pp = past; }
  const ing = ING_EN[w] || (/[^e]e$/.test(w) ? w.slice(0, -1) + 'ing' : w + 'ing');
  return { base: w, s, past, pp, ing };
}
/* English verb with a tail ("wait for", "catch sight of") */
function enVerb(meaning) {
  const h = head(meaning), sp = h.indexOf(' ');
  const w = sp < 0 ? h : h.slice(0, sp), tail = sp < 0 ? '' : h.slice(sp);
  const f = en1(w); const o = {};
  for (const k in f) o[k] = f[k] + tail;
  return o;
}
const SUBJ = ['I', 'you (sg.)', 'he/she/it', 'we', 'you (pl.)', 'they'];
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const BE_PRES = ['am', 'are', 'is', 'are', 'are', 'are'], BE_PAST = ['was', 'were', 'was', 'were', 'were', 'were'];
const HAVE = ['have', 'have', 'has', 'have', 'have', 'have'];
/* English for one person of a tense. subj: override the subject words (e.g. 'the girl'). */
function enTense(e, tense, voice, p, subj) {
  const S = subj !== undefined ? subj : SUBJ[p];
  const third = p === 2;
  if (voice === 'pass') {
    switch (tense) {
      case 'pres': return `${S} ${BE_PRES[p]} ${e.pp}`;
      case 'impf': return `${S} ${BE_PAST[p]} being ${e.pp}`;
      case 'fut': return `${S} will be ${e.pp}`;
      case 'perf': return `${S} ${BE_PAST[p]} ${e.pp}`;
      case 'plup': return `${S} had been ${e.pp}`;
    }
  }
  switch (tense) {
    case 'pres': return `${S} ${third ? e.s : e.base}`;
    case 'impf': return `${S} ${BE_PAST[p]} ${e.ing}`;
    case 'fut': return `${S} will ${e.base}`;
    case 'perf': return `${S} ${e.past}`;
    case 'plup': return `${S} had ${e.pp}`;
  }
}
const TENSE_NAME = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', plup: 'pluperfect' };

/* English nouns */
const IRREG_PL = { man: 'men', woman: 'women', child: 'children', person: 'people', wife: 'wives', foot: 'feet', ox: 'oxen' };
function enPlural(n) {
  if (n.enpl) return n.enpl;
  if (has(n, 'pl')) return n.en;
  const w = n.en; if (IRREG_PL[w]) return IRREG_PL[w];
  if (/(s|sh|ch|x)$/.test(w)) return w + 'es';
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
  return w + 's';
}
const enNoun = (n, num) => num === 'pl' ? enPlural(n) : n.en;

/* ======================= NOUNS ======================= */
/* Form arrays are stored nom, acc, gen, dat, abl, voc (the vocative is added last so older index-based code still works).
   CASE_ORDER is the UK teaching order, used whenever cases are listed or shown in a table. */
const CASES = ['nom', 'acc', 'gen', 'dat', 'abl', 'voc'];
const CASE_ORDER = ['nom', 'voc', 'acc', 'gen', 'dat', 'abl'];
const CASE_NAME = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const has = (n, f) => n.flags.includes(f);
function declNum(n) {
  const nom = n.nom, gen = n.gen, g = n.g;
  if (/(ae|arum)$/.test(gen) && !/orum$/.test(gen) && (gen.endsWith('ae') || gen.endsWith('arum')) && !n.d) { /* fall through below */ }
  return n.decl;
}
function decline(n) {
  const nom = n.nom, gen = n.gen, g = n.g, d = n.decl;
  let sg, pl;
  if (d === 1) { const s = gen.endsWith('arum') ? gen.slice(0, -4) : gen.slice(0, -2);
    sg = [nom, s + 'am', s + 'ae', s + 'ae', s + 'a']; pl = [s + 'ae', s + 'as', s + 'arum', s + 'is', s + 'is']; }
  else if (d === 2) { const s = gen.endsWith('orum') ? gen.slice(0, -4) : gen.slice(0, -1);
    if (g === 'n') { sg = [nom, nom, s + 'i', s + 'o', s + 'o']; pl = [s + 'a', s + 'a', s + 'orum', s + 'is', s + 'is']; }
    else { sg = [nom, s + 'um', s + 'i', s + 'o', s + 'o']; pl = [s + 'i', s + 'os', s + 'orum', s + 'is', s + 'is']; } }
  else if (d === 3) {
    if (has(n, 'pl')) { const s = gen.slice(0, -3); pl = [s + 'es', s + 'es', gen, s + 'ibus', s + 'ibus']; }
    else { const s = gen.slice(0, -2), istem = has(n, 'i') || has(n, 'ni'), gp = istem ? s + 'ium' : s + 'um';
      if (g === 'n') { const ni = has(n, 'ni');
        sg = [nom, nom, s + 'is', s + 'i', ni ? s + 'i' : s + 'e']; pl = [ni ? s + 'ia' : s + 'a', ni ? s + 'ia' : s + 'a', gp, s + 'ibus', s + 'ibus']; }
      else { sg = [nom, s + 'em', s + 'is', s + 'i', s + 'e']; pl = [s + 'es', s + 'es', gp, s + 'ibus', s + 'ibus']; } } }
  else if (d === 4) {
    if (nom === 'domus') { sg = ['domus', 'domum', 'domus', 'domui', 'domo']; pl = ['domus', 'domus', 'domuum', 'domibus', 'domibus']; }
    else if (g === 'n') { const s = nom.slice(0, -1); sg = [nom, nom, s + 'us', s + 'u', s + 'u']; pl = [s + 'ua', s + 'ua', s + 'uum', s + 'ibus', s + 'ibus']; }
    else { const s = nom.slice(0, -2); sg = [nom, s + 'um', s + 'us', s + 'ui', s + 'u']; pl = [s + 'us', s + 'us', s + 'uum', s + 'ibus', s + 'ibus']; } }
  else { const s = nom.slice(0, -2); sg = [nom, s + 'em', s + (s.endsWith('i') ? 'ei' : 'ei'), s + 'ei', s + 'e']; pl = [s + 'es', s + 'es', s + 'erum', s + 'ebus', s + 'ebus']; }
  if (has(n, 'pl')) sg = null;
  if (has(n, 'sg')) pl = null;
  if (sg) sg.push(vocSg(n)); if (pl) pl.push(pl[0]);   /* vocative: same as the nominative except 2nd-declension -us nouns */
  return { sg, pl };
}
function vocSg(n) {
  const nom = n.nom;
  if (n.decl !== 2 || n.g === 'n' || !nom.endsWith('us') || nom === 'deus') return nom;
  return nom.endsWith('ius') ? nom.slice(0, -2) : nom.slice(0, -2) + 'e';   /* filius > fili, servus > serve */
}
/* work out declension from the genitive */
D.NOUNS.forEach(n => {
  const g = n.gen;
  if (/(ae|arum)$/.test(g) && (n.nom.endsWith('a') || n.nom.endsWith('ae'))) n.decl = 1;
  else if (/(i|orum)$/.test(g) && !/is$/.test(g) && !(/ei$/.test(g) && n.nom.endsWith('es')) && !g.endsWith('ium') || (g.endsWith('orum'))) n.decl = 2;
  else if (/ei$/.test(g) && n.nom.endsWith('es')) n.decl = 5;
  else if (/us$/.test(g) && (n.nom.endsWith('us') || n.nom.endsWith('u'))) n.decl = 4;
  else n.decl = 3;
  if (n.nom === 'res') n.decl = 5;
  n.pos = 'noun';
});
/* all (form, case, number) cells of a noun, limited to some cases */
function nounCells(n, cases) {
  const t = decline(n), out = [];
  [['sg', t.sg], ['pl', t.pl]].forEach(([num, arr]) => { if (arr) arr.forEach((f, i) => { if (cases.includes(CASES[i])) out.push({ f, c: CASES[i], num }); }); });
  return out;
}
const parseLabel = (c, num) => `${CASE_NAME[c]} ${NUM_NAME[num]}`;
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
/* every case and number a set of cells covers, UK style and order:
   "nominative, vocative or accusative singular"; "genitive or dative singular, or nominative or vocative plural" */
function caseDesc(cells) {
  return ['sg', 'pl'].map(num => {
    const cs = CASE_ORDER.filter(c => cells.some(x => x.num === num && x.c === c));
    return cs.length ? `${orList(cs.map(c => CASE_NAME[c]))} ${NUM_NAME[num]}` : '';
  }).filter(Boolean).join(', or ');
}
/* all the cells that share a form, among the cases being practised (default: every case) */
const formCells = (n, f, cases) => nounCells(n, cases || CASES).filter(x => x.f === f);

/* ======================= ADJECTIVES ======================= */
const GENDERS = ['m', 'f', 'n'];
const G_NAME = { m: 'masculine', f: 'feminine', n: 'neuter' };
/* returns {m:{sg,pl}, f:{sg,pl}, n:{sg,pl}}, each array nom, acc, gen, dat, abl, voc */
function adjForms(a) {
  const F = adjForms5(a), m = a.dict.split(' ')[0];
  GENDERS.forEach(g => ['sg', 'pl'].forEach(num => { const arr = F[g][num]; if (arr) arr.push(arr[0]); }));
  if (a.type === 12 && F.m.sg && m.endsWith('us')) F.m.sg[5] = m === 'meus' ? 'mi' : m.slice(0, -2) + 'e';   /* bone, mi */
  return F;
}
function adjForms5(a) {
  const p = a.dict.split(' ');
  if (a.type === 12) {
    const [m, f] = p; const s = f.slice(0, -1);
    const M = { sg: [m, s + 'um', s + 'i', s + 'o', s + 'o'], pl: [s + 'i', s + 'os', s + 'orum', s + 'is', s + 'is'] };
    const F = { sg: [f, s + 'am', s + 'ae', s + 'ae', s + 'a'], pl: [s + 'ae', s + 'as', s + 'arum', s + 'is', s + 'is'] };
    const N = { sg: [s + 'um', s + 'um', s + 'i', s + 'o', s + 'o'], pl: [s + 'a', s + 'a', s + 'orum', s + 'is', s + 'is'] };
    if (m === 'ceteri') return { m: { sg: null, pl: M.pl }, f: { sg: null, pl: F.pl }, n: { sg: null, pl: N.pl } };
    return { m: M, f: F, n: N };
  }
  let mNom, fNom, nNom, s;
  if (p.length === 3) { [mNom, fNom, nNom] = p; s = fNom.slice(0, -2); }           /* celer celeris celere */
  else if (p[1].endsWith('e') && p[0].endsWith('is')) { mNom = fNom = p[0]; nNom = p[1]; s = p[0].slice(0, -2); } /* fortis forte */
  else { mNom = fNom = nNom = p[0]; s = p[1].slice(0, -2); }                        /* ingens ingentis */
  const mf = nom => ({ sg: [nom, s + 'em', s + 'is', s + 'i', s + 'i'], pl: [s + 'es', s + 'es', s + 'ium', s + 'ibus', s + 'ibus'] });
  return { m: mf(mNom), f: mf(fNom), n: { sg: [nNom, nNom, s + 'is', s + 'i', s + 'i'], pl: [s + 'ia', s + 'ia', s + 'ium', s + 'ibus', s + 'ibus'] } };
}
/* every (gender, number, case) the form could be */
function adjParses(a, form) {
  const F = adjForms(a), out = [];
  GENDERS.forEach(g => ['sg', 'pl'].forEach(num => { const arr = F[g][num]; if (arr) arr.forEach((f, i) => { if (f === form) out.push(g + num + CASES[i]); }); }));
  return out;
}

/* ======================= PRONOUNS ======================= */
const PRON = {
  is: { mean: 'he, she, it; that', m: ['is eum eius ei eo', 'ei eos eorum eis eis'], f: ['ea eam eius ei ea', 'eae eas earum eis eis'], n: ['id id eius ei eo', 'ea ea eorum eis eis'] },
  hic: { mean: 'this', m: ['hic hunc huius huic hoc', 'hi hos horum his his'], f: ['haec hanc huius huic hac', 'hae has harum his his'], n: ['hoc hoc huius huic hoc', 'haec haec horum his his'] },
  ille: { mean: 'that', m: ['ille illum illius illi illo', 'illi illos illorum illis illis'], f: ['illa illam illius illi illa', 'illae illas illarum illis illis'], n: ['illud illud illius illi illo', 'illa illa illorum illis illis'] },
  qui: { mean: 'who, which', m: ['qui quem cuius cui quo', 'qui quos quorum quibus quibus'], f: ['quae quam cuius cui qua', 'quae quas quarum quibus quibus'], n: ['quod quod cuius cui quo', 'quae quae quorum quibus quibus'] },
  idem: { mean: 'the same', m: ['idem eundem eiusdem eidem eodem', 'eidem eosdem eorundem eisdem eisdem'], f: ['eadem eandem eiusdem eidem eadem', 'eaedem easdem earundem eisdem eisdem'], n: ['idem idem eiusdem eidem eodem', 'eadem eadem eorundem eisdem eisdem'] },
  ipse: { mean: '-self (himself, herself, itself)', m: ['ipse ipsum ipsius ipsi ipso', 'ipsi ipsos ipsorum ipsis ipsis'], f: ['ipsa ipsam ipsius ipsi ipsa', 'ipsae ipsas ipsarum ipsis ipsis'], n: ['ipsum ipsum ipsius ipsi ipso', 'ipsa ipsa ipsorum ipsis ipsis'] }
};
const PERSONAL = [ /* Latin | English | case label */
  ['ego', 'I', 'nom'], ['me', 'me', 'acc'], ['tu', 'you (sg., subject)', 'nom'], ['te', 'you (sg., object)', 'acc'],
  ['nos', 'we / us', 'nom/acc'], ['vos', 'you (pl.)', 'nom/acc']
];
const PERSONAL2 = [['mihi', 'to / for me'], ['tibi', 'to / for you (sg.)'], ['nobis', 'to / for us'], ['vobis', 'to / for you (pl.)'], ['se', 'himself, herself, themselves'], ['sibi', 'to / for himself, herself, themselves']];
function pronCells(key) {
  const P = PRON[key], out = [];
  GENDERS.forEach(g => P[g].forEach((row, ni) => row.split(' ').forEach((f, ci) => out.push({ f, g, num: ni ? 'pl' : 'sg', c: CASES[ci] }))));
  return out;
}

/* ======================= VERBS ======================= */
/* Verbs are listed in the "I" form (voco), so their glosses read "I call", not "call".
   v.en stays the bare meaning, which is used to build English sentences. */
const iForm = en => en.split(/,\s*/).map(m => /^I /.test(m) ? m : 'I ' + m.replace(/^be\b/, 'am').replace(/^not /, 'do not ')).join(', ');
D.VERBS.forEach(v => {
  v.gl = iForm(v.en);
  v.pos = 'verb';
  v.stem = (v.conj === 3 || v.conj === 5) ? v.inf.slice(0, -3) : v.inf.slice(0, -2);
  v.ppp = v.sup ? v.sup.slice(0, -2) + 'us' : null;
  v.fap = v.sup ? v.sup.slice(0, -2) + 'urus' : null;
  if (v.lemma === 'fugio') v.fap = 'fugiturus';
  if (v.lemma === 'iuvo') v.fap = 'iuvaturus';
  v.e = enVerb(v.en);
});
D.DEPONENTS.forEach(v => {
  v.pos = 'verb';
  v.gl = iForm(v.en);
  v.stem = v.conj === 1 ? v.inf.slice(0, -2) : v.inf.slice(0, -1);
  v.fap = v.lemma === 'morior' ? 'moriturus' : v.ppp.slice(0, -2) + 'urus';
  v.e = enVerb(v.en);
});
/* UK style: a verb is listed with its conjugation in brackets, "porto (1)", not with its infinitive ("porto, portare") */
const conjLabel = v => (v.conj === 5 ? 'mixed' : String(v.conj)) + (v.dep ? ', deponent' : '');
const verbDict = v => `${v.lemma} (${conjLabel(v)})`;
const ACT = ['m', 's', 't', 'mus', 'tis', 'nt'], PAS = ['r', 'ris', 'tur', 'mur', 'mini', 'ntur'];
const plOf = ppp => ppp.slice(0, -2) + 'i';
function presAct(v) { const s = v.stem, c = v.conj;
  if (c <= 2) return [v.lemma, s + 's', s + 't', s + 'mus', s + 'tis', s + 'nt'];
  if (c === 3) return [v.lemma, s + 'is', s + 'it', s + 'imus', s + 'itis', s + 'unt'];
  if (c === 4) return [v.lemma, s + 's', s + 't', s + 'mus', s + 'tis', s + 'unt'];
  return [v.lemma, s + 'is', s + 'it', s + 'imus', s + 'itis', s + 'iunt']; }
function presPas(v) { const s = v.stem, c = v.conj;
  if (c === 1) return [s.slice(0, -1) + 'or', s + 'ris', s + 'tur', s + 'mur', s + 'mini', s + 'ntur'];
  if (c === 2) return [s + 'or', s + 'ris', s + 'tur', s + 'mur', s + 'mini', s + 'ntur'];
  if (c === 3) return [s + 'or', s + 'eris', s + 'itur', s + 'imur', s + 'imini', s + 'untur'];
  if (c === 4) return [s + 'or', s + 'ris', s + 'tur', s + 'mur', s + 'mini', s + 'untur'];
  return [s + 'ior', s + 'eris', s + 'itur', s + 'imur', s + 'imini', s + 'iuntur']; }
const impfBase = v => v.conj <= 2 ? v.stem + 'ba' : v.conj === 5 ? v.stem + 'ieba' : v.stem + 'eba';
function futAct(v) { const s = v.stem;
  if (v.conj <= 2) return ['bo', 'bis', 'bit', 'bimus', 'bitis', 'bunt'].map(e => s + e);
  const b = v.conj === 5 ? s + 'i' : s; return ['am', 'es', 'et', 'emus', 'etis', 'ent'].map(e => b + e); }
function futPas(v) { const s = v.stem;
  if (v.conj <= 2) return ['bor', 'beris', 'bitur', 'bimur', 'bimini', 'buntur'].map(e => s + e);
  const b = v.conj === 5 ? s + 'i' : s; return ['ar', 'eris', 'etur', 'emur', 'emini', 'entur'].map(e => b + e); }
const auxForms = (ppp, aux) => aux.map((a, i) => (i < 3 ? ppp : plOf(ppp)) + ' ' + a);
const SUM = { pres: ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'], impf: ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'],
  fut: ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erunt'], perf: ['fui', 'fuisti', 'fuit', 'fuimus', 'fuistis', 'fuerunt'],
  plup: ['fueram', 'fueras', 'fuerat', 'fueramus', 'fueratis', 'fuerant'], subj: ['essem', 'esses', 'esset', 'essemus', 'essetis', 'essent'] };
const SUBJ_PLUP_AUX = SUM.subj;
const perfEnd = ['i', 'isti', 'it', 'imus', 'istis', 'erunt'], plupEnd = ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'];

/* Irregular verbs: Latin tables + English for each tense */
const IRR = {
  sum: { en: 'be', inf: 'esse', imp: ['es', 'este'], t: { pres: SUM.pres, impf: SUM.impf, fut: SUM.fut, perf: SUM.perf, plup: SUM.plup }, subj: SUM.subj,
    english: (tense, p) => ({ pres: `${SUBJ[p]} ${BE_PRES[p]}`, impf: `${SUBJ[p]} ${BE_PAST[p]}`, fut: `${SUBJ[p]} will be`, perf: `${SUBJ[p]} ${HAVE[p]} been`, plup: `${SUBJ[p]} had been` })[tense] },
  possum: { en: 'be able', inf: 'posse', t: { pres: ['possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'], impf: SUM.impf.map(f => 'pot' + f),
      fut: SUM.fut.map(f => 'pot' + f), perf: perfEnd.map(e => 'potu' + e), plup: plupEnd.map(e => 'potu' + e) }, subj: SUM.subj.map(f => 'pos' + f.slice(2)),
    english: (tense, p) => ({ pres: `${SUBJ[p]} can`, impf: `${SUBJ[p]} ${BE_PAST[p]} able`, fut: `${SUBJ[p]} will be able`, perf: `${SUBJ[p]} ${HAVE[p]} been able`, plup: `${SUBJ[p]} had been able` })[tense] },
  eo: { en: 'go', inf: 'ire', imp: ['i', 'ite'], t: { pres: ['eo', 'is', 'it', 'imus', 'itis', 'eunt'], impf: ACT.map(e => 'iba' + e).map((f, i) => i ? f : 'ibam'),
      fut: ['ibo', 'ibis', 'ibit', 'ibimus', 'ibitis', 'ibunt'], perf: ['ii', 'isti', 'iit', 'iimus', 'istis', 'ierunt'], plup: plupEnd.map(e => 'i' + e) }, subj: ACT.map(e => 'ire' + e),
    english: null },
  volo: { en: 'want', inf: 'velle', t: { pres: ['volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt'], impf: ACT.map(e => 'voleba' + e).map((f, i) => i ? f : 'volebam'),
      fut: ['volam', 'voles', 'volet', 'volemus', 'voletis', 'volent'], perf: perfEnd.map(e => 'volu' + e), plup: plupEnd.map(e => 'volu' + e) }, subj: ACT.map(e => 'velle' + e),
    english: null },
  nolo: { en: 'not want', inf: 'nolle', imp: ['noli', 'nolite'], t: { pres: ['nolo', 'non vis', 'non vult', 'nolumus', 'non vultis', 'nolunt'], impf: ACT.map(e => 'noleba' + e).map((f, i) => i ? f : 'nolebam'),
      fut: ['nolam', 'noles', 'nolet', 'nolemus', 'noletis', 'nolent'], perf: perfEnd.map(e => 'nolu' + e), plup: plupEnd.map(e => 'nolu' + e) }, subj: ACT.map(e => 'nolle' + e),
    english: (tense, p) => ({ pres: `${SUBJ[p]} ${p === 2 ? 'does' : 'do'} not want`, impf: `${SUBJ[p]} ${BE_PAST[p]} unwilling`, fut: `${SUBJ[p]} will be unwilling`, perf: `${SUBJ[p]} ${HAVE[p]} been unwilling`, plup: `${SUBJ[p]} had been unwilling` })[tense] },
  fero: { en: 'carry', inf: 'ferre', imp: ['fer', 'ferte'], t: { pres: ['fero', 'fers', 'fert', 'ferimus', 'fertis', 'ferunt'], impf: ACT.map(e => 'fereba' + e).map((f, i) => i ? f : 'ferebam'),
      fut: ['feram', 'feres', 'feret', 'feremus', 'feretis', 'ferent'], perf: perfEnd.map(e => 'tul' + e), plup: plupEnd.map(e => 'tul' + e) }, subj: ACT.map(e => 'ferre' + e),
    pas: { pres: ['feror', 'ferris', 'fertur', 'ferimur', 'ferimini', 'feruntur'], impf: PAS.map(e => 'fereba' + e), fut: ['ferar', 'fereris', 'feretur', 'feremur', 'feremini', 'ferentur'],
      perf: auxForms('latus', SUM.pres), plup: auxForms('latus', SUM.impf) }, english: null }
};
Object.entries(IRR).forEach(([k, v]) => { v.lemma = k; v.irr = true; v.pos = 'verb'; v.gl = iForm(v.en); v.e = enVerb(v.en === 'not want' ? 'want' : v.en); });
IRR.sum.tier = 0; IRR.possum.tier = 3; IRR.eo.tier = 3; IRR.volo.tier = 4; IRR.nolo.tier = 4; IRR.fero.tier = 4;

/* Every finite form of a verb as cells {f, tense, voice, mood, p, en, desc} */
function verbCells(v, opts) {
  const tenses = opts.tenses, out = [];
  const push = (arr, tense, voice, mood, enf) => arr.forEach((f, p) => out.push({ f, tense, voice, mood, p, en: enf ? enf(p) : '', desc: `${PERS[p]}, ${TENSE_NAME[tense]} ${mood === 'subj' ? 'subjunctive' : 'indicative'}${voice === 'pass' ? ' passive' : v.dep ? ' (deponent)' : opts.showVoice ? ' active' : ''}` }));
  if (v.irr) {
    tenses.forEach(t => push(v.t[t], t, 'act', 'ind', p => v.english ? v.english(t, p) : enTense(v.e, t, 'act', p)));
    if (opts.pass && v.pas) tenses.forEach(t => push(v.pas[t], t, 'pass', 'ind', p => enTense(v.e, t, 'pass', p)));
    return out;
  }
  if (v.dep) {
    const P = { pres: presPas(v), impf: PAS.map(e => impfBase(v) + e), fut: futPas(v), perf: auxForms(v.ppp, SUM.pres), plup: auxForms(v.ppp, SUM.impf) };
    tenses.forEach(t => push(P[t], t, 'act', 'ind', p => enTense(v.e, t, 'act', p)));
    return out;
  }
  const A = { pres: presAct(v), impf: ACT.map((e, i) => impfBase(v) + e), fut: futAct(v), perf: perfEnd.map(e => v.perf + e), plup: plupEnd.map(e => v.perf + e) };
  tenses.forEach(t => push(A[t], t, 'act', 'ind', p => enTense(v.e, t, 'act', p)));
  if (opts.pass && v.t) {
    const P = { pres: presPas(v), impf: PAS.map(e => impfBase(v) + e), fut: futPas(v), perf: auxForms(v.ppp, SUM.pres), plup: auxForms(v.ppp, SUM.impf) };
    tenses.forEach(t => push(P[t], t, 'pass', 'ind', p => enTense(v.e, t, 'pass', p)));
  }
  return out;
}
function subjBase(v) { if (v.irr) return null; if (!v.dep) return v.inf; return v.conj === 1 ? v.stem + 're' : v.stem + 'ere'; }
function presSubjStem(v) { const s = v.stem, c = v.conj; return c === 1 ? s.slice(0, -1) + 'e' : c === 5 ? s + 'ia' : s + 'a'; }
const PERF_SUBJ = ['erim', 'eris', 'erit', 'erimus', 'eritis', 'erint'], SUM_PRES_SUBJ = ['sim', 'sis', 'sit', 'simus', 'sitis', 'sint'];
function subjCells(v, which) {
  const out = [];
  if (which === 'pres' || which === 'perf') {
    if (v.irr || v.dep) return out;
    if (which === 'pres') {
      ACT.forEach((e, p) => out.push({ f: presSubjStem(v) + e, desc: `${PERS[p]}, present subjunctive active` }));
      if (v.t) PAS.forEach((e, p) => out.push({ f: presSubjStem(v) + e, desc: `${PERS[p]}, present subjunctive passive` }));
    } else {
      PERF_SUBJ.forEach((e, p) => out.push({ f: v.perf + e, desc: `${PERS[p]}, perfect subjunctive active` }));
      if (v.t) auxForms(v.ppp, SUM_PRES_SUBJ).forEach((f, p) => out.push({ f, desc: `${PERS[p]}, perfect subjunctive passive` }));
    }
    return out;
  }
  if (which === 'impf') {
    if (v.irr) { v.subj.forEach((f, p) => out.push({ f, desc: `${PERS[p]}, imperfect subjunctive` })); return out; }
    if (v.dep) { PAS.forEach((e, p) => out.push({ f: subjBase(v) + e, desc: `${PERS[p]}, imperfect subjunctive (deponent)` })); return out; }
    ACT.forEach((e, p) => out.push({ f: v.inf + e, desc: `${PERS[p]}, imperfect subjunctive active` }));
    if (v.t) PAS.forEach((e, p) => out.push({ f: v.inf + e, desc: `${PERS[p]}, imperfect subjunctive passive` }));
  } else {
    if (v.irr) return out;
    if (v.dep) { auxForms(v.ppp, SUBJ_PLUP_AUX).forEach((f, p) => out.push({ f, desc: `${PERS[p]}, pluperfect subjunctive (deponent)` })); return out; }
    ACT.forEach((e, p) => out.push({ f: v.perf + 'isse' + e, desc: `${PERS[p]}, pluperfect subjunctive active` }));
    if (v.t) auxForms(v.ppp, SUBJ_PLUP_AUX).forEach((f, p) => out.push({ f, desc: `${PERS[p]}, pluperfect subjunctive passive` }));
  }
  return out;
}
const IMPV_IRREG = { dico: 'dic', duco: 'duc', reduco: 'reduc', facio: 'fac' };
function imperatives(v) {
  if (v.irr) return v.imp ? [v.imp[0], v.imp[1]] : null;
  if (v.dep) return null;
  const c = v.conj, s = v.stem;
  const sg = IMPV_IRREG[v.lemma] || (c === 3 || c === 5 ? s + 'e' : s);
  return [sg, (c === 3 || c === 5) ? s + 'ite' : s + 'te'];
}
function presPart(v) { const s = v.stem, c = v.conj; return c <= 2 ? s + 'ns' : c === 5 ? s + 'iens' : s + 'ens'; }
function presPartStem(v) { const s = v.stem, c = v.conj; return c <= 2 ? s + 'nt' : c === 5 ? s + 'ient' : s + 'ent'; }
function infPas(v) { return (v.conj === 3 || v.conj === 5) ? v.stem + 'i' : v.stem + 'ri'; }

/* ======================= WORD POOLS ======================= */
/* tier rule: Year 6 uses the CE Level 1 list. Pools widen if a topic needs words above the level. */
const byTier = (list, tier) => list.filter(w => w.tier <= tier);
function pool(list, tier, test) {
  let p = byTier(list, tier).filter(test || (() => true));
  for (let t = tier + 1; p.length < 4 && t <= 5; t++) p = byTier(list, t).filter(test || (() => true));
  return p;
}
const ADJ = D.ADJECTIVES.map(a => Object.assign(a, { pos: 'adj' }));

/* ======================= QUESTION BUILDING ======================= */
/* Q = { topic, ask, prompt, lat (true if the prompt is Latin), answer, options, explain } */
function mcq(topic, ask, prompt, lat, answer, wrongs, explain, extra) {
  const ws = uniq(wrongs.filter(w => w && w !== answer));
  const opts = shuffle([answer, ...shuffle(ws).slice(0, 3)]);
  return Object.assign({ topic, topicLabel: TOPIC[topic] ? TOPIC[topic].label : '', ask, prompt, lat, answer, options: opts, explain: explain || '' }, extra || {});
}
function enabledTenses(cfg) {
  const t = ['pres'];
  if (on(cfg, 'v_impf')) t.push('impf'); if (on(cfg, 'v_perf')) t.push('perf');
  if (on(cfg, 'v_fut')) t.push('fut'); if (on(cfg, 'v_plup')) t.push('plup');
  return t;
}
function verbPoolFor(cfg, topic) {
  const tier = Math.max(tierOf(cfg), topic === 'v_pres345' || topic === 'v_pres12' ? 0 : 0);
  if (topic === 'v_pres12') return pool(D.VERBS, tier, v => v.conj <= 2);
  if (topic === 'v_pres345') return pool(D.VERBS, tier, v => v.conj >= 3);
  if (topic === 'v_pass') return pool(D.VERBS, tier, v => v.t);
  if (topic === 'v_dep') return D.DEPONENTS;
  if (topic === 'v_sum') return [IRR.sum];
  if (topic === 'v_sumpast') return [IRR.sum];
  if (topic === 'v_irreg2') return [IRR.possum, IRR.eo];
  if (topic === 'v_irreg3') return [IRR.volo, IRR.nolo, IRR.fero];
  /* tense topics: any verb, conjugations limited by what is switched on at Year 5 / Year 6 */
  const c12 = on(cfg, 'v_pres12') || !on(cfg, 'v_pres345'), c345 = on(cfg, 'v_pres345') || !on(cfg, 'v_pres12');
  return pool(D.VERBS, tier, v => (v.conj <= 2 ? c12 : c345));
}
const TENSE_OF_TOPIC = { v_impf: 'impf', v_perf: 'perf', v_fut: 'fut', v_plup: 'plup' };

/* Verb-form question for a topic that is about finite tenses */
function verbQuestion(cfg, topic, dir) {
  let verbs = verbPoolFor(cfg, topic), tenses, pass = false, targetTenses;
  const all = enabledTenses(cfg);
  if (topic === 'v_pres12' || topic === 'v_pres345' || topic === 'v_sum') targetTenses = ['pres'];
  else if (topic === 'v_sumpast') targetTenses = ['impf', 'perf'];
  else if (TENSE_OF_TOPIC[topic]) targetTenses = [TENSE_OF_TOPIC[topic]];
  else targetTenses = all;
  if (topic === 'v_irreg2' || topic === 'v_irreg3' || topic === 'v_dep') targetTenses = uniq(['pres', 'impf', 'fut', 'perf', 'plup'].filter(t => all.includes(t) || tierOf(cfg) >= 3));
  if (topic === 'v_sumpast') tenses = uniq(['pres', 'impf', 'perf', ...all]); else tenses = uniq([...all, ...targetTenses]);
  if (topic === 'v_pass') pass = true;
  const v = pick(verbs);
  const showVoice = on(cfg, 'v_pass') && !v.dep;
  let cells = verbCells(v, { tenses, pass: pass || (on(cfg, 'v_pass') && topic !== 'v_dep'), showVoice });
  let targets = cells.filter(c => targetTenses.includes(c.tense) && (topic === 'v_pass' ? c.voice === 'pass' : topic === 'v_dep' || v.irr ? true : c.voice === 'act' || !TENSE_OF_TOPIC[topic]));
  if (!targets.length) targets = cells;
  const c = pick(targets);
  const same = cells.filter(x => x.f === c.f);
  const tag = v.irr ? v.lemma : `${v.lemma}, ${v.gl}`;
  dir = dir || pick(['toEn', 'toEn', 'toLat', 'parse']);
  if (dir === 'parse') {
    const wrong = cells.filter(x => !same.some(s => s.desc === x.desc)).map(x => x.desc);
    return mcq(topic, `What is this form of ${v.lemma}?`, c.f, true, c.desc, wrong, `${c.f} is ${same.map(s => s.desc).join(' or ')}: “${c.en}”.`);
  }
  if (dir === 'toLat') {
    /* the same shape first: a two-word answer (portati erant) should not be the only two-word option */
    const words = f => f.split(' ').length;
    const all = uniq(cells.filter(x => x.f !== c.f && x.en !== c.en).map(x => x.f));
    const alike = shuffle(all.filter(f => words(f) === words(c.f)));
    const wrong = alike.length >= 3 ? alike : alike.concat(shuffle(all.filter(f => words(f) !== words(c.f))).slice(0, 3 - alike.length));
    return mcq(topic, `How do you say this in Latin? (${v.lemma})`, c.en, false, c.f, wrong, `“${c.en}” is ${c.f} (${c.desc}).`);
  }
  const okEn = same.map(s => s.en);
  const wrong = cells.filter(x => !okEn.includes(x.en)).map(x => x.en);
  return mcq(topic, `What does this mean? (${tag})`, c.f, true, c.en, wrong, `${c.f} is ${same.map(s => s.desc).join(' or ')}.`);
}

function imperativeQuestion(cfg) {
  const verbs = pool(D.VERBS, tierOf(cfg), v => true).concat(tierOf(cfg) >= 3 ? [IRR.sum, IRR.eo] : []);
  const v = pick(verbs), imp = imperatives(v);
  const which = rnd(2), f = imp[which];
  const en = `${cap(v.e.base)}! (${which ? 'plural, to more than one person' : 'singular, to one person'})`;
  const enOther = `${cap(v.e.base)}! (${which ? 'singular, to one person' : 'plural, to more than one person'})`;
  const cells = verbCells(v, { tenses: ['pres'] });
  if (rnd(2)) {
    const wrongs = [imp[1 - which], ...cells.map(x => x.f), v.irr ? v.inf : v.inf].filter(x => x !== f);
    return mcq('v_imper', `Which Latin form means this order?`, en, false, f, wrongs, `${f} is the ${which ? 'plural' : 'singular'} imperative of ${v.lemma}.`);
  }
  const wrongs = [enOther, `${SUBJ[2]} ${v.e.s}`, `to ${v.e.base}`, `${SUBJ[4]} ${v.e.base}`];
  return mcq('v_imper', `What does this order mean? (${v.lemma})`, f + '!', true, en, wrongs, `${f} is the ${which ? 'plural' : 'singular'} imperative of ${v.lemma}.`);
}
function infinitiveQuestion(cfg, topic) {
  if (topic === 'v_infall') {
    const v = pick(pool(D.VERBS, tierOf(cfg), x => x.t && x.fap)), types = [
      [v.inf, `to ${v.e.base}`, 'present active'], [v.perf + 'isse', `to have ${v.e.pp}`, 'perfect active'], [infPas(v), `to be ${v.e.pp}`, 'present passive'],
      [v.ppp + ' esse', `to have been ${v.e.pp}`, 'perfect passive'], [v.fap + ' esse', `to be about to ${v.e.base}`, 'future active']];
    const [f, en, name] = pick(types);
    if (rnd(2)) return mcq(topic, `What does this infinitive mean? (${v.lemma})`, f, true, en, types.map(t => t[1]), `${f} is the ${name} infinitive.`);
    return mcq(topic, `Which infinitive is this? (${v.lemma})`, f, true, name, types.map(t => t[2]), `${f}: ${en}.`);
  }
  const verbs = pool(D.VERBS, tierOf(cfg)).concat([IRR.sum], tierOf(cfg) >= 3 ? [IRR.possum, IRR.eo] : []);
  const v = pick(verbs), en = `to ${v.e.base}`;
  const cells = verbCells(v, { tenses: ['pres'] });
  if (rnd(2)) {
    const wrongs = verbs.filter(x => x !== v).map(x => `to ${x.e.base}`).slice(0, 20).concat([`${SUBJ[2]} ${v.e.s}`, `${cap(v.e.base)}!`]);
    return mcq('v_inf', 'What does this infinitive mean?', v.inf, true, en, shuffle(wrongs), `${v.inf} is the present infinitive of ${v.lemma}: “${en}”.`);
  }
  const imp = imperatives(v) || [];
  return mcq('v_inf', `Which Latin word means “${en}”?`, en, false, v.inf, [...cells.map(c => c.f), ...imp, v.lemma], `${v.inf} is the present infinitive of ${v.lemma}.`);
}
function participleQuestion(cfg, topic) {
  const deps = on(cfg, 'v_dep') ? D.DEPONENTS : [];
  if (topic === 'v_futpart') {
    const v = pick(pool(D.VERBS, tierOf(cfg), x => x.fap).concat(deps));
    const f = v.fap, en = `about to ${v.e.base}`;
    const wrongs = [`${v.e.ing}`, `having been ${v.e.pp}`, `having ${v.e.pp}`, `to ${v.e.base}`];
    return mcq(topic, `What does this participle mean? (${v.lemma})`, f, true, en, wrongs, `${f} is the future participle of ${v.lemma}.`);
  }
  const v = pick(pool(D.VERBS, tierOf(cfg), x => x.t).concat(deps));
  const opts = [];
  if (!v.dep) { const ps = presPartStem(v); opts.push([presPart(v), v.e.ing, 'present participle, nominative singular'], [ps + 'em', v.e.ing, 'present participle, accusative singular'], [ps + 'es', v.e.ing, 'present participle, nominative or accusative plural (m./f.)']); }
  const b = v.ppp.slice(0, -2), pen = v.dep ? `having ${v.e.pp}` : `having been ${v.e.pp}`;
  opts.push([b + 'us', pen, 'perfect participle, masculine nominative singular'], [b + 'um', pen, 'perfect participle, accusative singular (m.) or nom./acc. (n.)'], [b + 'i', pen, 'perfect participle, masculine nominative plural'], [b + 'os', pen, 'perfect participle, masculine accusative plural']);
  const [f, en, desc] = pick(opts);
  if (rnd(2)) {
    const wrongs = [v.e.ing, `having been ${v.e.pp}`, `having ${v.e.pp}`, `to ${v.e.base}`, `about to ${v.e.base}`, `${v.e.pp}`].filter(x => x !== en);
    return mcq(topic, `What does this participle mean? (${v.lemma})`, f, true, en, wrongs, `${f}: ${desc}.`);
  }
  return mcq(topic, `What is this form? (${v.lemma})`, f, true, desc, opts.map(o => o[2]).concat(['present participle, ablative singular', 'perfect participle, feminine nominative singular']), `${f} means “${en}”.`);
}
/* GCSE: present and perfect subjunctive. Forms that could also be read as an
   indicative (regam is also a future) are skipped, so there is one right answer. */
function subjunctive3Question(cfg, topic) {
  for (let i = 0; i < 30; i++) {
    const v = pick(pool(D.VERBS, tierOf(cfg))), which = pick(['pres', 'perf']);
    const cells = subjCells(v, which); if (!cells.length) continue;
    const c = pick(cells);
    const all = [...subjCells(v, 'pres'), ...subjCells(v, 'perf'), ...subjCells(v, 'impf'), ...verbCells(v, { tenses: ['pres', 'fut', 'perf'], pass: v.t, showVoice: true })];
    if (all.some(x => x.f === c.f && x.desc !== c.desc)) continue;
    return mcq(topic, `What is this form? (${v.lemma}, ${v.gl})`, c.f, true, c.desc, all.filter(x => x.f !== c.f).map(x => x.desc), `${c.f} is ${c.desc}.`);
  }
  return null;
}
function subjunctiveQuestion(cfg, topic) {
  const verbs = pool(D.VERBS, tierOf(cfg)).concat(on(cfg, 'v_dep') ? D.DEPONENTS : []);
  const v = pick(verbs);
  const which = topic === 'v_subj2' ? 'plup' : 'impf';
  const cells = subjCells(v, which);
  if (!cells.length) return subjunctiveQuestion(cfg, topic);
  const c = pick(cells);
  const other = subjCells(v, which === 'impf' ? 'plup' : 'impf').map(x => x.desc);
  const ind = verbCells(v, { tenses: ['impf', 'plup'], pass: v.t }).map(x => x.desc);
  const sameF = cells.filter(x => x.f === c.f).map(x => x.desc);
  return mcq(topic, `What is this form? (${v.lemma}, ${v.gl})`, c.f, true, c.desc, [...cells.map(x => x.desc), ...other, ...ind].filter(d => !sameF.includes(d)), `${c.f} is ${c.desc}.`);
}

/* nouns */
function nounTopicInfo(topic) {
  return { n1_na: [1, ['nom', 'acc']], n2_na: [2, ['nom', 'acc']], n1_all: [1, CASE_ORDER], n2_all: [2, CASE_ORDER], n3: [3, CASE_ORDER], n5: [5, CASE_ORDER], n4: [4, CASE_ORDER] }[topic];
}
/* the cases switched on for a declension (all cases if any 'all cases' topic is on) */
function casesFor(cfg, decl) {
  const cs = cfg.topics.map(nounTopicInfo).filter(i => i && i[0] === decl).flatMap(i => i[1]);
  return cs.length ? CASE_ORDER.filter(c => cs.includes(c)) : CASE_ORDER;
}
function nounQuestion(cfg, topic, dir) {
  const decl = nounTopicInfo(topic)[0], cases = casesFor(cfg, decl);
  const n = pick(pool(D.NOUNS, tierOf(cfg), x => x.decl === decl));
  const cells = nounCells(n, cases), c = pick(cells);
  /* every case it could be, among the cases being practised: all six (vocative included) when all cases are on,
     only nominative and accusative in a subject/object round */
  const same = cells.filter(x => x.f === c.f), answer = caseDesc(same);
  const allLabels = []; cases.forEach(cs => ['sg', 'pl'].forEach(nm => allLabels.push(parseLabel(cs, nm))));
  dir = dir || pick(cases.length === 2 ? ['role', 'parse', 'toLat'] : ['parse', 'parse', 'toLat']);
  if (dir === 'role' && cases.length === 2 && same.every(x => x.c === same[0].c)) {
    const subj = c.c === 'nom';
    const en = enNoun(n, c.num);
    const why = `${c.f} is ${answer}, so it is the ${subj ? 'subject' : 'object'}.`;
    return mcq(topic, `In a sentence, is this word the subject or the object?`, c.f, true, subj ? `Subject (the ${en} doing the action)` : `Object (the ${en} receiving the action)`,
      [subj ? `Object (the ${en} receiving the action)` : `Subject (the ${en} doing the action)`], why);
  }
  if (dir === 'toLat') {
    let wrong = cells.filter(x => x.f !== c.f).map(x => x.f);
    /* singular-only nouns (ira, aurum) have few forms: add the plural endings as wrong answers */
    if (uniq(wrong).length < 3 && has(n, 'sg')) { const ghost = Object.assign({}, n, { flags: n.flags.filter(f => f !== 'sg') });
      wrong = wrong.concat(nounCells(ghost, cases).filter(x => x.num === 'pl' && x.f !== c.f).map(x => x.f)); }
    return mcq(topic, `Give the ${parseLabel(c.c, c.num)} of ${n.nom} (${n.en}).`, parseLabel(c.c, c.num) + ' of ' + n.nom, false, c.f, wrong, `${n.nom}, ${n.gen}: the ${parseLabel(c.c, c.num)} is ${c.f}.`);
  }
  /* wrong answers: the full descriptions of this noun's other forms, then single labels it cannot be */
  const okLabels = same.map(x => parseLabel(x.c, x.num));
  const wrongs = uniq(cells.filter(x => x.f !== c.f).map(x => caseDesc(formCells(n, x.f, cases))));
  const extra = shuffle(allLabels.filter(l => !okLabels.includes(l)));
  return mcq(topic, `What case and number is this? (${n.nom}, ${n.en})`, c.f, true, answer, wrongs.length >= 3 ? wrongs : wrongs.concat(extra), `${c.f} ${same.length > 1 ? 'can be' : 'is'} ${answer}.`);
}
function adjQuestion(cfg, topic) {
  const adjs = pool(ADJ, tierOf(cfg), a => (topic === 'adj3' ? a.type === 3 : a.type === 12) && a.lemma !== 'ceteri');
  const a = pick(adjs);
  const declOK = d => d <= 2 || (d === 3 && on(cfg, 'n3')) || (d === 5 && on(cfg, 'n5')) || (d === 4 && on(cfg, 'n4'));
  const nouns = pool(D.NOUNS, tierOf(cfg), n => declOK(n.decl) && !has(n, 'pl'));
  const n = pick(nouns);
  const cases = (on(cfg, 'n1_all') || on(cfg, 'n2_all') || tierOf(cfg) >= 2) ? CASES : ['nom', 'acc'];
  const cell = pick(nounCells(n, cases));
  const g = n.g;
  const F = adjForms(a), arr = F[g][cell.num];
  const right = arr[CASES.indexOf(cell.c)];
  /* the noun form may be several cases (puella: nom., voc. or abl.), so every matching adjective form is right */
  const same = formCells(n, cell.f, cases);
  const okForms = uniq(same.map(x => F[g][x.num] && F[g][x.num][CASES.indexOf(x.c)]).filter(Boolean));
  const wrongs = [];
  GENDERS.forEach(gg => ['sg', 'pl'].forEach(nm => { const r = F[gg][nm]; if (r) r.forEach(f => { if (!okForms.includes(f)) wrongs.push(f); }); }));
  return mcq(topic, `Which form of ${a.lemma} (${a.en}) agrees with this noun?`, cell.f, true, right, wrongs,
    `${cell.f} (${n.nom}, ${n.gen}, ${g}.) is ${G_NAME[g]} and ${same.length > 1 ? 'can be' : 'is'} ${caseDesc(same)}, so the adjective ${okForms.length > 1 ? 'can be ' + orList(okForms) : 'is ' + right}.`);
}
/* wrong answers a pupil might really choose: the other degrees, the adverb, and (for irregular adjectives) the regular-looking form */
function compWrongs(row, which) {
  const [pos, comp, sup] = row, stem = comp.endsWith('ior') ? comp.slice(0, -3) : null;
  const regular = stem && sup.startsWith(stem);
  const out = [which ? comp : sup, pos, sup.replace(/us$/, 'e')];
  if (!regular) { const s = pos.replace(/(us|er|is)$/, ''); out.push(which ? s + 'issimus' : s + 'ior'); }
  return out.filter(x => x !== (which ? sup : comp));
}
function compQuestion(cfg) {
  const row = pick(D.COMPARISON), [pos, comp, sup, ep, ec, es] = row;
  const k = rnd(3);
  if (k === 0) return mcq('comp', 'What does this mean?', comp, true, ec, D.COMPARISON.filter(r => r !== row).map(r => r[4]).concat([ep, es]), `${comp} is the comparative of ${pos}.`);
  if (k === 1) return mcq('comp', 'What does this mean?', sup, true, `${es} / very ${ep}`, [ep, ec, ...D.COMPARISON.filter(r => r !== row).map(r => `${r[5]} / very ${r[3]}`)], `${sup} is the superlative of ${pos}.`);
  const which = rnd(2);
  return mcq('comp', `Give the ${which ? 'superlative' : 'comparative'} of ${pos}.`, `${which ? 'superlative' : 'comparative'} of ${pos} (${ep})`, false, which ? sup : comp,
    compWrongs(row, which), `${pos}, ${comp}, ${sup}: ${ep}, ${ec}, ${es}.`);
}
function pronQuestion(cfg, topic) {
  if (topic === 'pron1') {
    const list = PERSONAL.concat(tierOf(cfg) >= 3 ? PERSONAL2 : []);
    const it = pick(list);
    if (rnd(2)) return mcq(topic, 'What does this mean?', it[0], true, it[1], list.filter(x => x !== it).map(x => x[1]), `${it[0]} means “${it[1]}”.`);
    return mcq(topic, `Which Latin word means “${it[1]}”?`, it[1], false, it[0], list.filter(x => x[1] !== it[1]).map(x => x[0]), `“${it[1]}” is ${it[0]}.`);
  }
  const keys = topic === 'pron2' ? ['is'] : ['hic', 'ille', 'qui', 'idem', 'ipse'];
  const key = pick(keys);
  if (rnd(3) === 0) {
    const all = Object.keys(PRON).map(k => PRON[k].mean);
    return mcq(topic, 'What does this pronoun mean?', key, true, PRON[key].mean, all.concat(['himself, herself, themselves']), `${key} means “${PRON[key].mean}”.`);
  }
  const cells = pronCells(key), c = pick(cells);
  const label = `${CASE_NAME[c.c]} ${NUM_NAME[c.num]} ${G_NAME[c.g]}`;
  const wrong = cells.filter(x => x.f !== c.f).map(x => x.f);
  return mcq(topic, `Give the ${label} of ${key}.`, `${label} of ${key}`, false, c.f, wrong, `The ${label} of ${key} is ${c.f}.`);
}
/* person: true = a person (for cum, "with" = in company with); false = a thing */
function nounForPrep(cfg, person) {
  const declOK = d => d <= 2 || (d === 3 && on(cfg, 'n3'));
  /* things you can go into, out of, near or through (no "in the money" or "from the anger") */
  const place = n => /[lbcrsomag]/.test(n.k || '');
  return pick(pool(D.NOUNS, tierOf(cfg), n => declOK(n.decl) && (person ? has(n, 'p') : !has(n, 'p') && place(n)) && !has(n, 'pl')));
}
/* "with a sword" as an instrument: plain ablative, no preposition */
const INSTRUMENTS = ['gladius', 'hasta', 'sagitta', 'aqua', 'cibus', 'vinum', 'pecunia', 'scutum', 'aurum', 'verbum', 'donum', 'telum', 'consilium', 'auxilium', 'clamor', 'vox', 'manus', 'arma', 'virtus'];
function instrumentQuestion(cfg) {
  const declOK = d => d <= 2 || (d === 3 && on(cfg, 'n3')) || (d === 4 && on(cfg, 'n4'));
  const n = pick(pool(D.NOUNS, tierOf(cfg), x => INSTRUMENTS.includes(x.nom) && declOK(x.decl)));
  const t = decline(n), num = t.sg ? 'sg' : 'pl', arr = t[num], f = arr[4];
  const mass = ['aqua', 'cibus', 'vinum', 'pecunia', 'aurum', 'auxilium', 'virtus', 'arma'].includes(n.nom);
  const art = mass || num === 'pl' ? '' : /^[aeiou]/.test(n.en) ? 'an ' : 'a ';
  const en = `with ${art}${enNoun(n, num)} (using ${num === 'pl' ? 'them' : 'it'})`;
  const wrong = uniq([`cum ${f}`, `cum ${arr[1]}`, arr[1], arr[2], arr[3] !== f ? arr[3] : null, arr[0]].filter(x => x && x !== f));
  return mcq('prep', 'How do you say this in Latin?', en, false, f, wrong,
    `When “with” means “using” (an instrument or means), Latin uses the plain ablative with no preposition: ${f}. cum + ablative is for being with people.`);
}
function prepQuestion(cfg) {
  const preps = pool(D.PREPOSITIONS.map(r => ({ lat: r[0], en: r[1], cs: r[2], tier: +r[3] })), tierOf(cfg));
  const p = pick(preps);
  if (rnd(3) === 0) {
    const ans = p.cs === 'both' ? 'accusative or ablative' : CASE_NAME[p.cs];
    return mcq('prep', `Which case does this preposition take? (${p.en})`, p.lat, true, ans, ['accusative', 'ablative', 'accusative or ablative', 'genitive'], `${p.lat} takes the ${ans}.`);
  }
  if (p.lat === 'cum' && rnd(2)) return instrumentQuestion(cfg);
  const n = nounForPrep(cfg, p.lat === 'cum'), t = decline(n), num = t.pl && rnd(2) ? 'pl' : 'sg';
  const cs = p.cs === 'both' ? pick(['acc', 'abl']) : p.cs;
  const arr = t[num], f = arr[CASES.indexOf(cs)];
  const lat = p.lat.includes('/') ? (p.lat.startsWith('a') ? (/^[aeiouh]/.test(f) ? 'ab' : 'a') : (/^[aeiouh]/.test(f) ? 'ex' : 'e')) : p.lat;
  const pen = p.lat === 'in' ? (cs === 'acc' ? 'into' : 'in') : p.lat === 'de' ? 'down from' : head(p.en);
  const en = `${pen} the ${enNoun(n, num)}`;
  const wrongForms = uniq(CASES.map(x => arr[CASES.indexOf(x)]).concat(t[num === 'sg' ? 'pl' : 'sg'] || []).filter(x => x !== f));
  return mcq('prep', 'How do you say this in Latin?', en, false, `${lat} ${f}`, wrongForms.map(x => `${lat} ${x}`),
    `${lat} takes the ${CASE_NAME[cs]}${p.lat === 'in' ? (cs === 'acc' ? ' when it means “into”' : ' when it means “in” or “on”') : ''}: ${lat} ${f}.`);
}
function numQuestion(cfg) {
  const tier = Math.max(2, tierOf(cfg)), nums = D.NUMBERS.filter(r => +r[2] <= tier).map(r => [r[0], +r[1]]);
  /* ordinals (primus to decimus) are CE Level 2 words, as in the Word Lookup */
  const k = rnd(tier >= 3 ? 4 : 3);
  if (k === 3) {
    const [o, en] = pick(D.ORDINALS);
    return mcq('num', 'What does this mean?', o, true, en, D.ORDINALS.map(x => x[1]), `${o} is an ordinal number: ${en}.`);
  }
  if (k === 2) { /* sum */
    const small = nums.filter(x => x[1] <= (tier >= 3 ? 10 : 5));
    for (let i = 0; i < 30; i++) { const a = pick(small), b = pick(small), s = nums.find(x => x[1] === a[1] + b[1]);
      if (s) return mcq('num', 'Quot sunt? (How many are they?)', `${a[0]} et ${b[0]}`, true, s[0], nums.filter(x => x !== s).map(x => x[0]), `${a[1]} + ${b[1]} = ${s[1]}: ${s[0]}.`); }
  }
  const x = pick(nums);
  if (k === 0) return mcq('num', 'What number is this?', x[0], true, String(x[1]), nums.filter(y => y !== x).map(y => String(y[1])), `${x[0]} = ${x[1]}.`);
  return mcq('num', 'Which Latin word is this number?', String(x[1]), false, x[0], nums.filter(y => y !== x).map(y => y[0]), `${x[1]} is ${x[0]}.`);
}

/* vocabulary */
function vocabList(topic, tier, cfg) {
  const R = (rows) => rows.map(r => ({ lat: r[0], en: r[1], tier: +r[r.length - 1] }));
  switch (topic) {
    case 'voc_noun': return pool(D.NOUNS, tier, n => nounOK(cfg, n)).map(n => ({ lat: n.nom, en: n.en === 'enemy' ? 'enemy' : n.en, tier: n.tier, dict: `${n.nom}, ${n.gen}, ${n.g}.` }));
    case 'voc_verb': return pool(D.VERBS, tier, v => verbOK(cfg, v)).map(v => ({ lat: v.lemma, en: v.gl, tier: v.tier, dict: verbDict(v) }))
      .concat(tier >= 5 ? D.DEPONENTS.map(v => ({ lat: v.lemma, en: v.gl, tier: 5, dict: verbDict(v) })) : []);
    case 'voc_adj': return pool(ADJ, tier).map(a => ({ lat: a.lemma, en: a.en, tier: a.tier, dict: a.dict.split(' ').join(', ') }));
    case 'voc_adv': return pool(R(D.ADVERBS), tier);
    case 'voc_conj': return pool(R(D.CONJUNCTIONS), tier);
    case 'voc_prep': return pool(D.PREPOSITIONS.map(r => ({ lat: r[0], en: r[1], tier: +r[3], dict: `${r[0]} + ${r[2] === 'both' ? 'acc. / abl.' : r[2] + '.'}` })), tier);
    case 'voc_other': return pool(R(D.OTHERS), tier);
    case 'voc_gcse': return R(D.GCSE_OTHERS).filter(w => w.tier <= tier);
  }
  return [];
}
/* meanings that overlap ("now" and "now, already") would give two right answers, so they are never wrong options */
const senses = en => en.replace(/^I /, '').split(/,|\//).map(x => x.replace(/\(.*?\)/g, '').replace(/^\s*I /, '').trim()).filter(Boolean);
const overlaps = (a, b) => { const sa = senses(a), sb = senses(b); return sa.some(x => sb.includes(x)); };
const SYNONYMS = [['ubi', 'cum'], ['tum', 'deinde'], ['interficio', 'neco', 'occido']];
const synonyms = (a, b) => SYNONYMS.some(g => g.includes(a) && g.includes(b));
function vocabQuestion(cfg, topic, dir) {
  const list0 = vocabList(topic, tierOf(cfg), cfg), w = pick(list0);
  const list = list0.filter(x => x === w || (!overlaps(x.en, w.en) && !synonyms(x.lat, w.lat)));
  dir = dir || pick(['toEn', 'toEn', 'toLat']);
  const name = { voc_noun: 'noun', voc_verb: 'verb', voc_adj: 'adjective', voc_adv: 'adverb', voc_conj: 'conjunction', voc_prep: 'preposition', voc_other: 'word' }[topic];
  if (dir === 'toLat') return mcq(topic, `Which Latin ${name} means this?`, w.en, false, w.lat, list.filter(x => x.en !== w.en).map(x => x.lat), `${w.dict || w.lat} means “${w.en}”.`, { word: w });
  return mcq(topic, `What does this ${name} mean?`, w.lat, true, w.en, list.filter(x => x.en !== w.en).map(x => x.en), `${w.dict || w.lat} means “${w.en}”.`, { word: w });
}
function ppQuestion(cfg) {
  const v = pick(pool(D.VERBS, tierOf(cfg), x => !['do', 'sto'].includes(x.lemma) || true));
  const right = v.perf + 'i', r = v.lemma.replace(/(i?o)$/, '').replace(/e$/, '');
  /* fakes that look like real perfects (no "respondxi" or "dormsi") */
  const sx = r.length < 3 || v.conj === 1 ? null : /[dt]$/.test(r) ? r.replace(/(tt|dd|[dt])$/, '') + 'si' : /[bp]$/.test(r) ? r.slice(0, -1) + 'psi' : /[cgh]$/.test(r) ? r.slice(0, -1) + 'xi' : null;
  const fakes = shuffle([r + 'avi', r + 'ivi', r + 'ui', r + 'i', sx, v.conj === 1 ? r + 'ui' : r + 'avi'].filter(Boolean)).filter(f => f !== right);
  return mcq('voc_pp', `What is the perfect tense (“I ${v.e.past}”) of ${verbDict(v)}?`, `${verbDict(v)}: perfect ___`, true, right, fakes,
    `${verbDict(v)}, ${right}${v.sup ? ', ' + v.sup : ''}: ${v.gl}.`);
}

/* ======================= SENTENCES ======================= */
function sentenceNouns(cfg, opts) {
  const declOK = d => d === 1 && (on(cfg, 'n1_na') || on(cfg, 'n1_all')) || d === 2 && (on(cfg, 'n2_na') || on(cfg, 'n2_all')) || d === 3 && on(cfg, 'n3') || d === 5 && on(cfg, 'n5') || d === 4 && on(cfg, 'n4');
  let p = pool(D.NOUNS, tierOf(cfg), n => declOK(n.decl) && (!opts.person || has(n, 'p')) && n.g !== 'n' && n.nom !== 'domus');
  if (p.length < 4) p = pool(D.NOUNS, tierOf(cfg), n => n.decl <= 2 && (!opts.person || has(n, 'p')) && n.g !== 'n');
  return p;
}
function nounNum(n) { return has(n, 'pl') ? 'pl' : has(n, 'sg') ? 'sg' : pick(['sg', 'pl']); }
function nForm(n, c, num) { const t = decline(n); return t[num][CASES.indexOf(c)]; }
/* ---------- serious or silly sentences ----------
   cfg.sense: 'serious' (the default: every sentence makes sense), 'silly'
   (grammatically correct, but the object, and sometimes the subject, make
   nonsense, so pupils must read the endings rather than guess from sense)
   or 'both' (each sentence is one or the other at random).
   The kinds of noun each verb and adjective suits are in latin-data.js. */
const SENSES = [['serious', 'Serious', 'grammatically correct and sensible, such as “the master announces the delay”'],
  ['silly', 'Silly', 'grammatically correct but nonsense, such as “the master announces the house”: good for practising endings, because sense cannot help'],
  ['both', 'Both', 'a mixture of serious and silly sentences']];
const senseOf = cfg => cfg && (cfg.sense === 'silly' || cfg.sense === 'both') ? cfg.sense : 'serious';
const sillyNow = cfg => { const s = senseOf(cfg); return s === 'silly' || (s === 'both' && rnd(2) === 0); };
const fits = (V, O) => !!(V.obj && O.k && [...O.k].some(k => V.obj.includes(k)));
/* plainly nonsense: the object is neither sensible nor borderline for the verb */
const clashes = (V, O) => !fits(V, O) && V.meh !== '*' && !(O.k && [...O.k].some(k => (V.meh || '').includes(k)));
const adjFits = (a, n) => !!a.fit && (a.fit[0] === '=' ? a.fit.slice(1).split(',').includes(n.nom) : !!(n.k && [...n.k].some(k => a.fit.includes(k))));
/* a verb and an object that make sense together, or (silly) that do not */
function verbAndObject(verbs, objs, silly, avoid) {
  const os = objs.filter(o => !(avoid || []).includes(o));
  for (const V of shuffle(verbs)) { const ok = os.filter(o => silly ? clashes(V, o) : fits(V, o)); if (ok.length) return { V, O: pick(ok) }; }
  return { V: pick(verbs), O: pick(os.length ? os : objs) };
}
/* an adjective that suits the noun (any adjective, for a silly sentence); null if none */
function pickAdj(cfg, n, num, silly) {
  const p = pool(ADJ, tierOf(cfg), x => x.fit && !['meus', 'tuus', 'noster', 'Romanus', 'medius'].includes(x.lemma) && (x.type === 12 || on(cfg, 'adj3'))
    && (x.lemma !== 'multus' || num === 'pl') && (silly || adjFits(x, n)));
  return p.length ? pick(p) : null;
}
function adjFor(a, n, c, num) {
  const en = a.lemma === 'multus' ? (num === 'pl' ? 'many' : 'much') : head(a.en);
  return { a, f: adjForms(a)[n.g][num][CASES.indexOf(c)], en };
}
/* a simple S-O-V sentence as parameters, so that distractors can be made by changing them */
function svoParams(cfg) {
  const tenses = enabledTenses(cfg);
  const pass = on(cfg, 'v_pass') && rnd(3) === 0, silly = sillyNow(cfg), tense = pick(tenses);
  const people = sentenceNouns(cfg, { person: true }), all = sentenceNouns(cfg, {});
  const verbs = pool(D.VERBS, tierOf(cfg), v => v.t && v.lemma !== 'do' && v.lemma !== 'intro' && verbOK(cfg, v));
  /* passive: the subject is the thing acted on, and the agent (a/ab + ablative) is a person */
  if (pass) { const A = pick(people), r = verbAndObject(verbs, all, silly, [A]);
    return { S: r.O, O: A, V: r.V, sn: nounNum(r.O), on: nounNum(A), tense, pass, adj: null, adjA: null, silly }; }
  /* a silly sentence sometimes has a thing as its subject ("the table praises the farmer") */
  const things = all.filter(n => !has(n, 'p') && !n.k.includes('a'));
  const S = silly && things.length && rnd(3) === 0 ? pick(things) : pick(people);
  const { V, O } = verbAndObject(verbs, all, silly, [S]);
  const sn = nounNum(S), on2 = nounNum(O);
  let adj = null, adjA = null;
  if ((on(cfg, 'adj12') || on(cfg, 'adj3')) && rnd(2)) { adj = rnd(2) ? 'S' : 'O'; adjA = adj === 'S' ? pickAdj(cfg, S, sn, silly) : pickAdj(cfg, O, on2, silly); if (!adjA) adj = null; }
  return { S, O, V, sn, on: on2, tense, pass, adj, adjA, silly };
}
const the = (w) => `the ${w}`;
function nounAlts(n, num, adjEn) {
  const a = adjEn ? adjEn + ' ' : '', out = [];
  if (!has(n, 'pl') && !has(n, 'sg')) out.push(the(a + enNoun(n, num === 'sg' ? 'pl' : 'sg')));
  out.push('of ' + the(a + enNoun(n, num)), 'to ' + the(a + enNoun(n, num)), 'by ' + the(a + enNoun(n, num)));
  return out;
}
function verbAlts(V, tense, voice, p, cfg) {
  const out = [], ts = enabledTenses(cfg);
  ts.filter(t => t !== tense).forEach(t => out.push(enTense(V.e, t, voice, p, '').trim()));
  out.push(enTense(V.e, tense, voice, p === 2 ? 5 : 2, '').trim(), `to ${V.e.base}`);
  if (on(cfg, 'v_pass') && V.t) out.push(enTense(V.e, tense, voice === 'pass' ? 'act' : 'pass', p, '').trim());
  return uniq(out);
}
function svoRender(cfg, P) {
  const { S, O, V } = P;
  let adjS = null, adjO = null;
  if (P.adj === 'S') adjS = adjFor(P.adjA, S, 'nom', P.sn);
  if (P.adj === 'O') adjO = adjFor(P.adjA, O, 'acc', P.on);
  const p = P.sn === 'pl' ? 5 : 2;
  const cells = verbCells(V, { tenses: [P.tense], pass: P.pass });
  const verb = cells.find(c => c.p === p && c.voice === (P.pass ? 'pass' : 'act'));
  if (!P.pass) {
    const sLat = nForm(S, 'nom', P.sn) + (adjS ? ' ' + adjS.f : '');
    const oLat = nForm(O, 'acc', P.on) + (adjO ? ' ' + adjO.f : '');
    const sEn = the((adjS ? adjS.en + ' ' : '') + enNoun(S, P.sn));
    const oEn = the((adjO ? adjO.en + ' ' : '') + enNoun(O, P.on));
    const vEn = enTense(V.e, P.tense, 'act', p, '').trim();
    return { latin: `${sLat} ${oLat} ${verb.f}`, english: cap(`${sEn} ${vEn} ${oEn}.`),
      chunks: [{ lat: sLat, en: sEn, role: 'subject', hint: `${sLat}: nominative ${NUM_NAME[P.sn]}, so it is the subject`, alts: nounAlts(S, P.sn, adjS && adjS.en) },
               { lat: oLat, en: oEn, role: 'object', hint: `${oLat}: accusative ${NUM_NAME[P.on]}, so it is the object`, alts: nounAlts(O, P.on, adjO && adjO.en) },
               { lat: verb.f, en: vEn, role: 'verb', hint: `${verb.f}: ${verb.desc} of ${V.lemma} (${V.gl})`, alts: verbAlts(V, P.tense, 'act', p, cfg) }] };
  }
  /* passive: S is acted on by the person O (a/ab + ablative) */
  const agent = O;
  const aForm = nForm(agent, 'abl', P.on), prep = /^[aeiouh]/.test(aForm) ? 'ab' : 'a';
  const sLat = nForm(S, 'nom', P.sn), sEn = the(enNoun(S, P.sn)), aEn = 'by ' + the(enNoun(agent, P.on));
  const vEn = enTense(V.e, P.tense, 'pass', p, '').trim();
  return { latin: `${sLat} ${prep} ${aForm} ${verb.f}`, english: cap(`${sEn} ${vEn} ${aEn}.`),
    chunks: [{ lat: sLat, en: sEn, role: 'subject', hint: `${sLat}: nominative ${NUM_NAME[P.sn]}, so it is the subject`, alts: nounAlts(S, P.sn) },
             { lat: `${prep} ${aForm}`, en: aEn, role: 'agent', hint: `${prep} + ablative: “by” a person (the agent of a passive verb)`, alts: [the(enNoun(agent, P.on)), 'from ' + the(enNoun(agent, P.on)), 'with ' + the(enNoun(agent, P.on))] },
             { lat: verb.f, en: vEn, role: 'verb', hint: `${verb.f}: ${verb.desc} of ${V.lemma} (${V.gl})`, alts: verbAlts(V, P.tense, 'pass', p, cfg) }] };
}
function svoSentence(cfg) {
  const P = svoParams(cfg);
  const r = svoRender(cfg, P);
  const variants = [];
  const tenses = enabledTenses(cfg);
  const tweak = f => { const Q = Object.assign({}, P); f(Q); try { const x = svoRender(cfg, Q); if (x.english !== r.english) variants.push(x.english); } catch (e) {} };
  tweak(Q => { [Q.S, Q.O] = [Q.O, Q.S]; [Q.sn, Q.on] = [Q.on, Q.sn]; });
  if (P.adj) tweak(Q => { Q.adj = Q.adj === 'S' ? 'O' : 'S'; });
  if (!has(P.S, 'pl') && !has(P.S, 'sg')) tweak(Q => { Q.sn = Q.sn === 'sg' ? 'pl' : 'sg'; });
  if (!has(P.O, 'pl') && !has(P.O, 'sg')) tweak(Q => { Q.on = Q.on === 'sg' ? 'pl' : 'sg'; });
  tenses.filter(t => t !== P.tense).forEach(t => tweak(Q => { Q.tense = t; }));
  if (on(cfg, 'v_pass')) tweak(Q => { Q.pass = !Q.pass; });
  r.wrong = uniq(variants);
  r.silly = P.silly;
  return r;
}
/* constructions: each returns {latin, english, wrong:[...], chunks} */
function personPool(cfg) { return sentenceNouns(cfg, { person: true }); }
function constructionSentence(cfg, topic) {
  const tier = tierOf(cfg);
  const people = personPool(cfg);
  const trans = pool(D.VERBS, tier, v => v.t && !['do', 'intro', 'iubeo'].includes(v.lemma));
  const objs = sentenceNouns(cfg, {}), silly = sillyNow(cfg);
  const VO = (...avoid) => verbAndObject(trans, objs, silly, avoid);
  const subjF = (v, p) => v.inf + ACT[p === 2 ? 2 : 5];
  const N = (n, c, num) => nForm(n, c, num);
  const E = (n, num) => the(enNoun(n, num));
  if (topic === 's_purp') {
    const S = pick(people), sn = nounNum(S), { V, O } = VO(S), on2 = nounNum(O);
    const motion = pick([['venio', 'came', ['veni', 'venit', 'venerunt']], ['festino', 'hurried', ['festinavi', 'festinavit', 'festinaverunt']], ['advenio', 'arrived', ['adveni', 'advenit', 'advenerunt']], ['curro', 'ran', ['cucurri', 'cucurrit', 'cucurrerunt']]]);
    const p = sn === 'pl' ? 5 : 2, mv = sn === 'pl' ? motion[2][2] : motion[2][1];
    const sub = V.inf + (p === 5 ? 'nt' : 't');
    const latin = `${N(S, 'nom', sn)} ${mv} ut ${N(O, 'acc', on2)} ${sub}.`;
    const english = cap(`${E(S, sn)} ${motion[1]} to ${V.e.base} ${E(O, on2)}.`);
    const wrong = [cap(`${E(S, sn)} ${motion[1]} and ${V.e.past} ${E(O, on2)}.`), cap(`${E(S, sn)} ${motion[1]} because ${E(O, on2)} ${on2 === 'pl' ? 'were' : 'was'} ${V.e.ing} ${E(S, sn)}.`),
      cap(`${E(O, on2)} ${motion[1]} to ${V.e.base} ${E(S, sn)}.`), cap(`${E(S, sn)} ${motion[1]} so that ${E(O, on2)} ${V.e.past} ${E(S, sn)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(S, 'nom', sn), en: E(S, sn), role: 'subject', hint: 'nominative: the subject' }, { lat: mv, en: motion[1], role: 'verb', hint: `perfect tense of ${motion[0]}` },
      { lat: 'ut', en: 'in order to', role: 'conjunction', hint: 'ut + subjunctive: a purpose clause' }, { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' },
      { lat: sub, en: V.e.base, role: 'verb', hint: `imperfect subjunctive of ${V.lemma} (${V.gl})` }] };
  }
  if (topic === 's_indcom') {
    const A = pick(people), an = 'sg', B = pick(people.filter(x => x !== A)), bn = nounNum(B), { V, O } = VO(A, B), on2 = nounNum(O);
    const cmd = pick([['imperavit', 'ordered', 'dat'], ['persuasit', 'persuaded', 'dat'], ['monuit', 'warned', 'acc'], ['rogavit', 'asked', 'acc']]);
    const neg = tier >= 4 && rnd(3) === 0;
    const sub = V.inf + (bn === 'pl' ? 'nt' : 't');
    const latin = `${N(A, 'nom', an)} ${N(B, cmd[2], bn)} ${cmd[0]} ${neg ? 'ne' : 'ut'} ${N(O, 'acc', on2)} ${sub}.`;
    const english = cap(`${E(A, an)} ${cmd[1]} ${E(B, bn)} ${neg ? 'not ' : ''}to ${V.e.base} ${E(O, on2)}.`);
    const wrong = [cap(`${E(A, an)} ${cmd[1]} ${E(B, bn)} ${neg ? '' : 'not '}to ${V.e.base} ${E(O, on2)}.`), cap(`${E(B, bn)} ${cmd[1]} ${E(A, an)} ${neg ? 'not ' : ''}to ${V.e.base} ${E(O, on2)}.`),
      cap(`${E(A, an)} ${cmd[1]} ${E(B, bn)} because ${E(O, on2)} ${on2 === 'pl' ? 'were' : 'was'} ${V.e.ing} ${E(A, an)}.`), cap(`${E(A, an)} ${V.e.past} ${E(O, on2)} and ${cmd[1]} ${E(B, bn)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(A, 'nom', an), en: E(A, an), role: 'subject', hint: 'nominative: the subject' }, { lat: N(B, cmd[2], bn), en: E(B, bn), role: cmd[2] === 'dat' ? 'indirect object' : 'object', hint: `${CASE_NAME[cmd[2]]}: the person being told` },
      { lat: cmd[0], en: cmd[1], role: 'verb', hint: 'perfect tense' }, { lat: neg ? 'ne' : 'ut', en: neg ? 'not to' : 'to', role: 'conjunction', hint: `${neg ? 'ne' : 'ut'} + subjunctive after a verb of commanding: an indirect command` },
      { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' }, { lat: sub, en: V.e.base, role: 'verb', hint: `imperfect subjunctive of ${V.lemma} (${V.gl})` }] };
  }
  const intrans = [['discesserunt', 'discessit', 'departed'], ['fugerunt', 'fugit', 'fled'], ['festinaverunt', 'festinavit', 'hurried'], ['clamaverunt', 'clamavit', 'shouted'], ['riserunt', 'risit', 'laughed']];
  if (topic === 's_ablabs') {
    const [aa, lit, when] = pick(D.ABL_ABS), S = pick(people), sn = nounNum(S), iv = pick(intrans);
    const latin = `${aa}, ${N(S, 'nom', sn)} ${sn === 'pl' ? iv[0] : iv[1]}.`;
    const english = cap(`${when}, ${E(S, sn)} ${iv[2]}.`);
    const other = pick(D.ABL_ABS.filter(x => x[0] !== aa));
    const wrong = [cap(`${when}, ${E(S, sn)} ${sn === 'pl' ? 'were' : 'was'} ${en1(iv[2] === 'fled' ? 'flee' : iv[2].replace(/ed$/, '').replace(/i$/, 'y')).ing}.`),
      cap(`${other[2]}, ${E(S, sn)} ${iv[2]}.`), cap(`${when.replace('when ', 'because ').replace(' had been ', /(is|ibus) /.test(aa + ' ') ? ' were being ' : ' was being ')}, ${E(S, sn)} will ${iv[2] === 'fled' ? 'flee' : iv[2] === 'departed' ? 'depart' : iv[2] === 'laughed' ? 'laugh' : iv[2] === 'hurried' ? 'hurry' : 'shout'}.`)];
    return { latin, english, wrong, chunks: [
      { lat: aa, en: when, role: 'ablative absolute', hint: `noun + perfect participle in the ablative: “${lit}”` },
      { lat: N(S, 'nom', sn), en: E(S, sn), role: 'subject', hint: 'nominative: the subject' }, { lat: sn === 'pl' ? iv[0] : iv[1], en: iv[2], role: 'verb', hint: 'perfect tense' }] };
  }
  if (topic === 's_indst') {
    const A = pick(people), B = pick(people.filter(x => x !== A)), bn = nounNum(B), { V, O } = VO(A, B), on2 = nounNum(O);
    const intro = pick([['dixit', 'said'], ['audivit', 'heard'], ['credidit', 'believed'], ['nuntiavit', 'announced']]);
    const perfInf = rnd(2);
    const inf = perfInf ? V.perf + 'isse' : V.inf;
    const latin = `${N(A, 'nom', 'sg')} ${intro[0]} ${N(B, 'acc', bn)} ${N(O, 'acc', on2)} ${inf}.`;
    const was = bn === 'pl' ? 'were' : 'was';
    /* verbs of state read better as a simple past: “that the poet loved the gardens”, not “was loving” */
    const stative = ['amo', 'habeo', 'timeo', 'cupio', 'teneo', 'credo', 'scio', 'intellego', 'debeo', 'puto'].includes(V.lemma);
    const prog = n => stative ? V.e.past : (n === 'pl' ? 'were' : 'was') + ' ' + V.e.ing;
    const english = cap(`${E(A, 'sg')} ${intro[1]} that ${E(B, bn)} ${perfInf ? 'had ' + V.e.pp : prog(bn)} ${E(O, on2)}.`);
    const wrong = [cap(`${E(A, 'sg')} ${intro[1]} that ${E(B, bn)} ${perfInf ? prog(bn) : 'had ' + V.e.pp} ${E(O, on2)}.`),
      cap(`${E(A, 'sg')} ${intro[1]} ${E(B, bn)} to ${V.e.base} ${E(O, on2)}.`), cap(`${E(A, 'sg')} ${intro[1]} that ${E(O, on2)} ${perfInf ? 'had ' + V.e.pp : prog(on2)} ${E(B, bn)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(A, 'nom', 'sg'), en: E(A, 'sg'), role: 'subject', hint: 'nominative: the subject' }, { lat: intro[0], en: intro[1] + ' that', role: 'verb', hint: 'a verb of saying or knowing: look for an accusative and infinitive' },
      { lat: N(B, 'acc', bn), en: E(B, bn), role: 'subject of the infinitive', hint: 'accusative: subject of the infinitive in indirect statement' }, { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' },
      { lat: inf, en: perfInf ? 'had ' + V.e.pp : prog(bn), role: 'infinitive', hint: `${perfInf ? 'perfect' : 'present'} infinitive of ${V.lemma} (${V.gl})` }] };
  }
  if (topic === 's_indq') {
    const A = pick(people), B = pick(people.filter(x => x !== A)), bn = nounNum(B), { V, O } = VO(A, B), on2 = nounNum(O);
    const intro = pick([['rogavit', 'asked'], ['nesciebat', 'did not know'], ['scire volebat', 'wanted to know'], ['cognovit', 'found out']]);
    const qw = pick([['cur', 'why'], ['ubi', 'where'], ['quando', 'when']]), other = pick([['cur', 'why'], ['ubi', 'where'], ['quando', 'when']].filter(x => x !== qw));
    const plup = rnd(2), p = bn === 'pl' ? 'nt' : 't';
    const sub = plup ? V.perf + 'isse' + p : V.inf + p;
    const was = n => n === 'pl' ? 'were' : 'was';
    const sv = plup ? 'had ' + V.e.pp : was(bn) + ' ' + V.e.ing, svX = plup ? was(bn) + ' ' + V.e.ing : 'had ' + V.e.pp;
    const latin = `${N(A, 'nom', 'sg')} ${intro[0]} ${qw[0]} ${N(B, 'nom', bn)} ${N(O, 'acc', on2)} ${sub}.`;
    const english = cap(`${E(A, 'sg')} ${intro[1]} ${qw[1]} ${E(B, bn)} ${sv} ${E(O, on2)}.`);
    const wrong = [cap(`${E(A, 'sg')} ${intro[1]} ${qw[1]} ${E(B, bn)} ${svX} ${E(O, on2)}.`),
      cap(`${E(A, 'sg')} ${intro[1]} ${qw[1]} ${E(O, on2)} ${plup ? 'had ' + V.e.pp : was(on2) + ' ' + V.e.ing} ${E(B, bn)}.`),
      cap(`${E(A, 'sg')} ${intro[1]} ${other[1]} ${E(B, bn)} ${sv} ${E(O, on2)}.`),
      cap(`${E(A, 'sg')} ${intro[1]} that ${E(B, bn)} ${sv} ${E(O, on2)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(A, 'nom', 'sg'), en: E(A, 'sg'), role: 'subject', hint: 'nominative: the subject' }, { lat: intro[0], en: intro[1], role: 'verb', hint: 'a verb of asking or knowing: look for a question word and a subjunctive' },
      { lat: qw[0], en: qw[1], role: 'question word', hint: 'question word + subjunctive: an indirect question' }, { lat: N(B, 'nom', bn), en: E(B, bn), role: 'subject', hint: 'nominative: subject of the question' },
      { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' }, { lat: sub, en: sv, role: 'verb', hint: `${plup ? 'pluperfect' : 'imperfect'} subjunctive of ${V.lemma} (${V.gl})` }] };
  }
  const reactions = [['ridere', 'laugh', 'laughed'], ['clamare', 'shout', 'shouted'], ['lacrimare', 'weep', 'wept'], ['discedere', 'depart', 'departed'], ['fugere', 'flee', 'fled']];
  if (topic === 's_result') {
    const S = pick(people), sn = nounNum(S), { V, O } = VO(S), on2 = nounNum(O), M = pick(people.filter(x => x !== S)), mn = nounNum(M);
    const adv = pick([['tam saepe', 'so often'], ['tam fortiter', 'so bravely'], ['tam celeriter', 'so quickly'], ['tam diu', 'for so long']]);
    const res = pick(reactions), main = V.perf + (sn === 'pl' ? 'erunt' : 'it'), sub = res[0] + (mn === 'pl' ? 'nt' : 't');
    const latin = `${N(S, 'nom', sn)} ${N(O, 'acc', on2)} ${adv[0]} ${main} ut ${N(M, 'nom', mn)} ${sub}.`;
    const english = cap(`${E(S, sn)} ${V.e.past} ${E(O, on2)} ${adv[1]} that ${E(M, mn)} ${res[2]}.`);
    const wrong = [cap(`${E(S, sn)} ${V.e.past} ${E(O, on2)} ${adv[1]} in order to make ${E(M, mn)} ${res[1]}.`),
      cap(`${E(S, sn)} ${V.e.past} ${E(O, on2)} ${adv[1]} that ${E(M, mn)} did not ${res[1]}.`),
      cap(`${E(S, sn)} ${V.e.past} ${E(O, on2)} ${adv[1]} because ${E(M, mn)} ${res[2]}.`),
      cap(`${E(M, mn)} ${V.e.past} ${E(O, on2)} ${adv[1]} that ${E(S, sn)} ${res[2]}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(S, 'nom', sn), en: E(S, sn), role: 'subject', hint: 'nominative: the subject' }, { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' },
      { lat: adv[0], en: adv[1], role: 'adverb', hint: 'tam (so): a signpost that a result clause is coming' }, { lat: main, en: V.e.past, role: 'verb', hint: `perfect tense of ${V.lemma} (${V.gl})` },
      { lat: 'ut', en: 'that', role: 'conjunction', hint: 'ut + subjunctive after tam, tantus, tot or adeo: a result clause' }, { lat: N(M, 'nom', mn), en: E(M, mn), role: 'subject', hint: 'nominative: subject of the result clause' },
      { lat: sub, en: res[2], role: 'verb', hint: `imperfect subjunctive of ${res[0]} (${res[1]}): translate it as an ordinary past tense` }] };
  }
  if (topic === 's_fear') {
    const S = pick(people), sn = nounNum(S), M = pick(people.filter(x => x !== S)), mn = nounNum(M), { V, O } = VO(M, S), on2 = nounNum(O);
    const fear = sn === 'pl' ? 'timebant' : 'timebat', was = sn === 'pl' ? 'were' : 'was', sub = V.inf + (mn === 'pl' ? 'nt' : 't');
    const latin = `${N(S, 'nom', sn)} ${fear} ne ${N(M, 'nom', mn)} ${N(O, 'acc', on2)} ${sub}.`;
    const english = cap(`${E(S, sn)} ${was} afraid that ${E(M, mn)} would ${V.e.base} ${E(O, on2)}.`);
    const wrong = [cap(`${E(S, sn)} ${was} afraid that ${E(M, mn)} would not ${V.e.base} ${E(O, on2)}.`),
      cap(`${E(S, sn)} ${was} afraid that ${E(O, on2)} would ${V.e.base} ${E(M, mn)}.`),
      cap(`${E(S, sn)} ${was} afraid, so ${E(M, mn)} did not ${V.e.base} ${E(O, on2)}.`),
      cap(`${E(S, sn)} frightened ${E(M, mn)} so that they would not ${V.e.base} ${E(O, on2)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(S, 'nom', sn), en: E(S, sn), role: 'subject', hint: 'nominative: the subject' }, { lat: fear, en: was + ' afraid', role: 'verb', hint: 'imperfect tense of timeo: a verb of fearing' },
      { lat: 'ne', en: 'that', role: 'conjunction', hint: 'after a verb of fearing, ne + subjunctive means “that”, and ut means “that … not”' },
      { lat: N(M, 'nom', mn), en: E(M, mn), role: 'subject', hint: 'nominative: subject of the fear clause' }, { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' },
      { lat: sub, en: 'would ' + V.e.base, role: 'verb', hint: `imperfect subjunctive of ${V.lemma} (${V.gl})` }] };
  }
  if (topic === 's_gerv') {
    const S = pick(people), sn = nounNum(S), { V, O } = VO(S), on2 = nounNum(O);
    const stem = V.stem + (V.conj <= 2 ? 'nd' : V.conj === 5 ? 'iend' : 'end');
    const end = { m: ['us', 'i'], f: ['a', 'ae'], n: ['um', 'a'] }[O.g][on2 === 'pl' ? 1 : 0];
    const ger = stem + end, est = on2 === 'pl' ? 'sunt' : 'est', was = n => n === 'pl' ? 'were' : 'was';
    const latin = `${N(S, 'dat', sn)} ${N(O, 'nom', on2)} ${ger} ${est}.`;
    const english = cap(`${E(S, sn)} must ${V.e.base} ${E(O, on2)}.`);
    const wrong = [cap(`${E(O, on2)} must ${V.e.base} ${E(S, sn)}.`), cap(`${E(S, sn)} ${was(sn)} ${V.e.ing} ${E(O, on2)}.`),
      cap(`${E(S, sn)} wanted to ${V.e.base} ${E(O, on2)}.`), cap(`${E(O, on2)} ${was(on2)} ${V.e.pp} by ${E(S, sn)}.`)];
    return { latin, english, wrong, silly, chunks: [
      { lat: N(S, 'dat', sn), en: E(S, sn), role: 'person who must', hint: 'dative: the person who has to do it (“by” or “for”)' },
      { lat: N(O, 'nom', on2), en: E(O, on2), role: 'object', hint: 'nominative: grammatically the subject, but in English it becomes the object' },
      { lat: `${ger} ${est}`, en: 'must ' + V.e.base, role: 'gerundive', hint: `gerundive of ${V.lemma} (${V.gl}) with ${est}, agreeing with ${N(O, 'nom', on2)}: literally “${on2 === 'pl' ? 'are' : 'is'} to be ${V.e.pp}”` }] };
  }
  /* s_cum */
  const S = pick(people), sn = nounNum(S), { V, O } = VO(S), on2 = nounNum(O), M = pick(people.filter(x => x !== S)), iv = pick(intrans);
  const plup = rnd(2), p = sn === 'pl' ? 5 : 2;
  const sub = plup ? V.perf + 'isse' + (p === 5 ? 'nt' : 't') : V.inf + (p === 5 ? 'nt' : 't');
  const latin = `cum ${N(S, 'nom', sn)} ${N(O, 'acc', on2)} ${sub}, ${N(M, 'nom', 'sg')} ${iv[1]}.`;
  const sv = plup ? 'had ' + V.e.pp : (sn === 'pl' ? 'were ' : 'was ') + V.e.ing;
  const english = cap(`when ${E(S, sn)} ${sv} ${E(O, on2)}, ${E(M, 'sg')} ${iv[2]}.`);
  const wrong = [cap(`when ${E(S, sn)} ${plup ? (sn === 'pl' ? 'were ' : 'was ') + V.e.ing : 'had ' + V.e.pp} ${E(O, on2)}, ${E(M, 'sg')} ${iv[2]}.`),
    cap(`when ${E(O, on2)} ${sv} ${E(S, sn)}, ${E(M, 'sg')} ${iv[2]}.`), cap(`with ${E(S, sn)} and ${E(O, on2)}, ${E(M, 'sg')} ${iv[2]}.`)];
  return { latin, english, wrong, silly, chunks: [
    { lat: 'cum', en: 'when', role: 'conjunction', hint: 'cum + subjunctive: “when” or “since”' }, { lat: N(S, 'nom', sn), en: E(S, sn), role: 'subject', hint: 'nominative: the subject' },
    { lat: N(O, 'acc', on2), en: E(O, on2), role: 'object', hint: 'accusative: the object' }, { lat: sub, en: sv, role: 'verb', hint: `${plup ? 'pluperfect' : 'imperfect'} subjunctive of ${V.lemma} (${V.gl})` },
    { lat: N(M, 'nom', 'sg'), en: E(M, 'sg'), role: 'subject', hint: 'nominative: subject of the main verb' }, { lat: iv[1], en: iv[2], role: 'verb', hint: 'perfect tense' }] };
}
function sentenceQuestion(cfg, topic) {
  const s = topic === 's_svo' ? svoSentence(cfg) : constructionSentence(cfg, topic);
  return mcq(topic, 'Which is the best translation?', s.latin.replace(/\.$/, '') + '.', true, s.english, s.wrong, `${s.latin} = ${s.english}`, { long: true });
}

/* ======================= DISPATCH ======================= */
const GEN = {
  voc_noun: vocabQuestion, voc_verb: vocabQuestion, voc_adj: vocabQuestion, voc_adv: vocabQuestion, voc_conj: vocabQuestion, voc_prep: vocabQuestion, voc_other: vocabQuestion,
  voc_pp: ppQuestion,
  v_pres12: verbQuestion, v_pres345: verbQuestion, v_sum: verbQuestion, v_impf: verbQuestion, v_perf: verbQuestion, v_sumpast: verbQuestion,
  v_fut: verbQuestion, v_plup: verbQuestion, v_irreg2: verbQuestion, v_pass: verbQuestion, v_irreg3: verbQuestion, v_dep: verbQuestion,
  v_imper: imperativeQuestion, v_inf: infinitiveQuestion, v_infall: infinitiveQuestion, v_part: participleQuestion, v_futpart: participleQuestion,
  v_subj1: subjunctiveQuestion, v_subj2: subjunctiveQuestion, v_subj3: subjunctive3Question, voc_gcse: vocabQuestion,
  s_indq: sentenceQuestion, s_result: sentenceQuestion, s_fear: sentenceQuestion, s_gerv: sentenceQuestion,
  n1_na: nounQuestion, n2_na: nounQuestion, n1_all: nounQuestion, n2_all: nounQuestion, n3: nounQuestion, n5: nounQuestion, n4: nounQuestion,
  adj12: adjQuestion, adj3: adjQuestion, comp: compQuestion, pron1: pronQuestion, pron2: pronQuestion, pron3: pronQuestion, prep: prepQuestion, num: numQuestion,
  s_svo: sentenceQuestion, s_purp: sentenceQuestion, s_indcom: sentenceQuestion, s_ablabs: sentenceQuestion, s_indst: sentenceQuestion, s_cum: sentenceQuestion
};
/* More grammar points from other files (shared/grammar-kinds.js): they go at the end of the
   list, so the standards of the grammar points above keep their names. extra: true = not
   switched on by default, so the games play as before until a teacher or pupil chooses them. */
function addTopics(list, gens) {
  list.forEach(t => { if (TOPIC[t.id]) return; TOPICS.push(t); TOPIC[t.id] = t; });
  Object.assign(GEN, gens || {});
}
/* opts: { topic, dir: 'toEn' | 'toLat' | 'parse', noSentences: true, shortOnly: true } */
/* opts.seen: a Set kept for one game. Questions whose prompt is already in it
   are skipped, so nothing repeats in that game (unless the pool runs dry). */
function question(cfg, opts) {
  opts = opts || {};
  if (opts.seen) {
    const seen = opts.seen, o = Object.assign({}, opts, { seen: null });
    let q;
    for (let i = 0; i < 80; i++) { q = question(cfg, o); if (!seen.has(q.prompt)) break; }
    seen.add(q.prompt);
    return q;
  }
  let topics = cfg.topics.filter(t => GEN[t]);
  if (opts.noSentences || opts.shortOnly) topics = topics.filter(t => !t.startsWith('s_'));
  if (!topics.length) topics = ['voc_noun'];
  for (let tries = 0; tries < 25; tries++) {
    const topic = opts.topic || pick(topics);
    try {
      const q = GEN[topic](cfg, topic, opts.dir);
      if (q && q.options.length >= 2 && q.options.includes(q.answer)) return q;
    } catch (e) { if (tries > 20) console.warn(e); }
  }
  return vocabQuestion(cfg, 'voc_noun');
}
/* a batch of distinct questions */
function questions(cfg, n, opts) {
  const out = [], seen = new Set();
  for (let i = 0; out.length < n && i < n * 8; i++) { const q = question(cfg, opts); const k = q.prompt + '|' + q.answer; if (!seen.has(k)) { seen.add(k); out.push(q); } }
  return out;
}

/* ======================= QUESTIONS OF ONE KIND (Grammar Grave Robbers) ======================= */
/* Some games promise a particular kind of question ("What does it mean?", "What form is it?").
   Not every generator honours opts.dir, so these helpers check what each question actually asks.
   kinds: 'meaning' (Latin → English), 'form' (parse a Latin form), 'latin' (choose the right Latin). */
function kindOf(q) {
  const a = q.ask || '';
  if (/come from/.test(a)) return 'other';
  if (q.lat === false) return 'latin';
  if (/^(What does this|What number is this|Which is the best translation|Quot sunt)/.test(a)) return 'meaning';
  if (/^(What is this form|What case|Which infinitive is this|In a sentence, is this word|Which case)/.test(a)) return 'form';
  if (/agrees with this noun|^What is the perfect tense/.test(a)) return 'latin';
  return 'other';
}
/* what a noun form means in English, case by case */
const CASE_EN = { nom: e => `the ${e} (subject)`, voc: e => `O ${e}!`, acc: e => `the ${e} (object)`, gen: e => `of the ${e}`, dat: e => `to / for the ${e}`, abl: e => `by / with / from the ${e}` };
function nounMeaningQuestion(cfg, topic) {
  const decl = nounTopicInfo(topic)[0], cases = casesFor(cfg, decl).filter(c => CASE_EN[c]);
  const n = pick(pool(D.NOUNS, tierOf(cfg), x => x.decl === decl));
  const cells = nounCells(n, cases), c = pick(cells);
  const meanings = f => uniq(cells.filter(x => x.f === f).map(x => CASE_EN[x.c](enNoun(n, x.num)))).join(', or ');
  const answer = meanings(c.f);
  const wrong = uniq(cells.filter(x => x.f !== c.f).map(x => meanings(x.f))).filter(w => w !== answer);
  return mcq(topic, `What does this mean? (${n.nom}, ${n.en})`, c.f, true, answer, wrong, `${c.f}: ${answer}.`);
}
const NOUN_GEN = { n1_na: 1, n2_na: 1, n1_all: 1, n2_all: 1, n3: 1, n5: 1, n4: 1 };
/* one question of the given kind from the topics switched on, or null if they cannot make that kind */
function questionOfKind(cfg, kind) {
  const dir = { meaning: 'toEn', form: 'parse', latin: 'toLat' }[kind];
  const topics = cfg.topics.filter(t => GEN[t] && !t.startsWith('s_'));
  if (!topics.length) return null;
  for (let tries = 0; tries < 80; tries++) {
    const topic = pick(topics);
    try {
      const q = kind === 'meaning' && NOUN_GEN[topic] ? nounMeaningQuestion(cfg, topic) : GEN[topic](cfg, topic, dir);
      if (q && q.options.length >= 2 && q.options.includes(q.answer) && kindOf(q) === kind) return q;
    } catch (e) { /* try another */ }
  }
  return null;
}

/* ======================= SORT ROUNDS (Whack-a-Mole) ======================= */
/* returns { label, items: [{text, good, why}] } with a mix of targets and non-targets */
function sortRound(cfg, size) {
  size = size || 24;
  const kinds = [];
  const tenses = enabledTenses(cfg);
  const verbTopics = cfg.topics.some(t => t.startsWith('v_pres') || TENSE_OF_TOPIC[t] || t === 'v_pass');
  const nounTopics = cfg.topics.filter(t => nounTopicInfo(t));
  if (cfg.topics.some(t => t.startsWith('voc_'))) kinds.push('pos');
  if (verbTopics) { kinds.push('person', 'number'); if (tenses.length > 1) kinds.push('tense', 'tense'); if (on(cfg, 'v_pass')) kinds.push('voice'); }
  if (nounTopics.length) { kinds.push('case', 'case', 'nnum'); }
  if (!kinds.length) kinds.push('pos');
  const kind = pick(kinds);
  const items = [];
  const add = (text, good, why) => { if (!items.some(i => i.text === text)) items.push({ text, good, why }); };
  if (kind === 'pos') {
    const groups = [['noun', 'voc_noun'], ['verb', 'voc_verb'], ['adjective', 'voc_adj'], ['adverb', 'voc_adv'], ['conjunction', 'voc_conj'], ['preposition', 'voc_prep']]
      .map(([n, t]) => [n, vocabList(t, tierOf(cfg), cfg)]).filter(g => g[1].length);
    const target = pick(groups.slice(0, 4));
    const ambiguous = new Set(['ubi', 'cum', 'hic', 'quod']);
    for (let i = 0; i < size * 3 && items.length < size; i++) {
      const g = rnd(3) === 0 ? target : pick(groups), w = pick(g[1]);
      if (ambiguous.has(w.lat)) continue;
      add(w.lat, g === target, `${w.lat} (${w.en}) is ${/^[aeiou]/.test(g[0]) ? 'an' : 'a'} ${g[0]}.`);
    }
    return { label: `Hit every ${target[0]}`, items };
  }
  if (['person', 'number', 'tense', 'voice'].includes(kind)) {
    const pass = on(cfg, 'v_pass');
    const verbs = verbPoolFor(cfg, 'v_impf').concat(on(cfg, 'v_sum') ? [IRR.sum] : []);
    let test, label;
    if (kind === 'person') { const p = rnd(6); test = c => c.p === p; label = `Hit every ${PERS[p]}`; }
    if (kind === 'number') { const pl = rnd(2); test = c => (c.p >= 3) === !!pl; label = `Hit every ${pl ? 'plural' : 'singular'} verb`; }
    if (kind === 'tense') { const t = pick(tenses); test = c => c.tense === t; label = `Hit every verb in the ${TENSE_NAME[t]} tense`; }
    if (kind === 'voice') { test = c => c.voice === 'pass'; label = 'Hit every passive verb'; }
    for (let i = 0; i < size * 4 && items.length < size; i++) {
      const v = pick(verbs), cells = verbCells(v, { tenses, pass: pass && !v.irr });
      const want = rnd(3) === 0, cands = cells.filter(c => test(c) === want);
      if (!cands.length) continue;
      const c = pick(cands), same = cells.filter(x => x.f === c.f);
      add(c.f, same.some(test), `${c.f} (${v.lemma}): ${same.map(s => s.desc).join(' or ')}.`);
    }
    return { label, items };
  }
  /* nouns */
  const infos = uniq(nounTopics.map(t => nounTopicInfo(t)[0])).map(d => [d, casesFor(cfg, d)]);
  const cases = uniq(infos.flatMap(i => i[1]));
  let test, label;
  if (kind === 'nnum') { const pl = rnd(2); test = c => (c.num === 'pl') === !!pl; label = `Hit every ${pl ? 'plural' : 'singular'} noun`; }
  else { const cs = pick(cases); test = c => c.c === cs; label = cases.length === 2 ? `Hit every ${cs === 'nom' ? 'subject (nominative)' : 'object (accusative)'}` : `Hit every ${CASE_NAME[cs]}`; }
  for (let i = 0; i < size * 4 && items.length < size; i++) {
    const [decl, cs] = pick(infos);
    const n = pick(pool(D.NOUNS, tierOf(cfg), x => x.decl === decl));
    const cells = nounCells(n, cs), want = rnd(3) === 0, cands = cells.filter(c => test(c) === want);
    if (!cands.length) continue;
    const c = pick(cands), same = cells.filter(x => x.f === c.f);
    add(c.f, same.some(test), `${c.f} (${n.nom}, ${n.en}): ${caseDesc(same)}.`);
  }
  return { label, items };
}

/* ======================= PARADIGM TABLES (Dice, Battleships) ======================= */
/* returns { kind, title, rows: [labels], cols: [labels], cells: [[{f, desc, en}]] , dice: (r,c) => [faces] } */
function verbTable(cfg, minCols) {
  const tenses = enabledTenses(cfg), pass = on(cfg, 'v_pass');
  const combos = []; tenses.forEach(t => combos.push([t, 'act'])); if (pass) tenses.forEach(t => combos.push([t, 'pass']));
  const verbs = verbPoolFor(cfg, pass ? 'v_pass' : 'v_impf');
  const cols = [];
  if (combos.length >= minCols) { const v = pick(verbs); shuffle(combos).slice(0, 6).sort((a, b) => tenses.indexOf(a[0]) - tenses.indexOf(b[0]) + (a[1] === 'pass') - (b[1] === 'pass')).forEach(cb => cols.push([v, cb])); }
  else { const vs = shuffle(verbs).slice(0, Math.ceil(minCols / combos.length) + 1); vs.forEach(v => combos.forEach(cb => cols.push([v, cb]))); cols.splice(Math.max(minCols, 4)); }
  const cells = [0, 1, 2, 3, 4, 5].map(p => cols.map(([v, [t, voice]]) => {
    const c = verbCells(v, { tenses: [t], pass: voice === 'pass' }).find(x => x.p === p && x.voice === voice);
    return { f: c.f, desc: `${c.desc} of ${v.lemma}`, en: c.en, faces: [v.lemma + ' (' + v.gl + ')', PERS[p], TENSE_NAME[t] + (pass ? (voice === 'pass' ? ' passive' : ' active') : '')] };
  }));
  const sameVerb = cols.every(c => c[0] === cols[0][0]);
  return { kind: 'verb', title: sameVerb ? `${cols[0][0].lemma} (${cols[0][0].gl})` : 'Verbs', rows: PERS.map(p => p.replace(' person ', ' ').replace('singular', 'sg.').replace('plural', 'pl.')),
    cols: cols.map(([v, [t, voice]]) => (sameVerb ? '' : v.lemma + ': ') + TENSE_NAME[t] + (pass ? (voice === 'pass' ? ' passive' : ' active') : '')), cells };
}
function nounTable(cfg, minCols) {
  const infos = cfg.topics.map(nounTopicInfo).filter(Boolean);
  const cases = uniq(infos.flatMap(i => i[1])), decls = uniq(infos.map(i => i[0]));
  const nouns = shuffle(pool(D.NOUNS, tierOf(cfg), n => decls.includes(n.decl) && !has(n, 'pl') && !has(n, 'sg'))).slice(0, Math.max(2, Math.ceil(minCols / 2)));
  const cols = []; nouns.forEach(n => ['sg', 'pl'].forEach(num => cols.push([n, num])));
  const rowsC = CASE_ORDER.filter(c => cases.includes(c));
  const cells = rowsC.map(cs => cols.map(([n, num]) => {
    const f = nForm(n, cs, num);
    return { f, desc: `${n.nom}, ${parseLabel(cs, num)}`, en: enNoun(n, num), faces: [n.nom + ' (' + n.en + ')', CASE_NAME[cs], NUM_NAME[num]] };
  }));
  return { kind: 'noun', title: 'Nouns', rows: rowsC.map(c => CASE_NAME[c]), cols: cols.map(([n, num]) => `${n.nom} ${num === 'sg' ? 'sg.' : 'pl.'}`), cells };
}
function canVerbTable(cfg) { return cfg.topics.some(t => t.startsWith('v_pres') || TENSE_OF_TOPIC[t] || t === 'v_pass'); }
function canNounTable(cfg) { return cfg.topics.some(t => nounTopicInfo(t)); }
function paradigm(cfg, opts) {
  opts = opts || {};
  const minCols = opts.minCols || 4;
  const can = [];
  if (opts.kind !== 'noun' && canVerbTable(cfg)) can.push('verb');
  if (opts.kind !== 'verb' && canNounTable(cfg)) can.push('noun');
  if (!can.length) return opts.kind === 'noun' ? nounTable({ level: cfg.level, topics: ['n1_all', 'n2_all'] }, minCols) : verbTable({ level: cfg.level, topics: ['v_pres12', 'v_pres345'] }, minCols);
  return pick(can) === 'verb' ? verbTable(cfg, minCols) : nounTable(cfg, minCols);
}

/* ======================= SENTENCES IN CHUNKS (Unseen Builder) ======================= */
function sentence(cfg) {
  const st = cfg.topics.filter(t => t.startsWith('s_'));
  let s, topic;
  for (let i = 0; i < 20 && !s; i++) { topic = st.length ? pick(st) : 's_svo';
    try { s = topic === 's_svo' ? svoSentence(cfg) : constructionSentence(cfg, topic); } catch (e) { if (i === 19) throw e; } }
  s.topic = topic;
  /* chunk options: other chunks' English, plus near misses */
  s.chunks.forEach(ch => {
    const others = s.chunks.filter(c => c !== ch && c.role !== ch.role).map(c => c.en);
    const near = (ch.alts || []).slice();
    if (!ch.alts && /^the /.test(ch.en)) near.push(ch.en.replace(/^the /, 'of the '), ch.en.replace(/^the /, 'to the '));
    const pool2 = uniq([...shuffle(near), ...shuffle(others)]).filter(x => x !== ch.en);
    ch.options = shuffle([ch.en, ...pool2.slice(0, 3)]);
  });
  return s;
}

/* ======================= WORDLE ======================= */
let DICT = null;
function dictionary() {
  if (DICT) return DICT;
  const s = new Set();
  const addw = w => { if (w && /^[a-z]+$/.test(w)) s.add(w); };
  D.NOUNS.forEach(n => { const t = decline(n); (t.sg || []).forEach(addw); (t.pl || []).forEach(addw); });
  D.VERBS.forEach(v => { verbCells(v, { tenses: ['pres', 'impf', 'fut', 'perf', 'plup'], pass: v.t }).forEach(c => addw(c.f)); addw(v.inf); (imperatives(v) || []).forEach(addw);
    subjCells(v, 'impf').forEach(c => addw(c.f)); subjCells(v, 'plup').forEach(c => addw(c.f)); addw(v.perf + 'isse'); });
  Object.values(IRR).forEach(v => Object.values(v.t).forEach(a => a.forEach(addw)));
  ADJ.forEach(a => { const F = adjForms(a); GENDERS.forEach(g => ['sg', 'pl'].forEach(n => (F[g][n] || []).forEach(addw))); });
  [D.ADVERBS, D.CONJUNCTIONS, D.NUMBERS, D.ORDINALS].forEach(L => L.forEach(r => addw(r[0])));
  Object.keys(PRON).forEach(k => pronCells(k).forEach(c => addw(c.f)));
  ['ego', 'tu', 'nos', 'vos', 'mihi', 'tibi', 'nobis', 'vobis', 'quis', 'quid', 'cur', 'ubi', 'nonne', 'quando', 'unde'].forEach(addw);
  D.PREPOSITIONS.forEach(r => r[0].split(' / ').forEach(addw));
  DICT = s; return s;
}
/* words of a given length to guess, with their meanings */
function wordleWords(cfg, len) {
  len = len || 5;
  const tier = tierOf(cfg), out = [];
  /* vocabulary in groups (grammar-kinds.js: voc_n1, voc_v3, voc_adj3…) uses the whole list of its part of speech here */
  const base = t => /^voc_n\d/.test(t) ? 'voc_noun' : /^voc_v(\d|dep)/.test(t) ? 'voc_verb' : /^voc_adj\d/.test(t) ? 'voc_adj' : t;
  const vocTopics = uniq(cfg.topics.filter(t => t.startsWith('voc_') && t !== 'voc_pp').map(base));
  (vocTopics.length ? vocTopics : ['voc_noun', 'voc_verb', 'voc_adj']).forEach(t => vocabList(t, tier, cfg).forEach(w => {
    const lat = w.lat.replace(/[?\s/-]/g, ''); if (lat.length === len && /^[a-z]+$/.test(lat)) out.push({ word: lat, clue: `${w.dict || w.lat}: ${w.en}` }); }));
  if (tier >= 3 && cfg.wordleForms) {
    for (let i = 0; i < 200; i++) { const q = question(cfg, { noSentences: true, dir: 'parse' }); const f = String(q.prompt);
      if (f.length === len && /^[a-z]+$/.test(f) && q.lat) out.push({ word: f, clue: q.explain }); }
  }
  const seen = new Set();
  return out.filter(w => !seen.has(w.word) && seen.add(w.word));
}

/* ======================= DERIVATIVES ======================= */
function derivativePool(cfg) {
  const tier = tierOf(cfg), known = new Map();
  ['voc_noun', 'voc_verb', 'voc_adj', 'voc_adv', 'voc_conj', 'voc_prep'].forEach(t => vocabList(t, tier).forEach(w => known.set(w.lat.replace(' / ', '/').split('/')[0].trim(), w)));
  D.NUMBERS.filter(r => +r[2] <= tier).forEach(r => known.set(r[0], { lat: r[0], en: r[1] }));
  return D.DERIVATIVES.filter(d => known.has(d.lat)).map(d => Object.assign({ meaning: known.get(d.lat).en, dict: known.get(d.lat).dict || d.lat }, d));
}
function derivativeQuestion(cfg) {
  const P = derivativePool(cfg); const d = pick(P);
  const word = pick(d.words);
  if (rnd(2)) {
    /* never offer a word from a related root as wrong (irate is from iratus, which comes from ira) */
    const kin = x => root.Deriv && root.Deriv.comesFrom && (root.Deriv.comesFrom(x.lat, d.lat) || root.Deriv.comesFrom(d.lat, x.lat));
    const wrongs = P.filter(x => x !== d && !x.words.includes(word) && !kin(x)).flatMap(x => x.words).filter(w => !d.words.includes(w));
    return mcq('deriv', `Which English word comes from ${d.lat} (${d.meaning})?`, d.lat, true, word, shuffle(wrongs), `${word} comes from ${d.lat}, “${d.meaning}”.`);
  }
  /* a word made from two roots (aqueduct: aqua and duco) never offers the other root as a wrong answer */
  const also = (root.Deriv && root.Deriv.otherRoots) ? root.Deriv.otherRoots({ key: d.lat }, word)
    : (root.Deriv && root.Deriv.COMPOUNDS && root.Deriv.COMPOUNDS[String(word).toLowerCase()]) || [];
  const wrongs = P.filter(x => !x.words.includes(word) && !also.includes(x.lat)).map(x => x.lat);
  return mcq('deriv', `Which Latin word does “${word}” come from?`, word, false, d.lat, wrongs, `${word} comes from ${d.lat}, “${d.meaning}”.`, { meaningOf: Object.fromEntries(P.map(x => [x.lat, x.meaning])) });
}

root.LC = { LEVELS, ALL_LEVELS, levelsFor, topicsFor, LEVEL, TOPICS, TOPIC, defaultTopics, presetsFor, presetTopics, nounOK, verbOK, extensionTopics, lvIndex, question, questions, sortRound, paradigm, sentence, dictionary, wordleWords,
  derivativeQuestion, derivativePool, enabledTenses, decline, verbCells, adjForms, D, IRR, rnd, pick, shuffle, uniq, cap, _enVerb: enVerb };
root.LC.addTopics = addTopics; root.LC.questionOfKind = questionOfKind; root.LC.verbDict = verbDict; root.LC.conjLabel = conjLabel; root.LC.kindOf = kindOf;
/* the building blocks the Word Lookup (shared/lookup-latin.js) uses to list every form of every word */
root.LC.kit = { subjCells, imperatives, presPart, presPartStem, infPas, presSubjStem, PRON, CASES, CASE_NAME, CASE_ORDER, ADJ, enPlural, enVerb, enTense, iForm, PERS, SUBJ, TENSE_NAME, SUM, PERF_SUBJ, SUM_PRES_SUBJ, ACT, PAS };
/* the sentence setting: [value, label, description] */
root.LC.SENSES = SENSES; root.LC.senseOf = senseOf; root.LC.fits = fits; root.LC.clashes = clashes; root.LC.adjFits = adjFits;
})(typeof window !== 'undefined' ? window : globalThis);
