/* =====================================================================
   DRAW IT, ACT IT (γράφε καὶ μιμοῦ): the Greek words for the class
   Pictionary and charades game. The game itself is ../../shared/pinge-age.js,
   which uses this pack (window.PINGE_PACK) instead of its Latin words.

   Decks: Things and people, Actions, Who is doing it? (present tense),
   Commands (present imperative), When did it happen? (imperfect and
   future at Level 1, the aorist from Level 2), Little scenes (short
   sentences with the article) and Greek world and myths (in English).

   To add a word: add it to NOUN_OK or VERB_OK (it must also be in
   greek-data.js). To add a Greek world card: add it to WORLD.
   ===================================================================== */
(function () {
'use strict';
const pick = LC.pick, cap = LC.cap;
const NOUN_OK = `Ἀθῆναι γῆ ἐπιστολή μάχη νίκη φωνή θάλασσα ἀγορά ἡμέρα θεά οἰκία στρατιά δεσπότης κριτής ναύτης πολίτης στρατιώτης ἀγρός
  Ἀθηναῖος ἄνθρωπος δοῦλος θεός ἰατρός ἵππος ὁδός πολέμιοι ποταμός χρυσός δένδρον δῶρον ζῷον ὅπλα πλοῖον τέκνον νεανίας ποιητής ἀδελφός ἥλιος
  θάνατος κίνδυνος ξένος στρατηγός ὕπνος βίβλος νῆσος νόσος ὀργή πόλεμος φόβος ἆθλον στρατόπεδον ἀνήρ βασιλεύς γέρων γυνή ἡγεμών θυγάτηρ κῆρυξ
  μήτηρ ναῦς νύξ παῖς πατήρ πόλις σῶμα ὕδωρ φύλαξ χρήματα`.split(/\s+/);
const VERB_OK = `ἄγω βάλλω γράφω ἔχω θεραπεύω κολάζω θύω λαμβάνω λέγω λύω μένω παιδεύω παύω στρατεύω σῴζω ἀγγέλλω βλάπτω διώκω κωλύω πείθω
  πέμπω φεύγω φυλάσσω ἀκούω ἀποθνῄσκω ἀποκτείνω βαίνω εὑρίσκω καθεύδω καθίζω κελεύω κρύπτω λείπω παρασκευάζω πίπτω`.split(/\s+/);
const SUBJECTS = `θεά δεσπότης κριτής ναύτης πολίτης στρατιώτης ἄνθρωπος δοῦλος θεός ἰατρός ἵππος τέκνον νεανίας ποιητής ἀδελφός στρατηγός
  ἀνήρ βασιλεύς γέρων γυνή θυγάτηρ κῆρυξ μήτηρ παῖς πατήρ φύλαξ`.split(/\s+/);
const INTRANS = `στρατεύω φεύγω καθεύδω καθίζω πίπτω βαίνω ἀποθνῄσκω`.split(/\s+/);
const WORLD = [
  ['the Trojan Horse', '', ''], ['Odysseus and the Cyclops', '', 'one eye'], ['the Sirens', 'αἱ Σειρῆνες', 'their song wrecks ships'],
  ['Achilles’ heel', '', ''], ['a hoplite', 'ὁπλίτης', 'a Greek foot-soldier'], ['the phalanx', '', 'hoplites in a wall of shields'],
  ['a trireme', 'τριήρης', 'a warship with three banks of oars'], ['the Olympic Games', '', ''], ['the runner from Marathon', '', ''],
  ['the 300 Spartans at Thermopylae', '', ''], ['the Parthenon', '', ''], ['Athena and her owl', 'Ἀθηνᾶ', ''], ['Zeus throwing a thunderbolt', 'Ζεύς', ''],
  ['Poseidon', 'Ποσειδῶν', 'god of the sea, with a trident'], ['Hermes', 'Ἑρμῆς', 'messenger god with winged sandals'], ['Apollo', 'Ἀπόλλων', 'god of music, with a lyre'],
  ['Medusa', '', 'snakes for hair'], ['the Minotaur', '', 'half man, half bull'], ['Icarus flying too near the sun', '', ''], ['Pandora opening the jar', '', ''],
  ['King Midas', '', 'everything he touches turns to gold'], ['Heracles and the Nemean lion', '', ''], ['Perseus', '', ''], ['Theseus in the labyrinth', '', ''],
  ['Cerberus', '', 'three-headed dog'], ['Pegasus', '', 'winged horse'], ['Arachne weaving', '', ''], ['Orpheus playing the lyre', '', ''],
  ['Atlas holding up the sky', '', ''], ['Sisyphus pushing his boulder', '', ''], ['Prometheus stealing fire', '', ''], ['Narcissus', '', 'falls in love with his reflection'],
  ['the Oracle at Delphi', '', ''], ['a Greek theatre', 'θέατρον', ''], ['a tragic mask', '', ''], ['Socrates drinking hemlock', '', ''],
  ['Alexander the Great', '', ''], ['the wooden walls (Athenian ships)', '', ''], ['an ostracism vote', '', 'writing a name on a piece of pottery'],
  ['a symposium', 'συμπόσιον', 'a drinking party, lying on couches'], ['Jason and the Golden Fleece', '', ''], ['Daedalus building wings', '', '']
];
const DECKS = [
  { id: 'things', icon: '🏺', name: 'Things and people', from: 0, about: 'nouns: say the Greek (ἵππος, θάλασσα)' },
  { id: 'actions', icon: '🏃', name: 'Actions', from: 0, about: 'verbs: “I chase” is διώκω' },
  { id: 'persons', icon: '👉', name: 'Who is doing it?', from: 0, about: 'present tense with person gestures: “we flee” is φεύγομεν' },
  { id: 'commands', icon: '📣', name: 'Commands', from: 0, about: 'present imperatives: “Flee!” is φεῦγε to one person, φεύγετε to more' },
  { id: 'tenses', icon: '⏳', name: 'When did it happen?', from: 0, about: 'tenses with time gestures: imperfect and future, and the aorist from Level 2' },
  { id: 'scenes', icon: '🎬', name: 'Little scenes', from: 0, about: 'a short sentence: “the slave chases the horse” is ὁ δοῦλος τὸν ἵππον διώκει' },
  { id: 'roman', icon: '🏛️', name: 'Greek world and myths', from: 0, about: 'people, places and stories, guessed in English' }
];
const TENSE_NAME = { pres: 'present', impf: 'imperfect', fut: 'future', aor: 'aorist' };
const TENSE_SIGNS = { pres: 'point at the floor: now', impf: 'thumb over your shoulder, then do it again and again: was …ing', fut: 'point ahead of you: will …',
  aor: 'thumb over your shoulder, then do it once' };

const level = () => { const l = UI.loadSettings().level; return l === 'gcse' ? 'l2' : (LC.LEVEL[l] ? l : 'l1'); };
const lvi = () => LC.lvIndex(level());
const tier = () => LC.LEVEL[level()].tier;
const pastTenses = () => lvi() >= 1 ? ['impf', 'fut', 'aor'] : ['impf', 'fut'];
const sceneTenses = () => lvi() >= 1 ? ['pres', 'pres', 'impf', 'fut', 'aor'] : ['pres', 'pres', 'impf', 'fut'];
const firstEn = s => String(s).split(/[,;]/)[0].trim();
const nouns = () => GK.NOUNS.filter(n => n.tier <= tier() && NOUN_OK.includes(n.nom));
const verbs = f => GK.VERBS.filter(v => v.tier <= tier() && VERB_OK.includes(v.lemma) && (!f || f(v)));
const cell = (v, t, p) => (LC.verbCells(v, [t]) || [])[p];
const hasTense = t => v => !!GK.tenseForms(v, t);
function person(en, p) {
  if (p === 2) en = en.replace('he/she/it', Math.random() < .5 ? 'she' : 'he');
  return en.replace('you (sg.)', 'you (one person)').replace('you (pl.)', 'you (more than one)');
}
/* English for a noun, singular or plural (as greek-core.js does it) */
const IRREG_PL = { man: 'men', woman: 'women', child: 'children', 'young man': 'young men', 'old man': 'old men', enemy: 'enemy' };
function enNoun(n, num) {
  const sg = n.enS || firstEn(n.en);
  if (num !== 'pl') return sg;
  if (n.pl && !n.enS) return firstEn(n.en);
  if (n.enP) return n.enP;
  if (IRREG_PL[sg]) return IRREG_PL[sg];
  return /(s|sh|ch|x)$/.test(sg) ? sg + 'es' : /[^aeiou]y$/.test(sg) ? sg.slice(0, -1) + 'ies' : sg + 's';
}
const fits = (v, o) => !!(v.obj && o.k && [...o.k].some(k => v.obj.includes(k)));
const art = (n, c, num) => GK.ART[n.g === 'c' ? 'm' : n.g][num][c];
function scene() {
  const t = pick(sceneTenses());
  const S = pick(GK.NOUNS.filter(n => n.tier <= tier() && SUBJECTS.includes(n.nom)));
  const sn = S.pl ? 'pl' : S.sg ? 'sg' : (Math.random() < .5 ? 'pl' : 'sg'), p = sn === 'pl' ? 5 : 2;
  const words = [art(S, 0, sn), LC.decline(S)[sn][0]];
  const sEn = 'the ' + enNoun(S, sn);
  let V = null, O = null;
  if (S.k && S.k.includes('p') && Math.random() < .55) {
    const objs = nouns().filter(n => n !== S && n.k && !n.proper);
    for (const v of LC.shuffle(verbs(x => x.obj && hasTense(t)(x)))) { const ok = objs.filter(o => fits(v, o)); if (ok.length) { V = v; O = pick(ok); break; } }
  }
  if (!V) V = pick(verbs(x => INTRANS.includes(x.lemma) && hasTense(t)(x)));
  let en;
  if (O) {
    const on = O.pl ? 'pl' : O.sg ? 'sg' : (Math.random() < .5 ? 'pl' : 'sg');
    words.push(art(O, 2, on), LC.decline(O)[on][2]);
    en = GK.enTense(V.e, t, p, sEn) + ' the ' + enNoun(O, on);
  } else en = GK.enTense(V.e, t, p, sEn);
  words.push(cell(V, t, p).f.replace('(ν)', 'ν'));
  return { lat: GK.gravify(words).join(' '), en, signs: 'scenes', tense: t };
}
function makeCard(deck) {
  switch (deck) {
    case 'things': { const n = pick(nouns()); return { lat: n.nom, en: firstEn(n.en), pic: window.EK ? EK.pic(n.nom) : '' }; }
    case 'actions': { const v = pick(verbs()); return { lat: v.lemma, en: 'I ' + firstEn(v.en), pic: window.EK ? EK.pic(v.lemma) : '' }; }
    case 'persons': { const v = pick(verbs(hasTense('pres'))), p = LC.rnd(6), c = cell(v, 'pres', p);
      return { lat: c.f, en: person(c.en, p), signs: 'persons', note: `present tense of ${v.lemma}` }; }
    case 'commands': { const v = pick(verbs(x => GK.imperatives(x))), imp = GK.imperatives(v), pl = Math.random() < .5;
      return { lat: pl ? imp[1] : imp[0], en: `${cap(GK.enTense(v.e, 'pres', 0, '').trim())}! (to ${pl ? 'more than one' : 'one person'})`, signs: 'commands', note: `present imperative of ${v.lemma}` }; }
    case 'tenses': { const t = pick(pastTenses()), v = pick(verbs(hasTense(t))), p = LC.rnd(6), c = cell(v, t, p);
      return { lat: c.f, en: person(c.en, p), signs: 'tenses', tense: t, note: `${TENSE_NAME[t]} of ${v.lemma}` }; }
    case 'scenes': return scene();
    case 'roman': { const r = pick(WORLD); return { lat: r[1], en: r[0], note: r[2], roman: true }; }
  }
}
window.PINGE_PACK = {
  lang: 'Greek', sub: 'γράφε καὶ μιμοῦ · Greek Pictionary and charades for the whole class', levels: LC.LEVELS, level, lvi, decks: DECKS, makeCard,
  pastTenses, sceneTenses, tenseName: TENSE_NAME, tenseSigns: TENSE_SIGNS, describeFrom: 1, world: 'Greek world and myths',
  yes: 'ναί', no: 'οὔ',
  ask: ['ἆρα ἄνθρωπός ἐστιν; (Is it a person?)', 'ἆρα ζῷόν ἐστιν;', 'ἆρα θεός ἐστιν;', 'ἆρα μέγα ἐστίν;', 'ἆρα ἐν τῇ θαλάσσῃ ἐστίν;'],
  games: [{ href: '../seirenes/', icon: '⛵', name: 'Sail past the Sirens!', about: 'Hangman, with the whole class on the board' }, { href: '../pente-grammata/', icon: '🟩', name: 'Pente Grammata', about: 'guess the five-letter Greek word' }]
};
})();
