/* =====================================================================
   EFFUGE! the escape-room engine, shared by every escape room on the
   Latin site and the Greek one. Load it after the site's data, core and
   ui.js (LC and UI must exist), and load ../shared/effuge.css with it.

   A room calls Effuge.run(room) with:
     id, title, sub          name and top-bar subtitle; icon (an emoji)
     story, howto            HTML for the opening screen
     filter(topic)           which grammar points the room can use
     locks(G)                how many locks (default: by level)
     secs(G)                 seconds allowed per lock before the pace is applied
     init(G)                 build the room's plan in G.state before the clock starts
     makeLock(G)             the puzzle for lock number G.done (see below)
     lockTitle(G)            a heading for the current lock
     scene(G)                SVG/HTML of the room, redrawn as locks open
     tick(G, el)             optional: update the scene every second
     win(G), lose(G)         HTML for the end screens
     hintIcon, hintName      what a hint token looks like ('🪙', 'coin')
     lockIcon                emoji for an open lock in the progress row

   A puzzle is either
     { type: 'mcq', ask, prompt, lat, promptHTML?, options, optionsHTML?, labels?, answer, explain, hint? }
     { type: 'code', ask, promptHTML, answer: '47', explain, hint }
   LC.question() objects are already 'mcq' puzzles.

   The clock: every wrong answer costs PENALTY seconds. A hint token takes away
   wrong answers (or, for a code, shows a worked first step).
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, UI = root.UI;
const $ = id => document.getElementById(id);
const esc = s => UI.esc(s);
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const clock = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const GREEK = LC.LEVELS[0].id === 'l1';
const PENALTY = 20;
const KEYS = '123456789';

const PACES = [
  { id: 'relaxed', name: 'Relaxed', mult: 1.5 },
  { id: 'standard', name: 'Standard', mult: 1 },
  { id: 'tight', name: 'Against the clock', mult: 0.7 },
  { id: 'off', name: 'No timer', mult: 0 }
];
const OPTS_KEY = 'effuge-opts';
const REC_KEY = 'effuge-records';
function loadOpts() { const o = { pace: 'standard', hints: 3 }; try { Object.assign(o, JSON.parse(localStorage.getItem(OPTS_KEY) || '{}')); } catch (e) {} return o; }
function saveOpts(o) { try { localStorage.setItem(OPTS_KEY, JSON.stringify(o)); } catch (e) {} }
function records() { try { return JSON.parse(localStorage.getItem(REC_KEY) || '{}'); } catch (e) { return {}; } }

/* a multiple-choice puzzle from a right answer and some wrong ones (at most n options) */
function mcq(o, n) {
  const wrongs = shuffle(uniq((o.wrongs || []).filter(w => w && w !== o.answer))).slice(0, (n || 4) - 1);
  return Object.assign({ type: 'mcq', explain: '' }, o, { options: shuffle([o.answer, ...wrongs]) });
}
/* LC.question with a topic, falling back to any switched-on topic */
function lcq(G, opts) {
  return LC.question(G.cfg, Object.assign({ seen: G.seen }, opts || {}));
}
/* topics the generator can really make questions for (some are reading lists only) */
function workingTopics(cfg, list) {
  /* the Greek site's word-list switches choose vocabulary; they are not grammar points of their own */
  return (list || cfg.topics).filter(t => !(LC.TOPIC[t] && LC.TOPIC[t].group === 'Word lists')).filter(t => { try { const q = LC.question(cfg, { topic: t }); return q && q.topic === t; } catch (e) { return false; } });
}

function run(R) {
  const app = $('app');
  let G = null, timer = null;
  const opt = loadOpts();
  const hintIcon = R.hintIcon || '🪙', hintName = R.hintName || 'hint token';
  const recKey = cfg => (GREEK ? 'gk-' : '') + R.id + '-' + cfg.level;

  function top(cfg) {
    UI.topbar(R.title, R.sub, cfg);
    const b = document.querySelector('#top .brand');
    if (b && R.icon && !b.querySelector('.gicon')) b.insertAdjacentHTML('afterbegin', `<span class="gicon" aria-hidden="true">${R.icon}</span>`);
  }
  const cfgNow = () => UI.cfgFor(R.filter);
  const lockCount = cfg => { const g = { cfg, li: LC.lvIndex(cfg.level), state: {} }; return R.locks ? R.locks(g) : [6, 7, 7, 8, 8, 8][g.li] || 7; };
  const secsPer = g => R.secs ? R.secs(g) : 55;

  /* ---------------- opening screen ---------------- */
  function setup() {
    stop();
    document.onkeydown = null;
    top();
    const cfg = cfgNow();
    const rec = records()[recKey(cfg)];
    app.innerHTML = `<section class="panel eff-intro">
        <div class="eff-scene eff-preview" aria-hidden="true">${R.scene(previewG(cfg))}</div>
        <div class="eff-story">${R.story}</div>
      </section>
      <section class="panel" id="lv"></section>
      <section class="panel"><h2>The clock <span>and your ${esc(hintName)}s</span></h2>
        <div class="label">Timer</div><div class="chips" id="pace">${PACES.map(p => `<button class="chip" data-v="${p.id}" aria-pressed="${p.id === opt.pace}">${esc(p.name)}</button>`).join('')}</div>
        <div class="label">${esc(cap(hintName))}s</div><div class="chips" id="hints">${[0, 1, 3, 5].map(n => `<button class="chip" data-v="${n}" aria-pressed="${n === opt.hints}">${n ? hintIcon.repeat(Math.min(n, 5)) + ' ' + n : 'None'}</button>`).join('')}</div>
        <p class="muted small" id="sum"></p>
      </section>
      <div class="row end"><button class="btn primary big" id="go">${esc(R.goLabel || 'Enter the room')}</button></div>
      <section class="panel"><h2>How to escape</h2>${R.howto || ''}
        <ul class="eff-rules">
          <li>Every right answer opens a lock. Open them all before the time runs out.</li>
          <li>A wrong answer costs you ${PENALTY} seconds, and you get a new question for the same lock.</li>
          <li>Stuck? Spend a ${esc(hintName)} ${hintIcon} to get rid of some wrong answers, or to see the first step of a code.</li>
          <li>Escape with no mistakes and no ${esc(hintName)}s for three stars.</li>
        </ul>
        ${rec ? `<p class="eff-rec">Your best escape at ${esc(LC.LEVEL[cfg.level].name)}: ${'★'.repeat(rec.stars)}${'☆'.repeat(3 - rec.stars)} ${rec.left != null ? `with ${clock(rec.left)} to spare` : `in ${clock(rec.used)}`}.</p>` : ''}
      </section>`;
    const summary = () => {
      const c = cfgNow(), n = lockCount(c), p = PACES.find(x => x.id === opt.pace);
      const g = { cfg: c, li: LC.lvIndex(c.level), state: {} };
      const secs = roundSecs(n * secsPer(g) * p.mult);
      $('sum').textContent = `${LC.LEVEL[c.level].name}: ${n} locks${p.mult ? `, ${clock(secs)} on the clock` : ', no timer'}, ${opt.hints} ${hintName}${opt.hints === 1 ? '' : 's'}.`;
      const pv = document.querySelector('.eff-preview'); if (pv) pv.innerHTML = R.scene(previewG(c));
    };
    UI.settingsPanel($('lv'), { filter: R.filter, onChange: summary });
    const chips = (id, key, f) => $(id).addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; opt[key] = f(c.dataset.v); saveOpts(opt); $(id).querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); summary(); });
    chips('pace', 'pace', String); chips('hints', 'hints', Number);
    summary();
    $('go').onclick = start;
  }
  function previewG(cfg) {
    const g = { cfg, li: LC.lvIndex(cfg.level), state: {}, done: 0, frac: 0, preview: true, seen: new Set() };
    g.total = lockCount(cfg);
    try { if (R.init) R.init(g); } catch (e) { console.warn(e); }
    return g;
  }
  const roundSecs = s => Math.max(60, Math.round(s / 15) * 15);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------------- playing ---------------- */
  function start() {
    const cfg = cfgNow();
    const li = LC.lvIndex(cfg.level), pace = PACES.find(p => p.id === opt.pace);
    /* pen: penalty seconds so far; the clock is worked out from the start time minus these */
    G = { cfg, li, state: {}, seen: new Set(), done: 0, mistakes: 0, hints: opt.hints, hintsUsed: 0, frac: 0, timed: pace.mult > 0, log: [], pen: 0 };
    G.penalty = () => G.pen;
    G.total = lockCount(cfg);
    if (R.init) R.init(G);
    G.timeTotal = roundSecs(G.total * secsPer(G) * (pace.mult || 1));
    G.timeLeft = G.timeTotal; G.t0 = Date.now();
    top(cfg);
    app.innerHTML = `<div class="eff-hud panel" id="hud"></div>
      <section class="panel eff-stage"><div class="eff-scene" id="scene"></div><div class="eff-caption" id="cap"></div></section>
      <section class="panel eff-puzzle" id="pz"></section>
      <div class="row end"><button class="btn sm" id="quit">Give up and leave the room</button></div>`;
    $('quit').onclick = () => { if (!G.over) lose(true); };
    nextLock();
    stop();
    timer = setInterval(tick, 1000);
    tick();
  }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  function tick() {
    if (!G || G.over) return stop();
    const used = (Date.now() - G.t0) / 1000;
    if (G.timed) {
      G.timeLeft = G.timeTotal - used - G.penalty();
      if (G.timeLeft <= 0) { G.timeLeft = 0; hud(); return lose(false); }
    } else G.timeLeft = null;
    G.frac = G.timed ? Math.min(1, 1 - G.timeLeft / G.timeTotal) : 0;
    hud();
    const s = $('scene'); if (s) { s.style.setProperty('--t', G.frac.toFixed(3)); if (R.tick) R.tick(G, s); }
  }
  function hud() {
    const h = $('hud'); if (!h) return;
    const used = (Date.now() - G.t0) / 1000;
    const pct = G.timed ? Math.max(0, G.timeLeft) / G.timeTotal : 1;
    h.innerHTML = `<div class="eff-clock${G.timed && pct < .2 ? ' low' : ''}" title="${G.timed ? 'Time left' : 'Time taken'}"><span class="ico" aria-hidden="true">${R.clockIcon || '⏳'}</span><b>${G.timed ? clock(G.timeLeft) : clock(used)}</b>${G.timed ? `<span class="bar"><i style="width:${(pct * 100).toFixed(1)}%"></i></span>` : '<span class="muted small">no timer</span>'}</div>
      <div class="eff-pips" aria-label="${G.done} of ${G.total} locks open">${Array.from({ length: G.total }, (_, i) => `<span class="pip${i < G.done ? ' open' : i === G.done ? ' cur' : ''}">${i < G.done ? (R.lockIcon || '🔓') : '🔒'}</span>`).join('')}</div>
      <button class="btn eff-hintbtn" id="hint"${G.hints && G.puzzle && !G.answered ? '' : ' disabled'} title="Use a ${esc(hintName)}">${G.hints ? hintIcon.repeat(Math.min(G.hints, 5)) : '–'} <span>${G.hints} ${esc(hintName)}${G.hints === 1 ? '' : 's'}</span></button>`;
    $('hint').onclick = useHint;
  }
  function drawScene(flash) {
    const s = $('scene'); if (!s) return;
    s.style.setProperty('--t', G.frac.toFixed(3));
    s.innerHTML = R.scene(G);
    if (flash) { s.classList.remove('flash-open', 'flash-wrong'); void s.offsetWidth; s.classList.add('flash-' + flash); }
    if (R.tick) R.tick(G, s);
    if (R.caption && $('cap')) $('cap').innerHTML = R.caption(G);
  }
  function nextLock() {
    G.answered = false; G.removed = [];
    let p = null;
    for (let i = 0; i < 6 && !p; i++) { try { p = R.makeLock(G); } catch (e) { console.warn(e); } }
    if (!p) p = lcq(G);
    if (!p.type) p.type = 'mcq';
    G.puzzle = p;
    drawScene();
    drawPuzzle();
    hud();
  }
  function drawPuzzle(msg) {
    const p = G.puzzle, pz = $('pz');
    const head = R.lockTitle ? R.lockTitle(G) : `Lock ${G.done + 1} of ${G.total}`;
    const prompt = p.promptHTML != null ? p.promptHTML : (p.lat ? `<span class="lat">${esc(p.prompt)}</span>` : esc(p.prompt));
    const long = p.long || (p.options && p.options.some(x => String(x).length > 34));
    let body;
    if (p.type === 'code') {
      body = `<div class="eff-code" id="code">${p.answer.split('').map(() => '<span class="dig"></span>').join('')}</div>
        <div class="eff-pad" id="pad">${'1234567890'.split('').map(d => `<button class="btn" data-d="${d}">${d}</button>`).join('')}<button class="btn" data-d="back" title="Rub out">⌫</button><button class="btn primary" data-d="ok">Try the code</button></div>`;
    } else {
      body = `<div class="opts${long ? ' long' : ''}${p.labels ? ' labelled' : ''}">${p.options.map((x, i) => `<button class="opt${p.optLat ? ' lat' : ''}" data-i="${i}"${G.removed.includes(i) ? ' disabled style="visibility:hidden"' : ''}><span class="k">${KEYS[i] || ''}</span>${p.labels ? `<span class="eff-lab">${esc(p.labels[i])}</span>` : ''}${p.optionsHTML ? p.optionsHTML[i] : esc(x)}</button>`).join('')}</div>`;
    }
    pz.innerHTML = `<div class="eff-lockhead">${head}</div>
      <div class="qbox"><div class="qask">${esc(p.ask || '')}</div><div class="qprompt${long ? ' long' : ''}">${prompt}</div>${p.note ? `<div class="eff-note">${p.note}</div>` : ''}${body}
      <div class="eff-hinttext" id="ht"${p.hintShown ? '' : ' hidden'}>${p.hint ? `${hintIcon} ${p.hint}` : ''}</div>
      <div class="feedback" id="fb" role="status">${msg || ''}</div><div class="row" style="justify-content:center" id="after"></div></div>`;
    if (p.type === 'code') {
      G.typed = '';
      const show = () => $('code').querySelectorAll('.dig').forEach((d, i) => { d.textContent = G.typed[i] || ''; d.classList.toggle('on', i === G.typed.length); });
      const press = d => {
        if (G.answered) return;
        if (d === 'back') G.typed = G.typed.slice(0, -1);
        else if (d === 'ok') { if (G.typed.length === p.answer.length) answer(G.typed === p.answer, G.typed); return; }
        else if (G.typed.length < p.answer.length) G.typed += d;
        show();
        if (G.typed.length === p.answer.length && R.autoSubmit !== false) setTimeout(() => { if (!G.answered && G.typed.length === p.answer.length) answer(G.typed === p.answer, G.typed); }, 250);
      };
      $('pad').onclick = e => { const b = e.target.closest('[data-d]'); if (b) press(b.dataset.d); };
      document.onkeydown = e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('back'); else if (e.key === 'Enter') press('ok'); };
      show();
    } else {
      pz.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
      document.onkeydown = e => { const k = KEYS.indexOf(e.key); if (k >= 0 && k < p.options.length && !G.removed.includes(k)) choose(k); };
    }
  }
  function choose(i) {
    if (G.answered) return;
    const p = G.puzzle, ok = p.options[i] === p.answer;
    $('pz').querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (p.options[k] === p.answer) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); else b.classList.add('dim'); });
    answer(ok, p.options[i]);
  }
  function answer(ok, given) {
    const p = G.puzzle; G.answered = true; document.onkeydown = null;
    G.log.push({ ok, p, given });
    const fb = $('fb');
    if (ok) {
      G.done++;
      if (R.onRight) R.onRight(G, p);
      UI.say(fb, `${pick(R.praise || (GREEK ? ['Εὖ γε!', 'Καλῶς!', 'Ἄριστα!', 'Εὖ!'] : ['Recte!', 'Optime!', 'Bene!', 'Euge!']))} ${R.openLine ? R.openLine(G) : 'The lock opens.'}${p.explain ? ` <span class="muted">${esc(p.explain)}</span>` : ''}`, true);
      if (p.type === 'code') $('code').classList.add('right');
      drawScene('open'); hud();
      if (G.done >= G.total) return setTimeout(win, 1300);
      setTimeout(() => { if (!G.over) nextLock(); }, p.explain && p.explain.length > 60 ? 2600 : 1700);
    } else {
      G.mistakes++;
      G.pen = (G.pen || 0) + (G.timed ? PENALTY : 0);
      if (R.onWrong) R.onWrong(G, p);
      const stop = /[.!?]$/.test(p.answer) ? '' : '.';
      const right = p.type === 'code' ? `The code was <b>${esc(p.answer)}</b>.` : `The answer was <b>${p.optionsHTML ? p.optionsHTML[p.options.indexOf(p.answer)] : esc(p.answer)}</b>${stop}`;
      UI.say(fb, `${R.wrongLine ? R.wrongLine(G) : (GREEK ? 'Οἴμοι! The lock holds.' : 'Eheu! The lock holds.')}${G.timed ? ` <b>−${PENALTY} seconds.</b>` : ''} ${right} ${p.explain ? esc(p.explain) : ''}`, false);
      if (p.type === 'code') $('code').classList.add('wrong');
      drawScene('wrong'); tick();
      if (G.over) return;
      $('after').innerHTML = `<button class="btn primary" id="again">${esc(R.retryLabel || 'Try this lock again')}</button>`;
      $('again').onclick = nextLock; $('again').focus();
      document.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextLock(); } };
    }
    hud();
  }
  function useHint() {
    const p = G.puzzle;
    if (!G.hints || G.answered || !p) return;
    G.hints--; G.hintsUsed++;
    if (p.type === 'mcq') {
      const wrong = p.options.map((x, i) => i).filter(i => p.options[i] !== p.answer && !G.removed.includes(i));
      const left = p.options.length - G.removed.length;
      const n = left > 6 ? Math.floor(wrong.length / 2) : left >= 4 ? 2 : left === 3 ? 1 : 0;
      shuffle(wrong).slice(0, n).forEach(i => G.removed.push(i));
    }
    p.hintShown = true;
    if (p.type === 'mcq' && !p.hint && G.removed.length === 0) p.hint = 'No wrong answers left to take away: it is one of these two!';
    drawPuzzle();
    hud();
  }
  function stars() { return G.mistakes === 0 && G.hintsUsed === 0 ? 3 : G.mistakes <= 2 ? 2 : 1; }
  function win() {
    G.over = true; G.escaped = true; stop(); document.onkeydown = null;
    const used = Math.round((Date.now() - G.t0) / 1000), st = stars();
    const recs = records(), k = recKey(G.cfg), old = recs[k];
    const better = !old || st > old.stars || (st === old.stars && (G.timed ? (old.left == null || G.timeLeft > old.left) : (old.used == null || used < old.used)));
    if (better) { recs[k] = { stars: st, left: G.timed ? Math.round(G.timeLeft) : null, used: G.timed ? null : used }; try { localStorage.setItem(REC_KEY, JSON.stringify(recs)); } catch (e) {} }
    end(true, `<div class="eff-stars" aria-label="${st} stars">${'★'.repeat(st)}<span>${'☆'.repeat(3 - st)}</span></div>
      <p class="eff-endline">${G.timed ? `${clock(G.timeLeft)} to spare` : `Time taken: ${clock(used)}`} · ${G.mistakes} mistake${G.mistakes === 1 ? '' : 's'} · ${G.hintsUsed} ${esc(hintName)}${G.hintsUsed === 1 ? '' : 's'} used${better && old ? ' · <b>a new best!</b>' : ''}</p>`);
    UI.confetti();
  }
  function lose(gaveUp) {
    G.over = true; G.caught = true; G.gaveUp = gaveUp; stop(); document.onkeydown = null;
    end(false, `<p class="eff-endline">You opened ${G.done} of ${G.total} locks.</p>`);
  }
  function end(won, extra) {
    G.frac = won ? G.frac : 1;
    const wrongs = G.log.filter(x => !x.ok);
    app.innerHTML = `<section class="panel eff-stage eff-end ${won ? 'won' : 'lost'}"><div class="eff-scene" id="scene"></div></section>
      <section class="panel result"><h2>${won ? (R.winTitle || (GREEK ? 'Ἐξέφυγες! You escaped!' : 'Evasisti! You escaped!')) : (R.loseTitle || (GREEK ? 'Ἑάλως! You were caught!' : 'Captus es! You were caught!'))}</h2>
        <div class="eff-endtext">${won ? R.win(G) : R.lose(G)}</div>${extra}
        <div class="row" style="justify-content:center"><button class="btn primary big" id="again">${won ? 'Play again' : 'Try again'}</button><button class="btn" id="set">Change the level or timer</button><a class="btn" href="${GREEK ? '../#ekphyge' : '../#effuge'}">Other escape rooms</a></div>
      </section>
      ${wrongs.length ? `<section class="panel"><h2>Look again <span>the locks that held</span></h2><ul class="eff-review">${wrongs.map(x => `<li>${x.p.promptHTML != null ? x.p.promptHTML : (x.p.lat ? `<span class="lat">${esc(x.p.prompt)}</span>` : esc(x.p.prompt))}<br><span class="muted">${esc(x.p.ask || '')}</span> → <b>${x.p.type === 'mcq' && x.p.optionsHTML ? x.p.optionsHTML[x.p.options.indexOf(x.p.answer)] : esc(x.p.answer)}</b>${x.p.explain ? ` <span class="muted">${esc(x.p.explain)}</span>` : ''}</li>`).join('')}</ul></section>` : ''}`;
    drawScene();
    $('again').onclick = start;
    $('set').onclick = setup;
  }
  setup();
  /* for testing in the browser console: Effuge.game() is the game in progress */
  root.Effuge.game = () => G;
}

/* ---------------- small SVG helpers for the scenes ---------------- */
const SVG = {
  /* lerp */
  mix: (a, b, t) => a + (b - a) * t,
  /* an emoji placed in an SVG */
  emo: (x, y, s, e, extra) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" ${extra || ''}>${e}</text>`,
  /* text with a white halo, for labels on busy backgrounds */
  label: (x, y, s, t, fill, extra) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${fill || '#3a2608'}" stroke="#fffaf0" stroke-width="${s / 4}" paint-order="stroke" font-family="Cinzel, Georgia, serif" font-weight="700" ${extra || ''}>${t}</text>`
};

root.Effuge = { run, mcq, lcq, workingTopics, SVG, rnd, pick, shuffle, uniq, esc, clock, GREEK };
})(window);
