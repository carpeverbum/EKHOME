/* =====================================================================
   WORD LADDER (Scala Verborum / κλῖμαξ): climb from one form of a word to
   another, changing ONE thing at a time: puella → puellam → puellas →
   puellis. Each rung says what to change (the case, the number, the
   person or the tense); the pupil types the new form, or chooses it.
   Works for Latin and Greek: it uses LC.paradigm() from latin-core.js or
   greek-core.js, and UI from the matching ui.js. Greek pages get the
   tap-to-type Greek keyboard.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const GREEK = !!UI.greekInput;
const esc = UI.esc;
const TITLE = 'Word Ladder', SUB = GREEK ? 'κλῖμαξ · one change at a time' : 'Scala Verborum · one change at a time';
const topicOK = GREEK ? t => /^(v_pres|v_impf|v_fut|v_aor|n1|n2|n3)/.test(t.id) : t => /^(v_pres|v_impf|v_perf|v_fut|v_plup|v_pass|n\d)/.test(t.id);
const OPTKEY = GREEK ? 'gk-ladder-opts' : 'ladder-opts';
const opt = { mode: 'type', ladders: 6 };
try { Object.assign(opt, JSON.parse(localStorage.getItem(OPTKEY) || '{}')); } catch (e) {}
const saveOpt = () => { try { localStorage.setItem(OPTKEY, JSON.stringify(opt)); } catch (e) {} };
const bare = s => GREEK ? UI.norm(s) : UI.norm(s);
const same = (typed, ans) => GREEK ? UI.matches(typed, ans) : String(ans).split(/\s*\/\s*/).some(a => UI.norm(a) === UI.norm(typed));
const show = s => GREEK ? UI.gk(s) : s;
let G = null;

/* ---------- building a ladder from a verb or noun table ---------- */
function makeLadder(cfg) {
  for (let tries = 0; tries < 40; tries++) {
    const P = LC.paradigm(cfg, { minCols: 4 });
    const cells = [];
    P.cells.forEach(row => row.forEach(c => { if (c && c.f && c.faces) cells.push(c); }));
    const word = LC.pick(LC.uniq(cells.map(c => c.faces[0])));
    const mine = cells.filter(c => c.faces[0] === word);
    const near = (a, b) => ((a.faces[1] !== b.faces[1]) !== (a.faces[2] !== b.faces[2])) && bare(a.f) !== bare(b.f);
    const want = Math.min(5, mine.length - 1);
    let best = [];
    for (let k = 0; k < 30 && best.length < want + 1; k++) {
      const path = [LC.pick(mine)];
      while (path.length < want + 1) {
        const cur = path[path.length - 1], last = path.length > 1 ? changed(path[path.length - 2], cur) : -1;
        let next = mine.filter(c => near(cur, c) && !path.some(p => bare(p.f) === bare(c.f)));
        /* change something different from last time when possible */
        const fresh = next.filter(c => changed(cur, c) !== last);
        if (fresh.length && Math.random() < .7) next = fresh;
        if (!next.length) break;
        path.push(LC.pick(next));
      }
      if (path.length > best.length) best = path;
    }
    if (best.length >= Math.min(3, want + 1) && best.length >= 2) return { kind: P.kind, word, path: best, cells: mine };
  }
  return null;
}
const changed = (a, b) => a.faces[1] !== b.faces[1] ? 1 : 2;
/* what to tell the pupil to change */
function instruction(kind, a, b) {
  const k = changed(a, b), to = b.faces[k];
  if (kind === 'noun') return k === 1 ? `Change the case: make it <b>${esc(to)}</b>` : `Change the number: make it <b>${esc(to)}</b>`;
  if (k === 2) return `Change the tense: make it <b>${esc(to)}</b>`;
  const [pa, na] = personBits(a.faces[1]), [pb, nb] = personBits(b.faces[1]);
  if (pa === pb && na !== nb) return `Change the number: make it <b>${esc(nb)}</b> (still the ${esc(pb)} person)`;
  if (na === nb && pa !== pb) return `Change the person: make it <b>${esc(pb)} person</b> (still ${esc(nb)})`;
  return `Change the person: make it <b>${esc(to)}</b>`;
}
const personBits = s => { const m = String(s).match(/^(\S+) person (\S+)/); return m ? [m[1], m[2]] : [s, '']; };
const label = c => c.faces[1] + ' ' + c.faces[2];

/* ---------- screens ---------- */
function setup() {
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel" id="lv"></section>
    <section class="panel"><h2>How to answer</h2>
      <div class="chips" id="md">${[['type', GREEK ? 'Type the Greek' : 'Type the Latin'], ['choose', 'Choose from four']].map(([v, l]) => `<button class="chip" data-v="${v}" aria-pressed="${opt.mode === v}">${l}</button>`).join('')}</div>
      <div class="label">How many ladders?</div>
      <div class="chips" id="nl">${[4, 6, 8].map(n => `<button class="chip" data-n="${n}" aria-pressed="${opt.ladders === n}">${n}</button>`).join('')}</div>
      <p class="muted small">Start at the bottom of the ladder. Each rung tells you to change <b>one</b> thing: the case or number of a noun, or the person, number or tense of a verb. Right first time: 2 points. Right second time: 1 point. A hint (the English meaning) costs nothing, but you can only see it once you have tried.</p></section>
    <div class="row end"><button class="btn primary big" id="go">Start climbing</button></div>`;
  UI.settingsPanel($('lv'), { filter: topicOK });
  $('md').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; opt.mode = c.dataset.v; saveOpt(); $('md').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); };
  $('nl').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; opt.ladders = +c.dataset.n; saveOpt(); $('nl').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); };
  $('go').onclick = start;
}
function start() {
  G = { cfg: UI.cfgFor(topicOK), n: 0, score: 0, max: 0, log: [] };
  nextLadder();
}
function nextLadder() {
  if (G.n >= opt.ladders) return finish();
  const L = makeLadder(G.cfg);
  if (!L) { app.innerHTML = '<section class="panel"><p>Sorry: there are not enough forms for a ladder with these grammar points. Switch on a noun or verb grammar point.</p><button class="btn" id="b">Back</button></section>'; $('b').onclick = setup; return; }
  G.n++; G.L = L; G.step = 1; G.tries = 0;
  UI.topbar(TITLE, SUB, G.cfg);
  draw();
}
function draw() {
  const L = G.L, cur = L.path[G.step - 1], nxt = L.path[G.step], top = L.path[L.path.length - 1];
  const rungs = L.path.map((c, i) => {
    const done = i < G.step, now = i === G.step;
    const cls = done ? 'done' : now ? 'now' : 'todo';
    const txt = done ? `<span class="f lat">${esc(c.f)}</span><span class="d">${esc(label(c))}</span>` : now ? `<span class="f">?</span><span class="d">${esc(label(c))}</span>` : `<span class="f">…</span>`;
    return `<li class="rung ${cls}">${txt}</li>`;
  }).reverse().join('');
  app.innerHTML = `<div class="hud"><span>Ladder <b>${G.n}</b> / ${opt.ladders}</span><span>Points <b>${G.score}</b></span></div>
    <div class="climb">
      <div class="wall"><div class="goal">🏁 <span class="lat">${esc(L.word)}</span><br><small>${esc(label(top))}</small></div>
        <ol class="ladder" aria-label="The ladder, top rung first">${rungs}</ol>
        <div class="climber" style="--h:${(G.step - 1) / (L.path.length - 1)}" aria-hidden="true">${GREEK ? '🛡️' : '🪖'}</div></div>
      <section class="panel task">
        <div class="from">From <span class="lat big">${esc(cur.f)}</span> <span class="muted">(${esc(label(cur))})</span></div>
        <div class="instr">${instruction(L.kind, cur, nxt)}</div>
        <div id="ans"></div>
        <div class="feedback" id="fb" role="status"></div>
        <div class="row" id="after"></div>
      </section>
    </div>`;
  const ans = $('ans');
  if (opt.mode === 'choose') {
    const wrong = LC.shuffle(L.cells.filter(c => bare(c.f) !== bare(nxt.f) && !L.path.slice(0, G.step).some(p => bare(p.f) === bare(c.f)))).map(c => c.f);
    const opts = LC.shuffle([nxt.f].concat(LC.uniq(wrong).slice(0, 3)));
    ans.innerHTML = `<div class="opts">${opts.map((o, i) => `<button class="opt lat" data-f="${esc(o)}"><span class="k">${i + 1}</span>${esc(show(o))}</button>`).join('')}</div>`;
    ans.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled) return; check(b.dataset.f, b); };
  } else {
    ans.innerHTML = `<form id="fm" class="row" autocomplete="off"><input type="text" id="in" class="lat big-in" aria-label="The new form" spellcheck="false" autocapitalize="off"><button class="btn primary">Check</button></form>${GREEK ? `<p class="muted small">${esc(UI.KBD_HINT)}</p>` : ''}`;
    const inp = $('in');
    if (GREEK) UI.greekInput(inp, { after: $('fm') });
    $('fm').onsubmit = e => { e.preventDefault(); if (inp.value.trim()) check(inp.value.trim()); };
    setTimeout(() => inp.focus(), 30);
  }
}
function check(given, btn) {
  const L = G.L, cur = L.path[G.step - 1], nxt = L.path[G.step];
  const ok = same(given, nxt.f);
  G.tries++;
  const ask = `${L.word}: change ${cur.f} (${label(cur)}) to the ${label(nxt)}`;
  if (window.Progress) Progress.record({ ok, ask, prompt: cur.f, answer: nxt.f, given, lat: true, explain: `${nxt.f} is the ${label(nxt)}: ${nxt.en}.`, topic: 'ladder', topicLabel: 'Word Ladder: changing one ending at a time' });
  if (ok) {
    const pts = G.tries === 1 ? 2 : 1; G.score += pts; G.max += 2;
    G.log.push({ ok: true, cur, nxt, word: L.word });
    if (btn) btn.classList.add('right');
    UI.say($('fb'), `✓ <span class="lat">${esc(show(nxt.f))}</span>: “${esc(nxt.en)}”. +${pts}`, true);
    lock(); after(true);
  } else if (G.tries === 1) {
    if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
    UI.say($('fb'), `✗ Not quite. Look again at the ending you need for the <b>${esc(label(nxt))}</b>. Have another go.<br><button class="btn sm" id="hint">Hint: what does it mean?</button>`, false);
    $('hint').onclick = () => { $('hint').outerHTML = `<span class="muted">It means “${esc(nxt.en)}”.</span>`; };
    const inp = $('in'); if (inp) { inp.select(); inp.focus(); }
  } else {
    G.max += 2; G.log.push({ ok: false, cur, nxt, word: L.word, given });
    if (btn) btn.classList.add('wrong');
    UI.say($('fb'), `✗ The ${esc(label(nxt))} is <span class="lat">${esc(show(nxt.f))}</span>: “${esc(nxt.en)}”.`, false);
    lock(); after(false);
  }
}
function lock() { app.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (same(b.dataset.f, G.L.path[G.step].f)) b.classList.add('right'); }); const i = $('in'); if (i) i.disabled = true; }
function after() {
  const last = G.step >= G.L.path.length - 1;
  $('after').innerHTML = `<button class="btn primary" id="nx">${last ? (G.n >= opt.ladders ? 'See results' : 'Reach the top!') : 'Climb a rung'}</button>`;
  const go = () => { document.removeEventListener('keydown', key); if (last) topReached(); else { G.step++; G.tries = 0; draw(); } };
  const key = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  setTimeout(() => document.addEventListener('keydown', key), 50);
  $('nx').onclick = go; $('nx').focus();
}
function topReached() {
  const L = G.L;
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card" style="max-width:520px;text-align:center"><h2>${GREEK ? 'Ἐπὶ τὸ τεῖχος!' : 'In muro!'} You reached the top</h2>
    <p class="lat" style="font-size:1.3rem">${L.path.map(c => esc(show(c.f))).join(' → ')}</p><p>Points so far: <b>${G.score}</b></p>
    <button class="btn primary big" id="ok">${G.n >= opt.ladders ? 'See results' : 'Next ladder'}</button></div>`;
  document.body.appendChild(ov); $('ok').focus();
  $('ok').onclick = () => { ov.remove(); G.step = 1; nextLadder(); };
}
function finish() {
  const bad = G.log.filter(l => !l.ok);
  UI.topbar(TITLE, SUB, G.cfg);
  app.innerHTML = `<section class="panel result"><h2>${GREEK ? 'Τέλος!' : 'Finis!'}</h2><div class="score">${G.score} / ${G.max}</div>
    <p>${G.log.filter(l => l.ok).length} rungs climbed without help · ${bad.length} needed showing</p>
    ${bad.length ? `<div class="review"><h3>Worth another look</h3><ul>${bad.map(l => `<li><span class="lat">${esc(show(l.cur.f))}</span> → ${esc(label(l.nxt))}: <b class="lat">${esc(show(l.nxt.f))}</b>${l.given ? ` <span class="muted">(you put ${esc(l.given)})</span>` : ''}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="set">Change the settings</button></div></section>`;
  if (G.max && G.score / G.max >= .8) UI.confetti();
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  $('again').onclick = start; $('set').onclick = setup;
}
setup();
})();
