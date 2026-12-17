/* =====================================================================
   HIEMS / ΧΕΙΜΩΝ: seven cosy winter games, for both sites.

     workshop  Saturnalia Workshop / Hephaestus' Workshop: earn materials, make presents
     snowball  Snowball Fort: build your wall or throw a snowball
     market    Winter Market: serve the customers queuing at your stall
     river     Frozen River: cross the ice floe by floe
     hearth    Keep the Hearth: keep the fire alight through the longest night
     delivery  Winter Deliveries: a mule cart down the Via Appia / a ship round the islands
     temple    Gingerbread Temple: build a biscuit temple piece by piece

   Each game page loads the usual question engine (latin-core.js or greek-core.js),
   ui.js, pw.js, feriae.js, then this file, and calls Hiems.start('<game id>').
   The questions come from the site's question bank (LC.question), using the
   level and grammar points chosen on the setup screen, so Year 5 has only
   the nominative and accusative unless the teacher adds more.
   The games are seasonal: they open with their festival in shared/feriae.js.
   ===================================================================== */
(function (root) {
'use strict';
const F = root.Feriae, GREEK = F.GREEK, E = F.esc;
const T = (lat, gk) => GREEK ? gk : lat;
const $ = id => document.getElementById(id);
const pick = F.pick, shuffle = F.shuffle;
const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
/* a foreign word: Latin or Greek, in the right font */
const W = t => `<span class="${GREEK ? 'gk' : 'lat'}"><i>${E(t)}</i></span>`;

let GAME = null, opt = null, getTeams = null, G = null, app = null, timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };

/* ---------------- snow over the picture ---------------- */
const SNOW = (() => { let s = ''; for (let i = 0; i < 26; i++) s += `<i style="left:${(i * 37) % 100}%;animation-duration:${6 + (i * 7) % 7}s;animation-delay:-${(i * 13) % 9}s;--dx:${(i % 5 - 2) * 14}px;width:${4 + i % 4}px;height:${4 + i % 4}px"></i>`; return `<div class="hm-snow" aria-hidden="true">${s}</div>`; })();

/* ---------------- the shared frame ---------------- */
function start(id) {
  GAME = GAMES[id]();
  GAME.id = id;
  app = $('app');
  opt = { mode: GAME.modes[0].v, n: GAME.nDefault };
  try { Object.assign(opt, JSON.parse(localStorage.getItem('hiems-' + id) || '{}')); } catch (e) {}
  if (!GAME.modes.some(m => m.v === opt.mode)) opt.mode = GAME.modes[0].v;
  if (!GAME.ns.includes(opt.n)) opt.n = GAME.nDefault;
  if (F.gate(GAME.festival, GAME.title, GAME.sub)) setup();
}
function save() { try { localStorage.setItem('hiems-' + GAME.id, JSON.stringify(opt)); } catch (e) {} }

function setup() {
  stopTimers();
  UI.topbar(GAME.title, GAME.sub);
  app.innerHTML = `<h1 class="hm-title">${E(GAME.title)}</h1>
    <section class="panel"><div class="hm-introrow"><div class="hm-hero" aria-hidden="true">${GAME.emoji}</div><div><h2>${GAME.motto}</h2><p>${GAME.intro}</p></div></div>
      <div class="label">Players</div><div class="chips" id="hmMode">${GAME.modes.map(m => `<button class="chip" data-v="${m.v}" aria-pressed="${m.v === opt.mode}">${E(m.label)}</button>`).join('')}</div>
      <div id="hmTeams"></div>
      <div class="label">${E(GAME.nLabel || 'Questions')}</div><div class="chips" id="hmN">${GAME.ns.map(n => `<button class="chip" data-v="${n}" aria-pressed="${n === opt.n}">${n}</button>`).join('')}</div>
      <details class="hm-rules"><summary>How to play</summary><ul>${GAME.rules.map(r => `<li>${r}</li>`).join('')}</ul></details></section>
    <section class="panel" id="hmLv"></section>
    <div class="row end"><button class="btn primary big" id="hmGo">${E(GAME.go)}</button></div>
    <section class="panel"><h2>${E(GAME.factTitle)}</h2><p>${GAME.fact}</p></section>`;
  const teamsOn = () => { $('hmTeams').innerHTML = ''; getTeams = null; if (opt.mode === 'teams') { const s = document.createElement('div'); $('hmTeams').appendChild(s); getTeams = UI.teamSetup(s, { min: 2, max: GAME.maxTeams || 4 }); } };
  const chips = (id, f) => $(id).addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; f(c.dataset.v); save(); $(id).querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); });
  chips('hmMode', v => { opt.mode = v; teamsOn(); });
  chips('hmN', v => { opt.n = +v; });
  teamsOn();
  UI.settingsPanel($('hmLv'));
  $('hmGo').onclick = begin;
}

function begin() {
  stopTimers();
  const cfg = UI.getCfg();
  const teams = opt.mode === 'teams' && getTeams ? getTeams() : [{ name: 'You', en: 'you', icon: GAME.soloIcon || '🧣', colour: '#2f7fc1', score: 0 }];
  if (opt.mode === 'vs') teams.push(Object.assign({ score: 0, cpu: true }, GAME.cpu));
  teams.forEach(t => { t.score = 0; });
  G = { cfg, teams, cur: 0, turnNo: 0, n: opt.n, seen: new Set(), streak: teams.map(() => 0), right: 0, asked: 0 };
  UI.topbar(GAME.title, GAME.sub, cfg);
  GAME.init(G);
  GAME.turn();
}
const round = () => Math.floor(G.turnNo / G.teams.length);
const team = () => G.teams[G.cur];
/* on to the next team; a round always finishes, so every team has the same number of turns */
function nextTurn() {
  G.turnNo++; G.cur = G.turnNo % G.teams.length;
  if (G.cur === 0 && (round() >= G.n || (GAME.over && GAME.over(G)))) return finish();
  GAME.turn();
}
function frame(head) {
  app.innerHTML = `<div class="hm-play"><div class="hm-stage" id="hmStage"></div><section class="panel hm-side">
    ${G.teams.length > 1 ? UI.teamsBar(G.teams, G.cur, GAME.fmt) : ''}<div class="hm-head">${head || ''}</div><div id="qa"></div><p class="hm-msg" id="hmMsg" role="status"></p><div id="hmAct"></div></section></div>`;
  draw();
}
function draw() { const s = $('hmStage'); if (s) s.innerHTML = GAME.stage(G) + SNOW; }
function msg(html, good) { const m = $('hmMsg'); if (m) { m.innerHTML = html; m.className = 'hm-msg' + (good === true ? ' good' : good === false ? ' bad' : ''); } }
const qLine = () => `<span class="muted">${G.teams.length > 1 ? `${UI.teamLabel(team())}: ` : ''}question ${round() + 1} of ${G.n}</span>`;
function question() {
  try { return LC.question(G.cfg, { seen: G.seen }); } catch (e) { return LC.question(G.cfg, {}); }
}
/* ask one question. onAnswer(ok, seconds) runs at once (to change the picture);
   done(ok) after the pupil presses the button. */
function ask(onAnswer, done, o) {
  const q = question(), t0 = Date.now();
  F.ask($('qa'), q, ok => done(ok), Object.assign({}, o, {
    onAnswer: ok => {
      G.asked++;
      if (ok) { G.right++; G.streak[G.cur]++; } else G.streak[G.cur] = 0;
      if (onAnswer) onAnswer(ok, (Date.now() - t0) / 1000);
    }
  }));
}
function finish() {
  stopTimers();
  const r = GAME.result(G);
  app.innerHTML = `<div class="hm-play"><div class="hm-stage" id="hmStage"></div><section class="panel result hm-side">
    ${r.medal ? `<div class="hm-medal" aria-hidden="true">${r.medal}</div>` : ''}<h2>${r.title}</h2>${r.big != null ? `<div class="score">${r.big}</div>` : ''}<p>${r.line}</p>
    ${G.teams.length > 1 ? UI.teamsBar(G.teams, -1, GAME.fmt) + (r.winner === '' ? '' : `<p class="hm-rate">${r.winner || UI.winnerLine(G.teams, GAME.unit)}</p>`) : ''}
    <p class="muted">${r.bye || GAME.bye}</p><p class="small muted">${G.right} right answer${G.right === 1 ? '' : 's'} out of ${G.asked}.</p>
    <div class="row" style="justify-content:center"><button class="btn primary" id="hmAgain">Play again</button><button class="btn" id="hmSet">Change the settings</button></div></section></div>`;
  draw();
  $('hmAgain').onclick = begin; $('hmSet').onclick = setup;
  if (r.confetti) UI.confetti();
  if (window.Progress) try { Progress.gameOver(); } catch (e) {}
}
const medalOf = (x, gold, silver) => x >= gold ? '🥇' : x >= silver ? '🥈' : '🥉';
const plural = (n, w, ws) => `${n} ${n === 1 ? w : (ws || w + 's')}`;
/* a quick throw: animate an SVG element along an arc, then call done */
function arc(el, x1, y1, x2, y2, h, ms, done) {
  if (!el || reduce()) { done(); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / ms), x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k - h * 4 * k * (1 - k);
    el.setAttribute('cx', x.toFixed(1)); el.setAttribute('cy', y.toFixed(1));
    if (k < 1) requestAnimationFrame(step); else done();
  };
  requestAnimationFrame(step);
}

/* =====================================================================
   THE GAMES
   ===================================================================== */
const GAMES = {};

/* ---------------- 1. THE WORKSHOP ---------------- */
GAMES.workshop = () => {
  const MATS = [
    { k: 'w', name: T('lignum', 'ξύλον'), en: 'wood', e: '🪵' },
    { k: 'x', name: T('cera', 'κηρός'), en: 'wax', e: '🐝' },
    { k: 'c', name: T('argilla', 'πηλός'), en: 'clay', e: '🏺' },
    { k: 'l', name: T('lana', 'ἔριον'), en: 'wool', e: '🧶' }];
  /* [word, English, emoji, recipe, points] */
  const GIFTS = GREEK ? [
    ['δᾷς', 'a pine torch', '🔥', { w: 1, x: 1 }, 2], ['ἀστράγαλοι', 'knucklebones', '🎲', { w: 1, c: 1 }, 2], ['πῖλος', 'a felt cap', '🧢', { l: 2 }, 2],
    ['κόρη', 'a little clay figure', '🗿', { c: 2 }, 2], ['λύχνος', 'an oil lamp', '🪔', { c: 2, x: 1 }, 3], ['σφαῖρα', 'a ball', '⚽', { l: 2, w: 1 }, 3],
    ['δέλτος', 'a writing tablet', '📒', { w: 2, x: 1 }, 3], ['πλαγγών', 'a doll', '🪆', { w: 1, l: 1, c: 1 }, 3], ['ἵππος', 'a toy horse on wheels', '🐴', { w: 3, l: 1 }, 4]]
    : [
    ['cereus', 'a wax taper', '🕯️', { x: 2 }, 2], ['tali', 'knucklebones', '🎲', { w: 1, c: 1 }, 2], ['pilleus', 'a felt cap', '🧢', { l: 2 }, 2],
    ['sigillum', 'a little clay figure', '🗿', { c: 2 }, 2], ['lucerna', 'an oil lamp', '🪔', { c: 2, x: 1 }, 3], ['pila', 'a ball', '⚽', { l: 2, w: 1 }, 3],
    ['tabellae', 'writing tablets', '📒', { w: 2, x: 1 }, 3], ['pupa', 'a doll', '🪆', { w: 1, l: 1, c: 1 }, 3], ['equuleus', 'a toy horse on wheels', '🐴', { w: 3, l: 1 }, 4]];
  const can = (t, g) => Object.keys(g[3]).every(k => t.mat[k] >= g[3][k]);
  const recipe = g => Object.entries(g[3]).map(([k, n]) => MATS.find(m => m.k === k).e.repeat(n)).join('');
  const sack = t => `<div class="hm-sack">${MATS.map(m => `<span title="${E(m.en)}">${m.e} ${t.mat[m.k]}</span>`).join('')}</div>`;
  const best = t => t.gifts.reduce((b, g, i) => (b < 0 || GIFTS[g.i][4] > GIFTS[t.gifts[b].i][4]) ? i : b, -1);
  let last = null;
  return {
    festival: GREEK ? 'cheimon' : 'saturnalia', emoji: '🎁', soloIcon: '🧑‍🔧',
    title: T('Saturnalia Workshop', 'Hephaestus’ Workshop'), sub: T('Officina Saturnalicia · make the presents', 'Ἡφαίστου ἐργαστήριον · make the presents'),
    motto: T('Io Saturnalia!', 'Ἡφαίστου ἐργαστήριον'),
    intro: T('At the Saturnalia every Roman gave presents: wax tapers, little clay figures, knucklebones, lamps and toys. Answer questions to win crates of wood, wax, clay and wool, then make presents in your workshop. Bigger presents score more. Rival workshops can pinch each other’s presents on mischief days!',
      'In the depths of winter, the workshop of Hephaestus, the smith god, is busy making presents: torches, lamps, knucklebones, dolls and toy horses. Answer questions to win crates of wood, wax, clay and wool, then make presents. Bigger presents score more. Rival workshops can pinch each other’s presents on mischief days!'),
    modes: [{ v: 'solo', label: '1 player' }, { v: 'teams', label: 'Teams: rival workshops' }],
    ns: [10, 15, 20, 30], nDefault: 15, nLabel: 'Questions (each)', unit: 'point', go: T('Open the workshop', 'Light the forge'),
    rules: ['A right answer lets you choose a crate of materials. Three right in a row and every crate has an extra piece.',
      'Then make as many presents as your materials allow. Each present needs its own mix of wood, wax, clay and wool, and bigger presents score more.',
      'With teams, every fourth round is a mischief round: a right answer can pinch another team’s best present instead of taking a crate.',
      'The workshop with the most points at the end wins.'],
    factTitle: T('Presents at the Saturnalia', 'Hephaestus, the craftsman god'),
    fact: T('The Saturnalia began on 17 December. On the last days, the Sigillaria, people gave each other little presents: wax tapers (<i>cerei</i>) and small clay figures (<i>sigilla</i>). The poet Martial wrote a whole book of two-line labels for Saturnalia gifts, from writing tablets and dice to a ball stuffed with feathers.',
      'Hephaestus (Ἥφαιστος) was the smith and craftsman of the gods, who worked at his forge with the help of golden robots. In Athens the craftsmen held a festival for him and Athena, the Chalkeia. Greek children played with knucklebones, dolls, balls, spinning tops and toy horses on wheels, just like the presents here.'),
    bye: T('Io Saturnalia! Bona Saturnalia!', 'χαίρετε, ὦ τεχνῖται!'),
    fmt: t => `⭐ ${t.score}`,
    init(G) { G.teams.forEach(t => { t.mat = { w: 0, x: 0, c: 0, l: 0 }; t.gifts = []; }); last = null; },
    stage(G) {
      return `<div class="hm-shop"><div class="hm-garland" aria-hidden="true"></div>${G.teams.map((t, i) => `<div class="hm-shelf" style="border-left:6px solid ${t.colour}">
        <h4><span>${G.teams.length > 1 ? UI.teamLabel(t) : T('Your shelf of presents', 'Your shelf of presents')}</span><span>⭐ ${t.score}</span></h4>
        <div class="hm-gifts">${t.gifts.length ? t.gifts.map((g, k) => `<span class="g${last && last.t === i && last.k === k ? ' new' : ''}" style="border-color:${g.from != null ? G.teams[g.from].colour : t.colour}" title="${E(GIFTS[g.i][0] + ': ' + GIFTS[g.i][1])}">${GIFTS[g.i][2]}</span>`).join('') : '<span class="none">No presents yet</span>'}</div></div>`).join('')}</div>`;
    },
    turn() {
      const t = team(), mischief = G.teams.length > 1 && (round() + 1) % 4 === 0 && G.teams.some(o => o !== t && o.gifts.length);
      last = null;
      frame(`${qLine()}${sack(t)}`);
      if (mischief) $('qa').insertAdjacentHTML('beforebegin', `<div class="hm-event warm">🎭 ${T('Saturnalia', 'Winter')} mischief! A right answer can pinch another team’s best present.</div>`);
      ask(null, ok => ok ? this.reward(mischief) : nextTurn(), { next: 'Next ▶', good: T('Recte! Choose a crate.', 'εὖ γε! Choose a crate.') });
    },
    reward(mischief) {
      const t = team(), extra = G.streak[G.cur] % 3 === 0;
      const crates = [0, 1, 2].map(() => { const c = {}; for (let i = 0; i < 2 + (extra ? 1 : 0); i++) { const m = pick(MATS).k; c[m] = (c[m] || 0) + 1; } return c; });
      const show = c => Object.entries(c).map(([k, n]) => MATS.find(m => m.k === k).e.repeat(n)).join(' ');
      const rivals = G.teams.map((o, i) => ({ o, i })).filter(x => x.o !== t && x.o.gifts.length);
      $('qa').innerHTML = `<h3>${extra ? '🌟 Three in a row: every crate has an extra piece!' : 'Choose a crate'}</h3><div class="hm-choices">${crates.map((c, i) => `<button class="hm-choice" data-c="${i}"><span class="e">📦</span>${show(c)}</button>`).join('')}
        ${mischief ? rivals.map(x => { const g = GIFTS[x.o.gifts[best(x.o)].i]; return `<button class="hm-choice" data-p="${x.i}"><span class="e">🎭${g[2]}</span>Pinch ${W(g[0])}<small>from ${UI.teamLabel(x.o)} (⭐ ${g[4]})</small></button>`; }).join('') : ''}</div>`;
      $('qa').onclick = e => {
        const c = e.target.closest('[data-c]'), p = e.target.closest('[data-p]');
        if (c) { const cr = crates[+c.dataset.c]; for (const k in cr) t.mat[k] += cr[k]; $('qa').onclick = null; this.craft(); }
        if (p) { const o = G.teams[+p.dataset.p], b = best(o), g = o.gifts.splice(b, 1)[0]; o.score -= GIFTS[g.i][4]; t.score += GIFTS[g.i][4];
          t.gifts.push({ i: g.i, from: +p.dataset.p }); last = { t: G.cur, k: t.gifts.length - 1 }; $('qa').onclick = null;
          draw(); msg(`🎭 You pinched ${W(GIFTS[g.i][0])} (${E(GIFTS[g.i][1])})!`, true); this.craft(); }
      };
    },
    craft() {
      const t = team();
      const render = () => {
        $('qa').innerHTML = `${sack(t)}<h3 style="margin:10px 0 0">Make presents</h3><div class="hm-choices">${GIFTS.map((g, i) => `<button class="hm-choice" data-g="${i}"${can(t, g) ? '' : ' disabled'}><span class="e">${g[2]}</span><b>${E(g[0])}</b>${E(g[1])}<small>${recipe(g)} · ⭐ ${g[4]}</small></button>`).join('')}</div>`;
        $('hmAct').innerHTML = `<div class="row end" style="margin-top:10px"><button class="btn primary" id="hmDone">${GIFTS.some(g => can(t, g)) ? 'Finished making ▶' : 'Keep my materials ▶'}</button></div>`;
        $('hmDone').onclick = () => { $('qa').onclick = null; nextTurn(); };
      };
      $('qa').onclick = e => { const b = e.target.closest('[data-g]'); if (!b || b.disabled) return; const g = GIFTS[+b.dataset.g];
        for (const k in g[3]) t.mat[k] -= g[3][k]; t.gifts.push({ i: +b.dataset.g }); t.score += g[4]; last = { t: G.cur, k: t.gifts.length - 1 };
        draw(); msg(`${g[2]} You made ${W(g[0])}, ${E(g[1])}! ⭐ +${g[4]}`, true); render(); };
      render();
    },
    result(G) {
      const t = G.teams[0], n = G.teams.length;
      if (n > 1) return { title: 'The workshops close', line: 'Every present has been wrapped.', confetti: true };
      return { medal: medalOf(t.score, 1.5 * G.n, G.n), title: 'The workshop closes', big: `⭐ ${t.score}`, line: `You made ${plural(t.gifts.length, 'present')}.`, confetti: t.score >= G.n };
    }
  };
};

/* ---------------- 2. SNOWBALL FORT ---------------- */
GAMES.snowball = () => {
  const MAXW = 5, LIVES = 3;
  let anim = null;
  const fortX = i => i === 0 ? 70 : 430;
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: '☃️', soloIcon: '🧒', maxTeams: 2,
    cpu: { name: T('the Snowmen', 'the Snowmen'), en: 'the computer', icon: '⛄', colour: '#7a8aa8' },
    title: 'Snowball Fort', sub: T('Castra Nivalia · a snowball fight', 'Χιονομαχία · a snowball fight'),
    motto: T('Ad arma nivalia!', 'Χιονομαχία!'),
    intro: 'Two snow forts face each other across the field. Answer a question right, then choose: build your wall higher, or throw a snowball at the other fort. A snowball knocks a block off their wall, and once the wall is down it hits them. Three hits and you win!',
    modes: [{ v: 'vs', label: '1 player against the Snowmen' }, { v: 'teams', label: '2 teams against each other' }],
    ns: [10, 15, 20, 30], nDefault: 15, nLabel: 'Questions (each, at most)', unit: 'hit', go: 'Start the snowball fight',
    rules: ['Each side starts with a wall two blocks high.',
      'A right answer lets you build (one more block on your wall, up to five) or throw (knock one block off the other wall, or hit them if their wall is down).',
      'Every third right answer in a row gives you a giant snowball, which knocks off two blocks at once.',
      'A wrong answer and your snowball falls apart in your hands.',
      'The first side to land three hits wins. If the questions run out first, the side with more hits (then the higher wall) wins.'],
    factTitle: T('Did the Romans have snowball fights?', 'Did the Greeks have snowball fights?'),
    fact: T('Yes! The poet Martial wrote of a snowball (<i>nivea pila</i>) thrown in fun, and Romans used snow to cool their drinks: rich people kept snow from the mountains in deep pits all summer. Snow in Rome itself was rare, though, and a hard winter, when the Tiber froze, was remembered for years.',
      'The Greek word for a snowball fight is χιονομαχία (snow-battle). In Xenophon’s <i>Anabasis</i>, the Ten Thousand marched through deep snow in the mountains of Armenia: snow blinded some of them and froze their toes. Χιών (snow) gives us the name of the snowdrop flower, <i>Chionodoxa</i>, “glory of the snow”.'),
    bye: T('Bene pugnavistis! Well fought!', 'εὖ ἐμαχέσασθε! Well fought!'),
    fmt: t => `🎯 ${t.score} · 🧱 ${t.wall}`,
    init(G) { G.teams.forEach(t => { t.wall = 2; t.hit = 0; t.giant = false; }); },
    over: G => G.teams.some(t => t.hit >= LIVES),
    stage(G) {
      const fort = (t, i) => {
        const x = fortX(i), base = 250, bw = 140;
        let blocks = '';
        for (let k = 0; k < t.wall; k++) blocks += `<rect x="${x + (k % 2 ? 6 : 0)}" y="${base - 20 - k * 20}" width="${bw - 6}" height="19" rx="7" fill="#ffffff" stroke="#a9bfd6" stroke-width="2"/>`;
        const top = base - t.wall * 20;
        const face = `<text x="${x + bw / 2}" y="${top - 6}" font-size="44" text-anchor="middle">${t.hit >= LIVES ? '😵' : t.icon}</text>`;
        const flag = `<line x1="${x + (i ? bw - 10 : 10)}" y1="${base}" x2="${x + (i ? bw - 10 : 10)}" y2="${top - 70}" stroke="#7a5a3a" stroke-width="3"/><path d="M${x + (i ? bw - 10 : 10)} ${top - 70} l${i ? -34 : 34} 9 l${i ? 34 : -34} 9z" fill="${t.colour}"/>`;
        const hearts = Array.from({ length: LIVES }, (_, k) => `<text x="${x + bw / 2 + (k - 1) * 26}" y="34" font-size="20" text-anchor="middle">${k < LIVES - t.hit ? '💙' : '💥'}</text>`).join('');
        return `<g>${flag}${face}${blocks}${hearts}<text x="${x + bw / 2}" y="292" font-size="15" font-weight="700" text-anchor="middle" fill="#1f4f7a">${E(t.name)}</text></g>`;
      };
      return `<svg viewBox="0 0 640 300" role="img" aria-label="Two snow forts">
        <defs><linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c3e2"/><stop offset="1" stop-color="#eef4fb"/></linearGradient></defs>
        <rect width="640" height="300" fill="url(#hmSky)"/><path d="M0 120 L90 60 L160 110 L250 40 L340 115 L430 55 L520 105 L640 50 V200 H0Z" fill="#c9d5e6"/><path d="M228 54 L250 40 L272 58 L260 62 L250 54 L238 62Z M410 68 L430 55 L452 70 L440 73 L430 66 L420 73Z" fill="#fff"/>
        <path d="M0 230 Q160 205 320 228 T640 222 V300 H0Z" fill="#ffffff"/><path d="M0 262 Q200 248 400 262 T640 258 V300 H0Z" fill="#e6eef8"/>
        ${G.teams.map(fort).join('')}<circle id="hmBall" cx="-20" cy="-20" r="${anim && anim.giant ? 15 : 9}" fill="#fff" stroke="#8fb0d4" stroke-width="2"/></svg>`;
    },
    turn() {
      const t = team();
      if (t.cpu) return this.cpuTurn();
      frame(qLine());
      ask(ok => { if (!ok) msg('Your snowball fell apart in your hands!', false); }, ok => ok ? this.choose() : nextTurn(), { next: 'Next ▶' });
    },
    choose() {
      const t = team(), o = G.teams[1 - G.cur], giant = G.streak[G.cur] % 3 === 0;
      $('qa').innerHTML = `<h3>${giant ? '🌟 Three in a row: a giant snowball!' : 'Build or throw?'}</h3><div class="hm-choices">
        <button class="hm-choice" data-a="build"${t.wall >= MAXW ? ' disabled' : ''}><span class="e">🧱</span><b>${T('aedifica', 'οἰκοδόμει')}</b>Build your wall higher<small>${t.wall} / ${MAXW} blocks</small></button>
        <button class="hm-choice" data-a="throw"><span class="e">${giant ? '☄️' : '❄️'}</span><b>${T('iace', 'βάλλε')}</b>${giant ? 'Throw the giant snowball' : 'Throw a snowball'}<small>${o.wall ? `their wall: ${o.wall} block${o.wall === 1 ? '' : 's'}` : 'their wall is down!'}</small></button></div>`;
      $('qa').onclick = e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; $('qa').onclick = null; this.act(b.dataset.a, giant, () => later(nextTurn, 700)); };
    },
    act(a, giant, then) {
      const me = G.cur, t = G.teams[me], o = G.teams[1 - me];
      if (a === 'build') { t.wall = Math.min(MAXW, t.wall + 1); draw(); msg(`🧱 ${E(t.name)} built ${t.cpu ? 'their' : 'your'} wall up to ${t.wall}.`, true); return then(); }
      anim = { giant };
      draw();
      const sx = fortX(me) + 70, sy = 250 - t.wall * 20 - 30, tx = fortX(1 - me) + 70, ty = o.wall ? 250 - o.wall * 20 + 8 : 250 - 30;
      arc(document.getElementById('hmBall'), sx, sy, tx, ty, 120, 750, () => {
        anim = null;
        let text;
        if (o.wall) { const k = Math.min(o.wall, giant ? 2 : 1); o.wall -= k; text = `❄️ Splat! ${plural(k, 'block')} knocked off ${E(o.name)}’s wall.`; }
        else { o.hit++; t.score++; text = `🎯 A direct hit on ${E(o.name)}!`; }
        draw(); msg(text, !t.cpu);
        if (o.hit >= LIVES) { later(finish, 1200); return; }
        then();
      });
    },
    cpuTurn() {
      const t = team(), o = G.teams[0];
      frame(`<span class="muted">${E(t.icon)} ${E(t.name)} are making snowballs…</span>`);
      $('qa').innerHTML = '<p class="hm-big" style="text-align:center">⛄ …</p>';
      later(() => {
        const ok = Math.random() < 0.6;
        if (ok) G.streak[G.cur]++; else G.streak[G.cur] = 0;
        const giant = ok && G.streak[G.cur] % 3 === 0;
        const go = () => { $('qa').innerHTML = ''; $('hmAct').innerHTML = '<div class="row end"><button class="btn primary" id="hmMine">Your turn ▶</button></div>'; $('hmMine').onclick = nextTurn; $('hmMine').focus(); };
        if (!ok) { msg('The Snowmen’s snowball fell apart!', true); return go(); }
        const a = t.wall >= MAXW ? 'throw' : !o.wall ? 'throw' : t.wall < 2 ? 'build' : Math.random() < 0.6 ? 'throw' : 'build';
        this.act(a, giant, go);
      }, 1100);
    },
    result(G) {
      const [a, b] = G.teams;
      const win = a.score !== b.score ? (a.score > b.score ? a : b) : a.wall !== b.wall ? (a.wall > b.wall ? a : b) : null;
      const why = a.score === b.score && win ? ' Same number of hits, but a higher wall.' : '';
      if (b.cpu) return win === a ? { medal: '🏆', title: 'You beat the Snowmen!', big: `${a.score} – ${b.score}`, line: 'Victoria! The snow field is yours.' + why, winner: '', confetti: true }
        : win === b ? { medal: '⛄', title: 'The Snowmen win this time', big: `${a.score} – ${b.score}`, line: 'Have another go: build a strong wall first.' + why, winner: '' }
        : { medal: '🤝', title: 'A draw!', big: `${a.score} – ${b.score}`, line: 'Neither side could break through.', winner: '' };
      return { title: 'The snowball fight is over', line: 'Hits landed, then the height of the wall.', winner: win ? `Victoria! ${UI.teamLabel(win)} win with ${plural(win.score, 'hit')}${a.score === b.score ? ' and the higher wall' : ''}.` : 'A draw!', confetti: true };
    }
  };
};

/* ---------------- 3. WINTER MARKET ---------------- */
GAMES.market = () => {
  const STALLS = GREEK ? [['κάστανα', 'roast chestnuts', '🌰'], ['πλακοῦντες', 'honey cakes', '🍯'], ['λύχνοι', 'lamps', '🪔'], ['χλαῖναι', 'woollen cloaks', '🧣']]
    : [['castaneae', 'roast chestnuts', '🌰'], ['liba', 'honey cakes', '🍯'], ['cerei', 'wax tapers', '🕯️'], ['lacernae', 'woollen cloaks', '🧣']];
  const FOLK = ['👵', '🧔', '👩', '👴', '👧', '👦', '👨', '👩‍🦰', '🧓', '👱'];
  const CAP = 6, coin = T('denarii', 'obols');
  let gone = [];
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: '🏮', soloIcon: '🧑‍🍳',
    title: 'Winter Market', sub: T('Mercatus Hibernus · run a market stall', 'Ἡ χειμερινὴ ἀγορά · run a market stall'),
    motto: T('Emite! Emite!', 'ὠνεῖσθε, ὦ ἄνδρες!'),
    intro: T('The lamps are lit in the winter market and customers are queuing in the cold. Every right answer serves two customers at your stall, and each one pays. When the market bell rings, a rush of customers arrives and everyone pays double. But keep answering: a wrong answer and the customer at the front gets fed up and leaves.',
      'The lamps are lit in the winter agora and customers are queuing in the cold. Every right answer serves two customers at your stall, and each one pays. When the market bell rings, a rush of customers arrives and everyone pays double. But keep answering: a wrong answer and the customer at the front gets fed up and leaves.'),
    modes: [{ v: 'solo', label: '1 player' }, { v: 'teams', label: 'Teams: a stall each' }],
    ns: [10, 15, 20, 30], nDefault: 15, nLabel: 'Questions (each)', unit: T('denarius', 'obol'), go: 'Open the stalls',
    rules: ['Each turn two new customers join the queue at your stall.',
      `A right answer serves two customers (three if it is your third right answer in a row). Each pays 2 ${coin}.`,
      `Every fifth round the market bell rings: three customers arrive at once, and they pay double, 4 ${coin} each.`,
      'A wrong answer and the customer at the front leaves without buying. If more than six are queuing, the extra ones go elsewhere.',
      `The stall with the most ${coin} at the end wins.`],
    factTitle: T('Markets in winter', 'The Athenian agora'),
    fact: T('Roman shops (<i>tabernae</i>) opened straight onto the street, and on market days (<i>nundinae</i>, every ninth day) country people brought their goods into town. At the Saturnalia, a special market called the Sigillaria sold presents. Roast chestnuts were a Roman winter treat: Virgil mentions <i>castaneae molles</i>, soft chestnuts.',
      'The agora was the heart of Athens, where people shopped, argued and heard the news. Each kind of goods had its own corner, and officials called ἀγορανόμοι checked the weights and the quality. Small change was the obol: Athenians often carried their obols in their mouths!'),
    bye: T('Valete, mercatores! Goodbye, traders!', 'χαίρετε, ὦ ἔμποροι! Goodbye, traders!'),
    fmt: t => `🪙 ${t.score}`,
    init(G) { G.teams.forEach((t, i) => { t.stall = STALLS[i % STALLS.length]; t.queue = []; t.served = 0; }); gone = []; },
    stage(G) {
      const stripes = c => `background:repeating-linear-gradient(90deg, ${c} 0 18px, #fffaf0 18px 36px)`;
      return `<div class="hm-market"><div class="hm-lamps" aria-hidden="true">🏮🏮🏮🏮</div>${G.teams.map((t, i) => `<div class="hm-stall${i === G.cur && G.teams.length > 1 ? ' cur' : ''}">
        <div class="hm-awn" style="${stripes(t.colour)}"></div><div class="goods" aria-hidden="true">${t.stall[2].repeat(3)}</div>
        <div class="nm">${W(t.stall[0])}<br><span class="small muted">${E(t.stall[1])}</span></div>
        <div class="coins">🪙 ${t.score}</div><div class="small muted" style="text-align:center">${G.teams.length > 1 ? UI.teamLabel(t) : ''}</div>
        <div class="hm-queue" aria-label="${plural(t.queue.length, 'customer')} queuing">${t.queue.map(f => `<span>${f}</span>`).join('')}${i === G.cur ? gone.map(f => `<span class="left">${f}</span>`).join('') : ''}</div></div>`).join('')}</div>`;
    },
    turn() {
      const t = team(), rush = (round() + 1) % 5 === 0, come = rush ? 3 : 2;
      gone = [];
      for (let i = 0; i < come; i++) t.queue.push(pick(FOLK));
      const away = Math.max(0, t.queue.length - CAP); if (away) gone = t.queue.splice(CAP);
      frame(qLine());
      if (rush) $('qa').insertAdjacentHTML('beforebegin', '<div class="hm-event warm">🔔 The market bell! A rush of customers, and they all pay double.</div>');
      if (away) msg(`The queue is too long: ${plural(away, 'customer')} went to another stall.`, false);
      ask((ok) => {
        gone = [];
        if (ok) {
          const n = Math.min(t.queue.length, G.streak[G.cur] % 3 === 0 ? 3 : 2), pay = (rush ? 4 : 2) * n;
          t.queue.splice(0, n); t.score += pay; t.served += n;
          draw(); msg(n ? `🪙 You served ${plural(n, 'customer')}: +${pay} ${coin}.` : 'No one was waiting, but they will come!', true);
        } else if (t.queue.length) { gone = t.queue.splice(0, 1); draw(); msg('😤 The customer at the front got fed up and left.', false); }
      }, nextTurn, { next: 'Next ▶' });
    },
    result(G) {
      const t = G.teams[0];
      if (G.teams.length > 1) return { title: 'The market closes', line: `The stalls are packed away for the night.`, confetti: true };
      return { medal: medalOf(t.score, 4.2 * G.n, 3 * G.n), title: 'The market closes', big: `🪙 ${t.score}`, line: `You served ${plural(t.served, 'customer')} and took ${t.score} ${coin}.`, confetti: t.score >= 3 * G.n };
    }
  };
};

/* ---------------- 4. THE FROZEN RIVER ---------------- */
GAMES.river = () => {
  const FLOES = 8, END = FLOES + 1, THIN = [3, 6], SECS = 15;
  let timer = null;
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: '🧊', soloIcon: '🧑‍🦯',
    title: 'The Frozen River', sub: T('Flumen Gelatum · cross the ice', 'Ὁ ποταμὸς πεπηγώς · cross the ice'),
    motto: T('Danuvius gelatus est!', 'ὁ ποταμὸς πέπηγεν!'),
    intro: T('The Danube has frozen solid, and you must carry a letter across the ice to the poet Ovid in his lonely exile at Tomis. Each right answer takes you onto the next ice floe. Get one wrong and the floe cracks under you, and you slide back. On the thin ice, answer quickly or it will not hold you!',
      'The Scythians’ river has frozen solid, just as Herodotus said, and you must carry a message across the ice. Each right answer takes you onto the next ice floe. Get one wrong and the floe cracks under you, and you slide back. On the thin ice, answer quickly or it will not hold you!'),
    modes: [{ v: 'solo', label: '1 player' }, { v: 'teams', label: 'Teams: race across' }],
    ns: [12, 16, 24], nDefault: 16, nLabel: 'Questions (each, at most)', unit: 'floe', go: 'Step onto the ice',
    rules: [`There are ${FLOES} ice floes between the banks. A right answer moves you onto the next one.`,
      'A wrong answer cracks the floe, and you slide back one.',
      `Floes ${THIN.join(' and ')} are thin ice: to step onto them, answer right within ${SECS} seconds.`,
      'Reach the far bank before the questions run out. With teams, the first to cross wins; if two cross in the same round, they share the win.'],
    factTitle: T('Ovid and the frozen Danube', 'Herodotus and the frozen north'),
    fact: T('The poet Ovid was sent into exile by Augustus to Tomis, on the Black Sea. He wrote miserable poems home about the cold: wine froze into the shape of the jar, beards jingled with ice, and the Danube froze so hard that wagons drawn by oxen crossed it, and enemy horsemen rode over it to raid.',
      'Herodotus wrote that in Scythia, north of the Black Sea, the winter lasted eight months and the sea froze, so that the Scythians drove their wagons across the ice. He also said the air there was full of feathers, which he decided must really be snow.'),
    bye: T('Cave glaciem! Mind the ice!', 'φυλάττου τὸν κρύσταλλον! Mind the ice!'),
    fmt: t => t.pos >= END ? '🏁 across!' : `🧊 ${t.pos} / ${FLOES}`,
    init(G) { G.teams.forEach(t => { t.pos = 0; t.cracks = new Set(); t.at = null; }); },
    over: G => G.teams.some(t => t.pos >= END),
    stage(G) {
      const n = G.teams.length, top = 40, lane = Math.min(70, 230 / n), x0 = 110, gap = (520 - x0) / END;
      const lanes = G.teams.map((t, i) => {
        const y = top + 20 + i * lane + lane / 2;
        const floes = Array.from({ length: FLOES }, (_, k) => { const f = k + 1, x = x0 + f * gap - gap / 2, thin = THIN.includes(f);
          return `<ellipse cx="${x}" cy="${y}" rx="${gap * .42}" ry="${Math.min(22, lane * .34)}" fill="${thin ? '#f4fbff' : '#dff0fb'}" stroke="${thin ? '#7fb2e0' : '#a9cde8'}" stroke-width="2"${thin ? ' stroke-dasharray="5 4"' : ''}/>${t.cracks.has(f) ? `<path d="M${x - 10} ${y - 6} l6 5 l-3 4 l8 3 l5 -6" fill="none" stroke="#4a78a8" stroke-width="2"/>` : ''}${thin ? `<text x="${x}" y="${y + 4}" font-size="10" text-anchor="middle" fill="#4a78a8">thin</text>` : ''}`; }).join('');
        const tx = t.pos === 0 ? 60 : t.pos >= END ? 575 : x0 + t.pos * gap - gap / 2;
        return `<g>${floes}<text x="${tx}" y="${y + 12}" font-size="${Math.min(34, lane * .55)}" text-anchor="middle" class="${t.at ? 'hm-pop' : ''}">${t.icon}</text>
          ${n > 1 ? `<circle cx="${tx + 16}" cy="${y - 14}" r="6" fill="${t.colour}" stroke="#fff" stroke-width="2"/>` : ''}</g>`;
      }).join('');
      const h = top + 40 + n * lane;
      return `<svg viewBox="0 0 640 ${Math.max(300, h + 40)}" role="img" aria-label="A frozen river with ice floes">
        <rect width="640" height="${Math.max(300, h + 40)}" fill="#e9f2fb"/>
        <rect x="95" y="${top}" width="440" height="${n * lane + 40}" fill="#8fc0e6"/><path d="M95 ${top} q110 14 220 0 t220 0" fill="none" stroke="#c8e2f5" stroke-width="3"/>
        <path d="M0 ${top - 10} H110 Q90 ${h / 2} 110 ${Math.max(300, h + 40)} H0Z" fill="#ffffff"/><path d="M640 ${top - 10} H525 Q545 ${h / 2} 525 ${Math.max(300, h + 40)} H640Z" fill="#ffffff"/>
        <text x="50" y="${top + 6}" font-size="13" text-anchor="middle" fill="#1f4f7a" font-weight="700">start</text>
        <text x="590" y="${top + 6}" font-size="13" text-anchor="middle" fill="#1f4f7a" font-weight="700">${T('Tomis', 'far bank')}</text>
        <text x="590" y="${h + 10}" font-size="30" text-anchor="middle">${T('🏰', '🛖')}</text><text x="40" y="${h + 10}" font-size="26" text-anchor="middle">🌲</text>
        <text x="320" y="${top - 12}" font-size="14" text-anchor="middle" fill="#1f4f7a" font-style="italic">${T('Danuvius', 'the frozen river')}</text>${lanes}</svg>`;
    },
    turn() {
      const t = team(), nextF = t.pos + 1, thin = THIN.includes(nextF);
      G.teams.forEach(x => { x.at = null; });
      if (t.pos >= END) return nextTurn();
      frame(qLine());
      if (thin) $('qa').insertAdjacentHTML('beforebegin', `<div class="hm-event">🧊 Thin ice ahead! Answer right in <b id="hmSecs">${SECS}</b> seconds to step onto it.</div>`);
      let left = SECS; clearInterval(timer);
      if (thin) timer = setInterval(() => { left--; const s = $('hmSecs'); if (s) s.textContent = Math.max(0, left); if (left <= 0) clearInterval(timer); }, 1000);
      ask((ok, secs) => {
        clearInterval(timer);
        if (ok && thin && secs > SECS) { msg('Too slow! The thin ice creaked, so you stayed where you were.', false); return; }
        if (ok) { t.pos++; t.at = true; draw(); msg(t.pos >= END ? '🏁 You reached the far bank!' : `You stepped onto floe ${t.pos}.`, true); }
        else { t.cracks.add(t.pos); if (t.pos > 0) t.pos--; t.at = true; draw(); msg('💥 Crack! You slid back.', false); }
      }, nextTurn, { next: 'Next ▶' });
    },
    result(G) {
      G.teams.forEach(t => { t.score = Math.min(t.pos, END); });
      const t = G.teams[0], won = G.teams.filter(x => x.pos >= END);
      if (G.teams.length > 1) {
        const line = won.length ? `${won.map(UI.teamLabel).join(' and ')} reached the far bank!` : 'No one reached the far bank, so the furthest across wins.';
        return { title: 'Across the ice', line, winner: won.length ? `Victoria! ${won.map(UI.teamLabel).join(' and ')}!` : UI.winnerLine(G.teams, 'floe'), confetti: true };
      }
      return t.pos >= END ? { medal: '🏁', title: 'You crossed the river!', line: T('Ovid will have his letter. He will be very glad of news from Rome.', 'Your message is delivered across the ice.'), bye: T('Epistula tradita est! The letter is delivered!', 'ἡ ἐπιστολὴ ἀποδέδοται! The message is delivered!'), confetti: true }
        : { medal: '🧊', title: 'The ice is melting!', big: `${t.pos} / ${FLOES}`, line: 'You did not reach the far bank this time. Have another go!' };
    }
  };
};

/* ---------------- 5. KEEP THE HEARTH ---------------- */
GAMES.hearth = () => {
  const MAX = 10, FAST = 8;
  let lastLog = 0;
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: '🔥', soloIcon: '🪵',
    title: 'Keep the Hearth', sub: T('Custos Foci · the longest night', 'Φύλαξ τῆς ἑστίας · the longest night'),
    motto: T('Bruma: the longest night', 'The longest night'),
    intro: T('It is the night of the bruma, the shortest day and the longest night of the year. Keep the household fire burning until dawn: every right answer puts a log on the hearth, and a quick answer adds a big dry one. The fire burns down a little every hour, and cold winds blow in from time to time. If it goes out, the house goes cold and the Lares will not be pleased!',
      'It is the longest night of the year. Keep the fire of Hestia burning in the hearth until dawn: every right answer puts a log on it, and a quick answer adds a big dry one. The fire burns down a little every hour, and cold winds blow in from time to time. If it goes out, the house goes cold: and Hestia’s fire must never go out!'),
    modes: [{ v: 'solo', label: '1 player or the whole class' }, { v: 'teams', label: 'Teams take turns at the fire' }],
    ns: [10, 15, 20, 30], nDefault: 15, nLabel: 'Hours of the night (questions each)', unit: 'log', go: 'Light the fire',
    rules: ['The fire starts half-way up its warmth meter. After every question, it burns down by one.',
      `A right answer adds a log (+2). Answer right within ${FAST} seconds for a big dry log (+3).`,
      'Every fifth hour a cold wind blows, and the fire burns down by two instead.',
      `The warmth meter only goes up to ${MAX}. If the fire goes out, the night is lost!`,
      'With teams, everyone keeps the same fire alight; the team that added the most logs wins.'],
    factTitle: T('Vesta and the hearth', 'Hestia and the hearth'),
    fact: T('The hearth (<i>focus</i>) was the heart of a Roman home: the family ate beside it and made offerings there to the Lares and Penates, the household gods. In the Temple of Vesta in the Forum, the Vestal Virgins kept a sacred fire alight for the whole of Rome. If it ever went out, it was a terrible omen, and the Vestal on duty was whipped. The word <i>focus</i> gives us “focus”, the centre of things, and the French <i>feu</i>, fire.',
      'Hestia (Ἑστία) was the goddess of the hearth, and her name is the Greek word for it. Every Greek home had a hearth at its centre, and every city kept a common hearth in its town hall, the πρυτανεῖον, whose fire never went out. When Greeks set up a new city, they carried fire from the old city’s hearth to light the new one. Hestia always received the first offering at a sacrifice.'),
    bye: T('Sol redit! The sun returns: the days will get longer now.', 'ἥλιος ἀνέτειλεν! The sun has risen: the days will get longer now.'),
    fmt: t => `🪵 ${t.score}`,
    init(G) { G.heat = 5; G.out = false; G.hour = 0; lastLog = 0; },
    over: G => G.out,
    stage(G) {
      const k = G.out ? 0 : Math.max(.15, G.heat / MAX), done = G.hour / G.n, dawn = G.hour >= G.n && !G.out;
      const sky = dawn ? '<linearGradient id="hmWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa8e0"/><stop offset="1" stop-color="#ffc58a"/></linearGradient>'
        : '<linearGradient id="hmWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a3a"/><stop offset="1" stop-color="#2c3d6e"/></linearGradient>';
      const flames = G.out ? '<path d="M320 218 q-14 -30 4 -60 q10 30 -4 60 M300 210 q-18 -24 -2 -48" fill="none" stroke="#9aa4b2" stroke-width="5" opacity=".7"/>'
        : `<g transform="translate(320 232) scale(${(.45 + .75 * k).toFixed(2)}) translate(-320 -232)">
          <path class="hm-flame" d="M320 232 C270 232 262 190 290 160 C292 182 302 186 306 176 C300 146 318 120 334 104 C332 140 370 150 360 196 C372 188 376 176 376 168 C394 196 380 232 320 232Z" fill="#f08a24"/>
          <path class="hm-flame b" d="M320 232 C292 232 286 204 302 186 C306 198 314 198 314 190 C312 170 324 158 334 146 C334 170 356 180 350 206 C356 202 360 196 360 192 C368 212 356 232 320 232Z" fill="#ffc43d"/>
          <path class="hm-flame c" d="M320 232 C306 232 302 218 310 208 C314 214 318 212 318 206 C318 196 324 190 330 184 C332 198 344 204 340 218 C344 216 346 212 346 210 C350 222 342 232 320 232Z" fill="#fff1a8"/></g>`;
      const glow = G.out ? '' : `<circle cx="320" cy="200" r="${(90 + 90 * k).toFixed(0)}" fill="#ffb347" opacity="${(.12 + .2 * k).toFixed(2)}"/>`;
      const meter = Array.from({ length: MAX }, (_, i) => `<rect x="${590}" y="${262 - i * 22}" width="26" height="18" rx="4" fill="${i < G.heat && !G.out ? (i < 3 ? '#f08a24' : i < 7 ? '#f7b733' : '#ffd75e') : '#d7dde6'}"/>`).join('');
      const gods = GREEK ? '<rect x="70" y="180" width="70" height="56" rx="4" fill="#efe6d6" stroke="#9a8a6a" stroke-width="2"/><text x="105" y="218" font-size="26" text-anchor="middle">🏺</text><text x="105" y="172" font-size="12" text-anchor="middle" fill="#efe6d6">Ἑστία</text>'
        : '<path d="M60 236 V172 L105 146 L150 172 V236Z" fill="#efe6d6" stroke="#9a8a6a" stroke-width="2"/><rect x="74" y="178" width="62" height="46" fill="#6b3d1c"/><text x="92" y="214" font-size="22" text-anchor="middle">🧍</text><text x="118" y="214" font-size="22" text-anchor="middle">🧍</text><text x="105" y="140" font-size="12" text-anchor="middle" fill="#efe6d6">Lares</text>';
      return `<svg viewBox="0 0 640 300" role="img" aria-label="A hearth fire${G.out ? ' that has gone out' : ''}, warmth ${G.heat} out of ${MAX}">
        <defs>${sky}</defs><rect width="640" height="300" fill="${dawn ? '#6b4a34' : '#3a2a22'}"/>${glow}
        <rect x="380" y="24" width="180" height="120" rx="8" fill="url(#hmWin)" stroke="#8a6a4a" stroke-width="6"/>
        ${dawn ? '<circle cx="470" cy="150" r="30" fill="#ffd36b"/>' : `<circle cx="${(380 + 180 * done).toFixed(0)}" cy="${(70 - 30 * Math.sin(Math.PI * done)).toFixed(0)}" r="13" fill="#fff6d6"/><circle cx="410" cy="44" r="1.6" fill="#fff"/><circle cx="520" cy="60" r="1.4" fill="#fff"/><circle cx="470" cy="38" r="1.2" fill="#fff"/><circle cx="540" cy="110" r="1.4" fill="#fff"/>`}
        <path d="M470 24 V144 M380 84 H560" stroke="#8a6a4a" stroke-width="4"/><path d="M380 120 q30 -14 60 0 t60 0 t60 0 V144 H380Z" fill="#fff" opacity=".9"/>
        ${gods}<path d="M210 260 V150 Q320 70 430 150 V260Z" fill="#7d6b5e" stroke="#5a4a3e" stroke-width="4"/><path d="M240 260 V170 Q320 108 400 170 V260Z" fill="#1e1410"/>
        <rect x="190" y="252" width="260" height="20" fill="#9a8878" stroke="#5a4a3e" stroke-width="3"/>
        <rect x="268" y="228" width="104" height="14" rx="7" fill="#8a5a2b" transform="rotate(-8 320 235)"/><rect x="268" y="228" width="104" height="14" rx="7" fill="#7a4a22" transform="rotate(10 320 235)"/>${flames}
        <rect y="272" width="640" height="28" fill="#5a4636"/><text x="603" y="290" font-size="14" text-anchor="middle">${G.out ? '🥶' : '🔥'}</text>
        ${meter}<text x="480" y="170" font-size="14" fill="#ffe7b8" text-anchor="middle">${dawn ? 'Dawn!' : `hour ${Math.min(G.hour + 1, G.n)} of ${G.n}`}</text>
        ${lastLog ? `<text x="320" y="96" font-size="22" font-weight="700" fill="#ffe7b8" text-anchor="middle" class="hm-pop">+${lastLog} 🪵</text>` : ''}</svg>`;
    },
    turn() {
      const t = team(), wind = (round() + 1) % 5 === 0;
      lastLog = 0;
      frame(`${qLine()}<span class="hm-big">🔥 ${G.heat} / ${MAX}</span>`);
      if (wind) $('qa').insertAdjacentHTML('beforebegin', '<div class="hm-event">🌬️ A cold wind blows down the chimney: the fire will burn down by two this hour.</div>');
      ask((ok, secs) => {
        let add = 0;
        if (ok) { add = secs <= FAST ? 3 : 2; t.score += add; }
        G.heat = Math.min(MAX, G.heat + add) - (wind ? 2 : 1);
        lastLog = add;
        if (G.heat <= 0) { G.heat = 0; G.out = true; }
        if (G.cur === G.teams.length - 1) G.hour++;
        draw();
        msg(G.out ? '🥶 Oh no! The fire has gone out.' : ok ? (add === 3 ? '🪵 A quick answer: a big dry log!' : '🪵 You put a log on the fire.') : 'No log this time: the fire burns lower.', G.out ? false : ok);
      }, () => G.out ? finish() : nextTurn(), { next: 'Next ▶' });
    },
    result(G) {
      if (G.out) return { medal: '🥶', title: 'The fire went out', line: `It burned for ${plural(G.hour, 'hour')} of the night. Have another go!` };
      return { medal: '🌅', title: 'Dawn!', big: `🔥 ${G.heat} / ${MAX}`, line: `You kept the fire alight all night. ${T('Sol Invictus, the Unconquered Sun, is reborn.', 'The sun has come back.')}`, confetti: true };
    }
  };
};

/* ---------------- 6. WINTER DELIVERIES ---------------- */
GAMES.delivery = () => {
  /* [name, English, x, y, pass?] */
  const STOPS = GREEK ? [
    ['Πειραιεύς', 'Piraeus', 90, 70], ['Αἴγινα', 'Aegina', 60, 150], ['Σούνιον', 'Sounion', 160, 130], ['Κέως', 'Keos', 220, 180], ['Δῆλος', 'Delos', 330, 150, 1],
    ['Νάξος', 'Naxos', 380, 220], ['Πάρος', 'Paros', 300, 240], ['Θήρα', 'Thera', 400, 310, 1], ['Κνωσός', 'Knossos', 520, 360]]
    : [
    ['Roma', 'Rome', 70, 60], ['Aricia', 'Aricia', 120, 110], ['Forum Appii', 'Forum of Appius', 160, 165], ['Tarracina', 'Tarracina', 205, 220, 1], ['Capua', 'Capua', 290, 250],
    ['Beneventum', 'Beneventum', 360, 215], ['Trivicum', 'Trivicum', 420, 175, 1], ['Canusium', 'Canusium', 480, 230], ['Brundisium', 'Brundisium', 570, 320]];
  const LAST = STOPS.length - 1;
  const passWord = GREEK ? 'stormy sea' : 'snowy pass';
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: GREEK ? '⛵' : '🫏', soloIcon: GREEK ? '⛵' : '🫏',
    title: 'Winter Deliveries', sub: T('Cursus Plaustrorum · a mule cart down the Via Appia', 'Ὁ περίπλους · a ship round the islands'),
    motto: T('Via Appia, regina viarum', 'πλεῖν χειμῶνος: sailing in winter'),
    intro: T('Load your mule cart with parcels and set off down the Via Appia, the queen of roads, from Rome to Brundisium. Every stop is a question: answer it right to deliver a parcel and move on. On the snowy mountain passes you need two right answers to get through. Race the other carts!',
      'Load your ship with parcels and sail from Piraeus round the islands to Crete. Every stop is a question: answer it right to deliver a parcel and sail on. On the stormy stretches of sea you need two right answers to get through. Race the other ships!'),
    modes: [{ v: 'solo', label: '1 player' }, { v: 'teams', label: GREEK ? 'Teams: race the ships' : 'Teams: race the carts' }],
    ns: [12, 16, 24], nDefault: 16, nLabel: 'Questions (each, at most)', unit: 'parcel', go: GREEK ? 'Set sail' : 'Hitch up the mule',
    rules: [`There are ${LAST} stops after the start. A right answer delivers a parcel and takes you to the next stop.`,
      `The ${passWord}s (marked ❄️) need two right answers to get through.`,
      'A wrong answer and you are stuck for a turn.',
      `Reach ${STOPS[LAST][0]} before the questions run out. With teams, the first there wins; if two arrive in the same round, they share the win.`],
    factTitle: T('Horace’s journey to Brundisium', 'Sailing in winter'),
    fact: T('In 37 BC the poet Horace travelled from Rome to Brundisium along the Via Appia, and wrote a funny poem about it. At Forum Appii the water was so bad he went without supper; a lazy boatman fell asleep and let the mule wander off; and near Trivicum, in the snowy mountains, a smoky fire of wet wood made everyone cry.',
      'Greek sailors did not like to sail in winter. Hesiod advised leaving your ship on the beach with its hull packed with stones against the wind, and waiting for spring. The sailing season ran from about April to October, so a winter voyage round the Cyclades, with Delos in the middle, took a brave captain.'),
    bye: T('Valete, viatores! Goodbye, travellers!', 'χαίρετε, ὦ ναῦται! Goodbye, sailors!'),
    fmt: t => t.pos >= LAST ? '🏁 arrived!' : `📦 ${t.pos} / ${LAST}`,
    init(G) { G.teams.forEach(t => { t.pos = 0; t.half = false; t.moved = false; }); },
    over: G => G.teams.some(t => t.pos >= LAST),
    stage(G) {
      const path = STOPS.map((s, i) => `${i ? 'L' : 'M'}${s[2]} ${s[3]}`).join(' ');
      const land = GREEK ? '<rect width="640" height="400" fill="#8fc0e6"/><path d="M0 0 H200 Q160 50 120 40 Q60 90 20 60 L0 80Z" fill="#e7eef5"/><path d="M430 380 Q520 340 640 360 V400 H420Z" fill="#e7eef5"/>'
        + STOPS.slice(1).map(s => `<ellipse cx="${s[2]}" cy="${s[3] + 6}" rx="30" ry="16" fill="#f4f7fb" stroke="#c9d6e4" stroke-width="2"/>`).join('')
        : '<rect width="640" height="400" fill="#8fc0e6"/><path d="M0 0 H640 V250 Q600 300 600 330 Q560 300 520 260 Q440 250 380 300 Q300 320 230 270 Q170 240 120 170 Q60 120 0 110Z" fill="#f4f7fb"/><path d="M300 40 l40 -36 l40 36Z M380 120 l36 -40 l36 40Z M430 150 l30 -30 l30 30Z" fill="#c9d6e4"/><path d="M328 18 l12 -14 l12 14 l-6 -2 l-6 4 l-6 -4Z M404 92 l12 -12 l12 12 l-6 -2 l-6 4Z" fill="#fff"/>';
      const stops = STOPS.map((s, i) => `<g><circle cx="${s[2]}" cy="${s[3]}" r="${i === 0 || i === LAST ? 11 : 8}" fill="${s[4] ? '#e4f1ff' : '#fffaf0'}" stroke="${s[4] ? '#2f7fc1' : '#8a5a2b'}" stroke-width="3"/>${s[4] ? `<text x="${s[2]}" y="${s[3] + 5}" font-size="12" text-anchor="middle">❄️</text>` : ''}
        <text x="${s[2]}" y="${s[3] + 26}" font-size="13" text-anchor="middle" fill="#3a2a10" font-weight="700" ${GREEK ? 'font-family="Gentium Book Plus, serif"' : 'font-style="italic"'} paint-order="stroke" stroke="#fffbe9" stroke-width="3">${E(s[0])}</text>
        ${G.teams.map((t, k) => t.pos >= i && i > 0 ? `<rect x="${s[2] - 18 + k * 9}" y="${s[3] - 26}" width="8" height="8" rx="1" fill="${t.colour}" stroke="#fff"/>` : '').join('')}</g>`).join('');
      const tokens = G.teams.map((t, k) => { const a = STOPS[t.pos], b = STOPS[Math.min(LAST, t.pos + 1)], f = t.half ? .5 : 0;
        const x = a[2] + (b[2] - a[2]) * f + (k - (G.teams.length - 1) / 2) * 16, y = a[3] + (b[3] - a[3]) * f - 4;
        return `<g class="${t.moved ? 'hm-pop' : ''}"><circle cx="${x}" cy="${y - 10}" r="15" fill="${t.colour}" opacity=".85" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y - 3}" font-size="19" text-anchor="middle">${GREEK ? '⛵' : '🫏'}</text></g>`; }).join('');
      return `<svg viewBox="0 0 640 400" role="img" aria-label="A map of the route">${land}<path d="${path}" fill="none" stroke="${GREEK ? '#fff' : '#b08a4a'}" stroke-width="4" stroke-dasharray="${GREEK ? '6 8' : '10 6'}"/>${stops}${tokens}
        <text x="625" y="24" font-size="13" text-anchor="end" fill="#1f4f7a" font-style="italic">${T('Via Appia', 'Αἰγαῖον πέλαγος')}</text></svg>`;
    },
    turn() {
      const t = team(); G.teams.forEach(x => { x.moved = false; });
      if (t.pos >= LAST) return nextTurn();
      const nx = STOPS[t.pos + 1], pass = !!nx[4];
      frame(`${qLine()}<span class="hm-big">→ ${E(nx[0])}</span>`);
      if (pass) $('qa').insertAdjacentHTML('beforebegin', `<div class="hm-event">❄️ The road to ${E(nx[0])} crosses a ${passWord}: you need two right answers${t.half ? ', and you have one already!' : '.'}</div>`);
      ask(ok => {
        if (!ok) { msg(GREEK ? '🌊 Head winds! The ship stays in harbour.' : '❄️ Stuck in a snowdrift! The cart stays put.', false); return; }
        if (pass && !t.half) { t.half = true; t.moved = true; draw(); msg(`Half-way through the ${passWord}!`, true); return; }
        t.half = false; t.pos++; t.moved = true; t.score = t.pos; draw();
        msg(t.pos >= LAST ? `🏁 You reached ${E(nx[0])}!` : `📦 Parcel delivered at ${E(nx[0])} (${E(nx[1])}).`, true);
      }, nextTurn, { next: 'Next ▶' });
    },
    result(G) {
      G.teams.forEach(t => { t.score = t.pos; });
      const t = G.teams[0], won = G.teams.filter(x => x.pos >= LAST);
      if (G.teams.length > 1) return { title: 'The deliveries are done', line: won.length ? `${won.map(UI.teamLabel).join(' and ')} reached ${E(STOPS[LAST][0])}!` : `No one reached ${E(STOPS[LAST][0])}, so the most parcels delivered wins.`, winner: won.length ? `Victoria! ${won.map(UI.teamLabel).join(' and ')}!` : UI.winnerLine(G.teams, 'parcel'), confetti: true };
      return t.pos >= LAST ? { medal: '🏁', title: `You reached ${E(STOPS[LAST][0])}!`, line: `Every parcel was delivered.`, bye: T('Omnia tradita sunt! Everything is delivered!', 'πάντα ἀποδέδοται! Everything is delivered!'), confetti: true }
        : { medal: '📦', title: 'Out of time', big: `${t.pos} / ${LAST}`, line: `You got as far as ${E(STOPS[t.pos][0])}. Have another go!` };
    }
  };
};

/* ---------------- 7. GINGERBREAD TEMPLE ---------------- */
GAMES.temple = () => {
  /* [word, English, what it is] */
  const PIECES = GREEK ? [
    ['κρηπίς', 'the steps', 'A Greek temple stands on three big steps, the κρηπίς.'],
    ['κίων', 'a column', 'Doric columns (κίονες) have no base and are fluted with sharp ridges.'], ['κίων', 'a column', 'The Parthenon has eight columns across the front.'],
    ['κίων', 'a column', 'Columns get slightly thinner towards the top, and bulge a little in the middle so they look straight.'], ['κίων', 'a column', 'The fourth column: the front is ready for its capitals.'],
    ['κιόκρανα', 'the capitals', 'Doric capitals are plain cushions of stone. Ionic ones have curling scrolls.'],
    ['ἐπιστύλιον', 'the architrave', 'The ἐπιστύλιον, the beam “on the columns”, is the lowest part of the roof structure.'],
    ['ζωφόρος', 'the frieze', 'The frieze has triglyphs and metopes. The Parthenon’s metopes showed gods fighting giants.'],
    ['ἀέτωμα', 'the pediment', 'The triangle of the pediment is called the ἀέτωμα, the “eagle”, because it looks like spread wings.'],
    ['κέραμοι', 'the roof tiles', 'Big temples had roof tiles of marble; ordinary houses had tiles of baked clay.'],
    ['ἀκρωτήρια', 'the roof statues', 'Acroteria are the statues on the corners and the top of the pediment.'],
    ['βωμός', 'the altar', 'The altar stood outside, in front of the temple: sacrifices happened in the open air.']]
    : [
    ['podium', 'the podium', 'A Roman temple stands on a high platform, the podium.'],
    ['gradus', 'the steps', 'Roman temples have steps only at the front, so you see them face on.'],
    ['columna', 'a column', 'Many Roman temples use Corinthian columns, with leaves on top.'], ['columna', 'a column', 'A temple with four columns across the front is called tetrastyle.'],
    ['columna', 'a column', 'The columns hold up the porch, the pronaos.'], ['columna', 'a column', 'The fourth column: the front is ready for its capitals.'],
    ['capitula', 'the capitals', 'Corinthian capitals are carved with acanthus leaves. Our word “capital” comes from caput, a head.'],
    ['epistylium', 'the architrave', 'The architrave is the beam that sits on top of the columns.'],
    ['zophorus', 'the frieze', 'The frieze often carried an inscription naming who built the temple.'],
    ['fastigium', 'the pediment', 'The fastigium is the triangle above the porch: only temples (and Caesar!) were allowed one.'],
    ['tegulae', 'the roof tiles', 'Roman roofs used flat tegulae with curved imbrices over the joins. Snow sits nicely on them.'],
    ['ara', 'the altar', 'The altar stood outside, in front of the steps: sacrifices happened in the open air.']];
  const ALL = PIECES.length;
  let fresh = -1;
  const BIS = '#cf8a4a', DARK = '#8a5226', ICE = '#ffffff';
  const icing = (d, w) => `<path d="${d}" fill="none" stroke="${ICE}" stroke-width="${w || 3}" stroke-linecap="round" stroke-dasharray="1 6"/>`;
  function templeSVG(n, colour, label) {
    const p = i => n > i ? (fresh === i ? ' class="hm-pop"' : '') : null;
    const g = (i, s) => p(i) === null ? '' : `<g${p(i)}>${s}</g>`;
    const cx = [78, 126, 174, 222];
    let s = '';
    if (GREEK) {
      s += g(0, `<rect x="30" y="226" width="240" height="12" rx="3" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><rect x="38" y="214" width="224" height="12" rx="3" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><rect x="46" y="202" width="208" height="12" rx="3" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing('M50 206 H250')}`);
      cx.forEach((x, k) => { s += g(1 + k, `<rect x="${x - 11}" y="${p(5) === null ? 112 : 120}" width="22" height="${p(5) === null ? 90 : 82}" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing(`M${x - 4} 126 V196 M${x + 4} 126 V196`, 2)}`); });
      s += g(5, cx.map(x => `<rect x="${x - 16}" y="108" width="32" height="12" rx="5" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>`).join(''));
      s += g(6, `<rect x="48" y="94" width="204" height="14" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing('M52 101 H248')}`);
      s += g(7, `<rect x="48" y="78" width="204" height="16" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${56 + k * 33}" y="80" width="8" height="12" fill="${['#d9483b', '#2f7fc1', '#2f9e44'][k % 3]}" rx="2"/>`).join('')}`);
      s += g(8, `<path d="M40 78 L150 36 L260 78Z" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><circle cx="150" cy="62" r="6" fill="#d9483b"/>`);
      s += g(9, `<path d="M36 80 L150 32 L264 80" fill="none" stroke="${ICE}" stroke-width="7" stroke-linejoin="round"/>${icing('M60 70 L150 44 L240 70', 3)}`);
      s += g(10, `<text x="150" y="34" font-size="16" text-anchor="middle">⭐</text><text x="38" y="80" font-size="14" text-anchor="middle">🍬</text><text x="262" y="80" font-size="14" text-anchor="middle">🍬</text>`);
      s += g(11, `<rect x="128" y="242" width="44" height="14" rx="3" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><text x="150" y="242" font-size="14" text-anchor="middle">🔥</text>`);
    } else {
      s += g(0, `<rect x="40" y="186" width="220" height="50" rx="4" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing('M44 192 H256')}${icing('M44 230 H256', 2)}`);
      s += g(1, `${[0, 1, 2, 3].map(k => `<rect x="${110 - k * 3}" y="${190 + k * 12}" width="${80 + k * 6}" height="12" fill="#e0a868" stroke="${DARK}" stroke-width="1.5"/>`).join('')}`);
      cx.forEach((x, k) => { s += g(2 + k, `<rect x="${x - 10}" y="${p(6) === null ? 106 : 116}" width="20" height="${p(6) === null ? 80 : 70}" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><rect x="${x - 14}" y="180" width="28" height="7" rx="2" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing(`M${x} 122 V176`, 2)}`); });
      s += g(6, cx.map(x => `<path d="M${x - 15} 116 q5 -14 15 -10 q10 -4 15 10Z" fill="#7fae4a" stroke="${DARK}" stroke-width="1.5"/>`).join(''));
      s += g(7, `<rect x="52" y="92" width="196" height="14" fill="${BIS}" stroke="${DARK}" stroke-width="2"/>${icing('M56 99 H244')}`);
      s += g(8, `<rect x="52" y="76" width="196" height="16" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><text x="150" y="89" font-size="10" text-anchor="middle" fill="${ICE}" font-weight="700" letter-spacing="1">S·P·Q·R</text>`);
      s += g(9, `<path d="M44 76 L150 34 L256 76Z" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><circle cx="150" cy="60" r="6" fill="#d9483b"/><circle cx="120" cy="66" r="4" fill="#2f9e44"/><circle cx="180" cy="66" r="4" fill="#2f9e44"/>`);
      s += g(10, `<path d="M40 78 L150 30 L260 78" fill="none" stroke="${ICE}" stroke-width="7" stroke-linejoin="round"/>${icing('M64 68 L150 42 L236 68', 3)}`);
      s += g(11, `<rect x="16" y="240" width="40" height="16" rx="3" fill="${BIS}" stroke="${DARK}" stroke-width="2"/><text x="36" y="240" font-size="14" text-anchor="middle">🔥</text>`);
    }
    return `<svg viewBox="0 0 300 262" role="img" aria-label="${label}: ${n} of ${ALL} pieces"><rect width="300" height="262" fill="none"/><path d="M0 248 Q150 236 300 248 V262 H0Z" fill="#ffffff"/>
      ${n ? '' : `<text x="150" y="140" font-size="14" text-anchor="middle" fill="#7a8aa8" font-style="italic">an empty plate</text>`}${s}</svg>`;
  }
  return {
    festival: GREEK ? 'cheimon' : 'bruma', emoji: '🍪', soloIcon: '🍪',
    title: 'Gingerbread Temple', sub: T('Templum Crustulorum · build a temple of biscuit', 'Ναὸς ἐκ πλακοῦντος · build a temple of biscuit'),
    motto: T('Templum e crustulis', 'ναὸς ἐκ πλακοῦντος'),
    intro: T('Bake a Roman temple out of gingerbread! Every right answer wins the next biscuit piece, from the podium to the roof tiles, each with its Latin name. Three right in a row and you win an extra piece. Get one wrong and the biscuit crumbles. Can you finish the temple before the questions run out?',
      'Bake a Greek temple out of gingerbread! Every right answer wins the next biscuit piece, from the steps to the roof statues, each with its Greek name. Three right in a row and you win an extra piece. Get one wrong and the biscuit crumbles. Can you finish the temple before the questions run out?'),
    modes: [{ v: 'solo', label: '1 player' }, { v: 'teams', label: 'Teams: a temple each' }],
    ns: [14, 18, 24], nDefault: 18, nLabel: 'Questions (each, at most)', unit: 'piece', go: 'Start baking',
    rules: [`The temple has ${ALL} pieces, built in order from the bottom up.`,
      'A right answer adds the next piece. Every third right answer in a row adds an extra piece too.',
      'A wrong answer and the biscuit crumbles: no piece this time.',
      'With teams, each team builds its own temple. The first to finish wins; if two finish in the same round, they share the win.'],
    factTitle: T('The parts of a Roman temple', 'The parts of a Greek temple'),
    fact: T('Roman temples were built to be seen from the front: a high podium, steps up to a deep porch of columns, and a triangular pediment above. The best preserved one is the Maison Carrée in Nîmes, in France. Many English words come from the Latin names: column, capital, frieze and tile (from <i>tegula</i>).',
      'Greek temples were built to be seen from all sides, with columns all the way round, standing on three steps. The most famous, the Parthenon in Athens, was finished in 432 BC for Athena. Inside stood her statue, made of gold and ivory and twelve metres tall. The altar was outside, because sacrifices happened in the open air.'),
    bye: T('Bene coxisti! Well baked! (Please do not eat the columns.)', 'εὖ γε! Well baked! (Please do not eat the columns.)'),
    fmt: t => `🍪 ${t.built} / ${ALL}`,
    init(G) { G.teams.forEach(t => { t.built = 0; }); fresh = -1; },
    over: G => G.teams.some(t => t.built >= ALL),
    stage(G) {
      return `<div class="hm-temples">${G.teams.map((t, i) => `<div class="hm-temple${i === G.cur && G.teams.length > 1 ? ' cur' : ''}" style="border-color:${t.colour}">${templeSVG(t.built, t.colour, t.name)}
        <div class="nm">${G.teams.length > 1 ? UI.teamLabel(t) + ' · ' : ''}🍪 ${t.built} / ${ALL}</div></div>`).join('')}</div>`;
    },
    turn() {
      const t = team();
      if (t.built >= ALL) return nextTurn();
      fresh = -1;
      const nx = PIECES[t.built];
      frame(`${qLine()}<span class="hm-big">next: ${W(nx[0])}</span>`);
      ask(ok => {
        if (!ok) { fresh = -1; draw(); msg('🍪 Crumble! The biscuit broke, so no piece this time.', false); return; }
        const add = G.streak[G.cur] % 3 === 0 ? 2 : 1, from = t.built;
        t.built = Math.min(ALL, t.built + add); t.score = t.built; fresh = t.built - 1;
        draw();
        const got = PIECES.slice(from, t.built);
        msg(add === 2 ? '🌟 Three in a row: two pieces!' : '🍪 A new piece!', true);
        $('hmAct').innerHTML = got.map(pc => `<div class="hm-piece"><b>${W(pc[0])}</b>, ${E(pc[1])}: ${E(pc[2])}</div>`).join('');
      }, nextTurn, { next: 'Next ▶' });
    },
    result(G) {
      G.teams.forEach(t => { t.score = t.built; });
      const t = G.teams[0], won = G.teams.filter(x => x.built >= ALL);
      if (G.teams.length > 1) return { title: 'Put down your piping bags!', line: won.length ? `${won.map(UI.teamLabel).join(' and ')} finished the temple!` : 'No temple is finished, so the most pieces wins.', winner: won.length ? `Victoria! ${won.map(UI.teamLabel).join(' and ')}!` : UI.winnerLine(G.teams, 'piece'), confetti: true };
      return t.built >= ALL ? { medal: '🏛️', title: 'The temple is finished!', line: 'Every piece is in place, with icing on the roof.', bye: T('Templum perfectum est! (Please do not eat the columns.)', 'ὁ ναὸς τετέλεσται! (Please do not eat the columns.)'), confetti: true }
        : { medal: '🍪', title: 'Out of biscuit', big: `${t.built} / ${ALL}`, line: 'Your temple is not quite finished. Have another go!' };
    }
  };
};

root.Hiems = { start, GAMES };
})(window);
