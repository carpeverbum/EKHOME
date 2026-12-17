/* =====================================================================
   SOLO RIVAL: the computer player in the solo (pupil) versions of the
   class games Oh No!, Mystery Box / Pandora's Jar and Lost Kit.
   One script for the Latin and the Greek pages (it knows which it is on
   from the address). Load it after ui.js:
     <script src="../shared/solo-rival.js"></script>          (Latin pages)
     <script src="../../shared/solo-rival.js"></script>       (Greek pages)

   The pupil plays against a fox: Vulpes on the Latin pages, Ἀλώπηξ on the
   Greek ones. The fox takes its turns by itself and gets its questions
   right more or less often, as the pupil chooses (easy, medium, hard).
   The fox's answers are never recorded in the pupil's progress.

   Rival.teams()          the two players, [you, fox], each with a score
   Rival.panelHTML()      the "Your rival" chooser for the setup screen
   Rival.bind(el)         makes that chooser work
   Rival.right()          does the fox get this one right? (true/false)
   Rival.wait(ms)         a pause, so the pupil can see what the fox does
   Rival.turnHTML(q, ok)  what the fox was asked and what it answered
   Rival.resultLine(ts)   "Victoria! You beat Vulpes, 12 to 9." and so on
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const KEY = 'classicsGames-soloRival';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const NAME = GREEK ? 'Ἀλώπηξ' : 'Vulpes';
const LEVELS = [
  { id: 'easy', label: 'Easy', p: .5, about: 'gets about half of its questions right' },
  { id: 'medium', label: 'Medium', p: .7, about: 'gets about seven in ten right' },
  { id: 'hard', label: 'Hard', p: .9, about: 'gets nearly everything right' },
];
let level = 'medium';
try { const v = localStorage.getItem(KEY); if (LEVELS.some(l => l.id === v)) level = v; } catch (e) {}
const cur = () => LEVELS.find(l => l.id === level);

function teams() {
  return [
    { name: 'You', en: 'you', icon: '⭐', colour: '#5b9be0', score: 0 },
    { name: NAME, en: 'the fox', icon: '🦊', colour: '#e2655a', score: 0, cpu: true },
  ];
}
function panelHTML() {
  return `<section class="panel" id="rivalbox"><h2>Your rival <span>🦊 ${esc(NAME)} the fox</span></h2>
    <p style="margin-top:0">You play against ${esc(NAME)}, a cunning fox who takes a turn after each of yours. How clever is the fox?</p>
    <div class="chips" id="rivalchips">${LEVELS.map(l => `<button class="chip" data-rv="${l.id}" aria-pressed="${l.id === level}">${l.label}</button>`).join('')}</div>
    <div class="muted small" id="rivalabout">${esc(NAME)} ${cur().about}.</div></section>`;
}
function bind(el) {
  el = el || document;
  const box = el.querySelector('#rivalchips'); if (!box) return;
  box.addEventListener('click', e => {
    const c = e.target.closest('[data-rv]'); if (!c) return;
    level = c.dataset.rv; try { localStorage.setItem(KEY, level); } catch (er) {}
    box.querySelectorAll('[data-rv]').forEach(x => x.setAttribute('aria-pressed', x === c));
    const a = el.querySelector('#rivalabout'); if (a) a.textContent = `${NAME} ${cur().about}.`;
  });
}
const right = () => Math.random() < cur().p;
const wait = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.min(ms, 250) : ms));
/* what the fox was asked: shown in plain text, so it is not recorded as the pupil's answer */
function turnHTML(q, ok) {
  if (!q) return '';
  const wrongs = (q.options || []).filter(o => o !== q.answer);
  const said = ok || !wrongs.length ? q.answer : wrongs[Math.floor(Math.random() * wrongs.length)];
  const lat = q.lat ? ' class="lat"' : '';
  return `<div class="rival-q"><div class="muted small">${esc(q.ask || 'Question')}</div><div class="rq-prompt"><span${lat}>${esc(q.prompt)}</span></div>
    <div class="rq-said">${esc(NAME)} says: <b>${esc(said)}</b> <span class="${ok ? 'rq-ok' : 'rq-no'}">${ok ? '✓ right' : '✗ wrong'}</span></div>
    ${ok ? '' : `<div class="rq-ans">The answer is <b>${esc(q.answer)}</b>.</div>`}</div>`;
}
function resultLine(ts) {
  const you = ts.find(t => !t.cpu), fox = ts.find(t => t.cpu);
  if (you.score > fox.score) return `Victoria! You beat ${esc(NAME)}, ${you.score} to ${fox.score}.`;
  if (you.score < fox.score) return `${esc(NAME)} wins this time, ${fox.score} to ${you.score}. Play again and outfox the fox!`;
  return `A draw! You and ${esc(NAME)} both have ${you.score}.`;
}
/* a little style for the fox's turn */
const css = document.createElement('style');
css.textContent = `.rival-q { text-align: center; background: var(--tablet, #fffaf0); border: 1px solid var(--line, #d8c9a8); border-radius: 12px; padding: 10px 14px; margin: 10px auto; max-width: 460px; }
.rival-q .rq-prompt { font-size: 1.35rem; margin: 4px 0; }
.rival-q .rq-ok { color: var(--good, #23803a); font-weight: 700; } .rival-q .rq-no { color: var(--bad, #b8342a); font-weight: 700; }
.rival-q .rq-ans { margin-top: 4px; }
.cpu-pick { animation: cpuPick .5s ease-in-out 3 alternate; outline: 4px solid #e2655a; outline-offset: 3px; }
@keyframes cpuPick { from { transform: scale(1); } to { transform: scale(1.08); } }
@media (prefers-reduced-motion: reduce) { .cpu-pick { animation: none; } }`;
document.head.appendChild(css);

root.Rival = { NAME, GREEK, teams, panelHTML, bind, right, wait, turnHTML, resultLine, level: () => level };
})(window);
