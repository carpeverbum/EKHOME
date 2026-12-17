/* =====================================================================
   CLASS TIMER: a countdown for the teacher-led team games (Oh No!,
   Lost Kit, Mystery Box / Pandora's Jar, Quiz Board).

   - Each question gets 10 to 20 seconds, depending on what kind of
     question it is (see secondsFor below).
   - The teacher can pause and resume it: press the Pause button, click
     the timer, or press P on the keyboard.
   - It stops as soon as the question is answered, revealed or left.
   - When it runs out, the game decides what happens (usually: it counts
     as a wrong answer, and the question can pass to the next team).
   - The teacher can switch it off on the game's setup screen. The choice
     is shared by all of these games.

   Use:  ClassTimer.setupHTML()            the On/Off chips for a setup panel
         ClassTimer.wireSetup(container)   makes those chips work
         ClassTimer.start(el, q, { onUp, aloud })   shows the timer before el
         ClassTimer.stop()
   ===================================================================== */
(function (root) {
'use strict';
const KEY = 'classTimer-v1';
let on = true;
try { const v = localStorage.getItem(KEY); if (v !== null) on = v === '1'; } catch (e) {}

/* ---------- how long each kind of question gets ---------- */
const GREEK = /\/greek\//.test(location.pathname);
function secondsFor(q, o) {
  o = o || {};
  if (!q) return 15;
  /* translating a whole sentence aloud, unscrambling, or the teacher's own questions */
  if (q.kind === 'translate' || q.kind === 'unscramble' || q.own) return 20;
  /* picture questions (Year 5) are quick */
  if (q.picPrompt || q.picOpts) return 10;
  const opts = q.options || [];
  const long = q.long || opts.some(x => String(x).length > 34) || String(q.prompt || '').length > 40;
  if (long) return 20;
  const kind = root.LC && LC.kindOf ? LC.kindOf(q) : 'other';
  /* what does it mean? 10s · say it in Latin/Greek or name the form: 15s */
  let s = kind === 'meaning' ? 10 : 15;
  if (o.aloud) s += 3;              /* no options to choose from: a little longer to think */
  if (GREEK && kind === 'meaning') s += 2; /* reading the Greek script takes a moment */
  return Math.max(10, Math.min(20, s));
}

/* ---------- look ---------- */
const css = `
.ctimer { display: flex; align-items: center; gap: 12px; max-width: 640px; margin: 0 auto 14px; padding: 6px 8px 6px 14px; border: 1px solid var(--line); border-radius: 999px; background: var(--ink-3); }
.ctimer .ct-face { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; cursor: pointer; background: none; border: 0; padding: 0; }
.ctimer .ct-num { font-family: var(--f-display); font-weight: 700; font-size: 1.7rem; min-width: 2.2ch; text-align: right; color: var(--brass-2); font-variant-numeric: tabular-nums; }
.ctimer .ct-track { flex: 1; height: 12px; border-radius: 999px; background: rgba(0,0,0,.25); overflow: hidden; }
.ctimer .ct-bar { height: 100%; width: 100%; border-radius: 999px; background: var(--brass); transform-origin: left; }
.ctimer .ct-btn { flex: none; min-width: 7.5em; }
.ctimer.low .ct-num { color: var(--bad); }
.ctimer.low .ct-bar { background: var(--bad); }
.ctimer.paused { border-style: dashed; }
.ctimer.paused .ct-num, .ctimer.paused .ct-bar { opacity: .5; }
.ctimer.up { border-color: var(--bad); }
.ctimer.up .ct-num { color: var(--bad); font-size: 1.3rem; min-width: 0; white-space: nowrap; }
.ctimer.up .ct-btn { display: none; }
@keyframes ct-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12); } }
.ctimer.low:not(.paused):not(.up) .ct-num { animation: ct-pulse 1s infinite; }
@media (prefers-reduced-motion: reduce) { .ctimer .ct-num { animation: none !important; } }
`;
function addStyle() {
  if (document.getElementById('ctimer-css')) return;
  const s = document.createElement('style'); s.id = 'ctimer-css'; s.textContent = css; document.head.appendChild(s);
}

/* ---------- setup chips ---------- */
function setupHTML() {
  return `<div class="label">Timer for each question</div><div class="chips" id="ctimer-opt">
    <button class="chip" data-v="1" aria-pressed="${on}">On: 10 to 20 seconds</button><button class="chip" data-v="0" aria-pressed="${!on}">Off</button></div>
    <p class="muted small" style="margin-top:-6px">Easier questions get less time, sentences get more. You can pause it during a question (or press P).</p>`;
}
function wireSetup(container) {
  const box = (container || document).querySelector('#ctimer-opt'); if (!box) return;
  box.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    on = c.dataset.v === '1'; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (err) {}
    box.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  });
}

/* ---------- the running timer (only ever one at a time) ---------- */
let T = null;
/* clicking any of these means the question has been answered, revealed or left */
const ENDS = '.opt, #rev, #yes, #no, #back, #cont, #pass, #nx, [data-k], #aw .btn:not(#peek)';
function stop() {
  if (!T) return;
  clearInterval(T.id);
  document.removeEventListener('keydown', T.key, true);
  document.removeEventListener('click', T.click, true);
  T = null;
}
function draw() {
  const el = T.el, left = Math.max(0, T.left);
  el.querySelector('.ct-num').textContent = Math.ceil(left / 1000);
  el.querySelector('.ct-bar').style.transform = `scaleX(${left / T.total})`;
  el.classList.toggle('low', left <= 3000);
  el.classList.toggle('paused', T.paused);
  const b = el.querySelector('.ct-btn');
  b.textContent = T.paused ? '▶ Resume' : '⏸ Pause';
  b.setAttribute('aria-pressed', T.paused);
}
function toggle() {
  if (!T || T.done) return;
  if (T.paused) { T.paused = false; T.last = Date.now(); } else { T.paused = true; }
  draw();
}
function start(at, q, o) {
  stop();
  o = o || {};
  if (!on || !at || !at.parentNode) return;
  addStyle();
  const secs = o.seconds || secondsFor(q, o);
  const old = at.parentNode.querySelector(':scope > .ctimer'); if (old) old.remove();
  const el = document.createElement('div'); el.className = 'ctimer'; el.setAttribute('role', 'timer');
  el.innerHTML = `<button type="button" class="ct-face" title="Pause or resume the timer (P)" aria-label="Time left, in seconds. Click to pause or resume."><span class="ct-num">${secs}</span><span class="ct-track"><span class="ct-bar" style="display:block"></span></span></button>
    <button type="button" class="btn sm ct-btn" aria-pressed="false">⏸ Pause</button>`;
  at.parentNode.insertBefore(el, at);
  T = { el, total: secs * 1000, left: secs * 1000, last: Date.now(), paused: false, done: false, onUp: o.onUp };
  const me = T;
  el.querySelector('.ct-face').onclick = toggle;
  el.querySelector('.ct-btn').onclick = toggle;
  T.key = e => {
    if ((e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); e.stopImmediatePropagation(); toggle(); }
  };
  T.click = e => { if (e.target.closest && e.target.closest(ENDS) && !e.target.closest('.ctimer')) finishWith(me); };
  document.addEventListener('keydown', T.key, true);
  document.addEventListener('click', T.click, true);
  T.id = setInterval(() => {
    if (T !== me) return;
    if (!el.isConnected || document.querySelector('.overlay')) return stop(); /* question gone, or a reveal is showing */
    const now = Date.now();
    if (!T.paused) T.left -= now - T.last;
    T.last = now;
    if (T.left <= 0) {
      T.done = true; T.left = 0; draw();
      el.classList.add('up'); el.querySelector('.ct-num').textContent = 'Time’s up!';
      const f = T.onUp; stop();
      if (f) f();
      return;
    }
    draw();
  }, 100);
  draw();
}
/* answered in time: freeze the timer where it is */
function finishWith(t) { if (T !== t) return; t.el.classList.add('paused'); t.el.querySelector('.ct-btn').remove(); t.el.querySelector('.ct-face').onclick = null; stop(); }

root.ClassTimer = { secondsFor, setupHTML, wireSetup, start, stop: () => { if (T) finishWith(T); }, get on() { return on; } };
})(window);
