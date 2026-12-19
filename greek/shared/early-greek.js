/* =====================================================================
   EARLY GREEK: simple grammar points for the first weeks of Level 1.
     - the alphabet: letter names and sounds
     - transliteration both ways, and English spellings of Greek names
     - spelling rules: breathings, movable ν, σ and ς, iota subscript,
       diphthongs, Greek punctuation
     - verb endings on their own (present, future, imperfect) with λύω
     - noun endings on their own, declension by declension
     - the article on its own, and the article with 2nd declension
       masculine nouns
     - vocabulary by part of speech (2nd declension masculine nouns,
       conjunctions, prepositions, adverbs...)

   They are added to the question maker (LC.question), so every Greek game
   that uses the grammar-point settings (Oh No!, Lost Kit, Quiz Board,
   Pandora's Jar, Chariot Race, the Teacher's Desk...) can ask them.
   Like grammar-kinds.js, they are not switched on by default (extra: true),
   so the games play as before until a teacher or pupil chooses them.

   Load after greek-data.js, greek-core.js and ui.js (and after
   ../../shared/grammar-kinds.js where a page has it):
     <script src="../shared/early-greek.js"></script>

   Transliteration conventions (as asked for by the teacher):
     κ is written c as standard, but k is also right;
     φ is written ph, but f is also accepted in typed answers;
     the usual English spelling of a name (Apollo) and the literal one
     (Apollon) are both right. η and ω may be written ē and ō, or e and o.
   GK.translitAccept(greekWord) gives the list of right English answers;
   GK.translitOK(typed, greekWord) checks a typed answer.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, GK = root.GK;
if (!LC || !GK || !LC.addTopics) return;
const D = LC.D, pick = LC.pick, shuffle = LC.shuffle, uniq = a => [...new Set(a)];
const NFD = s => String(s).normalize('NFD'), NFC = s => String(s).normalize('NFC');
const aN = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
function mcq(topic, ask, prompt, lat, answer, wrongs, explain, extra) {
  const ws = uniq(wrongs.filter(w => w && w !== answer));
  const opts = shuffle([answer].concat(shuffle(ws).slice(0, 3)));
  return Object.assign({ topic, topicLabel: LC.TOPIC[topic] ? LC.TOPIC[topic].label : '', ask, prompt, lat, answer, options: opts, explain: explain || '' }, extra || {});
}
const PERS = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
const PRON = ['I', 'you (sg.)', 'he, she, it', 'we', 'you (pl.)', 'they'];
const CASES = GK.CASES, CASE_NAME = GK.CASE_NAME, NUM_NAME = { sg: 'singular', pl: 'plural' };
const GEN_NAME = { m: 'masculine', f: 'feminine', n: 'neuter' };

/* ======================= words to practise on ======================= */
/* the Level 1 words in the chosen word lists, as plain headwords */
function headwords(cfg) {
  const ts = GK.tiers(cfg);
  const ok = w => ts.includes(w.tier) || (w.tier <= 1 && !ts.some(t => t <= 1));
  return uniq([].concat(
    GK.NOUNS.filter(ok).map(n => n.nom),
    GK.VERBS.filter(ok).map(v => v.lemma),
    GK.ADJ.filter(ok).map(a => a.lemma),
    D.OTHER.filter(r => ts.includes(r[3]) && r[2] !== 'art').map(r => r[0].split(',')[0].trim())
  ).filter(w => /^[Ͱ-Ͽἀ-῿]+$/.test(w)));
}
const NAMES = D.NAMES || [];
const ENGLISH_NAMES = D.ENGLISH_NAMES || {};
const meaningOf = w => {
  const n = GK.NOUNS.find(x => x.nom === w); if (n) return n.en.split(',')[0];
  const v = GK.VERBS.find(x => x.lemma === w); if (v) return 'I ' + v.en.split(',')[0];
  const a = GK.ADJ.find(x => x.lemma === w); if (a) return a.en.split(',')[0];
  const o = D.OTHER.find(r => r[0].split(',')[0].trim() === w); if (o) return o[1].split(',')[0];
  const nm = NAMES.find(r => r[0] === w); if (nm) return aN(nm[2]);
  return '';
};

/* ======================= transliteration ======================= */
/* κ is c as standard (k is fine too) */
const cForm = s => s.replace(/k/g, 'c').replace(/K/g, 'C');
const stdEn = w => cForm(GK.transliterate(w));
const longEn = w => cForm(GK.transliterate(w, true));
/* every right English answer for a Greek word: literal (with k or c) and the usual English spelling of a name */
function translitAccept(w) {
  const lit = GK.transliterate(w), nm = NAMES.find(r => r[0] === w);
  const fam = nm ? nm[1] : '';
  return uniq([cForm(lit), lit, GK.transliterate(w, true), fam].concat(ENGLISH_NAMES[fam] || []).filter(Boolean));
}
/* f is accepted for φ (ph), as well as everything GK.latinish allows (c/k, ch/kh, y/u, -us/-os, ae/ai, ē/e) */
const lat = s => GK.latinish(String(s).toLowerCase().replace(/f/g, 'ph'));
const translitOK = (typed, w) => translitAccept(w).map(lat).includes(lat(typed));

/* wrong answers: the classic slips (η read as n, ν as v, a missed rough breathing...) */
const LOOK = { 'η': 'n', 'ν': 'v', 'ρ': 'p', 'χ': 'x', 'ω': 'w', 'γ': 'y', 'υ': 'v' };
const SOUND = { 'θ': 't', 'φ': 'p', 'χ': 'k', 'ψ': 'p', 'ζ': 's', 'ξ': 'z', 'η': 'a', 'ω': 'u' };
const PH = 'ϙ';
function slip(w, letter, fake) {
  const d = NFD(w), i = d.toLowerCase().indexOf(letter);
  if (i < 0) return null;
  const up = d[i] !== d[i].toLowerCase();
  const out = GK.transliterate(NFC(d.slice(0, i) + (up ? 'Ϙ' : PH) + d.slice(i + 1)));
  return cForm(out.replace(PH, fake).replace('Ϙ', fake.charAt(0).toUpperCase() + fake.slice(1)));
}
function withBreathing(w, kind) {
  const d = NFD(w).replace(/[̓̔]/g, m => kind === 'rough' ? '̔' : kind === 'smooth' ? '̓' : '');
  return NFC(d);
}
const breathOf = w => { const m = NFD(w).match(/[̓̔]/); return m ? (m[0] === '̔' ? 'rough' : 'smooth') : null; };
function wrongEn(w) {
  const right = stdEn(w), out = [];
  Object.keys(LOOK).forEach(l => out.push(slip(w, l, LOOK[l])));
  Object.keys(SOUND).forEach(l => out.push(slip(w, l, SOUND[l])));
  const b = breathOf(w);
  if (b === 'rough' && !/^[ρΡ]/.test(NFD(w))) out.push(cForm(GK.transliterate(withBreathing(w, 'smooth'))));
  if (b === 'smooth') out.push(cForm(GK.transliterate(withBreathing(w, 'rough'))));
  if (/ng/.test(right) && /γ[γκξχ]/.test(NFD(w))) out.push(right.replace('ng', 'gg'), right.replace('nc', 'gc'));
  const ok = translitAccept(w).map(lat);
  return uniq(out.filter(x => x && /^[A-Za-z]+$/.test(x) && !ok.includes(lat(x))));
}
/* Greek spellings that are nearly right (for English to Greek) */
const SWAP = { 'ε': 'η', 'η': 'ε', 'ο': 'ω', 'ω': 'ο', 'τ': 'θ', 'θ': 'τ', 'π': 'φ', 'φ': 'π', 'κ': 'χ', 'χ': 'κ', 'ι': 'υ', 'υ': 'ι' };
function wrongGk(w) {
  const d = NFD(w), out = [];
  const units = d.match(/\P{M}\p{M}*/gu) || [];
  units.forEach((u, i) => {
    const b = u[0].toLowerCase(), up = u[0] !== b;
    if (!SWAP[b] || /ͅ/.test(u) || (/͂/.test(u) && /[εο]/.test(SWAP[b]))) return;
    const s = up ? SWAP[b].toUpperCase() : SWAP[b];
    out.push(NFC(units.slice(0, i).join('') + s + u.slice(1) + units.slice(i + 1).join('')));
  });
  const br = breathOf(w);
  if (br && !/^[ρΡυΥ]/.test(d)) out.push(withBreathing(w, br === 'rough' ? 'smooth' : 'rough'));
  if (/ς$/.test(w)) out.push(w.replace(/ς$/, 'σ'));
  if (/γγ/.test(w)) out.push(w.replace('γγ', 'νγ'));
  const key = x => GK.bareH(x) + (/σ$/.test(x) ? '!' : '');
  return uniq(out.filter(x => key(x) !== key(w)));
}
function trWord(cfg, names) {
  const vocab = headwords(cfg), nm = NAMES.map(r => r[0]);
  if (names === true) return pick(nm);
  if (names === false) return pick(vocab);
  return Math.random() < 0.5 ? pick(nm) : pick(vocab);
}
function trToEnQ(cfg, topic) {
  for (let i = 0; i < 20; i++) {
    const w = trWord(cfg), wr = wrongEn(w);
    if (wr.length < 2) continue;
    const m = meaningOf(w), nm = NAMES.find(r => r[0] === w);
    const fam = nm && ENGLISH_NAMES[nm[1]] ? ` In English it is usually spelt ${ENGLISH_NAMES[nm[1]][0]}.` : '';
    return mcq(topic, 'How is this written in English letters?', w, true, stdEn(w), wr,
      `${w} = ${stdEn(w)}${m ? ' (' + m + ')' : ''}.${fam}`, { typed: { lang: 'en', accept: translitAccept(w) } });
  }
  return null;
}
function trToGkQ(cfg, topic) {
  for (let i = 0; i < 20; i++) {
    const w = trWord(cfg), wr = wrongGk(w);
    if (wr.length < 2) continue;
    const m = meaningOf(w);
    return mcq(topic, 'Which is this, written in Greek letters?', longEn(w) + (m ? ` (${m})` : ''), false, w, wr,
      `${longEn(w)} = ${w}. ē is η, ō is ω, and an h at the start is a rough breathing.`, { typed: { lang: 'gk', accept: [w] } });
  }
  return null;
}
/* the usual English spelling of a Greek name (Ἀπόλλων: Apollo) */
function trNamesQ(cfg, topic) {
  const list = NAMES.filter(r => ENGLISH_NAMES[r[1]]);
  const r = pick(list), eng = ENGLISH_NAMES[r[1]][0];
  const same = list.filter(x => x !== r && x[2] === r[2]), other = list.filter(x => x !== r && x[2] !== r[2]);
  if (Math.random() < 0.6) {
    const wrongs = shuffle(same).concat(shuffle(other)).map(x => ENGLISH_NAMES[x[1]][0]);
    return mcq(topic, 'Who or what is this? Choose the usual English spelling.', r[0], true, eng, wrongs.slice(0, 6),
      `${r[0]} is ${r[1]} written letter by letter, and ${eng} in the usual English spelling (${aN(r[2])}).`);
  }
  const wrongs = shuffle(same).concat(shuffle(other)).map(x => x[0]);
  return mcq(topic, `Which Greek name is ${eng}?`, `${eng} (${aN(r[2])})`, false, r[0], wrongs.slice(0, 6),
    `${eng} is ${r[0]} (${r[1]} letter by letter).`);
}

/* ======================= the alphabet ======================= */
const A = GK.ALPHABET;
/* the answers are plain letters, so that a note in brackets never marks out the right one;
   the note goes in the explanation instead */
const EN_OF = { 'κ': 'c', 'υ': 'y', 'η': 'ē', 'ω': 'ō', 'ε': 'e', 'ο': 'o' };
const EN_NOTE = { 'κ': ' (k is right too)', 'υ': ' (u after α, ε and ο)', 'η': ' (long e)', 'ω': ' (long o)', 'ε': ' (short e)', 'ο': ' (short o)' };
const enOf = l => EN_OF[l.c] || l.tr;
const enNote = l => enOf(l) + (EN_NOTE[l.c] || '');
function abcNameQ(cfg, topic) {
  const l = pick(A), others = shuffle(A.filter(x => x !== l));
  const kind = pick(['name', 'name', 'which', 'which', 'case']);
  const caps = Math.random() < 0.3;
  if (kind === 'name') return mcq(topic, 'What is this letter called?', caps ? l.C : l.c, true, l.name, others.map(x => x.name), `${l.C} ${l.c} is ${l.name}.`);
  if (kind === 'which') return mcq(topic, `Which letter is ${l.name}?`, l.name, false, caps ? l.C : l.c, others.map(x => caps ? x.C : x.c), `${l.name} is ${l.C} ${l.c}.`);
  const up = Math.random() < 0.5;
  return mcq(topic, up ? 'Which is the capital of this letter?' : 'Which is the small letter for this capital?', up ? l.c : l.C, true, up ? l.C : l.c,
    others.map(x => up ? x.C : x.c), `${l.name}: capital ${l.C}, small ${l.c}.`);
}
const FAKE = { 'η': 'n', 'ν': 'v', 'ρ': 'p', 'χ': 'x', 'ω': 'w', 'γ': 'y', 'υ': 'v', 'ι': 'l', 'σ': 'o', 'ζ': 's', 'ψ': 'w' };
function abcSoundQ(cfg, topic) {
  const l = pick(A), others = shuffle(A.filter(x => x !== l));
  const kind = pick(['en', 'en', 'which', 'say', 'look']);
  if (kind === 'look') {
    const k = pick(Object.keys(FAKE)), lk = A.find(x => x.c === k);
    return mcq(topic, 'This letter looks like an English one. Which English letter does it really stand for?', k, true, enOf(lk),
      [FAKE[k]].concat(others.filter(x => x !== lk).map(enOf)), `${k} is ${lk.name}, written ${enNote(lk)} in English. It is not ${FAKE[k]}!`);
  }
  if (kind === 'en') return mcq(topic, 'How is this letter written in English letters?', Math.random() < 0.3 ? l.C : l.c, true, enOf(l),
    others.filter(x => x.tr !== l.tr).map(enOf), `${l.c} (${l.name}) is written ${enNote(l)}: ${l.sound}.`);
  if (kind === 'say') return mcq(topic, 'Which letter makes this sound?', l.sound, false, l.c, others.map(x => x.c), `${l.c} (${l.name}): ${l.sound}.`);
  /* English letters to Greek: ignore the letters written the same way (ε/η both e, ο/ω both o) */
  const tr = l.tr.replace('ē', 'e').replace('ō', 'o');
  const p = { 'e': 'e (short)', 'o': 'o (short)' }[tr] || (l.tr === 'ē' ? 'ē (long e)' : l.tr === 'ō' ? 'ō (long o)' : l.c === 'κ' ? 'c or k' : l.c === 'υ' ? 'y' : l.tr);
  return mcq(topic, 'Which Greek letter is written like this in English?', p, false, l.c, others.map(x => x.c), `${p} is ${l.c} (${l.name}).`);
}

/* ======================= spelling rules ======================= */
const isVowelStart = w => /^[αεηιουωΑΕΗΙΟΥΩρΡ]/.test(NFD(w));
const DIPH = ['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ου', 'ηυ'];
/* move the breathing from the second vowel of a diphthong to the first */
function onFirstVowel(w) {
  const d = NFD(w), units = d.match(/\P{M}\p{M}*/gu) || [];
  if (units.length < 2 || !DIPH.includes((units[0][0] + units[1][0]).toLowerCase())) return null;
  const br = (units[1].match(/[̓̔]/) || [''])[0]; if (!br) return null;
  units[1] = units[1].replace(br, ''); units[0] = units[0][0] + br + units[0].slice(1);
  return NFC(units.join(''));
}
const BREATH_FACTS = [
  ['Which words need a breathing?', 'every word that starts with a vowel, a diphthong or ρ', ['every word that starts with a consonant', 'only names of people and places', 'only words with an accent']],
  ['What sound does a rough breathing ( ῾ ) add?', 'h', ['no sound at all', 'a long vowel', 'an s at the end']],
  ['What sound does a smooth breathing ( ᾿ ) add?', 'no sound at all', ['h', 'a long vowel', 'a double letter']],
  ['A word that starts with ρ always has…', 'a rough breathing', ['a smooth breathing', 'no breathing', 'a capital letter'], 'In English it is written rh: ῥήτωρ, rhetor.'],
  ['A word that starts with υ always has…', 'a rough breathing', ['a smooth breathing', 'no breathing', 'an accent'], 'In English it is written hy: ὕδωρ gives hydro-.'],
  ['When a word starts with a diphthong (αι, ει, οι, ου, αυ, ευ), where does the breathing go?', 'on the second vowel: οἰκία', ['on the first vowel: ὀικία', 'between the two vowels', 'at the end of the word']],
  ['Where does the breathing go on a capital letter?', 'in front of it, at the top', ['on top of it, in the middle', 'after it, at the top', 'underneath it'], 'For example Ἀ.']
];
function breathQ(cfg, topic) {
  const k = pick(['fix', 'fix', 'fix', 'which', 'fact']);
  if (k === 'fact') { const [q, a, w, more] = pick(BREATH_FACTS); return mcq(topic, q, 'Breathings', false, a, w, `${q} ${a[0].toUpperCase() + a.slice(1)}.${more ? ' ' + more : ''}`, { long: true }); }
  const words = headwords(cfg).concat(NAMES.map(r => r[0])).filter(isVowelStart);
  if (k === 'which') {
    const rough = words.filter(w => breathOf(w) === 'rough' && !/^[ρΡ]/.test(NFD(w))), smooth = words.filter(w => breathOf(w) === 'smooth');
    const r = pick(rough);
    return mcq(topic, 'Which of these words starts with an h sound in English?', 'Look at the breathings', false, r, shuffle(smooth).slice(0, 3),
      `${r} has a rough breathing ( ῾ ), so it starts with h: ${stdEn(r)}.`);
  }
  const w = pick(words), b = breathOf(w);
  const wrongs = [withBreathing(w, b === 'rough' ? 'smooth' : 'rough'), withBreathing(w, null), onFirstVowel(w)].filter(x => x && x !== w);
  const m = meaningOf(w);
  const why = /^[ρΡ]/.test(NFD(w)) ? 'Every word starting with ρ has a rough breathing.' : /^[υΥ]/.test(NFD(w)) ? 'Every word starting with υ has a rough breathing.'
    : b === 'rough' ? `It has a rough breathing, so it starts with h in English: ${stdEn(w)}.` : `It has a smooth breathing, so there is no h: ${stdEn(w)}.`;
  const dip = onFirstVowel(w) ? ' The breathing sits on the second vowel of the diphthong.' : '';
  const hint = m && Math.random() < 0.5 ? `the word for “${m}”` : `in English letters: ${stdEn(w)}`;
  return mcq(topic, 'Which has the right breathing?', hint, false, w, wrongs, `${w}. ${why}${dip}`);
}
/* movable ν: before a vowel or at the end of a sentence (house style, as in the generated sentences) */
const NU_SUBJ = [['οἱ δοῦλοι', 'the slaves'], ['οἱ ἄνθρωποι', 'the men'], ['οἱ θεοί', 'the gods'], ['οἱ ἰατροί', 'the doctors'], ['οἱ Ἀθηναῖοι', 'the Athenians'], ['οἱ ἀδελφοί', 'the brothers']];
const NU_VOWEL = ['ἐν τῇ ἀγορᾷ', 'ἐν τῇ οἰκίᾳ', 'ἐκ τῆς οἰκίας', 'εἰς τὴν ἀγοράν', 'ἀπὸ τοῦ ποταμοῦ', 'ἐν τῷ ἀγρῷ', 'ἀεί'];
const NU_CONS = ['πρὸς τὴν οἰκίαν', 'διὰ τὸν πόλεμον', 'νῦν', 'τοὺς ἵππους', 'τοὺς δούλους', 'καὶ φεύγουσιν', 'πρὸς τὸν ποταμόν'];
const NU_FACTS = [
  ['When does a word like λύουσι(ν) add its ν?', 'before a word starting with a vowel, or at the end of a sentence', ['before a word starting with a consonant, or in the middle of a sentence', 'only in questions, so that the question is clear', 'only after a plural subject, to show it is plural']],
  ['Why is the movable ν there?', 'so that two vowel sounds do not run into each other', ['to show that the word is plural', 'to show that the word is a verb', 'to make the word mean the opposite']],
  ['What is the movable ν also called?', 'nu ephelkystikon', ['the iota subscript', 'the rough breathing', 'the final sigma'], 'It is also called the paragogic ν.']
];
function nuQ(cfg, topic) {
  const k = pick(['phrase', 'phrase', 'phrase', 'which', 'fact']);
  const regular = GK.VERBS.filter(v => v.p && !v.irr && v.tier === 0);
  if (k === 'fact') { const [q, a, w, more] = pick(NU_FACTS); return mcq(topic, q, 'Movable ν', false, a, w, `${q} ${a[0].toUpperCase() + a.slice(1)}.${more ? ' ' + more : ''}`, { long: true }); }
  if (k === 'which') {
    const v = pick(regular), F = GK.tenseForms(v, 'pres');
    const nuForms = [[F[5].replace('(ν)', ''), `${F[5].replace('(ν)', '')}(ν), the 3rd person plural of ${v.lemma}`], ['ἐστί', 'ἐστί(ν), “he, she, it is”'], ['εἰσί', 'εἰσί(ν), “they are”']];
    const [right, why] = Math.random() < 0.7 ? nuForms[0] : pick(nuForms.slice(1));
    return mcq(topic, 'Which of these can take a movable ν?', 'Movable ν', false, right, F.slice(0, 5), `${why}, can take a movable ν. The other forms cannot.`);
  }
  const v = pick(regular), F = GK.tenseForms(v, 'pres'), base = F[5].replace('(ν)', '');
  const [sGk, sEn] = pick(NU_SUBJ), where = pick(['v', 'v', 'c', 'c', 'end']);
  const next = where === 'v' ? pick(NU_VOWEL) : where === 'c' ? pick(NU_CONS) : '';
  const s = (form, nx) => GK.sentenceOf([sGk].concat([form], nx ? nx.split(' ') : [])) + (nx ? '' : '.');
  const right = s(where === 'c' ? base : base + 'ν', next), wrong = s(where === 'c' ? base + 'ν' : base, next);
  const why = where === 'v' ? `${next.split(' ')[0]} starts with a vowel, so ${base} adds ν.` : where === 'c' ? `${next.split(' ')[0]} starts with a consonant, so ${base} does not need its ν.` : 'At the end of a sentence, the ν is added.';
  return mcq(topic, `Which is written correctly? (${sEn} ${GK.enTense(v.e, 'pres', 5, '')}…)`, 'Movable ν', false, right, [wrong], why, { long: true });
}
const SPELL_FACTS = [
  ['What does ; mean at the end of a Greek sentence?', 'it is a question mark (?)', ['it is a semicolon (;)', 'it is a full stop (.)', 'it is an exclamation mark (!)']],
  ['What does a raised dot · mean in Greek?', 'a colon or semicolon (: or ;)', ['a question mark (?)', 'a full stop (.)', 'a comma (,)']],
  ['Which Greek mark is a question mark?', ';', ['?', '·', ',']],
  ['Which letters can have an iota subscript under them?', 'α, η and ω', ['ε and ο', 'every vowel', 'only ι']],
  ['Is an iota subscript said aloud?', 'no: it is written but not said', ['yes: it is said like ι', 'yes: it makes an h sound', 'only at the end of a word']],
  ['How do you say γγ (as in ἄγγελος)?', 'ng', ['gg', 'gn', 'y'], 'ἄγγελος is said angelos.'],
  ['How do you say γκ?', 'nk', ['gk', 'ck', 'gy']],
  ['Which words start with a capital letter in Greek?', 'names of people and places', ['the first word of every sentence', 'every noun', 'every verb'], 'The first word of a paragraph can have one too.'],
  ['Where is ς (final sigma) used?', 'at the end of a word', ['at the start of a word', 'in the middle of a word', 'only in names']],
  ['Which of these is a diphthong (two vowels said as one sound)?', '__diph__', []]
];
function sigmaWords(cfg) { return headwords(cfg).concat(NAMES.map(r => r[0])).filter(w => /[σς]/.test(w)); }
function spellQ(cfg, topic) {
  const k = pick(['sigma', 'sigma', 'iota', 'fact', 'fact', 'fact']);
  if (k === 'sigma') {
    const w = pick(sigmaWords(cfg));
    const wrongs = uniq([w.replace(/ς$/, 'σ'), w.replace(/σ/g, 'ς'), w.replace(/ς$/, 'σ').replace(/σ(?!$)/, 'ς')]).filter(x => x !== w);
    return mcq(topic, 'Which is spelt correctly?', `English letters: ${stdEn(w)}`, false, w, wrongs, `${w}: σ inside a word, ς at the end.`);
  }
  if (k === 'iota') {
    const n = pick(GK.NOUNS.filter(x => !x.proper && !x.pl && /^[12]/.test(x.t) && x.tier === 0));
    const dat = GK.decline(n).sg[4], g = n.g === 'f' ? 'f' : n.g === 'n' ? 'n' : 'm';
    const art = GK.ART[g].sg[4], phrase = `${art} ${dat}`;
    const strip = s => NFC(NFD(s).replace(/ͅ/g, ''));
    return mcq(topic, `Which is written correctly? (to / for the ${n.en.split(',')[0]})`, 'Iota subscript', false, phrase,
      [strip(phrase), `${strip(art)} ${dat}`, `${art} ${strip(dat)}`], `${phrase}: the dative singular has an iota subscript under its long vowel (ᾳ ῃ ῳ).`);
  }
  const [q, a, w, more] = pick(SPELL_FACTS);
  if (a === '__diph__') { const d = pick(['αι', 'ει', 'οι', 'ου', 'αυ', 'ευ']); return mcq(topic, q, 'Diphthongs', false, d, ['αε', 'οα', 'ιο', 'εο', 'ηα', 'ωι'], `${d} is a diphthong. The diphthongs are αι, ει, οι, ου, αυ, ευ (and ηυ, υι).`); }
  return mcq(topic, q, 'Spelling and punctuation', false, a, w, `${q} ${a[0].toUpperCase() + a.slice(1)}.${more ? ' ' + more : ''}`, { long: true });
}

/* ======================= verb endings on their own, with λύω ======================= */
const LUO = GK.VERBS.find(v => v.lemma === 'λύω');
const TENSE_END = {
  pres: ['-ω', '-εις', '-ει', '-ομεν', '-ετε', '-ουσι(ν)'],
  fut: ['-σω', '-σεις', '-σει', '-σομεν', '-σετε', '-σουσι(ν)'],
  impf: ['ἐ- … -ον', 'ἐ- … -ες', 'ἐ- … -ε(ν)', 'ἐ- … -ομεν', 'ἐ- … -ετε', 'ἐ- … -ον']
};
const TNAME = { pres: 'present', fut: 'future', impf: 'imperfect' };
function endingsQ(tense) {
  return function (cfg, topic) {
    const E = TENSE_END[tense], F = GK.tenseForms(LUO, tense), p = LC.rnd(6);
    const same = F.map((f, i) => i).filter(i => F[i] === F[p]);
    const persDesc = is => orList(is.map(i => `${PERS[i]} (${PRON[i]})`));
    const k = pick(['ending', 'person', 'form', 'mean', 'toGk']);
    if (k === 'ending') {
      const sameE = E.map((e, i) => i).filter(i => E[i] === E[p]);
      return mcq(topic, `Which person is this ${TNAME[tense]} ending?`, E[p], true, persDesc(sameE), E.map((e, i) => i).filter(i => !sameE.includes(i)).map(i => persDesc([i])),
        `${E[p]} is the ${TNAME[tense]} ending for the ${persDesc(sameE)}.`);
    }
    if (k === 'person') return mcq(topic, `Which ${TNAME[tense]} ending is the ${PERS[p]} (${PRON[p]})?`, PERS[p], false, E[p], E.filter(e => e !== E[p]).concat(TENSE_END.pres, TENSE_END.fut),
      `The ${PERS[p]} ${TNAME[tense]} ending is ${E[p]}: ${F[p]}.`);
    if (k === 'form') return mcq(topic, `What is this form of λύω? (${TNAME[tense]} tense)`, F[p], true, orList(same.map(i => PERS[i])), PERS.filter((x, i) => !same.includes(i)),
      `${F[p]} is the ${orList(same.map(i => PERS[i]))} of the ${TNAME[tense]} of λύω.`);
    const en = i => GK.enTense('loose', tense, i);
    if (k === 'mean') return mcq(topic, 'What does this mean?', F[p], true, same.map(en).join(' or '), F.map((f, i) => i).filter(i => !same.includes(i)).map(en),
      `${F[p]} = ${same.map(en).join(' or ')}.`);
    return mcq(topic, 'Which Greek means this?', en(p), false, F[p], F.filter(f => f !== F[p]).concat(tense === 'pres' ? GK.tenseForms(LUO, 'fut') : GK.tenseForms(LUO, 'pres')),
      `${en(p)} = ${F[p]} (${TNAME[tense]} of λύω).`);
  };
}

/* ======================= noun endings on their own ======================= */
const NOUN_END = {
  e_n2m: { name: '2nd declension masculine (like λόγος)', sg: ['-ος', '-ε', '-ον', '-ου', '-ῳ'], pl: ['-οι', '-οι', '-ους', '-ων', '-οις'] },
  e_n2n: { name: '2nd declension neuter (like δῶρον)', sg: ['-ον', '-ον', '-ον', '-ου', '-ῳ'], pl: ['-α', '-α', '-α', '-ων', '-οις'] },
  e_n1f: { name: '1st declension feminine (like τιμή)', sg: ['-η', '-η', '-ην', '-ης', '-ῃ'], pl: ['-αι', '-αι', '-ας', '-ων', '-αις'] },
  e_n1a: { name: '1st declension feminine (like χώρα)', sg: ['-α', '-α', '-αν', '-ας', '-ᾳ'], pl: ['-αι', '-αι', '-ας', '-ων', '-αις'] },
  e_n1m: { name: '1st declension masculine (like νεανίας)', sg: ['-ας', '-α', '-αν', '-ου', '-ᾳ'], pl: ['-αι', '-αι', '-ας', '-ων', '-αις'] }
};
const cellsOf = T => ['sg', 'pl'].flatMap(num => (T[num] || []).map((f, i) => ({ f, c: CASES[i], num })).filter(x => x.f));
function caseDesc(cells) {
  return ['sg', 'pl'].map(num => {
    const cs = CASES.filter(c => cells.some(x => x.num === num && x.c === c));
    return cs.length ? `${orList(cs.map(c => CASE_NAME[c]))} ${NUM_NAME[num]}` : '';
  }).filter(Boolean).join(', or ');
}
const label = (c, num) => `${CASE_NAME[c]} ${NUM_NAME[num]}`;
function nounEndQ(cfg, topic) {
  const tables = topic === 'e_n1f' ? [NOUN_END.e_n1f, NOUN_END.e_n1a] : [NOUN_END[topic]];
  const T = pick(tables), cells = cellsOf(T), c = pick(cells), same = cells.filter(x => x.f === c.f);
  if (Math.random() < 0.55) {
    const ans = caseDesc(same);
    const wrongs = uniq(cells.filter(x => x.f !== c.f).map(x => caseDesc(cells.filter(y => y.f === x.f))));
    return mcq(topic, `What case and number is this ending? (${T.name})`, c.f, true, ans, wrongs, `${c.f} ${same.length > 1 ? 'can be' : 'is'} the ${ans} ending.`);
  }
  return mcq(topic, `Which ending is the ${label(c.c, c.num)}? (${T.name})`, label(c.c, c.num), false, c.f, cells.map(x => x.f),
    `The ${label(c.c, c.num)} ending is ${c.f}.`);
}
const ADJ_END = { m: NOUN_END.e_n2m, f: NOUN_END.e_n1f, fa: NOUN_END.e_n1a, n: NOUN_END.e_n2n };
function adjEndQ(cfg, topic) {
  const g = pick(['m', 'f', 'n']), T = g === 'f' ? pick([ADJ_END.f, ADJ_END.fa]) : ADJ_END[g];
  const cells = cellsOf(T).filter(x => x.c !== 'voc'), c = pick(cells);
  const desc = `${GEN_NAME[g]} ${label(c.c, c.num)}`;
  const others = ['m', 'f', 'n'].flatMap(h => cellsOf(h === 'f' ? T === ADJ_END.fa ? ADJ_END.fa : ADJ_END.f : ADJ_END[h]).filter(x => x.c !== 'voc').map(x => x.f));
  const model = T === ADJ_END.fa ? 'φίλιος, φιλία, φίλιον' : 'σοφός, σοφή, σοφόν';
  return mcq(topic, `Which adjective ending is the ${desc}? (like ${model})`, desc, false, c.f, others,
    `An adjective like ${model} has ${c.f} in the ${desc}: it uses the same endings as the ${g === 'f' ? '1st declension feminine' : g === 'm' ? '2nd declension masculine' : '2nd declension neuter'} nouns.`);
}

/* ======================= the article ======================= */
const ART = GK.ART;
function artCells(genders) {
  return genders.flatMap(g => ['sg', 'pl'].flatMap(num => ART[g][num].map((f, i) => ({ f, g, c: CASES[i], num })).filter(x => x.f)));
}
function artDesc(cells) {
  /* group by case and number, listing genders: "genitive plural (masculine, feminine or neuter)" */
  const keys = uniq(cells.map(x => x.c + '|' + x.num));
  return keys.map(k => { const [c, num] = k.split('|'); const gs = cells.filter(x => x.c === c && x.num === num).map(x => GEN_NAME[x.g]); return `${label(c, num)} (${gs.length === 3 ? 'any gender' : orList(gs)})`; }).join(', or ');
}
function artAloneQ(genders) {
  return function (cfg, topic) {
    const cells = artCells(genders), c = pick(cells), all = artCells(['m', 'f', 'n']);
    const same = (genders.length === 1 ? cells : all).filter(x => x.f === c.f);
    if (Math.random() < 0.5) {
      const ans = genders.length === 1 ? caseDesc(same) : artDesc(same);
      const wrongs = uniq(cells.filter(x => x.f !== c.f).map(x => genders.length === 1 ? caseDesc(cells.filter(y => y.f === x.f)) : artDesc(all.filter(y => y.f === x.f))));
      return mcq(topic, 'What case and number is this form of the article?', c.f, true, ans, wrongs, `${c.f} is the ${ans} of the article.`);
    }
    const d = genders.length === 1 ? label(c.c, c.num) : `${GEN_NAME[c.g]} ${label(c.c, c.num)}`;
    return mcq(topic, `Which form of the article is the ${d}?`, d, false, c.f, cells.map(x => x.f), `The ${d} of the article is ${c.f}.`);
  };
}
/* the article with 2nd declension masculine nouns (ὁ δοῦλος, τοὺς δούλους) */
const N2M = GK.NOUNS.filter(n => n.t === '2m' && n.g === 'm' && !n.proper && !n.pl && !n.sg);
function n2mPool(cfg) { const ts = GK.tiers(cfg); const p = N2M.filter(n => ts.includes(n.tier)); return p.length >= 4 ? p : N2M.filter(n => n.tier <= 1); }
function artN2mQ(cfg, topic) {
  const n = pick(n2mPool(cfg)), T = GK.decline(n), cells = cellsOf(T).filter(x => x.c !== 'voc'), c = pick(cells);
  const art = ART.m[c.num][CASES.indexOf(c.c)];
  const sameF = cells.filter(x => x.f === c.f), okA = uniq(sameF.map(x => ART.m[x.num][CASES.indexOf(x.c)]));
  if (Math.random() < 0.5) {
    const allM = uniq(['sg', 'pl'].flatMap(num => ART.m[num].filter(Boolean)));
    return mcq(topic, `Which form of the article goes with this noun? (${GK.nounDict(n)})`, c.f, true, okA[0], allM.filter(x => !okA.includes(x)).concat(['τήν', 'τῆς', 'τά']),
      `${okA[0]} ${c.f}: ${caseDesc(sameF)}.`);
  }
  const sameA = cells.filter(x => ART.m[x.num][CASES.indexOf(x.c)] === art), okN = uniq(sameA.map(x => x.f));
  return mcq(topic, `Which form of ${n.nom} goes with this article?`, art, true, okN[0], cells.map(x => x.f).filter(f => !okN.includes(f)),
    `${art} ${okN[0]}: ${caseDesc(sameA)}.`);
}
/* 2nd declension masculine nouns, whole forms */
function n2mQ(cfg, topic) {
  const n = pick(n2mPool(cfg)), T = GK.decline(n), cells = cellsOf(T), c = pick(cells.filter(x => x.c !== 'voc' || LC.rnd(3) === 0));
  const same = cells.filter(x => x.f === c.f);
  if (Math.random() < 0.6) {
    const ans = caseDesc(same), wrongs = uniq(cells.filter(x => x.f !== c.f).map(x => caseDesc(cells.filter(y => y.f === x.f))));
    return mcq(topic, `What case and number is this? (${GK.nounDict(n)})`, c.f, true, ans, wrongs, `${c.f} ${same.length > 1 ? 'can be' : 'is'} ${ans}.`);
  }
  return mcq(topic, `Give this form of ${n.nom} (${n.en.split(',')[0]}):`, label(c.c, c.num), false, c.f, cells.filter(x => x.f !== c.f).map(x => x.f), `${label(c.c, c.num)} of ${n.nom}: ${c.f}.`);
}

/* ======================= vocabulary by part of speech ======================= */
function vocabFrom(list, topic, what, cfg) {
  const w = pick(list);
  const senses = en => en.split(/[,;/]/).map(x => x.replace(/\(.*?\)/g, '').replace(/^\s*(I|am) /, '').trim()).filter(Boolean);
  const others = list.filter(x => x !== w && x.en !== w.en && !senses(x.en).some(m => senses(w.en).includes(m)));
  if (Math.random() < 0.35) return mcq(topic, `Which Greek ${what} means this?`, w.en, false, w.gk, others.map(x => x.gk), `${w.dict}: ${w.en}`);
  return mcq(topic, 'What does this mean?', w.gk, true, w.en, others.map(x => x.en), `${w.dict}: ${w.en}`);
}
const tierOK = (cfg, min) => list => { const ts = GK.tiers(cfg); const p = list.filter(x => ts.includes(x.tier)); return p.length >= (min || 4) ? p : list.filter(x => x.tier <= 1); };
function vocN2mQ(cfg, topic) {
  const list = tierOK(cfg)(GK.NOUNS.filter(n => n.t === '2m' && n.g === 'm')).map(n => ({ gk: n.nom, dict: GK.nounDict(n), en: n.en }));
  return vocabFrom(list, topic, 'noun', cfg);
}
function vocN2nQ(cfg, topic) {
  const list = tierOK(cfg)(GK.NOUNS.filter(n => n.t === '2n')).map(n => ({ gk: n.nom, dict: GK.nounDict(n), en: n.en }));
  return vocabFrom(list, topic, 'noun', cfg);
}
function vocN1Q(cfg, topic) {
  const list = tierOK(cfg)(GK.NOUNS.filter(n => /^1/.test(n.t) && !n.proper)).map(n => ({ gk: n.nom, dict: GK.nounDict(n), en: n.en }));
  return vocabFrom(list, topic, 'noun', cfg);
}
const OTHER_KIND = { voc_conj: ['conj', 'conjunction'], voc_prep: ['prep', 'preposition'], voc_adv: ['adv', 'adverb'] };
function vocOtherQ(cfg, topic) {
  const [code, what] = OTHER_KIND[topic];
  const rows = D.OTHER.filter(r => r[2] === code).map(r => ({ gk: r[0], dict: r[0] + (r[4] ? ' (' + r[4] + ')' : ''), en: r[1], tier: r[3] }));
  let list = tierOK(cfg, 2)(rows);
  if (list.length < 3) list = rows.filter(r => r.tier <= 2);
  return vocabFrom(list, topic, what, cfg);
}

/* ======================= add them to the site ======================= */
const ABC = 'Alphabet, transliteration and spelling';
const ENDS = 'Endings on their own';
const TOPICS = [
  { id: 'abc_name', group: ABC, label: 'The alphabet: letter names (and capitals)', from: 'l1' },
  { id: 'abc_sound', group: ABC, label: 'The alphabet: letter sounds and English letters', from: 'l1' },
  { id: 'tr_en', group: ABC, label: 'Transliteration: Greek → English letters', from: 'l1' },
  { id: 'tr_gk', group: ABC, label: 'Transliteration: English → Greek letters', from: 'l1' },
  { id: 'tr_names', group: ABC, label: 'English spellings of Greek names (Ἀπόλλων = Apollo)', from: 'l1' },
  { id: 'or_breath', group: ABC, label: 'Breathings: which one, and where it goes', from: 'l1' },
  { id: 'or_nu', group: ABC, label: 'Movable ν (λύουσι / λύουσιν)', from: 'l1' },
  { id: 'or_spell', group: ABC, label: 'Spelling: σ and ς, iota subscript, diphthongs, punctuation', from: 'l1' },

  { id: 'e_pres', group: ENDS, label: 'Present tense endings, with λύω', from: 'l1' },
  { id: 'e_fut', group: ENDS, label: 'Future tense endings, with λύσω', from: 'l1' },
  { id: 'e_impf', group: ENDS, label: 'Imperfect tense endings, with ἔλυον', from: 'l1' },
  { id: 'e_n2m', group: ENDS, label: 'Noun endings: 2nd declension masculine (-ος)', from: 'l1' },
  { id: 'e_n2n', group: ENDS, label: 'Noun endings: 2nd declension neuter (-ον)', from: 'l1' },
  { id: 'e_n1f', group: ENDS, label: 'Noun endings: 1st declension feminine (-η, -α)', from: 'l1' },
  { id: 'e_n1m', group: ENDS, label: 'Noun endings: 1st declension masculine (-ας)', from: 'l1' },
  { id: 'e_adj', group: ENDS, label: 'Adjective endings (σοφός, σοφή, σοφόν)', from: 'l1' },
  { id: 'art_m', group: ENDS, label: 'The article: masculine only (ὁ, τόν, τοῦ, τῷ…)', from: 'l1' },
  { id: 'art_all', group: ENDS, label: 'The article on its own: all genders', from: 'l1' },
  { id: 'art_n2m', group: ENDS, label: 'The article with 2nd declension masculine nouns (ὁ δοῦλος)', from: 'l1' },
  { id: 'n2m', group: ENDS, label: '2nd declension masculine nouns: whole forms', from: 'l1' },

  { id: 'voc_n2m', group: 'Vocabulary', label: 'Nouns: 2nd declension masculine only (-ος)', from: 'l1' },
  { id: 'voc_n2n', group: 'Vocabulary', label: 'Nouns: 2nd declension neuter only (-ον)', from: 'l1' },
  { id: 'voc_conj', group: 'Vocabulary', label: 'Conjunctions only (καί, ἀλλά…)', from: 'l1' },
  { id: 'voc_prep', group: 'Vocabulary', label: 'Prepositions only (meanings)', from: 'l1' },
  { id: 'voc_adv', group: 'Vocabulary', label: 'Adverbs only (οὐ, νῦν…)', from: 'l1' }
].map(t => Object.assign(t, { extra: true }));
const GENS = {
  abc_name: abcNameQ, abc_sound: abcSoundQ, tr_en: trToEnQ, tr_gk: trToGkQ, tr_names: trNamesQ,
  or_breath: breathQ, or_nu: nuQ, or_spell: spellQ,
  e_pres: endingsQ('pres'), e_fut: endingsQ('fut'), e_impf: endingsQ('impf'),
  e_n2m: nounEndQ, e_n2n: nounEndQ, e_n1f: nounEndQ, e_n1m: nounEndQ, e_adj: adjEndQ,
  art_m: artAloneQ(['m']), art_all: artAloneQ(['m', 'f', 'n']), art_n2m: artN2mQ, n2m: n2mQ,
  voc_n2m: vocN2mQ, voc_n2n: vocN2nQ, voc_conj: vocOtherQ, voc_prep: vocOtherQ, voc_adv: vocOtherQ
};
LC.addTopics(TOPICS, GENS);
Object.assign(GK, { earlyWords: headwords, meaningOf, translitAccept, translitOK, translitStd: stdEn, translitLong: longEn, wrongEn, wrongGk, EARLY_TOPICS: TOPICS.map(t => t.id) });

/* ui.js reads a Teacher's Desk link (?lv=l1&t=abc_name,tr_en) before this file has added these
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
})(typeof window !== 'undefined' ? window : globalThis);
