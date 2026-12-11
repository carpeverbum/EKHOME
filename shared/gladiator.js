/* =====================================================================
   GLADIATOR (Ludus Gladiatorius) and, on the Greek pages, HOPLITE DUEL
   (Ὁπλομαχία). One script for both: it knows it is on a Greek page when
   GK (the Greek helpers) is loaded. Load it after the page's data, core,
   ui, trainer-lang and grammar-kinds scripts.
     Latin: gladiator/index.html         Greek: greek/gladiator/index.html
   A pupil's idea: win your kit and your fights by typing Latin correctly.
   1. Choose a kind of gladiator (murmillo, thraex, hoplomachus, retiarius).
   2. The armoury (armamentarium): one typed answer for each piece of kit.
      A right answer wins the piece; a wrong one leaves it on the rack.
   3. The arena: each right answer is a blow at your opponent, each wrong
      or late answer lets them strike you. Kit helps: the weapon hits
      harder, the helmet and guards soften blows, the shield (or net)
      stops the first blow completely.
   Solo: climb a ladder of five opponents to win the rudis (the wooden
   sword that set a gladiator free). The ladder is remembered on this
   device. Two players: arm in turns, then duel in turns on one screen.
   What to type: Latin words (from English), English meanings (from Latin),
   Latin forms (make the form, or a perfect stem), or a mixture. The
   questions follow the level and grammar points chosen on the setup page.
   The Greek version: choose your city (Athens, Sparta, Thebes, Corinth),
   arm a hoplite with κράνος, ἀσπίς, δόρυ, θώραξ and κνημῖδες, and fight in
   armed single combat at the games, as Ajax and Diomedes do at the funeral
   games of Patroclus (Iliad 23). Greek is typed with the site's Greek
   keyboard (UI.greekInput): ordinary keys or the on-screen letters.
   All the drawings are original and drawn in SVG below.
   ===================================================================== */
(function () {
'use strict';
const GR = !!window.GK;
const LANG = GR ? 'Greek' : 'Latin';
const $ = id => document.getElementById(id);
const app = $('app');
const esc = s => UI.esc(s);
/* the answer as shown in feedback, without a full stop of its own ("dominus, domini, m.") so a sentence can end after it */
const bare = s => String(s).replace(/\.$/, '');
const STORE = TL.storeKey('gladiator');
const TITLE = GR ? 'Hoplite Duel' : 'Gladiator';

/* ---------- which grammar points this game can use ---------- */
const VOC_TEST = GR ? {
  voc_noun: w => w.pos === 'noun', voc_verb: w => w.pos === 'verb', voc_adj: w => w.pos === 'adjective',
  voc_other: w => !['noun', 'verb', 'adjective'].includes(w.pos) && w.tier < 3, voc_gcse: w => w.tier === 3,
  voc_n1: w => w.pos === 'noun' && /^1/.test(w.sub.decl), voc_n2: w => w.pos === 'noun' && w.sub.decl === '2', voc_n3: w => w.pos === 'noun' && w.sub.decl === '3'
} : {
  voc_noun: w => w.pos === 'noun', voc_verb: w => w.pos === 'verb', voc_adj: w => w.pos === 'adjective',
  voc_adv: w => w.pos === 'adverb', voc_conj: w => w.pos === 'conjunction', voc_prep: w => w.pos === 'preposition',
  voc_other: w => w.pos === 'pronoun' || w.pos === 'question', voc_gcse: w => w.tier === 6,
  voc_n1: w => w.pos === 'noun' && w.sub.decl === '1', voc_n2: w => w.pos === 'noun' && w.sub.decl === '2',
  voc_n3: w => w.pos === 'noun' && w.sub.decl === '3', voc_n45: w => w.pos === 'noun' && (w.sub.decl === '4' || w.sub.decl === '5'),
  voc_v1: w => w.pos === 'verb' && w.sub.conj === '1', voc_v2: w => w.pos === 'verb' && w.sub.conj === '2',
  voc_v3: w => w.pos === 'verb' && (w.sub.conj === '3' || w.sub.conj === 'mixed'), voc_v4: w => w.pos === 'verb' && w.sub.conj === '4',
  voc_vdep: w => w.pos === 'verb' && w.sub.conj === 'dep',
  voc_adj212: w => w.pos === 'adjective' && w.sub.adj === '212', voc_adj3: w => w.pos === 'adjective' && w.sub.adj === '3'
};
/* Greek word lists: which tiers of words they switch on */
const WORD_LISTS = GR ? { wl_a: 0, wl_b: 1, wl_c: 2 } : {};
const FORM_TOPICS = GR ? ['v_pres', 'v_impf', 'v_fut', 'v_aor', 'n1f', 'n1m', 'n2', 'n3'] : ['v_pres12', 'v_pres345', 'v_impf', 'v_perf', 'v_fut', 'v_plup', 'v_pass', 'n1_na', 'n2_na', 'n1_all', 'n2_all', 'n3', 'n4', 'n5', 'voc_pp'];
const topicOK = t => !!t && (!!VOC_TEST[t.id] || FORM_TOPICS.includes(t.id) || WORD_LISTS[t.id] != null);

/* ---------- options, remembered on this device ---------- */
const opt = { mode: 'solo', type: 'lat', speed: 'normal', g1: GR ? 'athenai' : 'murmillo', g2: GR ? 'sparte' : 'thraex', s1: 0, s2: 2, n1: '', n2: '' };
try { Object.assign(opt, JSON.parse(localStorage.getItem(STORE + '-opts') || '{}')); } catch (e) {}
/* (TYPES is filled in below: an unknown kind from an old visit falls back to the first) */
const saveOpt = () => { try { localStorage.setItem(STORE + '-opts', JSON.stringify(opt)); } catch (e) {} };
let fame = { rung: 0, wins: 0, losses: 0, freed: 0 };
try { Object.assign(fame, JSON.parse(localStorage.getItem(STORE + '-fame') || '{}')); } catch (e) {}
const saveFame = () => { try { localStorage.setItem(STORE + '-fame', JSON.stringify(fame)); } catch (e) {} };

const TYPES_OF_Q = [
  ['lat', LANG + ' words', 'see the English, type the ' + LANG + ' word'],
  ['en', 'English meanings', 'see the ' + LANG + ' word, type what it means'],
  ['form', LANG + ' forms', GR ? 'make the form, such as “λύω: 3rd person plural, imperfect”' : 'make the form, such as “porto: 3rd person plural, imperfect”'],
  ['mix', 'A mixture', 'all three']
];
const SPEEDS = { relaxed: [0, 'No timer'], normal: [30, 'Normal: 30 seconds, less against stronger opponents'], fast: [16, 'Fast: 16 seconds, less against stronger opponents'] };

/* =====================================================================
   THE GLADIATORS AND THEIR KIT
   role: weapon (hits harder), dagger (a little harder), helmet (softens
   blows a lot), guard (softens blows a little), shield (stops the first
   blow of each fight completely).
   ===================================================================== */
const ROLE = {
  weapon: 'Your blows hit harder.', dagger: 'Your blows hit a little harder.', helmet: 'Blows hurt you less.',
  guard: 'Blows hurt you a little less.', shield: 'Stops the first blow of every fight.'
};
const HOPLITE_KIT = [['kranos', 'helmet', 'helmet', 'κράνος'], ['aspis', 'round shield', 'shield', 'ἀσπίς'], ['doru', 'spear', 'weapon', 'δόρυ'], ['thorax', 'breastplate', 'guard', 'θώραξ'], ['knemides', 'greaves (shin guards)', 'guard', 'κνημῖδες']];
const TYPES = GR ? {
  athenai: { name: 'Ἀθῆναι', en: 'Athens', about: 'An owl on the shield, for Athena.', emblem: 'owl', face: '#f3ead2', kit: HOPLITE_KIT },
  sparte: { name: 'Σπάρτη', en: 'Sparta', about: 'Λ on the shield, for Lakedaimon.', emblem: 'Λ', face: '#b3261e', kit: HOPLITE_KIT },
  thebai: { name: 'Θῆβαι', en: 'Thebes', about: 'The club of Herakles on the shield.', emblem: 'club', face: '#2f5aa8', kit: HOPLITE_KIT },
  korinthos: { name: 'Κόρινθος', en: 'Corinth', about: 'Ϙ (koppa) on the shield, the old first letter of Corinth.', emblem: 'Ϙ', face: '#2f7a4a', kit: HOPLITE_KIT }
} : {
  murmillo: { name: 'Murmillo', en: 'the fish-crest fighter', about: 'Big helmet with a fish-fin crest, a tall shield and a short sword.',
    kit: [['galea', 'helmet', 'helmet'], ['scutum', 'tall shield', 'shield'], ['gladius', 'sword', 'weapon'], ['manica', 'arm guard', 'guard'], ['ocrea', 'greave (shin guard)', 'guard']] },
  thraex: { name: 'Thraex', en: 'the Thracian', about: 'Griffin-crest helmet, a small square shield and a curved sword.',
    kit: [['galea', 'helmet', 'helmet'], ['parmula', 'small shield', 'shield'], ['sica', 'curved sword', 'weapon'], ['manica', 'arm guard', 'guard'], ['ocreae', 'greaves (shin guards)', 'guard']] },
  hoplomachus: { name: 'Hoplomachus', en: 'the spear fighter', about: 'Plumed helmet, a small round shield and a long spear.',
    kit: [['galea', 'helmet', 'helmet'], ['parma', 'round shield', 'shield'], ['hasta', 'spear', 'weapon'], ['manica', 'arm guard', 'guard'], ['ocreae', 'greaves (shin guards)', 'guard']] },
  retiarius: { name: 'Retiarius', en: 'the net fighter', about: 'No helmet: a shoulder guard, a net, a trident and a dagger.',
    kit: [['galerus', 'shoulder guard', 'helmet'], ['rete', 'net', 'shield'], ['tridens', 'trident', 'weapon'], ['manica', 'arm guard', 'guard'], ['pugio', 'dagger', 'dagger']] }
};
const SKINS = ['#f1c9a0', '#d9a273', '#a86b42', '#6e4428'];
/* the solo ladder: five opponents, each stronger than the last */
const LADDER = [
  { name: 'Pulex', en: 'the Flea', type: 'thraex', hp: 60, hit: 12, skin: 1, cloth: '#3f7fbf' },
  { name: 'Asellus', en: 'the Little Donkey', type: 'hoplomachus', hp: 75, hit: 15, skin: 0, cloth: '#2f9e6e' },
  { name: 'Taurus', en: 'the Bull', type: 'murmillo', hp: 90, hit: 18, skin: 2, cloth: '#7a4bb3' },
  { name: 'Ursus', en: 'the Bear', type: 'retiarius', hp: 105, hit: 21, skin: 3, cloth: '#3a5aa8' },
  { name: 'Leo Invictus', en: 'the Unbeaten Lion', type: 'murmillo', hp: 120, hit: 24, skin: 1, cloth: '#1f1f1f' }
];
if (GR) LADDER.splice(0, 5,
  { name: 'Κώνωψ', en: 'the Gnat', type: 'korinthos', hp: 60, hit: 12, skin: 1, cloth: '#3f7fbf' },
  { name: 'Βάτραχος', en: 'the Frog', type: 'thebai', hp: 75, hit: 15, skin: 0, cloth: '#2f9e6e' },
  { name: 'Ταῦρος', en: 'the Bull', type: 'athenai', hp: 90, hit: 18, skin: 2, cloth: '#7a4bb3' },
  { name: 'Ἄρκτος', en: 'the Bear', type: 'sparte', hp: 105, hit: 21, skin: 3, cloth: '#5a3a1a' },
  { name: 'Λέων ὁ ἀήττητος', en: 'the Unbeaten Lion', type: 'sparte', hp: 120, hit: 24, skin: 1, cloth: '#1f1f1f' });
if (!TYPES[opt.g1]) opt.g1 = Object.keys(TYPES)[0];
if (!TYPES[opt.g2]) opt.g2 = Object.keys(TYPES)[1];
/* a piece of kit's name as pupils see it */
const kn = k => k[3] || k[0];

/* =====================================================================
   THE DRAWINGS: one gladiator facing right in a 160 × 220 box. Each piece
   of kit is its own group, so the armoury can show the pieces as they
   are won. P = palette { skin, cloth, shield }.
   ===================================================================== */
const BRZ = '#c8902e', BRZ_D = '#8a5a14', STEEL = '#d9dee3', STEEL_D = '#7d8790', WOOD = '#9a6a3a', INK = '#3a2412';
const PIECE = {
  /* helmets */
  'murmillo:galea': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M58 58 Q60 30 82 28 Q104 30 106 58 Z" fill="${BRZ}"/>
    <path d="M52 60 Q82 52 112 60 L110 65 Q82 58 54 65 Z" fill="${BRZ}"/>
    <path d="M70 30 Q66 6 92 2 Q112 2 116 18 Q100 14 96 30 Z" fill="#b3261e"/>
    <path d="M78 10 L88 26 M90 6 L96 24 M102 6 L102 22" stroke="#7a1410" stroke-width="1.5"/>
    <rect x="84" y="40" width="20" height="18" rx="4" fill="${STEEL_D}"/><path d="M88 41v16M93 41v16M98 41v16M84 47h20M84 52h20" stroke="${STEEL}" stroke-width="1.5"/></g>`,
  'thraex:galea': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M60 58 Q60 30 82 28 Q104 30 104 58 Z" fill="${BRZ}"/>
    <path d="M54 60 Q82 54 110 60 L108 65 Q82 60 56 65 Z" fill="${BRZ}"/>
    <path d="M72 32 Q72 12 92 10 Q108 10 112 22 L104 24 Q100 18 94 20 Q86 22 88 34 Z" fill="${BRZ_D}"/>
    <circle cx="104" cy="18" r="2" fill="${INK}"/>
    <path d="M66 30 Q60 14 70 6 M62 34 Q52 22 58 12" stroke="#b3261e" stroke-width="3" fill="none"/>
    <rect x="84" y="40" width="20" height="18" rx="4" fill="${STEEL_D}"/><path d="M88 41v16M93 41v16M98 41v16M84 47h20M84 52h20" stroke="${STEEL}" stroke-width="1.5"/></g>`,
  'hoplomachus:galea': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M70 32 Q58 8 64 0 Q74 10 76 30 Z" fill="#f3f0e6"/><path d="M88 30 Q90 6 102 0 Q104 14 92 32 Z" fill="#f3f0e6"/>
    <path d="M60 58 Q60 30 82 28 Q104 30 104 58 Z" fill="${BRZ}"/>
    <path d="M54 60 Q82 54 110 60 L108 65 Q82 60 56 65 Z" fill="${BRZ}"/>
    <path d="M72 30 L82 22 L92 30" fill="#2f5aa8"/>
    <rect x="84" y="40" width="20" height="18" rx="4" fill="${STEEL_D}"/><path d="M88 41v16M93 41v16M98 41v16M84 47h20M84 52h20" stroke="${STEEL}" stroke-width="1.5"/></g>`,
  'retiarius:galerus': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M62 82 L58 48 Q66 44 72 50 L76 84 Z" fill="${BRZ}"/><path d="M61 56l11-3M62 64l11-3M63 72l11-3" stroke="${BRZ_D}" stroke-width="1.5"/></g>`,
  /* shields (drawn in front of the body) */
  'murmillo:scutum': P => `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round">
    <path d="M96 84 Q112 80 128 84 L128 164 Q112 168 96 164 Z" fill="${P.shield}"/>
    <path d="M100 88 Q112 85 124 88 L124 160 Q112 163 100 160 Z" fill="none" stroke="${BRZ}" stroke-width="2"/>
    <circle cx="112" cy="124" r="8" fill="${BRZ}"/><path d="M104 104 L120 104 M104 144 L120 144" stroke="${BRZ}" stroke-width="2.5"/></g>`,
  'thraex:parmula': P => `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M98 98 Q112 95 126 98 L126 128 Q112 131 98 128 Z" fill="${P.shield}"/><path d="M102 102 L122 124 M122 102 L102 124" stroke="${BRZ}" stroke-width="2"/><circle cx="112" cy="113" r="4" fill="${BRZ}"/></g>`,
  'hoplomachus:parma': P => `<g stroke="${INK}" stroke-width="2.2"><circle cx="112" cy="112" r="20" fill="${BRZ}"/><circle cx="112" cy="112" r="14" fill="${P.shield}"/><circle cx="112" cy="112" r="4" fill="${BRZ}"/></g>`,
  'retiarius:rete': () => `<g stroke="${INK}" stroke-width="1.4" fill="none"><path d="M100 106 Q118 104 130 112 L138 176 Q116 184 96 176 Z" fill="#e9dcb8" fill-opacity=".55" stroke-width="2"/>
    <path d="M102 116l32 0M101 128l35 0M100 140l36 2M99 152l38 2M98 164l39 2M108 106l-6 70M116 105l-2 74M124 107l2 72M132 110l4 68"/></g>`,
  /* weapons (held in the front hand at about 122, 84) */
  'murmillo:gladius': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" transform="rotate(-28 122 84)"><path d="M128 80 L158 80 L166 84 L158 88 L128 88 Z" fill="${STEEL}"/><path d="M130 84h26" stroke="${STEEL_D}" stroke-width="1"/><rect x="124" y="75" width="5" height="18" rx="2" fill="${BRZ}"/><rect x="112" y="81" width="12" height="6" rx="2" fill="${WOOD}"/><circle cx="111" cy="84" r="3.5" fill="${BRZ}"/></g>`,
  'thraex:sica': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" transform="rotate(-28 122 84)"><path d="M128 80 Q150 78 158 90 L166 104 Q152 92 128 88 Z" fill="${STEEL}"/><rect x="124" y="75" width="5" height="18" rx="2" fill="${BRZ}"/><rect x="112" y="81" width="12" height="6" rx="2" fill="${WOOD}"/><circle cx="111" cy="84" r="3.5" fill="${BRZ}"/></g>`,
  'hoplomachus:hasta': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M40 118 L146 54" stroke="${WOOD}" stroke-width="4.5" stroke-linecap="round"/><path d="M144 50 L160 44 L152 60 Z" fill="${STEEL}"/></g>`,
  'retiarius:tridens': () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M36 122 L144 52" stroke="${WOOD}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M136 58 L148 50 M140 64 L158 52 M133 52 L148 41 M148 50 L156 38 M140 64 L156 60" stroke="${STEEL_D}" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`,
  'retiarius:pugio': () => `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M64 128 L58 154 L62 158 L68 132 Z" fill="${STEEL}"/><rect x="60" y="122" width="12" height="7" rx="2" fill="${BRZ}"/></g>`,
  /* arm and leg guards */
  manica: () => `<g stroke="${INK}" stroke-width="1.6"><path d="M94 76 L120 78 L120 90 L94 92 Z" fill="#efe6cf"/><path d="M99 76.5v15M104 77v14.5M109 77.5v14M114 78v13" stroke="#b9a57a"/></g>`,
  'ocrea': () => `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M84 160 Q92 154 100 160 L100 202 Q92 206 84 202 Z" fill="${BRZ}"/><path d="M88 170h8M88 182h8" stroke="${BRZ_D}"/></g>`,
  'ocreae': () => `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M60 160 Q68 154 76 160 L76 202 Q68 206 60 202 Z" fill="${BRZ_D}"/><path d="M84 160 Q92 154 100 160 L100 202 Q92 206 84 202 Z" fill="${BRZ}"/><path d="M88 170h8M88 182h8" stroke="${BRZ_D}"/></g>`,
  /* the hoplite (Greek pages) */
  kranos: () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <path d="M62 30 Q60 4 84 4 Q108 4 108 26 Q90 16 78 18 Q66 20 62 30 Z" fill="#b3261e"/><path d="M66 24 Q80 10 102 14" stroke="#7a1410" stroke-width="1.5" fill="none"/>
    <path d="M62 62 Q58 28 82 26 Q106 28 104 48 L100 52 L100 64 L90 70 L90 54 L84 50 L74 54 L74 70 L64 70 Z" fill="${BRZ}"/>
    <path d="M84 40 Q92 37 102 40 L101 45 Q92 43 84 45 Z" fill="${INK}"/><path d="M90 45 L90 56" stroke-width="3"/></g>`,
  aspis: P => `<g stroke="${INK}" stroke-width="2.2"><circle cx="112" cy="118" r="32" fill="${BRZ}"/><circle cx="112" cy="118" r="26" fill="${P.face || P.shield}"/>${emblemSVG(P.emblem, 112, 118)}</g>`,
  doru: () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M34 124 L146 54" stroke="${WOOD}" stroke-width="4.5" stroke-linecap="round"/><path d="M143 50 L162 42 L152 61 Z" fill="${BRZ}"/><path d="M34 124 L28 128" stroke="${BRZ}" stroke-width="5" stroke-linecap="round"/></g>`,
  thorax: () => `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M58 74 Q81 66 104 74 L104 124 L58 124 Z" fill="#efe3c2"/><path d="M58 88 L104 88 M70 74 L70 88 M92 74 L92 88" stroke="#b9a57a"/>
    <path d="M58 124 L104 124 L102 146 L60 146 Z" fill="#e3d3a8"/><path d="M66 124v22M74 124v22M82 124v22M90 124v22M98 124v22" stroke="#b9a57a"/></g>`,
  knemides: () => `<g stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M60 160 Q68 154 76 160 L76 202 Q68 206 60 202 Z" fill="${BRZ_D}"/><path d="M84 160 Q92 154 100 160 L100 202 Q92 206 84 202 Z" fill="${BRZ}"/><path d="M88 168 Q92 172 96 168 M88 186 Q92 190 96 186" stroke="${BRZ_D}" fill="none"/></g>`,
  /* the wooden practice sword, held until a real weapon is won */
  rudis: () => `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round" transform="rotate(-28 122 84)"><path d="M126 80 L156 80 Q162 84 156 88 L126 88 Z" fill="#c9965a"/><rect x="114" y="81" width="12" height="6" rx="2" fill="${WOOD}"/></g>`
};
/* the device painted on a hoplite's shield */
function emblemSVG(e, x, y) {
  if (!e) return '';
  if (e === 'owl') return `<g stroke="${INK}" stroke-width="1.6"><ellipse cx="${x}" cy="${y + 3}" rx="10" ry="13" fill="#8a6a3a"/><circle cx="${x - 4.5}" cy="${y - 4}" r="4.5" fill="#fff"/><circle cx="${x + 4.5}" cy="${y - 4}" r="4.5" fill="#fff"/><circle cx="${x - 4.5}" cy="${y - 4}" r="1.6" fill="${INK}"/><circle cx="${x + 4.5}" cy="${y - 4}" r="1.6" fill="${INK}"/><path d="M${x - 2} ${y + 1} L${x} ${y + 4} L${x + 2} ${y + 1} Z" fill="${BRZ}"/></g>`;
  if (e === 'club') return `<path d="M${x - 4} ${y + 18} L${x - 2} ${y - 6} Q${x - 8} ${y - 16} ${x} ${y - 20} Q${x + 9} ${y - 16} ${x + 3} ${y - 6} L${x + 3} ${y + 18} Z" fill="#f3ead2" stroke="${INK}" stroke-width="1.6"/>`;
  return `<text x="${x}" y="${y + 11}" text-anchor="middle" font-size="32" font-weight="700" font-family="Georgia, serif" fill="#f3ead2" stroke="${INK}" stroke-width="1">${e}</text>`;
}
const pieceKey = (type, id) => PIECE[type + ':' + id] ? type + ':' + id : id;
/* draw a whole gladiator. have = the kit ids he has (all if not given) */
function gladiatorSVG(type, P, have) {
  const T = TYPES[type], ids = have || T.kit.map(k => k[0]);
  const on = id => ids.includes(id);
  const k = role => T.kit.find(x => x[2] === role);
  const helmet = k('helmet'), shield = k('shield'), weapon = k('weapon');
  const helmetOn = helmet && on(helmet[0]) && helmet[0] !== 'galerus';
  const p = id => on(id) && PIECE[pieceKey(type, id)] ? PIECE[pieceKey(type, id)](P) : '';
  return `<svg viewBox="0 0 170 220" aria-hidden="true" focusable="false">
    <ellipse cx="84" cy="210" rx="50" ry="6" fill="rgba(0,0,0,.18)"/>
    <g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
      <path d="M62 146 L62 204 L76 204 L76 146 Z" fill="${P.skin}"/><ellipse cx="70" cy="206" rx="11" ry="5" fill="#7a4a22"/>
      <path d="M84 146 L84 204 L100 204 L100 146 Z" fill="${P.skin}"/><ellipse cx="96" cy="206" rx="12" ry="5" fill="#7a4a22"/>
      <path d="M58 126 L104 126 L98 152 Q81 162 64 152 Z" fill="${P.cloth}"/>
      <rect x="60" y="70" width="42" height="58" rx="14" fill="${P.skin}"/>
      <path d="M70 96 Q76 100 82 96 M86 96 Q92 100 98 96" stroke="rgba(0,0,0,.25)" fill="none"/>
      ${GR ? '' : `<rect x="56" y="120" width="50" height="10" rx="3" fill="${BRZ}"/><rect x="76" y="119" width="10" height="12" rx="2" fill="${BRZ_D}"/>`}
      <path d="M66 76 Q56 96 64 118" stroke="${P.skin}" stroke-width="10" stroke-linecap="round" fill="none"/>
    </g>${p('thorax')}<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">
      <rect x="76" y="62" width="12" height="12" fill="${P.skin}"/>
      <circle cx="82" cy="50" r="18" fill="${P.skin}"/>
      ${helmetOn ? '' : `<path d="M64 48 Q64 30 82 30 Q98 30 100 42 Q90 38 80 40 Q72 42 70 52 Z" fill="#3a2412"/>
        <circle cx="74" cy="52" r="4" fill="${P.skin}"/><circle cx="92" cy="48" r="2.4" fill="${INK}" stroke="none"/>
        <path d="M89 43 l7 -1" stroke-width="2"/><path d="M90 58 Q95 60 99 56" fill="none"/>`}
    </g>
    ${p('pugio')}
    ${on(weapon[0]) ? p(weapon[0]) : PIECE.rudis()}
    <g stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M92 80 L122 80 L122 90 L92 92 Z" fill="${P.skin}"/><circle cx="123" cy="85" r="6.5" fill="${P.skin}"/></g>
    ${p('manica')}
    ${p('ocrea')}${p('ocreae')}${p('knemides')}
    ${helmet ? p(helmet[0]) : ''}
    ${shield ? p(shield[0]) : ''}
  </svg>`;
}
/* one piece of kit on its own, for the rack */
const ICON_BOX = { kranos: '52 0 62 74', aspis: '78 84 68 68', doru: '24 36 142 96', thorax: '54 64 54 86', knemides: '54 150 52 60', galea: '48 -4 72 72', galerus: '48 40 36 50', scutum: '90 78 44 94', parmula: '92 90 40 44', parma: '88 88 48 48', rete: '92 100 50 88',
  gladius: '100 40 76 76', sica: '100 40 76 76', hasta: '30 36 136 92', tridens: '30 30 136 96', pugio: '52 118 24 44', manica: '90 70 34 28', ocrea: '78 150 28 60', ocreae: '54 150 52 60' };
function kitIcon(type, id, P) {
  const f = PIECE[pieceKey(type, id)];
  return `<svg viewBox="${ICON_BOX[id] || '0 0 170 220'}" aria-hidden="true" focusable="false">${f ? f(P) : ''}</svg>`;
}
const palette = (skin, cloth, shield, type) => ({ skin: SKINS[skin] || SKINS[0], cloth: cloth || '#b3261e', shield: shield || '#b3261e',
  emblem: TYPES[type] && TYPES[type].emblem, face: TYPES[type] && TYPES[type].face });
const PLAYER_COLOURS = [['#b3261e', '#b3261e'], ['#2f6fb3', '#2f6fb3']];

/* =====================================================================
   THE QUESTIONS: everything is typed. Marked with TL.matchTarget (Latin:
   case, macrons and j/i do not matter) and TL.matchEnglish (any one
   meaning; small spelling slips allowed and pointed out).
   ===================================================================== */
const tierOf = cfg => TL.levelTier(cfg.level);
function vocabPool(cfg) {
  const tests = cfg.topics.map(t => VOC_TEST[t]).filter(Boolean);
  const lists = cfg.topics.filter(t => WORD_LISTS[t] != null).map(t => WORD_LISTS[t]);
  const all = TL.words().filter(w => w.tier <= tierOf(cfg) && w.en && (!lists.length || lists.includes(w.tier) || w.tier > 2));
  let list = tests.length ? all.filter(w => tests.some(f => f(w))) : [];
  if (list.length < 4) list = all.filter(w => w.pos === 'noun' || w.pos === 'verb');
  return list;
}
const formsOn = cfg => cfg.topics.some(t => FORM_TOPICS.includes(t) && t !== 'voc_pp');
const ppOn = cfg => !GR && cfg.topics.includes('voc_pp');
const POS_NAME = { noun: 'noun', verb: 'verb', adjective: 'adjective', adverb: 'adverb', conjunction: 'conjunction', preposition: 'preposition', pronoun: 'pronoun', question: 'question word', number: 'number' };
function makeQ(G) {
  const cfg = G.cfg;
  let kind = opt.type;
  if (kind === 'mix') kind = LC.pick(['lat', 'en', 'form']);
  if (kind === 'form' && !formsOn(cfg) && !ppOn(cfg)) kind = 'lat';
  for (let tries = 0; tries < 30; tries++) {
    let q = null;
    try { q = kind === 'form' ? formQ(cfg) : vocabQ(cfg, kind); } catch (e) { q = null; }
    if (q && !G.seen.has(q.prompt)) { G.seen.add(q.prompt); return q; }
    if (q && tries > 20) return q;
  }
  return vocabQ(cfg, 'lat');
}
function vocabQ(cfg, kind) {
  const pool = vocabPool(cfg), w = LC.pick(pool);
  const all = TL.words().filter(x => x.tier <= Math.max(tierOf(cfg), w.tier));
  const topic = TL.topicOf(w), topicLabel = LC.TOPIC[topic] ? LC.TOPIC[topic].label : 'Vocabulary';
  const pos = POS_NAME[w.pos] || 'word';
  if (kind === 'en') {
    /* the same Latin or Greek word may have more than one entry (e.g. "cum"): any of their meanings counts */
    const ens = all.filter(x => TL.normT(x.head) === TL.normT(w.head)).map(x => x.en);
    return { kind, topic, topicLabel, ask: `Type the English meaning of this ${pos}`, prompt: w.dict, lat: true, answer: w.en, show: w.en,
      check: t => { let best = ''; ens.forEach(e => { const m = TL.matchEnglish(t, e); if (m === 'exact' || (m === 'close' && !best)) best = m; }); return best; },
      explain: `${w.dict} means “${w.en}”.` };
  }
  /* English to Latin (or Greek): any word of the same kind with a meaning in common counts */
  const answers = LC.uniq(all.filter(x => x.pos === w.pos && TL.overlaps(x.en, w.en)).flatMap(x => x.ans).concat(w.ans));
  return { kind: 'lat', topic, topicLabel, ask: `Type the ${LANG} ${pos} for`, prompt: w.en, lat: false, answer: w.head, show: w.dict,
    check: t => TL.matchTarget(t, answers) ? 'exact' : '', explain: `${w.dict} means “${w.en}”.` };
}
function formQ(cfg) {
  if (!GR && ppOn(cfg) && (!formsOn(cfg) || LC.rnd(3) === 0)) {
    const q = LC.question(cfg, { topic: 'voc_pp' });
    const m = /^What is the perfect tense \((.*?)\) of (.*)\?$/.exec(q.ask);
    return { kind: 'form', topic: 'voc_pp', topicLabel: LC.TOPIC.voc_pp.label, ask: 'Type the perfect tense (1st person singular) of', prompt: m ? `${m[2]}: ${m[1]}` : q.prompt, lat: true,
      answer: q.answer, show: q.answer, check: t => TL.matchTarget(t, q.answer) ? 'exact' : '', explain: q.explain };
  }
  const t = LC.paradigm(cfg, { minCols: 1 }), cell = LC.pick(LC.pick(t.cells));
  const [word, a, b] = cell.faces;
  return { kind: 'form', topic: 'tables:' + t.kind, topicLabel: t.kind === 'verb' ? 'Verb tables' : 'Noun tables', ask: `Type the ${LANG} form`, prompt: `${word}: ${a}, ${b}`, lat: false,
    answer: cell.f, show: cell.f, check: x => TL.matchTarget(x, cell.f) ? 'exact' : '', explain: `${cell.f}: ${cell.desc}${cell.en ? ' (“' + cell.en + '”)' : ''}.` };
}

/* =====================================================================
   SETUP
   ===================================================================== */
let G = null;
function setup() {
  clearTimers();
  G = null;
  UI.topbar(TITLE, GR ? 'Ὁπλομαχία · type the Greek, win the fight' : 'Ludus Gladiatorius · type the Latin, win the fight');
  const typeCards = which => Object.entries(TYPES).map(([id, T]) => `<button class="gtype" data-${which}="${id}" aria-pressed="${opt[which] === id}">
      ${gladiatorSVG(id, palette(which === 'g1' ? opt.s1 : opt.s2, PLAYER_COLOURS[which === 'g1' ? 0 : 1][0], PLAYER_COLOURS[which === 'g1' ? 0 : 1][1], id))}<b${GR ? ' class="lat"' : ''}>${esc(T.name)}</b><span>${esc(T.en)}</span></button>`).join('');
  const skins = which => `<div class="skins" role="group" aria-label="Skin colour">${SKINS.map((c, i) => `<button class="skin" style="background:${c}" data-${which}="${i}" aria-pressed="${opt[which] === i}" title="Skin colour ${i + 1}"></button>`).join('')}</div>`;
  const ladder = `<div class="ladder">${LADDER.map((o, i) => `<span class="rung${i < fame.rung ? ' done' : i === fame.rung ? ' next' : ''}">${i < fame.rung ? '✓ ' : ''}${esc(o.name)}</span>`).join('')}<span class="rung${fame.rung >= LADDER.length ? ' done' : ''}">${GR ? '🏆 τρίπους' : '🗡️ rudis'}</span></div>`;
  app.innerHTML = `
    <section class="panel"><h2>Players</h2>
      <div class="chips" id="md"><button class="chip" data-v="solo" aria-pressed="${opt.mode === 'solo'}">One player (against the ladder)</button><button class="chip" data-v="duo" aria-pressed="${opt.mode === 'duo'}">Two players (a duel on one screen)</button></div>
      ${opt.mode === 'solo' ? `<p class="note" style="margin-bottom:0">${GR ? 'Beat five opponents, one after another, to win the first prize: a bronze tripod (<span class="lat">τρίπους</span>), as at the funeral games of Patroclus.' : 'Beat five opponents, one after another, to win the <i>rudis</i>, the wooden sword that set a gladiator free.'} Your place on the ladder is remembered on this device.</p>${ladder}
        <p class="note">Victories: <b>${fame.wins}</b> · ${GR ? 'Tripods won' : 'Times set free'}: <b>${fame.freed}</b>${fame.rung || fame.wins ? ' · <button class="btn sm" id="reset">Start the ladder again</button>' : ''}</p>` : ''}
    </section>
    ${opt.mode === 'solo' ? `<section class="panel"><h2>${GR ? 'Your city' : 'Your gladiator'}</h2><div class="types" id="t1">${typeCards('g1')}</div>
      <div class="row" style="margin-top:10px;gap:20px;align-items:flex-end"><div><div class="label">Your ${GR ? 'hoplite' : 'gladiator'}’s name (optional)</div><input class="namein" id="n1" maxlength="20" value="${esc(opt.n1)}" placeholder="${GR ? 'e.g. Nikias' : 'e.g. Flamma'}"></div><div><div class="label">Skin colour</div>${skins('s1')}</div></div></section>`
    : `<section class="panel"><h2>${GR ? 'The hoplites' : 'The gladiators'}</h2><div class="players2">
        <div><h3>Player 1</h3><input class="namein" id="n1" maxlength="20" value="${esc(opt.n1)}" placeholder="Player 1’s name"><div class="types" id="t1" style="margin-top:8px">${typeCards('g1')}</div>${skins('s1')}</div>
        <div><h3>Player 2</h3><input class="namein" id="n2" maxlength="20" value="${esc(opt.n2)}" placeholder="Player 2’s name"><div class="types" id="t2" style="margin-top:8px">${typeCards('g2')}</div>${skins('s2')}</div></div></section>`}
    <section class="panel"><h2>What do you type?</h2><div class="chips" id="ty">${TYPES_OF_Q.map(([v, l, d]) => `<button class="chip" data-v="${v}" aria-pressed="${opt.type === v}" title="${esc(d)}">${l}</button>`).join('')}</div>
      <p class="note">${esc(TYPES_OF_Q.find(x => x[0] === opt.type)[2])}. ${GR ? 'Accents are not needed.' : 'Macrons are not needed.'}</p>
      <div class="label">Timer</div><div class="chips" id="sp">${Object.entries(SPEEDS).map(([v, [s, l]]) => `<button class="chip" data-v="${v}" aria-pressed="${opt.speed === v}">${esc(l)}</button>`).join('')}</div></section>
    <section class="panel" id="lv"></section>
    <div class="row end"><button class="btn primary big" id="go">To the armoury!</button></div>`;
  UI.settingsPanel($('lv'), { filter: topicOK });
  const chipGroup = (id, key) => $(id) && $(id).addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; keepNames(); opt[key] = c.dataset.v; saveOpt(); setup(); });
  chipGroup('md', 'mode'); chipGroup('ty', 'type'); chipGroup('sp', 'speed');
  app.querySelectorAll('[data-g1],[data-g2],[data-s1],[data-s2]').forEach(b => b.onclick = () => {
    keepNames();
    ['g1', 'g2'].forEach(k => { if (b.dataset[k]) opt[k] = b.dataset[k]; });
    ['s1', 's2'].forEach(k => { if (b.dataset[k] != null) opt[k] = +b.dataset[k]; });
    saveOpt(); const y = scrollY; setup(); scrollTo(0, y);
  });
  if ($('reset')) $('reset').onclick = () => { fame.rung = 0; saveFame(); setup(); };
  $('go').onclick = () => { keepNames(); saveOpt(); start(); };
}
function keepNames() { if ($('n1')) opt.n1 = $('n1').value.trim(); if ($('n2')) opt.n2 = $('n2').value.trim(); }

/* =====================================================================
   THE GAME
   ===================================================================== */
const TIMERS = [];
function later(f, ms) { const t = setTimeout(f, ms); TIMERS.push(t); return t; }
function clearTimers() { TIMERS.splice(0).forEach(clearTimeout); if (G && G.raf) cancelAnimationFrame(G.raf); }
function newFighter(which) {
  const k = which === 1 ? 'g1' : 'g2', type = opt[k], cols = PLAYER_COLOURS[which - 1];
  const name = (which === 1 ? opt.n1 : opt.n2) || (opt.mode === 'solo' ? 'You' : 'Player ' + which);
  return { name, type, P: palette(which === 1 ? opt.s1 : opt.s2, cols[0], cols[1], type), have: [], hp: 100, max: 100, blockUsed: false, right: 0, asked: 0 };
}
function start() {
  const cfg = UI.cfgFor(topicOK);
  G = { cfg, seen: new Set(), log: [], players: opt.mode === 'solo' ? [newFighter(1)] : [newFighter(1), newFighter(2)], step: 0 };
  armoury();
}
/* ---------- 1. the armoury ---------- */
function armoury() {
  /* each player answers one question per piece, in turns */
  const n = G.players.length, kitN = 5, total = kitN * n;
  if (G.step >= total) return arena();
  const who = G.players[G.step % n], piece = TYPES[who.type].kit[Math.floor(G.step / n)];
  UI.topbar(TITLE, GR ? 'Ὁπλοθήκη · win your armour' : 'Armamentarium · win your kit', G.cfg);
  const q = makeQ(G); G.q = q;
  app.innerHTML = `<section class="panel"><h2>${GR ? '<span class="lat" style="font-size:inherit;color:inherit">Ὁπλοθήκη</span>' : 'Armamentarium'} <span>the armoury${n > 1 ? `: ${esc(who.name)}’s turn` : ''}</span></h2>
    <div class="armoury"><div class="fig" id="fig">${gladiatorSVG(who.type, who.P, who.have)}</div>
    <div><div class="rack" id="rack">${rackHTML(who, piece[0])}</div>
      <p class="note" style="text-align:center;margin:0 0 6px">Answer correctly to win the <b class="lat">${esc(kn(piece))}</b> (${esc(piece[1])}). ${esc(ROLE[piece[2]])}</p>
      <div class="qcard">${qHTML(q, false)}</div></div></div></section>`;
  wireAnswer(q, false, (res, given) => {
    who.asked++;
    if (res) { who.have.push(piece[0]); who.right++; }
    $('fig').innerHTML = gladiatorSVG(who.type, who.P, who.have);
    $('rack').innerHTML = rackHTML(who, null, piece[0], !!res);
    const fb = res ? `Right! You win the <b class="lat">${esc(kn(piece))}</b>.${res === 'close' ? ` (Check the spelling: <b>${esc(q.show)}</b>.)` : ''}`
      : `Not quite: it is <b class="${q.kind === 'en' ? '' : 'lat'}">${esc(bare(q.show))}</b>. The <span class="lat">${esc(kn(piece))}</span> stays on the rack.`;
    afterAnswer(res, fb, () => { G.step++; armoury(); }, G.step + 1 >= total ? 'Into the arena!' : 'Next piece');
  });
}
function rackHTML(who, now, just, won) {
  return TYPES[who.type].kit.map(([id, en, role, shown]) => {
    const has = who.have.includes(id), idx = TYPES[who.type].kit.findIndex(k => k[0] === id), cur = TYPES[who.type].kit.findIndex(k => k[0] === (now || just));
    const cls = id === now ? ' now' : has ? ' won' : (idx < cur || (id === just && !won)) ? ' lost' : '';
    return `<div class="kit${cls}" title="${esc(en)}">${kitIcon(who.type, id, who.P)}<div class="ln lat">${esc(shown || id)}</div><div class="en">${esc(en)}</div></div>`;
  }).join('');
}
/* ---------- 2. the arena ---------- */
const kitRole = (f, role) => TYPES[f.type].kit.filter(k => k[2] === role && f.have.includes(k[0])).length;
const armour = f => kitRole(f, 'helmet') * 4 + kitRole(f, 'guard') * 2;
const power = f => 14 + kitRole(f, 'weapon') * 8 + kitRole(f, 'dagger') * 4;
function arena() {
  G.turn = 0; G.over = false;
  if (opt.mode === 'solo') {
    const o = LADDER[Math.min(fame.rung, LADDER.length - 1)];
    const champion = fame.rung >= LADDER.length;
    const foe = champion ? LC.pick(LADDER.slice(2)) : o;
    G.foe = { name: foe.name, en: foe.en, type: foe.type, P: palette(foe.skin, foe.cloth, foe.cloth, foe.type), have: TYPES[foe.type].kit.map(k => k[0]),
      hp: foe.hp + (champion ? 20 : 0), max: foe.hp + (champion ? 20 : 0), hit: foe.hit + (champion ? 2 : 0), cpu: true, rungIdx: LADDER.indexOf(foe), champion };
    G.secs = SPEEDS[opt.speed][0] ? Math.max(8, SPEEDS[opt.speed][0] - Math.min(fame.rung, 4) * (opt.speed === 'fast' ? 1 : 2)) : 0;
  } else G.secs = SPEEDS[opt.speed][0];
  const L = G.players[0], R = opt.mode === 'solo' ? G.foe : G.players[1];
  G.L = L; G.R = R;
  UI.topbar(TITLE, GR ? 'Ἀγών · fight!' : 'Arena · fight!', G.cfg);
  const kitLine = f => f.cpu ? (GR ? `${esc(f.en)}, from ${TYPES[f.type].en}` : `${TYPES[f.type].name}, ${esc(f.en)}`) : `${GR ? TYPES[f.type].en : TYPES[f.type].name} · kit ${f.have.length}/5`;
  app.innerHTML = `<div class="arena">
      <svg class="crowd" id="crowd" viewBox="0 0 860 58" preserveAspectRatio="none" aria-hidden="true">${crowdSVG()}</svg>
      <div class="shout" id="shout" aria-live="polite"></div>
      <div class="sandpit">
        <div class="side left" id="sL"><div class="nm${GR && L.cpu ? ' lat' : ''}">${esc(L.name)}</div><div class="sub">${kitLine(L)}</div><div class="hp" id="hpL"><i style="width:100%"></i></div><div class="gl">${gladiatorSVG(L.type, L.P, L.have)}</div></div>
        <div class="side right" id="sR"><div class="nm${GR && R.cpu ? ' lat' : ''}">${esc(R.name)}</div><div class="sub">${kitLine(R)}</div><div class="hp" id="hpR"><i style="width:100%"></i></div><div class="gl">${gladiatorSVG(R.type, R.P, R.have)}</div></div>
      </div></div>
    <section class="panel qcard" id="qc"></section>
    <p class="note" style="text-align:center">${opt.mode === 'solo' ? 'Each right answer is a blow at your opponent. A wrong or late answer lets them strike you.' : 'Take turns. A right answer strikes your opponent; a wrong or late one misses.'}</p>`;
  shout(opt.mode === 'solo' ? (G.foe.champion ? 'A champion’s bout!' : `Bout ${G.foe.rungIdx + 1} of 5`) : (GR ? 'Μάχεσθε! (fight!)' : 'Pugnate!'), 1600);
  later(round, 900);
}
function crowdSVG() {
  const cols = ['#f1c9a0', '#d9a273', '#a86b42', '#6e4428'], tun = ['#b3261e', '#2f6fb3', '#f2a93b', '#2f9e44', '#fff3d6', '#7a4bb3'];
  let s = '<rect x="0" y="0" width="860" height="58" fill="#b77f45"/><rect x="0" y="30" width="860" height="4" fill="#8a5a2a"/><g class="heads">';
  for (let r = 0; r < 2; r++) for (let i = 0; i < 44; i++) {
    const x = 10 + i * 19.5 + (r ? 9 : 0), y = r ? 46 : 20;
    s += `<rect x="${x - 7}" y="${y}" width="14" height="12" rx="5" fill="${tun[(i * 7 + r * 3) % tun.length]}"/><circle cx="${x}" cy="${y - 3}" r="6" fill="${cols[(i * 5 + r) % 4]}"/>`;
  }
  return s + '</g>';
}
function shout(text, ms) {
  const el = $('shout'); if (!el) return;
  el.textContent = text; el.classList.add('on');
  clearTimeout(G.shoutT); G.shoutT = setTimeout(() => el.classList.remove('on'), ms || 1300);
}
function cheer() { const c = $('crowd'); if (!c) return; c.classList.remove('cheer'); void c.getBoundingClientRect(); c.classList.add('cheer'); }
function round() {
  if (G.over || !$('qc')) return;
  const solo = opt.mode === 'solo', me = solo ? G.L : (G.turn === 0 ? G.L : G.R);
  ['sL', 'sR'].forEach(id => { const el = $(id); el.querySelector('.turnflag') && el.querySelector('.turnflag').remove(); });
  if (!solo) $(G.turn === 0 ? 'sL' : 'sR').insertAdjacentHTML('afterbegin', `<span class="turnflag">${esc(me.name)}’s turn</span>`);
  const q = makeQ(G); G.q = q;
  $('qc').innerHTML = (solo ? '' : `<h2 style="margin-bottom:4px">${esc(me.name)}, strike!</h2>`) + qHTML(q, !!G.secs);
  const started = performance.now();
  wireAnswer(q, !!G.secs, (res, given) => {
    me.asked++;
    const fast = G.secs && (performance.now() - started) < G.secs * 500;
    if (res) me.right++;
    const att = solo ? (res ? G.L : G.R) : me, def = att === G.L ? G.R : G.L;
    let fb = res ? `Right!${res === 'close' ? ` (Check the spelling: <b>${esc(q.show)}</b>.)` : ''}` : `Not quite: it is <b class="${q.kind === 'en' ? '' : 'lat'}">${esc(bare(q.show))}</b>.`;
    if (res || solo) fb += ' ' + strike(att, def, res && fast);
    else fb += ' You miss!';
    afterAnswer(res, fb, () => { if (G.over) return; G.turn = 1 - G.turn; round(); }, null, true);
  });
}
/* att strikes def: returns a sentence for the feedback */
function strike(att, def, quick) {
  const sideA = att === G.L ? 'sL' : 'sR', sideD = att === G.L ? 'sR' : 'sL';
  $(sideA).classList.add('lunge'); later(() => $(sideA) && $(sideA).classList.remove('lunge'), 260);
  const shieldOn = !def.cpu && kitRole(def, 'shield') && !def.blockUsed;
  if (shieldOn) {
    def.blockUsed = true;
    const sh = kn(TYPES[def.type].kit.find(k => k[2] === 'shield'));
    later(() => { if (!$(sideD)) return; $(sideD).classList.add('blocked'); floatText(sideD, `${sh}!`, true); later(() => $(sideD) && $(sideD).classList.remove('blocked'), 500); }, 160);
    return `${def === G.L && opt.mode === 'solo' ? 'Your' : esc(def.name) + '’s'} <span class="lat">${esc(sh)}</span> stops the blow!`;
  }
  const base = att.cpu ? att.hit : power(att);
  const dmg = Math.max(4, base + (quick ? 4 : 0) - (def.cpu ? 0 : armour(def)));
  def.hp = Math.max(0, def.hp - dmg);
  later(() => {
    if (!$(sideD)) return;
    $(sideD).classList.add('hit'); floatText(sideD, '−' + dmg);
    const bar = $(sideD === 'sL' ? 'hpL' : 'hpR'); bar.firstElementChild.style.width = (100 * def.hp / def.max) + '%'; bar.classList.toggle('low', def.hp / def.max < .3);
    later(() => $(sideD) && $(sideD).classList.remove('hit'), 400);
    if (att === G.L || opt.mode === 'duo') { cheer(); shout(def.hp <= 0 ? (GR ? 'Νίκη! (victory!)' : 'Habet, hoc habet!') : quick ? (GR ? 'Ταχέως! (a quick blow)' : 'Ictus celer! (a quick blow)') : LC.pick(GR ? ['Εὖ γε!', 'Ἀλαλαί!', 'Παῖε! (strike!)', 'Κάλλιστα!'] : ['Habet!', 'Feri!', 'Euge!', 'Optime!']), 1200); }
    if (def.hp <= 0) { G.over = true; $(sideD).classList.add('down'); later(() => boutOver(att, def), 1400); }
  }, 160);
  return quick ? `A quick blow: ${dmg} damage!` : `${dmg} damage.`;
}
function floatText(side, text, block) {
  const s = document.createElement('div'); s.className = 'dmg' + (block ? ' blk' : ''); s.textContent = text;
  $(side).appendChild(s); later(() => s.remove(), 1000);
}
/* ---------- the question box, shared by the armoury and the arena ---------- */
function qHTML(q, timed) {
  return `<div class="ask">${esc(q.ask)}</div><div class="prompt${q.lat ? '' : ' en'}">${esc(q.prompt)}</div>
    ${timed ? '<div class="timer" id="tmr"><i></i></div>' : ''}
    <div class="answerrow"><input class="typein" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.kind === 'en' ? 'type the English' : 'type the ' + LANG}" aria-label="Your answer"><button class="btn primary" id="chk">${timed || G.foe || opt.mode === 'duo' && G.step >= 10 ? 'Strike!' : 'Answer'}</button></div>
    <div class="feedback" id="fb" role="status"></div>
    ${GR && q.kind !== 'en' ? '<div class="kbdhint" id="kh">Accents are not needed.</div>' : ''}`;
}
function wireAnswer(q, timed, done) {
  let finished = false;
  const go = timeout => {
    if (finished) return;
    const v = timeout ? '' : $('ans').value;
    if (!timeout && !v.trim()) return;
    finished = true; if (G.raf) cancelAnimationFrame(G.raf);
    $('ans').disabled = true; $('chk').disabled = true;
    const res = timeout ? '' : q.check(v);
    if (window.Progress) Progress.record({ ok: !!res, given: timeout ? '(too slow)' : v, ask: q.ask, prompt: q.prompt, answer: q.show, lat: q.lat, explain: q.explain, topic: q.topic, topicLabel: q.topicLabel });
    if (!res) G.log.push(q);
    done(res, v);
  };
  if (GR && q.kind !== 'en') UI.greekInput($('ans'), { after: $('kh') });
  $('chk').onclick = () => go(false);
  $('ans').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(false); } };
  $('ans').focus();
  if (timed && G.secs) {
    const t0 = performance.now(), bar = $('tmr');
    const tick = now => {
      if (finished || !$('tmr')) return;
      const left = 1 - (now - t0) / (G.secs * 1000);
      bar.firstElementChild.style.width = Math.max(0, left * 100) + '%'; bar.classList.toggle('hurry', left < .25);
      if (left <= 0) { go(true); return; }
      G.raf = requestAnimationFrame(tick);
    };
    G.raf = requestAnimationFrame(tick);
  }
}
/* after a right answer the game goes on by itself; after a wrong one it waits, so the right answer can be read */
function afterAnswer(res, html, next, label, arena) {
  UI.say($('fb'), html, !!res);
  if (res) { later(() => { if (!G.over || !arena) next(); }, arena ? 1300 : 1100); return; }
  const b = document.createElement('div'); b.className = 'row'; b.style.cssText = 'justify-content:center;margin-top:8px';
  b.innerHTML = `<button class="btn primary" id="nx">${label || (GR ? 'Ἴτε! (carry on)' : 'Pergite! (carry on)')}</button>`;
  $('fb').after(b);
  if (G.over) { b.remove(); return; }
  $('nx').onclick = () => { if (G.over && arena) return; next(); };
  later(() => $('nx') && $('nx').focus(), 350);
}
/* ---------- 3. the end of a bout ---------- */
function boutOver(winner, loser) {
  clearTimers();
  const solo = opt.mode === 'solo', won = !solo || winner === G.L;
  let head, body = '', fig = gladiatorSVG(winner.type, winner.P, winner.have);
  if (solo && won) {
    fame.wins++;
    if (!G.foe.champion) fame.rung++;
    const freed = !G.foe.champion && fame.rung === LADDER.length;
    if (freed) fame.freed++;
    saveFame();
    const prize = GR ? 'a wreath (<span class="lat">στέφανος</span>)' : 'the palm (<i>palma</i>) of victory';
    head = freed ? (GR ? 'Τρίπους! First prize!' : 'Rudis! You are free!') : (GR ? 'Νίκη!' : 'Victor!');
    body = freed ? (GR ? `<p>You have beaten all five opponents. The judges award you the first prize of the games: a great bronze tripod (<span class="lat">τρίπους</span>).</p>` : `<p>You have beaten all five opponents. The crowd roars and the editor of the games hands you the <i>rudis</i>, the wooden sword that means a gladiator has won his freedom.</p>`) + `<p>You can keep fighting as a champion: each bout is against a stronger opponent.</p>`
      : G.foe.champion ? `<p>Another champion’s victory: you win ${prize}.</p>`
      : `<p>You beat <b${GR ? ' class="lat"' : ''}>${esc(G.foe.name)}</b> (${esc(G.foe.en)}) and win ${prize}. Next: <b${GR ? ' class="lat"' : ''}>${esc(LADDER[fame.rung].name)}</b>, ${esc(LADDER[fame.rung].en)}.</p>`;
    UI.confetti();
  } else if (solo) {
    fame.losses++; saveFame();
    fig = gladiatorSVG(G.L.type, G.L.P, G.L.have);
    head = GR ? 'The judges stop the fight!' : 'Missio!';
    body = GR ? `<p><b class="lat">${esc(G.foe.name)}</b> has the better of this bout, but you fought well. As at Patroclus’ games, the onlookers call for the fight to stop before anyone is hurt, and you live to fight again.</p><p>Win more armour and try again.</p>`
      : `<p><b>${esc(G.foe.name)}</b> wins this bout, but you fought well: the crowd waves its handkerchiefs and calls for <i>missio</i>, so you are spared to fight again.</p><p>Win more kit in the armoury and try again.</p>`;
  } else {
    head = `${GR ? 'Νίκη' : 'Victor'}: ${esc(winner.name)}!`;
    body = GR ? `<p>${esc(winner.name)} beats ${esc(loser.name)}. The judges stop the fight, so ${esc(loser.name)} lives to fight again.</p>` : `<p>${esc(winner.name)} beats ${esc(loser.name)}. The crowd calls for <i>missio</i>, so ${esc(loser.name)} is spared to fight again.</p>`;
    UI.confetti();
  }
  const ps = G.players;
  const stats = ps.map(p => `${esc(p.name)}: ${p.right} right out of ${p.asked}`).join(' · ');
  const seen = new Set(), wrong = G.log.filter(q => !seen.has(q.prompt) && seen.add(q.prompt));
  app.innerHTML = `<section class="panel result"><h2>${head}</h2><div class="gl">${fig}</div>${body}<p>${stats}</p>
    ${wrong.length ? `<div class="review"><h3>Worth another look</h3><ul>${wrong.map(q => `<li class="bad">${esc(q.prompt)}: <b class="${q.kind === 'en' ? '' : 'lat'}">${esc(q.show)}</b></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">${solo ? (won ? 'Next bout' : 'Try again') : 'Play again'}</button><button class="btn" id="set">Change the settings</button></div></section>`;
  $('again').onclick = start;
  $('set').onclick = setup;
  $('again').focus();
  if (window.Progress && Progress.gameOver) Progress.gameOver($('again'));
}
setup();
/* for checking the game in a test browser */
window.Gladiator = { state: () => G };
})();
