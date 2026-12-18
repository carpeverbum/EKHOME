/* =====================================================================
   DRAW IT, ACT IT (Pinge et Age): Roman Pictionary and charades for the
   whole class, run by the teacher on the board.

   Two ways to play:
   - Teams take turns. One pupil draws, acts or describes the secret word
     and their team guesses. The class closes its eyes while the artist
     reads the word on the board. If time runs out, another team can steal.
   - Hot seat. One pupil sits with their back to the board. The word is on
     the board for everyone else, and their team acts it until they guess.

   The words come in decks, and the level decides which decks and words
   are offered:
     Things and people, Actions            nouns and verbs (all levels)
     Who is doing it?                      present tense persons (all levels)
     Commands                              imperatives (Year 6 and up)
     When did it happen?                   tenses (CE Level 1 and up)
     Done to them                          the passive (CE Level 3 and up)
     Little scenes                         short sentences (all levels)
     Roman world and myths                 guessed in English (all levels)
   The forms decks come with gestures on the board (point at yourself for
   "I", thumb over your shoulder for the past...).

   Party games: besides drawing, acting and describing, a turn can be a
   statue (freeze-frame) or Twenty Questions (yes-or-no questions only).
   The setup screen also links to the Hangman and five-letter word games.

   The Greek site uses this same file with its own words: see
   greek/shared/pinge-age-greek.js, which sets window.PINGE_PACK.

   To add a word: add it to the lists below (nouns and verbs must also be
   in shared/latin-data.js). To add a Roman world card: add it to ROMAN.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const D = LC.D, kit = LC.kit, esc = UI.esc, pick = LC.pick, shuffle = LC.shuffle, cap = LC.cap;
const TITLE = 'Draw It, Act It';

/* ---------- the words that can be drawn or acted ---------- */
const NOUN_OK = `puella femina filia regina ancilla nauta agricola dea aqua cena insula via villa silva hasta epistula mensa servus dominus amicus
  filius puer magister vir equus ager deus gladius murus cibus bellum templum oppidum donum vinum poeta ira pecunia sagitta turba unda captivus
  nuntius hortus liber ventus aurum caelum proelium scutum arma liberi rex dux miles pater mater frater soror senex iuvenis clamor lux mors
  navis urbs mons corpus flumen vulnus mare hora bestia telum custos imperator leo tempestas nox animal dies manus exercitus domus cornu`.split(/\s+/);
const VERB_OK = `amo porto voco laudo specto oppugno neco rogo do aedifico ambulo clamo laboro festino navigo pugno sto canto intro video
  moneo teneo terreo deleo iubeo moveo timeo respondeo rideo dico duco mitto scribo lego pono consumo curro ludo bibo discedo audio venio
  dormio capio iacio cupio ostendo appropinquo erro exspecto libero saluto servo vulnero colligo defendo occido trado vinco ruo advenio
  invenio punio accipio conspicio fugio effugio iuvo relinquo peto custodio interficio contendo quaero promitto
  conor hortor miror loquor sequor proficiscor morior ingredior egredior progredior`.split(/\s+/);
/* who can be the subject of a little scene */
const SUBJECTS = `puella femina regina nauta agricola servus puer magister vir equus filius filia ancilla dominus poeta nuntius captivus rex dux miles
  pater mater frater soror senex iuvenis mulier custos imperator leo`.split(/\s+/);
/* verbs that make a scene on their own ("the soldiers are running") */
const INTRANS = `ambulo clamo laboro festino navigo pugno sto canto rideo timeo curro ludo bibo dormio venio discedo erro ruo fugio advenio contendo`.split(/\s+/);

/* the Roman world and myths: [English, Latin (if there is a well-known one), a clue for the teacher] */
const ROMAN = [
  ['a gladiator', 'gladiator', 'fights in the arena'], ['a chariot race', '', 'in the Circus Maximus'], ['a Roman soldier', 'legionarius', ''],
  ['the tortoise formation', 'testudo', 'soldiers lock their shields overhead'], ['a toga', 'toga', ''], ['the baths', 'thermae', ''],
  ['an aqueduct', 'aquaeductus', 'carries water to the city'], ['the Colosseum', '', ''], ['the emperor', 'imperator', ''],
  ['Vesuvius erupting', '', 'Pompeii, AD 79'], ['Romulus and Remus with the wolf', '', ''], ['Hannibal’s elephants crossing the Alps', '', ''],
  ['the Trojan Horse', '', ''], ['Hercules and the Nemean lion', '', ''], ['Medusa', '', 'snakes for hair'], ['the Minotaur', '', 'half man, half bull'],
  ['Icarus flying too near the sun', '', ''], ['Pandora opening the jar', '', ''], ['King Midas', '', 'everything he touches turns to gold'],
  ['the Cyclops', '', 'one eye'], ['the Sirens', '', 'their song wrecks ships'], ['Jupiter throwing a thunderbolt', 'Iuppiter', ''],
  ['Neptune', 'Neptunus', 'god of the sea, with a trident'], ['Mercury', 'Mercurius', 'messenger god with winged sandals'], ['Mars', 'Mars', 'god of war'],
  ['Venus', 'Venus', 'goddess of love'], ['Cerberus', '', 'three-headed dog'], ['Pegasus', '', 'winged horse'], ['Arachne weaving', '', ''],
  ['Orpheus playing the lyre', '', ''], ['Julius Caesar crossing the Rubicon', '', ''], ['the geese saving the Capitol', 'anseres', ''],
  ['Horatius holding the bridge', '', ''], ['Hadrian’s Wall', '', ''], ['a Roman road', 'via', ''], ['a mosaic', '', ''], ['an oil lamp', 'lucerna', ''],
  ['a wax tablet and stylus', 'tabula', ''], ['Saturnalia', 'Saturnalia', 'the winter festival'], ['Boudicca', '', 'queen of the Iceni'],
  ['Spartacus', '', 'the slave who led a revolt'], ['Androcles and the lion', '', ''], ['Atlas holding up the sky', '', ''],
  ['Sisyphus pushing his boulder', '', ''], ['Prometheus stealing fire', '', ''], ['Diana hunting', 'Diana', ''], ['Vulcan at his forge', 'Vulcanus', ''],
  ['Bacchus', 'Bacchus', 'god of wine'], ['a triumph', 'triumphus', 'a victory parade through Rome'], ['a senator', 'senator', ''],
  ['a Roman banquet', 'cena', 'lying on couches to eat'], ['Narcissus', '', 'falls in love with his reflection'], ['Theseus in the labyrinth', '', '']
];

const DECKS = [
  { id: 'things', icon: '🏺', name: 'Things and people', from: 0, about: 'nouns: say the Latin (puella, gladius)' },
  { id: 'actions', icon: '🏃', name: 'Actions', from: 0, about: 'verbs: “I run” is curro' },
  { id: 'persons', icon: '👉', name: 'Who is doing it?', from: 0, about: 'present tense with person gestures: “we laugh” is ridemus' },
  { id: 'commands', icon: '📣', name: 'Commands', from: 1, about: 'imperatives: “Run!” is curre to one person, currite to more' },
  { id: 'tenses', icon: '⏳', name: 'When did it happen?', from: 2, about: 'tenses with time gestures: “they were running” is currebant' },
  { id: 'passive', icon: '🙃', name: 'Done to them', from: 4, about: 'the passive: “she is being carried” is portatur' },
  { id: 'scenes', icon: '🎬', name: 'Little scenes', from: 0, about: 'a short sentence: “the girl sees the horse” is puella equum videt' },
  { id: 'roman', icon: '🏛️', name: 'Roman world and myths', from: 0, about: 'people, places and stories, guessed in English' }
];
const SHOWS = {
  draw: { icon: '🎨', name: 'Draw it', who: 'artist', rule: 'Draw it. No letters, no numbers, no talking.' },
  act: { icon: '🎭', name: 'Act it', who: 'actor', rule: 'Act it. No talking and no mouthing words.' },
  say: { icon: '🗣️', name: 'Describe it', who: 'describer', rule: 'Describe it in English without saying the word or any part of it.' },
  latin: { icon: '🏛️', name: 'Describe it in Latin', who: 'describer', rule: 'Describe it in Latin only, without saying the word itself.' },
  statue: { icon: '🗿', name: 'Make a statue', who: 'sculptor', rule: 'Make a statue: freeze in a pose (pull in helpers from your team for a group statue). No moving, no talking.' },
  twenty: { icon: '❓', name: 'Twenty questions', who: 'answerer', rule: 'Twenty questions: the team asks questions, and the pupil who knows the word may only answer yes or no.',
    ruleHot: 'Twenty questions: the guesser asks questions, and their team may only answer yes or no.' }
};
const TENSE_NAME = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', plup: 'pluperfect' };
/* gestures shown on the board for the forms decks */
const PERSON_SIGNS = [['I', 'point at yourself'], ['you (one person)', 'point at one guesser'], ['he / she', 'point at someone beside you'],
  ['we', 'circle your hand round yourself and your team'], ['you (more than one)', 'sweep your arm across your team'], ['they', 'point at a group across the room']];
const TENSE_SIGNS = { pres: 'point at the floor: now', impf: 'thumb over your shoulder, then do it again and again: was …ing', perf: 'thumb over your shoulder, then do it once',
  fut: 'point ahead of you: will …', plup: 'thumb over your shoulder twice: had …' };

/* ---------- settings ---------- */
const opt = { decks: ['things', 'actions', 'roman'], style: 'team', show: 'mix', secs: 60, score: 'both', scores: true };
const OPT_KEY = window.PINGE_PACK ? 'pinge-opts-grc' : 'pinge-opts';
try { Object.assign(opt, JSON.parse(localStorage.getItem(OPT_KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(OPT_KEY, JSON.stringify(opt)); } catch (e) {} };
const level = () => UI.loadSettings().level === 'gcse' ? 'sch' : UI.loadSettings().level;
const lvi = () => LC.lvIndex(level());
const tier = () => LC.LEVEL[level()].tier;
/* the tenses for the "When did it happen?" and "Done to them" decks */
const pastTenses = () => lvi() >= 3 ? ['impf', 'perf', 'fut', 'plup'] : ['impf', 'perf'];
const sceneTenses = () => lvi() >= 3 ? ['pres', 'pres', 'impf', 'perf', 'fut'] : lvi() >= 2 ? ['pres', 'pres', 'impf', 'perf'] : ['pres'];

/* ---------- making a card ---------- */
const nouns = () => D.NOUNS.filter(n => n.tier <= tier() && NOUN_OK.includes(n.nom));
const verbs = f => D.VERBS.concat(lvi() >= 5 ? D.DEPONENTS : []).filter(v => v.tier <= tier() && VERB_OK.includes(v.lemma) && (!f || f(v)));
const firstEn = s => String(s).split(/[,;]/)[0].trim();
/* "he/she/it laughs" becomes "he laughs" or "she laughs"; (sg.) and (pl.) are shown as words */
function person(en, p, lat) {
  let she = false;
  if (p === 2) { she = Math.random() < .5; en = en.replace('he/she/it', she ? 'she' : 'he'); }
  en = en.replace('you (sg.)', 'you (one person)').replace('you (pl.)', 'you (more than one)');
  /* a perfect or pluperfect passive about a woman: portata est */
  if (she && / (est|erat)$/.test(lat)) lat = lat.replace(/us (est|erat)$/, 'a $1');
  return { en, lat };
}
function makeCard(deck) {
  const T = tier();
  switch (deck) {
    case 'things': {
      const n = pick(nouns());
      return { lat: n.nom, en: firstEn(n.en), pic: window.EK ? EK.pic(n.nom) : '' };
    }
    case 'actions': {
      const v = pick(verbs());
      return { lat: v.lemma, en: firstEn(v.gl), pic: window.EK ? EK.pic(v.lemma) : '' };
    }
    case 'persons': {
      const v = pick(verbs(x => !x.dep)), p = LC.rnd(6), c = LC.verbCells(v, { tenses: ['pres'] })[p];
      return Object.assign(person(c.en, p, c.f), { signs: 'persons', note: `present tense of ${v.lemma}` });
    }
    case 'commands': {
      const v = pick(verbs(x => !x.dep && !['do', 'cupio', 'timeo', 'conspicio'].includes(x.lemma))), imp = kit.imperatives(v), pl = Math.random() < .5;
      return { lat: pl ? imp[1] : imp[0], en: `${cap(v.e.base)}! (to ${pl ? 'more than one' : 'one person'})`, signs: 'commands', note: `imperative of ${v.lemma}` };
    }
    case 'tenses': {
      const v = pick(verbs(x => !x.dep)), t = pick(pastTenses()), p = LC.rnd(6), c = LC.verbCells(v, { tenses: [t] })[p];
      return Object.assign(person(c.en, p, c.f), { signs: 'tenses', tense: t, note: `${TENSE_NAME[t]} of ${v.lemma}` });
    }
    case 'passive': {
      const v = pick(verbs(x => x.t && !x.dep)), t = pick(['pres'].concat(pastTenses())), p = LC.rnd(6);
      const c = LC.verbCells(v, { tenses: [t], pass: true }).filter(x => x.voice === 'pass')[p];
      return Object.assign(person(c.en, p, c.f), { signs: 'passive', tense: t, note: `${TENSE_NAME[t]} passive of ${v.lemma}` });
    }
    case 'scenes': return scene();
    case 'roman': {
      const r = pick(ROMAN);
      return { lat: r[1], en: r[0], note: r[2], roman: true };
    }
  }
}
/* a little scene: subject + verb, or subject + object + verb */
function scene() {
  const T = tier();
  const subs = D.NOUNS.filter(n => n.tier <= T && SUBJECTS.includes(n.nom));
  const S = pick(subs), sn = Math.random() < .5 ? 'pl' : 'sg', p = sn === 'pl' ? 5 : 2, t = pick(sceneTenses());
  const sF = LC.decline(S)[sn][0], sEn = 'the ' + (sn === 'pl' ? kit.enPlural(S) : S.en);
  const objs = nouns().filter(n => n !== S && n.k);
  let V = null, O = null;
  /* an animal subject only gets a verb of its own (the horse runs), not one like "asks" */
  if (S.flags.includes('p') && Math.random() < .55) {
    const tv = shuffle(verbs(x => x.t && !x.dep && x.obj));
    for (const v of tv) { const ok = objs.filter(o => LC.fits(v, o)); if (ok.length) { V = v; O = pick(ok); break; } }
  }
  if (!V) V = pick(verbs(x => INTRANS.includes(x.lemma)));
  const vF = LC.verbCells(V, { tenses: [t] })[p].f;
  let lat, en;
  if (O) {
    const on = O.flags.includes('pl') ? 'pl' : O.flags.includes('sg') ? 'sg' : (Math.random() < .5 ? 'pl' : 'sg');
    const oF = LC.decline(O)[on][1], oEn = 'the ' + (on === 'pl' ? kit.enPlural(O) : O.en);
    lat = `${sF} ${oF} ${vF}`; en = kit.enTense(V.e, t, 'act', p, sEn) + ' ' + oEn;
  } else { lat = `${sF} ${vF}`; en = kit.enTense(V.e, t, 'act', p, sEn); }
  return { lat, en, signs: 'scenes', tense: t };
}
/* a card not used yet this game */
function nextCard(deck) {
  let c, guard = 0;
  do { c = P.makeCard(deck); } while ((G.used.has(c.lat + '|' + c.en) || !c.en) && ++guard < 40);
  G.used.add(c.lat + '|' + c.en);
  c.deck = deck;
  c.words = c.roman ? 0 : c.lat.split(' ').length;
  return c;
}

/* ---------- the word pack: Latin here, or the Greek one from greek/shared/pinge-age-greek.js ---------- */
const LATIN = {
  lang: 'Latin', sub: 'Pinge et Age · Roman Pictionary and charades for the whole class', levels: LC.LEVELS, level, lvi, decks: DECKS, makeCard,
  pastTenses, sceneTenses, tenseName: TENSE_NAME, tenseSigns: TENSE_SIGNS, describeFrom: 3, world: 'Roman world and myths',
  yes: 'ita vero', no: 'minime',
  ask: ['Estne homo? (Is it a person?)', 'Estne animal?', 'Estne deus aut dea?', 'Estne magnum?', 'Estne in villa?', 'Potestne volare? (Can it fly?)', 'Facitne hoc homo? (Is it something a person does?)'],
  games: [{ href: '../anseres/', icon: '🪿', name: 'Save Rome from the Gauls!', about: 'Hangman, with the whole class on the board' }, { href: '../quinque/', icon: '🟩', name: 'Quinque Litterae', about: 'guess the five-letter Latin word' }]
};
const P = window.PINGE_PACK || LATIN;
const DECK = Object.fromEntries(P.decks.map(d => [d.id, d]));
const decksNow = () => P.decks.filter(d => d.from <= P.lvi());
const activeDecks = () => { const ok = decksNow().map(d => d.id), a = opt.decks.filter(x => ok.includes(x)); return a.length ? a : ['things', 'actions']; };

/* ---------- the gestures panel for the forms decks ---------- */
function signsHTML(c) {
  if (!c.signs) return '';
  const rows = [];
  if (c.signs === 'commands') rows.push(['one person', 'point at one guesser and act it as a stern order'], ['more than one', 'sweep your arm across your team and act it as an order']);
  if (['persons', 'tenses', 'passive'].includes(c.signs)) rows.push(...PERSON_SIGNS);
  if (c.signs === 'tenses' || c.signs === 'passive' || (c.signs === 'scenes' && P.sceneTenses().length > 1)) (c.signs === 'tenses' ? P.pastTenses() : ['pres'].concat(P.pastTenses())).forEach(t => rows.push([P.tenseName[t], P.tenseSigns[t]]));
  if (c.signs === 'passive') rows.push(['done to them', 'be the one it happens to: you are carried, not carrying']);
  if (c.signs === 'scenes') rows.unshift(['how many words', 'hold up that many fingers, then tap a finger to show which word you are acting']);
  return `<div class="pa-signs"><div class="label">Signs everyone can use</div><dl>${rows.map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl></div>`;
}

/* ---------- party-game helpers ---------- */
const showName = k => k === 'latin' ? 'Describe it in ' + P.lang : SHOWS[k].name;
function ruleOf(k) {
  if (k === 'latin') return `Describe it in ${P.lang} only, without saying the word itself.`;
  if (k === 'twenty' && opt.style === 'hot') return SHOWS.twenty.ruleHot;
  return SHOWS[k].rule;
}
/* Twenty Questions: a counter for the questions asked, and some questions to ask in Latin or Greek */
function twentyHTML() {
  return `<div class="pa-twenty"><div><div class="pa-left"><span id="tw-n">20</span> questions left</div>
      <div class="row" style="justify-content:center"><button class="btn big" id="tw-y">✔ Yes · <span class="lat">${esc(P.yes)}</span></button><button class="btn big" id="tw-x">✘ No · <span class="lat">${esc(P.no)}</span></button></div></div>
    <div class="pa-ask"><div class="label">Try asking in ${P.lang}</div><ul>${P.ask.map(q => `<li class="lat">${esc(q)}</li>`).join('')}</ul></div></div>`;
}
function wireTwenty() {
  let n = 20;
  const go = () => { n--; $('tw-n').textContent = n; if (n <= 0) reveal(false, true); };
  $('tw-y').onclick = go; $('tw-x').onclick = go;
}

/* ---------- the timer ---------- */
const Clock = {
  t: 0, left: 0, h: null, paused: false, el: null, onUp: null,
  start(el, secs, onUp) {
    this.stop(); if (!secs) { el.innerHTML = ''; return; }
    Object.assign(this, { el, total: secs, left: secs, paused: false, onUp });
    el.innerHTML = `<div class="pa-clock"><span class="pa-num" aria-live="off">${secs}</span><div class="pa-bar"><i></i></div><button class="btn sm" id="pa-pause">Pause</button></div>`;
    el.querySelector('#pa-pause').onclick = () => this.toggle();
    this.h = setInterval(() => this.tick(), 1000);
    this.draw();
  },
  tick() {
    if (this.paused) return;
    this.left--; this.draw();
    if (this.left <= 3 && this.left > 0) beep(660, .08);
    if (this.left <= 0) { this.stop(); beep(330, .5); if (this.onUp) this.onUp(); }
  },
  draw() {
    if (!this.el || !this.el.querySelector('.pa-num')) return;
    this.el.querySelector('.pa-num').textContent = Math.max(0, this.left);
    this.el.querySelector('.pa-bar i').style.width = (100 * this.left / this.total) + '%';
    this.el.querySelector('.pa-clock').classList.toggle('low', this.left <= 10);
  },
  toggle() { if (!this.h) return; this.paused = !this.paused; const b = this.el.querySelector('#pa-pause'); if (b) b.textContent = this.paused ? 'Resume' : 'Pause'; },
  stop() { clearInterval(this.h); this.h = null; }
};
let actx = null;
function beep(f, len) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(.15, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + len);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + len);
  } catch (e) {}
}

/* ---------- the drawing board (for a touch screen or a mouse) ---------- */
function drawingBoard(host) {
  const COLS = ['#2b2418', '#d9483b', '#2f7fc1', '#2f9e44', '#b35a00', '#8e44ad'];
  host.innerHTML = `<div class="pa-tools">${COLS.map((c, i) => `<button class="pa-col" data-c="${c}" style="background:${c}" aria-label="Colour ${i + 1}" aria-pressed="${i === 0}"></button>`).join('')}
    <button class="btn sm" data-w="4">Thin</button><button class="btn sm" data-w="9" aria-pressed="true">Thick</button><button class="btn sm" data-rub="1">Rubber</button>
    <button class="btn sm" data-undo="1">Undo</button><button class="btn sm" data-clear="1">Clear</button></div><canvas class="pa-canvas" aria-label="Drawing board"></canvas>`;
  const cv = host.querySelector('canvas'), cx = cv.getContext('2d');
  let col = COLS[0], w = 9, rub = false, lines = [], cur = null;
  function size() {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw();
  }
  function stroke(l) {
    cx.strokeStyle = l.rub ? '#fffdf5' : l.col; cx.lineWidth = l.rub ? 34 : l.w; cx.lineCap = cx.lineJoin = 'round';
    cx.beginPath(); l.pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
    if (l.pts.length === 1) cx.lineTo(l.pts[0][0] + .1, l.pts[0][1]);
    cx.stroke();
  }
  function redraw() { const r = cv.getBoundingClientRect(); cx.clearRect(0, 0, r.width, r.height); lines.forEach(stroke); }
  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); cur = { col, w, rub, pts: [at(e)] }; lines.push(cur); stroke(cur); });
  cv.addEventListener('pointermove', e => { if (!cur) return; cur.pts.push(at(e)); const n = cur.pts.length; stroke({ col: cur.col, w: cur.w, rub: cur.rub, pts: cur.pts.slice(n - 2) }); });
  const end = () => { cur = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  host.querySelector('.pa-tools').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { col = b.dataset.c; rub = false; host.querySelectorAll('[data-c],[data-rub]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.w) { w = +b.dataset.w; host.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.rub) { rub = true; host.querySelectorAll('[data-c],[data-rub]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
    if (b.dataset.undo) { lines.pop(); redraw(); }
    if (b.dataset.clear) { lines = []; redraw(); }
  });
  window.addEventListener('resize', size);
  requestAnimationFrame(size);
}

/* ---------- the card as shown to the artist (or the class in the hot seat) ---------- */
function cardHTML(c, opts) {
  opts = opts || {};
  const d = DECK[c.deck];
  const latFirst = !c.roman;
  const main = latFirst ? `<div class="pa-lat lat">${esc(c.lat)}</div><div class="pa-en">${esc(c.en)}</div>`
    : `<div class="pa-lat">${esc(cap(c.en))}</div>${c.lat ? `<div class="pa-en">${P.lang}: <i class="lat">${esc(c.lat)}</i></div>` : ''}`;
  return `<div class="pa-card${opts.big ? ' big' : ''}"><div class="pa-deck">${d.icon} ${esc(d.name)}</div>${c.pic ? `<div class="pa-pic">${c.pic}</div>` : ''}${main}
    ${c.note ? `<div class="pa-note">${esc(c.note)}</div>` : ''}</div>`;
}
/* what the guessers may see: the category, and how many words for a phrase */
function publicHTML(c) {
  const d = DECK[c.deck];
  return `<div class="pa-public"><span class="pa-cat">${d.icon} ${esc(d.name)}</span>${c.words > 1 ? `<span class="pa-words">${c.words} words in ${P.lang}</span>` : ''}
    ${c.tense && c.signs !== 'scenes' ? '' : ''}</div>`;
}

/* ---------- teams and scores ---------- */
let G = null;
const VAL = () => opt.score === 'both' ? 2 : 1;
function teamsHTML(cur) {
  if (!opt.scores) return '';
  return `<div class="teams">${G.teams.map((t, i) => `<div class="team${i === cur ? ' cur' : ''}" style="border-color:${t.colour}"><div class="nm">${UI.teamLabel(t)}</div><div class="sc">${t.score}</div>
    <div class="adj"><button class="btn sm" data-t="${i}" data-d="-1" aria-label="Take a point from ${esc(t.name)}">−</button><button class="btn sm" data-t="${i}" data-d="1" aria-label="Give a point to ${esc(t.name)}">+</button></div></div>`).join('')}</div>`;
}
function wireTeams() {
  app.querySelectorAll('.adj button').forEach(b => b.onclick = () => {
    const t = G.teams[+b.dataset.t]; t.score += +b.dataset.d; b.closest('.team').querySelector('.sc').textContent = t.score;
  });
}

/* ---------- setup ---------- */
function setup() {
  Clock.stop(); document.onkeydown = null;
  UI.topbar(TITLE, P.sub);
  const lv = P.level();
  app.innerHTML = `<section class="panel"><h2>Level <span>the level decides the words and which decks you can use</span></h2>
      <div class="chips" id="lv">${P.levels.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === lv}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(P.levels.find(l => l.id === lv).about)}</p></section>
    <section class="panel"><h2>Word decks <span>switch on as many as you like: each turn the team picks one, or takes a surprise</span></h2>
      <div class="pa-decks" id="dk">${P.decks.map(d => { const ok = d.from <= P.lvi(), on = ok && activeDecks().includes(d.id);
        return `<label class="pa-deckpick${ok ? '' : ' off'}"><input type="checkbox" data-d="${d.id}"${on ? ' checked' : ''}${ok ? '' : ' disabled'}>
          <span class="ic">${d.icon}</span><span><b>${esc(d.name)}</b><br><span class="muted small">${ok ? esc(d.about) : `from ${esc(P.levels[d.from].name)}`}</span></span></label>`; }).join('')}</div>
      <p class="muted small" id="sample"></p></section>
    <section class="panel"><h2>How to play</h2>
      <div class="label">Who guesses?</div><div class="chips" id="st">
        <button class="chip" data-v="team" aria-pressed="${opt.style === 'team'}">One pupil draws or acts, their team guesses</button>
        <button class="chip" data-v="hot" aria-pressed="${opt.style === 'hot'}">Hot seat: the team acts, one pupil guesses</button></div>
      <p class="muted small" id="st-about"></p>
      <div class="label">Draw, act or describe?</div><div class="chips" id="sh">${Object.keys(SHOWS).map(k => `<button class="chip" data-v="${k}" aria-pressed="${opt.show === k}">${SHOWS[k].icon} ${showName(k)}</button>`).join('')}
        <button class="chip" data-v="mix" aria-pressed="${opt.show === 'mix'}">🎲 A mixture (roll for each turn)</button></div>
      <div class="label">Time for each turn</div><div class="chips" id="sc">${[30, 60, 90, 120, 0].map(s => `<button class="chip" data-v="${s}" aria-pressed="${opt.secs === s}">${s ? s + ' seconds' : 'No clock'}</button>`).join('')}</div>
      <div class="label">To score, the guessers must say…</div><div class="chips" id="sco">
        <button class="chip" data-v="both" aria-pressed="${opt.score === 'both'}">The ${P.lang} for 2 points, the English for 1</button>
        <button class="chip" data-v="lat" aria-pressed="${opt.score === 'lat'}">The ${P.lang} only</button>
        <button class="chip" data-v="any" aria-pressed="${opt.score === 'any'}">${P.lang} or English</button></div>
      <p class="muted small">${esc(P.world)} cards are guessed in English and always score in full.</p>
      <div class="label">Scores</div><div class="chips" id="sk">
        <button class="chip" data-v="1" aria-pressed="${opt.scores}">Teams and scores</button><button class="chip" data-v="0" aria-pressed="${!opt.scores}">Just play (no scores)</button></div>
    </section>
    <section class="panel" id="teams"${opt.scores ? '' : ' hidden'}></section>
    <section class="panel"><h2>More guessing games for the board</h2><div class="pa-links">${P.games.map(g => `<a class="pa-link" href="${g.href}?from=teacher"><span class="ic">${g.icon}</span><span><b>${esc(g.name)}</b><br><span class="muted small">${esc(g.about)}</span></span></a>`).join('')}</div></section>
    <div class="row end"><button class="btn" id="print">Print word cards</button><button class="btn primary big" id="go">Play</button></div>`;
  const getTeams = UI.teamSetup($('teams'), { min: 2, max: 4 });
  const chips = (id, key, f, after) => $(id).addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return; opt[key] = f(c.dataset.v); save();
    $(id).querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); if (after) after();
  });
  const about = () => {
    $('st-about').textContent = opt.style === 'team'
      ? 'The class closes its eyes while the artist or actor reads the secret word on the board. If their team runs out of time, another team can steal the point.'
      : 'A guesser sits with their back to the board. The word stays on the board, and their team acts, describes or makes a statue of it until they guess. Drawing is not used in the hot seat.';
    const s = []; const keep = G; G = { used: new Set() };
    activeDecks().forEach(d => { const c = nextCard(d); s.push(c.roman ? c.en : `${c.lat} (${c.en})`); });
    G = keep;
    $('sample').innerHTML = 'For example: ' + s.map(esc).join(' · ');
  };
  $('lv').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; const s = UI.loadSettings(); s.level = c.dataset.v; UI.saveSettings(s); setup(); });
  $('dk').addEventListener('change', e => {
    const cb = e.target.closest('[data-d]'); if (!cb) return;
    let list = activeDecks().filter(x => x !== cb.dataset.d); if (cb.checked) list.push(cb.dataset.d);
    if (!list.length) { cb.checked = true; return; }
    opt.decks = P.decks.map(d => d.id).filter(x => list.includes(x)); save(); about();
  });
  chips('st', 'style', v => v, about); chips('sh', 'show', v => v); chips('sc', 'secs', Number); chips('sco', 'score', v => v);
  chips('sk', 'scores', v => v === '1', () => { $('teams').hidden = !opt.scores; });
  about();
  $('print').onclick = printCards;
  $('go').onclick = () => {
    G = { teams: opt.scores ? getTeams() : [], cur: 0, used: new Set(), turns: 0 };
    turn();
  };
}

/* ---------- a turn: choose how and which deck ---------- */
function rollShow() {
  const ks = opt.style === 'hot' ? ['act', 'say', 'latin', 'statue'] : ['draw', 'act', 'say', 'latin', 'statue'];
  /* describing in Latin (or Greek) is for the older pupils; Twenty Questions is chosen on purpose, not rolled */
  const pool = P.lvi() >= P.describeFrom ? ks : ks.filter(k => k !== 'latin');
  if (opt.show === 'mix') return pick(pool.concat(pool.filter(k => k !== 'latin' && k !== 'statue')));
  if (opt.style === 'hot' && opt.show === 'draw') return 'act';
  return opt.show;
}
function turn() {
  Clock.stop(); document.onkeydown = null;
  UI.topbar(TITLE, P.sub, { level: P.level() });
  const t = opt.scores ? G.teams[G.cur] : null;
  let show = rollShow(), deck = 'surprise';
  const shows = (opt.style === 'hot' ? Object.keys(SHOWS).filter(k => k !== 'draw') : Object.keys(SHOWS)).filter(k => k !== 'latin' || P.lvi() >= P.describeFrom);
  const who = () => opt.style === 'hot' ? 'Choose a guesser to sit in the hot seat, with their back to the board.' : `Send up your ${SHOWS[show].who}.`;
  const render = () => {
    app.innerHTML = `${teamsHTML(G.cur)}<section class="panel pa-turn"><h2>${t ? UI.teamLabel(t) + ', your turn!' : 'Next turn!'}</h2>
      <p class="pa-who" id="who">${esc(who())}</p>
      <div class="label">How</div><div class="chips" id="how">${shows.map(k => `<button class="chip" data-v="${k}" aria-pressed="${k === show}">${SHOWS[k].icon} ${showName(k)}</button>`).join('')}</div>
      <div class="label">Which deck?</div><div class="chips" id="deck"><button class="chip" data-v="surprise" aria-pressed="${deck === 'surprise'}">🎲 Surprise me</button>
        ${activeDecks().map(id => `<button class="chip" data-v="${id}" aria-pressed="${deck === id}">${DECK[id].icon} ${esc(DECK[id].name)}</button>`).join('')}</div>
      <div class="row" style="margin-top:16px"><span style="flex:1"></span><button class="btn primary big" id="go">${opt.style === 'hot' ? 'Show the word' : `Show the word to the ${SHOWS[show].who}`}</button></div>
    </section><div class="row end"><button class="btn" id="end">End the game</button></div>`;
    wireTeams();
    $('how').onclick = e => { const c = e.target.closest('.chip'); if (c) { show = c.dataset.v; render(); } };
    $('deck').onclick = e => { const c = e.target.closest('.chip'); if (c) { deck = c.dataset.v; render(); } };
    $('go').onclick = () => { const d = deck === 'surprise' ? pick(activeDecks()) : deck; G.show = show; G.deck = deck; G.card = nextCard(d); G.passes = 0; opt.style === 'hot' ? play() : secret(); };
    $('end').onclick = finish;
  };
  render();
}
/* the class shuts its eyes while the artist reads the word */
function secret() {
  const c = G.card;
  app.innerHTML = `<section class="panel pa-secret"><div class="pa-shut">🙈 Oculos claudite! <span>Everyone except the ${SHOWS[G.show].who}: eyes shut!</span></div>
    ${cardHTML(c, { big: true })}
    <div class="row" style="justify-content:center;margin-top:16px"><button class="btn" id="swap">Too hard? Another word</button><button class="btn primary big" id="go">Hide it and start</button></div></section>`;
  $('go').focus();
  $('go').onclick = play;
  $('swap').onclick = () => { G.card = nextCard(G.deck === 'surprise' ? pick(activeDecks()) : G.deck); secret(); };
}

/* ---------- playing: drawing, acting or describing ---------- */
function play() {
  const c = G.card, t = opt.scores ? G.teams[G.cur] : null, hot = opt.style === 'hot', S = SHOWS[G.show];
  app.innerHTML = `${teamsHTML(G.cur)}<section class="panel pa-play">
      <div class="pa-head"><div>${publicHTML(c)}<div class="pa-rule">${S.icon} ${esc(ruleOf(G.show))}</div></div><div id="clock"></div></div>
      ${hot ? `<div class="pa-hot"><div class="pa-shut small">🪑 Guesser: don’t turn round!</div>${cardHTML(c, { big: true })}</div>` : ''}
      ${G.show === 'draw' && !hot ? '<div id="board" class="pa-board"></div>' : ''}
      ${G.show === 'twenty' ? twentyHTML() : ''}
      ${G.show === 'twenty' ? '' : signsHTML(c)}
      <div class="row pa-actions">${hot ? '' : '<button class="btn" id="peek">Hold to peek at the word</button>'}<button class="btn" id="pass">Pass: new word</button>
        <span style="flex:1"></span><button class="btn" id="stop">Stop and show the answer</button><button class="btn primary big" id="got">Got it!</button></div>
    </section>`;
  wireTeams();
  if ($('board')) drawingBoard($('board'));
  if (G.show === 'twenty') wireTwenty();
  if ($('peek')) {
    const pk = $('peek');
    const on = e => { e.preventDefault(); showPeek(true); }, off = () => showPeek(false);
    pk.addEventListener('pointerdown', on); pk.addEventListener('pointerup', off); pk.addEventListener('pointerleave', off); pk.addEventListener('pointercancel', off);
    pk.addEventListener('contextmenu', e => e.preventDefault());
    pk.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); showPeek(true); } });
    pk.addEventListener('keyup', off);
  }
  $('pass').onclick = () => { G.passes++; G.card = nextCard(G.deck === 'surprise' ? pick(activeDecks()) : G.deck); if (hot) play(); else { Clock.stop(); secret(); } };
  $('got').onclick = () => reveal(true);
  $('stop').onclick = () => reveal(false);
  Clock.start($('clock'), opt.secs, () => reveal(false, true));
  document.onkeydown = e => { if (e.key === 'p' || e.key === 'P') Clock.toggle(); };
}
function showPeek(on) {
  let o = $('pa-peek');
  if (on && !o) { o = document.createElement('div'); o.id = 'pa-peek'; o.innerHTML = `<div class="pa-shut">🙈 Oculos claudite!</div>${cardHTML(G.card, { big: true })}`; document.body.appendChild(o); }
  if (!on && o) o.remove();
}

/* ---------- the answer, and who scores ---------- */
function reveal(got, timeUp) {
  Clock.stop(); showPeek(false); document.onkeydown = null;
  const c = G.card, cur = G.cur, hot = opt.style === 'hot';
  const head = got ? 'Optime! 🎉' : timeUp ? 'Time’s up! ⏰' : 'The answer was…';
  let award = '';
  if (opt.scores) {
    const full = VAL();
    const btns = (k, steal) => {
      const t = G.teams[k], lab = UI.teamLabel(t) + (steal ? ' (steals it)' : '');
      if (opt.score === 'both' && !c.roman) return `<div class="pa-aw"><span class="nm">${lab}</span><button class="btn${k === cur ? ' primary' : ''}" data-k="${k}" data-v="2">Said the ${P.lang} +2</button><button class="btn" data-k="${k}" data-v="1">Said the English +1</button></div>`;
      return `<div class="pa-aw"><span class="nm">${lab}</span><button class="btn${k === cur ? ' primary' : ''}" data-k="${k}" data-v="${full}">Got it +${full}</button></div>`;
    };
    /* in the hot seat only the guesser can score; otherwise another team can steal it */
    const who = hot || got ? [cur] : [cur].concat(G.teams.map((_, k) => k).filter(k => k !== cur));
    award = `<div class="label" style="text-align:center">${got ? 'How did they say it?' : 'Did anyone get it?'}</div><div class="pa-award">${who.map(k => btns(k, k !== cur)).join('')}
      <div class="pa-aw"><button class="btn" data-k="-1">No one</button></div></div>`;
  }
  app.innerHTML = `${teamsHTML(cur)}<section class="panel pa-reveal"><h2>${head}</h2>${cardHTML(c, { big: true })}${award}
    ${opt.scores ? '' : '<div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary big" id="nx">Next turn</button></div>'}</section>`;
  wireTeams();
  if (got && !timeUp) UI.confetti();
  const next = () => { G.turns++; if (opt.scores) G.cur = (G.cur + 1) % G.teams.length; turn(); };
  app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const k = +b.dataset.k; if (k >= 0) G.teams[k].score += +b.dataset.v;
    next();
  });
  if ($('nx')) { $('nx').onclick = next; $('nx').focus(); }
}
function finish() {
  Clock.stop(); document.onkeydown = null;
  if (!opt.scores) return setup();
  app.innerHTML = `${teamsHTML(-1)}<section class="panel result"><h2>Finis!</h2><p style="font-size:1.4rem">${UI.winnerLine(G.teams)}</p>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again, same teams</button><button class="btn" id="set">Change the settings</button></div></section>`;
  wireTeams();
  UI.confetti();
  $('again').onclick = () => { G.teams.forEach(t => t.score = 0); G.cur = 0; G.used = new Set(); turn(); };
  $('set').onclick = setup;
}

/* ---------- printed cards, to cut out and pick from a hat ---------- */
function printCards() {
  const keep = G; G = { used: new Set() };
  const decks = activeDecks(), cards = [];
  for (let i = 0; i < 24; i++) cards.push(nextCard(decks[i % decks.length]));
  G = keep;
  const lv = P.levels.find(l => l.id === P.level()).name;
  const pages = [];
  for (let i = 0; i < cards.length; i += 12) pages.push(cards.slice(i, i + 12));
  $('sheet').innerHTML = pages.map(p => `<div class="pa-sheet"><h1>Draw It, Act It: word cards <span>${esc(lv)}</span></h1><div class="pa-grid">${p.map(c => {
    const d = DECK[c.deck];
    return `<div class="pa-pc"><div class="d">${d.icon} ${esc(d.name)}</div>${c.roman
      ? `<div class="l">${esc(cap(c.en))}</div>${c.lat ? `<div class="e"><i>${esc(c.lat)}</i></div>` : ''}`
      : `<div class="l">${esc(c.lat)}</div><div class="e">${esc(c.en)}</div>`}${c.words > 1 ? `<div class="w">${c.words} words</div>` : ''}</div>`; }).join('')}</div></div>`).join('');
  window.print();
}

setup();
})();
