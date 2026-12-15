/* =====================================================================
   FOLLOW THE STAR: the journey of the Magi (Matthew chapter 2), for both
   sites (feriae-magi/ and greek/heortai-magoi/).

   One, two or three caravans (Caspar, Melchior and Balthasar) travel from
   the East to Bethlehem: twelve stages on a map. A right answer moves the
   caravan one stage on; a wrong one means the star is hidden by cloud and
   the caravan waits. Seven of the stages are the story, read from Matthew 2
   in simple Latin / Greek or in the original (the Vulgate / Matthew's own
   Greek). The rest are questions from the pupil's own grammar settings.
   In Jerusalem the star disappears (as in Matthew) until Herod has sent
   them on. The first caravan to Bethlehem wins, and then everyone offers
   the three gifts and reads how the Magi went home by another road.

   Needs ui.js, feriae.js and the site's core (LC). The page calls
   Magi.run({ id, title, sub, intro, parts, gifts, hard, words, names }):
   - parts: eight story parts in order, each
       [simple text, its English, help, original text, reference, its English, help];
     parts 0 to 6 are read on the way; part 7 (the road home) comes at the end.
   - gifts: three of [emoji, word, meaning, note].
   - hard: the level tier (Feriae.tier) from which the original text is read.
   - words: place names and labels in the language of the page.
   - wrongHome: { simple, orig }: three wrong answers for the road home, in the tense of each version.
   - wrongGifts: the four meanings the gift questions choose from.
   ===================================================================== */
(function (root) {
'use strict';
/* which story part is read at which stage (the rest are grammar questions) */
const STORY_AT = { 2: 1, 6: 0, 7: 2, 8: 3, 10: 4, 11: 5, 12: 6 };
const N = 12, JERUSALEM = 6;
const TEAMS = [
  { name: 'Caspar', icon: '🐪', colour: '#d9822b' },
  { name: 'Melchior', icon: '🐫', colour: '#3d6fb0' },
  { name: 'Balthasar', icon: '🐘', colour: '#2f9e44' }
];
/* the points of the road on the map: east (right) to west (left) */
const PTS = Array.from({ length: N + 1 }, (_, i) => ({ x: Math.round(930 - i * 70), y: Math.round(245 + 62 * Math.sin(i * 0.95 + 0.4)) }));

function addCSS() {
  if (document.getElementById('magiCSS')) return;
  const s = document.createElement('style'); s.id = 'magiCSS';
  s.textContent = `
.mg-map { width: 100%; height: auto; display: block; border-radius: 14px; background: linear-gradient(180deg, #0f1836 0%, #27325c 34%, #e9c98d 34.2%, #dcb06b 100%); }
.mg-road { fill: none; stroke: #9c6b30; stroke-width: 10; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 2 16; }
.mg-stop { fill: #fff7e0; stroke: #7a4e1e; stroke-width: 3; }
.mg-stop.story { fill: #ffe680; }
.mg-stop.done { fill: #f2c14e; }
.mg-lbl { font: 700 22px var(--f-display, serif); fill: #3b2508; text-anchor: middle; }
.mg-lbl.sky { fill: #fff7e0; }
.mg-team { font-size: 40px; transition: transform .7s ease; }
.mg-star { font-size: 44px; filter: drop-shadow(0 0 10px #ffe680); }
.mg-dot { fill: #fff; opacity: .7; }
.mg-turn { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin: 10px 0; }
.mg-turn span { border-radius: 999px; padding: 4px 12px; border: 2px solid var(--line); background: var(--panel, #fff); }
.mg-turn span.on { border-color: currentColor; font-weight: 700; box-shadow: 0 0 0 3px rgba(242,193,78,.4); }
.mg-tag { text-align: center; font-family: var(--f-display); color: var(--brass-2); margin: 0 0 6px; }
.mg-gl { font-size: .85rem; color: var(--muted); text-align: center; margin: 8px 0 0; }
.mg-gl b { font-family: var(--f-latin); color: var(--text); font-weight: 400; }
.mg-gifts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 12px 0; }
.mg-gift { text-align: center; border: 2px solid #e0c56a; background: #fffaf0; border-radius: 12px; padding: 10px; }
.mg-gift .e { font-size: 2.4rem; }
.mg-gift .w { font-family: var(--f-latin); font-size: 1.3rem; color: #5a1010; }
.mg-gift.off { opacity: .35; filter: grayscale(1); }
.mg-gift p { font-size: .85rem; margin: 6px 0 0; }
@media (prefers-reduced-motion: reduce) { .mg-team { transition: none; } }
`;
  document.head.appendChild(s);
}

function run(o) {
  const F = root.Feriae, UI = root.UI, LC = root.LC, E = F.esc, $ = id => document.getElementById(id), app = $('app');
  const W = o.words;
  if (!F.gate(o.id, o.title, o.sub)) return;
  addCSS();
  let G = null, nTeams = 1;
  try { nTeams = +localStorage.getItem('feriae-magi-teams') || 1; } catch (e) {}
  const original = () => F.tier(UI.loadSettings().level) >= o.hard;

  function setup() {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel"><h2>${E(o.heading)}</h2>${o.intro}
        <p>Each right answer moves your caravan one stage nearer Bethlehem. A wrong answer, and cloud hides the star: you wait where you are. On the gold stages you read the story from Matthew chapter 2 (${E(o.levels)}); the others are questions from your own level and grammar points.</p>
        <div class="label">Caravans</div><div class="chips" id="tm">${[1, 2, 3].map(n => `<button class="chip" data-n="${n}" aria-pressed="${n === nTeams}">${n === 1 ? '🐪 One player' : `${TEAMS.slice(0, n).map(t => t.icon).join('')} ${n} players or teams race`}</button>`).join('')}</div></section>
      <section class="panel" id="lv"></section>
      <div class="row end"><button class="btn primary big" id="go">Set off ⭐</button></div>`;
    $('tm').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; nTeams = +b.dataset.n; try { localStorage.setItem('feriae-magi-teams', nTeams); } catch (er) {} $('tm').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    UI.settingsPanel($('lv'));
    $('go').onclick = start;
  }
  function start() {
    const cfg = UI.getCfg();
    G = { cfg, seen: new Set(), orig: original(), cur: 0, teams: TEAMS.slice(0, nTeams).map(t => Object.assign({ at: 0, right: 0, asked: 0 }, t)), winner: null };
    UI.topbar(o.title, o.sub, cfg);
    turn();
    window.scrollTo(0, 0);
  }
  /* ---------- the map ---------- */
  function mapSVG() {
    const lead = G.teams[G.cur], next = Math.min(N, lead.at + 1);
    const hidden = lead.at >= JERUSALEM && lead.at < 9;
    const road = 'M' + PTS.map(p => `${p.x} ${p.y}`).join(' L');
    const furthest = Math.max(...G.teams.map(t => t.at));
    const stars = Array.from({ length: 26 }, (_, i) => `<circle class="mg-dot" cx="${(i * 137) % 1000}" cy="${12 + (i * 53) % 115}" r="${1 + i % 3}"/>`).join('');
    const stops = PTS.map((p, i) => `<circle class="mg-stop${STORY_AT[i] != null ? ' story' : ''}${i <= furthest && i ? ' done' : ''}" cx="${p.x}" cy="${p.y}" r="${i === 0 || i === JERUSALEM || i === N ? 16 : 11}"/>`).join('');
    const teamMarks = G.teams.map((t, k) => { const p = PTS[t.at]; return `<text class="mg-team" x="${p.x - 20 + k * 6}" y="${p.y - 18 - k * 30}"><title>${E(t.name)}: stage ${t.at} of ${N}</title>${t.icon}</text>`; }).join('');
    const sp = PTS[next];
    const star = hidden ? `<text x="${PTS[JERUSALEM].x - 30}" y="52" font-size="48">☁️</text><text class="mg-lbl sky" x="${PTS[JERUSALEM].x}" y="84" font-size="18">${E(W.vanished)}</text>`
      : `<text class="mg-star" x="${sp.x - 22}" y="56">⭐</text><line x1="${sp.x}" y1="64" x2="${sp.x}" y2="${sp.y - 20}" stroke="#ffe680" stroke-width="2" stroke-dasharray="4 6" opacity=".7"/>`;
    return `<svg class="mg-map" viewBox="0 0 1000 400" role="img" aria-label="Map of the journey: ${G.teams.map(t => `${t.name} at stage ${t.at} of ${N}`).join(', ')}">${stars}
      <path class="mg-road" d="${road}"/>${stops}
      <text x="${PTS[0].x - 24}" y="${PTS[0].y + 54}" font-size="34">🏜️</text><text class="mg-lbl" x="${PTS[0].x}" y="${PTS[0].y + 82}">${E(W.east)}</text>
      <text x="${PTS[JERUSALEM].x - 24}" y="${PTS[JERUSALEM].y + 54}" font-size="34">🏰</text><text class="mg-lbl" x="${PTS[JERUSALEM].x}" y="${PTS[JERUSALEM].y + 82}">${E(W.jerusalem)}</text>
      <text x="${PTS[N].x - 24}" y="${PTS[N].y + 54}" font-size="34">🛖</text><text class="mg-lbl" x="${PTS[N].x}" y="${PTS[N].y + 82}">${E(W.bethlehem)}</text>
      ${star}${teamMarks}</svg>`;
  }
  const turnBar = () => G.teams.length < 2 ? '' : `<div class="mg-turn">${G.teams.map((t, k) => `<span class="${k === G.cur ? 'on' : ''}" style="color:${t.colour}">${t.icon} ${E(t.name)}: ${t.at} / ${N}</span>`).join('')}</div>`;
  const helpHTML = h => h ? `<p class="mg-gl">${h.split(' · ').map(x => { const [a, b] = x.split(' = '); return `<b class="lat">${E(a)}</b> = ${E(b)}`; }).join(' · ')}</p>` : '';
  /* a question for a stage: the story, or one of the pupil's own grammar questions */
  function storyQ(p) {
    const part = o.parts[p], la = G.orig ? part[3] : part[0], en = G.orig ? part[5] : part[1];
    const others = o.parts.filter(x => x !== part).map(x => G.orig ? x[5] : x[1]);
    return { q: { ask: 'Which is the best translation?', prompt: la, options: F.shuffle([en].concat(F.shuffle(others).slice(0, 3))), answer: en, lat: true, long: true, topic: o.topic, topicLabel: o.topicLabel },
      ref: (G.orig ? '' : 'Simplified from ') + part[4], help: G.orig ? part[6] : part[2] };
  }
  function turn(msg) {
    const t = G.teams[G.cur], stage = t.at + 1, p = STORY_AT[stage];
    let q, extra = '';
    if (p != null) { const s = storyQ(p); q = s.q; extra = `<p class="mg-tag">📜 ${E(s.ref)}</p>`; q.help = s.help; }
    else q = LC.question(G.cfg, { seen: G.seen });
    const who = G.teams.length > 1 ? `${t.icon} <b style="color:${t.colour}">${E(t.name)}</b>: ` : '';
    app.innerHTML = `<section class="panel">${turnBar()}${mapSVG()}${msg ? `<p style="text-align:center;margin:8px 0 0">${msg}</p>` : ''}</section>
      <section class="panel"><p class="muted" style="text-align:center;margin:0 0 6px">${who}stage ${stage} of ${N}${stage === JERUSALEM ? `: ${E(W.jerusalem)}` : stage === N ? `: ${E(W.bethlehem)}` : ''}</p>${extra}<div id="qa"></div>${q.help ? helpHTML(q.help) : ''}</section>`;
    F.ask($('qa'), q, ok => {
      t.asked++;
      let note;
      if (ok) { t.right++; t.at++; note = t.at === JERUSALEM ? `${E(W.atJerusalem)}` : t.at === 9 ? `⭐ ${E(W.starBack)}` : `${t.icon} ${G.teams.length > 1 ? E(t.name) + ' moves' : 'You move'} on to stage ${t.at}.`; }
      else note = `☁️ Cloud hides the star. ${G.teams.length > 1 ? E(t.name) + ' waits' : 'You wait'} at stage ${t.at}.`;
      if (t.at >= N) { G.winner = t; window.scrollTo(0, 0); return arrive(); }
      G.cur = (G.cur + 1) % G.teams.length;
      turn(note);
    }, { next: G.teams.length > 1 ? 'Next caravan ▶' : 'Onwards ▶' });
  }
  /* ---------- Bethlehem: the gifts, then the road home ---------- */
  function arrive() {
    const t = G.winner;
    let gi = 0;
    const order = F.shuffle([0, 1, 2]);
    const giftsHTML = () => `<div class="mg-gifts">${o.gifts.map((g, k) => { const done = order.slice(0, gi).includes(k);
      return `<div class="mg-gift${done ? '' : ' off'}"><div class="e" aria-hidden="true">${g[0]}</div><div class="w">${E(g[1])}</div>${done ? `<b>${E(g[2])}</b><p>${E(g[3])}</p>` : '<p>not yet offered</p>'}</div>`; }).join('')}</div>`;
    const step = () => {
      if (gi >= 3) return home();
      const g = o.gifts[order[gi]];
      const q = { ask: `Offer the gifts. What is ${g[1]}?`, prompt: g[1], options: F.shuffle([g[2]].concat(o.wrongGifts.filter(w => w !== g[2]).slice(0, 3))), answer: g[2], lat: true, topic: o.topic, topicLabel: o.topicLabel };
      app.innerHTML = `<section class="panel"><h2 style="text-align:center">${G.teams.length > 1 ? `${t.icon} ${E(t.name)} reaches ${E(W.bethlehem)} first!` : `You have reached ${E(W.bethlehem)}!`}</h2>
        <p style="text-align:center">${E(W.giftsIntro)}</p>${giftsHTML()}<div id="qa"></div></section>`;
      F.ask($('qa'), q, () => { gi++; step(); }, { next: gi < 2 ? 'Next gift ▶' : 'Go home ▶' });
    };
    step();
  }
  function home() {
    const part = o.parts[7], la = G.orig ? part[3] : part[0], en = G.orig ? part[5] : part[1];
    const q = { ask: 'An angel warns the Magi in a dream not to go back to Herod. What do they do?', prompt: la, options: F.shuffle([en].concat(o.wrongHome[G.orig ? 'orig' : 'simple'])), answer: en, lat: true, long: true, topic: o.topic, topicLabel: o.topicLabel };
    app.innerHTML = `<section class="panel"><h2 style="text-align:center">💤 ${E(W.dream)}</h2><p class="mg-tag">📜 ${E((G.orig ? '' : 'Simplified from ') + part[4])}</p><div id="qa"></div>${helpHTML(G.orig ? part[6] : part[2])}</section>`;
    F.ask($('qa'), q, () => end(), { next: 'Finish ▶' });
  }
  function end() {
    const t = G.winner;
    app.innerHTML = `<section class="panel result"><h2>${E(W.end)}</h2>${G.teams.length > 1 ? `<p style="font-size:1.2rem">${t.icon} <b style="color:${t.colour}">${E(t.name)}</b> reached ${E(W.bethlehem)} first.</p>` : ''}
      <div class="mg-gifts">${o.gifts.map(g => `<div class="mg-gift"><div class="e" aria-hidden="true">${g[0]}</div><div class="w">${E(g[1])}</div><b>${E(g[2])}</b></div>`).join('')}</div>
      ${G.teams.map(x => `<p>${x.icon} ${E(x.name)}: <b>${x.right}</b> right out of ${x.asked}</p>`).join('')}
      <p class="muted">${E(W.epiphany)}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="again">Travel again</button><button class="btn" id="set">Change the settings</button></div></section>`;
    $('again').onclick = start; $('set').onclick = setup;
    UI.confetti();
    if (root.Progress) try { root.Progress.gameOver(); } catch (e) {}
  }
  setup();
}
root.Magi = { run };
})(window);
