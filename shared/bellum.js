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
const cardMax = c => c.sp ? 1 : maxRank(byId(c.id));

/* ---------- special cards: superlatives (from adjectives) and imperatives (from verbs) ---------- */
const taught = id => !!(LC.TOPIC && LC.TOPIC[id]) && LI >= LC.lvIndex(LC.TOPIC[id].from);
function itemsOf(h, title) {
  try { const t = E.table(h).find(s => s.items && new RegExp('^' + title, 'i').test(s.title)); return t ? t.items : []; } catch (e) { return []; }
}
const supOf = h => { const it = itemsOf(h, 'Comparison').find(x => /superlative/.test(x[1])); return it ? it[0] : ''; };
const impsOf = h => itemsOf(h, 'Imperative').filter(x => /singular|plural/.test(x[1])).map(x => ({ f: x[0], num: /plural/.test(x[1]) ? 'plural' : 'singular', en: x[2] }));
const SUP_COST = 4, COMP_COST = 2;
const compOf = h => { const it = itemsOf(h, 'Comparison').find(x => /comparative/.test(x[1])); return it ? it[0] : ''; };
const COST = { sup: SUP_COST, comp: COMP_COST };
const firstEn = h => String(h.en).split(/[,;]/)[0].replace(/\(.*?\)/g, '').trim();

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
  other: { name: 'Little word', short: 'attack and defend a little.', icon: '🎯', colour: '#6b604c', what: p => `Attack for ${p} and defend for ${p}.` },
  comp: { name: 'Comparative', pl: 'Comparatives', short: `double your next verb, noun or little word, for ${COMP_COST} morale.`, icon: '🥈', colour: '#7d8790', what: () => `Doubles your next verb, noun or little word. Costs ${COMP_COST} morale.` },
  sup: { name: 'Superlative', pl: 'Superlatives', short: `triple your next verb, noun or little word, for ${SUP_COST} morale.`, icon: '👑', colour: '#b8860b', what: () => `Triples your next verb, noun or little word. Costs ${SUP_COST} morale.` },
  imp: { name: 'Rally!', pl: 'Imperatives (Rally!)', short: 'restore morale.', icon: '📣', colour: '#c2255c', what: p => `Rally! Restore ${p} morale.` }
};
const cardKind = c => c.sp || kindOf(byId(c.id));
function power(card) {
  const h = byId(card.id), r = rarity(h), k = cardKind(card);
  const base = (k === 'verb' || k === 'noun') ? 4 + 2 * r : k === 'other' ? 1 + r : k === 'imp' ? 4 + 2 * r : k === 'sup' || k === 'comp' ? 3 : 2 + r;
  return Math.round(base * MULT[card.rank]);
}
const POS_LABEL = h => ({ 'question word': 'question word' })[h.pos] || h.pos;
/* the word a card shows: the superlative or the imperative for special cards */
const cardWord = c => { const h = byId(c.id); if (c.sp === 'sup') return supOf(h) || h.lat; if (c.sp === 'comp') return compOf(h) || h.lat; if (c.sp === 'imp') { const i = impsOf(h)[0]; return (i ? i.f : h.lat) + '!'; } return h.lat; };
function cardHTML(card, o) {
  o = o || {};
  const h = byId(card.id), k = KIND[cardKind(card)], r = rarity(h), p = power(card);
  const stars = '★'.repeat(r);
  const pips = card.sp ? '★' : ['', 'I', 'II', 'III'][card.rank];
  /* a special card shows its dictionary word, so the superlative or imperative is not given away */
  const pos = card.sp === 'sup' ? 'superlative card' : card.sp === 'comp' ? 'comparative card' : card.sp === 'imp' ? 'Rally! card' : POS_LABEL(h);
  const en = card.sp ? `${cardWord(card)} ${card.sp === 'sup' ? `“very ${firstEn(h)}”` : card.sp === 'comp' ? `“more ${firstEn(h)}”` : `“${(impsOf(h)[0] || {}).en || h.en}”`}` : h.en;
  return `<button class="card${card.sp ? ' special' : ''}${o.cls ? ' ' + o.cls : ''}" style="--kc:${k.colour}" ${o.attr || ''} ${o.disabled ? 'disabled' : ''}>
    <span class="ctop"><span class="cicon" aria-hidden="true">${k.icon}</span><span class="crank" title="${card.sp ? 'Special card' : 'Rank ' + pips}">${pips}</span></span>
    <span class="cword lat">${esc(h.lat)}</span>
    <span class="cpos">${esc(pos)}</span>
    ${o.meaning ? `<span class="cen">${esc0(en)}</span>` : ''}
    <span class="cwhat">${esc0(k.what(p, card.rank))}</span>
    <span class="cfoot"><span class="cstars" title="Rarity: ${r} of ${TIERS.length} (${esc0(E.TIER_NAME ? (E.TIER_NAME[h.tier] || '') : '')} word)">${stars}</span><span class="cpow">${card.sp === 'sup' ? '×3' : card.sp === 'comp' ? '×2' : ['adj', 'adv', 'verb', 'noun', 'other', 'imp'].includes(cardKind(card)) ? p : ''}</span></span>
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
const cellForms = c => String(c.f).split(/\s*\/\s*/);
const tablesTopic = h => h.pos === 'verb' ? ['tables:verb', 'Verb tables'] : ['tables:noun', 'Noun tables'];
function qMakeFrom(h, cells) {
  const pool = cells.filter(c => TL.normT(cellForms(c)[0]) !== TL.normT(h.lat) || LC.rnd(4) === 0);
  const c = LC.pick(pool.length ? pool : cells), [tp, tl] = tablesTopic(h);
  return { kind: 'type', ask: `Type this form of ${h.pos === 'verb' ? h.lat : (h.dict || h.lat)} (“${h.en}”)`, prompt: c.d, lat: false, greekInput: GR, answer: c.f, show: c.f,
    check: t => TL.matchTarget(t, c.f) ? 'exact' : '', explain: `The ${c.d} of ${h.lat} is ${c.f}.`, topic: tp, topicLabel: tl };
}
function qMake(h) { return qMakeFrom(h, cellsOf(h)); }
/* a form whose description passes test, or null if the word has none at this level */
function qMakeWhere(h, test) { const cells = cellsOf(h).filter(c => test(c.d)); return cells.length ? qMakeFrom(h, cells) : null; }
/* rank III adjectives: make the adjective agree with a noun ("bonus" with "puellas") */
const genderOf = n => { const m = /noun, (masculine|feminine|neuter)$/.exec(n.cls || ''); return m ? m[1] : ''; };
function qAgree(adj) {
  const acells = cellsOf(adj), nouns = POOL.filter(x => x.pos === 'noun' && genderOf(x));
  for (let tries = 0; tries < 20 && nouns.length; tries++) {
    const n = LC.pick(nouns), g = genderOf(n), ncells = cellsOf(n);
    if (!ncells.length) continue;
    const c = LC.pick(ncells), form = LC.pick(cellForms(c)), fk = TL.normT(form);
    const parses = LC.uniq(ncells.filter(x => formsKey(x.f).includes(fk)).map(x => x.d));
    const answers = LC.uniq(acells.filter(a => parses.some(d => a.d === g + ' ' + d)).flatMap(cellForms));
    if (!answers.length) continue;
    const main = acells.find(a => a.d === g + ' ' + c.d), ans = main ? cellForms(main)[0] : answers[0];
    return { kind: 'type', ask: `Make ${adj.lat} (“${adj.en}”) agree with this noun`, prompt: form, lat: true, greekInput: GR, answer: ans, show: answers.join(' or '), agree: true,
      check: t => TL.matchTarget(t, answers) ? 'exact' : '',
      explain: `${form} (“${n.en}”) is ${g} ${parses.join(' or ')}, so ${adj.lat} becomes ${answers.join(' or ')}.`, topic: 'tables:noun', topicLabel: 'Adjective agreement' };
  }
  return qMake(adj);
}
const rank3Q = h => h.pos === 'adjective' ? qAgree(h) : qMake(h);
/* special cards */
function qSup(h) {
  const s = supOf(h);
  return { kind: 'type', ask: `Type the superlative of this adjective (“very ${firstEn(h)}”)`, prompt: h.dict || h.lat, lat: true, greekInput: GR, answer: s, show: s,
    check: t => TL.matchTarget(t, s) ? 'exact' : '', explain: `The superlative of ${h.lat} is ${s}, “very ${firstEn(h)}”.`, topic: 'comp', showExplain: true };
}
function qImp(h) {
  const i = LC.pick(impsOf(h));
  return { kind: 'type', ask: `Type the imperative ${i.num} of this verb (“${i.en}”)`, prompt: h.lat, lat: true, greekInput: GR, answer: i.f, show: i.f,
    check: t => TL.matchTarget(t, i.f) ? 'exact' : '', explain: `The imperative ${i.num} of ${h.lat} is ${i.f}, “${i.en}”.`, topic: 'v_imper', showExplain: true };
}
function qComp(h) {
  const s = compOf(h);
  return { kind: 'type', ask: `Type the comparative of this adjective (“more ${firstEn(h)}”)`, prompt: h.dict || h.lat, lat: true, greekInput: GR, answer: s, show: s,
    check: t => TL.matchTarget(t, s) ? 'exact' : '', explain: `The comparative of ${h.lat} is ${s}, “more ${firstEn(h)}”.`, topic: 'comp', showExplain: true };
}
const specialQ = c => c.sp === 'sup' ? qSup(byId(c.id)) : c.sp === 'comp' ? qComp(byId(c.id)) : qImp(byId(c.id));
/* the question for playing a card, by its rank (a boss's trial can change it) */
function battleQ(card) {
  const h = byId(card.id);
  if (card.sp) return specialQ(card);
  const T = B && B.F && B.F.trial;
  if (T && T.k === 'tense' && h.pos === 'verb') { const q = qMakeWhere(h, d => T.re.test(d) && !/subjunctive|passive/.test(d)); if (q) return Object.assign(q, { trial: true }); }
  if (T && T.k === 'case' && h.pos === 'noun') { const q = qMakeWhere(h, d => d.startsWith(T.c + ' ')); if (q) return Object.assign(q, { trial: true }); }
  if (card.rank >= 3) return rank3Q(h);
  if (card.rank === 2) return inflects(h) ? qIdentify(h) : qTypeWord(h);
  return qChooseMeaning(h);
}
/* the questions for drilling a card up to the next rank */
const drillQ = (h, toRank) => toRank === 3 ? rank3Q(h) : (inflects(h) ? qIdentify(h) : qTypeWord(h));

/* ask a question in el; done(ok, feedbackEl, timeLeft 0–1) after the pupil answers.
   o.secs: a timer (a late answer counts as wrong) */
function ask(el, q, done, o) {
  o = o || {};
  let finished = false, raf = 0, t0 = 0;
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
  if (q.trial) el.querySelector('.qbox').insertAdjacentHTML('afterbegin', '<div class="trialq">📜 The enemy’s trial</div>');
  let left = 1;
  if (o.secs) {
    el.querySelector('.qbox').insertAdjacentHTML('afterbegin', '<div class="timer" id="tmr"><i></i></div>');
    const bar = el.querySelector('#tmr');
    t0 = performance.now();
    const tick = now => {
      if (finished || !bar.isConnected) return;
      left = Math.max(0, 1 - (now - t0) / (o.secs * 1000));
      bar.firstElementChild.style.width = left * 100 + '%'; bar.classList.toggle('hurry', left < .25);
      if (left <= 0) {
        finished = true;
        if (q.kind === 'mc') UI.markOptions(el, q, -1);
        else { el.querySelector('#ans').disabled = true; el.querySelector('#chk').disabled = true; }
        finish(false, false, '(too slow)', true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  function finish(ok, close, given, late) {
    cancelAnimationFrame(raf);
    if (o.secs && !late) left = Math.max(0, 1 - (performance.now() - t0) / (o.secs * 1000));
    if (window.Progress) Progress.record({ ok, given, ask: q.ask, prompt: q.prompt, answer: q.show, lat: q.lat, explain: q.explain, topic: q.topic, topicLabel: q.topicLabel || topicLabel(q.topic) });
    if (RUN) { RUN.asked++; if (ok) RUN.right++; }
    const fb = el.querySelector('#fb');
    const ans = `<b class="${q.english ? '' : 'lat'}">${esc(String(q.show).replace(/\.$/, ''))}</b>`;
    const why = (q.kind === 'mc' && q.long) || q.agree || q.showExplain ? ' ' + esc0(q.explain) : '';
    UI.say(fb, ok ? (close ? `Right! (Check the spelling: ${ans}.)` : 'Right!') + ((q.kind === 'mc' && q.long) ? why : '')
      : `${late ? 'Too slow! ' : 'Not quite: '}it is ${ans}.${why}`, ok);
    done(ok, fb, late ? 0 : left);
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
let fame = { best: 0, won: 0, played: 0, endless: 0 };
try { Object.assign(fame, JSON.parse(localStorage.getItem(STORE + '-fame') || '{}')); } catch (e) {}
const saveFame = () => { try { localStorage.setItem(STORE + '-fame', JSON.stringify(fame)); } catch (e) {} };
function saveRun() {
  try {
    if (!RUN) { localStorage.removeItem(STORE + '-run'); return; }
    const r = Object.assign({}, RUN, { deck: RUN.deck.map(c => ({ id: c.id, lat: byId(c.id).lat, rank: c.rank, sp: c.sp })) });
    localStorage.setItem(STORE + '-run', JSON.stringify(r));
  } catch (e) {}
}
function loadRun() {
  try {
    const r = JSON.parse(localStorage.getItem(STORE + '-run') || 'null');
    if (!r || !SIDES[r.side] || !LC.LEVEL[r.level]) return null;
    r.deck = (r.deck || []).filter(c => byId(c.id) && byId(c.id).lat === c.lat).map(c => (c.sp ? { id: c.id, rank: 1, sp: c.sp } : { id: c.id, rank: c.rank || 1 }));
    if (r.deck.length < 4) return null;
    r.missed = (r.missed || []).filter(id => byId(id));
    return r;
  } catch (e) { return null; }
}
const opt = { side: GR ? 'athens' : 'sulla', mode: 'campaign', diff: 'normal', timer: 'off' };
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
  const F = FLOORS[side], base = Math.floor(at / 7) * 7;
  return `<ol class="tower" aria-label="The battles">${F.map((f, j) => { const i = base + j;
    return `<li class="fl${i < done ? ' done' : ''}${i === at ? ' now' : ''}${BOSS.includes(j) ? ' boss' : ''}">
    <span class="fn">${i + 1}</span><span class="fp">${esc0(f[0])}</span><span class="fc${GR ? ' lat' : ''}">${i < done ? '✓ ' : BOSS.includes(j) ? '👑 ' : ''}${esc(GR ? f[2] : f[1])}</span></li>`; }).reverse().join('')}</ol>`;
}

/* =====================================================================
   SETTINGS
   ===================================================================== */
const DIFF = {
  easy: { name: 'Easy', hp: .75, atk: .75, morale: 50, about: 'weaker enemies and 50 morale' },
  normal: { name: 'Normal', hp: 1, atk: 1, morale: 40, about: '40 morale' },
  hard: { name: 'Hard', hp: 1.25, atk: 1.25, morale: 35, about: 'stronger enemies and only 35 morale' }
};
const MODES = { campaign: ['Campaign', GR ? 'seven battles to win the war' : 'seven battles to take Rome'], endless: ['Endless', 'battle after battle, each one harder: how far can you get?'] };
const TIMER_SECS = 20;
const endless = () => RUN && RUN.mode === 'endless';
const battleName = i => `Battle ${i + 1}${endless() ? '' : ' of 7'}`;
/* every third camp is a grand camp: recruit, drill and rest, once each */
const grandCamp = () => RUN.floor % 3 === 0;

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
  const chips = (key, list) => `<div class="chips" data-key="${key}">${Object.entries(list).map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${opt[key] === v}">${esc0(l)}</button>`).join('')}</div>`;
  app.innerHTML = `
    ${saved ? `<section class="panel resume"><h2>Your ${saved.mode === 'endless' ? 'endless campaign' : 'campaign'}</h2>
      <p>You are fighting for <b>${esc0(SIDES[saved.side].name)}</b> at ${esc0(LC.LEVEL[saved.level].name)} (${esc0((DIFF[saved.diff] || DIFF.normal).name)}), with ${saved.deck.length} cards and ${saved.morale} morale. ${saved.floor} battle${saved.floor === 1 ? '' : 's'} won${saved.mode === 'endless' ? '' : ' of 7'}.</p>
      <div class="row"><button class="btn primary big" id="resume">Carry on</button><button class="btn" id="abandon">Give it up and start again</button></div></section>` : ''}
    <section class="panel"><h2>Choose your side</h2><div class="sides">${sideCards}</div></section>
    <section class="panel"><h2>Level</h2>
      <div class="chips" id="lv">${levels().map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === LEVEL}">${esc0(l.name)}</button>`).join('')}</div>
      <p class="note">The level decides which words you can recruit and which forms you are asked about. ${esc0(LC.LEVEL[LEVEL].about || '')}</p></section>
    <section class="panel"><h2>Your war</h2>
      <div class="setgrid">
        <div><div class="label">Length</div>${chips('mode', Object.fromEntries(Object.entries(MODES).map(([k, v]) => [k, v[0]])))}<p class="note">${esc0(MODES[opt.mode][1])}.</p></div>
        <div><div class="label">Difficulty</div>${chips('diff', Object.fromEntries(Object.entries(DIFF).map(([k, v]) => [k, v.name])))}<p class="note">${esc0(DIFF[opt.diff].name)}: ${esc0(DIFF[opt.diff].about)}.</p></div>
        <div><div class="label">Timer</div>${chips('timer', { off: 'No timer', on: `${TIMER_SECS} seconds` })}<p class="note">${opt.timer === 'on' ? `In battle you have ${TIMER_SECS} seconds for each question. Answer in the first half of the time for a ⚡ Swift bonus (×1.5).` : 'Take as long as you need.'}</p></div>
      </div></section>
    <section class="panel how"><h2>How it works</h2><div class="howgrid">
      <div><b>1. Recruit.</b> You are shown ${LANG} words. Type what a word means and it joins your army as a card.</div>
      <div><b>2. Fight.</b> Each turn you draw five cards and have three orders. To play a card, answer a question on its word.</div>
      <div><b>3. Camp.</b> After each battle, recruit, drill a card (rank II: identify its forms; rank III: make them) or rest. Every third camp you can do all three.</div>
      <div><b>4. Climb.</b> ${opt.mode === 'endless' ? 'Keep winning battles for as long as you can.' : `Win seven battles to ${GR ? 'win the war' : 'take Rome'}.`} 👑 Great battles have a grammar trial.</div></div>
      <div class="kinds">${Object.values(KIND).map(k => `<span class="kind" style="--kc:${k.colour}">${k.icon} <b>${esc0(k.pl || k.name + 's')}</b> ${esc0(k.short)}</span>`).join('')}</div>
      <p class="note">Rarer words are stronger: ★ is a ${GR ? 'Level 1' : 'Year 5'} word, and each later word list adds a ★. Comparative, superlative and Rally! cards can be recruited at camp once you have learnt ${GR ? 'imperatives (Level 1) and comparison (Level 2)' : 'imperatives (Year 6) and comparison (CE Level 2)'}.</p>
      ${fame.played ? `<p class="note">Campaigns: <b>${fame.played}</b> · won: <b>${fame.won}</b> · furthest in a campaign: battle <b>${fame.best}</b>${fame.endless ? ` · endless record: <b>${fame.endless}</b> battles` : ''}.</p>` : ''}</section>
    <div class="row end"><button class="btn primary big" id="go">${saved ? 'Start again' : opt.mode === 'endless' ? 'Start the endless war!' : 'Start the campaign!'}</button></div>`;
  app.querySelectorAll('[data-side]').forEach(b => b.onclick = () => { opt.side = b.dataset.side; saveOpt(); const y = scrollY; setup(); scrollTo(0, y); });
  app.querySelectorAll('[data-key]').forEach(g => g.onclick = e => { const c = e.target.closest('[data-v]'); if (!c) return; opt[g.dataset.key] = c.dataset.v; saveOpt(); const y = scrollY; setup(); scrollTo(0, y); });
  $('lv').onclick = e => { const c = e.target.closest('[data-lv]'); if (!c) return; const s = UI.loadSettings(); s.level = c.dataset.lv; UI.saveSettings(s); const y = scrollY; setup(); scrollTo(0, y); };
  if ($('resume')) $('resume').onclick = () => { RUN = saved; setLevel(RUN.level); buildPool(); RUN.phase === 'camp' ? camp() : floorIntro(); };
  if ($('abandon')) $('abandon').onclick = () => { RUN = null; saveRun(); setup(); };
  let confirmed = false;
  $('go').onclick = () => {
    if (saved && !confirmed) { confirmed = true; $('go').textContent = 'Press again to give up your saved war'; return; }
    newRun();
  };
}
function newRun() {
  buildPool();
  const D = DIFF[opt.diff] || DIFF.normal;
  RUN = { side: opt.side, level: LEVEL, mode: opt.mode, diff: opt.diff, timer: opt.timer === 'on', floor: 0, morale: D.morale, max: D.morale,
    deck: [], missed: [], asked: 0, right: 0, phase: 'recruit', seen: [], done: [] };
  fame.played++; saveFame();
  recruitStart();
}

/* =====================================================================
   RECRUITING
   ===================================================================== */
/* words to offer: some rarer ones from the top of the level, some common; words got wrong come back first */
/* a word is in the army if a card with the same spelling is (so "in" (into) and "in" (in, on) count as one word) */
const wordKey = h => TL.normT(h.lat);
const armyKeys = () => new Set(RUN.deck.filter(c => !c.sp).map(c => wordKey(byId(c.id))));
function offerWords(n, want) {
  const keys = armyKeys(), inDeck = { has: id => keys.has(wordKey(byId(id))) };
  const fresh = POOL.filter(h => !inDeck.has(h.id) && !RUN.seen.includes(h.id));
  const pool = fresh.length >= n ? fresh : POOL.filter(h => !inDeck.has(h.id));
  const out = [];
  const back = RUN.missed.map(byId).filter(h => h && !inDeck.has(h.id) && pool.includes(h));
  if (back.length) out.push(LC.pick(back));
  const top = pool.filter(h => h.tier === Math.max(...pool.map(x => x.tier)));
  while (out.length < n) {
    let from = LC.rnd(5) < 2 && top.length ? top : pool;
    if (want && want.length) { const k = want[out.length % want.length]; const f = from.filter(h => kindOf(h) === k); if (f.length) from = f; else { const g = pool.filter(h => kindOf(h) === k); if (g.length) from = g; } }
    const h = LC.pick(from); if (!h) break;
    if (!out.some(x => wordKey(x) === wordKey(h))) out.push(h);
    if (out.length >= pool.length) break;
  }
  return out;
}
/* a superlative or Rally! card to offer, if the level has reached them */
function specialOffer() {
  const opts = [], have = new Set(RUN.deck.filter(c => c.sp).map(c => c.sp + ':' + wordKey(byId(c.id))));
  const free = (sp, list) => list.filter(h => !have.has(sp + ':' + wordKey(h)));
  if (taught('comp')) { const a = free('sup', POOL.filter(h => h.pos === 'adjective' && supOf(h))); if (a.length) opts.push({ sp: 'sup', h: LC.pick(a) }); const c = free('comp', POOL.filter(h => h.pos === 'adjective' && compOf(h))); if (c.length) opts.push({ sp: 'comp', h: LC.pick(c) }); }
  if (taught('v_imper')) { const v = free('imp', POOL.filter(h => h.pos === 'verb' && impsOf(h).length)); if (v.length) opts.push({ sp: 'imp', h: LC.pick(v) }); }
  return opts.length ? LC.pick(opts) : null;
}
/* the start: recruit until the army has at least seven cards, two of them verbs */
function recruitStart() {
  RUN.phase = 'recruit';
  const verbs = () => RUN.deck.filter(c => cardKind(c) === 'verb').length;
  let tries = 0;
  const next = () => {
    if (RUN.deck.length >= 7 && verbs() >= 2) return ready();
    if (tries >= 14) return topUp();
    tries++;
    const want = verbs() < 2 ? ['verb'] : RUN.deck.filter(c => cardKind(c) === 'noun').length < 2 ? ['noun'] : ['adj', 'adv', 'conj', 'prep', 'other', 'noun', 'verb'];
    const h = offerWords(1, [LC.pick(want)])[0];
    recruitOne(h, `Raise your army: ${RUN.deck.length} of 7 cards`, next);
  };
  next();
}
/* if a pupil has struggled, some veterans join anyway (with their meanings shown) */
function topUp() {
  const add = [];
  const all = () => RUN.deck.concat(add), nVerbs = () => all().filter(c => cardKind(c) === 'verb').length;
  while (all().length < 6 || nVerbs() < 2) {
    const needVerb = nVerbs() < 2, low = POOL.reduce((m, y) => Math.min(m, y.tier), 9);
    const h = LC.pick(POOL.filter(x => x.tier === low && (!needVerb || kindOf(x) === 'verb') && !all().some(c => !c.sp && wordKey(byId(c.id)) === wordKey(x))));
    if (!h) break; add.push({ id: h.id, rank: 1 });
  }
  RUN.deck.push(...add);
  app.innerHTML = `<section class="panel"><h2>Veterans join you</h2><p>These soldiers have come to help. Learn their meanings: you will need them in battle.</p>
    <div class="hand">${add.map(c => cardHTML(c, { meaning: true, disabled: true })).join('')}</div>
    <div class="row end"><button class="btn primary big" id="nx">Onwards!</button></div></section>`;
  $('nx').onclick = ready;
}
function ready() { RUN.phase = 'floor'; RUN.done = []; saveRun(); floorIntro(); }
function recruitOne(h, heading, next, sp) {
  if (!sp) RUN.seen.push(h.id);
  UI.topbar(TITLE, GR ? 'Κατάλογος · recruit your army' : 'Dilectus · recruit your army');
  const card = sp ? { id: h.id, rank: 1, sp } : { id: h.id, rank: 1 };
  app.innerHTML = `<section class="panel"><h2>${esc0(heading)}${sp ? ' <span>a special card!</span>' : ''}</h2>
    <div class="recruit"><div class="rcard">${cardHTML(sp ? Object.assign({}, card) : card, { disabled: true, cls: 'big' })}</div><div class="rq" id="q"></div></div>
    <h3 class="decklabel">Your army (${RUN.deck.length})</h3><div class="hand small">${RUN.deck.map(c => cardHTML(c, { disabled: true })).join('') || '<span class="note">No one yet.</span>'}</div></section>`;
  ask($('q'), sp ? specialQ(card) : qTypeMeaning(h), (ok, fb) => {
    if (ok) { RUN.deck.push(card); if (!sp) unmiss(h.id); fb.innerHTML += ` <b class="lat">${esc(cardWord(card))}</b> joins your army!`; const r = app.querySelector('.rcard .card'); if (r) r.classList.add('joined'); }
    else { if (!sp) { miss(h.id); fb.innerHTML += ' This word will come back later.'; } }
    then(fb, ok, next, 'Next recruit');
  }, { button: 'Recruit!' });
}

/* =====================================================================
   A FLOOR: the battle
   ===================================================================== */
/* a great battle's grammar trial, by how many great battles have come before */
function trialFor(k) {
  if (k % 2 === 0) {
    const t = GR ? (LI >= 1 ? 'aorist' : 'imperfect') : (LI >= 2 ? 'perfect' : 'present');
    return { k: 'tense', t, re: new RegExp(', ' + t + '( |$)'), text: `Only verbs in the ${t} tense can hurt this enemy. To play a verb, you must make a ${t} form of it, and little words do no damage.` };
  }
  const c = GR ? 'dative' : (LI >= 1 ? 'ablative' : 'accusative');
  return { k: 'case', c, text: `This enemy’s army only gives way to the ${c}. To play a noun, you must put it in the ${c}.` };
}
function foeFor(i) {
  const j = i % 7, lap = Math.floor(i / 7), f = FLOORS[RUN.side][j], boss = BOSS.includes(j), n = i + 1, D = DIFF[RUN.diff] || DIFF.normal;
  const hp = Math.round((16 + 9 * n) * (boss ? 1.25 : 1) * D.hp);
  const atk = Math.max(2, Math.round((3 + 2 * n) * D.atk));
  return { place: f[0], name: f[1], full: f[2], about: lap ? `back with a bigger army (round ${lap + 1})` : f[3], boss, hp, max: hp, block: 0, atk, step: 0,
    trial: boss ? trialFor(lap * BOSS.length + BOSS.indexOf(j)) : null,
    plan: boss ? ['atk', 'big', 'fort', 'atk', 'big', 'atk'] : (n < 3 ? ['atk', 'atk', 'fort'] : ['atk', 'fort', 'atk', 'big']) };
}
function intentOf(F) {
  const k = F.plan[F.step % F.plan.length], blk = Math.round((3 + 2 * (RUN.floor + 1)) * ((DIFF[RUN.diff] || DIFF.normal).hp));
  if (k === 'atk') return { k, n: F.atk, text: `will attack for ${F.atk}`, icon: '⚔️' };
  if (k === 'big') return { k, n: Math.round(F.atk * 1.7), text: `is charging: will attack for ${Math.round(F.atk * 1.7)}`, icon: '💥' };
  return { k, n: blk, text: `will dig in (block ${blk}) and attack for ${Math.ceil(F.atk / 2)}`, icon: '🏰' };
}
function floorIntro() {
  clearTimers();
  RUN.phase = 'floor'; saveRun();
  const F = foeFor(RUN.floor), fs = SIDES[SIDES[RUN.side].foeSide];
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel intro"><div class="introgrid">
      <div>${towerHTML(RUN.side, RUN.floor, RUN.floor)}</div>
      <div class="foeintro"><div class="bust big enter">${bustSVG(fs.colour, fs.crest, GR, fs.emblem)}</div>
        <h2>${battleName(RUN.floor)}: ${esc0(F.place)}</h2>
        <p>${F.boss ? '👑 <b>A great battle!</b> ' : ''}You face <b class="${GR ? 'lat' : ''}">${esc(F.full)}</b>, ${esc0(F.about)}.</p>
        ${F.trial ? `<p class="trialbar">📜 <b>Grammar trial:</b> ${esc0(F.trial.text)}</p>` : ''}
        <p class="note">Their strength: ${F.hp} · Your morale: ${RUN.morale} of ${RUN.max} · Your army: ${RUN.deck.length} cards${RUN.timer ? ` · ⏱ ${TIMER_SECS} seconds a question` : ''}</p>
        <div class="row"><button class="btn primary big" id="fight">${GR ? 'Into battle! (εἰς μάχην)' : 'Ad arma! (to arms)'}</button><button class="btn" id="quit">Save and leave</button></div></div></div></section>`;
  $('fight').onclick = () => battle(F);
  $('quit').onclick = setup;
  $('fight').focus({ preventScroll: true });
}
let B = null;
function battle(F) {
  RUN.phase = 'floor';
  B = { F, draw: LC.shuffle(RUN.deck.map(c => c)), hand: [], discard: [], orders: 0, block: 0, bNoun: 0, bVerb: 0, triple: 1, turn: 0, busy: false, log: [], shown: { me: RUN.morale, foe: F.hp } };
  startTurn();
}
function drawCards(n) {
  for (let i = 0; i < n; i++) {
    if (!B.draw.length) { if (!B.discard.length) return; B.draw = LC.shuffle(B.discard); B.discard = []; }
    B.hand.push(B.draw.pop());
  }
}
function startTurn(msg, fx) {
  B.turn++; B.orders = 3; B.block = 0; B.bNoun = 0; B.bVerb = 0;
  drawCards(5 - B.hand.length);
  B.deal = true;
  render(msg, fx);
}
/* fx: { foe: [[text, cls]], me: [[text, cls]], foeCls, meCls } for the animations */
function render(msg, fx) {
  fx = fx || {};
  const F = B.F, fs = SIDES[SIDES[RUN.side].foeSide], me = SIDES[RUN.side], I = intentOf(F);
  UI.topbar(TITLE, `${battleName(RUN.floor)} · ${F.place}`);
  const bar = (id, n, m, was, cls) => `<div class="hp ${cls || ''}" id="${id}"><i style="width:${Math.max(0, was / m * 100)}%" data-w="${Math.max(0, n / m * 100)}"></i><span>${Math.max(0, n)} / ${m}</span></div>`;
  const floats = list => (list || []).map(([t, c], k) => `<span class="float ${c}" style="animation-delay:${k * .25}s">${esc0(t)}</span>`).join('');
  app.innerHTML = `<div class="field">
      <div class="side me ${fx.meCls || ''}"><div class="bust">${sideBust(RUN.side)}${floats(fx.me)}</div><div class="sinfo"><b>${esc0(me.name)}</b> <span class="note">morale</span>${bar('hpMe', RUN.morale, RUN.max, B.shown.me, RUN.morale < RUN.max / 3 ? 'low' : '')}
        <div class="status">${B.block ? `<span class="tag blk">🛡️ ${B.block}</span>` : ''}${B.bNoun ? `<span class="tag">✨ next noun +${B.bNoun}</span>` : ''}${B.bVerb ? `<span class="tag">🔥 next verb +${B.bVerb}</span>` : ''}${B.triple > 1 ? `<span class="tag tri">${B.triple >= 3 ? '👑' : '🥈'} next card ×${B.triple}</span>` : ''}</div></div></div>
      <div class="vs">vs</div>
      <div class="side foe ${fx.foeCls || ''}" id="foe"><div class="bust">${bustSVG(fs.colour, fs.crest, GR, fs.emblem)}${floats(fx.foe)}</div><div class="sinfo"><b class="${GR ? 'lat' : ''}">${esc(GR ? F.full : F.name)}</b>${F.boss ? ' 👑' : ''} <span class="note">strength</span>${bar('hpFoe', F.hp, F.max, B.shown.foe, 'foe')}
        <div class="status">${F.block ? `<span class="tag blk">🏰 ${F.block}</span>` : ''}<span class="tag intent" title="What they will do at the end of your turn">${I.icon} ${esc0(I.text)}</span></div></div></div>
    </div>
    <section class="panel play">
      ${F.trial ? `<p class="trialbar small">📜 <b>Grammar trial:</b> ${esc0(F.trial.text)}</p>` : ''}
      <div class="row orders"><span class="ord">Orders left: ${'<i class="o on"></i>'.repeat(B.orders)}${'<i class="o"></i>'.repeat(Math.max(0, 3 - B.orders))}</span>
        <span class="note">Draw pile ${B.draw.length} · used ${B.discard.length}${RUN.timer ? ` · ⏱ ${TIMER_SECS}s` : ''}</span><span class="spacer" style="flex:1"></span><button class="btn" id="end">End turn</button></div>
      <p class="note msg" id="msg" aria-live="polite">${esc0(msg || (B.orders ? 'Choose a card to play. You must answer a question on its word.' : 'No orders left: end your turn.'))}</p>
      <div class="hand${B.deal ? ' deal' : ''}" id="hand">${B.hand.map((c, i) => cardHTML(c, { attr: `data-i="${i}"`, disabled: !B.orders || (COST[c.sp] && RUN.morale <= COST[c.sp]) })).join('')}</div>
      <div id="q" class="bq"></div>
    </section>`;
  app.querySelectorAll('#hand .card').forEach((c, i) => c.style.setProperty('--d', i * .07 + 's'));
  B.deal = false;
  B.shown = { me: RUN.morale, foe: F.hp };
  requestAnimationFrame(() => requestAnimationFrame(() => app.querySelectorAll('.hp i[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; })));
  $('end').onclick = () => { if (!B.busy) foeTurn(); };
  app.querySelectorAll('#hand .card').forEach(b => b.onclick = () => playCard(+b.dataset.i));
  if (!B.orders || !B.hand.length) $('end').classList.add('primary');
}
function playCard(i) {
  if (B.busy || !B.orders) return;
  const card = B.hand[i]; if (!card) return;
  if (COST[card.sp] && RUN.morale <= COST[card.sp]) return;
  B.busy = true;
  app.querySelectorAll('#hand .card').forEach((b, k) => { b.disabled = true; if (k === i) b.classList.add('chosen'); });
  $('end').disabled = true;
  const h = byId(card.id), q = battleQ(card);
  later(() => $('q') && $('q').scrollIntoView && $('q').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  ask($('q'), q, (ok, fb, left) => {
    B.orders--;
    B.hand.splice(i, 1); B.discard.push(card);
    let msg, fx = {};
    if (ok) {
      if (!card.sp) unmiss(h.id);
      const swift = RUN.timer && left > .5;
      const r = apply(card, swift); msg = r.msg; fx = r.fx;
      fb.innerHTML += ' ' + esc0(msg);
    } else {
      if (!card.sp) { miss(h.id); B.log.push(h.id); }
      msg = `${cardWord(card)} lost its nerve: the order is wasted.`; fb.innerHTML += ' The order is wasted.';
    }
    then(fb, ok, () => {
      B.busy = false;
      if (B.F.hp <= 0) { render(msg, fx); return later(won, 900); }
      if (!B.orders || !B.hand.length) { render(msg, fx); later(foeTurn, 900); return; }
      render(msg, fx);
    }, 'Carry on');
  }, { secs: RUN.timer ? TIMER_SECS : 0 });
}
function hitFoe(n, fx) {
  const F = B.F, blocked = Math.min(F.block, n);
  F.block -= blocked; F.hp -= (n - blocked);
  fx.foe.push([`-${n - blocked}`, 'dmg']); if (blocked) fx.foe.push([`🏰 ${blocked}`, 'blk']);
  fx.foeCls = n - blocked > 0 ? 'hit' : 'blocked';
  return blocked ? `${n - blocked} damage (${blocked} blocked)` : `${n} damage`;
}
function apply(card, swift) {
  const h = byId(card.id), k = cardKind(card), fx = { foe: [], me: [] }, sw = swift ? 1.5 : 1, p = Math.round(power(card) * sw);
  const T = B.F.trial;
  const tri = ['verb', 'noun', 'other'].includes(k) && B.triple > 1 ? B.triple : 1; if (tri > 1) B.triple = 1;
  const tag = (swift ? ' ⚡ Swift!' : '') + (tri > 1 ? ` ${tri >= 3 ? '👑' : '🥈'} ×${tri}!` : '');
  const out = msg => ({ msg: msg + tag, fx });
  if (k === 'verb') { const boost = B.bVerb, n = (p + boost) * tri; B.bVerb = 0; return out(`⚔️ ${h.lat} strikes: ${hitFoe(n, fx)}${boost ? ` (with +${boost} from your adverb)` : ''}!`); }
  if (k === 'noun') { const boost = B.bNoun, n = (p + boost) * tri; B.bNoun = 0; B.block += n; fx.me.push([`+${n} 🛡️`, 'blk']); fx.meCls = 'guard'; return out(`🛡️ ${h.lat} defends: +${n} block${boost ? ` (with +${boost} from your adjective)` : ''}.`); }
  if (k === 'adj') { B.bNoun += p; fx.me.push([`✨ +${p}`, 'buff']); return out(`✨ Your next noun will defend for ${p} more.`); }
  if (k === 'adv') { B.bVerb += p; fx.me.push([`🔥 +${p}`, 'buff']); return out(`🔥 Your next verb will attack for ${p} more.`); }
  if (k === 'conj') { const x = card.rank >= 2 ? 2 : 1; B.orders += 1 + x; fx.me.push([`+${x} order`, 'buff']); return out(`🔗 ${h.lat} joins your orders: +${x} order${x > 1 ? 's' : ''}.`); }
  if (k === 'prep') { B.orders += 1; const x = card.rank >= 2 ? 3 : 2; drawCards(x); fx.me.push([`+${x} cards`, 'buff']); return out(`🧭 Free order: you draw ${x} cards.`); }
  if (k === 'sup' || k === 'comp') {
    const f = k === 'sup' ? 3 : 2, cost = COST[k]; B.triple = Math.min(6, B.triple * f); RUN.morale -= cost;
    fx.me.push([`-${cost}`, 'dmg'], [`${f === 3 ? '👑' : '🥈'} ×${B.triple}`, 'buff']); fx.meCls = 'power';
    return out(`${f === 3 ? '👑' : '🥈'} ${cardWord(card)}! Your next verb, noun or little word is multiplied by ${B.triple} (it cost ${cost} morale).`);
  }
  if (k === 'imp') { const heal = Math.min(p, RUN.max - RUN.morale); RUN.morale += heal; fx.me.push([`+${heal}`, 'heal']); fx.meCls = 'healed'; return out(`📣 ${cardWord(card)} Your army rallies: +${heal} morale.`); }
  const n = p * tri; B.block += n; fx.me.push([`+${n} 🛡️`, 'blk']);
  if (T && T.k === 'tense') return out(`🎯 ${h.lat}: no damage (only ${T.t} verbs hurt this enemy), but +${n} block.`);
  return out(`🎯 ${h.lat}: ${hitFoe(n, fx)}, and +${n} block.`);
}
function foeTurn() {
  if (B.busy) return;
  B.busy = true;
  const F = B.F, I = intentOf(F), fx = { foe: [], me: [] };
  B.discard.push(...B.hand); B.hand = [];
  F.block = 0;
  let dmg = I.k === 'fort' ? Math.ceil(F.atk / 2) : I.n;
  if (I.k === 'fort') { F.block = I.n; fx.foe.push([`🏰 +${I.n}`, 'blk']); }
  const blocked = Math.min(B.block, dmg); dmg -= blocked;
  RUN.morale -= dmg;
  if (dmg) { fx.me.push([`-${dmg}`, 'dmg']); fx.meCls = 'hit'; } else fx.meCls = 'blocked';
  if (blocked) fx.me.push([`🛡️ ${blocked}`, 'blk']);
  fx.foeCls = 'lunge';
  F.step++;
  const msg = `${I.icon} ${GR ? F.full : F.name} ${I.k === 'fort' ? `digs in (block ${I.n}) and attacks` : 'attacks'}: you lose ${dmg} morale${blocked ? ` (${blocked} blocked)` : ''}.`;
  B.busy = false;
  if (RUN.morale <= 0) { RUN.morale = 0; B.hand = []; render(msg, fx); return later(lost, 1100); }
  startTurn(msg, fx);
}
function won() {
  clearTimers();
  const F = B.F;
  RUN.floor++;
  if (endless()) fame.endless = Math.max(fame.endless || 0, RUN.floor); else fame.best = Math.max(fame.best, RUN.floor);
  const heal = 4; RUN.morale = Math.min(RUN.max, RUN.morale + heal);
  if (!endless() && RUN.floor >= 7) { fame.won++; saveFame(); return victory(); }
  saveFame();
  RUN.phase = 'camp'; RUN.done = []; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result"><h2 class="pop">Victory at ${esc0(F.place)}!</h2>
    <p>${esc(GR ? F.full : F.name)} is beaten. Your army recovers ${heal} morale (${RUN.morale} of ${RUN.max}).${endless() && RUN.floor >= (fame.endless || 0) ? ` <b>A new endless record: ${RUN.floor} battles!</b>` : ''}</p>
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
  const F = B.F, reached = RUN.floor, wasEndless = endless();
  const log = RUN.missed.slice();
  RUN = null; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result"><h2>Defeat at ${esc0(F.place)}</h2>
    <p>Your army’s morale has broken, and ${esc(GR ? F.full : F.name)} holds the field. You won ${reached} battle${reached === 1 ? '' : 's'}${wasEndless ? '' : ' of 7'}.${wasEndless ? ` Your endless record is ${fame.endless || 0}.` : fame.best ? ` Your best is ${fame.best}.` : ''}</p>
    ${reviewHTML(log)}
    <div class="row end"><button class="btn primary big" id="again">Raise a new army</button></div></section>`;
  $('again').onclick = setup;
}
function victory() {
  const side = SIDES[RUN.side], acc = RUN.asked ? Math.round(RUN.right / RUN.asked * 100) : 0;
  const deck = RUN.deck.slice().sort((a, b) => power(b) - power(a));
  RUN = null; saveRun();
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel result win"><div class="bust big bounce">${bustSVG(side.colour, side.crest, GR, side.emblem)}</div>
    <h2>${GR ? (side.name === 'Athens' ? 'Athens wins the war!' : 'Sparta wins the war!') : (side.name === 'Sulla' ? 'Sulla takes Rome!' : 'Marius takes Rome!')}</h2>
    <p>${GR ? 'All seven battles are won.' : 'All seven battles are won, and you are master of Rome.'} You answered ${acc}% of the questions correctly.</p>
    <p class="note">${GR ? 'In fact Sparta won the Peloponnesian War, at Aegospotami in 405 BC; Athens surrendered the next year.' : 'In fact Marius took Rome in 87 BC and died soon after; Sulla took it back in 82 BC and made himself dictator.'} Try the Endless war next: how far can you get?</p>
    <h3>Your army</h3><div class="hand small">${deck.map(c => cardHTML(c, { disabled: true, meaning: true })).join('')}</div>
    <div class="row end"><button class="btn primary big" id="again">A new war</button></div></section>`;
  if (UI.confetti) UI.confetti();
  $('again').onclick = setup;
}

/* =====================================================================
   CAMP: recruit, drill or rest (every third camp: all three, once each)
   ===================================================================== */
function camp() {
  clearTimers();
  RUN.phase = 'camp'; RUN.done = RUN.done || []; saveRun();
  UI.topbar(TITLE, GR ? 'Στρατόπεδον · the camp' : 'Castra · the camp');
  const grand = grandCamp(), did = id => RUN.done.includes(id);
  const canDrill = RUN.deck.some(c => c.rank < cardMax(c));
  const sp = specialOffer();
  const opt3 = (id, icon, name, text, ok) => `<button class="campo${did(id) ? ' used' : ''}" id="c-${id}" ${ok && !did(id) ? '' : 'disabled'}><span class="ci">${icon}</span><b>${name}${did(id) ? ' ✓' : ''}</b><span>${text}</span></button>`;
  app.innerHTML = `<section class="panel"><h2>${GR ? 'Στρατόπεδον' : 'Castra'} <span>the camp before ${battleName(RUN.floor).toLowerCase()}</span></h2>
    ${grand ? `<p class="grand">🎉 <b>A grand camp!</b> This time you can recruit, drill <b>and</b> rest, once each.</p>` : ''}
    <p>Morale ${RUN.morale} of ${RUN.max} · ${RUN.deck.length} cards. ${grand ? 'Choose what to do first.' : 'Choose <b>one</b> thing to do before the next battle.'}</p>
    <div class="campopts">
      ${opt3('rec', '📜', 'Recruit', `Three new recruits. Give each meaning to add it to your army.${sp ? ' One of them is a special card (a comparative, a superlative or a Rally!).' : ''}`, true)}
      ${opt3('drill', '🏋️', 'Drill', `Train up to ${DRILLS} cards: two right answers on a card’s forms raise its rank.`, canDrill)}
      ${opt3('rest', '🔥', 'Rest and revise', bossNext() && RUN.morale < RUN.max ? `👑 A great battle is next: revise ${restWords().length} words, enough to refill your morale completely if you get them all right (+5 each).` : `${RUN.missed.length ? `Revise ${Math.min(5, RUN.missed.length)} word${RUN.missed.length === 1 ? '' : 's'} you got wrong.` : 'Revise four words from your army.'} Each right answer restores 5 morale.`, true)}
    </div>
    ${grand && RUN.done.length ? '<div class="row end" style="margin-top:12px"><button class="btn primary" id="march">March on to the next battle</button></div>' : ''}</section>
    <section class="panel"><h2>Your army <span>${RUN.deck.length} cards</span></h2><div class="hand small">${RUN.deck.map(c => cardHTML(c, { disabled: true, meaning: true })).join('')}</div>
      <div class="row end" style="margin-top:12px"><button class="btn" id="dismiss" ${RUN.deck.length > 6 ? '' : 'disabled title="You need at least seven cards to send one home"'}>Send cards home</button><button class="btn" id="quit">Save and leave</button></div></section>`;
  $('c-rec').onclick = () => { RUN.done.push('rec'); campRecruit(sp); };
  $('c-drill').onclick = () => campDrill();
  $('c-rest').onclick = () => { RUN.done.push('rest'); campRest(); };
  $('dismiss').onclick = campDismiss;
  $('quit').onclick = setup;
  if ($('march')) $('march').onclick = ready;
}
/* after a camp activity: back to camp if it is a grand camp with things left to do */
function campNext() {
  if (grandCamp() && ['rec', 'drill', 'rest'].some(x => !RUN.done.includes(x))) { saveRun(); return camp(); }
  ready();
}
function campRecruit(sp) {
  const words = offerWords(sp ? 2 : 3, LC.shuffle(['verb', 'noun', 'adj', 'adv', 'conj', 'prep', 'other', 'verb', 'noun']).slice(0, 3)).map(h => ({ h }));
  if (sp) words.splice(LC.rnd(3), 0, sp);
  let i = 0;
  const next = () => { if (i >= words.length) return campNext(); const w = words[i++]; recruitOne(w.h, `Recruit ${i} of ${words.length}`, next, w.sp); };
  next();
}
const DRILLS = 3;
function campDrill(done) {
  done = done || 0;
  UI.topbar(TITLE, GR ? 'Γυμνασία · drill' : 'Exercitatio · drill');
  app.innerHTML = `<section class="panel"><h2>Drill <span>choose a card to train · ${done ? `${done} of ${DRILLS} drilled` : `up to ${DRILLS} cards`}</span></h2>
    <p class="note">Rank I to II: identify forms of the word (words that do not change: type the ${LANG} for the English). Rank II to III: make forms of the word (adjectives: make them agree with a noun). You can drill up to ${DRILLS} cards in one visit. Two right answers raise a card’s rank, and each rank makes it stronger (×1.5, then ×2). Special cards cannot be drilled.</p>
    <div class="hand">${RUN.deck.map((c, i) => { const can = c.rank < cardMax(c); return cardHTML(c, { attr: `data-i="${i}"`, disabled: !can, meaning: true, cls: can ? '' : 'maxed' }); }).join('')}</div>
    <div class="row end" style="margin-top:12px"><button class="btn" id="back">Back to camp</button></div></section>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (!RUN.done.includes('drill')) RUN.done.push('drill'); drill(RUN.deck[+b.dataset.i], done + 1); });
  $('back').textContent = done ? 'Finish drilling' : 'Back to camp';
  $('back').onclick = done ? campNext : camp;
}
function drill(card, count) {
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
    saveRun();
    const more = count < DRILLS && RUN.deck.some(c => c.rank < cardMax(c));
    app.innerHTML = `<section class="panel result"><h2${up ? ' class="pop"' : ''}>${up ? `${esc(h.lat)} is now rank ${['', 'I', 'II', 'III'][to]}!` : 'Not this time'}</h2>
      <p>${up ? 'Both answers were right.' : `You got ${right} of 2 right. The card keeps its rank: try again at the next camp.`}</p>
      <div class="hand">${cardHTML(card, { disabled: true, meaning: true, cls: 'big' + (up ? ' joined' : '') })}</div>
      <div class="row end">${more ? `<button class="btn primary big" id="again">Drill another card (${count} of ${DRILLS} done)</button>` : ''}<button class="btn${more ? '' : ' primary big'}" id="nx">${more ? 'Finish drilling' : 'Onwards!'}</button></div></section>`;
    if (more) $('again').onclick = () => campDrill(count);
    $('nx').onclick = campNext; ($('again') || $('nx')).focus({ preventScroll: true });
  };
  step();
}
/* before a great battle, rest offers enough words to refill morale completely (if every answer is right) */
const bossNext = () => RUN && BOSS.includes(RUN.floor % 7);
function restWords() {
  const missed = LC.shuffle(RUN.missed.slice()), army = LC.shuffle(RUN.deck.filter(c => !c.sp).map(c => c.id).filter(id => !missed.includes(id)));
  if (!bossNext()) return missed.length ? missed.slice(0, 5) : army.slice(0, 4);
  const need = Math.max(missed.length ? Math.min(5, missed.length) : 4, Math.ceil((RUN.max - RUN.morale) / 5));
  const ids = missed.concat(army);
  const more = LC.shuffle(POOL.map(h => h.id).filter(id => !ids.includes(id)));
  return ids.concat(more).slice(0, need);
}
function campRest() {
  const ids = restWords(), m0 = RUN.morale;
  let i = 0, got = 0;
  const step = () => {
    if (i >= ids.length || (bossNext() && got && RUN.morale >= RUN.max)) {
      saveRun();
      app.innerHTML = `<section class="panel result"><h2>Rested</h2><p>You got ${got} of ${i} right, and your army recovers ${RUN.morale - m0} morale (${RUN.morale} of ${RUN.max}).</p>
        <div class="row end"><button class="btn primary big" id="nx">Onwards!</button></div></section>`;
      $('nx').onclick = campNext; $('nx').focus({ preventScroll: true });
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
/* send weak cards home, so the strong ones come round more often (free, as often as you like) */
function campDismiss() {
  UI.topbar(TITLE, GR ? 'Στρατόπεδον · send cards home' : 'Castra · send cards home');
  const many = RUN.deck.length > 6;
  app.innerHTML = `<section class="panel"><h2>Send cards home <span>${RUN.deck.length} cards</span></h2>
    <p class="note">A smaller army means your best cards come round more often. Click a card to send it home. You must keep at least six cards. This does not use up your camp choice.</p>
    <div class="hand">${RUN.deck.map((c, i) => cardHTML(c, { attr: `data-i="${i}"`, disabled: !many, meaning: true })).join('')}</div>
    <div class="row end" style="margin-top:12px"><button class="btn primary" id="back">Back to camp</button></div></section>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    if (RUN.deck.length <= 6) return;
    b.classList.add('leaving');
    later(() => { RUN.deck.splice(+b.dataset.i, 1); saveRun(); campDismiss(); }, 350);
  });
  $('back').onclick = camp;
}

setLevel(UI.loadSettings().level);
setup();
})();
