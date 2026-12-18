/* =====================================================================
   GREEK CORE: accents, morphology, levels, grammar points and question
   generators for the Greek activities. Needs greek-data.js loaded first.

   It offers the same entry points as the Latin core (shared/latin-core.js),
   under the same name (LC), so the Greek activities can share their code
   with the Latin ones:
     LC.LEVELS, LC.TOPICS             levels and grammar points
     LC.question(cfg, opts)           one multiple-choice question
     LC.sortRound(cfg)                a "hit every X" round (Whack-a-Mole)
     LC.paradigm(cfg)                 a table of forms (Dice, Battleships)
     LC.sentence(cfg)                 a sentence in chunks (Unseen Builder)
     LC.wordleWords(cfg), LC.dictionary(), LC.derivativeQuestion(cfg)
   cfg = { level: 'l1' | 'l2' | 'gcse', topics: [topic ids] }

   GCSE (OCR J292 language) is a teacher-only level for now: it is in
   LC.ALL_LEVELS but not in LC.LEVELS, which the pupils' level choosers show.
   LC.levelsFor(current) adds it for a teacher (the password has been entered
   in this tab) or when a teacher's link has already chosen it.

   Extra Greek helpers are on GK (accents, transliteration, the alphabet).
   ===================================================================== */
(function (root) {
'use strict';
const D = root.GREEK_DATA;

/* ---------------- small helpers ---------------- */
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const head = en => en.split(',')[0].replace(/\(.*?\)/g, '').trim();

/* ======================= ACCENTS =======================
   Everything is worked out on decomposed text (NFD): a base letter followed
   by its marks. Breathings come before the accent; iota subscript last.   */
const ACUTE = '́', GRAVE = '̀', CIRC = '͂', SMOOTH = '̓', ROUGH = '̔', SUB = 'ͅ', MACRON = '̄', BREVE = '̆', DIAER = '̈';
const VOWELS = 'αεηιουωΑΕΗΙΟΥΩ';
const isVowel = ch => VOWELS.includes(ch);
const DIPH = ['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ου', 'ηυ'];
/* split a word into units: [base, marks] */
function units(w) {
  const s = w.normalize('NFD'), out = [];
  for (const ch of s) { if (/[̀-ͯ]/.test(ch) && out.length) out[out.length - 1][1] += ch; else out.push([ch, '']); }
  return out;
}
const join = us => us.map(u => u[0] + u[1]).join('');
/* the vowel nuclei of a word: [{ at: unit index carrying the accent, long }] */
function nuclei(us) {
  const out = [];
  for (let i = 0; i < us.length; i++) {
    const [b, m] = us[i];
    if (!isVowel(b)) continue;
    const nx = us[i + 1];
    const pair = nx && (b + nx[0]).toLowerCase();
    if (nx && DIPH.includes(pair) && !nx[1].includes(DIAER) && !m.includes(SUB) && !m.includes(MACRON) && !/[̓̔́̀͂]/.test(m)) {
      const final = !us.slice(i + 2).some(u => /[α-ωΑ-Ω]/.test(u[0]));
      const shortFinal = final && (pair === 'αι' || pair === 'οι');
      out.push({ at: i + 1, long: !shortFinal, diph: true });
      i++; continue;
    }
    const long = /[ηωΗΩ]/.test(b) || m.includes(SUB) || m.includes(MACRON) || m.includes(CIRC);
    out.push({ at: i, long, diph: false });
  }
  return out;
}
const stripAccents = s => s.normalize('NFD').replace(/[̀́͂]/g, '');
const stripLength = s => s.normalize('NFD').replace(/[̄̆]/g, '');
const finish = s => stripLength(s).normalize('NFC');
/* put an accent (ACUTE or CIRC) on nucleus number idx (from the start) */
function putAccent(w, idx, mark) {
  const us = units(stripAccents(w)), N = nuclei(us);
  const n = N[idx]; if (!n) return finish(join(us));
  const u = us[n.at];
  const m = u[1].replace(/[̀́͂]/g, '');
  const br = (m.match(/[̓̔̈]/g) || []).join(''), rest = m.replace(/[̓̔̈]/g, '');
  u[1] = br + mark + rest;
  return finish(join(us));
}
/* where is the accent in a word? { idx (from start), n (nuclei), mark } */
function accentOf(w) {
  const us = units(w), N = nuclei(us);
  for (let i = 0; i < N.length; i++) { const m = us[N[i].at][1]; if (m.includes(CIRC)) return { idx: i, n: N.length, mark: CIRC }; if (m.includes(ACUTE) || m.includes(GRAVE)) return { idx: i, n: N.length, mark: ACUTE }; }
  return null;
}
/* place an accent by the rules, given the syllable it would like to be on (k from the end: 1 ultima, 2 penult, 3 antepenult) */
function accentAt(w, k) {
  const us = units(stripAccents(w)), N = nuclei(us), n = N.length;
  if (!n) return finish(w);
  if (k > n) k = n;
  const ultLong = N[n - 1].long;
  if (k >= 3 && ultLong) k = 2;
  if (k > 3) k = 3;
  let mark = ACUTE;
  if (k === 2 && N[n - 2].long && !ultLong) mark = CIRC;
  return putAccent(w, n - k, mark);
}
/* finite verbs: the accent goes as far back as it can */
const recessive = w => accentAt(w, 3);
/* nouns and adjectives: the accent stays where it is in the dictionary form, if it can */
function persistent(form, ref, opts) {
  opts = opts || {};
  const N = nuclei(units(stripAccents(form))), n = N.length;
  if (opts.circUlt) return putAccent(form, n - 1, CIRC);
  if (ref.idx === ref.n - 1 && n === ref.n) return putAccent(form, n - 1, opts.oxyCirc ? CIRC : ACUTE);
  return accentAt(form, n - ref.idx);
}
/* add the long marks a circumflex shows, then remove accents (keeps the macrons) */
function stemOf(word, cut) {
  const us = units(word);
  us.forEach(u => { if (u[1].includes(CIRC) && /[αιυ]/.test(u[0])) u[1] += MACRON; });
  const bare = stripAccents(join(us)).normalize('NFC');
  return bare.slice(0, bare.length - cut);
}
const ENCLITIC = new Set(['εστι', 'εστιν', 'εισι', 'εισιν', 'εσμεν', 'εστε', 'τις', 'τι', 'τινα', 'τινος', 'τινι']);
/* oxytone becomes grave before another word */
function gravify(words) {
  return words.map((w, i) => {
    if (i === words.length - 1 || /[,.;·!?]$/.test(w) || /^[,.;·!?]/.test(words[i + 1] || '')) return w;
    if (ENCLITIC.has(bare(words[i + 1]))) return w; /* an acute stays before an enclitic */
    const us = units(w), N = nuclei(us); if (!N.length) return w;
    const last = us[N[N.length - 1].at];
    if (last[1].includes(ACUTE) && !us.slice(N[N.length - 1].at + 1).some(u => isVowel(u[0]))) { last[1] = last[1].replace(ACUTE, GRAVE); return join(us).normalize('NFC'); }
    return w;
  });
}
/* movable nu: before a vowel or at the end of a sentence, -σι(ν) and -ε(ν) take their ν */
function nuFix(words) {
  return words.map((w, i) => {
    if (!/\(ν\)/.test(w)) return w;
    const nx = words[i + 1];
    const vowelNext = !nx || /^[.;·!?,]/.test(nx) || isVowel(stripAccents(nx).normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0));
    return w.replace('(ν)', vowelNext ? 'ν' : '');
  });
}
const sentenceOf = words => gravify(nuFix(words.filter(Boolean))).join(' ');
/* drop the accents but keep breathings and iota subscripts (for Level 1, as in the syllabus) */
const noAccents = s => String(s).normalize('NFD').replace(/([Ͱ-Ͽἀ-῿][̓̔̈̄̆]*)[̀́͂]/g, '$1').normalize('NFC');
/* for comparing typed answers: no accents, breathings, subscripts or final sigma */
const bare = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/\(ν\)/g, '').replace(/[^α-ω ]/g, '').replace(/\s+/g, ' ').trim();
/* as above, but keeping rough breathings (h) which count in transliteration */
const bareH = s => String(s).normalize('NFD').replace(/[̀-̓̕-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^α-ὡ ]/g, '').trim();

/* ======================= THE ALPHABET ======================= */
const ALPHABET = [
  ['Α', 'α', 'alpha', 'a', 'a as in “cat” or “father”'], ['Β', 'β', 'beta', 'b', 'b'], ['Γ', 'γ', 'gamma', 'g', 'g as in “got” (γγ and γκ say “ng”)'],
  ['Δ', 'δ', 'delta', 'd', 'd'], ['Ε', 'ε', 'epsilon', 'e', 'short e as in “pet”'], ['Ζ', 'ζ', 'zeta', 'z', 'zd as in “wisdom”'],
  ['Η', 'η', 'eta', 'ē', 'long e as in “air”'], ['Θ', 'θ', 'theta', 'th', 'th (a breathy t)'], ['Ι', 'ι', 'iota', 'i', 'i as in “pit” or “police”'],
  ['Κ', 'κ', 'kappa', 'k', 'k'], ['Λ', 'λ', 'lambda', 'l', 'l'], ['Μ', 'μ', 'mu', 'm', 'm'], ['Ν', 'ν', 'nu', 'n', 'n'],
  ['Ξ', 'ξ', 'xi', 'x', 'x as in “box”'], ['Ο', 'ο', 'omicron', 'o', 'short o as in “pot”'], ['Π', 'π', 'pi', 'p', 'p'],
  ['Ρ', 'ρ', 'rho', 'r', 'r (rolled)'], ['Σ', 'σ', 'sigma', 's', 's (ς at the end of a word)'], ['Τ', 'τ', 'tau', 't', 't'],
  ['Υ', 'υ', 'upsilon', 'u', 'u as in French “tu” (written y in English words)'], ['Φ', 'φ', 'phi', 'ph', 'ph (a breathy p)'],
  ['Χ', 'χ', 'chi', 'ch', 'ch as in Scottish “loch”'], ['Ψ', 'ψ', 'psi', 'ps', 'ps as in “lapse”'], ['Ω', 'ω', 'omega', 'ō', 'long o as in “saw”']
].map(([C, c, name, tr, sound], i) => ({ C, c, name, tr, sound, n: i }));

/* Greek to English letters, as CE expects (υ is y, except in diphthongs) */
const TR = { α: 'a', β: 'b', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'e', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'ph', χ: 'ch', ψ: 'ps', ω: 'o' };
function transliterate(word, long) {
  const us = units(word);
  let out = '';
  for (let i = 0; i < us.length; i++) {
    const [b0, m] = us[i], b = b0.toLowerCase(), up = b0 !== b;
    const prev = i ? us[i - 1][0].toLowerCase() : '';
    const nx = us[i + 1] ? us[i + 1][0].toLowerCase() : '';
    let t = TR[b] || b;
    if (long && b === 'η') t = 'ē'; if (long && b === 'ω') t = 'ō';
    if (b === 'γ' && /[γκξχ]/.test(nx)) t = 'n';
    if (b === 'υ' && /[αεοη]/.test(prev)) t = 'u';
    if (b === 'ρ' && m.includes(ROUGH)) t = 'rh';
    let h = '';
    /* a rough breathing sits on the first vowel (or the second of a diphthong) */
    if (m.includes(ROUGH) && b !== 'ρ') h = 'h';
    if (h && i > 0 && isVowel(us[i - 1][0])) { out = out.slice(0, out.length - (TR[us[i - 1][0].toLowerCase()] || '').length); const pv = us[i - 1][0].toLowerCase(); t = (pv === 'ο' && b === 'υ' ? 'ou' : (TR[pv] || pv) + (b === 'υ' ? 'u' : t)); out += cap2('h' + t, us[i - 1][0] !== pv); continue; }
    out += cap2(h + t, up);
  }
  return out;
}
const cap2 = (s, up) => up ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* for checking an English spelling of a Greek word: allow the usual choices */
const latinish = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '')
  .replace(/kh/g, 'ch').replace(/c(?!h)/g, 'k').replace(/y/g, 'u').replace(/ae/g, 'ai').replace(/oe/g, 'oi').replace(/([^e])us$/, '$1os').replace(/ou/g, 'u');

/* Greek numerals, for dates */
function greekNumeral(n) {
  const U = ['', 'α', 'β', 'γ', 'δ', 'ε', 'ϛ', 'ζ', 'η', 'θ'], T = ['', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ϟ'], H = ['', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω', 'ϡ'];
  let s = '';
  if (n >= 1000) { s += '͵' + U[Math.floor(n / 1000) % 10]; n %= 1000; }
  return s + H[Math.floor(n / 100)] + T[Math.floor(n / 10) % 10] + U[n % 10] + 'ʹ';
}
/* the date the Greek way: the year of the Olympiad (the first Games were in 776 BC; the year began in midsummer) */
function olympiad(dt) {
  let y = dt.getFullYear() + 775; if (dt.getMonth() < 6) y--;
  return { ol: Math.floor(y / 4) + 1, yr: (y % 4) + 1 };
}
function greekDate(dt) { const o = olympiad(dt); return `Ὀλυμπιάδος ${greekNumeral(o.ol)} ἔτει ${greekNumeral(o.yr)}`; }

/* ======================= ENGLISH ======================= */
const IRREG_EN = { lead: ['led', 'led'], write: ['wrote', 'written'], be: ['was', 'been'], have: ['had', 'had'], say: ['said', 'said'], 'set free': ['set free', 'set free'],
  'wait for': ['waited for', 'waited for'], send: ['sent', 'sent'], flee: ['fled', 'fled'], hear: ['heard', 'heard'], go: ['went', 'gone'], find: ['found', 'found'],
  sleep: ['slept', 'slept'], sit: ['sat', 'sat'], hide: ['hid', 'hidden'], leave: ['left', 'left'], fall: ['fell', 'fallen'], stop: ['stopped', 'stopped'],
  'look after': ['looked after', 'looked after'], capture: ['captured', 'captured'] };
const ING = { 'set free': 'setting free', 'wait for': 'waiting for', 'look after': 'looking after', sit: 'sitting', stop: 'stopping', die: 'dying', be: 'being', flee: 'fleeing' };
function enForms(base) {
  const [v, ...rest] = base.split(' '), tail = rest.length ? ' ' + rest.join(' ') : '';
  const s = (/(s|sh|ch|x|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's') + tail;
  const past = IRREG_EN[base] ? IRREG_EN[base][0] : (/e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : v + 'ed') + tail;
  const ing = ING[base] || ((/[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : v + 'ing') + tail);
  return { base, s, past, ing };
}
const SUBJ = ['I', 'you (sg.)', 'he/she/it', 'we', 'you (pl.)', 'they'];
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const BE_PRES = ['am', 'are', 'is', 'are', 'are', 'are'], BE_PAST = ['was', 'were', 'was', 'were', 'were', 'were'];
function enTense(base, tense, p, subj) {
  const e = enForms(base), S = subj === undefined ? SUBJ[p] : subj, sp = S ? S + ' ' : '';
  if (base === 'be') return sp + ({ pres: BE_PRES[p], impf: BE_PAST[p], fut: 'will be', aor: BE_PAST[p] })[tense];
  if (base === 'be able') return sp + ({ pres: 'can', impf: 'could', fut: 'will be able', aor: 'could' })[tense];
  if (base === 'be present') return sp + ({ pres: BE_PRES[p] + ' present', impf: BE_PAST[p] + ' present', fut: 'will be present', aor: BE_PAST[p] + ' present' })[tense];
  if (tense === 'pres') return sp + (p === 2 ? e.s : e.base);
  if (tense === 'impf') return sp + BE_PAST[p] + ' ' + e.ing;
  if (tense === 'fut') return sp + 'will ' + e.base;
  return sp + e.past;
}
const TENSE_NAME = { pres: 'present', impf: 'imperfect', fut: 'future', aor: 'aorist' };
const IRREG_PL = { man: 'men', woman: 'women', child: 'children', life: 'lives', 'young man': 'young men', 'old man': 'old men', enemy: 'enemy' };
function enNoun(n, num) {
  const sg = n.enS || head(n.en);
  if (num !== 'pl') return sg;
  if (n.pl && !n.enS) return head(n.en);
  if (n.enP) return n.enP;
  if (IRREG_PL[sg]) return IRREG_PL[sg];
  return /(s|sh|ch|x)$/.test(sg) ? sg + 'es' : /[^aeiou]y$/.test(sg) ? sg.slice(0, -1) + 'ies' : sg + 's';
}

/* ======================= LEVELS AND TOPICS ======================= */
const LEVELS = [
  { id: 'l1', name: 'Level 1', short: 'L1', year: 7, tier: 1, about: 'CE Level 1 (Year 7): the alphabet, the present tense and present imperative, the future and imperfect for reading passages, all common forms of nouns and adjectives (1st and 2nd declensions), the article, and the dative of possession.' },
  { id: 'l2', name: 'Level 2', short: 'L2', year: 8, tier: 2, about: 'CE Level 2 (Year 8): adds the aorist, the present infinitive (including εἶναι), the 3rd declension, pronouns, regular comparison with the genitive and ἤ, and expressions of time.' }
];
const GCSE = { id: 'gcse', name: 'GCSE', short: 'GCSE', year: '9–11', tier: 3, teacher: true, about: 'GCSE language (OCR J292): everything in Level 2, the rest of the GCSE vocabulary (as a word list), and the present and imperfect middle and passive. Teachers only for now.' };
const ALL_LEVELS = LEVELS.concat([GCSE]);
const LEVEL = Object.fromEntries(ALL_LEVELS.map(l => [l.id, l]));
const teacherOn = () => { try { return root.sessionStorage && root.sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
const levelsFor = current => (teacherOn() || current === 'gcse') ? ALL_LEVELS : LEVELS;
const topicsFor = current => levelsFor(current) === ALL_LEVELS ? TOPICS : TOPICS.filter(t => t.from !== 'gcse');
const TOPICS = [
  { id: 'wl_a', group: 'Word lists', label: 'Level 1 words for Questions 1–6', from: 'l1' },
  { id: 'wl_b', group: 'Word lists', label: 'Level 1 words for the passage (Questions 7–8)', from: 'l1' },
  { id: 'wl_c', group: 'Word lists', label: 'Level 2 words', from: 'l2' },

  { id: 'voc_noun', group: 'Vocabulary', label: 'Nouns: meanings', from: 'l1' },
  { id: 'voc_verb', group: 'Vocabulary', label: 'Verbs: meanings', from: 'l1' },
  { id: 'voc_adj', group: 'Vocabulary', label: 'Adjectives: meanings', from: 'l1' },
  { id: 'voc_other', group: 'Vocabulary', label: 'Little words: conjunctions, prepositions, adverbs', from: 'l1' },
  { id: 'voc_pp', group: 'Vocabulary', label: 'Future and aorist of each verb', from: 'l2' },

  { id: 'v_pres', group: 'Verbs', label: 'Present tense (active)', from: 'l1' },
  { id: 'v_eimi', group: 'Verbs', label: 'εἰμί: present and imperfect', from: 'l1' },
  { id: 'v_imper', group: 'Verbs', label: 'Present imperative', from: 'l1' },
  { id: 'v_fut', group: 'Verbs', label: 'Future tense (active)', from: 'l1' },
  { id: 'v_impf', group: 'Verbs', label: 'Imperfect tense (active)', from: 'l1' },
  { id: 'v_aor', group: 'Verbs', label: 'Aorist tense (active)', from: 'l2' },
  { id: 'v_inf', group: 'Verbs', label: 'Present infinitive (including εἶναι)', from: 'l2' },
  { id: 'v_irr', group: 'Verbs', label: 'πάρειμι and οἷός τ’ εἰμί', from: 'l2' },

  { id: 'art', group: 'Nouns', label: 'The article: ὁ, ἡ, τό', from: 'l1' },
  { id: 'n1f', group: 'Nouns', label: '1st declension feminine (-η, -α)', from: 'l1' },
  { id: 'n1m', group: 'Nouns', label: '1st declension masculine (-ης, -ας)', from: 'l1' },
  { id: 'n2', group: 'Nouns', label: '2nd declension (-ος, -ον)', from: 'l1' },
  { id: 'n3', group: 'Nouns', label: '3rd declension', from: 'l2' },

  { id: 'adj', group: 'Adjectives, pronouns and other words', label: 'Adjective agreement', from: 'l1' },
  { id: 'prep', group: 'Adjectives, pronouns and other words', label: 'Prepositions and their cases', from: 'l1' },
  { id: 'comp', group: 'Adjectives, pronouns and other words', label: 'Comparatives and superlatives', from: 'l2' },
  { id: 'pron', group: 'Adjectives, pronouns and other words', label: 'Pronouns: ἐγώ, σύ, αὐτός', from: 'l2' },
  { id: 'tis', group: 'Adjectives, pronouns and other words', label: 'τίς; and τις', from: 'l2' },
  { id: 'num', group: 'Adjectives, pronouns and other words', label: 'Numbers: εἷς, δύο, τρεῖς, οὐδείς', from: 'l2' },

  { id: 's_svo', group: 'Sentences', label: 'Simple sentences: who does what to whom', from: 'l1' },
  { id: 's_imp', group: 'Sentences', label: 'Commands with ὦ and the vocative', from: 'l1' },
  { id: 's_dpos', group: 'Sentences', label: 'Dative of possession', from: 'l1' },
  { id: 's_inf', group: 'Sentences', label: 'Infinitives: ἐθέλω, κελεύω, οἷός τ’ εἰμί', from: 'l2' },
  { id: 's_comp', group: 'Sentences', label: 'Comparison: genitive of comparison and ἤ', from: 'l2' },
  { id: 's_time', group: 'Sentences', label: 'Expressions of time', from: 'l2' },

  /* GCSE (teacher-only for now): kept at the end so the cities of the grammar points above keep their names */
  { id: 'voc_gcse', group: 'Vocabulary', label: 'GCSE words (OCR J292)', from: 'gcse' },
  { id: 'v_mid', group: 'Verbs', label: 'Present and imperfect middle and passive', from: 'gcse' }
];
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const LEVEL_ORDER = ALL_LEVELS.map(l => l.id);
const lvIndex = id => LEVEL_ORDER.indexOf(id);
function defaultTopics(level) { if (level === 'gcse') return ['voc_noun', 'voc_verb', 'voc_adj', 'voc_other', 'voc_gcse', 'v_pres', 'v_impf', 'v_aor', 'v_mid', 'n3', 'pron']; const li = lvIndex(level); return TOPICS.filter(t => !t.extra && lvIndex(t.from) <= li).map(t => t.id); }
function extensionTopics() { return []; }
const on = (cfg, id) => cfg.topics.includes(id);
/* which word lists are in use */
function tiers(cfg) {
  const t = [];
  if (on(cfg, 'wl_a')) t.push(0); if (on(cfg, 'wl_b')) t.push(1); if (on(cfg, 'wl_c')) t.push(2);
  if (!t.length) return lvIndex(cfg.level) >= 1 ? [0, 1, 2] : [0, 1];   /* GCSE: all the CE words, plus the GCSE word list */
  return t;
}
function pool(list, cfg, test) {
  const ts = tiers(cfg);
  let p = list.filter(w => ts.includes(w.tier) && (!test || test(w)));
  if (p.length < 4) { const max = Math.max(...ts); p = list.filter(w => w.tier <= Math.max(max, 1) && (!test || test(w))); }
  /* a grammar point beyond the chosen word lists (e.g. Level 1 words + 3rd declension): use the words that grammar point needs */
  if (p.length < 4) { const lv = lvIndex(cfg.level) >= 1 ? 2 : 1; p = list.filter(w => w.tier <= lv && (!test || test(w))); }
  if (!p.length) p = list.filter(w => !test || test(w));
  return p;
}

/* ======================= VERBS ======================= */
const END = {
  pres: ['ω', 'εις', 'ει', 'ομεν', 'ετε', 'ουσι'], impf: ['ον', 'ες', 'ε', 'ομεν', 'ετε', 'ον'],
  aorW: ['α', 'ας', 'ε', 'αμεν', 'ατε', 'αν'], aorR: ['ν', 'ς', '', 'μεν', 'τε', 'σαν']
};
const NU = { 'ουσι': 1 };
function addNu(form, end, p) { return (end === 'ουσι' || ((end === 'ε') && p === 2)) ? form + '(ν)' : form; }
const VERBS = D.VERBS;
const VERB = Object.fromEntries(VERBS.map(v => [v.lemma, v]));
/* all the forms of one tense: [6 forms] or null */
function tenseForms(v, tense) {
  if (v.irr) { const X = D.IRREG[v.irr]; return X[tense] || null; }
  let stem, ends;
  if (tense === 'pres') { if (!v.p) return null; stem = v.p; ends = END.pres; }
  else if (tense === 'impf') { if (!v.i) return null; stem = v.i; ends = END.impf; }
  else if (tense === 'fut') { if (!v.f) return null; stem = v.f; ends = END.pres; }
  else if (tense === 'aor') {
    if (!v.a) return null; stem = v.a[1];
    ends = v.a[0] === 'w' ? END.aorW.map(e => e.replace(/^α/, 'α')).map(e => (e === 'ε' ? 'ε' : e)) : v.a[0] === 'w0' ? END.aorW : v.a[0] === 'r' ? END.aorR : END.impf;
    if (v.a[0] === 'w') ends = END.aorW; /* the σ is already in the stem */
  }
  return ends.map((e, p) => addNu(recessive(stem + e), e, p));
}
function imperatives(v) { if (v.irr || !v.p) return null; return [recessive(v.p + 'ε'), recessive(v.p + 'ετε')]; }
function infinitive(v) { if (v.irr) return D.IRREG[v.irr].inf; if (!v.p) return null; return recessive(v.p + 'ειν').replace(/ει([́])ν/, 'ει$1ν'); }
/* infinitive accent: λύειν, παιδεύειν (accent on the syllable before -ειν) */
function presInf(v) { if (v.irr) return D.IRREG[v.irr].inf; if (!v.p) return null; const w = v.p + 'ειν'; return accentAt(w, 2); }
/* cells for a verb: {f, p, tense, desc, en} */
function verbCells(v, tenses) {
  const out = [];
  tenses.forEach(t => {
    const F = tenseForms(v, t); if (!F) return;
    F.forEach((f, p) => out.push({ f, p, tense: t, desc: `${PERS[p]}, ${TENSE_NAME[t]}`, en: enTense(v.e, t, p) }));
  });
  return out;
}
/* every person and tense a set of verb cells covers: "1st person singular or 3rd person plural, imperfect" */
const TENSE_ORDER = ['pres', 'impf', 'fut', 'aor'];
function personDesc(cells) {
  /* tenses that share the same persons are named together: "2nd person plural, present or imperfect" */
  const ts = TENSE_ORDER.filter(t => cells.some(x => x.tense === t)), groups = [];
  ts.forEach(t => {
    const ps = uniq(cells.filter(x => x.tense === t).map(x => x.p)).sort((a, b) => a - b), key = ps.join();
    const g = groups.find(g => g.key === key); if (g) g.ts.push(t); else groups.push({ key, ps, ts: [t] });
  });
  return groups.map(g => `${orList(g.ps.map(p => PERS[p]))}, ${orList(g.ts.map(t => TENSE_NAME[t]))}`).join('; or ');
}
/* wrong answers that look like a two-way answer, so a right answer with "or" in it does not stand out */
function personDecoys(same, tenses) {
  const ps = uniq(same.map(x => x.p)), t0 = same[0].tense, out = [];
  const pair = (a, b, t) => `${PERS[Math.min(a, b)]} or ${PERS[Math.max(a, b)]}, ${TENSE_NAME[t]}`;
  if (ps.length > 1) {
    const [a, b] = ps;
    for (let q = 0; q < 6; q++) { if (q !== a && q !== b) { out.push(pair(a, q, t0)); out.push(pair(q, b, t0)); } }
    tenses.filter(t => t !== t0).forEach(t => out.push(pair(a, b, t)));
  } else {
    const a = ps[0];
    [[0, 5], [a, (a + 3) % 6]].forEach(([x, y]) => { if (x !== y) tenses.forEach(t => out.push(pair(x, y, t))); });
  }
  return shuffle(uniq(out));
}
/* Verbs are listed in the "I" form (λύω), so their meanings read "I loose", not "loose". */
const iForm = en => en.split(/,\s*/).map(m => /^I /.test(m) ? m : 'I ' + m.replace(/^be\b/, 'am')).join(', ');
/* the meaning shown is the one the answers use (θεραπεύω has five meanings; the answers say "look after") */
const verbDesc = v => v.irr ? v.lemma : `${v.lemma}, ${v.e ? 'I ' + v.e : head(iForm(v.en))}`;

/* ======================= NOUNS ======================= */
const CASES = ['nom', 'voc', 'acc', 'gen', 'dat'];
const CASE_NAME = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative' };
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const NEND = {
  '2m': { sg: ['ος', 'ε', 'ον', 'ου', 'ῳ'], pl: ['οι', 'οι', 'ους', 'ων', 'οις'], cut: 2, cutPl: 2 },
  '2n': { sg: ['ον', 'ον', 'ον', 'ου', 'ῳ'], pl: ['α', 'α', 'α', 'ων', 'οις'], cut: 2, cutPl: 1 },
  '1h': { sg: ['η', 'η', 'ην', 'ης', 'ῃ'], pl: ['αι', 'αι', 'ᾱς', 'ων', 'αις'], cut: 1, cutPl: 2, first: true },
  '1a': { sg: ['ᾱ', 'ᾱ', 'ᾱν', 'ᾱς', 'ᾳ'], pl: ['αι', 'αι', 'ᾱς', 'ων', 'αις'], cut: 1, cutPl: 2, first: true },
  '1s': { sg: ['α', 'α', 'αν', 'ης', 'ῃ'], pl: ['αι', 'αι', 'ᾱς', 'ων', 'αις'], cut: 1, cutPl: 2, first: true },
  '1m': { sg: ['ης', 'α', 'ην', 'ου', 'ῃ'], pl: ['αι', 'αι', 'ᾱς', 'ων', 'αις'], cut: 2, cutPl: 2, first: true },
  '1ma': { sg: ['ᾱς', 'ᾱ', 'ᾱν', 'ου', 'ᾳ'], pl: ['αι', 'αι', 'ᾱς', 'ων', 'αις'], cut: 2, cutPl: 2, first: true }
};
const NOUNS = D.NOUNS;
const NCACHE = new Map();
/* { sg: [5], pl: [5] } in the order nom, voc, acc, gen, dat */
function decline(n) {
  if (NCACHE.has(n)) return NCACHE.get(n);
  let T;
  if (n.x) T = { sg: n.x.sg || null, pl: n.x.pl || null };
  else {
    const E = NEND[n.t], ref = accentOf(n.nom);
    const stem = n.m || stemOf(n.nom, n.pl ? E.cutPl : E.cut);
    const oxy = ref.idx === ref.n - 1;
    const make = (num) => E[num].map((e, ci) => {
      if (num === 'sg' && ci === 1 && n.voc) return n.voc;
      if (n.t === '1m' && num === 'sg' && ci === 1 && !/της$/.test(stripAccents(n.nom).normalize('NFC'))) e = 'η';
      const c = CASES[ci], w = stem + e;
      if (E.first && num === 'pl' && c === 'gen') return persistent(w, ref, { circUlt: true });
      /* oxytones: circumflex in the genitive and dative */
      const r = n.pl ? ref : ref;
      return persistent(w, r, { oxyCirc: oxy && (c === 'gen' || c === 'dat') });
    });
    T = { sg: n.pl ? null : make('sg'), pl: n.sg ? null : make('pl') };
  }
  NCACHE.set(n, T);
  return T;
}
/* the article */
const ART = { m: { sg: ['ὁ', '', 'τόν', 'τοῦ', 'τῷ'], pl: ['οἱ', '', 'τούς', 'τῶν', 'τοῖς'] },
  f: { sg: ['ἡ', '', 'τήν', 'τῆς', 'τῇ'], pl: ['αἱ', '', 'τάς', 'τῶν', 'ταῖς'] },
  n: { sg: ['τό', '', 'τό', 'τοῦ', 'τῷ'], pl: ['τά', '', 'τά', 'τῶν', 'τοῖς'] } };
const gOf = n => n.g === 'c' ? 'm' : n.g;
const artOf = (n, c, num) => ART[gOf(n)][num][CASES.indexOf(c)];
const G_NAME = { m: 'masculine', f: 'feminine', n: 'neuter' };
const ART_DICT = { m: 'ὁ', f: 'ἡ', n: 'τό', c: 'ὁ / ἡ' };
function nounDict(n) {
  if (n.x && n.gen) return `${n.nom}, ${n.gen}, ${ART_DICT[n.g]}`;
  if (n.t === 'x') return `${n.nom}, ${decline(n).sg[3]}, ${ART_DICT[n.g]}`;
  const T = decline(n), gen = n.pl ? T.pl[3] : T.sg[3];
  const g = n.pl ? (n.g === 'm' ? 'οἱ' : n.g === 'f' ? 'αἱ' : 'τά') : ART_DICT[n.g];
  return `${n.nom}, ${gen}, ${g}`;
}
function nounCells(n, cases) {
  const T = decline(n), out = [];
  ['sg', 'pl'].forEach(num => { if (!T[num]) return; T[num].forEach((f, i) => { if (f && cases.includes(CASES[i])) out.push({ f, c: CASES[i], num }); }); });
  return out;
}
const parseLabel = (c, num) => `${CASE_NAME[c]} ${NUM_NAME[num]}`;
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
/* every case and number a set of cells covers, UK style: "nominative or vocative plural" */
function caseDesc(cells) {
  return ['sg', 'pl'].map(num => {
    const cs = CASES.filter(c => cells.some(x => x.num === num && x.c === c));
    return cs.length ? `${orList(cs.map(c => CASE_NAME[c]))} ${NUM_NAME[num]}` : '';
  }).filter(Boolean).join(', or ');
}
const declOf = n => n.t[0] === '3' ? 3 : n.t[0] === '2' ? 2 : n.t === 'x' ? 1 : (n.t === '1m' || n.t === '1ma') ? '1m' : '1f';

/* ======================= ADJECTIVES ======================= */
const ADJ = D.ADJECTIVES;
const ACACHE = new Map();
function adjForms(a) {
  if (ACACHE.has(a)) return ACACHE.get(a);
  const ref = accentOf(a.lemma), stem = a.m || stemOf(a.lemma, 2), oxy = ref.idx === ref.n - 1;
  const fE = a.f === 'h' ? NEND['1h'] : NEND['1a'];
  const mk = (ends, isF) => ends.map((e, ci) => {
    const c = CASES[ci];
    return persistent(stem + e, ref, { oxyCirc: oxy && (c === 'gen' || c === 'dat') });
  });
  const F = {
    m: { sg: mk(NEND['2m'].sg), pl: mk(NEND['2m'].pl) },
    f: { sg: mk(fE.sg, true), pl: mk(fE.pl, true) },
    n: { sg: mk(NEND['2n'].sg), pl: mk(NEND['2n'].pl) }
  };
  if (a.neut) { F.n.sg[0] = F.n.sg[1] = F.n.sg[2] = a.neut; }
  ACACHE.set(a, F);
  return F;
}
const adjDict = a => { const F = adjForms(a); const tail = (w, k) => '-' + w.normalize('NFC').slice(-k); return `${a.lemma}, ${tail(F.f.sg[0], 1)}, ${tail(F.n.sg[0], a.neut ? 1 : 2)}`; };

/* ======================= VOCABULARY ======================= */
function vocabList(topic, cfg) {
  const ts = tiers(cfg);
  if (topic === 'voc_noun') return pool(NOUNS, cfg).map(n => ({ gk: n.nom, dict: nounDict(n), en: n.en, pos: 'noun' }));
  if (topic === 'voc_verb') return pool(VERBS, cfg).map(v => ({ gk: v.lemma, dict: v.lemma, en: iForm(v.en), pos: 'verb' }));
  if (topic === 'voc_adj') return pool(ADJ, cfg).map(a => ({ gk: a.lemma, dict: adjDict(a), en: a.en, pos: 'adjective' }));
  if (topic === 'voc_gcse') return (lvIndex(cfg.level) >= lvIndex('gcse') ? D.GCSE_WORDS : []).map(r => ({ gk: r[0], dict: r[0], en: r[1], pos: r[2] }));
  if (topic === 'voc_other') return D.OTHER.filter(r => ts.includes(r[3]) && r[2] !== 'art').map(r => ({ gk: r[0], dict: r[0] + (r[4] ? ' (' + r[4] + ')' : ''), en: r[1], pos: { conj: 'conjunction', prep: 'preposition', adv: 'adverb', pron: 'pronoun', num: 'number', other: 'word' }[r[2]] }));
  return [];
}

/* ======================= QUESTIONS ======================= */
/* Q = { topic, ask, prompt, lat (true if the prompt is Greek), answer, options, explain } */
function mcq(topic, ask, prompt, lat, answer, wrongs, explain, extra) {
  const ws = uniq(wrongs.filter(w => w && w !== answer));
  const opts = shuffle([answer, ...shuffle(ws).slice(0, 3)]);
  return Object.assign({ topic, topicLabel: TOPIC[topic] ? TOPIC[topic].label : '', ask, prompt, lat, answer, options: opts, explain: explain || '' }, extra || {});
}
function vocabQuestion(cfg, topic, dir) {
  const list = vocabList(topic, cfg); const w = pick(list);
  /* overlapping meanings ("but" and "but, and") would give two right answers, so they are never wrong options */
  const senses = en => en.split(/[,;/]/).map(x => x.replace(/\(.*?\)/g, '').replace(/^\s*(I|am) /, '').trim()).filter(Boolean);
  const sameMeaning = x => x.en === w.en || senses(x.en).some(m => senses(w.en).includes(m));
  dir = dir === 'toLat' ? 'toGk' : dir === 'toEn' ? 'toEn' : dir || pick(['toEn', 'toEn', 'toGk']);
  if (dir === 'toGk') return mcq(topic, 'Which Greek word means this?', w.en, false, w.gk, list.filter(x => !sameMeaning(x)).map(x => x.gk), `${w.dict}: ${w.en}`);
  return mcq(topic, 'What does this mean?', w.gk, true, w.en, list.filter(x => !sameMeaning(x)).map(x => x.en), `${w.dict}: ${w.en}`);
}
function ppQuestion(cfg) {
  const vs = pool(VERBS, cfg, v => !v.irr && v.p && (v.f || v.a));
  const v = pick(vs), t = v.f && v.a ? pick(['fut', 'aor']) : v.f ? 'fut' : 'aor';
  const f = tenseForms(v, t)[0];
  const wrong = vs.filter(x => x !== v).map(x => (tenseForms(x, t) || [])[0]).concat([(tenseForms(v, t === 'fut' ? 'impf' : 'pres') || [])[0]]);
  return mcq('voc_pp', `What is the ${TENSE_NAME[t]} (1st person singular) of ${v.lemma}?`, v.lemma, true, f, wrong, `${v.lemma}: ${TENSE_NAME[t]} ${f}.`);
}
function enabledTenses(cfg) {
  const t = ['pres'];
  if (on(cfg, 'v_impf')) t.push('impf'); if (on(cfg, 'v_fut')) t.push('fut'); if (on(cfg, 'v_aor')) t.push('aor');
  return t;
}
const TENSE_OF_TOPIC = { v_impf: 'impf', v_fut: 'fut', v_aor: 'aor', v_pres: 'pres' };
function verbPoolFor(cfg, topic) {
  if (topic === 'v_eimi') return [VERB['εἰμί']];
  if (topic === 'v_irr') return [VERB['πάρειμι'], VERB['οἷός τ’ εἰμί']];
  const t = TENSE_OF_TOPIC[topic];
  return pool(VERBS, cfg, v => !v.irr && (!t || tenseForms(v, t)));
}
/* GCSE: present and imperfect middle/passive of regular verbs. The 2nd person
   singular present (-ει or -ῃ) is left out, as -ει looks like the active. */
const MID = { pres: ['ομαι', null, 'εται', 'ομεθα', 'εσθε', 'ονται'], impf: ['ομην', 'ου', 'ετο', 'ομεθα', 'εσθε', 'οντο'] };
function midCells(v) {
  const out = [];
  [['pres', v.p], ['impf', v.i]].forEach(([t, stem]) => { if (!stem) return; MID[t].forEach((e, p) => { if (e) out.push({ f: recessive(stem + e), p, tense: t, desc: `${PERS[p]}, ${TENSE_NAME[t]} middle/passive` }); }); });
  return out;
}
function midQuestion(cfg, topic) {
  const v = pick(pool(VERBS, cfg, x => !x.irr && x.p && x.i && !x.aorOnly && x.obj));   /* verbs that take an object, so the passive makes sense */
  const cells = midCells(v), c = pick(cells);
  const act = verbCells(v, ['pres', 'impf']).map(x => x.desc);
  return mcq(topic, `What is this form? (${v.lemma})`, c.f, true, c.desc, cells.filter(x => x.f !== c.f).map(x => x.desc).concat(act), `${c.f} is ${c.desc} of ${v.lemma}.`);
}
function verbQuestion(cfg, topic, dir) {
  const verbs = verbPoolFor(cfg, topic);
  let target;
  if (topic === 'v_eimi' || topic === 'v_irr') target = ['pres', 'impf'];
  else target = [TENSE_OF_TOPIC[topic]];
  const v = pick(verbs);
  const tenses = uniq(enabledTenses(cfg).concat(target, topic === 'v_eimi' || topic === 'v_irr' ? ['impf'] : []));
  const cells = verbCells(v, tenses);
  let targets = cells.filter(c => target.includes(c.tense)); if (!targets.length) targets = cells;
  const c = pick(targets), same = cells.filter(x => x.f === c.f);
  dir = dir === 'toLat' ? 'toGk' : dir || pick(['toEn', 'toEn', 'toGk', 'parse']);
  if (dir === 'parse') {
    /* a form can be more than one person (ἔλεγον: 1st person singular or 3rd person plural, imperfect),
       so the right answer lists every one, and the wrong answers are the full descriptions of the
       verb's other forms, using only the tenses being practised */
    const answer = personDesc(same);
    const others = uniq(cells.filter(x => x.f !== c.f).map(x => personDesc(cells.filter(y => y.f === x.f))));
    const singles = shuffle(tenses.flatMap(t => PERS.map(p => `${p}, ${TENSE_NAME[t]}`)).filter(d => !same.some(s => s.desc === d)));
    const decoys = personDecoys(same, tenses);
    /* with a two-way answer, at least two wrong answers are two-way as well; otherwise, now and then one is */
    const lead = same.length > 1 ? decoys.slice(0, 2) : rnd(2) ? decoys.slice(0, 1) : [];
    const rest = uniq(shuffle(others).concat(singles)).filter(d => d !== answer && !lead.includes(d));
    const wrong = lead.filter(d => d !== answer).concat(rest).slice(0, 3);
    const many = same.length > 1;
    return mcq(topic, `What is this form of ${v.lemma}?`, c.f, true, answer, wrong,
      many ? `${c.f} can be ${answer}: “${same.map(s => s.en).join('” or “')}”.` : `${c.f} is ${answer}: “${c.en}”.`, { long: many });
  }
  if (dir === 'toGk') {
    const wrong = cells.filter(x => x.f !== c.f && x.en !== c.en).map(x => x.f);
    return mcq(topic, `How do you say this in Greek? (${v.lemma})`, c.en, false, c.f, wrong, `“${c.en}” is ${c.f} (${c.desc}).`);
  }
  const okEn = same.map(s => s.en);
  const wrong = cells.filter(x => !okEn.includes(x.en)).map(x => x.en);
  return mcq(topic, `What does this mean? (${verbDesc(v)})`, c.f, true, c.en, wrong, `${c.f} is ${same.map(s => s.desc).join(' or ')}.`);
}
function imperativeQuestion(cfg) {
  const v = pick(pool(VERBS, cfg, x => !x.irr && x.p && x.tier < 2 || (!x.irr && x.p && tiers(cfg).includes(2))));
  const imp = imperatives(v), which = rnd(2), f = imp[which];
  const en = `${cap(enForms(v.e).base)}! (${which ? 'plural, to more than one person' : 'singular, to one person'})`;
  const pres = tenseForms(v, 'pres');
  const wrongs = [`${cap(v.e)}! (${which ? 'singular, to one person' : 'plural, to more than one person'})`, cap(enTense(v.e, 'pres', which ? 4 : 1)), cap(enTense(v.e, 'pres', which ? 5 : 2))];
  if (rnd(2)) return mcq('v_imper', `What does this mean? (${verbDesc(v)})`, f, true, en, wrongs, `${f} is the present imperative ${which ? 'plural' : 'singular'} of ${v.lemma}.`);
  return mcq('v_imper', `How do you say this in Greek? (${v.lemma})`, en, false, f, [imp[1 - which], pres[1], pres[4], pres[2], presInf(v)], `${f} is the present imperative ${which ? 'plural' : 'singular'} of ${v.lemma}.`);
}
function infinitiveQuestion(cfg) {
  const vs = pool(VERBS, cfg, v => v.p || v.irr).filter(v => !v.aorOnly);
  const v = pick(vs.concat([VERB['εἰμί']])), f = presInf(v);
  if (rnd(2)) {
    const pres = tenseForms(v, 'pres');
    const others = vs.filter(x => x !== v).map(presInf);
    return mcq('v_inf', `Which is the present infinitive of ${v.lemma}?`, v.lemma, true, f, [pres[2], pres[4], (imperatives(v) || [])[0], ...others.slice(0, 2)].filter(Boolean), `${f}: “to ${v.e}”.`);
  }
  const wrongs = [cap(enTense(v.e, 'pres', 2)), cap(enTense(v.e, 'pres', 5)), 'to ' + (pick(vs.filter(x => x !== v)) || v).e];
  return mcq('v_inf', 'What does this mean?', f, true, `to ${v.e}`, wrongs, `${f} is the present infinitive of ${v.lemma}.`, { lemma: v.lemma });
}
/* --- nouns --- */
const NOUN_TOPIC = { n1f: n => declOf(n) === '1f', n1m: n => declOf(n) === '1m', n2: n => declOf(n) === 2, n3: n => declOf(n) === 3 };
function nounPool(cfg, topic) { return pool(NOUNS, cfg, NOUN_TOPIC[topic]); }
function nounQuestion(cfg, topic, dir) {
  const n = pick(nounPool(cfg, topic));
  const cells = nounCells(n, CASES);
  const c = pick(cells.filter(x => x.c !== 'voc' || rnd(3) === 0)), same = cells.filter(x => x.f === c.f);
  dir = dir || pick(['parse', 'parse', 'toGk']);
  const allLabels = CASES.flatMap(cs => ['sg', 'pl'].map(num => parseLabel(cs, num)));
  if (dir === 'toGk' || dir === 'toLat') {
    const wrong = cells.filter(x => x.f !== c.f).map(x => x.f);
    return mcq(topic, `Give this form of ${n.nom} (${head(n.en)}):`, parseLabel(c.c, c.num), false, c.f, wrong, `${parseLabel(c.c, c.num)} of ${n.nom}: ${c.f}.`);
  }
  const okL = same.map(s => parseLabel(s.c, s.num)), answer = caseDesc(same);
  /* wrong answers: the full descriptions of this noun's other forms, then single labels it cannot be */
  const wrongs = uniq(cells.filter(x => x.f !== c.f).map(x => caseDesc(cells.filter(y => y.f === x.f))));
  return mcq(topic, `What case and number is this? (${nounDict(n)})`, c.f, true, answer, wrongs.length >= 3 ? wrongs : wrongs.concat(shuffle(allLabels.filter(l => !okL.includes(l)))), `${c.f} ${same.length > 1 ? 'can be' : 'is'} ${answer}.`);
}
function articleQuestion(cfg) {
  const n = pick(pool(NOUNS, cfg, x => !x.proper));
  const cells = nounCells(n, ['nom', 'acc', 'gen', 'dat']);
  const c = pick(cells);
  const a = artOf(n, c.c, c.num);
  /* a form can be more than one case (χώρας: genitive singular or accusative plural), so any matching article is right */
  const same = cells.filter(x => x.f === c.f), okA = uniq(same.map(x => artOf(n, x.c, x.num)));
  const all = uniq(['m', 'f', 'n'].flatMap(g => ['sg', 'pl'].flatMap(num => ART[g][num].filter(Boolean))));
  const wrong = all.filter(x => !okA.includes(x));
  const every = nounCells(n, CASES).filter(x => x.f === c.f), d = caseDesc(every);
  const why = okA.length > 1 ? `${c.f} can be ${d}, so the article can be ${orList(okA)}.` : every.length > 1 ? `${a} ${c.f}: ${c.f} can be ${d}.` : `${a} ${c.f}: ${d}.`;
  return mcq('art', `Which form of the article goes with this noun? (${nounDict(n)})`, c.f, true, a, wrong, why);
}
/* --- adjectives --- */
function adjQuestion(cfg) {
  const a = pick(pool(ADJ, cfg)), n = pick(pool(NOUNS, cfg, x => !x.proper && x.g !== 'c'));
  const F = adjForms(a), cells = nounCells(n, ['nom', 'acc', 'gen', 'dat']), c = pick(cells);
  const g = gOf(n), right = F[g][c.num][CASES.indexOf(c.c)];
  const wrong = uniq(['m', 'f', 'n'].flatMap(G => ['sg', 'pl'].flatMap(num => F[G][num]))).filter(x => x !== right);
  const ph = sentenceOf([artOf(n, c.c, c.num), '…', c.f]);
  return mcq('adj', `Which form of ${a.lemma} (${head(a.en)}) fits the gap?`, ph, true, right, wrong,
    `${n.nom} is ${G_NAME[g]}, and ${c.f} is ${parseLabel(c.c, c.num)}, so the adjective is ${right}.`);
}
function compQuestion(cfg) {
  const a = pick(pool(ADJ, cfg, x => x.cmp).concat(ADJ.filter(x => x.cmp && x.tier < 2)));
  const which = rnd(3), f = which === 0 ? a.lemma : a.cmp[which - 1], en = which === 0 ? head(a.en) : a.en2[which - 1];
  /* a Greek comparative can also mean "rather / too …" and a superlative "very …", so those are part of the right answer, never wrong options */
  const P = x => x.enC || head(x.en);   /* the meaning the comparison English is built on (δεινός: terrible) */
  const forms = x => [head(x.en), `${x.en2[0]}, rather ${P(x)}`, `${x.en2[1]}, very ${P(x)}`];
  const right = forms(a)[which];
  const others = shuffle(ADJ.filter(x => x.cmp && x !== a)).slice(0, 3).map(x => forms(x)[which]);
  if (rnd(2)) return mcq('comp', 'What does this mean?', f, true, right, forms(a).filter(o => o !== right).concat(others), `${a.lemma}, ${a.cmp[0]}, ${a.cmp[1]}: ${head(a.en)}, ${a.en2[0]}, ${a.en2[1]}.`);
  const deg = ['positive', 'comparative', 'superlative'][which];
  return mcq('comp', `Is this the positive, comparative or superlative of ${a.lemma}?`, f, true, deg, ['positive', 'comparative', 'superlative'].filter(d => d !== deg), `${f} is the ${deg}: “${right}”.`);
}
function pronQuestion(cfg) {
  const key = pick(['ego', 'su', 'autos', 'autos']), P = D.PRONOUNS[key];
  const out = [];
  if (P.sg) ['sg', 'pl'].forEach(num => P[num].forEach((f, i) => { if (f) out.push({ f, c: CASES[i], num, en: P.en[num][i] }); }));
  else ['m', 'f', 'n'].forEach(g => ['sg', 'pl'].forEach(num => P[g][num].forEach((f, i) => { if (f) out.push({ f, c: CASES[i], num, g }); })));
  const c = pick(out), same = out.filter(x => x.f === c.f);
  if (key === 'autos') {
    const label = f => joinParses(out.filter(x => x.f === f).map(x => [parseLabel(x.c, x.num), x.g]));
    const ans = label(c.f);
    const wrong = uniq(out.filter(x => x.f !== c.f).map(x => label(x.f))).filter(l => l !== ans);
    return mcq('pron', 'What case, number and gender is this form of αὐτός?', c.f, true, ans, wrong, `${c.f}: ${ans}.`);
  }
  return mcq('pron', 'What does this pronoun mean?', c.f, true, c.en, uniq(out.map(x => x.en)).filter(e => e !== c.en).concat(D.PRONOUNS[key === 'ego' ? 'su' : 'ego'].en.sg.filter(Boolean)), `${c.f} is ${parseLabel(c.c, c.num)} of ${P.label}.`);
}
function tisQuestion() {
  const Q = [['τίς;', 'who?'], ['τί;', 'what?'], ['τίνα;', 'whom?'], ['τίνος;', 'whose? (of whom?)'], ['τίνι;', 'to whom?'], ['τίνες;', 'who? (pl.)'],
    ['τις', 'someone, a certain'], ['τι', 'something'], ['τινά', 'someone (acc.), a certain'], ['τινός', 'of someone'], ['τινί', 'to someone'], ['τινές', 'some people']];
  const [f, en] = pick(Q);
  return mcq('tis', 'What does this mean?', f, true, en, Q.filter(q => q[1] !== en).map(q => q[1]), `${f}: ${en}. With an accent, τίς asks a question; without one, τις is the enclitic “someone, a certain”.`);
}
/* "genitive singular, masculine or neuter"; "nominative or accusative, any gender": one short label for several parses */
function joinParses(list) {   /* list of [caseLabel, gender] */
  const byCase = new Map(); list.forEach(([c, g]) => { if (!byCase.has(c)) byCase.set(c, []); if (!byCase.get(c).includes(g)) byCase.get(c).push(g); });
  const byG = new Map(); byCase.forEach((gs, c) => { const k = ['m', 'f', 'n'].filter(g => gs.includes(g)).join(''); if (!byG.has(k)) byG.set(k, []); byG.get(k).push(c); });
  return [...byG].map(([k, cs]) => `${orList(cs)}, ${k.length === 3 ? 'any gender' : orList([...k].map(g => G_NAME[g]))}`).join('; or ');
}
function numQuestion() {
  const k = pick(Object.keys(D.NUMBERS)), N = D.NUMBERS[k], g = pick(['m', 'f', 'n']), ci = rnd(4), f = N[g][ci];
  const CN = ['nominative', 'accusative', 'genitive', 'dative'];
  if (rnd(2)) return mcq('num', 'What does this number mean?', f, true, N.en, Object.values(D.NUMBERS).map(x => x.en).filter(e => e !== N.en).concat(['four', 'first']), `${f} is a form of ${N.m[0]} (${N.en}).`);
  const okP = ['m', 'f', 'n'].flatMap(G => N[G].map((x, i) => x === f ? [CN[i], G] : null)).filter(Boolean);
  const ans = joinParses(okP);
  const parsesOf = x => ['m', 'f', 'n'].flatMap(H => N[H].map((y, j) => y === x ? [CN[j], H] : null)).filter(Boolean);
  let wrong = uniq(['m', 'f', 'n'].flatMap(G => N[G]).filter(x => x !== f).map(x => joinParses(parsesOf(x)))).filter(l => l !== ans);
  if (wrong.length < 3) wrong = wrong.concat(['nominative, masculine', 'genitive, feminine', 'dative, neuter', 'accusative, feminine'].filter(l => !okP.some(([c, g]) => l === `${c}, ${G_NAME[g]}`)));
  return mcq('num', `Which form of ${N.m[0]} is this?`, f, true, ans, wrong, `${f}: ${ans}.`);
}
/* --- prepositions --- */
function prepPhrase(cfg) {
  const preps = D.PREPS.filter(p => tiers(cfg).includes(p[3]) || p[3] < 2 && tiers(cfg).some(t => t >= p[3]));
  for (let i = 0; i < 30; i++) {
    const [pr, cs, en, , kinds] = pick(preps);
    const ns = pool(NOUNS, cfg, n => !n.proper && (kinds === 'x' ? !n.p : !n.k || [...n.k].some(k => kinds.includes(k))));
    if (!ns.length) continue;
    const n = pick(ns), num = n.pl ? 'pl' : n.sg ? 'sg' : pick(['sg', 'sg', 'pl']);
    const f = decline(n)[num][CASES.indexOf(cs)].replace('(ν)', '');
    return { pr, cs, en, n, num, f, gk: sentenceOf([pr, artOf(n, cs, num), f]), english: `${en} the ${enNoun(n, num)}` };
  }
  return null;
}
function prepQuestion(cfg) {
  const P = prepPhrase(cfg); if (!P) return null;
  if (rnd(2)) {
    const wrongs = D.PREPS.filter(p => p[2] !== P.en).map(p => `${p[2]} the ${enNoun(P.n, P.num)}`);
    return mcq('prep', 'What does this mean?', P.gk, true, P.english, wrongs, `${P.pr} + ${CASE_NAME[P.cs]}: “${P.en}”.`);
  }
  const ok = CASE_NAME[P.cs];
  return mcq('prep', `Which case follows ${P.pr} when it means “${P.en}”?`, P.pr, true, ok, ['accusative', 'genitive', 'dative'].filter(c => c !== ok), `${P.gk}: ${P.english}.`);
}

/* ======================= SENTENCES ======================= */
const the = w => `the ${w}`;
const personNouns = cfg => pool(NOUNS, cfg, n => n.p && n.g !== 'n' && !n.proper);
const numFor = n => n.pl ? 'pl' : n.sg ? 'sg' : pick(['sg', 'sg', 'pl']);
const nf = (n, c, num) => decline(n)[num][CASES.indexOf(c)];
const vf = (v, t, p) => tenseForms(v, t)[p];
/* ---------- serious or silly sentences ----------
   cfg.sense: 'serious' (the default: every sentence makes sense), 'silly'
   (grammatically correct, but the object, and sometimes the subject, make
   nonsense, so pupils must read the endings rather than guess from sense)
   or 'both' (each sentence is one or the other at random).
   The kinds of noun each verb and adjective suits are in greek-data.js. */
const SENSES = [['serious', 'Serious', 'grammatically correct and sensible, such as “the herald announces the victory”'],
  ['silly', 'Silly', 'grammatically correct but nonsense, such as “the herald announces the house”: good for practising endings, because sense cannot help'],
  ['both', 'Both', 'a mixture of serious and silly sentences']];
const senseOf = cfg => cfg && (cfg.sense === 'silly' || cfg.sense === 'both') ? cfg.sense : 'serious';
const sillyNow = cfg => { const s = senseOf(cfg); return s === 'silly' || (s === 'both' && rnd(2) === 0); };
const fits = (V, O) => !!(V.obj && O.k && [...O.k].some(k => V.obj.includes(k)) && !(V.no || []).includes(O.nom));
const clashes = (V, O) => !fits(V, O) && V.meh !== '*' && !(O.k && [...O.k].some(k => (V.meh || '').includes(k)));
const adjFits = (a, n) => !!a.fit && (a.fit[0] === '=' ? a.fit.slice(1).split(',').includes(n.nom) : !!(n.k && [...n.k].some(k => a.fit.includes(k))));
/* a verb and an object that make sense together, or (silly) that do not */
function verbAndObject(verbs, objs, silly) {
  for (const V of shuffle(verbs)) { const ok = objs.filter(o => silly ? clashes(V, o) : fits(V, o)); if (ok.length) return { V, O: pick(ok) }; }
  return { V: pick(verbs), O: pick(objs) };
}
function pickAdj(cfg, n, silly) {
  const p = pool(ADJ, cfg, a => a.fit && !['ἄλλος', 'μόνος', 'δεύτερος', 'πρῶτος', 'μέγιστος', 'ὀλίγος'].includes(a.lemma) && (silly || !n || adjFits(a, n)));
  return p.length ? pick(p) : null;
}
/* noun phrase with the article and perhaps an adjective in between: ὁ σοφὸς δοῦλος */
function np(n, c, num, a) {
  const words = [artOf(n, c, num)];
  if (a) words.push(adjForms(a)[gOf(n)][num][CASES.indexOf(c)]);
  words.push(nf(n, c, num));
  return { words, en: the((a ? head(a.en) + ' ' : '') + enNoun(n, num)) };
}
function nounAlts(n, num, adjEn) {
  const a = adjEn ? adjEn + ' ' : '', out = [];
  if (!n.pl && !n.sg) out.push(the(a + enNoun(n, num === 'sg' ? 'pl' : 'sg')));
  out.push('of ' + the(a + enNoun(n, num)), 'to ' + the(a + enNoun(n, num)));
  return out;
}
function verbAlts(V, tense, p, cfg) {
  const out = [];
  enabledTenses(cfg).filter(t => t !== tense && tenseForms(V, t)).forEach(t => out.push(enTense(V.e, t, p, '')));
  out.push(enTense(V.e, tense, p === 2 ? 5 : 2, ''), `to ${V.e}`);
  return uniq(out.map(s => s.trim()));
}
function svoParams(cfg) {
  const tenses = enabledTenses(cfg);
  const silly = sillyNow(cfg);
  const verbs = pool(VERBS, cfg, v => !v.irr && v.obj && v.p);
  /* a silly sentence sometimes has a thing as its subject; never a neuter one, whose nominative and accusative look the same */
  const things = pool(NOUNS, cfg, n => !n.p && !n.proper && gOf(n) !== 'n' && !(n.k || '').includes('a'));
  const S = silly && things.length && rnd(3) === 0 ? pick(things) : pick(personNouns(cfg));
  const { V, O } = verbAndObject(verbs, pool(NOUNS, cfg, n => n !== S && !n.proper), silly);
  const tense = pick(tenses.filter(t => tenseForms(V, t)));
  const sn = numFor(S), on2 = numFor(O);
  let adj = null, adjA = null;
  if (on(cfg, 'adj') && rnd(2)) { adj = rnd(2) ? 'S' : 'O'; adjA = pickAdj(cfg, adj === 'S' ? S : O, silly); if (!adjA) adj = null; }
  return { S, O, V, sn, on: on2, tense, order: rnd(3), adj, adjA, silly };
}
function svoRender(cfg, P) {
  const { S, O, V } = P;
  const s = np(S, 'nom', P.sn, P.adj === 'S' ? P.adjA : null), o = np(O, 'acc', P.on, P.adj === 'O' ? P.adjA : null);
  const p = P.sn === 'pl' ? 5 : 2;
  const verb = vf(V, P.tense, p), vEn = enTense(V.e, P.tense, p, '').trim();
  const parts = [['s', s.words], ['o', o.words], ['v', [verb]]];
  const orders = [['s', 'o', 'v'], ['s', 'v', 'o'], ['o', 'v', 's']];
  const seq = orders[P.order].map(k => parts.find(x => x[0] === k));
  const flat = seq.flatMap(x => x[1]);
  const g = gravify(nuFix(flat.concat(['.']))).slice(0, flat.length);
  /* split the graved words back into chunks */
  let k = 0; const chunkText = seq.map(([key, ws]) => { const t = g.slice(k, k + ws.length).join(' '); k += ws.length; return [key, t]; });
  const greek = g.join(' ') + '.';
  const ch = {
    s: { en: s.en, role: 'subject', hint: `nominative ${NUM_NAME[P.sn]}, so it is the subject`, alts: nounAlts(S, P.sn, P.adj === 'S' && head(P.adjA.en)) },
    o: { en: o.en, role: 'object', hint: `accusative ${NUM_NAME[P.on]}, so it is the object`, alts: nounAlts(O, P.on, P.adj === 'O' && head(P.adjA.en)) },
    v: { en: vEn, role: 'verb', hint: `${tenseForms(V, P.tense)[p]}: ${PERS[p]}, ${TENSE_NAME[P.tense]} of ${V.lemma} (${head(iForm(V.en))})`, alts: verbAlts(V, P.tense, p, cfg) }
  };
  return { latin: greek, greek, english: cap(`${s.en} ${vEn} ${o.en}.`),
    chunks: chunkText.map(([key, t]) => Object.assign({ lat: t, gk: t }, ch[key], { hint: `${t}: ${ch[key].hint}` })) };
}
function svoSentence(cfg) {
  const P = svoParams(cfg);
  const r = svoRender(cfg, P);
  const variants = [];
  const tweak = f => { const Q = Object.assign({}, P); f(Q); try { const x = svoRender(cfg, Q); if (x.english !== r.english) variants.push(x.english); } catch (e) {} };
  if (P.O.p && P.O.g !== 'n') tweak(Q => { [Q.S, Q.O] = [Q.O, Q.S]; [Q.sn, Q.on] = [Q.on, Q.sn]; if (Q.adj) Q.adj = Q.adj === 'S' ? 'O' : 'S'; });
  if (P.adj) tweak(Q => { Q.adj = Q.adj === 'S' ? 'O' : 'S'; });
  if (!P.S.pl && !P.S.sg) tweak(Q => { Q.sn = Q.sn === 'sg' ? 'pl' : 'sg'; });
  if (!P.O.pl && !P.O.sg) tweak(Q => { Q.on = Q.on === 'sg' ? 'pl' : 'sg'; });
  enabledTenses(cfg).filter(t => t !== P.tense && tenseForms(P.V, t)).forEach(t => tweak(Q => { Q.tense = t; }));
  /* a swapped meaning in English, even when the object cannot be a subject */
  variants.push(cap(`${r.chunks.find(c => c.role === 'object').en} ${enTense(P.V.e, P.tense, P.on === 'pl' ? 5 : 2, '').trim()} ${r.chunks.find(c => c.role === 'subject').en}.`));
  r.wrong = uniq(variants).filter(w => w !== r.english);
  r.silly = P.silly;
  return r;
}
/* commands: ὦ δοῦλε, λῦε τὸν ἵππον. */
function impSentence(cfg) {
  const silly = sillyNow(cfg);
  const S = pick(personNouns(cfg).filter(n => decline(n).sg || decline(n).pl));
  const num = S.pl ? 'pl' : S.sg ? 'sg' : pick(['sg', 'pl']);
  const { V, O } = verbAndObject(pool(VERBS, cfg, v => !v.irr && v.obj && v.p), pool(NOUNS, cfg, n => n !== S && !n.proper), silly), on2 = numFor(O);
  const voc = nf(S, 'voc', num), imp = imperatives(V)[num === 'pl' ? 1 : 0];
  const o = np(O, 'acc', on2);
  const greek = `ὦ ${voc}, ${sentenceOf([imp].concat(o.words))}.`;
  const sEn = cap(enNoun(S, num)), english = `${sEn}, ${V.e} ${o.en}!`;
  const wrong = [`The ${enNoun(S, num)} ${enTense(V.e, 'pres', num === 'pl' ? 5 : 2, '')} ${o.en}.`, `${sEn}, ${V.e} ${nounAlts(O, on2)[0]}!`, `${cap(o.en)}, ${V.e} the ${enNoun(S, num)}!`, `${sEn}, you ${enForms(V.e).past} ${o.en}.`];
  return { greek, latin: greek, english, wrong: uniq(wrong.filter(w => w !== english)), silly,
    chunks: [{ lat: `ὦ ${voc},`, gk: `ὦ ${voc},`, en: `${sEn},`, role: 'vocative', hint: `ὦ + vocative ${NUM_NAME[num]}: someone is being spoken to`, alts: [`the ${enNoun(S, num)}`, `of the ${enNoun(S, num)}`, `${cap(enNoun(S, num === 'sg' ? 'pl' : 'sg'))},`] },
      { lat: imp, gk: imp, en: `${V.e}!`, role: 'verb', hint: `${imp}: present imperative ${NUM_NAME[num]} of ${V.lemma}`, alts: [enTense(V.e, 'pres', 2, 'he'), enTense(V.e, 'pres', 5, 'they'), `to ${V.e}`] },
      { lat: sentenceOf(o.words), gk: sentenceOf(o.words), en: o.en, role: 'object', hint: `accusative ${NUM_NAME[on2]}: the object`, alts: nounAlts(O, on2) }] };
}
/* dative of possession: ἔστι τῷ δεσπότῃ ἵππος. */
function dposSentence(cfg) {
  const P = pick(personNouns(cfg)), pn = numFor(P);
  const things = pool(NOUNS, cfg, n => n !== P && !n.proper && (n.k === 'a' || n.k === 't' || ['οἰκία', 'ἀγρός', 'βίβλος', 'ἐπιστολή', 'ὄνομα'].includes(n.nom)));
  const T = pick(things), tn = T.pl ? 'pl' : T.sg ? 'sg' : pick(['sg', 'pl']);
  const neutPl = T.g === 'n' && tn === 'pl';
  const verb = tn === 'pl' && !neutPl ? 'εἰσί' : 'ἔστι';
  const dat = [artOf(P, 'dat', pn), nf(P, 'dat', pn)];
  const thing = nf(T, 'nom', tn);
  const greek = sentenceOf([verb].concat(dat, [thing, '.'])).replace(/ \.$/, '.');
  const owner = the(enNoun(P, pn)), has = pn === 'pl' ? 'have' : 'has';
  const a = tn === 'pl' ? enNoun(T, 'pl') : (T.sg ? enNoun(T, 'sg') : (/^[aeiou]/.test(enNoun(T, 'sg')) ? 'an ' : 'a ') + enNoun(T, 'sg'));
  const english = cap(`${owner} ${has} ${a}.`);
  const wrong = [cap(`${a} ${tn === 'pl' ? 'have' : 'has'} ${owner}.`), cap(`${a} ${tn === 'pl' ? 'are' : 'is'} given to ${owner}.`), cap(`${owner} ${pn === 'pl' ? 'are' : 'is'} ${a}.`), cap(`${owner} ${pn === 'pl' ? 'give' : 'gives'} ${a}.`)];
  return { greek, latin: greek, english, wrong: uniq(wrong.filter(w => w !== english)),
    chunks: [{ lat: gravify([verb, 'x'])[0], gk: verb, en: tn === 'pl' && !neutPl ? 'there are' : 'there is', role: 'verb', hint: `${verb}: “there ${tn === 'pl' && !neutPl ? 'are' : 'is'}”; with a dative it means “has”`, alts: ['he is', 'they were', 'to be'] },
      { lat: sentenceOf(dat), gk: sentenceOf(dat), en: `to ${owner}`, role: 'dative', hint: `dative ${NUM_NAME[pn]}: the owner (dative of possession)`, alts: [owner, `of ${owner}`, `from ${owner}`] },
      { lat: thing, gk: thing, en: a, role: 'subject', hint: `nominative ${NUM_NAME[tn]}: the thing owned`, alts: [the(enNoun(T, tn)), `of ${the(enNoun(T, tn))}`, enNoun(T, tn === 'sg' ? 'pl' : 'sg')] }],
    note: 'Literally “there is to the … a …”, i.e. the … has a …' };
}
/* infinitives: ὁ δεσπότης κελεύει τὸν δοῦλον λύειν τὸν ἵππον. */
function infSentence(cfg) {
  const kind = pick(['ethelo', 'keleuo', 'hoios']);
  const S = pick(personNouns(cfg)), sn = numFor(S), p = sn === 'pl' ? 5 : 2;
  const silly = sillyNow(cfg);
  const { V, O } = verbAndObject(pool(VERBS, cfg, v => !v.irr && v.obj && v.p), pool(NOUNS, cfg, n => n !== S && !n.proper), silly), on2 = numFor(O);
  const s = np(S, 'nom', sn), o = np(O, 'acc', on2), inf = presInf(V);
  const tense = pick(enabledTenses(cfg).filter(t => t !== 'fut'));
  let main, mainEn, extra = [], extraEn = '', who = null;
  if (kind === 'ethelo') { main = vf(VERB['ἐθέλω'], tense, p); mainEn = enTense('wish', tense, p, '').trim(); }
  else if (kind === 'hoios') { main = (sn === 'pl' ? 'οἷοί τ’ ' : 'οἷός τ’ ') + D.IRREG.hoios[tense === 'pres' ? 'pres' : 'impf'][p].split('τ’ ')[1].split(' / ').pop().replace('(ν)', ''); mainEn = tense === 'pres' ? (sn === 'pl' ? 'are able' : 'is able') : (sn === 'pl' ? 'were able' : 'was able'); }
  else {
    main = vf(VERB['κελεύω'], tense, p); mainEn = enTense('order', tense, p, '').trim();
    who = pick(personNouns(cfg).filter(n => n !== S && n !== O)); const wn = numFor(who);
    const w = np(who, 'acc', wn); extra = w.words; extraEn = w.en;
  }
  const words = s.words.concat([main], extra, [inf], o.words);
  const greek = sentenceOf(words) + '.';
  const english = cap(`${s.en} ${mainEn} ${extraEn ? extraEn + ' ' : ''}to ${V.e} ${o.en}.`);
  const wrong = [cap(`${s.en} ${mainEn} ${extraEn ? extraEn + ' ' : ''}to ${V.e} ${nounAlts(O, on2)[0]}.`), cap(`${s.en} ${enTense(V.e, tense === 'impf' ? 'impf' : 'pres', p, '').trim()} ${o.en}.`),
    extraEn ? cap(`${extraEn} ${tense === 'pres' ? (/^the .*s$/.test(extraEn) ? 'order' : 'orders') : 'ordered'} ${s.en} to ${V.e} ${o.en}.`) : cap(`${o.en} ${mainEn} to ${V.e} ${s.en}.`)];
  const chunks = [{ lat: sentenceOf(s.words), gk: '', en: s.en, role: 'subject', hint: `nominative ${NUM_NAME[sn]}: the subject`, alts: nounAlts(S, sn) },
    { lat: main, gk: '', en: mainEn, role: 'verb', hint: `${main}: ${kind === 'hoios' ? 'οἷός τ’ εἰμί, “I am able”' : PERS[p] + ', ' + TENSE_NAME[tense]}`, alts: [enTense(kind === 'keleuo' ? 'order' : 'wish', 'fut', p, '').trim(), 'to ' + (kind === 'keleuo' ? 'order' : 'wish'), enTense(kind === 'keleuo' ? 'order' : 'wish', tense, p === 2 ? 5 : 2, '').trim()] }];
  if (extra.length) chunks.push({ lat: sentenceOf(extra), gk: '', en: extraEn, role: 'object', hint: 'accusative: the person given the order', alts: nounAlts(who, numFor(who)) });
  chunks.push({ lat: inf, gk: '', en: `to ${V.e}`, role: 'infinitive', hint: `${inf}: present infinitive of ${V.lemma}`, alts: [enTense(V.e, 'pres', 2, 'he').trim(), enTense(V.e, 'pres', 5, 'they').trim(), V.e + '!'] },
    { lat: sentenceOf(o.words), gk: '', en: o.en, role: 'object', hint: `accusative ${NUM_NAME[on2]}: the object of ${inf}`, alts: nounAlts(O, on2) });
  return { greek, latin: greek, english, wrong: uniq(wrong.filter(w => w !== english)), chunks, silly };
}
/* comparison: ὁ δοῦλος σοφώτερός ἐστι τοῦ δεσπότου. / … σοφώτερός ἐστιν ἢ ὁ δεσπότης. */
function compSentence(cfg) {
  const ps = personNouns(cfg).filter(n => !n.pl);
  const A = pick(ps), Bs = ps.filter(n => n !== A && enNoun(n, 'sg') !== enNoun(A, 'sg')), B = pick(Bs);
  const a = pick(ADJ.filter(x => x.cmp && x.lemma !== 'μακρός')), deg = a.cmp[0];
  const F = adjForms({ lemma: deg, f: 'a' }), g = gOf(A), cf = F[g].sg[0];
  const ac = accentOf(cf), proparox = ac.n - ac.idx === 3;
  /* proparoxytone + enclitic: extra accent on the ultima (σοφώτερός ἐστι); paroxytone: the enclitic keeps its accent (σοφωτέρα ἐστίν) */
  const accented = proparox ? addSecond(cf) : cf;
  const useH = rnd(2);
  const subjW = [artOf(A, 'nom', 'sg'), nf(A, 'nom', 'sg')];
  const tailW = useH ? ['ἢ', artOf(B, 'nom', 'sg'), nf(B, 'nom', 'sg')] : [artOf(B, 'gen', 'sg'), nf(B, 'gen', 'sg')];
  /* after a proparoxytone the enclitic loses its accent; after a paroxytone it keeps it */
  const estW = proparox ? 'ἐστι(ν)' : 'ἐστί(ν)';
  const all = gravify(nuFix(subjW.concat([accented, estW], tailW, ['.'])));
  const take = (a, b) => all.slice(a, b).join(' ');
  const subj = take(0, 2), verbBit = take(2, 4), tail = take(4, all.length - 1);
  const greek = `${subj} ${verbBit} ${tail}.`;
  const enA = the(enNoun(A, 'sg')), enB = the(enNoun(B, 'sg'));
  const english = cap(`${enA} is ${a.en2[0]} than ${enB}.`);
  const wrong = [cap(`${enB} is ${a.en2[0]} than ${enA}.`), cap(`${enA} is ${a.en2[1]} of the ${enNoun(B, 'pl')}.`), cap(`${enA} is as ${head(a.en)} as ${enB}.`), cap(`${enA} of ${enB} is ${head(a.en)}.`)];
  return { greek, latin: greek, english, wrong: uniq(wrong),
    chunks: [{ lat: subj, gk: '', en: enA, role: 'subject', hint: 'nominative: the subject', alts: [`of ${enA}`, `to ${enA}`, enB] },
      { lat: verbBit, gk: '', en: `is ${a.en2[0]}`, role: 'verb', hint: `${cf}: comparative of ${a.lemma} (${head(a.en)})`, alts: [`is ${a.en2[1]}`, `is ${head(a.en)}`, `was ${head(a.en)}`] },
      { lat: tail, gk: '', en: `than ${enB}`, role: 'comparison', hint: useH ? 'ἤ + the same case: “than”' : 'genitive of comparison: “than”', alts: [enB, `of ${enB}`, `and ${enB}`] }] };
}
function addSecond(w) { const N = nuclei(units(w)); const us = units(w); const u = us[N[N.length - 1].at]; const br = (u[1].match(/[̓̔]/g) || []).join(''); u[1] = br + ACUTE + u[1].replace(/[̓̔]/g, ''); return join(us).normalize('NFC'); }
/* expressions of time */
const TIME = [
  ['τρεῖς ἡμέρας', 'for three days', 'accusative: how long'], ['δύο ἡμέρας', 'for two days', 'accusative: how long'], ['μίαν ἡμέραν', 'for one day', 'accusative: how long'],
  ['τρεῖς νύκτας', 'for three nights', 'accusative: how long'], ['δύο νύκτας', 'for two nights', 'accusative: how long'], ['πέντε ἡμέρας', 'for five days', 'accusative: how long'],
  ['τῇ πρώτῃ ἡμέρᾳ', 'on the first day', 'dative: at what time'], ['τῇ δευτέρᾳ ἡμέρᾳ', 'on the second day', 'dative: at what time'], ['τῇ τρίτῃ ἡμέρᾳ', 'on the third day', 'dative: at what time'],
  ['τῇ αὐτῇ ἡμέρᾳ', 'on the same day', 'dative: at what time'], ['τῇ αὐτῇ νυκτί', 'on the same night', 'dative: at what time'], ['τῇ πρώτῃ νυκτί', 'on the first night', 'dative: at what time'],
  ['νυκτός', 'by night', 'genitive: within what time'], ['ἡμέρας', 'by day', 'genitive: within what time'], ['τῆς νυκτός', 'during the night', 'genitive: within what time'],
  ['τριῶν ἡμερῶν', 'within three days', 'genitive: within what time'], ['δυοῖν ἡμερῶν', 'within two days', 'genitive: within what time']
];
function timeQuestion() {
  const [gk, en, why] = pick(TIME);
  if (rnd(3)) return mcq('s_time', 'What does this mean?', gk, true, en, TIME.filter(t => t[1] !== en).map(t => t[1]), `${gk}: ${en} (${why}).`);
  const kinds = ['accusative: how long', 'dative: at what time', 'genitive: within what time'];
  return mcq('s_time', 'Which case is used here, and why?', gk, true, why, kinds.filter(k => k !== why).concat(['nominative: the subject']), `${gk}: ${en}.`);
}

const SENT = { s_svo: svoSentence, s_imp: impSentence, s_dpos: dposSentence, s_inf: infSentence, s_comp: compSentence };
function sentenceQuestion(cfg, topic) {
  if (topic === 's_time') return timeQuestion();
  const s = SENT[topic](cfg);
  return mcq(topic, 'Which is the best translation?', s.greek, true, s.english, s.wrong, `${s.greek} = ${s.english}${s.note ? ' (' + s.note + ')' : ''}`, { long: true });
}

/* ======================= DISPATCH ======================= */
const GEN = {
  voc_noun: vocabQuestion, voc_verb: vocabQuestion, voc_adj: vocabQuestion, voc_other: vocabQuestion, voc_pp: ppQuestion, voc_gcse: vocabQuestion, v_mid: midQuestion,
  v_pres: verbQuestion, v_eimi: verbQuestion, v_fut: verbQuestion, v_impf: verbQuestion, v_aor: verbQuestion, v_irr: verbQuestion,
  v_imper: imperativeQuestion, v_inf: infinitiveQuestion,
  art: articleQuestion, n1f: nounQuestion, n1m: nounQuestion, n2: nounQuestion, n3: nounQuestion,
  adj: adjQuestion, comp: compQuestion, pron: pronQuestion, tis: tisQuestion, num: numQuestion, prep: prepQuestion,
  s_svo: sentenceQuestion, s_imp: sentenceQuestion, s_dpos: sentenceQuestion, s_inf: sentenceQuestion, s_comp: sentenceQuestion, s_time: sentenceQuestion
};
/* More grammar points from other files (shared/grammar-kinds.js): they go at the end of the
   list, so the standards of the grammar points above keep their names. extra: true = not
   switched on by default, so the games play as before until a teacher or pupil chooses them. */
function addTopics(list, gens) {
  list.forEach(t => { if (TOPIC[t.id]) return; TOPICS.push(t); TOPIC[t.id] = t; });
  Object.assign(GEN, gens || {});
}
/* opts: { topic, dir: 'toEn' | 'toLat' (to Greek) | 'parse', noSentences: true, shortOnly: true } */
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
  if (opts.noSentences || opts.shortOnly) topics = topics.filter(t => !t.startsWith('s_') || (t === 's_time' && !opts.noSentences));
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
function questions(cfg, n, opts) {
  const out = [], seen = new Set();
  for (let i = 0; out.length < n && i < n * 8; i++) { const q = question(cfg, opts); const k = q.prompt + '|' + q.answer; if (!seen.has(k)) { seen.add(k); out.push(q); } }
  return out;
}

/* ======================= QUESTIONS OF ONE KIND (Grammar Grave Robbers) ======================= */
/* Some games promise a particular kind of question ("What does it mean?", "What form is it?").
   Not every generator honours opts.dir, so these helpers check what each question actually asks.
   kinds: 'meaning' (Greek → English), 'form' (parse a Greek form), 'latin' (choose the right Greek). */
function kindOf(q) {
  const a = q.ask || '';
  if (/come from/.test(a)) return 'other';
  if (q.lat === false) return 'latin';
  if (/^(What does this|Which is the best translation)/.test(a)) return 'meaning';
  if (/^(What is this form|What case|Which case|Is this the positive)/.test(a) || /^Which form of .* is this\?/.test(a)) return 'form';
  if (/fits the gap|goes with this noun|1st person singular\) of|^Which is the present infinitive/.test(a)) return 'latin';
  return 'other';
}
/* what a noun form means in English, case by case */
const CASE_EN = { nom: e => `the ${e} (subject)`, voc: e => `O ${e}!`, acc: e => `the ${e} (object)`, gen: e => `of the ${e}`, dat: e => `to / for the ${e}` };
function nounMeaningQuestion(cfg, topic) {
  const n = pick(nounPool(cfg, topic));
  const cells = nounCells(n, CASES), c = pick(cells.filter(x => x.c !== 'voc' || rnd(3) === 0));
  const meanings = f => uniq(cells.filter(x => x.f === f).map(x => CASE_EN[x.c](enNoun(n, x.num)))).join(', or ');
  const answer = meanings(c.f);
  const wrong = uniq(cells.filter(x => x.f !== c.f).map(x => meanings(x.f))).filter(w => w !== answer);
  return mcq(topic, `What does this mean? (${nounDict(n)})`, c.f, true, answer, wrong, `${c.f}: ${answer}.`);
}
/* one question of the given kind from the topics switched on, or null if they cannot make that kind */
function questionOfKind(cfg, kind) {
  const dir = { meaning: 'toEn', form: 'parse', latin: 'toLat' }[kind];
  const topics = cfg.topics.filter(t => GEN[t] && !t.startsWith('s_'));
  if (!topics.length) return null;
  for (let tries = 0; tries < 80; tries++) {
    const topic = pick(topics);
    try {
      const q = kind === 'meaning' && NOUN_TOPIC[topic] ? nounMeaningQuestion(cfg, topic) : GEN[topic](cfg, topic, dir);
      if (q && q.options.length >= 2 && q.options.includes(q.answer) && kindOf(q) === kind) return q;
    } catch (e) { /* try another */ }
  }
  return null;
}

/* ======================= SORT ROUNDS (Whack-a-Mole) ======================= */
function sortRound(cfg, size) {
  size = size || 24;
  const kinds = [], tenses = enabledTenses(cfg);
  const verbTopics = cfg.topics.some(t => TENSE_OF_TOPIC[t]);
  const nounTopics = cfg.topics.filter(t => NOUN_TOPIC[t]);
  if (cfg.topics.some(t => t.startsWith('voc_'))) kinds.push('pos');
  if (verbTopics) { kinds.push('person', 'number'); if (tenses.length > 1) kinds.push('tense', 'tense'); }
  if (nounTopics.length) kinds.push('case', 'case', 'nnum');
  if (on(cfg, 'art')) kinds.push('art');
  if (!kinds.length) kinds.push('pos');
  const kind = pick(kinds), items = [];
  const add = (text, good, why) => { if (!items.some(i => i.text === text)) items.push({ text, good, why }); };
  if (kind === 'pos') {
    const groups = [['noun', 'voc_noun'], ['verb', 'voc_verb'], ['adjective', 'voc_adj']].map(([n, t]) => [n, vocabList(t, cfg)]).filter(g => g[1].length);
    const target = pick(groups);
    for (let i = 0; i < size * 3 && items.length < size; i++) {
      const g = rnd(3) === 0 ? target : pick(groups), w = pick(g[1]);
      add(w.gk, g === target, `${w.gk} (${head(w.en)}) is ${/^[aeiou]/.test(g[0]) ? 'an' : 'a'} ${g[0]}.`);
    }
    return { label: `Hit every ${target[0]}`, items };
  }
  if (['person', 'number', 'tense'].includes(kind)) {
    const verbs = pool(VERBS, cfg, v => !v.irr && v.p);
    let test, label;
    if (kind === 'person') { const p = rnd(6); test = c => c.p === p; label = `Hit every ${PERS[p]}`; }
    if (kind === 'number') { const pl = rnd(2); test = c => (c.p >= 3) === !!pl; label = `Hit every ${pl ? 'plural' : 'singular'} verb`; }
    if (kind === 'tense') { const t = pick(tenses); test = c => c.tense === t; label = `Hit every verb in the ${TENSE_NAME[t]} tense`; }
    for (let i = 0; i < size * 4 && items.length < size; i++) {
      const v = pick(verbs), cells = verbCells(v, tenses);
      const want = rnd(3) === 0, cands = cells.filter(c => test(c) === want);
      if (!cands.length) continue;
      const c = pick(cands), same = cells.filter(x => x.f === c.f);
      add(c.f, same.some(test), `${c.f} (${v.lemma}): ${same.map(s => s.desc).join(' or ')}.`);
    }
    return { label, items };
  }
  if (kind === 'art') {
    const g = pick(['m', 'f', 'n']);
    const label = `Hit every noun that is ${G_NAME[g]}`;
    const ns = pool(NOUNS, cfg, n => !n.proper && n.g !== 'c');
    for (let i = 0; i < size * 4 && items.length < size; i++) { const n = pick(ns), want = rnd(3) === 0; if ((gOf(n) === g) !== want) continue; add(n.nom, gOf(n) === g, `${nounDict(n)}: ${G_NAME[gOf(n)]}.`); }
    return { label, items };
  }
  const ns = uniq(nounTopics.flatMap(t => nounPool(cfg, t)));
  let test, label;
  if (kind === 'nnum') { const pl = rnd(2); test = c => (c.num === 'pl') === !!pl; label = `Hit every ${pl ? 'plural' : 'singular'} noun`; }
  else { const cs = pick(['nom', 'acc', 'gen', 'dat', 'gen', 'dat', 'voc']); test = c => c.c === cs; label = `Hit every ${CASE_NAME[cs]}`; }
  for (let i = 0; i < size * 4 && items.length < size; i++) {
    const n = pick(ns), cells = nounCells(n, CASES), want = rnd(3) === 0, cands = cells.filter(c => test(c) === want);
    if (!cands.length) continue;
    const c = pick(cands), same = cells.filter(x => x.f === c.f);
    add(c.f, same.some(test), `${c.f} (${n.nom}, ${head(n.en)}): ${caseDesc(same)}.`);
  }
  return { label, items };
}

/* ======================= PARADIGM TABLES (Dice, Battleships) ======================= */
function verbTable(cfg, minCols) {
  const tenses = enabledTenses(cfg);
  const verbs = pool(VERBS, cfg, v => !v.irr && v.p);
  const cols = [];
  const v0 = pick(verbs.filter(v => tenses.every(t => tenseForms(v, t))).concat(tenses.length === 1 ? verbs : []));
  if (v0 && tenses.length >= minCols) tenses.forEach(t => cols.push([v0, t]));
  else { const vs = shuffle(verbs).filter(v => tenses.some(t => tenseForms(v, t))); for (const v of vs) { tenses.forEach(t => { if (tenseForms(v, t) && cols.length < Math.max(minCols, 4)) cols.push([v, t]); }); if (cols.length >= Math.max(minCols, 4)) break; } }
  const cells = [0, 1, 2, 3, 4, 5].map(p => cols.map(([v, t]) => {
    const f = tenseForms(v, t)[p];
    return { f, desc: `${PERS[p]}, ${TENSE_NAME[t]} of ${v.lemma}`, en: enTense(v.e, t, p), faces: [verbDesc(v), PERS[p], TENSE_NAME[t]] };
  }));
  const sameVerb = cols.every(c => c[0] === cols[0][0]);
  return { kind: 'verb', title: sameVerb ? verbDesc(cols[0][0]) : 'Verbs', rows: PERS.map(p => p.replace(' person ', ' ').replace('singular', 'sg.').replace('plural', 'pl.')),
    cols: cols.map(([v, t]) => (sameVerb ? '' : v.lemma + ': ') + TENSE_NAME[t]), cells };
}
function nounTable(cfg, minCols) {
  const ts = cfg.topics.filter(t => NOUN_TOPIC[t]);
  const ns = shuffle(uniq((ts.length ? ts : ['n1f', 'n2']).flatMap(t => nounPool(cfg, t))).filter(n => !n.pl && !n.sg)).slice(0, Math.max(2, Math.ceil(minCols / 2)));
  const cols = []; ns.forEach(n => ['sg', 'pl'].forEach(num => cols.push([n, num])));
  const rowsC = CASES;
  const cells = rowsC.map(cs => cols.map(([n, num]) => {
    const f = decline(n)[num][CASES.indexOf(cs)];
    return { f, desc: `${n.nom}, ${parseLabel(cs, num)}`, en: enNoun(n, num), faces: [`${n.nom} (${head(n.en)})`, CASE_NAME[cs], NUM_NAME[num]] };
  }));
  return { kind: 'noun', title: 'Nouns', rows: rowsC.map(c => CASE_NAME[c]), cols: cols.map(([n, num]) => `${n.nom} ${num === 'sg' ? 'sg.' : 'pl.'}`), cells };
}
const canVerbTable = cfg => cfg.topics.some(t => TENSE_OF_TOPIC[t]);
const canNounTable = cfg => cfg.topics.some(t => NOUN_TOPIC[t]);
function paradigm(cfg, opts) {
  opts = opts || {};
  const minCols = opts.minCols || 4, can = [];
  if (opts.kind !== 'noun' && canVerbTable(cfg)) can.push('verb');
  if (opts.kind !== 'verb' && canNounTable(cfg)) can.push('noun');
  if (!can.length) return opts.kind === 'noun' ? nounTable({ level: cfg.level, topics: ['n1f', 'n2'].concat(cfg.topics) }, minCols) : verbTable({ level: cfg.level, topics: ['v_pres'].concat(cfg.topics) }, minCols);
  return pick(can) === 'verb' ? verbTable(cfg, minCols) : nounTable(cfg, minCols);
}

/* ======================= SENTENCES IN CHUNKS (Unseen Builder) ======================= */
function sentence(cfg) {
  const st = cfg.topics.filter(t => SENT[t]);
  let s, topic;
  for (let i = 0; i < 20 && !s; i++) { topic = st.length ? pick(st) : 's_svo'; try { s = SENT[topic](cfg); } catch (e) { if (i === 19) throw e; } }
  s.topic = topic;
  s.chunks.forEach(ch => {
    const others = s.chunks.filter(c => c !== ch && c.role !== ch.role).map(c => c.en);
    const near = (ch.alts || []).slice();
    const pool2 = uniq([...shuffle(near), ...shuffle(others)]).filter(x => x && x !== ch.en);
    ch.options = shuffle([ch.en, ...pool2.slice(0, 3)]);
  });
  return s;
}

/* ======================= FIVE LETTERS (Wordle) ======================= */
let DICT = null;
const plain = w => bare(w).replace(/\s/g, '');
function dictionary() {
  if (DICT) return DICT;
  const s = new Set(), addw = w => { if (!w) return; String(w).split(/[ ,/]+/).forEach(x => { const p = plain(x); if (p) s.add(p); }); };
  NOUNS.forEach(n => { const T = decline(n); (T.sg || []).forEach(addw); (T.pl || []).forEach(addw); });
  VERBS.forEach(v => { ['pres', 'impf', 'fut', 'aor'].forEach(t => (tenseForms(v, t) || []).forEach(addw)); (imperatives(v) || []).forEach(addw); addw(presInf(v)); });
  ADJ.forEach(a => { const F = adjForms(a); ['m', 'f', 'n'].forEach(g => ['sg', 'pl'].forEach(n => F[g][n].forEach(addw))); });
  D.OTHER.forEach(r => addw(r[0]));
  Object.values(ART).forEach(g => Object.values(g).forEach(a => a.forEach(addw)));
  Object.values(D.PRONOUNS).forEach(P => ['sg', 'pl'].forEach(n => { if (P[n]) P[n].forEach(addw); ['m', 'f', 'n'].forEach(g => P[g] && P[g][n] && P[g][n].forEach(addw)); }));
  D.NAMES.forEach(r => addw(r[0]));
  DICT = s; return s;
}
function wordleWords(cfg, len) {
  len = len || 5;
  const out = [];
  /* vocabulary in groups (grammar-kinds.js: voc_n1, voc_v3, voc_adj3…) uses the whole list of its part of speech here */
  const base = t => /^voc_n\d/.test(t) ? 'voc_noun' : /^voc_v(\d|dep)/.test(t) ? 'voc_verb' : /^voc_adj\d/.test(t) ? 'voc_adj' : t;
  const vocTopics = uniq(cfg.topics.filter(t => t.startsWith('voc_') && t !== 'voc_pp').map(base));
  (vocTopics.length ? vocTopics : ['voc_noun', 'voc_verb', 'voc_adj']).forEach(t => vocabList(t, cfg).forEach(w => {
    const p = plain(w.gk.split(',')[0]); if ([...p].length === len && /^[α-ω]+$/.test(p)) out.push({ word: p, shown: w.gk.split(',')[0], clue: `${w.dict}: ${w.en}` }); }));
  const seen = new Set();
  return out.filter(w => !seen.has(w.word) && seen.add(w.word));
}

/* ======================= DERIVATIVES ======================= */
function derivativePool(cfg) {
  const known = new Map();
  ['voc_noun', 'voc_verb', 'voc_adj', 'voc_other'].forEach(t => vocabList(t, cfg).forEach(w => known.set(w.gk, w)));
  return D.DERIVATIVES.filter(d => known.has(d.gk)).map(d => Object.assign({ meaning: head(known.get(d.gk).en), dict: known.get(d.gk).dict, lat: d.gk }, d));
}
function derivativeQuestion(cfg) {
  const P = derivativePool(cfg), d = pick(P), word = pick(d.words);
  if (rnd(2)) {
    const wrongs = P.filter(x => x !== d && !x.words.includes(word)).flatMap(x => x.words).filter(w => !d.words.includes(w));
    return mcq('deriv', `Which English word comes from ${d.gk} (${d.meaning})?`, d.gk, true, word, shuffle(wrongs), `${word} comes from ${d.gk}, “${d.meaning}”.`);
  }
  /* a word made from two roots (aqueduct: aqua and duco) never offers the other root as a wrong answer */
  const also = (root.Deriv && root.Deriv.COMPOUNDS && root.Deriv.COMPOUNDS[String(word).toLowerCase()]) || [];
  const wrongs = P.filter(x => !x.words.includes(word) && !also.includes(x.gk)).map(x => x.gk);
  return mcq('deriv', `Which Greek word does “${word}” come from?`, word, false, d.gk, wrongs, `${word} comes from ${d.gk}, “${d.meaning}”.`, { meaningOf: Object.fromEntries(P.map(x => [x.gk, x.meaning])) });
}

root.LC = { LEVELS, ALL_LEVELS, levelsFor, topicsFor, LEVEL, TOPICS, TOPIC, defaultTopics, extensionTopics, lvIndex, question, questions, sortRound, paradigm, sentence, dictionary, wordleWords,
  derivativeQuestion, derivativePool, enabledTenses, decline, verbCells, adjForms, D, rnd, pick, shuffle, uniq, cap };
root.GK = { recessive, persistent, accentOf, putAccent, accentAt, gravify, sentenceOf, noAccents, bare, bareH, ALPHABET, transliterate, latinish, greekNumeral, olympiad, greekDate,
  tenseForms, imperatives, presInf, decline, nounDict, adjForms, adjDict, ART, CASES, CASE_NAME, VERBS, NOUNS, ADJ, vocabList, tiers, enTense, timeQuestion };
root.LC.addTopics = addTopics; root.LC.questionOfKind = questionOfKind; root.LC.kindOf = kindOf;
/* the sentence setting: [value, label, description] */
root.LC.SENSES = SENSES; root.LC.senseOf = senseOf; root.LC.fits = fits; root.LC.clashes = clashes; root.LC.adjFits = adjFits;
})(typeof window !== 'undefined' ? window : globalThis);
