/* =====================================================================
   THE GAMES: the Ludi Romani (Latin, ludi-romani/) and the Olympic Games
   (Greek, greek/olympia/). One script for both; it knows which it is on
   from greek/shared/ui.js (UI.greekInput).

   How a game goes:
   1. Setup: one or two athletes, a name and a team (a Roman racing faction
      or a Greek city) each, how strong the rivals are, and the usual level
      and grammar-point chooser.
   2. Entry: the athletes' oath to Zeus at Olympia, or the procession
      (pompa circensis) from the Capitol to the Circus Maximus in Rome.
      Every right answer earns a token (Zeus's or Jupiter's favour) that
      can be spent later to knock out two wrong answers.
   3. The map: Olympia or Rome, drawn, with a pin for every event.
      The events can be done in any order; the chariot race (the finale)
      opens once three events are done.
   4. Events. Each practises something different:
        race     (stadion / cursus)          meanings, against the clock
        burst    (long jump / Troy Game)     anything short, 25 seconds
        throw    (discus)                    parsing: the quicker, the further
        targets  (javelin)                   choose the right Greek form
        stage    (the Roman play)            choose the right Latin
        duel     (wrestling, boxing, gladiators)  head to head
        chariot  (the finale)                sentences
   5. Results with a podium after each event; a crown for the winner.
      The closing ceremony crowns the overall champion.
   Answers are recorded in Progressus meus by UI.markOptions (progress.js).
   The game is saved in this browser, so pupils can come back to it.
   ?area=grammata (the Greek Alphabet area) plays it with alphabet questions.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const GREEK = !!UI.greekInput;
const E = UI.esc;
const ABC = /[?&]area=grammata/.test(location.search);
const STORE = (GREEK ? 'gk-olympia-v1' : 'ludi-romani-v1') + (ABC ? '-abc' : '');
const OPTS = GREEK ? 'gk-olympia-opts' : 'ludi-romani-opts';
const CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const pick = a => a[Math.floor(Math.random() * a.length)];
const rand = (a, b) => a + Math.random() * (b - a);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r1 = x => Math.round(x * 10) / 10;
let uid = 0; const nid = p => (p || 'ld') + (++uid);

/* ---------- timers: everything is stopped when the screen changes ---------- */
const TIMERS = new Set(); let RUN = 0, keyH = null;
function stopAll() { RUN++; TIMERS.forEach(t => { clearTimeout(t); clearInterval(t); }); TIMERS.clear(); keyH = null; }
function later(fn, ms) { const r = RUN; const id = setTimeout(() => { TIMERS.delete(id); if (r === RUN) fn(); }, ms); TIMERS.add(id); return id; }
function every(fn, ms) { const r = RUN; const id = setInterval(() => { if (r === RUN) fn(); }, ms); TIMERS.add(id); return id; }
function tween(ms, step, done) {
  const r = RUN, t0 = performance.now(); if (CALM) ms = Math.min(ms, 250);
  const f = now => { if (r !== RUN) return; const t = Math.min(1, (now - t0) / ms); step(t); if (t < 1) requestAnimationFrame(f); else if (done) done(); };
  requestAnimationFrame(f);
}
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
document.addEventListener('keydown', e => { if (keyH && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) keyH(e); });

/* =====================================================================
   THE TWO SITES
   ===================================================================== */
const SITE = GREEK ? {
  title: 'The Olympic Games', sub: 'τὰ Ὀλύμπια · compete at Olympia',
  place: 'Olympia', map: 'olympia', crown: 'olive crown', crownNat: 'κότινος', win: 'Νίκη!', hail: 'Χαῖρε',
  intro: 'Every four years Greeks from all over the world came to Olympia for the Games in honour of Zeus. A sacred truce stopped wars so that athletes and spectators could travel safely. There were no gold medals: the winner of each event got a crown of wild olive, cut with a golden sickle from Zeus’s sacred tree, and went home a hero.',
  token: { name: 'favour of Zeus', icon: '⚡', use: 'Pray to Zeus', did: 'Zeus strikes out two wrong answers!' },
  teamWord: 'city', teams: [
    { id: 'athens', name: 'Athens', nat: 'Ἀθῆναι', col: '#2f6fd0' }, { id: 'sparta', name: 'Sparta', nat: 'Σπάρτη', col: '#c8352b' },
    { id: 'corinth', name: 'Corinth', nat: 'Κόρινθος', col: '#2f9a46' }, { id: 'syracuse', name: 'Syracuse', nat: 'Συράκουσαι', col: '#8a4fc1' },
    { id: 'rhodes', name: 'Rhodes', nat: 'Ῥόδος', col: '#e0a020' }],
  rivals: [['Leonidas of Rhodes', 'won three running races at four Games in a row', '#e0a020'], ['Milo of Croton', 'six times Olympic wrestling champion, who carried a calf on his shoulders every day until it was a bull', '#e07a9a'], ['Theagenes of Thasos', 'said to have won more than 1,300 contests', '#3aa0a0']],
  entry: { nat: 'ὁ ὅρκος', en: 'The athletes’ oath', icon: '🔥',
    about: 'Before the Games began, every athlete stood before the statue of Zeus Horkios (“Zeus of Oaths”), who held a thunderbolt in each hand, and swore that he had trained for ten months and would not cheat.',
    how: 'Answer to take the oath. Every right answer earns the favour of Zeus ⚡, which you can spend in any event to knock out two wrong answers.' },
  finaleAfter: 3
} : {
  title: 'The Roman Games', sub: 'Ludi Romani · compete in Rome',
  place: 'Rome', map: 'roma', crown: 'palm and crown', crownNat: 'palma et corona', win: 'Victoria!', hail: 'Salve',
  intro: 'The Ludi Romani were Rome’s oldest games, held every September in honour of Jupiter. For more than a week the city watched chariot races in the Circus Maximus, athletes, boxers and plays; later emperors added gladiator shows in the amphitheatre. Winners were given a palm branch, a crown and prize money.',
  token: { name: 'favour of Jupiter', icon: '🦅', use: 'Call on Jupiter', did: 'Jupiter’s eagle snatches away two wrong answers!' },
  teamWord: 'team', teams: [
    { id: 'veneta', name: 'the Blues', nat: 'Factio Veneta', col: '#2f6fd0' }, { id: 'prasina', name: 'the Greens', nat: 'Factio Prasina', col: '#2f9a46' },
    { id: 'russata', name: 'the Reds', nat: 'Factio Russata', col: '#d0392b' }, { id: 'albata', name: 'the Whites', nat: 'Factio Albata', col: '#f1ece0' }],
  rivals: [['Celer', 'his name means “swift”', '#e0a020'], ['Dares the Trojan', 'the young champion boxer in Book 5 of Virgil’s Aeneid', '#8a4fc1'], ['Fortis', 'his name means “brave”', '#3aa0a0']],
  charioteers: [['Diocles', 'the most successful charioteer ever: 1,462 wins', 'russata'], ['Scorpus', 'won over 2,000 races before he was 27', 'prasina'], ['Crescens', 'a champion from Mauretania at 13', 'veneta'], ['Fuscus', 'a famous driver for the Whites', 'albata']],
  entry: { nat: 'Pompa circensis', en: 'The procession', icon: '🎺',
    about: 'The Games began with a grand procession from the Capitol, through the Forum, to the Circus Maximus: the magistrate giving the games in a purple toga, trumpeters, the young men of Rome on horseback, the competitors, dancers, and statues of the gods carried on carts.',
    how: 'Answer to march in the procession. Every right answer earns the favour of Jupiter 🦅, which you can spend in any event to knock out two wrong answers.' },
  finaleAfter: 3
};

/* the events. rival: [low, high] for each of the three rivals (before the rivals' strength is applied) */
const EVENTS = GREEK ? [
  { id: 'stadion', nat: 'στάδιον', en: 'The sprint', icon: '🏃', mech: 'race', kind: 'meaning', at: 'the stadium', unit: 's', low: true, rival: [[25, 31], [30, 37], [35, 44]], pin: [72, 46],
    about: 'The oldest event of all: one length of the stadium, about 192 metres. For the first thirteen Games it was the only event.',
    how: 'Each right answer is a stride down the track: eight right answers reach the finishing post. A wrong answer makes you stumble. Beat your rivals to the line!' },
  { id: 'halma', nat: 'ἅλμα', en: 'The long jump', icon: '🤸', mech: 'burst', skin: 'jump', kind: 'any', at: 'the stadium', unit: 'm', rival: [[4, 5.5], [5, 6.8], [6, 8.2]], pin: [89, 45],
    about: 'Jumpers swung weights of stone or bronze (ἁλτῆρες) to carry themselves further, while a piper played the aulos to keep the rhythm.',
    how: 'Build up speed on the run-up: every right answer in 25 seconds adds 75 centimetres to your jump; a wrong answer loses 40.' },
  { id: 'diskos', nat: 'δίσκος', en: 'The discus', icon: '🥏', mech: 'throw', kind: 'form', at: 'the stadium', unit: 'm', rival: [[18, 23], [21, 26], [24, 30]], pin: [72, 69],
    about: 'The bronze discus was heavy and slippery. Myron’s famous statue, the Discobolus, shows a thrower at the top of his swing.',
    how: 'Three throws. Say what each form is: the quicker the right answer, the further the discus flies. A wrong answer is a foul. Your best throw counts.' },
  { id: 'akon', nat: 'ἄκων', en: 'The javelin', icon: '🎯', mech: 'targets', kind: 'latin', at: 'the stadium', unit: 'pts', rival: [[38, 58], [50, 70], [62, 84]], pin: [90, 68],
    about: 'Javelin throwers wound a leather thong (ἀγκύλη) round the shaft and hooked their fingers into it, to make the javelin spin and fly true.',
    how: 'Five throws at four targets. Throw at the target with the right answer: a hit scores 10, and a quick throw earns up to 10 more.' },
  { id: 'pale', nat: 'πάλη', en: 'Wrestling', icon: '🤼', mech: 'duel', skin: 'wrestle', kind: 'any', at: 'the palaestra', falls: 3, pin: [22, 63],
    foe: 1,
    about: 'Wrestlers were oiled, then dusted with fine sand so that they could grip. Throw your opponent to the ground three times to win the bout.',
    how: 'Each right answer throws your opponent; each wrong answer, you are thrown. First to three falls wins. Answer before the sand runs out!' },
  { id: 'tethrippon', nat: 'τέθριππον', en: 'The chariot race', icon: '🐎', mech: 'chariot', kind: 'sentence', at: 'the hippodrome', laps: 5, finale: true, pin: [44, 80],
    about: 'Four-horse chariots raced twelve laps of the hippodrome. The crown went to the owner of the horses, not the driver, so women could win: Cynisca of Sparta won it twice.',
    how: 'The finale. Every right answer drives your horses on a lap; a wrong answer and they barely trot. Five laps: the first across the line wins.' }
] : [
  { id: 'cursus', nat: 'Cursus', en: 'The foot race', icon: '🏃', mech: 'race', kind: 'meaning', at: 'the Circus Maximus', unit: 's', low: true, rival: [[25, 31], [30, 37], [35, 44]], pin: [34, 70],
    about: 'Between the chariot races, runners raced on the sand of the Circus Maximus, in front of up to 150,000 shouting spectators.',
    how: 'Each right answer is a stride down the track: eight right answers reach the line. A wrong answer makes you stumble. Beat your rivals to the line!' },
  { id: 'troia', nat: 'Lusus Troiae', en: 'The Troy Game', icon: '🐴', mech: 'burst', skin: 'ride', kind: 'any', at: 'the Circus Maximus', unit: 'pts', rival: [[35, 55], [50, 70], [65, 90]], pin: [52, 86],
    about: 'Boys from Rome’s noble families rode in the Troy Game, a display of tricky riding. Virgil says that Ascanius, the son of Aeneas, led the very first one.',
    how: 'Ride the course: every right answer in 25 seconds jumps a hurdle (+10). A wrong answer knocks it flying (−5).' },
  { id: 'pugilatus', nat: 'Pugilatus', en: 'Boxing', icon: '🥊', mech: 'duel', skin: 'box', kind: 'form', at: 'the amphitheatre', falls: 3, pin: [80, 60],
    foe: 1,
    about: 'Roman boxers wrapped their fists in the caestus, leather thongs often weighted with metal. In the Aeneid, old Entellus knocks the young champion Dares flat. Can you?',
    how: 'Each right answer lands a punch; each wrong answer, Dares hits you. Knock him down three times to win. Answer before the sand runs out!' },
  { id: 'scaena', nat: 'Ludi scaenici', en: 'The play', icon: '🎭', mech: 'stage', kind: 'latin', at: 'the theatre', unit: '%', rival: [[40, 60], [52, 72], [62, 84]], pin: [13, 52],
    about: 'The Ludi Romani had days of plays as well as races. Actors wore masks, and the crowd clapped a good actor and hissed a bad one off the stage.',
    how: 'The actor has forgotten his lines! Whisper the right Latin to him. Six lines: the quicker your right prompt, the louder the applause.' },
  { id: 'munus', nat: 'Munus gladiatorium', en: 'The gladiators', icon: '⚔️', mech: 'duel', skin: 'glad', kind: 'any', at: 'the amphitheatre', falls: 5, foe: 2, pin: [90, 40],
    about: 'Gladiator shows were not part of the Ludi Romani at first, but they became Rome’s most famous spectacle. Each kind of gladiator had its own armour and fought a different kind.',
    how: 'Choose your gladiator. Each right answer is a blow; each wrong one, your opponent strikes. Five blows win the fight. Answer before the sand runs out!' },
  { id: 'quadrigae', nat: 'Ludi circenses', en: 'The chariot race', icon: '🐎', mech: 'chariot', kind: 'sentence', at: 'the Circus Maximus', laps: 7, finale: true, pin: [66, 70],
    about: 'Seven laps of the Circus Maximus. Seven bronze dolphins on the central barrier tipped down, one for each lap. Every Roman supported one of the four teams: Blues, Greens, Reds or Whites.',
    how: 'The finale. Every right answer drives your horses on a lap; a wrong answer and they barely trot. Seven laps: the first across the line wins.' }
];
const EV = id => EVENTS.find(e => e.id === id);
const GLAD = [
  { id: 'murmillo', name: 'Murmillo', about: 'big helmet with a fish crest, a tall shield and a short sword', foe: 'thraex' },
  { id: 'thraex', name: 'Thraex', about: 'griffin-crested helmet, a small shield and a curved sword', foe: 'murmillo' },
  { id: 'retiarius', name: 'Retiarius', about: 'no helmet: a net, a trident and a dagger', foe: 'secutor' },
  { id: 'secutor', name: 'Secutor', about: 'smooth round helmet, a tall shield and a sword', foe: 'retiarius' }];
const STRENGTH = { gentle: 1.25, fair: 1, fierce: .82 };

/* =====================================================================
   STATE (saved in this browser)
   ===================================================================== */
let G = null;
const opt = { players: 1, strength: 'fair', names: ['', ''], teams: [SITE.teams[0].id, SITE.teams[1].id] };
try { Object.assign(opt, JSON.parse(localStorage.getItem(OPTS) || '{}')); } catch (e) {}
const saveOpt = () => { try { localStorage.setItem(OPTS, JSON.stringify(opt)); } catch (e) {} };
const save = () => { if (!G) return; try { const c = Object.assign({}, G); c.seen = [...G.seen].slice(-300); localStorage.setItem(STORE, JSON.stringify(c)); } catch (e) {} };
function load() { try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s && s.pl && s.done) { s.seen = new Set(s.seen || []); return s; } } catch (e) {} return null; }
const team = id => SITE.teams.find(t => t.id === id) || SITE.teams[0];
const everyone = () => G.pl.concat(G.rv);

/* =====================================================================
   QUESTIONS
   ===================================================================== */
function getQ(kind) {
  const cfg = G.cfg; let q = null;
  for (let i = 0; i < 6 && !q; i++) {
    try {
      if (kind === 'sentence') {
        const s = cfg.topics.filter(t => /^s_/.test(t));
        q = s.length ? LC.question(cfg, { topic: pick(s), seen: G.seen }) : LC.questionOfKind(cfg, 'meaning');
      } else if (kind === 'meaning' || kind === 'form' || kind === 'latin') q = LC.questionOfKind(cfg, kind);
    } catch (e) { q = null; }
    if (q && G.seen.has(q.prompt) && i < 5) q = null;
  }
  if (!q) q = LC.question(cfg, { seen: G.seen, shortOnly: kind !== 'sentence' });
  G.seen.add(q.prompt);
  return q;
}
/* Ask one question in el. o: { p (player), auto, autoMs, autoBad, onAnswer(ok, i, secs), done(ok), next, timeout (s), onTimeout } */
function ask(el, q, o) {
  const pl = G.pl[o.p || 0];
  const tok = pl.tokens > 0 && q.options.length >= 3;
  el.innerHTML = (G.pl.length > 1 && o.p != null ? `<div class="ld-whose" style="--c:${team(pl.team).col}"><i></i>${E(pl.name)}</div>` : '') + UI.questionHTML(q) +
    `<div class="ld-qbar">${tok ? `<button class="btn sm ld-favour" id="ldFav" title="${E(SITE.token.name)}">${SITE.token.icon} ${E(SITE.token.use)} <b>${pl.tokens}</b></button>` : ''}${o.timeout ? '<div class="ld-sand" id="ldSand"><i></i></div>' : ''}<button class="btn primary" id="ldNext" hidden>${E(o.next || 'Next')}</button></div>`;
  const t0 = performance.now(); let answered = false;
  const H = { answered: () => answered };
  const finish = (ok) => {
    if (o.auto) later(() => o.done(ok), ok ? (o.autoMs || 700) : (o.autoBad || 2000));
    else { const n = el.querySelector('#ldNext'); n.hidden = false; n.focus(); n.onclick = () => { keyH = null; o.done(ok); }; keyH = e => { if (e.key === 'Enter') { e.preventDefault(); keyH = null; o.done(ok); } }; }
  };
  H.choose = i => {
    if (answered || !el.isConnected) return; answered = true; keyH = null;
    const ok = UI.markOptions(el, q, i), secs = (performance.now() - t0) / 1000;
    const fb = el.querySelector('#fb');
    UI.say(fb, (ok ? pick(GREEK ? ['Εὖ γε!', 'Ὀρθῶς!', 'Καλῶς!'] : ['Recte!', 'Optime!', 'Euge!']) : `Not quite. The answer is <b>${E(q.answer)}</b>.`) + (q.explain && !ok ? `<br><span class="small muted">${E(q.explain)}</span>` : ''), ok);
    const fav = el.querySelector('#ldFav'); if (fav) fav.disabled = true;
    const sand = el.querySelector('#ldSand'); if (sand) sand.classList.add('stop');
    if (o.onAnswer) o.onAnswer(ok, i, secs);
    finish(ok);
  };
  if (o.timeout) {
    const sand = el.querySelector('#ldSand i'); sand.style.animationDuration = o.timeout + 's';
    later(() => {
      if (answered || !el.isConnected) return; answered = true; keyH = null;
      el.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; b.classList.add(q.options[k] === q.answer ? 'right' : 'dim'); });
      UI.say(el.querySelector('#fb'), `Too slow! The answer is <b>${E(q.answer)}</b>.`, false);
      if (window.Progress) try { Progress.recordQ(q, false, '(no answer)'); } catch (e) {}
      const fav = el.querySelector('#ldFav'); if (fav) fav.disabled = true;
      if (o.onAnswer) o.onAnswer(false, -1, o.timeout);
      finish(false);
    }, o.timeout * 1000);
  }
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => H.choose(+b.dataset.i));
  const fav = el.querySelector('#ldFav');
  if (fav) fav.onclick = () => {
    if (answered || pl.tokens <= 0) return;
    pl.tokens--; save(); fav.disabled = true; fav.innerHTML = `${SITE.token.icon} ${E(SITE.token.did)}`;
    const wrong = shuffle(q.options.map((x, k) => k).filter(k => q.options[k] !== q.answer)).slice(0, 2);
    el.querySelectorAll('.opt').forEach((b, k) => { if (wrong.includes(k)) { b.disabled = true; b.classList.add('ld-struck'); } });
    hudTokens();
  };
  keyH = e => { if (!answered && /^[1-4]$/.test(e.key) && q.options[+e.key - 1] != null) { const b = el.querySelectorAll('.opt')[+e.key - 1]; if (b && !b.disabled) { e.preventDefault(); H.choose(+e.key - 1); } } };
  return H;
}

/* =====================================================================
   ART: figures, horses, wreaths and scenery. All drawn here, no files.
   Greek scenes are red-figure pottery (terracotta figures on black glaze);
   Roman scenes are painted in bright colours.
   ===================================================================== */
const RF = { bg: '#1e1510', fig: '#d9773b', dk: '#b65c27', line: '#1e1510', pale: '#e9a46a' };
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const f = c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
}
const SKINS = ['#e9b48a', '#c98d5e', '#a86a3e', '#f0c7a0', '#8a5530'];
const ln = (x1, y1, x2, y2, c, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
/* An athlete facing right (face: -1 for left). Feet at (x, y).
   o: { s, face, skin, cloth, band, hair, head (extra drawing on the head), gearF, gearB (in the hands), cls, greek } */
function fig(o) {
  const s = o.s || 1, f = o.face || 1, gk = o.greek;
  const sk = gk ? RF.fig : (o.skin || SKINS[0]), dk = gk ? RF.dk : shade(sk, -.2), w = 8;
  const hair = o.hair || (gk ? RF.line : '#3a2414');
  const leg = side => { const c = side === 'f' ? sk : dk;
    return `<g class="lg lg-${side}">${ln(0, 0, 0, 22, c, w + 1)}<g transform="translate(0,22)"><g class="sh sh-${side}">${ln(0, 0, 0, 20, c, w - 1)}${ln(0, 21, 7, 22, c, w - 3)}${o.boots ? ln(0, 12, 0, 21, o.boots, w - .5) : ''}</g></g></g>`; };
  const arm = (side, gear) => { const c = side === 'f' ? sk : dk;
    return `<g transform="translate(2,-31)"><g class="ar ar-${side}">${ln(0, 0, 0, 15, c, w - 1.5)}<g transform="translate(0,15)"><g class="fa fa-${side}">${ln(0, 0, 0, 13, c, w - 2.5)}${gear || ''}</g></g></g></g>`; };
  const cloth = o.cloth ? (o.tunic ? `<path d="M-7 -33 L10 -33 L12 12 L-10 12 Z" fill="${o.cloth}"/><path d="M-10 12 L12 12" stroke="${shade(o.cloth, -.3)}" stroke-width="2"/>${o.belt ? `<path d="M-7 -8 L10 -8" stroke="${o.belt}" stroke-width="3"/>` : ''}`
    : `<path d="M-7 -7 L8 -7 L9 5 L1 9 L-7 5 Z" fill="${o.cloth}"/>`) : '';
  const detail = gk ? `<path d="M2 -26 q4 3 0 7 M1 -14 q3 2 0 5" fill="none" stroke="${RF.line}" stroke-width="1.1"/>` : '';
  return `<g class="ld-fig ${o.cls || ''}" transform="translate(${o.x},${o.y})" style="--dir:${f}"><g class="mv"><g class="tilt"><g transform="scale(${s * f},${s}) translate(0,-44)">
    ${o.backItem || ''}${arm('b', o.gearB)}${leg('b')}
    <path d="M-5 2 C-8 -12 -8 -24 -5 -33 L10 -33 C11 -24 9 -10 6 2 Z" fill="${sk}"/>${detail}${cloth}
    ${leg('f')}
    ${ln(2, -33, 3, -38, sk, 6)}<circle cx="4" cy="-44" r="8.2" fill="${sk}"/><path d="M11.5 -46 l3.4 3 -3.2 1.2z" fill="${sk}"/>
    <circle cx="8.6" cy="-46" r="1.1" fill="${gk ? RF.line : '#2a1a0e'}"/>
    <path d="M-4 -44 C-5 -53 6 -56 11 -49 C7 -51 2 -50 0 -46 C-1 -43 -2 -40 -4 -40 Z" fill="${hair}"/>
    ${o.band ? `<path d="M-4.5 -48 Q4 -53 11.5 -49" fill="none" stroke="${o.band}" stroke-width="2.6"/>${gk ? '' : ''}` : ''}
    ${o.head || ''}
    ${arm('f', o.gearF)}
  </g></g></g></g>`;
}
/* a horse in profile, facing right; legs gallop when it has the class "gal" */
function horse(o) {
  const c = o.col || '#8a5a2b', d = shade(c, -.25), m = o.mane || '#3a2414', s = o.s || 1, f = o.face || 1;
  const leg = (x, cls, cc) => `<g transform="translate(${x},-30)"><g class="hl ${cls}"><path d="M-3 0 L-2.4 14 L-3 27 L2 27 L2.6 14 L3 0Z" fill="${cc}"/><rect x="-3.6" y="26" width="6.4" height="3.4" rx="1" fill="#2a1a0e"/></g></g>`;
  return `<g class="ld-horse ${o.cls || ''}" transform="translate(${o.x},${o.y})"><g class="mv"><g transform="scale(${s * f},${s})">
    ${leg(-17, 'h1', d)}${leg(15, 'h2', d)}
    <path d="M-27 -42 q-15 6 -11 24" stroke="${m}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-38" rx="28" ry="12.5" fill="${c}"/>
    <path d="M15 -46 L27 -68 L39 -63 L27 -32 Z" fill="${c}"/>
    <path d="M26 -70 Q34 -76 47 -64 Q50 -59 46 -57 L30 -60 Z" fill="${c}"/>
    <path d="M27 -71 l2 -7 3 6z" fill="${c}"/><circle cx="35" cy="-66" r="1.3" fill="#1a0f06"/>
    <path d="M25 -70 Q16 -60 13 -44" stroke="${m}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${o.harness ? `<path d="M30 -61 L46 -58 M33 -66 L33 -58" stroke="${o.harness}" stroke-width="1.6"/>` : ''}
    ${leg(-11, 'h3', c)}${leg(21, 'h4', c)}
  </g></g></g>`;
}
/* an olive (Greek) or laurel (Roman) crown, in a 100 x 100 box */
function wreath(o) {
  o = o || {}; const leaf = o.col || (GREEK ? '#7d9a4a' : '#4f8a32'), dl = shade(leaf, -.25);
  let s = '';
  for (const side of [-1, 1]) for (let k = 0; k < 11; k++) {
    const a = (100 + k * 15) * Math.PI / 180, x = 50 + side * Math.cos(a) * -36, y = 52 + Math.sin(a) * 34;
    const rot = (side < 0 ? 180 - (100 + k * 15) : (100 + k * 15)) + side * 55;
    s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="3.6" fill="${k % 2 ? leaf : dl}" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    if (!GREEK && k % 3 === 1) s += `<circle cx="${(x + side * 3).toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="2" fill="#d9b13a"/>`;
  }
  return `<svg class="ld-wreath ${o.cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 86 C30 86 14 70 14 50 M50 86 C70 86 86 70 86 50" fill="none" stroke="${dl}" stroke-width="2"/>${s}
    <path d="M44 86 l-8 12 6-1 2 4 4-13z M56 86 l8 12 -6-1 -2 4 -4-13z" fill="${GREEK ? '#c8352b' : '#7a2a8a'}"/><circle cx="50" cy="86" r="4" fill="${GREEK ? '#c8352b' : '#7a2a8a'}"/></svg>`;
}
const wreathSmall = () => `<span class="ld-wr" aria-hidden="true">${wreath()}</span>`;
/* a band of Greek key (meander) */
function meander(id, y, h, col) {
  return `<defs><pattern id="${id}" width="${h * 1.25}" height="${h}" patternUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="${RF.bg}"/>
    <path d="M0 ${h * .85} H${h} V${h * .15} H${h * .25} V${h * .6} H${h * .7} V${h * .4} H${h * .5}" fill="none" stroke="${col || RF.fig}" stroke-width="${h * .09}"/></pattern></defs>
    <rect x="0" y="${y}" width="800" height="${h}" fill="url(#${id})"/>`;
}
/* a crowd of heads in rows, for the Roman stands */
function crowd(x, y, w, rows, cls) {
  const cols = ['#d0392b', '#2f6fd0', '#2f9a46', '#f1ece0', '#e0a020', '#8a4fc1', '#e07a9a', '#ffffff', '#c98d5e'];
  let s = '';
  for (let r = 0; r < rows; r++) for (let cx = x + (r % 2) * 6; cx < x + w; cx += 12) {
    const c = cols[(Math.floor(cx * 7 + r * 13)) % cols.length], hy = y + r * 12;
    s += `<path d="M${cx - 5} ${hy + 10} q5 -9 10 0z" fill="${c}"/><circle cx="${cx}" cy="${hy}" r="3.6" fill="${SKINS[(cx + r) % 5]}"/>`;
  }
  return `<g class="ld-crowd ${cls || ''}">${s}</g>`;
}
function sky(id, a, b) { return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="300" fill="url(#${id})"/>`; }
/* the base of every Greek event scene: black glaze with a meander above and below */
function vase(h) {
  const id = nid('mz');
  return `<rect width="800" height="${h}" fill="${RF.bg}"/><defs><radialGradient id="${id}g" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#3a2a1e"/><stop offset="1" stop-color="${RF.bg}"/></radialGradient></defs>
    <rect width="800" height="${h}" fill="url(#${id}g)"/>${meander(id, 0, 22)}${meander(id + 'b', h - 22, 22)}`;
}
const svg = (inner, h, cls) => `<svg class="ld-scene ${cls || ''}" viewBox="0 0 800 ${h || 300}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The event">${inner}</svg>`;
/* the Roman stands at the back of an outdoor scene */
function romanStands(id) {
  return sky(id, '#7cc4f2', '#fff0d0') + `<path d="M0 40 H800 V118 H0Z" fill="#d9c39a"/><path d="M0 40 H800" stroke="#a88a5a" stroke-width="4"/>` + crowd(6, 54, 800, 5) +
    `<path d="M0 116 H800 V126 H0Z" fill="#b8352b"/><path d="M0 126 H800 V132 H0Z" fill="#8e2a20"/>` +
    [60, 260, 460, 660].map(x => `<path d="M${x} 40 v-26 l26 7 -26 7" fill="${pick(['#d0392b', '#2f6fd0', '#2f9a46', '#e0a020'])}" stroke="#5a3a1a" stroke-width="1.4"/>`).join('');
}
function sand(y, h) {
  const id = nid('sd');
  return `<defs><pattern id="${id}" width="40" height="22" patternUnits="userSpaceOnUse"><rect width="40" height="22" fill="#e8c88c"/><circle cx="7" cy="6" r="1.2" fill="#d4ac68"/><circle cx="27" cy="15" r="1" fill="#f6e0b0"/><circle cx="33" cy="4" r=".9" fill="#c9a060"/></pattern></defs><rect x="0" y="${y}" width="800" height="${h}" fill="url(#${id})"/>`;
}

/* =====================================================================
   THE MAPS: Olympia and Rome. Pins are HTML buttons laid over the picture.
   ===================================================================== */
function mapRome() {
  const id = nid('rm');
  const arches = (x0, x1, y, h, n) => { let s = ''; const dx = (x1 - x0) / n; for (let i = 0; i < n; i++) s += `<path d="M${(x0 + i * dx + dx * .18).toFixed(1)} ${y + h} v-${h * .6} a${(dx * .32).toFixed(1)} ${(dx * .32).toFixed(1)} 0 0 1 ${(dx * .64).toFixed(1)} 0 v${h * .6}z" fill="#7a5a3a" opacity=".75"/>`; return s; };
  return `<svg class="ld-mapsvg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb2ec"/><stop offset=".6" stop-color="#bfe3f7"/><stop offset="1" stop-color="#ffe7b8"/></linearGradient>
    <radialGradient id="${id}sun"><stop offset="0" stop-color="#fff7c8"/><stop offset=".4" stop-color="#ffd860" stop-opacity=".9"/><stop offset="1" stop-color="#ffd860" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cf6e"/><stop offset="1" stop-color="#7fae4e"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d8fcf"/><stop offset=".5" stop-color="#6ab8e8"/><stop offset="1" stop-color="#3d8fcf"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#${id}s)"/>
  <g class="ld-sun"><circle cx="860" cy="80" r="90" fill="url(#${id}sun)"/><g class="ld-rays" style="transform-origin:860px 80px">${Array.from({ length: 12 }, (_, i) => `<path d="M860 80 L${860 + Math.cos(i * Math.PI / 6) * 140} ${80 + Math.sin(i * Math.PI / 6) * 140} L${860 + Math.cos(i * Math.PI / 6 + .12) * 140} ${80 + Math.sin(i * Math.PI / 6 + .12) * 140}Z" fill="#fff3b0" opacity=".25"/>`).join('')}</g><circle cx="860" cy="80" r="30" fill="#fff2a8"/></g>
  <g class="ld-cloud"><ellipse cx="160" cy="70" rx="60" ry="16" fill="#fff" opacity=".9"/><ellipse cx="190" cy="58" rx="34" ry="18" fill="#fff" opacity=".9"/></g>
  <g class="ld-cloud c2"><ellipse cx="560" cy="50" rx="50" ry="13" fill="#fff" opacity=".85"/><ellipse cx="585" cy="40" rx="28" ry="14" fill="#fff" opacity=".85"/></g>
  <path d="M0 210 Q120 150 260 190 T520 175 T760 195 T1000 170 V560 H0Z" fill="#8fbf68" opacity=".6"/>
  <path d="M0 250 Q150 200 300 235 T620 225 T1000 230 V560 H0Z" fill="url(#${id}g)"/>
  <path d="M-20 300 C60 330 40 420 120 470 S200 560 240 600" stroke="url(#${id}r)" stroke-width="46" fill="none"/>
  <path d="M-20 300 C60 330 40 420 120 470 S200 560 240 600" stroke="#bfe6ff" stroke-width="3" stroke-dasharray="14 22" fill="none" opacity=".7" class="ld-flow"/>
  <!-- the Capitol and the Temple of Jupiter -->
  <path d="M190 262 Q260 180 360 200 Q420 215 440 262Z" fill="#7aa452"/>
  <g transform="translate(262 150)"><path d="M0 52 h96 v8 h-96z" fill="#e9e2d2"/><path d="M-4 20 L48 0 L100 20Z" fill="#c8352b"/><path d="M2 20 h92 v4 h-92z" fill="#f4efe2"/>${[8, 24, 40, 56, 72, 86].map(x => `<rect x="${x}" y="24" width="5" height="28" fill="#f7f2e6"/>`).join('')}<path d="M40 12 l8 -6 8 6z" fill="#e0b040"/></g>
  <!-- the Palatine -->
  <path d="M430 262 Q520 196 640 214 Q700 226 720 262Z" fill="#88b35e"/>
  <g transform="translate(500 196)" opacity=".95"><rect x="0" y="20" width="120" height="30" fill="#efe1c4"/><path d="M-6 22 L60 4 L126 22Z" fill="#b8553a"/>${arches(4, 116, 28, 18, 8)}</g>
  <!-- the theatre -->
  <g transform="translate(70 238)"><path d="M0 70 A90 70 0 0 1 180 70 Z" fill="#e6d3ad"/><path d="M8 70 A82 62 0 0 1 172 70" fill="none" stroke="#b8955e" stroke-width="3"/>${arches(14, 166, 44, 22, 10)}<path d="M0 70 H180 V78 H0Z" fill="#c9b08a"/><path d="M60 70 v-18 h60 v18" fill="#d9c49c"/></g>
  <!-- the amphitheatre -->
  <g transform="translate(770 170)"><ellipse cx="90" cy="118" rx="112" ry="22" fill="#6f8f45" opacity=".5"/>
    <path d="M-6 112 L-6 30 Q90 4 186 30 L186 112 Q90 132 -6 112Z" fill="#ead7ae"/><path d="M-6 30 Q90 4 186 30 L186 42 Q90 18 -6 42Z" fill="#d7c094"/>
    ${[48, 72, 96].map((y, k) => `<path d="M-6 ${y} Q90 ${y - 20} 186 ${y}" fill="none" stroke="#b8955e" stroke-width="2"/>` + Array.from({ length: 10 }, (_, i) => { const x = 4 + i * 18; return `<path d="M${x} ${y + 20 - Math.abs(90 - x) * .03} v-10 a5 5 0 0 1 10 0 v10z" fill="#8a6a44" opacity=".8"/>`; }).join('')).join('')}
    <path d="M-6 112 Q90 132 186 112" fill="none" stroke="#a88a5a" stroke-width="3"/>${[0, 40, 80, 120, 160].map(x => `<path d="M${x + 4} 22 v-14" stroke="#7a5a3a" stroke-width="2"/>`).join('')}
    <path d="M4 10 Q90 -10 176 10" fill="none" stroke="#f4e9d0" stroke-width="5" opacity=".8"/></g>
  <!-- the Circus Maximus -->
  <g transform="translate(250 330)">
    <rect x="-14" y="-12" width="560" height="160" rx="70" fill="#c9a26a"/><rect x="-14" y="-12" width="560" height="160" rx="70" fill="none" stroke="#8a6a3a" stroke-width="4"/>
    ${crowd(30, -4, 480, 2)}${crowd(30, 120, 480, 2)}
    <rect x="16" y="20" width="500" height="96" rx="48" fill="#ecd29a"/>
    <rect x="86" y="62" width="360" height="12" rx="6" fill="#c9b18a" stroke="#8a6a3a" stroke-width="2"/>
    <path d="M262 64 l6 -46 6 46z" fill="#e8dcc0" stroke="#8a6a3a" stroke-width="1.5"/>
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${320 + i * 16} 62 q4 -8 8 0" fill="#3a8ac8"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${110 + i * 14}" cy="58" rx="3" ry="4" fill="#f4ecd8" stroke="#8a6a3a" stroke-width=".8"/>`).join('')}
    <path d="M-14 30 h22 v76 h-22" fill="#b8955e"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="-10" y="${36 + i * 12}" width="14" height="8" fill="#6a4a2a"/>`).join('')}
    <g class="ld-mapchar">${[0, 1, 2].map(i => `<g transform="translate(${170 + i * 70} ${96 + (i % 2) * 8})"><ellipse cx="0" cy="0" rx="12" ry="4" fill="${['#d0392b', '#2f6fd0', '#2f9a46'][i]}"/><ellipse cx="16" cy="-1" rx="9" ry="3" fill="#7a4a2a"/></g>`).join('')}</g>
  </g>
  <g fill="#2f6a2a">${[[40, 230], [470, 300], [720, 300], [940, 330], [30, 520], [950, 500], [740, 520]].map(([x, y]) => `<path d="M${x} ${y} q-8 -30 0 -52 q8 22 0 52z"/><rect x="${x - 1}" y="${y}" width="2" height="8" fill="#5a3a1a"/>`).join('')}</g>
  <g fill="#ffffff" opacity=".9" class="ld-birds"><path d="M600 120 q6 -6 12 0 q6 -6 12 0" fill="none" stroke="#3a3a3a" stroke-width="1.6"/><path d="M640 104 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#3a3a3a" stroke-width="1.4"/></g>
  </svg>`;
}
function mapOlympia() {
  const id = nid('ol');
  const olive = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-1 0 q-2 -10 1 -16 q3 6 1 16z" fill="#6a4a2a"/><ellipse cx="0" cy="-22" rx="16" ry="11" fill="#7d9a5a"/><ellipse cx="-8" cy="-18" rx="9" ry="7" fill="#8fae6a"/><ellipse cx="7" cy="-26" rx="8" ry="6" fill="#9ab874"/></g>`;
  return `<svg class="ld-mapsvg" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f29a5a"/><stop offset=".45" stop-color="#ffd49a"/><stop offset="1" stop-color="#fff0cc"/></linearGradient>
    <radialGradient id="${id}sun"><stop offset="0" stop-color="#fff6d0"/><stop offset=".35" stop-color="#ffc060" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d8fcf"/><stop offset=".5" stop-color="#7cc4ee"/><stop offset="1" stop-color="#3d8fcf"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#${id}s)"/>
  <g class="ld-sun"><circle cx="160" cy="90" r="100" fill="url(#${id}sun)"/><circle cx="160" cy="90" r="34" fill="#fff0b0"/></g>
  <g class="ld-cloud"><ellipse cx="620" cy="60" rx="70" ry="14" fill="#fff6e6" opacity=".8"/><ellipse cx="650" cy="50" rx="36" ry="14" fill="#fff6e6" opacity=".8"/></g>
  <path d="M0 200 Q140 130 300 170 T640 150 T1000 160 V560 H0Z" fill="#b8a46a" opacity=".55"/>
  <!-- Mount Kronos -->
  <path d="M60 280 Q190 80 340 270Z" fill="#6f8f45"/><path d="M110 250 Q190 110 280 240" fill="#80a352" opacity=".8"/>
  ${[[150, 200], [190, 170], [230, 205], [170, 240], [260, 240], [120, 255]].map(([x, y]) => `<path d="M${x} ${y} q-6 -22 0 -38 q6 16 0 38z" fill="#2f5a2a"/>`).join('')}
  <path d="M0 260 Q200 230 420 250 T1000 240 V560 H0Z" fill="#c9b77a"/>
  <path d="M0 300 Q250 270 500 290 T1000 285 V560 H0Z" fill="#a9b86a"/>
  <!-- the river Alpheus -->
  <path d="M-20 520 C200 480 380 560 600 520 S900 470 1040 510" stroke="url(#${id}r)" stroke-width="40" fill="none"/>
  <path d="M-20 520 C200 480 380 560 600 520 S900 470 1040 510" stroke="#d6f0ff" stroke-width="3" stroke-dasharray="14 24" fill="none" opacity=".75" class="ld-flow"/>
  <!-- the Altis wall -->
  <path d="M250 290 L600 280 L620 420 L240 430 Z" fill="#c4c27e" stroke="#9a8a5a" stroke-width="4" stroke-dasharray="2 0"/>
  <!-- the Temple of Zeus -->
  <g transform="translate(360 248)"><path d="M-10 78 h200 v10 h-200z" fill="#d8ceb8"/><path d="M-4 70 h188 v8 h-188z" fill="#e8e0cc"/>
    ${Array.from({ length: 10 }, (_, i) => `<rect x="${4 + i * 18}" y="24" width="10" height="46" fill="#f4eee0" stroke="#c9bfa6" stroke-width="1"/>`).join('')}
    <path d="M-6 24 h192 v-8 h-192z" fill="#ece4d0"/><path d="M-10 16 L90 -16 L190 16Z" fill="#e8e0cc" stroke="#c9bfa6"/><path d="M14 12 L90 -8 L166 12Z" fill="#3a6aa8" opacity=".55"/>
    <path d="M84 -16 l6 -10 6 10z" fill="#e0b040"/><circle cx="90" cy="-30" r="5" fill="#e0b040"/></g>
  <!-- the Temple of Hera -->
  <g transform="translate(270 300)"><path d="M0 40 h70 v6 h-70z" fill="#d8ceb8"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${4 + i * 11}" y="14" width="6" height="26" fill="#efe6d2"/>`).join('')}<path d="M-4 14 L35 0 L74 14Z" fill="#c86a3a"/></g>
  ${olive(520, 380, 1.2)}${olive(300, 400, 1)}${olive(560, 330, .9)}
  <!-- the stadium -->
  <g transform="translate(640 250)"><path d="M-14 0 L330 -10 L350 110 L-6 124 Z" fill="#9ab866"/><path d="M6 20 L320 12 L330 92 L10 102 Z" fill="#e8cf96"/>
    <path d="M10 58 L325 50" stroke="#fff6dc" stroke-width="2" stroke-dasharray="8 6"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${16 + i * 2} ${26 + i * 13} l0 ${8}" stroke="#fff" stroke-width="3"/>`).join('')}
    <path d="M-18 46 h18 v30 h-18z" fill="#8a7a5a"/><path d="M-18 46 a9 9 0 0 1 18 0" fill="#6a5a3a"/>
    ${crowd(30, -2, 280, 1)}${crowd(40, 106, 280, 1)}</g>
  <!-- the palaestra -->
  <g transform="translate(120 340)"><rect x="0" y="0" width="140" height="96" fill="#e9ddc0" stroke="#b8a47a" stroke-width="3"/><rect x="16" y="14" width="108" height="68" fill="#e8cf96"/>
    ${Array.from({ length: 12 }, (_, i) => `<circle cx="${18 + i * 9.6}" cy="12" r="2.2" fill="#fff"/><circle cx="${18 + i * 9.6}" cy="84" r="2.2" fill="#fff"/>`).join('')}
    <g transform="translate(70 60)"><circle cx="-6" cy="-14" r="4" fill="${RF.fig}"/><circle cx="6" cy="-14" r="4" fill="${RF.fig}"/><path d="M-10 -8 q10 -6 20 0 l-2 14 h-16z" fill="${RF.fig}"/></g></g>
  <!-- the hippodrome -->
  <g transform="translate(330 420)"><rect x="0" y="0" width="420" height="70" rx="35" fill="#e2c282" stroke="#9a7a4a" stroke-width="3"/><path d="M60 35 H360" stroke="#9a7a4a" stroke-width="4"/>
    <circle cx="60" cy="35" r="5" fill="#8a6a3a"/><circle cx="360" cy="35" r="5" fill="#8a6a3a"/>
    <g class="ld-mapchar">${[0, 1].map(i => `<g transform="translate(${150 + i * 110} ${16 + i * 36})"><ellipse cx="0" cy="0" rx="11" ry="4" fill="${['#2f6fd0', '#c8352b'][i]}"/><ellipse cx="15" cy="-1" rx="9" ry="3" fill="#7a4a2a"/></g>`).join('')}</g></g>
  ${olive(70, 470, 1.1)}${olive(940, 420, 1)}${olive(900, 220, .9)}${olive(610, 230, .8)}
  </svg>`;
}

/* =====================================================================
   SCREENS
   ===================================================================== */
function topbar(cfg) { UI.topbar(SITE.title, SITE.sub, cfg); }
function setup() {
  stopAll(); topbar();
  const saved = load();
  const teamChips = k => `<div class="chips ld-teams" data-k="${k}">${SITE.teams.map(t => `<button class="chip ld-team" data-t="${t.id}" aria-pressed="${opt.teams[k] === t.id}" style="--c:${t.col}"><i></i>${E(t.name)}</button>`).join('')}</div>`;
  const pRow = k => `<div class="ld-prow" ${k >= opt.players ? 'hidden' : ''} data-row="${k}"><label class="label" for="ldn${k}">${opt.players > 1 ? `Athlete ${k + 1}` : 'Your name'}</label>
    <input id="ldn${k}" class="ld-name" maxlength="18" placeholder="${k ? 'Athlete 2' : 'Your name'}" value="${E(opt.names[k] || '')}" autocomplete="off">
    <div class="label">Your ${SITE.teamWord}</div>${teamChips(k)}</div>`;
  app.innerHTML = `<section class="ld-hero">${GREEK ? mapOlympia() : mapRome()}<div class="ld-herotext"><h2>${E(SITE.title)}</h2><p class="ld-nat">${E(GREEK ? 'τὰ Ὀλύμπια' : 'Ludi Romani')}</p></div></section>
    ${saved ? `<section class="panel ld-continue"><h2>Carry on with your Games?</h2><p>${E(saved.pl.map(p => p.name).join(' and '))}: ${Object.keys(saved.done).length} of ${EVENTS.length} events done.</p>
      <div class="row"><button class="btn primary big" id="cont">Carry on ▶</button><button class="btn" id="fresh">Start new Games</button></div></section>` : ''}
    <section class="panel"><p>${E(SITE.intro)}</p>${ABC ? '<p><b>The alphabet edition:</b> every question is about the alphabet, breathings and transliteration.</p>' : ''}
      <div class="label">Athletes</div><div class="chips" id="np"><button class="chip" data-n="1" aria-pressed="${opt.players === 1}">1 athlete</button><button class="chip" data-n="2" aria-pressed="${opt.players === 2}">2 athletes, against each other</button></div>
      <div class="ld-players">${pRow(0)}${pRow(1)}</div>
      <div class="label">Your rivals</div><div class="chips" id="st">${[['gentle', 'Gentle'], ['fair', 'Fair'], ['fierce', 'Fierce']].map(([v, l]) => `<button class="chip" data-s="${v}" aria-pressed="${opt.strength === v}">${l}</button>`).join('')}</div>
      <p class="muted small">Gentle rivals are slower; fierce ones are champions. The events use the level and grammar points below.</p></section>
    <section class="panel" id="lv"></section>
    <div class="row end"><button class="btn primary big" id="go">${E(GREEK ? 'Enter Olympia' : 'Enter Rome')} ▶</button></div>`;
  UI.settingsPanel($('lv'));
  const rows = () => app.querySelectorAll('.ld-prow').forEach(r => { const k = +r.dataset.row; r.hidden = k >= opt.players; r.querySelector('label').textContent = opt.players > 1 ? `Athlete ${k + 1}` : 'Your name'; });
  $('np').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; opt.players = +b.dataset.n; saveOpt(); $('np').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); rows(); };
  $('st').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; opt.strength = b.dataset.s; saveOpt(); $('st').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  app.querySelectorAll('.ld-teams').forEach(box => box.onclick = e => {
    const b = e.target.closest('[data-t]'); if (!b) return; const k = +box.dataset.k;
    opt.teams[k] = b.dataset.t; saveOpt(); box.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  app.querySelectorAll('.ld-name').forEach((inp, k) => inp.oninput = () => { opt.names[k] = inp.value.trim(); saveOpt(); });
  $('go').onclick = start;
  if (saved) { $('cont').onclick = () => { G = saved; hub(); }; $('fresh').onclick = () => { try { localStorage.removeItem(STORE); } catch (e) {} setup(); }; }
}
function start() {
  const n = opt.players;
  const pl = Array.from({ length: n }, (_, k) => ({ name: (opt.names[k] || '').trim() || (n > 1 ? `Athlete ${k + 1}` : 'You'), team: opt.teams[k] || SITE.teams[k].id, tokens: 0, you: true }));
  if (n > 1 && pl[0].team === pl[1].team) pl[1].team = SITE.teams.find(t => t.id !== pl[0].team).id;
  pl.forEach((p, k) => { p.skin = SKINS[(k * 2) % SKINS.length]; });
  const rv = SITE.rivals.map((r, k) => ({ name: r[0], about: r[1], col: r[2], skin: SKINS[(k + 1) % SKINS.length] }));
  G = { cfg: UI.getCfg(), pl, rv, done: {}, seen: new Set(), strength: opt.strength, entered: false };
  save(); entry();
}

/* ---------- the oath / the procession ---------- */
function entryScene() {
  if (GREEK) {
    return svg(vase(300) + `<g transform="translate(560 254)"><rect x="-60" y="-14" width="120" height="14" fill="${RF.fig}"/><rect x="-46" y="-28" width="92" height="14" fill="${RF.dk}"/></g>` +
      fig({ x: 560, y: 226, s: 2.3, greek: true, cls: 'zeus', face: -1, gearF: `<path d="M-4 12 l6 -8 -2 7 6 -2 -8 12 2 -7z" fill="#f2c94c" class="ld-bolt"/>`, gearB: `<path d="M-4 12 l6 -8 -2 7 6 -2 -8 12 2 -7z" fill="#f2c94c" class="ld-bolt"/>`,
        head: `<path d="M-2 -36 q6 10 14 0 q-2 8 -7 9 q-5 -1 -7 -9z" fill="${RF.line}"/><path d="M-5 -50 q9 -10 19 -2" fill="none" stroke="#7d9a4a" stroke-width="3" stroke-dasharray="3 1.5"/>` }) +
      `<g transform="translate(380 254)"><rect x="-34" y="-40" width="68" height="40" fill="${RF.fig}"/><path d="M-38 -40 h76 v-6 h-76z" fill="${RF.dk}"/><path d="M-30 -10 h60" stroke="${RF.line}" stroke-width="2"/>
        <g class="ld-flame"><path d="M-16 -46 q-6 -22 6 -34 q-2 14 8 18 q2 -14 10 -22 q4 18 -2 38z" fill="#f2a03a"/><path d="M-6 -46 q-2 -12 6 -18 q2 10 6 14 q-2 4 -4 4z" fill="#ffe08a"/></g></g>` +
      fig({ x: 200, y: 278, s: 1.9, greek: true, cls: 'oath', band: team(G.pl[0].team).col, cloth: RF.line }) +
      `<text x="560" y="62" class="ld-svgcap" fill="${RF.pale}" text-anchor="middle">ΖΕΥΣ ΟΡΚΙΟΣ</text>`, 300, 'gk');
  }
  /* Rome: the procession through the Forum to the Circus */
  const id = nid('pp');
  let marchers = '';
  const kinds = [{ cloth: '#7a2a8a', tunic: true, head: '' }, { cloth: '#c8352b', tunic: true, gearF: `<path d="M0 12 l26 -30" stroke="#d9a441" stroke-width="3"/><path d="M24 -20 l8 -6 -2 9z" fill="#d9a441"/>` },
    { cloth: '#f1ece0', tunic: true }, { cloth: '#2f6fd0', tunic: true }, { cloth: '#e0a020', tunic: true, gearF: `<path d="M0 12 v-34" stroke="#5a3a1a" stroke-width="2"/><path d="M0 -22 h16 v12 h-16z" fill="#b8352b"/><text x="8" y="-13" font-size="7" text-anchor="middle" fill="#fff" font-family="serif">SPQR</text>` }];
  for (let i = 0; i < 7; i++) { const k = kinds[i % kinds.length]; marchers += fig(Object.assign({ x: 70 + i * 100, y: 270, s: 1.35, skin: SKINS[i % 5], cls: 'run walk', belt: '#5a3a1a' }, k)); }
  return svg(sky(id, '#7cc4f2', '#fff3d6') +
    `<g opacity=".95"><path d="M0 200 V110 h800 v90z" fill="#e9dcc0"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${20 + i * 56}" y="112" width="14" height="88" fill="#f7f1e2" stroke="#d6c9a8"/>`).join('')}<path d="M0 110 h800 v-14 h-800z" fill="#efe4c8"/><path d="M0 96 L400 60 L800 96z" fill="#c8552b" opacity=".85"/></g>` +
    `<g transform="translate(0 0)">${[120, 330, 560, 720].map(x => `<path d="M${x} 110 v-50 l30 9 -30 9" fill="${pick(['#d0392b', '#2f6fd0', '#2f9a46', '#e0a020'])}" stroke="#5a3a1a" stroke-width="1.4"/>`).join('')}</g>` +
    `<rect x="0" y="200" width="800" height="100" fill="#d8c8a6"/><path d="M0 214 H800" stroke="#c2b08a" stroke-width="2"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 50} 214 l-12 86" stroke="#c2b08a" stroke-width="1.5"/>`).join('')}` +
    `<g class="ld-march">${marchers}<g transform="translate(450 272)"><rect x="-44" y="-40" width="88" height="30" rx="4" fill="#d9a441" stroke="#8a5a12" stroke-width="2"/><circle cx="-28" cy="-8" r="9" fill="#6a4a2a" stroke="#3a2414" stroke-width="2" class="ld-wheel"/><circle cx="28" cy="-8" r="9" fill="#6a4a2a" stroke="#3a2414" stroke-width="2" class="ld-wheel"/>
      <g transform="translate(0 -40)"><path d="M-10 0 v-40 h20 v40z" fill="#f2e9d8"/><circle cx="0" cy="-48" r="9" fill="#f2e9d8"/><path d="M-12 -54 q12 -10 24 0" fill="none" stroke="#4f8a32" stroke-width="3"/><path d="M10 -36 l14 -10" stroke="#e0b040" stroke-width="3"/></g></g></g>` +
    `<text x="400" y="40" class="ld-svgcap" fill="#8e2f20" text-anchor="middle">CAPITOLIUM · FORUM · CIRCUS MAXIMUS</text>`, 300, 'rm');
}
function entry() {
  stopAll(); topbar(G.cfg);
  const per = G.pl.length > 1 ? 2 : 3, order = [];
  for (let i = 0; i < per; i++) G.pl.forEach((p, k) => order.push(k));
  frame({ nat: SITE.entry.nat, en: SITE.entry.en, icon: SITE.entry.icon, at: SITE.place }, entryScene(), false);
  readyCard(SITE.entry, null, () => {
    let n = 0;
    const next = () => {
      if (n >= order.length) { G.entered = true; save(); $('qa').innerHTML = `<div class="ld-done"><p>${E(GREEK ? 'You have sworn the oath. The Games can begin!' : 'The procession reaches the Circus Maximus. Let the Games begin!')}</p>${G.pl.map(p => `<p><b>${E(p.name)}</b>: ${SITE.token.icon.repeat(p.tokens) || 'no tokens'} (${p.tokens} ${E(SITE.token.name)})</p>`).join('')}<button class="btn primary big" id="ok">To the map ▶</button></div>`; $('ok').onclick = hub; $('ok').focus(); return; }
      const p = order[n++];
      ask($('qa'), getQ('any'), { p, auto: true, autoMs: 900, autoBad: 2200, onAnswer: ok => { if (ok) { G.pl[p].tokens++; hudTokens(); flyToken(); } }, done: next });
    };
    next();
  });
  hudTokens();
}
function flyToken() {
  const st = $('stage'); if (!st) return;
  const s = document.createElement('div'); s.className = 'ld-flytoken'; s.textContent = SITE.token.icon; st.appendChild(s); setTimeout(() => s.remove(), 1300);
}

/* ---------- the map ---------- */
function hub() {
  stopAll(); topbar(G.cfg);
  const doneN = EVENTS.filter(e => !e.finale && G.done[e.id]).length, finaleOpen = doneN >= SITE.finaleAfter || Object.keys(G.done).length >= EVENTS.length - 1;
  const finaleDone = EVENTS.some(e => e.finale && G.done[e.id]);
  const pts = standings();
  const pin = e => {
    const d = G.done[e.id], locked = e.finale && !finaleOpen;
    const wonBy = d ? d.places.map((pl, k) => pl === 1 && k < G.pl.length ? k : -1).filter(k => k >= 0) : [];
    return `<button class="ld-pin${d ? ' done' : ''}${locked ? ' locked' : ''}${e.finale ? ' finale' : ''}" data-e="${e.id}" style="left:${e.pin[0]}%;top:${e.pin[1]}%" ${locked ? 'aria-disabled="true"' : ''}>
      <span class="ld-pinic">${locked ? '🔒' : e.icon}</span><span class="ld-pinlab"><b>${E(e.en)}</b><i>${E(e.nat)}</i>${d ? `<em>${wonBy.length ? wreathSmall() + ' ' + E(wonBy.map(k => G.pl[k].name).join(', ')) : 'Done: ' + d.places.slice(0, G.pl.length).map(ordinal).join(', ')}</em>` : locked ? `<em>Opens after ${SITE.finaleAfter} events</em>` : ''}</span></button>`;
  };
  app.innerHTML = `<section class="ld-hub">
    <div class="ld-board">${G.pl.map(p => `<div class="ld-ath" style="--c:${team(p.team).col}"><i></i><b>${E(p.name)}</b><span>${E(team(p.team).name)}</span><span title="${E(SITE.token.name)}">${SITE.token.icon} ${p.tokens}</span><span>${wreathSmall()} ${pts.find(x => x.a === p).wins}</span><span><b>${pts.find(x => x.a === p).pts}</b> pts</span></div>`).join('')}
      <button class="btn sm" id="tbl">Leader board</button></div>
    <div class="ld-map">${GREEK ? mapOlympia() : mapRome()}${EVENTS.map(pin).join('')}
      <div class="ld-maptitle">${E(GREEK ? 'ΟΛΥΜΠΙΑ' : 'ROMA')}</div></div>
    <p class="ld-hint">${doneN === 0 ? 'Choose an event on the map. Do them in any order.' : finaleOpen && !finaleDone ? `The ${E(EVENTS.find(e => e.finale).en.toLowerCase())} is open: the grand finale!` : 'Choose your next event.'}</p>
    <div class="row" style="justify-content:center">${Object.keys(G.done).length ? `<button class="btn primary" id="close">${E(GREEK ? 'The closing ceremony' : 'The prize-giving')} 🏆</button>` : ''}<button class="btn" id="new">Start new Games</button></div></section>`;
  app.querySelectorAll('.ld-pin').forEach(b => b.onclick = () => { if (b.classList.contains('locked')) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; } runEvent(EV(b.dataset.e)); });
  const c = $('close'); if (c) c.onclick = ceremony;
  $('new').onclick = () => { $('new').textContent = 'Sure? Click again'; $('new').onclick = () => { try { localStorage.removeItem(STORE); } catch (e) {} G = null; setup(); }; };
  $('tbl').onclick = () => overlay(`<h2>Leader board</h2>${boardTable()}<div class="row end"><button class="btn primary" data-close>Close</button></div>`);
}
const ordinal = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
const POINTS = [5, 3, 2, 1, 0];
function standings() {
  return everyone().map((a, k) => {
    let pts = 0, wins = 0; Object.values(G.done).forEach(d => { const p = d.places[k]; pts += POINTS[p - 1] || 0; if (p === 1) wins++; });
    return { a, k, pts, wins };
  }).sort((x, y) => y.pts - x.pts || y.wins - x.wins);
}
function boardTable() {
  const list = standings();
  return `<table class="ld-table"><tr><th></th><th>Athlete</th>${EVENTS.map(e => `<th title="${E(e.en)}">${e.icon}</th>`).join('')}<th>Points</th></tr>
    ${list.map((r, i) => `<tr class="${r.a.you ? 'you' : ''}"><td>${['🥇', '🥈', '🥉'][i] || i + 1}</td><td><i class="ld-dot" style="--c:${r.a.you ? team(r.a.team).col : r.a.col}"></i>${E(r.a.name)}</td>${EVENTS.map(e => { const d = G.done[e.id]; const p = d && d.places[r.k]; return `<td>${p ? (p === 1 ? '🌿' : p) : '·'}</td>`; }).join('')}<td><b>${r.pts}</b></td></tr>`).join('')}</table>
    <p class="muted small">Points for each event: 1st 5, 2nd 3, 3rd 2, 4th 1. 🌿 is a win.</p>`;
}
function overlay(html) {
  const ov = document.createElement('div'); ov.className = 'overlay'; ov.innerHTML = `<div class="card ld-card">${html}</div>`;
  document.body.appendChild(ov); ov.onclick = e => { if (e.target === ov || e.target.closest('[data-close]')) ov.remove(); };
  const b = ov.querySelector('[data-close]'); if (b) b.focus();
  return ov;
}

/* ---------- the frame for every event ---------- */
function frame(ev, scene, quit) {
  app.innerHTML = `<section class="ld-ev ${GREEK ? 'gk' : 'rm'}">
    <header class="ld-evhead"><span class="ld-evic" aria-hidden="true">${ev.icon}</span><div class="ld-evt"><h2><span class="ld-nat">${E(ev.nat)}</span> <span>${E(ev.en)}</span></h2><div class="ld-at">${E(ev.at ? (ev.at[0].toUpperCase() + ev.at.slice(1)) : '')}</div></div><div class="ld-hud" id="hud"></div></header>
    <div class="ld-stage" id="stage">${scene}</div>
    <div class="ld-q" id="qa"></div>
    ${quit === false ? '' : '<div class="row"><button class="btn sm ld-quit" id="quit">← Leave this event</button></div>'}</section>`;
  const q = $('quit'); if (q) q.onclick = () => { q.textContent = 'Leave without a result? Click again'; q.onclick = hub; };
}
function hud(html) { const h = $('hud'); if (h) h.innerHTML = html; }
function hudTokens() { const h = $('hud'); if (h && !h.dataset.own) h.innerHTML = G.pl.map(p => `<span class="ld-tok" style="--c:${team(p.team).col}"><i></i>${E(p.name)} ${SITE.token.icon} ${p.tokens}</span>`).join(''); }
function readyCard(ev, p, go) {
  const pl = p == null ? null : G.pl[p];
  $('qa').innerHTML = `<div class="ld-ready"><p class="ld-about">${E(ev.about)}</p><p class="ld-how"><b>How to play:</b> ${E(ev.how)}</p>
    ${pl && G.pl.length > 1 ? `<p class="ld-turn" style="--c:${team(pl.team).col}"><i></i><b>${E(pl.name)}</b>, you are up!</p>` : ''}
    <button class="btn primary big" id="ldGo">Ready? Go! ▶</button></div>`;
  $('ldGo').focus(); $('ldGo').onclick = go;
}
function bigText(txt, cls) {
  const st = $('stage'); if (!st) return;
  const d = document.createElement('div'); d.className = 'ld-big ' + (cls || ''); d.textContent = txt; st.appendChild(d); setTimeout(() => d.remove(), 1600);
}
function countdown(go) {
  const seq = ['3', '2', '1', GREEK ? 'Ἀπίτε!' : 'Ite!'];
  let i = 0; const step = () => { if (i < seq.length) { bigText(seq[i], i === 3 ? 'go' : ''); i++; later(step, i === 4 ? 400 : 650); } else go(); };
  if (CALM) return go(); step();
}

/* ---------- running an event ---------- */
function rivalScores(ev) {
  const k = STRENGTH[G.strength] || 1;
  return ev.rival.map(([lo, hi]) => { const v = rand(lo, hi); return r1(ev.low ? v * k : v / k); });
}
function runEvent(ev) {
  stopAll(); topbar(G.cfg);
  G.cur = { ev: ev.id, sc: [], turn: 0, rv: ev.rival ? rivalScores(ev) : null };
  if (ev.mech === 'duel' || ev.mech === 'chariot') return MECH[ev.mech](ev, places => finishEvent(ev, places));
  const turn = () => {
    if (G.cur.turn >= G.pl.length) {
      const all = G.cur.sc.concat(G.cur.rv);
      return finishEvent(ev, placesFrom(all, ev.low), all);
    }
    MECH[ev.mech](ev, G.cur.turn, score => { G.cur.sc[G.cur.turn] = r1(score); G.cur.turn++; turn(); });
  };
  turn();
}
function placesFrom(scores, low) {
  return scores.map(s => 1 + scores.filter(t => low ? t < s : t > s).length);
}
/* fill the rivals' places round the players' fixed places */
function fillRivals(fixed, rivFixed) {
  rivFixed = rivFixed || {};
  const used = new Set(fixed.concat(Object.values(rivFixed)));
  const free = shuffle([1, 2, 3, 4, 5].filter(p => !used.has(p)));
  return fixed.concat(G.rv.map((r, k) => rivFixed[k] != null ? rivFixed[k] : free.shift()));
}
function finishEvent(ev, places, scores) {
  stopAll();
  G.done[ev.id] = { places, scores: scores || null };
  save();
  results(ev);
}
function results(ev) {
  topbar(G.cfg);
  const d = G.done[ev.id], all = everyone();
  const order = all.map((a, k) => ({ a, k, p: d.places[k], s: d.scores ? d.scores[k] : null })).sort((x, y) => x.p - y.p);
  const colOf = a => a.you ? team(a.team).col : a.col;
  const top3 = [order[1], order[0], order[2]].filter(Boolean);
  const winners = order.filter(o => o.p === 1 && o.a.you);
  const podium = `<svg class="ld-podium" viewBox="0 -60 420 290" aria-hidden="true">
    ${top3.map(o => { const x = o.p === 1 ? 210 : o.p === 2 ? 80 : 340, h = o.p === 1 ? 90 : o.p === 2 ? 62 : 44, top = 200 - h;
      return `<rect x="${x - 60}" y="${top}" width="120" height="${h}" fill="${o.p === 1 ? '#e8c35a' : o.p === 2 ? '#d6d9de' : '#d99a5a'}" stroke="#6a4a1a" stroke-width="2"/><text x="${x}" y="${top + 34}" text-anchor="middle" class="ld-podnum">${o.p}</text>` +
        fig({ x, y: top, s: 1.25, greek: GREEK, skin: o.a.skin, band: colOf(o.a), cloth: GREEK ? RF.line : colOf(o.a), tunic: !GREEK, cls: o.p === 1 ? 'victor' : 'stand', head: o.p === 1 ? `<g transform="translate(-14 -64) scale(.36)">${wreath().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>` : '' }) +
        `<text x="${x}" y="${222}" text-anchor="middle" class="ld-podname">${E(o.a.name)}</text>`; }).join('')}
  </svg>`;
  const unit = ev.unit === '%' ? '% applause' : ev.unit ? ' ' + ev.unit : '';
  app.innerHTML = `<section class="panel ld-results ${GREEK ? 'gk' : 'rm'}"><h2>${ev.icon} ${E(ev.en)}: the results</h2>
    ${winners.length ? `<div class="ld-crowned">${wreath({ cls: 'big' })}<p class="ld-herald">${E(SITE.win)} ${E(winners.map(w => w.a.name).join(' and '))} ${winners.length > 1 ? 'win' : winners[0].a.name === 'You' ? 'win' : 'wins'} the ${E(SITE.crown)}!</p></div>` : ''}
    ${podium}
    <table class="ld-table"><tr><th>Place</th><th>Athlete</th>${d.scores ? '<th>Result</th>' : ''}</tr>
    ${order.map(o => `<tr class="${o.a.you ? 'you' : ''}"><td>${['🥇', '🥈', '🥉'][o.p - 1] || o.p}</td><td><i class="ld-dot" style="--c:${colOf(o.a)}"></i>${E(o.a.name)}${o.a.you ? '' : ` <span class="muted small">(${E(o.a.about || '')})</span>`}</td>${d.scores ? `<td>${o.s}${E(unit)}</td>` : ''}</tr>`).join('')}</table>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="back">Back to ${E(SITE.place)} ▶</button><button class="btn" id="again">Try this event again</button></div></section>`;
  if (winners.length) { UI.confetti(); }
  $('back').onclick = () => { const all2 = EVENTS.every(e => G.done[e.id]); if (all2) ceremony(); else hub(); };
  $('again').onclick = () => runEvent(ev);
}

/* =====================================================================
   THE EVENTS
   ===================================================================== */
const MECH = {};
const meCol = p => team(G.pl[p].team).col;
const lanePeople = p => [{ name: G.pl[p].name, col: meCol(p), skin: G.pl[p].skin, you: true }].concat(G.rv.map(r => ({ name: r.name, col: r.col, skin: r.skin })));

/* ----- RACE: the sprint / the foot race ----- */
MECH.race = (ev, p, done) => {
  const N = 8, X0 = 110, X1 = 730, people = lanePeople(p);
  const laneY = k => 128 + k * 46;
  let scene;
  if (GREEK) {
    scene = vase(330) + people.map((a, k) => `<path d="M30 ${laneY(k) + 2} H790" stroke="${RF.dk}" stroke-width="2" opacity=".7"/>`).join('') +
      `<g transform="translate(${X1 + 14} 0)"><rect x="-5" y="90" width="10" height="230" fill="${RF.fig}"/><path d="M-10 90 h20 v-8 h-20z" fill="${RF.pale}"/></g><path d="M${X0 - 14} 96 V312" stroke="${RF.pale}" stroke-width="5" stroke-dasharray="10 6"/>` +
      `<text x="400" y="60" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΣΤΑΔΙΟΝ</text>`;
  } else {
    const id = nid('cs');
    scene = sky(id, '#7cc4f2', '#fff0d0') + `<rect y="300" width="800" height="30" fill="#e8c88c"/><path d="M0 40 H800 V96 H0Z" fill="#d9c39a"/>` + crowd(6, 50, 800, 4) + `<path d="M0 94 H800 V104 H0Z" fill="#b8352b"/>` +
      sand(104, 226) + `<rect x="120" y="96" width="560" height="10" fill="#c9b18a"/><path d="M380 98 l8 -70 8 70z" fill="#efe4c8" stroke="#8a6a3a" stroke-width="1.5"/>` +
      people.map((a, k) => `<path d="M20 ${laneY(k) + 2} H790" stroke="#fff" stroke-width="2.5" opacity=".75"/>`).join('') +
      `<path d="M${X1 + 14} 104 V330" stroke="#fff" stroke-width="6"/><path d="M${X0 - 14} 104 V330" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>`;
  }
  scene += people.map((a, k) => `<g id="ln${k}" class="ld-lane">${fig({ x: X0, y: laneY(k), s: .82, greek: GREEK, skin: a.skin, band: a.col, cloth: GREEK ? RF.line : a.col, tunic: !GREEK, belt: '#5a3a1a', cls: 'run' + (a.you ? ' me' : '') })}
    <text x="${GREEK ? 30 : 26}" y="${laneY(k) - 12}" class="ld-lanename" fill="${GREEK ? RF.pale : '#3a2414'}">${E(a.you ? (G.pl.length > 1 ? a.name : 'You') : a.name.split(' ')[0])}</text></g>`).join('');
  frame(ev, svg(scene, 330, GREEK ? 'gk' : 'rm'));
  hud(`<span class="ld-clock" id="clk">0.0 s</span><span>${N} strides to the line</span>`); $('hud').dataset.own = 1;
  const movers = people.map((a, k) => app.querySelector(`#ln${k} .mv`));
  movers.forEach(m => m.parentNode.classList.remove('run'));
  readyCard(ev, p, () => {
    $('qa').innerHTML = '';
    countdown(() => {
      app.querySelectorAll('.ld-lane .ld-fig').forEach(f => f.classList.add('run'));
      const t0 = performance.now(); let right = 0, over = false;
      const times = G.cur.rv;
      const tick = () => {
        if (over || !$('clk')) return;
        const t = (performance.now() - t0) / 1000; $('clk').textContent = t.toFixed(1) + ' s';
        times.forEach((T, k) => { const pr = Math.min(1, t / T); movers[k + 1].style.transform = `translateX(${(pr * (X1 - X0)).toFixed(1)}px)`; if (pr >= 1) movers[k + 1].parentNode.parentNode.classList.remove('run'); });
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      const nextQ = () => ask($('qa'), getQ(ev.kind), { p, auto: true, autoMs: 250, autoBad: 1500,
        onAnswer: ok => {
          const me = movers[0];
          if (ok) { right++; me.style.transform = `translateX(${(right / N * (X1 - X0)).toFixed(1)}px)`; }
          else { const f = me.parentNode.parentNode; f.classList.add('stumble'); later(() => f.classList.remove('stumble'), 900); }
        },
        done: () => {
          if (right < N) return nextQ();
          over = true; const t = r1((performance.now() - t0) / 1000);
          const f = movers[0].parentNode.parentNode; f.classList.remove('run'); f.classList.add('cheer');
          const beat = times.filter(T => T > t).length;
          bigText(t.toFixed(1) + ' s', 'gold');
          $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">You crossed the line in <b>${t.toFixed(1)} seconds</b>${beat === times.length ? ': first!' : '.'}</p><button class="btn primary big" id="ok">See the results ▶</button></div>`;
          $('ok').focus(); $('ok').onclick = () => done(t);
        } });
      nextQ();
    });
  });
};

/* ----- BURST: the long jump / the Troy Game ----- */
MECH.burst = (ev, p, done) => {
  const SECS = 25, jump = ev.skin === 'jump';
  let scene, PX = 30, BOARD = 380;
  const marks = G.cur.rv.map((v, k) => ({ v, name: G.rv[k].name.split(' ')[0], col: G.rv[k].col }));
  if (jump) {
    scene = vase(300) + `<path d="M20 250 H${BOARD}" stroke="${RF.fig}" stroke-width="4"/><rect x="${BOARD}" y="246" width="400" height="12" fill="${RF.dk}"/><rect x="${BOARD - 8}" y="244" width="8" height="8" fill="${RF.pale}"/>` +
      Array.from({ length: 13 }, (_, m) => `<path d="M${BOARD + m * PX} 258 v${m % 2 ? 6 : 12}" stroke="${RF.pale}" stroke-width="2"/>${m % 2 === 0 && m ? `<text x="${BOARD + m * PX}" y="${266 + 10}" text-anchor="middle" class="ld-tick" fill="${RF.pale}">${m}</text>` : ''}`).join('') +
      marks.map((m, j) => `<g transform="translate(${BOARD + m.v * PX} 246)"><path d="M0 0 v-${34 + j * 18}" stroke="${RF.pale}" stroke-width="2"/><path d="M0 -${34 + j * 18} l16 5 -16 5z" fill="${m.col}"/><text x="2" y="-${40 + j * 18}" class="ld-tick" fill="${RF.pale}">${E(m.name)}</text></g>`).join('') +
      `<g transform="translate(140 120)"><path d="M0 60 l4 -40 h10 l4 40" fill="${RF.fig}"/><path d="M9 22 q-12 -30 -6 -60 M9 22 q12 -30 6 -60" stroke="${RF.fig}" stroke-width="3" fill="none"/><circle cx="9" cy="14" r="5" fill="${RF.fig}"/></g>` +
      `<text x="400" y="60" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΑΛΜΑ</text>` +
      `<g id="jumper">${fig({ x: 50, y: 250, s: 1.05, greek: true, band: meCol(p), cloth: RF.line, cls: 'me', gearF: '<ellipse cx="0" cy="15" rx="5" ry="3.6" fill="#8a8a8a"/>', gearB: '<ellipse cx="0" cy="15" rx="5" ry="3.6" fill="#6a6a6a"/>' })}</g>`;
  } else {
    const id = nid('tr');
    scene = romanStands(id) + sand(132, 168) + `<g class="ld-scroll"><path d="M0 246 H1600" stroke="#c9a060" stroke-width="2" stroke-dasharray="30 40"/>${Array.from({ length: 20 }, (_, i) => `<circle cx="${i * 80 + 20}" cy="${200 + (i % 3) * 30}" r="2" fill="#c9a060"/>`).join('')}</g>` +
      `<g id="hurdle" transform="translate(900 0)"><g class="hd"><rect x="-4" y="214" width="6" height="40" fill="#8a5a2b"/><rect x="50" y="214" width="6" height="40" fill="#8a5a2b"/><rect x="-6" y="214" width="64" height="8" fill="${pick(['#d0392b', '#2f6fd0', '#f1ece0'])}" stroke="#5a3a1a"/><rect x="-6" y="230" width="64" height="6" fill="#f1ece0" stroke="#5a3a1a"/></g></g>` +
      `<g id="rider" transform="translate(0 0)"><g class="rd">${horse({ x: 230, y: 258, s: 1.25, col: '#f1ece0', mane: '#c9b18a', cls: 'gal', harness: meCol(p) })}${fig({ x: 228, y: 230, s: .95, skin: G.pl[p].skin, cloth: meCol(p), tunic: true, cls: 'sit', head: '<path d="M-5 -50 q9 -9 18 -1" fill="none" stroke="#4f8a32" stroke-width="2.6" stroke-dasharray="2.6 1.4"/>' })}</g></g>`;
  }
  frame(ev, svg(scene, 300, jump ? 'gk' : 'rm'));
  $('hud').dataset.own = 1;
  const show = (left, sc) => hud(`<span class="ld-clock">${left} s</span><span>${jump ? `<b>${sc.toFixed(1)}</b> m` : `<b>${sc}</b> pts`}</span>`);
  readyCard(ev, p, () => {
    $('qa').innerHTML = '';
    countdown(() => {
      let right = 0, wrong = 0, left = SECS, over = false;
      const score = () => jump ? Math.max(0, Math.min(12.5, right * .75 - wrong * .4)) : Math.max(0, right * 10 - wrong * 5);
      show(left, score());
      if (!jump) app.querySelector('.ld-scroll').classList.add('on');
      const timer = every(() => { left--; show(Math.max(0, left), score()); if (left <= 0 && !over) { over = true; clearInterval(timer); end(); } }, 1000);
      const nextQ = () => { if (over) return; ask($('qa'), getQ(ev.kind), { p, auto: true, autoMs: 200, autoBad: 1100,
        onAnswer: ok => {
          if (ok) right++; else wrong++;
          show(Math.max(0, left), score());
          if (jump) { const j = app.querySelector('#jumper .mv'); const f = j.parentNode; f.classList.add('run'); j.style.transform = `translateX(${Math.min(BOARD - 90, score() / 9 * (BOARD - 90)).toFixed(0)}px)`; later(() => f.classList.remove('run'), 500); }
          else hurdle(ok);
        },
        done: nextQ }); };
      nextQ();
      const end = () => {
        keyH = null;
        const fin = score();
        $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">Time!</p></div>`;
        if (jump) {
          const j = app.querySelector('#jumper .mv'), f = j.parentNode;
          f.classList.add('run'); j.style.transition = 'transform .6s linear'; j.style.transform = `translateX(${BOARD - 56}px)`;
          later(() => {
            f.classList.remove('run'); f.classList.add('tuck'); const x0 = BOARD - 56, dist = Math.min(12.2, fin) * PX + 6;
            tween(900, t => { const y = -4 * 90 * t * (1 - t) * Math.max(.5, Math.min(1, fin / 6)); j.style.transform = `translate(${(x0 + dist * t).toFixed(1)}px, ${y.toFixed(1)}px)`; }, () => {
              f.classList.remove('tuck'); f.classList.add('land');
              bigText(fin.toFixed(1) + ' m', 'gold'); fireworks();
              finishBtn();
            });
          }, 650);
        } else { bigText(fin + ' pts', 'gold'); app.querySelector('.ld-scroll').classList.remove('on'); finishBtn(); }
        function finishBtn() { $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">${jump ? `You jumped <b>${fin.toFixed(1)} metres</b>.` : `Your ride scored <b>${fin} points</b>.`}</p><button class="btn primary big" id="ok">See the results ▶</button></div>`; $('ok').focus(); $('ok').onclick = () => done(fin); }
      };
    });
  });
  function hurdle(ok) {
    const h = app.querySelector('#hurdle'), rd = app.querySelector('#rider .rd'), hd = h.querySelector('.hd');
    hd.classList.remove('fall'); h.setAttribute('transform', 'translate(900 0)');
    tween(520, t => h.setAttribute('transform', `translate(${(900 - t * 690).toFixed(1)} 0)`), () => {
      if (ok) { rd.classList.remove('leap'); void rd.getBBox(); rd.classList.add('leap'); }
      else { hd.classList.add('fall'); rd.classList.add('stumble'); later(() => rd.classList.remove('stumble'), 600); }
      tween(380, t => h.setAttribute('transform', `translate(${(210 - t * 330).toFixed(1)} 0)`));
    });
  }
};

/* ----- THROW: the discus ----- */
MECH.throw = (ev, p, done) => {
  const X0 = 150, PXM = 15.5, GY = 246;
  const marks = G.cur.rv.map((v, k) => ({ v, name: G.rv[k].name.split(' ')[0], col: G.rv[k].col }));
  const scene = vase(300) + `<path d="M20 ${GY} H790" stroke="${RF.fig}" stroke-width="3"/><rect x="60" y="${GY - 6}" width="60" height="6" fill="${RF.pale}"/>` +
    Array.from({ length: 9 }, (_, i) => `<path d="M${X0 + i * 5 * PXM} ${GY} v10" stroke="${RF.pale}" stroke-width="2"/><text x="${X0 + i * 5 * PXM}" y="${GY + 24}" text-anchor="middle" class="ld-tick" fill="${RF.pale}">${i * 5} m</text>`).join('') +
    marks.map((m, j) => `<g transform="translate(${X0 + m.v * PXM} ${GY})"><path d="M0 0 v-${40 + j * 18}" stroke="${RF.pale}" stroke-width="2" stroke-dasharray="4 3"/><path d="M0 -${40 + j * 18} l14 5 -14 5z" fill="${m.col}"/><text x="2" y="-${46 + j * 18}" class="ld-tick" fill="${RF.pale}">${E(m.name)}</text></g>`).join('') +
    `<g id="mymarks"></g><text x="430" y="62" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΔΙΣΚΟΣ</text>` +
    fig({ x: 92, y: GY - 6, s: 1.3, greek: true, band: meCol(p), cloth: RF.line, cls: 'me hold', gearF: '<circle cx="0" cy="15" r="7" fill="#b9b2a0" stroke="#6a6a6a" stroke-width="1.5" class="ld-disc"/>' }) +
    `<g id="disc" style="display:none"><ellipse cx="0" cy="0" rx="8" ry="4" fill="#cfc8b4" stroke="#6a6a6a" stroke-width="1.5"/></g>`;
  frame(ev, svg(scene, 300, 'gk')); $('hud').dataset.own = 1;
  const best = []; let k = 0;
  const showHud = () => hud(`<span>Throw <b>${Math.min(3, k + 1)}</b> / 3</span><span>Best <b>${best.length ? Math.max(...best).toFixed(1) : '0.0'}</b> m</span>`);
  showHud();
  readyCard(ev, p, () => {
    const nextQ = () => {
      if (k >= 3) { const b = Math.max(0, ...best); $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">Your best throw: <b>${b.toFixed(1)} metres</b>.</p><button class="btn primary big" id="ok">See the results ▶</button></div>`; $('ok').focus(); $('ok').onclick = () => done(b); return; }
      showHud();
      ask($('qa'), getQ(ev.kind), { p, next: k < 2 ? 'Next throw' : 'Finish',
        onAnswer: (ok, i, secs) => {
          const d = ok ? Math.max(10, Math.min(34, 35 - secs * 1.3) + rand(-1, 1)) : 0;
          best.push(r1(d)); k++;
          const thrower = app.querySelector('.ld-fig.me');
          thrower.classList.add('spin');
          later(() => {
            thrower.classList.remove('spin'); thrower.classList.add('release');
            const disc = app.querySelector('#disc'); disc.style.display = '';
            const x0 = 110, y0 = GY - 60, x1 = ok ? X0 + d * PXM : 130, h = ok ? 120 : 20;
            tween(ok ? 1100 : 500, t => { const x = x0 + (x1 - x0) * t, y = y0 + (GY - 4 - y0) * t - 4 * h * t * (1 - t); disc.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 720).toFixed(0)})`); }, () => {
              disc.style.display = 'none';
              app.querySelector('#mymarks').insertAdjacentHTML('beforeend', ok ? `<g transform="translate(${x1} ${GY})" class="ld-pop"><circle r="5" fill="${meCol(p)}" stroke="#fff" stroke-width="1.5"/><text y="-12" text-anchor="middle" class="ld-tick" fill="#fff">${d.toFixed(1)}</text></g>` : '');
              bigText(ok ? d.toFixed(1) + ' m' : 'Foul!', ok ? 'gold' : 'bad');
              later(() => thrower.classList.remove('release'), 400);
              showHud();
            });
          }, CALM ? 0 : 650);
        },
        done: nextQ });
    };
    nextQ();
  });
};

/* ----- TARGETS: the javelin ----- */
MECH.targets = (ev, p, done) => {
  const GY = 252, TX = [330, 460, 590, 715], TY = [170, 146, 176, 150];
  const target = k => `<g transform="translate(${TX[k]} ${TY[k]})"><g class="ld-target" data-t="${k}"><path d="M-2 26 L-2 ${GY - TY[k]} M2 26 L2 ${GY - TY[k]}" stroke="${RF.fig}" stroke-width="3"/>
    <circle r="30" fill="${RF.pale}"/><circle r="22" fill="${RF.bg}"/><circle r="14" fill="${RF.fig}"/><circle r="6" fill="#f2c94c"/>
    <text y="-38" text-anchor="middle" class="ld-tnum" fill="#f2c94c">${k + 1}</text><text y="${GY - TY[k] + 22}" text-anchor="middle" class="ld-tlab" fill="${RF.pale}" id="tl${k}"></text></g></g>`;
  const scene = vase(300) + `<path d="M20 ${GY} H790" stroke="${RF.fig}" stroke-width="3"/>` + [0, 1, 2, 3].map(target).join('') +
    `<text x="140" y="62" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΑΚΩΝ</text>` +
    fig({ x: 90, y: GY, s: 1.3, greek: true, band: meCol(p), cloth: RF.line, cls: 'me jav', gearF: `<path d="M0 14 L-4 -40 M0 14 L4 60" stroke="#e8d8b0" stroke-width="2.4" class="ld-javin"/>` }) +
    `<g id="jav" style="display:none"><path d="M-34 0 H34" stroke="#e8d8b0" stroke-width="3"/><path d="M34 0 l-8 -3 v6z" fill="#cfcfcf"/></g><g id="stuck"></g>`;
  frame(ev, svg(scene, 300, 'gk')); $('hud').dataset.own = 1;
  let k = 0, total = 0;
  const showHud = () => hud(`<span>Throw <b>${Math.min(5, k + 1)}</b> / 5</span><span><b>${total}</b> pts</span>`);
  showHud();
  readyCard(ev, p, () => {
    const nextQ = () => {
      if (k >= 5) { $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">You scored <b>${total} points</b>.</p><button class="btn primary big" id="ok">See the results ▶</button></div>`; $('ok').focus(); $('ok').onclick = () => done(total); return; }
      showHud(); app.querySelector('#stuck').innerHTML = '';
      const q = getQ(ev.kind);
      app.querySelectorAll('.ld-target').forEach((t, j) => { t.style.display = j < q.options.length ? '' : 'none'; t.classList.remove('hit', 'miss', 'glow'); const lab = q.options[j] || ''; app.querySelector('#tl' + j).innerHTML = E(lab.length > 16 ? lab.slice(0, 15) + '…' : lab); });
      const H = ask($('qa'), q, { p, auto: true, autoMs: 1500, autoBad: 2600,
        onAnswer: (ok, i, secs) => {
          k++; const pts = ok ? 10 + Math.max(0, Math.round(10 - secs)) : 0; total += pts;
          const thrower = app.querySelector('.ld-fig.me'); thrower.classList.add('release');
          const ri = q.options.indexOf(q.answer), ti = i < 0 ? ri : i;
          const jav = app.querySelector('#jav'); jav.style.display = '';
          const x0 = 110, y0 = GY - 80, x1 = TX[ti] - (ok ? 0 : 18), y1 = TY[ti] + (ok ? 0 : 20), h = 70;
          let px = x0, py = y0;
          if (i < 0) { jav.style.display = 'none'; app.querySelectorAll('.ld-target')[ri].classList.add('glow'); thrower.classList.remove('release'); return; }
          tween(700, t => { const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - 4 * h * t * (1 - t); const a = Math.atan2(y - py, x - px) * 180 / Math.PI; px = x; py = y; jav.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})`); }, () => {
            const T = app.querySelectorAll('.ld-target');
            jav.style.display = 'none';
            app.querySelector('#stuck').innerHTML = `<g transform="${jav.getAttribute('transform')}" class="${ok ? '' : 'ld-dropjav'}"><path d="M-34 0 H10" stroke="#e8d8b0" stroke-width="3"/></g>`;
            T[ti].classList.add(ok ? 'hit' : 'miss'); if (!ok) T[ri].classList.add('glow');
            bigText(ok ? `+${pts}` : 'Miss!', ok ? 'gold' : 'bad'); showHud();
            later(() => thrower.classList.remove('release'), 300);
          });
        },
        done: nextQ });
      app.querySelectorAll('.ld-target').forEach(t => t.onclick = () => H.choose(+t.dataset.t));
    };
    nextQ();
  });
};

/* ----- STAGE: the Roman play ----- */
MECH.stage = (ev, p, done) => {
  const LINES = 6, id = nid('th');
  const masks = ['#f4e4c4', '#f0d0a0'];
  const scene = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a2a"/><stop offset="1" stop-color="#6a2a3a"/></linearGradient></defs><rect width="800" height="300" fill="url(#${id})"/>
    <path d="M60 20 H740 V200 H60Z" fill="#e9dcc0"/>${[80, 180, 300, 500, 620, 720].map(x => `<rect x="${x - 9}" y="30" width="18" height="170" fill="#f7f1e2" stroke="#cfc0a0"/><rect x="${x - 13}" y="24" width="26" height="8" fill="#d9c9a4"/>`).join('')}
    <path d="M60 20 H740 V30 H60Z" fill="#c8a85a"/><rect x="350" y="70" width="100" height="130" rx="50" ry="50" fill="#5a3a2a"/><rect x="200" y="100" width="60" height="100" fill="#6a4a2a"/><rect x="540" y="100" width="60" height="100" fill="#6a4a2a"/>
    <path d="M0 200 H800 V226 H0Z" fill="#a8742a"/><path d="M0 200 H800" stroke="#7a521a" stroke-width="3"/>
    <g class="ld-curtL"><path d="M0 0 H120 Q100 120 120 300 H0Z" fill="#a8282a"/><path d="M30 0 V300 M70 0 Q60 150 72 300" stroke="#801a1e" stroke-width="5" fill="none"/></g>
    <g class="ld-curtR"><path d="M800 0 H680 Q700 120 680 300 H800Z" fill="#a8282a"/><path d="M770 0 V300 M730 0 Q740 150 728 300" stroke="#801a1e" stroke-width="5" fill="none"/></g>
    <g id="actor">${fig({ x: 310, y: 202, s: 1.5, skin: SKINS[1], cloth: '#e0a020', tunic: true, cls: 'stand',
      head: `<path d="M-6 -50 Q-2 -60 8 -58 Q16 -56 15 -48" fill="none" stroke="#6a3a1a" stroke-width="5" stroke-linecap="round"/><ellipse cx="8" cy="-44" rx="7.5" ry="9.5" fill="${masks[0]}" stroke="#8a6a3a" stroke-width="1"/>
        <path d="M3.5 -48 q2 -2 4 0 M9.5 -48 q2 -2 4 0" stroke="#2a1a0e" stroke-width="1.6" fill="none"/><path d="M3 -41 q5.5 7 11 0 q-5.5 2 -11 0z" fill="#2a1a0e" class="ld-mouth"/><path d="M3 -45 q1 1 2 0 M12 -45 q1 1 2 0" stroke="#e07a6a" stroke-width="1.4"/>` })}</g>
    <g id="bubble" style="display:none"><path d="M400 70 h300 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 h-250 l-26 22 4 -22 h-28 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14z" fill="#fffdf6" stroke="#3a2414" stroke-width="2"/><text x="550" y="112" text-anchor="middle" class="ld-bubble" id="btxt"></text></g>
    <rect x="0" y="226" width="800" height="74" fill="#2a1418"/>${crowd(6, 238, 800, 5, 'ld-aud')}
    <g transform="translate(760 40)"><rect x="-12" y="0" width="24" height="150" rx="12" fill="#2a1418" stroke="#e0a020" stroke-width="2"/><rect id="meter" x="-8" y="146" width="16" height="0" rx="8" fill="#f2c94c"/><text x="0" y="168" text-anchor="middle" class="ld-tick" fill="#f2c94c">PLAUSUS</text></g>
    <g id="claps"></g>`;
  frame(ev, svg(scene, 300, 'rm')); $('hud').dataset.own = 1;
  let k = 0, total = 0;
  const showHud = () => hud(`<span>Line <b>${Math.min(LINES, k + 1)}</b> / ${LINES}</span><span><b>${Math.round(total)}</b>% applause</span>`);
  const meter = () => { const m = app.querySelector('#meter'); const h = Math.min(142, total / 100 * 142); m.setAttribute('y', 146 - h); m.setAttribute('height', h); };
  showHud();
  readyCard(ev, p, () => {
    app.querySelector('.ld-scene').classList.add('open');
    const nextQ = () => {
      if (k >= LINES) { const s = Math.round(total); app.querySelector('#actor .ld-fig').classList.add('bow'); $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">The play is over: <b>${s}%</b> applause!</p><button class="btn primary big" id="ok">See the results ▶</button></div>`; $('ok').focus(); $('ok').onclick = () => done(s); return; }
      showHud();
      const q = getQ(ev.kind);
      const b = app.querySelector('#bubble'); b.style.display = ''; app.querySelector('#btxt').textContent = '…um… …er…?'; app.querySelector('#btxt').setAttribute('fill', '#3a2414');
      app.querySelector('#actor .ld-fig').classList.remove('bow'); app.querySelector('#actor .ld-fig').classList.add('puzzled');
      ask($('qa'), q, { p, auto: true, autoMs: 1300, autoBad: 2600,
        onAnswer: (ok, i, secs) => {
          k++; const t = app.querySelector('#btxt'); const said = i >= 0 ? q.options[i] : '…';
          t.textContent = said.length > 30 ? said.slice(0, 29) + '…' : said; t.setAttribute('fill', ok ? '#1f5a1f' : '#a8282a');
          const a = app.querySelector('#actor .ld-fig'); a.classList.remove('puzzled');
          if (ok) { total += 10 + Math.max(0, 6.67 * (1 - secs / 12)); a.classList.add('cheer'); later(() => a.classList.remove('cheer'), 1100); clap('👏'); clap('🌹'); clap('👏'); app.querySelector('.ld-aud').classList.add('jump'); later(() => { const c = app.querySelector('.ld-aud'); if (c) c.classList.remove('jump'); }, 1000); }
          else { total = Math.max(0, total - 3); clap('sss!', true); clap('sss!', true); }
          meter(); showHud();
        },
        done: nextQ });
    };
    nextQ();
  });
  function clap(t, bad) {
    const st = $('stage'); if (!st) return; const d = document.createElement('div'); d.className = 'ld-clap' + (bad ? ' bad' : ''); d.textContent = t;
    d.style.left = (10 + Math.random() * 80) + '%'; d.style.animationDelay = (Math.random() * .4) + 's'; st.appendChild(d); setTimeout(() => d.remove(), 1800);
  }
};

/* ----- DUEL: wrestling, boxing, gladiators ----- */
const GEAR = {
  murmillo: { head: `<path d="M-6 -36 Q-8 -56 6 -56 Q16 -54 15 -40 L14 -34 L-6 -34Z" fill="#c9ced6" stroke="#5a606a" stroke-width="1.2"/><path d="M2 -46 h12 M2 -42 h12" stroke="#5a606a" stroke-width="1"/><path d="M-6 -56 Q4 -70 16 -58 Q6 -60 -6 -56Z" fill="#c8352b"/>`, gearF: `<path d="M0 13 l14 -2" stroke="#d9dde3" stroke-width="3.2"/>`, gearB: `<rect x="-11" y="-14" width="18" height="34" rx="3" fill="#b8352b" stroke="#e0b040" stroke-width="1.6"/>` },
  thraex: { head: `<path d="M-6 -36 Q-8 -56 6 -56 Q16 -54 15 -40 L14 -34 L-6 -34Z" fill="#d9b45a" stroke="#7a5a1a" stroke-width="1.2"/><path d="M-4 -56 q8 -14 18 -6 l-4 2 q-6 -4 -14 4z" fill="#7a5a1a"/><path d="M2 -46 h12" stroke="#7a5a1a"/>`, gearF: `<path d="M0 13 q10 -2 14 -10" stroke="#d9dde3" stroke-width="3" fill="none"/>`, gearB: `<rect x="-8" y="-6" width="14" height="16" rx="2" fill="#2f6fd0" stroke="#e0b040" stroke-width="1.4"/>` },
  retiarius: { head: '', gearF: `<path d="M0 13 L0 -38 M-5 -36 v-8 M0 -38 v-8 M5 -36 v-8 M-5 -36 h10" stroke="#d9dde3" stroke-width="2.4" fill="none"/>`, gearB: `<path d="M-6 8 q10 18 20 4 q-6 16 -18 8z" fill="none" stroke="#c9b48a" stroke-width="1.4"/><path d="M-4 10 l14 10 M2 6 l6 18" stroke="#c9b48a" stroke-width="1"/>` },
  secutor: { head: `<path d="M-6 -36 Q-8 -58 6 -57 Q17 -56 15 -38 L14 -34 L-6 -34Z" fill="#cfd4dc" stroke="#5a606a" stroke-width="1.2"/><circle cx="10" cy="-46" r="1.6" fill="#2a2a2a"/><circle cx="6" cy="-46" r="1.6" fill="#2a2a2a"/>`, gearF: `<path d="M0 13 l14 -2" stroke="#d9dde3" stroke-width="3.2"/>`, gearB: `<rect x="-11" y="-14" width="18" height="34" rx="3" fill="#2f9a46" stroke="#e0b040" stroke-width="1.6"/>` }
};
MECH.duel = (ev, done) => {
  const two = G.pl.length > 1, target = ev.falls;
  if (ev.skin === 'glad' && !G.cur.glad) return chooseGlad(ev, () => MECH.duel(ev, done));
  const A = { name: G.pl[0].name, col: meCol(0), skin: G.pl[0].skin, p: 0 };
  const foe = G.rv[ev.foe];
  const B = two ? { name: G.pl[1].name, col: meCol(1), skin: G.pl[1].skin, p: 1 } : { name: foe.name, col: foe.col, skin: SKINS[4], ai: true };
  const look = (who, k) => {
    const base = { s: 1.65, greek: GREEK, skin: who.skin, band: who.col, cloth: GREEK ? RF.line : who.col, cls: 'guard', face: k ? -1 : 1 };
    if (ev.skin === 'box') Object.assign(base, { gearF: `<rect x="-4.5" y="9" width="9" height="9" rx="3" fill="#7a3a1a" stroke="#3a1a0a"/>`, gearB: `<rect x="-4.5" y="9" width="9" height="9" rx="3" fill="#6a2a12" stroke="#3a1a0a"/>`, cloth: who.col });
    if (ev.skin === 'glad') { const g = GEAR[k ? (two ? G.cur.glad[1] : GLAD.find(x => x.id === G.cur.glad[0]).foe) : G.cur.glad[0]]; Object.assign(base, { head: g.head, gearF: g.gearF, gearB: g.gearB, cloth: who.col, boots: '#8a6a3a' }); }
    if (ev.skin === 'wrestle') base.cls = 'grip';
    return base;
  };
  let scene;
  if (GREEK) scene = vase(300) + `<path d="M120 262 H680" stroke="${RF.fig}" stroke-width="3"/><text x="400" y="62" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΠΑΛΗ</text>`;
  else if (ev.skin === 'glad') {
    const id = nid('am');
    scene = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f2"/><stop offset="1" stop-color="#cfe9fa"/></linearGradient></defs><rect width="800" height="300" fill="url(#${id})"/>
      <path d="M-20 10 Q400 -20 820 10 L820 40 Q400 14 -20 40Z" fill="#f4e9d0" opacity=".9"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 100} 12 L${i * 100 + 50} 36" stroke="#d8c8a6" stroke-width="2"/>`).join('')}
      <path d="M0 40 H800 V150 H0Z" fill="#d9c39a"/>${crowd(4, 50, 800, 8)}<path d="M0 148 H800 V170 H0Z" fill="#8e2a20"/><path d="M0 150 H800" stroke="#e0b040" stroke-width="3"/>
      ${[100, 300, 500, 700].map(x => `<path d="M${x - 16} 170 v-14 a16 16 0 0 1 32 0 v14z" fill="#3a2414"/>`).join('')}` + sand(170, 130) +
      ``;
  } else {
    const id = nid('bx');
    scene = romanStands(id) + sand(132, 168) + `<ellipse cx="400" cy="262" rx="300" ry="26" fill="none" stroke="#c9a060" stroke-width="3" stroke-dasharray="6 8"/>`;
  }
  scene += `<g id="fA">${fig(Object.assign({ x: 330, y: 262 }, look(A, 0)))}</g><g id="fB">${fig(Object.assign({ x: 470, y: 262 }, look(B, 1)))}</g><g id="puff"></g>
    <g class="ld-pips" transform="translate(120 ${GREEK ? 92 : ev.skin === 'glad' ? 196 : 160})"><text class="ld-pipname" x="0" y="0" fill="${GREEK ? RF.pale : '#3a2414'}">${E(A.name)}</text><g id="pA" transform="translate(0 10)"></g></g>
    <g class="ld-pips" transform="translate(680 ${GREEK ? 92 : ev.skin === 'glad' ? 196 : 160})"><text class="ld-pipname" x="0" y="0" text-anchor="end" fill="${GREEK ? RF.pale : '#3a2414'}">${E(B.name)}</text><g id="pB" transform="translate(0 10)"></g></g>`;
  frame(ev, svg(scene, 300, GREEK ? 'gk' : 'rm')); $('hud').dataset.own = 1;
  const hits = [0, 0];
  const pips = () => {
    const row = (n, right) => Array.from({ length: target }, (_, i) => `<circle cx="${right ? -i * 22 - 8 : i * 22 + 8}" cy="8" r="8" fill="${i < n ? '#f2c94c' : 'none'}" stroke="${GREEK ? RF.pale : '#3a2414'}" stroke-width="2"/>`).join('');
    app.querySelector('#pA').innerHTML = row(hits[0], false); app.querySelector('#pB').innerHTML = row(hits[1], true);
    hud(`<span><b>${hits[0]}</b> – <b>${hits[1]}</b></span><span>First to ${target} ${ev.skin === 'glad' ? 'blows' : ev.skin === 'box' ? 'knock-downs' : 'falls'}</span>`);
  };
  pips();
  const gname = id => GLAD.find(g => g.id === id).name;
  const about = ev.skin === 'glad' ? `${two ? `${G.pl[0].name}, a ${gname(G.cur.glad[0])}, against ${G.pl[1].name}, a ${gname(G.cur.glad[1])}` : `You are a ${gname(G.cur.glad[0])}; your opponent is ${foe.name}, a ${gname(GLAD.find(x => x.id === G.cur.glad[0]).foe)}`}. ${ev.about}` : ev.about + (two ? '' : ` Your opponent: ${foe.name}, ${foe.about}.`);
  readyCard(Object.assign({}, ev, { about, how: two ? 'Take turns to answer. A right answer is a blow against your opponent; a wrong one lets your opponent strike back. Answer before the sand runs out!' : ev.how }), null, () => {
    let turn = 0;
    const strike = (by) => {
      const att = app.querySelector(by ? '#fB .ld-fig' : '#fA .ld-fig'), def = app.querySelector(by ? '#fA .ld-fig' : '#fB .ld-fig');
      att.classList.remove('atk'); void att.getBBox(); att.classList.add('atk');
      later(() => {
        def.classList.remove('fall', 'hit'); void def.getBBox();
        const fell = ev.skin !== 'glad' || hits[by] + 1 >= target;
        def.classList.add(fell ? 'fall' : 'hit');
        const px = by ? 330 : 470;
        app.querySelector('#puff').innerHTML = `<g class="ld-burst" transform="translate(${px} 200)"><path d="M0 -30 l8 18 20 -6 -12 16 16 12 -20 2 2 20 -14 -14 -14 14 2 -20 -20 -2 16 -12 -12 -16 20 6z" fill="#f2c94c" stroke="#e06a1a" stroke-width="2"/></g>`;
        hits[by]++; pips();
        app.querySelector('.ld-scene').classList.add('shake'); later(() => { const s = app.querySelector('.ld-scene'); if (s) s.classList.remove('shake'); }, 400);
        later(() => { att.classList.remove('atk'); app.querySelector('#puff').innerHTML = ''; }, 700);
      }, 220);
    };
    const nextQ = () => {
      if (hits[0] >= target || hits[1] >= target) return over();
      const p = two ? turn % 2 : 0;
      ask($('qa'), getQ(ev.kind), { p, auto: true, autoMs: 1100, autoBad: 2300, timeout: 18,
        onAnswer: ok => { strike(ok ? p : 1 - p); },
        done: () => { turn++; later(nextQ, 250); } });
    };
    nextQ();
    const over = () => {
      const w = hits[0] >= target ? 0 : 1, l = 1 - w;
      const wf = app.querySelector(w ? '#fB .ld-fig' : '#fA .ld-fig'); wf.classList.remove('guard', 'grip'); wf.classList.add('cheer');
      const winner = w ? B : A;
      bigText(winner.ai ? `${winner.name.split(' ')[0]} wins` : SITE.win, winner.ai ? 'bad' : 'gold');
      let msg = winner.ai ? `${E(winner.name)} wins the bout, ${hits[1]}–${hits[0]}.` : `${E(winner.name)} ${winner.name === 'You' ? 'win' : 'wins'} the bout, ${Math.max(...hits)}–${Math.min(...hits)}!`;
      if (ev.skin === 'glad') msg += ' The crowd waves their handkerchiefs for mercy: <i>missio!</i> Both gladiators live to fight another day.';
      $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">${msg}</p><button class="btn primary big" id="ok">See the results ▶</button></div>`; $('ok').focus();
      if (!winner.ai) fireworks();
      $('ok').onclick = () => {
        let fixed;
        /* the winner is 1st; a close loser 2nd, then 3rd, then 4th */
        const lost = n => n >= target - 1 ? 2 : n >= 1 ? 3 : 4;
        if (two) done(fillRivals([w === 0 ? 1 : lost(hits[0]), w === 1 ? 1 : lost(hits[1])]));
        else done(fillRivals([w === 0 ? 1 : lost(hits[0])], { [ev.foe]: w === 1 ? 1 : lost(hits[1]) }));
      };
    };
  });
};
function chooseGlad(ev, go) {
  const two = G.pl.length > 1, pickd = [];
  const draw = () => {
    const k = pickd.length, pl = G.pl[k];
    frame(ev, svg(`<rect width="800" height="300" fill="#e8c88c"/>` + GLAD.map((g, i) => `<g class="ld-gpick" data-g="${g.id}">${fig(Object.assign({ x: 110 + i * 190, y: 250, s: 1.6, skin: pl.skin, cloth: meCol(k), cls: 'guard', boots: '#8a6a3a' }, GEAR[g.id]))}<text x="${110 + i * 190}" y="290" text-anchor="middle" class="ld-svgcap" fill="#3a2414">${g.name.toUpperCase()}</text></g>`).join(''), 300, 'rm'));
    $('qa').innerHTML = `<div class="ld-ready"><p class="ld-about">${two ? `<b>${E(pl.name)}</b>, choose` : 'Choose'} your gladiator:</p><div class="ld-glads">${GLAD.map(g => `<button class="btn ld-gbtn" data-g="${g.id}"><b>${g.name}</b><span>${E(g.about)}</span></button>`).join('')}</div></div>`;
    const choose = id => { pickd.push(id); if (pickd.length < (two ? 2 : 1)) draw(); else { G.cur.glad = pickd; go(); } };
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => choose(b.dataset.g));
  };
  draw();
}

/* ----- CHARIOT: the finale ----- */
function chariotTop(col, horses) {
  const hc = horses || ['#7a4a2a', '#f1ece0', '#3a2414', '#a8743a'];
  return `<g class="ld-car">${hc.map((c, i) => `<ellipse cx="22" cy="${-9 + i * 6}" rx="10" ry="2.6" fill="${c}" stroke="#2a1a0e" stroke-width=".6"/><ellipse cx="33" cy="${-9 + i * 6}" rx="3.4" ry="1.8" fill="${c}" stroke="#2a1a0e" stroke-width=".6"/>`).join('')}
    <path d="M12 -9 L0 -2 M12 9 L0 2" stroke="#2a1a0e" stroke-width=".7"/><path d="M-2 -10 h4 M-2 10 h4" stroke="#2a1a0e" stroke-width="2.2"/><path d="M-4 -8 a8 8 0 0 0 0 16 h4 v-16z" fill="#d9a441" stroke="#6a4a1a" stroke-width="1"/><circle cx="-2" cy="0" r="3.6" fill="${col}" stroke="#2a1a0e" stroke-width=".8"/></g>`;
}
MECH.chariot = (ev, done) => {
  const L = ev.laps, two = G.pl.length > 1, k = STRENGTH[G.strength] || 1;
  /* who races: the players, then the rivals (Rome: famous charioteers of the other teams) */
  let racers = G.pl.map((p, i) => ({ name: p.name, col: meCol(i), p: i, you: true }));
  if (GREEK) racers = racers.concat(G.rv.map(r => ({ name: r.name, col: r.col })));
  else {
    const used = new Set(G.pl.map(p => p.team));
    racers = racers.concat(SITE.charioteers.filter(c => !used.has(c[2])).concat(SITE.charioteers.filter(c => used.has(c[2]))).slice(0, 3).map(c => ({ name: c[0], about: c[1], col: team(c[2]).col })));
  }
  const n = racers.length, CX = 400, CY = 170, HALF = 210, R0 = 96;
  const laneD = i => (i - (n - 1) / 2) * 13;
  const pathD = d => { const r = R0 + d; return `M${CX} ${CY + r} H${CX + HALF} A${r} ${r} 0 0 0 ${CX + HALF} ${CY - r} H${CX - HALF} A${r} ${r} 0 0 0 ${CX - HALF} ${CY + r} Z`; };
  let scene;
  const track = `<path d="${pathD(36)}" fill="${GREEK ? RF.dk : '#e8c88c'}"/><path d="${pathD(-36)}" fill="${GREEK ? RF.bg : '#d9c39a'}"/>`;
  if (GREEK) {
    scene = vase(340) + `<path d="${pathD(44)}" fill="none" stroke="${RF.fig}" stroke-width="3"/>` + track + `<path d="${pathD(-36)}" fill="none" stroke="${RF.fig}" stroke-width="2"/>` +
      `<path d="M${CX - HALF} ${CY} H${CX + HALF}" stroke="${RF.fig}" stroke-width="3" stroke-dasharray="2 8"/><circle cx="${CX - HALF}" cy="${CY}" r="9" fill="${RF.pale}"/><circle cx="${CX + HALF}" cy="${CY}" r="9" fill="${RF.pale}"/>` +
      `<g transform="translate(${CX} ${CY - 16})"><path d="M0 0 l-16 -8 6 10 -8 6 18 -4 18 4 -8 -6 6 -10z" fill="#f2c94c"/></g><text x="${CX}" y="${CY + 24}" text-anchor="middle" class="ld-tick" fill="${RF.pale}">ΙΠΠΟΔΡΟΜΟΣ</text>`;
  } else {
    const id = nid('cm');
    scene = `<rect width="800" height="340" fill="#7aa452"/><rect x="${CX - HALF - R0 - 64}" y="${CY - R0 - 62}" width="${2 * (HALF + R0 + 64)}" height="${2 * (R0 + 62)}" rx="${R0 + 62}" fill="#cdb48a" stroke="#8a6a3a" stroke-width="4"/>` +
      `<clipPath id="${id}"><rect x="${CX - HALF - R0 - 60}" y="${CY - R0 - 58}" width="${2 * (HALF + R0 + 60)}" height="${2 * (R0 + 58)}" rx="${R0 + 58}"/></clipPath><g clip-path="url(#${id})">${crowd(20, 6, 780, 3)}${crowd(20, 300, 780, 3)}${crowd(20, 150, 70, 4)}${crowd(720, 150, 80, 4)}</g>` +
      `<path d="${pathD(46)}" fill="#b8352b"/>` + sand(0, 0) + track +
      `<rect x="${CX - HALF + 20}" y="${CY - 10}" width="${2 * HALF - 40}" height="20" rx="8" fill="#e9dcc0" stroke="#8a6a3a" stroke-width="2"/><path d="M${CX - HALF + 30} ${CY} H${CX + HALF - 30}" stroke="#5aa6d6" stroke-width="5"/>` +
      `<g transform="translate(${CX} ${CY})"><rect x="-5" y="-5" width="10" height="10" fill="#efe4c8" stroke="#8a6a3a"/><path d="M-3 -3 L0 -30 L3 -3" fill="#efe4c8" stroke="#8a6a3a" opacity=".9"/></g>` +
      [CX - HALF + 6, CX + HALF - 6].map(x => `<g transform="translate(${x} ${CY})">${[-6, 0, 6].map(dy => `<path d="M-4 ${dy + 3} l4 -9 4 9z" fill="#d9a441" stroke="#6a4a1a" stroke-width=".8"/>`).join('')}</g>`).join('') +
      `<g id="dolph">${Array.from({ length: L }, (_, i) => `<g transform="translate(${CX + 30 + i * 18} ${CY - 2})"><path class="ld-dol" d="M-6 0 q6 -9 12 0 l2 -3 v6 l-2 -3 q-6 6 -12 0z" fill="#3a8ac8" stroke="#1a4a7a" stroke-width=".6"/></g>`).join('')}</g>` +
      `<g>${Array.from({ length: L }, (_, i) => `<ellipse cx="${CX - 40 - i * 16}" cy="${CY}" rx="4" ry="5.4" fill="#f7f1e2" stroke="#8a6a3a" stroke-width=".8"/>`).join('')}</g>` +
      `<g transform="translate(${CX - HALF - R0 - 56} ${CY})"><rect x="0" y="-60" width="22" height="120" fill="#e9dcc0" stroke="#8a6a3a" stroke-width="2"/>${[-48, -24, 0, 24].map(y => `<rect x="4" y="${y}" width="14" height="18" fill="#6a4a2a"/>`).join('')}</g>`;
  }
  scene += `<path d="M${CX} ${CY + R0 - 34} V${CY + R0 + 40}" stroke="#fff" stroke-width="4" stroke-dasharray="5 4"/>` +
    racers.map((r, i) => `<path id="tp${i}" d="${pathD(laneD(i))}" fill="none" stroke="none"/><g id="car${i}" class="${r.you ? 'me' : ''}">${chariotTop(r.col)}</g>`).join('');
  frame(ev, svg(scene, 340, GREEK ? 'gk' : 'rm')); $('hud').dataset.own = 1;
  const paths = racers.map((r, i) => app.querySelector('#tp' + i)), cars = racers.map((r, i) => app.querySelector('#car' + i));
  const lens = paths.map(pth => pth.getTotalLength());
  const pos = racers.map(() => 0);
  const place = (i, laps) => {
    const l = lens[i], d = ((laps % 1) + 1) % 1 * l, a = paths[i].getPointAtLength(d), b = paths[i].getPointAtLength((d + 2) % l);
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    cars[i].setAttribute('transform', `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(1.15)`);
  };
  racers.forEach((r, i) => place(i, laps0(i)));
  function laps0(i) { return -0.012 * i; }
  racers.forEach((r, i) => { pos[i] = laps0(i); });
  const board = () => {
    const order = racers.map((r, i) => ({ r, i, v: pos[i] })).sort((a, b) => b.v - a.v);
    const lead = Math.max(0, Math.min(L, Math.floor(order[0].v)));
    hud(`<span>Lap <b>${Math.min(L, lead + 1)}</b> / ${L}</span><span class="ld-order">${order.map((o, j) => `<i class="ld-dot" style="--c:${o.r.col}"></i>${j + 1}. ${E(o.r.you ? o.r.name : o.r.name.split(' ')[0])}`).join(' ')}</span>`);
    if (!GREEK) app.querySelectorAll('.ld-dol').forEach((d, j) => d.classList.toggle('down', j < lead));
  };
  board();
  const about = GREEK ? ev.about : ev.about + ` You drive for ${G.pl.map(p => team(p.team).name).join(' and ')}.`;
  readyCard(Object.assign({}, ev, { about, how: two ? 'Take turns to answer. Every right answer drives your horses on a lap; a wrong answer and they barely trot. The first across the line wins!' : ev.how }), null, () => {
    countdown(() => {
      let answers = [], turn = 0, finished = false;
      const round = () => {
        if (finished) return;
        const p = turn % G.pl.length;
        ask($('qa'), getQ(ev.kind), { p, auto: true, autoMs: 600, autoBad: 2400,
          onAnswer: ok => { answers[p] = ok; },
          done: () => { turn++; if (turn % G.pl.length === 0) move(); else round(); } });
      };
      const move = () => {
        $('qa').innerHTML = '<div class="ld-done"><p class="ld-score">…</p></div>';
        const from = pos.slice(), to = racers.map((r, i) => r.you ? from[i] + (answers[r.p] ? rand(.92, 1.08) : rand(.3, .42)) : from[i] + rand(.58, .98) / k);
        const crossT = racers.map((r, i) => to[i] >= L ? (L - from[i]) / (to[i] - from[i]) : Infinity);
        const ends = to.map(v => Math.min(v, L + .03));
        racers.forEach((r, i) => { if (to[i] - from[i] > .8) cars[i].classList.add('fast'); });
        tween(1700, t => { const e = ease(t); racers.forEach((r, i) => { pos[i] = from[i] + (ends[i] - from[i]) * e; place(i, pos[i]); }); }, () => {
          cars.forEach(c => c.classList.remove('fast'));
          board(); answers = [];
          if (crossT.some(c => c < Infinity)) {
            finished = true;
            const order = racers.map((r, i) => ({ i, c: crossT[i], v: to[i] })).sort((a, b) => a.c - b.c || b.v - a.v);
            const places = []; order.forEach((o, j) => { places[o.i] = j + 1; });
            const won = racers[order[0].i];
            bigText(won.you ? SITE.win : `${won.name} wins`, won.you ? 'gold' : 'bad');
            if (won.you) fireworks();
            /* the racers' places, in the order players then rivals (Rome: the charioteers stand in for the rivals) */
            const pl = G.pl.map((x, j) => places[j]), rest = racers.slice(G.pl.length).map((x, j) => places[G.pl.length + j]);
            $('qa').innerHTML = `<div class="ld-done"><p class="ld-score">${won.you ? `${E(won.name)} ${won.name === 'You' ? 'win' : 'wins'} the chariot race!` : `${E(won.name)} wins the chariot race.`} ${G.pl.map((x, j) => `${E(x.name)}: ${ordinal(pl[j])}.`).join(' ')}</p><button class="btn primary big" id="ok">See the results ▶</button></div>`;
            $('ok').focus(); $('ok').onclick = () => done(pl.concat(rest));
          } else round();
        });
      };
      round();
    });
  });
};

/* ---------- fireworks: olive leaves or rose petals ---------- */
function fireworks() {
  const st = $('stage'); if (!st || CALM) return;
  for (let i = 0; i < 26; i++) {
    const d = document.createElement('div'); d.className = 'ld-petal'; d.textContent = GREEK ? pick(['🌿', '🍃', '✨']) : pick(['🌹', '🌸', '✨']);
    d.style.left = (Math.random() * 100) + '%'; d.style.animationDuration = (1.6 + Math.random() * 1.4) + 's'; d.style.animationDelay = (Math.random() * .6) + 's';
    st.appendChild(d); setTimeout(() => d.remove(), 3600);
  }
}

/* ---------- the closing ceremony ---------- */
function ceremony() {
  stopAll(); topbar(G.cfg);
  const list = standings(), champ = list[0], youWon = champ.a.you;
  const colOf = a => a.you ? team(a.team).col : a.col;
  const herald = youWon ? (GREEK ? `Νικᾷ ${champ.a.name === 'You' ? 'you' : champ.a.name} of ${team(champ.a.team).name}!` : `Vincit ${champ.a.name === 'You' ? 'you' : champ.a.name}, of ${team(champ.a.team).nat}!`) : '';
  const scene = GREEK ? vase(300) + `<text x="400" y="62" text-anchor="middle" class="ld-svgcap" fill="${RF.pale}">ΟΛΥΜΠΙΟΝΙΚΗΣ</text>` +
      `<g transform="translate(400 260)"><rect x="-70" y="-30" width="140" height="30" fill="${RF.dk}"/></g>` + fig({ x: 400, y: 230, s: 2, greek: true, band: colOf(champ.a), cloth: RF.line, cls: 'victor', head: `<g transform="translate(-14 -64) scale(.36)">${wreath().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>` }) +
      fig({ x: 230, y: 270, s: 1.4, greek: true, cls: 'herald', gearF: `<path d="M0 13 l18 -20 l4 4z" fill="#f2c94c"/>` })
    : romanStands(nid('cer')) + sand(132, 168) + `<g transform="translate(400 262)"><rect x="-80" y="-34" width="160" height="34" fill="#e9dcc0" stroke="#8a6a3a" stroke-width="2"/></g>` +
      fig({ x: 400, y: 228, s: 1.9, skin: champ.a.skin || SKINS[0], cloth: colOf(champ.a), tunic: true, cls: 'victor', gearB: `<path d="M0 13 q-6 -30 6 -50" stroke="#4f8a32" stroke-width="3" fill="none"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${1 + i}, ${4 - i * 7} l-8 -4 M${1 + i} ${4 - i * 7} l8 -5" stroke="#4f8a32" stroke-width="2"/>`).join('')}`, head: `<g transform="translate(-14 -64) scale(.36)">${wreath().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>` }) +
      fig({ x: 240, y: 270, s: 1.5, skin: SKINS[3], cloth: '#7a2a8a', tunic: true, cls: 'herald', gearF: `<path d="M0 13 l26 -30" stroke="#d9a441" stroke-width="3"/>` });
  app.innerHTML = `<section class="ld-ev ${GREEK ? 'gk' : 'rm'}"><header class="ld-evhead"><span class="ld-evic">🏆</span><div class="ld-evt"><h2><span class="ld-nat">${E(GREEK ? 'ἡ τελετή' : 'Praemia')}</span> <span>${E(GREEK ? 'The closing ceremony' : 'The prize-giving')}</span></h2><div class="ld-at">${E(SITE.place)}</div></div></header>
    <div class="ld-stage" id="stage">${svg(scene, 300, GREEK ? 'gk' : 'rm')}</div>
    <div class="panel ld-results"><h2>${youWon ? `${E(champ.a.name === 'You' ? 'You are' : champ.a.name + ' is')} the champion of the Games!` : `${E(champ.a.name)} is the champion of the Games.`}</h2>
    ${herald ? `<p class="ld-herald">The herald cries: “${E(herald)}”</p>` : `<p>${E(GREEK ? 'Train hard and come back in four years!' : 'Train hard and come back next September!')}</p>`}
    ${boardTable()}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="map">Back to the map</button><button class="btn" id="set">Change the settings</button></div></div></section>`;
  if (youWon) { UI.confetti(); fireworks(); }
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  $('again').onclick = () => { try { localStorage.removeItem(STORE); } catch (e) {} start(); };
  $('map').onclick = hub;
  $('set').onclick = () => { try { localStorage.removeItem(STORE); } catch (e) {} G = null; setup(); };
}

setup();
})();
