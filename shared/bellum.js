/* =====================================================================
   SULLA vs MARIUS (Latin) and ATHENS vs SPARTA (Greek): a card game.
   One script for both: it knows it is on a Greek page when GK is loaded.
     Latin: sulla-marius/index.html     Greek: greek/athens-sparta/index.html
   Load it after the page's data, core, ui, trainer-lang and lookup scripts
   (lookup-latin.js gives LL, lookup-greek.js gives GL). Every form comes
   from the Word Lookup's tables, so this game, the lookup and the Ending
   Wheel always agree.

   The game: choose a side and climb seven floors (seven battles) to the
   top. Your army is a deck of cards, and every card is a word.
   - RECRUITING: you are shown a word; type what it means and it joins
     your deck as a card.
   - POWER: the part of speech decides what a card does (verbs attack,
     nouns defend, adjectives strengthen nouns, adverbs strengthen verbs,
     conjunctions give an extra order, prepositions draw cards, other
     little words do a bit of both). Rarer words (from later word lists)
     are stronger: the Year 5 words are the commonest, scholarship words
     the rarest.
   - RANKS: a card can be drilled up to rank II (identify forms of the
     word, such as "amavisti") and rank III (make forms of the word).
     Words that do not change (et, in, saepe) go up to rank II by typing
     the Latin for the English. Higher ranks are stronger.
   - BATTLE: each turn you draw five cards and have three orders. To play
     a card you answer a question on its word: the meaning at rank I,
     identifying a form at rank II, making a form at rank III. A wrong
     answer wastes the order, and the right answer is always shown.
   - CAMP: between battles, choose to recruit, drill a card, or rest
     (revising the words you got wrong restores morale).
   The campaign is saved on this device after every battle and camp.
   ===================================================================== */
(function () {
'use strict';
const GR = !!window.GK;
const E = GR ? window.GL : window.LL;
const LANG = GR ? 'Greek' : 'Latin';
const $ = id => document.getElementById(id);
const app = $('app');
const esc = s => UI.esc(s);
const esc0 = s => (UI.esc0 || UI.esc)(s);
const STORE = TL.storeKey('bellum');
const TITLE = GR ? 'Athens vs Sparta' : 'Sulla vs Marius';
const SUB = GR ? 'Πελοποννησιακὸς πόλεμος · recruit your words, win the war' : 'Bellum Civile · recruit your words, march on Rome';

/* =====================================================================
   THE SIDES AND THE SEVEN BATTLES
   ===================================================================== */
const SIDES = GR ? {
  athens: { name: 'Athens', native: 'Ἀθῆναι', leader: 'the Athenian army and fleet', colour: '#2f5aa8', crest: '#f3ead2', helm: 'gk', emblem: 'owl',
    about: 'Fight the Spartans and their allies, from Sphacteria to Aegospotami.', foeSide: 'sparta' },
  sparta: { name: 'Sparta', native: 'Σπάρτη', leader: 'the Spartan army and its allies', colour: '#b3261e', crest: '#1f1f1f', helm: 'gk', emblem: 'Λ',
    about: 'Fight the Athenians, from Delium to the walls of Athens itself.', foeSide: 'athens' }
} : {
  sulla: { name: 'Sulla', native: 'Lucius Cornelius Sulla', leader: 'the Optimates', colour: '#b3261e', crest: '#f2c14e', helm: 'rom', emblem: 'S',
    about: 'Land at Brundisium in 83 BC and march on Rome against the friends of Marius.', foeSide: 'marius' },
  marius: { name: 'Marius', native: 'Gaius Marius', leader: 'the Populares', colour: '#2f5aa8', crest: '#e8e8e8', helm: 'rom', emblem: 'M',
    about: 'Return from exile in 87 BC and fight your way into Rome against the friends of Sulla.', foeSide: 'sulla' }
};
/* [place, commander, a few words about them]. The 4th and 7th are bosses. */
const FLOORS = GR ? {
  athens: [
    ['Sphacteria', 'Epitadas', 'Ἐπιτάδας', 'commander of the Spartans trapped on the island in 425 BC'],
    ['Amphipolis', 'Brasidas', 'Βρασίδας', 'the boldest Spartan general of the war'],
    ['Mantinea', 'King Agis', 'Ἆγις', 'king of Sparta, who won the great land battle of 418 BC'],
    ['Syracuse', 'Gylippus', 'Γύλιππος', 'the Spartan sent to save Syracuse from the Athenian expedition'],
    ['Cyzicus', 'Mindarus', 'Μίνδαρος', 'admiral of the Spartan fleet in 410 BC'],
    ['Arginusae', 'Callicratidas', 'Καλλικρατίδας', 'the proud Spartan admiral of 406 BC'],
    ['Aegospotami', 'Lysander', 'Λύσανδρος', 'the admiral who destroyed the Athenian fleet and won the war']],
  sparta: [
    ['Delium', 'Hippocrates', 'Ἱπποκράτης', 'the Athenian general who invaded Boeotia in 424 BC'],
    ['Pylos', 'Demosthenes', 'Δημοσθένης', 'the Athenian general who fortified Pylos'],
    ['Amphipolis', 'Cleon', 'Κλέων', 'the loudest speaker in the Athenian assembly'],
    ['Syracuse', 'Nicias', 'Νικίας', 'the careful general who led the Athenian expedition to Sicily'],
    ['Cyzicus', 'Thrasybulus', 'Θρασύβουλος', 'a brave Athenian admiral and a true democrat'],
    ['Arginusae', 'Conon', 'Κόνων', 'the Athenian admiral who escaped from Aegospotami'],
    ['Athens', 'Alcibiades', 'Ἀλκιβιάδης', 'the clever, charming general who changed sides more than once']]
} : {
  sulla: [
    ['Brundisium', 'Praefectus', 'Praefectus', 'the commander of the harbour garrison'],
    ['Mons Tifata', 'Norbanus', 'Gaius Norbanus', 'consul in 83 BC, beaten by Sulla near Capua'],
    ['Teanum', 'Scipio', 'Lucius Scipio Asiaticus', 'the other consul of 83 BC, whose army changed sides'],
    ['Sacriportus', 'Marius Minor', 'Gaius Marius the Younger', 'the son of Marius, consul at only 26'],
    ['Clusium', 'Carbo', 'Gnaeus Papirius Carbo', 'three times consul and leader of the Marians'],
    ['Praeneste', 'Carrinas', 'Gaius Carrinas', 'a Marian general who tried to relieve Praeneste'],
    ['Porta Collina', 'Telesinus', 'Pontius Telesinus', 'leader of the Samnites, who almost took Rome in 82 BC']],
  marius: [
    ['Telamon', 'Centurio', 'Centurio', 'a centurion guarding the coast of Etruria'],
    ['Ostia', 'Praefectus Classis', 'Praefectus Classis', 'the admiral of the grain fleet'],
    ['Antium', 'Metellus', 'Quintus Metellus Pius', 'a great noble, and Sulla’s loyal friend'],
    ['Ianiculum', 'Pompeius Strabo', 'Gnaeus Pompeius Strabo', 'the father of Pompey the Great'],
    ['Mons Albanus', 'Crassus', 'Marcus Licinius Crassus', 'a young man who would become the richest man in Rome'],
    ['Forum Romanum', 'Octavius', 'Gnaeus Octavius', 'the consul who held Rome against Marius in 87 BC'],
    ['Capitolium', 'Sulla', 'Lucius Cornelius Sulla', 'your greatest enemy']]
};
const BOSS = [3, 6];
const START_MORALE = 40;

/* =====================================================================
   THE WORDS: the Word Lookup's headwords up to the chosen level
   ===================================================================== */
let LEVEL = 'y5', LI = 0, TIER = 0;
const levels = () => (LC.levelsFor ? LC.levelsFor(UI.loadSettings().level) : LC.LEVELS);
function setLevel(lv) {
  LEVEL = LC.LEVEL[lv] ? lv : (GR ? 'l1' : 'y5');
  LI = LC.lvIndex(LEVEL);
  TIER = TL.levelTier(LEVEL);
}
/* rarity 1 (the Year 5 or Level 1 words: the commonest) to 6 (GCSE) */
const TIERS = TL.LISTS.map(l => l.tier);
const rarity = h => Math.max(1, TIERS.filter(t => t <= h.tier).length);
const POS_KIND = { verb: 'verb', noun: 'noun', adjective: 'adj', adverb: 'adv', conjunction: 'conj', preposition: 'prep' };
const kindOf = h => POS_KIND[h.pos] || 'other';
const PLAYABLE = h => h && h.en && h.lat && !/^-/.test(h.lat) && !/^\(/.test(h.en) && !['phrase', 'enclitic', 'article'].includes(h.pos);
let POOL = [];
const HEADS = () => E.headwords;
function buildPool() { POOL = HEADS().filter(h => PLAYABLE(h) && h.tier <= TIER); }
const byId = id => HEADS()[id];

/* ---------- the forms of a word allowed at this level ---------- */
const CASE_FULL = { nom: 'nominative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative', voc: 'vocative' };
const TENSE_ID = { 'present': 'pres', 'imperfect': 'impf', 'future': 'fut', 'perfect': 'perf', 'future perfect': 'futp', 'pluperfect': 'plup', 'aorist': 'aor' };
const TENSE_FULL = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', futp: 'future perfect', plup: 'pluperfect', aor: 'aorist' };
const PERS_FULL = ['1st person singular', '2nd person singular', '3rd person singular', '1st person plural', '2nd person plural', '3rd person plural'];
/* what each level covers (as the Ending Wheel): Latin y5 0 … gcse 6, Greek l1 0, l2 1, gcse 2 */
const LA_TENSE = { pres: 0, impf: 2, perf: 2, fut: 3, plup: 3, futp: 5 }, LA_SUBJ = { impf: 4, plup: 5, pres: 6, perf: 6 };
const EL_TENSE = { pres: 0, impf: 0, fut: 0, aor: 1 };
const casesOK = () => GR ? ['nom', 'acc', 'gen', 'dat'] : (LI === 0 ? ['nom', 'acc'] : ['nom', 'acc', 'gen', 'dat', 'abl']);
const cellOK = (mood, voice, t) => GR ? ((voice !== 'pass' || LI >= 2) && mood === 'ind' && LI >= (EL_TENSE[t] ?? 9))
  : (!(voice === 'pass' && LI < 4) && LI >= ((mood === 'subj' ? LA_SUBJ : LA_TENSE)[t] ?? 9));
const showVoice = () => GR ? LI >= 2 : LI >= 4;
const showMood = () => !GR && LI >= 4;
const CELLS = new Map();
function cellsOf(h) {
  const k = h.id + ':' + LEVEL;
  if (CELLS.has(k)) return CELLS.get(k);
  const out = [], T = h.table;
  let tabs = [];
  try { tabs = (T && T.type !== 'list') ? E.table(h) : []; } catch (e) { tabs = []; }
  const add = (f, d) => { f = String(f || '').trim(); if (f && f !== '—' && f !== '-') out.push({ f, d }); };
  tabs.forEach(s => {
    if (!s.cells || !s.rows || !s.cols) return;
    const rowCases = s.rows.map(r => r.toLowerCase().slice(0, 3));
    if (rowCases.every(c => CASE_FULL[c])) {
      /* nouns: cols are numbers; adjectives and pronouns: tables are numbers, cols are genders */
      s.cols.forEach((c, j) => {
        const cl = c.toLowerCase();
        const num = /plural/.test(cl) ? 'plural' : /singular/.test(cl) ? 'singular' : /plural/i.test(s.title) ? 'plural' : 'singular';
        const gen = /^(masculine|feminine|neuter)/.test(cl) ? cl.split(' ')[0] : '';
        s.cells.forEach((row, i) => { const cs = rowCases[i]; if (casesOK().includes(cs)) add(row[j], [gen, CASE_FULL[cs], num].filter(Boolean).join(' ')); });
      });
    } else if (s.rows.length === 6 && /indicative|subjunctive/i.test(s.title)) {
      const mood = /subjunctive/i.test(s.title) ? 'subj' : 'ind', voice = /passive|middle/i.test(s.title) ? 'pass' : 'act';
      s.cols.forEach((c, j) => {
        const t = TENSE_ID[c.toLowerCase()]; if (!t || !cellOK(mood, voice, t)) return;
        const vname = voice === 'pass' ? (GR ? ' middle/passive' : ' passive') : (showVoice() && !/deponent/i.test(h.cls || '') ? ' active' : '');
        s.cells.forEach((row, p) => add(row[j], `${PERS_FULL[p]}, ${TENSE_FULL[t]}${showMood() ? (mood === 'subj' ? ' subjunctive' : ' indicative') : ''}${vname}`));
      });
    }
  });
  CELLS.set(k, out);
  return out;
}
const formsKey = f => String(f).split(/\s*\/\s*/).map(x => TL.normT(x));
/* a word that changes enough at this level to be drilled with forms */
const inflects = h => new Set(cellsOf(h).map(c => formsKey(c.f)[0])).size >= 4;
const maxRank = h => inflects(h) ? 3 : 2;

/* =====================================================================
   CARD POWER
   ===================================================================== */
const MULT = [0, 1, 1.5, 2];
const KIND = {
  verb: { name: 'Verb', short: 'attack.', icon: '⚔️', colour: '#c0392b', what: p => `Attack for ${p}.` },
  noun: { name: 'Noun', short: 'defend.', icon: '🛡️', colour: '#2f6fb3', what: p => `Defend for ${p}.` },
  adj: { name: 'Adjective', short: 'make your next noun stronger.', icon: '✨', colour: '#2f9e44', what: p => `Your next noun defends for ${p} more.` },
  adv: { name: 'Adverb', short: 'make your next verb stronger.', icon: '🔥', colour: '#d9822b', what: p => `Your next verb attacks for ${p} more.` },
  conj: { name: 'Conjunction', short: 'give you an extra order.', icon: '🔗', colour: '#7a4bb3', what: (p, r) => `Joins orders: +${r >= 2 ? 2 : 1} extra order this turn.` },
  prep: { name: 'Preposition', short: 'are free and draw more cards.', icon: '🧭', colour: '#1f8a8a', what: (p, r) => `Free: draw ${r >= 2 ? 3 : 2} cards.` },
  other: { name: 'Little word', short: 'attack and defend a little.', icon: '🎯', colour: '#6b604c', what: p => `Attack for ${p} and defend for ${p}.` }
};
function power(card) {
  const h = byId(card.id), r = rarity(h), k = kindOf(h);
  const base = (k === 'verb' || k === 'noun') ? 4 + 2 * r : k === 'other' ? 1 + r : 2 + r;
  return Math.round(base * MULT[card.rank]);
}
const POS_LABEL = h => ({ 'question word': 'question word' })[h.pos] || h.pos;
function cardHTML(card, o) {
  o = o || {};
  const h = byId(card.id), k = KIND[kindOf(h)], r = rarity(h), p = power(card);
  const stars = '★'.repeat(r);
  const pips = ['', 'I', 'II', 'III'][card.rank];
  return `<button class="card${o.cls ? ' ' + o.cls : ''}" style="--kc:${k.colour}" ${o.attr || ''} ${o.disabled ? 'disabled' : ''}>
    <span class="ctop"><span class="cicon" aria-hidden="true">${k.icon}</span><span class="crank" title="Rank ${pips}">${pips}</span></span>
    <span class="cword lat">${esc(h.lat)}</span>
    <span class="cpos">${esc(POS_LABEL(h))}</span>
    ${o.meaning ? `<span class="cen">${esc0(h.en)}</span>` : ''}
    <span class="cwhat">${esc0(k.what(p, card.rank))}</span>
    <span class="cfoot"><span class="cstars" title="Rarity: ${r} of ${TIERS.length} (${esc0(E.TIER_NAME ? (E.TIER_NAME[h.tier] || '') : '')} word)">${stars}</span><span class="cpow">${['adj', 'adv', 'verb', 'noun', 'other'].includes(kindOf(h)) ? p : ''}</span></span>
  </button>`;
}

/* =====================================================================
   QUESTIONS
   q = { kind: 'mc' | 'type', ask, prompt, lat, options, answer, show, check(typed), greekInput, explain, topic, topicLabel }
   ===================================================================== */
const VOC_TOPIC = GR ? { noun: 'voc_noun', verb: 'voc_verb', adjective: 'voc_adj' } : { noun: 'voc_noun', verb: 'voc_verb', adjective: 'voc_adj', adverb: 'voc_adv', conjunction: 'voc_conj', preposition: 'voc_prep' };
const vocTopic = h => (VOC_TOPIC[h.pos] || 'voc_other');
const topicLabel = t => (LC.TOPIC[t] ? LC.TOPIC[t].label : 'Vocabulary');
const sameHead = h => HEADS().filter(x => x.en && TL.normT(x.lat) === TL.normT(h.lat));
/* ---------- marking typed English ---------- */
/* numbers: "4", "four" and "IV"-free English all count ("twenty-one", "twenty one", "21") */
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function numWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + numWords(n % 100) : '');
  if (n === 1000) return 'one thousand';
  return String(n);
}
const NUMBER_OF = new Map();
for (let n = 0; n <= 1000; n++) NUMBER_OF.set(numWords(n), n);
['a hundred', 'one hundred'].forEach(w => NUMBER_OF.set(w, 100)); ['a thousand', 'thousand'].forEach(w => NUMBER_OF.set(w, 1000)); NUMBER_OF.set('hundred', 100);
const numberIn = s => {
  const t = String(s).toLowerCase().replace(/[-–]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (/^\d+$/.test(t)) return +t;
  return NUMBER_OF.has(t) ? NUMBER_OF.get(t) : (NUMBER_OF.has(t.replace(/ and /, ' ')) ? NUMBER_OF.get(t.replace(/ and /, ' ')) : null);
};
/* "-self (himself, herself, itself)" also takes "himself"; "a certain (man, woman, thing)" also takes "a certain man" */
function widen(en) {
  const extra = [];
  String(en).replace(/([^,;()]*?)\s*\(([^()]*)\)/g, (m, before, inside) => {
    const pre = before.trim().replace(/^-\s*self$|^-$/, '');
    inside.split(/\s*,\s*|\s+or\s+/).forEach(x => { x = x.trim(); if (x && !/\s/.test(x) || /^-?self/.test(before.trim())) extra.push((pre ? pre + ' ' : '') + x); });
    return m;
  });
  return extra.length ? en + ', ' + extra.join(', ') : en;
}
function matchMeaning(t, en) {
  const n = numberIn(en);
  if (n != null) return numberIn(t) === n ? 'exact' : '';
  /* little words such as "O", "or" and "to", which the usual marking passes over */
  const low = x => String(x).toLowerCase().replace(/\(.*?(\)|$)/g, ' ').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (low(t) && String(en).split(/[,;]|\bor\b/).some(x => low(x) === low(t))) return 'exact';
  if (low(t) === 'or' && /(^|[,;]\s*)or\s*($|[,;])/.test(en)) return 'exact';
  const a = TL.matchEnglish(t, en);
  if (a === 'exact') return a;
  const b = TL.matchEnglish(t, widen(en));
  return b === 'exact' ? b : (a || b);
}
/* how a meaning is shown: "4 (four)" */
const showEn = en => /^\d+$/.test(String(en).trim()) ? `${en} (${numWords(+en)})` : en;
/* recruiting: type the meaning */
function qTypeMeaning(h) {
  const ens = sameHead(h).map(x => x.en);
  return { kind: 'type', ask: `Type the English meaning of this ${POS_LABEL(h)}`, prompt: h.dict || h.lat, lat: true, english: true, answer: h.en, show: showEn(h.en),
    check: t => { let best = ''; ens.forEach(e => { const m = matchMeaning(t, e); if (m === 'exact' || (m === 'close' && !best)) best = m; }); return best; },
    explain: `${h.dict || h.lat} means “${h.en}”.`, topic: vocTopic(h) };
}
/* rank I: choose the meaning */
function qChooseMeaning(h) {
  const others = LC.shuffle(POOL.filter(x => x !== h && !TL.overlaps(x.en, h.en) && TL.normT(x.lat) !== TL.normT(h.lat)));
  const same = others.filter(x => x.pos === h.pos);
  const wrong = LC.uniq(same.concat(others).map(x => x.en)).slice(0, 3);
  return { kind: 'mc', ask: `What does this ${POS_LABEL(h)} mean?`, prompt: h.dict || h.lat, lat: true, options: LC.shuffle([h.en].concat(wrong)), answer: h.en, show: h.en,
    explain: `${h.dict || h.lat} means “${h.en}”.`, topic: vocTopic(h) };
}
/* rank II for words that do not change: type the Latin (or Greek) for the English */
function qTypeWord(h) {
  const answers = LC.uniq(POOL.filter(x => x.pos === h.pos && TL.overlaps(x.en, h.en)).map(x => x.lat).concat([h.lat]));
  return { kind: 'type', ask: `Type the ${LANG} ${POS_LABEL(h)} for`, prompt: showEn(h.en), lat: false, greekInput: GR, answer: h.lat, show: h.dict || h.lat,
    check: t => TL.matchTarget(t, answers) ? 'exact' : '', explain: `${h.dict || h.lat} means “${h.en}”.`, topic: vocTopic(h) };
}
/* rank II: identify a form */
function qIdentify(h) {
  const cells = cellsOf(h);
  for (let tries = 0; tries < 12; tries++) {
    const c = LC.pick(cells), form = LC.pick(String(c.f).split(/\s*\/\s*/)), fk = TL.normT(form);
    const right = new Set(cells.filter(x => formsKey(x.f).includes(fk)).map(x => x.d));
    const wrong = LC.shuffle(LC.uniq(cells.filter(x => !right.has(x.d)).map(x => x.d))).slice(0, 3);
    if (wrong.length < 2) continue;
    const also = [...right].filter(d => d !== c.d);
    return { kind: 'mc', ask: `${h.dict || h.lat} (“${h.en}”): what is this form?`, prompt: form, lat: true, options: LC.shuffle([c.d].concat(wrong)), answer: c.d, show: c.d, long: true,
      explain: `${form} is the ${c.d}${also.length ? ` (it can also be the ${also.join(', or the ')})` : ''}.`, topic: h.pos === 'verb' ? 'tables:verb' : 'tables:noun', topicLabel: h.pos === 'verb' ? 'Verb tables' : 'Noun tables' };
  }
  return qChooseMeaning(h);
}
/* rank III: make a form */
function qMake(h) {
  const cells = cellsOf(h).filter(c => TL.normT(String(c.f).split(/\s*\/\s*/)[0]) !== TL.normT(h.lat) || LC.rnd(4) === 0);
  const c = LC.pick(cells.length ? cells : cellsOf(h));
  return { kind: 'type', ask: `Type this form of ${h.pos === 'verb' ? h.lat : (h.dict || h.lat)} (“${h.en}”)`, prompt: c.d, lat: false, greekInput: GR, answer: c.f, show: c.f,
    check: t => TL.matchTarget(t, c.f) ? 'exact' : '', explain: `The ${c.d} of ${h.lat} is ${c.f}.`, topic: h.pos === 'verb' ? 'tables:verb' : 'tables:noun', topicLabel: h.pos === 'verb' ? 'Verb tables' : 'Noun tables' };
}
/* the question for playing a card, by its rank */
function battleQ(card) {
  const h = byId(card.id);
  if (card.rank >= 3) return qMake(h);
  if (card.rank === 2) return inflects(h) ? qIdentify(h) : qTypeWord(h);
  return qChooseMeaning(h);
}
/* the questions for drilling a card up to the next rank */
const drillQ = (h, toRank) => toRank === 3 ? qMake(h) : (inflects(h) ? qIdentify(h) : qTypeWord(h));

/* ask a question in el; done(ok, close) after the pupil answers */
function ask(el, q, done, o) {
  o = o || {};
  let finished = false;
  if (q.kind === 'mc') {
    el.innerHTML = UI.questionHTML(q);
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (finished) return; finished = true;
      const ok = UI.markOptions(el, q, +b.dataset.i);
      finish(ok, '', b.textContent.replace(/^[A-D1-4]/, ''));
    });
    if (window.innerWidth > 700) { const f = el.querySelector('.opt'); if (f) f.focus({ preventScroll: true }); }
  } else {
    el.innerHTML = `<div class="qbox"><div class="qask">${esc0(q.ask)}</div><div class="qprompt">${q.lat ? `<span class="lat">${esc(q.prompt)}</span>` : esc0(q.prompt)}</div>
      <div class="answerrow"><input class="typein" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.english ? 'type the English' : 'type the ' + LANG}" aria-label="Your answer"><button class="btn primary" id="chk">${o.button || 'Answer'}</button></div>
      ${q.greekInput ? '<div class="kbdhint" id="kh">Accents are not needed.</div>' : ''}
      <div class="feedback" id="fb" role="status"></div></div>`;
    const inp = el.querySelector('#ans');
    if (q.greekInput && UI.greekInput) UI.greekInput(inp, { after: el.querySelector('#kh') });
    const go = () => {
      if (finished || !inp.value.trim()) return; finished = true;
      inp.disabled = true; el.querySelector('#chk').disabled = true;
      const res = q.check(inp.value);
      finish(!!res, res === 'close', inp.value);
    };
    el.querySelector('#chk').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
    inp.focus({ preventScroll: true });
  }
  function finish(ok, close, given) {
    if (window.Progress) Progress.record({ ok, given, ask: q.ask, prompt: q.prompt, answer: q.show, lat: q.lat, explain: q.explain, topic: q.topic, topicLabel: q.topicLabel || topicLabel(q.topic) });
    if (RUN) { RUN.asked++; if (ok) RUN.right++; }
    const fb = el.querySelector('#fb');
    const ans = `<b class="${q.english ? '' : 'lat'}">${esc(String(q.show).replace(/\.$/, ''))}</b>`;
    UI.say(fb, ok ? (close ? `Right! (Check the spelling: ${ans}.)` : 'Right!') + (q.kind === 'mc' && q.long ? ` ${esc0(q.explain)}` : '')
      : `Not quite: it is ${ans}. ${q.kind === 'mc' && q.long ? esc0(q.explain) : ''}`, ok);
    done(ok, fb);
  }
}
/* a "carry on" button after a wrong answer, or a short pause after a right one */
function then(fb, ok, next, label) {
  if (ok) { later(next, 900); return; }
  const b = document.createElement('div'); b.className = 'row'; b.style.cssText = 'justify-content:center;margin-top:8px';
  b.innerHTML = `<button class="btn primary">${esc0(label || (GR ? 'Ἴτε! (carry on)' : 'Pergite! (carry on)'))}</button>`;
  fb.after(b);
  const btn = b.querySelector('button'); btn.onclick = () => { b.remove(); next(); };
  later(() => btn.focus({ preventScroll: true }), 300);
}
const TIMERS = [];
function later(f, ms) { const t = setTimeout(f, ms); TIMERS.push(t); return t; }
function clearTimers() { TIMERS.splice(0).forEach(clearTimeout); }

/* =====================================================================
   THE CAMPAIGN, saved on this device
   ===================================================================== */
let RUN = null;
let fame = { best: 0, won: 0, played: 0 };
try { Object.assign(fame, JSON.parse(localStorage.getItem(STORE + '-fame') || '{}')); } catch (e) {}
const saveFame = () => { try { localStorage.setItem(STORE + '-fame', JSON.stringify(fame)); } catch (e) {} };
function saveRun() {
  try {
    if (!RUN) { localStorage.removeItem(STORE + '-run'); return; }
    const r = Object.assign({}, RUN, { deck: RUN.deck.map(c => ({ id: c.id, lat: byId(c.id).lat, rank: c.rank })) });
    localStorage.setItem(STORE + '-run', JSON.stringify(r));
  } catch (e) {}
}
function loadRun() {
  try {
    const r = JSON.parse(localStorage.getItem(STORE + '-run') || 'null');
    if (!r || !SIDES[r.side] || !LC.LEVEL[r.level]) return null;
    r.deck = (r.deck || []).filter(c => byId(c.id) && byId(c.id).lat === c.lat).map(c => ({ id: c.id, rank: c.rank || 1 }));
    if (r.deck.length < 4) return null;
    r.missed = (r.missed || []).filter(id => byId(id));
    return r;
  } catch (e) { return null; }
}
const opt = { side: GR ? 'athens' : 'sulla' };
try { Object.assign(opt, JSON.parse(localStorage.getItem(STORE + '-opts') || '{}')); } catch (e) {}
if (!SIDES[opt.side]) opt.side = Object.keys(SIDES)[0];
const saveOpt = () => { try { localStorage.setItem(STORE + '-opts', JSON.stringify(opt)); } catch (e) {} };
const miss = id => { if (RUN && !RUN.missed.includes(id)) RUN.missed.push(id); };
const unmiss = id => { if (RUN) RUN.missed = RUN.missed.filter(x => x !== id); };

/* =====================================================================
   PICTURES: a commander's bust, a Roman or a Greek helmet
   ===================================================================== */
function bustSVG(colour, crest, greek, emblem) {
  const skin = '#e0b48a', BR = '#c8902e', INK = '#3a2412';
  const helm = greek
    ? `<path d="M30 52 Q30 18 60 16 Q90 18 90 52 L90 74 L76 74 L76 56 Q60 50 44 56 L44 74 L30 74 Z" fill="${BR}" stroke="${INK}" stroke-width="2"/>
       <path d="M56 56 L64 56 L62 78 L58 78 Z" fill="${BR}" stroke="${INK}" stroke-width="2"/>
       <path d="M34 20 Q60 -4 92 22 Q74 14 60 16 Q46 14 34 20 Z" fill="${crest}" stroke="${INK}" stroke-width="2"/>`
    : `<path d="M34 50 Q34 20 60 18 Q86 20 86 50 Z" fill="${BR}" stroke="${INK}" stroke-width="2"/>
       <path d="M28 52 Q60 44 92 52 L90 58 Q60 52 30 58 Z" fill="${BR}" stroke="${INK}" stroke-width="2"/>
       <path d="M34 52 L34 70 Q40 72 42 66 L42 56 Z M86 52 L86 70 Q80 72 78 66 L78 56 Z" fill="${BR}" stroke="${INK}" stroke-width="2"/>
       <path d="M48 22 Q60 -2 74 22 Z" fill="${crest}" stroke="${INK}" stroke-width="2"/><path d="M52 18h16" stroke="${INK}"/>`;
  return `<svg viewBox="0 0 120 130" aria-hidden="true">
    <path d="M14 130 Q16 96 60 92 Q104 96 106 130 Z" fill="${colour}" stroke="${INK}" stroke-width="2"/>
    <path d="M44 92 L60 112 L76 92" fill="none" stroke="${INK}" stroke-width="2"/>
    <circle cx="60" cy="116" r="7" fill="${BR}" stroke="${INK}" stroke-width="1.5"/>
    <rect x="50" y="76" width="20" height="18" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="60" cy="58" rx="24" ry="27" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    <circle cx="51" cy="58" r="2.6" fill="${INK}"/><circle cx="69" cy="58" r="2.6" fill="${INK}"/>
    <path d="M51 72 Q60 76 69 72" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M45 51 L56 53 M75 51 L64 53" stroke="${INK}" stroke-width="2.4"/>
    ${helm}
    <text x="60" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="${INK}" font-family="Cinzel, serif">${esc0(emblem === 'owl' ? 'Α' : emblem)}</text>
  </svg>`;
}
const sideBust = (s, o) => bustSVG(SIDES[s].colour, SIDES[s].crest, GR, SIDES[s].emblem, o);

/* the climb: seven floors, the first at the bottom */
function towerHTML(side, at, done) {
  const F = FLOORS[side];
  return `<ol class="tower" aria-label="The seven battles">${F.map((f, i) => `<li class="fl${i < done ? ' done' : ''}${i === at ? ' now' : ''}${BOSS.includes(i) ? ' boss' : ''}">
    <span class="fn">${i + 1}</span><span class="fp">${esc0(f[0])}</span><span class="fc${GR ? ' lat' : ''}">${i < done ? '✓ ' : BOSS.includes(i) ? '👑 ' : ''}${esc(GR ? f[2] : f[1])}</span></li>`).reverse().join('')}</ol>`;
}

/* =====================================================================
   SETUP
   ===================================================================== */
function setup() {
  clearTimers();
  RUN = null;
  const saved = loadRun();
  setLevel(UI.loadSettings().level);
  UI.topbar(TITLE, SUB);
  const sideCards = Object.entries(SIDES).map(([id, S]) => `<button class="sidec" data-side="${id}" aria-pressed="${opt.side === id}" style="--sc:${S.colour}">
      <span class="bust">${sideBust(id)}</span><b>${esc0(S.name)}</b><span class="lat">${esc(S.native)}</span><span class="small">${esc0(S.about)}</span></button>`).join('');
  app.innerHTML = `
    ${saved ? `<section class="panel resume"><h2>Your campaign</h2>
      <p>You are fighting for <b>${esc0(SIDES[saved.side].name)}</b> at ${esc0(LC.LEVEL[saved.level].name)}, with ${saved.deck.length} cards, ${saved.morale} morale, and ${saved.floor} of 7 battles won.</p>
      <div class="row"><button class="btn primary big" id="resume">Carry on the campaign</button><button class="btn" id="abandon">Give it up and start again</button></div></section>` : ''}
    <section class="panel"><h2>Choose your side</h2><div class="sides">${sideCards}</div></section>
    <section class="panel"><h2>Level</h2>
      <div class="chips" id="lv">${levels().map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === LEVEL}">${esc0(l.name)}</button>`).join('')}</div>
      <p class="note">The level decides which words you can recruit and which forms you are asked about. ${esc0(LC.LEVEL[LEVEL].about || '')}</p></section>
    <section class="panel how"><h2>How it works</h2><div class="howgrid">
      <div><b>1. Recruit.</b> You are shown ${LANG} words. Type what a word means and it joins your army as a card.</div>
      <div><b>2. Fight.</b> Each turn you draw five cards and have three orders. To play a card, answer a question on its word.</div>
      <div><b>3. Drill.</b> At camp, drill a card to rank II by identifying its forms, then rank III by making them.</div>
      <div><b>4. Climb.</b> Win seven battles, one floor at a time, to ${GR ? 'win the war' : 'take Rome'}.</div></div>
      <div class="kinds">${Object.values(KIND).map(k => `<span class="kind" style="--kc:${k.colour}">${k.icon} <b>${k.name}s</b> ${esc0(k.short)}</span>`).join('')}</div>
      <p class="note">Rarer words are stronger: ★ is a ${GR ? 'Level 1' : 'Year 5'} word, and each later word list adds a ★. ${fame.played ? `Campaigns: <b>${fame.played}</b> · won: <b>${fame.won}</b> · best: floor <b>${fame.best}</b>.` : ''}</p></section>
    <div class="row end"><button class="btn primary big" id="go">${saved ? 'Start a new campaign' : 'Start the campaign!'}</button></div>`;
  app.querySelectorAll('[data-side]').forEach(b => b.onclick = () => { opt.side = b.dataset.side; saveOpt(); const y = scrollY; setup(); scrollTo(0, y); });
  $('lv').onclick = e => { const c = e.target.closest('[data-lv]'); if (!c) return; const s = UI.loadSettings(); s.level = c.dataset.lv; UI.saveSettings(s); const y = scrollY; setup(); scrollTo(0, y); };
  if ($('resume')) $('resume').onclick = () => { RUN = saved; setLevel(RUN.level); buildPool(); RUN.phase === 'camp' ? camp() : floorIntro(); };
  if ($('abandon')) $('abandon').onclick = () => { RUN = null; saveRun(); setup(); };
  $('go').onclick = () => {
    if (saved && !confirmed) { confirmed = true; $('go').textContent = 'Press again to give up your saved campaign'; return; }
    newRun();
  };
  let confirmed = false;
}
function newRun() {
  buildPool();
  RUN = { side: opt.side, level: LEVEL, floor: 0, morale: START_MORALE, max: START_MORALE, deck: [], missed: [], asked: 0, right: 0, phase: 'recruit', seen: [] };
  fame.played++; saveFame();
  recruitStart();
}

/* =====================================================================
   RECRUITING
   ===================================================================== */
/* words to offer: some rarer ones from the top of the level, some common; words got wrong come back first */
function offerWords(n, want) {
  const inDeck = new Set(RUN.deck.map(c => c.id));
  const fresh = POOL.filter(h => !inDeck.has(h.id) && !RUN.seen.includes(h.id));
  const pool = fresh.length >= n ? fresh : POOL.filter(h => !inDeck.has(h.id));
  const out = [];
  const back = RUN.missed.map(byId).filter(h => h && !inDeck.has(h.id) && pool.includes(h));
  if (back.length) out.push(LC.pick(back));
  const top = pool.filter(h => h.tier === Math.max(...pool.map(x => x.tier)));
  while (out.length < n) {
    const kinds = want && want.length ? want : null;
    let from = LC.rnd(5) < 2 && top.length ? top : pool;
    if (kinds) { const k = kinds[out.length % kinds.length]; const f = from.filter(h => kindOf(h) === k); if (f.length) from = f; else { const g = pool.filter(h => kindOf(h) === k); if (g.length) from = g; } }
    const h = LC.pick(from); if (!h) break;
    if (!out.includes(h)) out.push(h);
    if (out.length >= pool.length) break;
  }
  return out;
}
/* the start: recruit until the army has at least six cards, two of them verbs */
function recruitStart() {
  RUN.phase = 'recruit';
  const verbs = () => RUN.deck.filter(c => kindOf(byId(c.id)) === 'verb').length;
  let tries = 0;
  const next = () => {
    if (RUN.deck.length >= 7 && verbs() >= 2) return ready();
    if (tries >= 14) return topUp();
    tries++;
    const want = verbs() < 2 ? ['verb'] : RUN.deck.filter(c => kindOf(byId(c.id)) === 'noun').length < 2 ? ['noun'] : ['adj', 'adv', 'conj', 'prep', 'other', 'noun', 'verb'];
    const h = offerWords(1, [LC.pick(want)])[0];
    recruitOne(h, `Raise your army: ${RUN.deck.length} of 7 cards`, next);
  };
  next();
}
/* if a pupil has struggled, some veterans join anyway (with their meanings shown) */
function topUp() {
  const add = [];
  while (RUN.deck.length + add.length < 6 || RUN.deck.concat(add).filter(c => kindOf(byId(c.id)) === 'verb').length < 2) {
    const needVerb = RUN.deck.concat(add).filter(c => kindOf(byId(c.id)) === 'verb').length < 2;
    const h = LC.pick(POOL.filter(x => x.tier === POOL.reduce((m, y) => Math.min(m, y.tier), 9) && (!needVerb || kindOf(x) === 'verb') && !RUN.deck.concat(add).some(c => c.id === x.id)));
    if (!h) break; add.push({ id: h.id, rank: 1 });
  }
  RUN.deck.push(...add);
  app.innerHTML = `<section class="panel"><h2>Veterans join you</h2><p>These soldiers have come to help. Learn their meanings: you will need them in battle.</p>
    <div class="hand">${add.map(c => cardHTML(c, { meaning: true, disabled: true })).join('')}</div>
    <div class="row end"><button class="btn primary big" id="nx">Onwards!</button></div></section>`;
  $('nx').onclick = ready;
}
function ready() { RUN.phase = 'floor'; saveRun(); floorIntro(); }
function recruitOne(h, heading, next) {
  RUN.seen.push(h.id);
  UI.topbar(TITLE, GR ? 'Κατάλογος · recruit your army' : 'Dilectus · recruit your army');
  const card = { id: h.id, rank: 1 };
  app.innerHTML = `<section class="panel"><h2>${esc0(heading)}</h2>
    <div class="recruit"><div class="rcard">${cardHTML(card, { disabled: true, cls: 'big' })}</div><div class="rq" id="q"></div></div>
    <h3 class="decklabel">Your army (${RUN.deck.length})</h3><div class="hand small">${RUN.deck.map(c => cardHTML(c, { disabled: true })).join('') || '<span class="note">No one yet.</span>'}</div></section>`;
  ask($('q'), qTypeMeaning(h), (ok, fb) => {
    if (ok) { RUN.deck.push(card); unmiss(h.id); UI.say(fb, fb.innerHTML + ` <b>${esc(h.lat)}</b> joins your army!`, true); }
    else { miss(h.id); fb.innerHTML += ' This word will come back later.'; }
    then(fb, ok, next, 'Next recruit');
  }, { button: 'Recruit!' });
}

/* =====================================================================
   A FLOOR: the battle
   ===================================================================== */
function foeFor(i) {
  const f = FLOORS[RUN.side][i], boss = BOSS.includes(i), n = i + 1;
  const hp = Math.round((16 + 9 * n) * (boss ? 1.25 : 1));
  const atk = 3 + 2 * n;
  return { place: f[0], name: f[1], full: f[2], about: f[3], boss, hp, max: hp, block: 0, atk, step: 0,
    plan: boss ? ['atk', 'big', 'fort', 'atk', 'big', 'atk'] : (n < 3 ? ['atk', 'atk', 'fort'] : ['atk', 'fort', 'atk', 'big']) };
}
function intentOf(F) {
  const k = F.plan[F.step % F.plan.length];
  if (k === 'atk') return { k, n: F.atk, text: `will attack for ${F.atk}`, icon: '⚔️' };
  if (k === 'big') return { k, n: Math.round(F.atk * 1.7), text: `is charging: will attack for ${Math.round(F.atk * 1.7)}`, icon: '💥' };
  return { k, n: 3 + 2 * (RUN.floor + 1), text: `will dig in (block ${3 + 2 * (RUN.floor + 1)}) and attack for ${Math.ceil(F.atk / 2)}`, icon: '🏰' };
}
function floorIntro() {
  clearTimers();
  RUN.phase = 'floor'; saveRun();
  const F = foeFor(RUN.floor), fs = SIDES[SIDES[RUN.side].foeSide];
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel intro"><div class="introgrid">
      <div>${towerHTML(RUN.side, RUN.floor, RUN.floor)}</div>
      <div class="foeintro"><div class="bust big">${bustSVG(fs.colour, fs.crest, GR, fs.emblem)}</div>
        <h2>Battle ${RUN.floor + 1} of 7: ${esc0(F.place)}</h2>
        <p>${F.boss ? '👑 <b>A great battle!</b> ' : ''}You face <b class="${GR ? 'lat' : ''}">${esc(F.full)}</b>, ${esc0(F.about)}.</p>
        <p class="note">Their strength: ${F.hp} · Your morale: ${RUN.morale} of ${RUN.max} · Your army: ${RUN.deck.length} cards</p>
        <div class="row"><button class="btn primary big" id="fight">${GR ? 'Into battle! (εἰς μάχην)' : 'Ad arma! (to arms)'}</button><button class="btn" id="quit">Save and leave</button></div></div></div></section>`;
  $('fight').onclick = () => battle(F);
  $('quit').onclick = setup;
  $('fight').focus({ preventScroll: true });
}
let B = null;
function battle(F) {
  RUN.phase = 'floor';
  B = { F, draw: LC.shuffle(RUN.deck.map(c => c)), hand: [], discard: [], orders: 0, block: 0, bNoun: 0, bVerb: 0, turn: 0, busy: false, log: [] };
  startTurn();
}
function drawCards(n) {
  for (let i = 0; i < n; i++) {
    if (!B.draw.length) { if (!B.discard.length) return; B.draw = LC.shuffle(B.discard); B.discard = []; }
    B.hand.push(B.draw.pop());
  }
}
function startTurn() {
  B.turn++; B.orders = 3; B.block = 0; B.bNoun = 0; B.bVerb = 0;
  drawCards(5 - B.hand.length);
  render();
}
function render(msg) {
  const F = B.F, fs = SIDES[SIDES[RUN.side].foeSide], me = SIDES[RUN.side], I = intentOf(F);
  UI.topbar(TITLE, `Battle ${RUN.floor + 1} of 7 · ${F.place}`);
  const bar = (n, m, cls) => `<div class="hp ${cls || ''}"><i style="width:${Math.max(0, n / m * 100)}%"></i><span>${Math.max(0, n)} / ${m}</span></div>`;
  app.innerHTML = `<div class="field">
      <div class="side me"><div class="bust">${sideBust(RUN.side)}</div><div class="sinfo"><b>${esc0(me.name)}</b> <span class="note">morale</span>${bar(RUN.morale, RUN.max, RUN.morale < RUN.max / 3 ? 'low' : '')}
        <div class="status">${B.block ? `<span class="tag blk">🛡️ ${B.block}</span>` : ''}${B.bNoun ? `<span class="tag">✨ next noun +${B.bNoun}</span>` : ''}${B.bVerb ? `<span class="tag">🔥 next verb +${B.bVerb}</span>` : ''}</div></div></div>
      <div class="vs">vs</div>
      <div class="side foe" id="foe"><div class="bust">${bustSVG(fs.colour, fs.crest, GR, fs.emblem)}</div><div class="sinfo"><b class="${GR ? 'lat' : ''}">${esc(GR ? F.full : F.name)}</b>${F.boss ? ' 👑' : ''} <span class="note">strength</span>${bar(F.hp, F.max, 'foe')}
        <div class="status">${F.block ? `<span class="tag blk">🏰 ${F.block}</span>` : ''}<span class="tag intent" title="What they will do at the end of your turn">${I.icon} ${esc0(I.text)}</span></div></div></div>
    </div>
    <section class="panel play">
      <div class="row orders"><span class="ord">Orders left: ${'<i class="o on"></i>'.repeat(B.orders)}${'<i class="o"></i>'.repeat(Math.max(0, 3 - B.orders))}</span>
        <span class="note">Draw pile ${B.draw.length} · used ${B.discard.length}</span><span class="spacer" style="flex:1"></span><button class="btn" id="end">End turn</button></div>
      <p class="note msg" id="msg" aria-live="polite">${msg || (B.orders ? 'Choose a card to play. You must answer a question on its word.' : 'No orders left: end your turn.')}</p>
      <div class="hand" id="hand">${B.hand.map((c, i) => cardHTML(c, { attr: `data-i="${i}"`, disabled: !B.orders })).join('')}</div>
      <div id="q" class="bq"></div>
    </section>`;
  $('end').onclick = () => { if (!B.busy) foeTurn(); };
  app.querySelectorAll('#hand .card').forEach(b => b.onclick = () => playCard(+b.dataset.i));
  if (!B.orders || !B.hand.length) $('end').classList.add('primary');
}
function playCard(i) {
  if (B.busy || !B.orders) return;
  const card = B.hand[i]; if (!card) return;
  B.busy = true;
  app.querySelectorAll('#hand .card').forEach((b, k) => { b.disabled = true; if (k === i) b.classList.add('chosen'); });
  $('end').disabled = true;
  const h = byId(card.id), q = battleQ(card);
  $('q').scrollIntoView && later(() => $('q') && $('q').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  ask($('q'), q, (ok, fb) => {
    B.orders--;
    B.hand.splice(i, 1); B.discard.push(card);
    let msg;
    if (ok) { unmiss(h.id); msg = apply(card); fb.innerHTML += ' ' + msg; }
    else { miss(h.id); B.log.push(h.id); msg = `${h.lat} lost its nerve: the order is wasted.`; fb.innerHTML += ' The order is wasted.'; }
    then(fb, ok, () => {
      B.busy = false;
      if (B.F.hp <= 0) return won();
      if (!B.orders || !B.hand.length) { render(msg); later(foeTurn, 700); return; }
      render(msg);
    }, 'Carry on');
  });
}
function hitFoe(n) {
  const F = B.F, blocked = Math.min(F.block, n);
  F.block -= blocked; F.hp -= (n - blocked);
  return blocked ? `${n - blocked} damage (${blocked} blocked)` : `${n} damage`;
}
function apply(card) {
  const h = byId(card.id), p = power(card), k = kindOf(h);
  if (k === 'verb') { const n = p + B.bVerb; const boosted = B.bVerb; B.bVerb = 0; return `⚔️ ${h.lat} strikes: ${hitFoe(n)}${boosted ? ` (with +${boosted} from your adverb)` : ''}!`; }
  if (k === 'noun') { const n = p + B.bNoun; const boosted = B.bNoun; B.bNoun = 0; B.block += n; return `🛡️ ${h.lat} defends: +${n} block${boosted ? ` (with +${boosted} from your adjective)` : ''}.`; }
  if (k === 'adj') { B.bNoun += p; return `✨ Your next noun will defend for ${p} more.`; }
  if (k === 'adv') { B.bVerb += p; return `🔥 Your next verb will attack for ${p} more.`; }
  if (k === 'conj') { const x = card.rank >= 2 ? 2 : 1; B.orders += 1 + x; return `🔗 ${h.lat} joins your orders: +${x} order${x > 1 ? 's' : ''}.`; }
  if (k === 'prep') { B.orders += 1; const x = card.rank >= 2 ? 3 : 2; drawCards(x); return `🧭 Free order: you draw ${x} cards.`; }
  B.block += p; return `🎯 ${h.lat}: ${hitFoe(p)}, and +${p} block.`;
}
function foeTurn() {
  if (B.busy) return;
  B.busy = true;
  const F = B.F, I = intentOf(F);
  B.discard.push(...B.hand); B.hand = [];
  F.block = 0;
  let dmg = I.k === 'fort' ? Math.ceil(F.atk / 2) : I.n;
  if (I.k === 'fort') F.block = I.n;
  const blocked = Math.min(B.block, dmg); dmg -= blocked;
  RUN.morale -= dmg;
  F.step++;
  const msg = `${I.icon} ${GR ? F.full : F.name} ${I.k === 'fort' ? `digs in (block ${I.n}) and attacks` : 'attacks'}: you lose ${dmg} morale${blocked ? ` (${blocked} blocked)` : ''}.`;
  B.busy = false;
  if (RUN.morale <= 0) { RUN.morale = 0; return lost(); }
  const foe = $('foe'); if (foe) foe.classList.add('lunge');
  later(() => { startTurn(); $('msg').textContent = msg; }, 450);
}
function won() {
  clearTimers();
  const F = B.F;
  RUN.floor++;
  fame.best = Math.max(fame.best, RUN.floor);
  const heal = 4; RUN.morale = Math.min(RUN.max, RUN.morale + heal);
  if (RUN.floor >= 7) { fame.won++; saveFame(); return victory(); }
  saveFame();
  RUN.phase = 'camp'; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result"><h2>Victory at ${esc0(F.place)}!</h2>
    <p>${esc(GR ? F.full : F.name)} is beaten. Your army recovers ${heal} morale (${RUN.morale} of ${RUN.max}).</p>
    ${towerHTML(RUN.side, RUN.floor, RUN.floor)}
    ${reviewHTML(B.log)}
    <div class="row end"><button class="btn primary big" id="nx">To camp</button></div></section>`;
  if (UI.confetti) UI.confetti();
  $('nx').onclick = camp; $('nx').focus({ preventScroll: true });
}
function reviewHTML(ids) {
  const hs = LC.uniq(ids).map(byId).filter(Boolean);
  if (!hs.length) return '';
  return `<div class="review"><h3>Words to learn</h3><ul>${hs.map(h => `<li><b class="lat">${esc(h.dict || h.lat)}</b>: ${esc0(h.en)}</li>`).join('')}</ul></div>`;
}
function lost() {
  clearTimers();
  const F = B.F, reached = RUN.floor;
  const log = RUN.missed.slice();
  RUN = null; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result"><h2>Defeat at ${esc0(F.place)}</h2>
    <p>Your army’s morale has broken, and ${esc(GR ? F.full : F.name)} holds the field. You won ${reached} of 7 battles.${fame.best ? ` Your best is ${fame.best}.` : ''}</p>
    ${reviewHTML(log)}
    <div class="row end"><button class="btn primary big" id="again">Raise a new army</button></div></section>`;
  $('again').onclick = setup;
}
function victory() {
  const side = SIDES[RUN.side], acc = RUN.asked ? Math.round(RUN.right / RUN.asked * 100) : 0;
  const deck = RUN.deck.slice().sort((a, b) => power(b) - power(a));
  RUN = null; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result win"><div class="bust big">${bustSVG(side.colour, side.crest, GR, side.emblem)}</div>
    <h2>${GR ? (side.name === 'Athens' ? 'Athens wins the war!' : 'Sparta wins the war!') : (side.name === 'Sulla' ? 'Sulla takes Rome!' : 'Marius takes Rome!')}</h2>
    <p>${GR ? 'All seven battles are won.' : 'All seven battles are won, and you are master of Rome.'} You answered ${acc}% of the questions correctly.</p>
    <p class="note">${GR ? 'In fact Sparta won the Peloponnesian War, at Aegospotami in 405 BC; Athens surrendered the next year.' : 'In fact Marius took Rome in 87 BC and died soon after; Sulla took it back in 82 BC and made himself dictator.'}</p>
    <h3>Your army</h3><div class="hand small">${deck.map(c => cardHTML(c, { disabled: true, meaning: true })).join('')}</div>
    <div class="row end"><button class="btn primary big" id="again">A new campaign</button></div></section>`;
  if (UI.confetti) UI.confetti();
  $('again').onclick = setup;
}

/* =====================================================================
   CAMP: recruit, drill or rest
   ===================================================================== */
function camp() {
  clearTimers();
  RUN.phase = 'camp'; saveRun();
  UI.topbar(TITLE, GR ? 'Στρατόπεδον · the camp' : 'Castra · the camp');
  const canDrill = RUN.deck.some(c => c.rank < maxRank(byId(c.id)));
  app.innerHTML = `<section class="panel"><h2>${GR ? 'Στρατόπεδον' : 'Castra'} <span>the camp before battle ${RUN.floor + 1}</span></h2>
    <p>Morale ${RUN.morale} of ${RUN.max} · ${RUN.deck.length} cards. Choose <b>one</b> thing to do before the next battle.</p>
    <div class="campopts">
      <button class="campo" id="c-rec"><span class="ci">📜</span><b>Recruit</b><span>Three new words. Give each meaning to add it to your army.</span></button>
      <button class="campo" id="c-drill" ${canDrill ? '' : 'disabled'}><span class="ci">🏋️</span><b>Drill</b><span>Choose a card and answer two questions on its forms to raise its rank.</span></button>
      <button class="campo" id="c-rest"><span class="ci">🔥</span><b>Rest and revise</b><span>${RUN.missed.length ? `Revise ${Math.min(5, RUN.missed.length)} word${RUN.missed.length === 1 ? '' : 's'} you got wrong.` : 'Revise four words from your army.'} Each right answer restores 5 morale.</span></button>
    </div></section>
    <section class="panel"><h2>Your army</h2><div class="hand small">${RUN.deck.map(c => cardHTML(c, { disabled: true, meaning: true })).join('')}</div>
      <div class="row end" style="margin-top:12px"><button class="btn" id="quit">Save and leave</button></div></section>`;
  $('c-rec').onclick = campRecruit;
  $('c-drill').onclick = campDrill;
  $('c-rest').onclick = campRest;
  $('quit').onclick = setup;
}
function campRecruit() {
  const words = offerWords(3, LC.shuffle(['verb', 'noun', 'adj', 'adv', 'conj', 'prep', 'other', 'verb', 'noun']).slice(0, 3));
  let i = 0;
  const next = () => { if (i >= words.length) return ready(); const h = words[i++]; recruitOne(h, `Recruit ${i} of ${words.length}`, next); };
  next();
}
function campDrill() {
  UI.topbar(TITLE, GR ? 'Γυμνασία · drill' : 'Exercitatio · drill');
  app.innerHTML = `<section class="panel"><h2>Drill <span>choose a card to train</span></h2>
    <p class="note">Rank I to II: ${'identify forms of the word (words that do not change: type the ' + LANG + ' for the English)'}. Rank II to III: make forms of the word. Two right answers raise the rank, and each rank makes a card stronger (×1.5, then ×2).</p>
    <div class="hand">${RUN.deck.map((c, i) => { const can = c.rank < maxRank(byId(c.id)); return cardHTML(c, { attr: `data-i="${i}"`, disabled: !can, meaning: true, cls: can ? '' : 'maxed' }); }).join('')}</div>
    <div class="row end" style="margin-top:12px"><button class="btn" id="back">Back to camp</button></div></section>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => drill(RUN.deck[+b.dataset.i]));
  $('back').onclick = camp;
}
function drill(card) {
  const h = byId(card.id), to = card.rank + 1;
  let n = 0, right = 0;
  const step = () => {
    if (n >= 2) return finish();
    n++;
    app.innerHTML = `<section class="panel"><h2>Drill: ${esc(h.lat)} <span>question ${n} of 2 · towards rank ${['', 'I', 'II', 'III'][to]}</span></h2>
      <div class="recruit"><div class="rcard">${cardHTML(card, { disabled: true, cls: 'big' })}</div><div class="rq" id="q"></div></div></section>`;
    ask($('q'), drillQ(h, to), (ok, fb) => { if (ok) right++; else miss(h.id); then(fb, ok, step, n < 2 ? 'Next question' : 'See the result'); });
  };
  const finish = () => {
    const up = right === 2;
    if (up) { card.rank = to; unmiss(h.id); }
    app.innerHTML = `<section class="panel result"><h2>${up ? `${esc(h.lat)} is now rank ${['', 'I', 'II', 'III'][to]}!` : 'Not this time'}</h2>
      <p>${up ? 'Both answers were right.' : `You got ${right} of 2 right. The card keeps its rank: try again at the next camp.`}</p>
      <div class="hand">${cardHTML(card, { disabled: true, meaning: true, cls: 'big' })}</div>
      <div class="row end"><button class="btn primary big" id="nx">Onwards!</button></div></section>`;
    $('nx').onclick = ready; $('nx').focus({ preventScroll: true });
  };
  step();
}
function campRest() {
  const ids = RUN.missed.length ? LC.shuffle(RUN.missed).slice(0, 5) : LC.shuffle(RUN.deck.map(c => c.id)).slice(0, 4);
  let i = 0, got = 0;
  const step = () => {
    if (i >= ids.length) {
      app.innerHTML = `<section class="panel result"><h2>Rested</h2><p>You got ${got} of ${ids.length} right, and your army recovers ${got * 5} morale (${RUN.morale} of ${RUN.max}).</p>
        <div class="row end"><button class="btn primary big" id="nx">Onwards!</button></div></section>`;
      $('nx').onclick = ready; $('nx').focus({ preventScroll: true });
      return;
    }
    const h = byId(ids[i++]);
    app.innerHTML = `<section class="panel"><h2>Rest and revise <span>word ${i} of ${ids.length} · morale ${RUN.morale} of ${RUN.max}</span></h2><div id="q"></div></section>`;
    ask($('q'), qTypeMeaning(h), (ok, fb) => {
      if (ok) { got++; RUN.morale = Math.min(RUN.max, RUN.morale + 5); unmiss(h.id); fb.innerHTML += ' +5 morale.'; }
      then(fb, ok, step, 'Next word');
    });
  };
  step();
}

setLevel(UI.loadSettings().level);
setup();
})();
