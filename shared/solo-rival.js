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
   Rival.gate(title, sub) false (and shows a "closed" page) during school
                          hours; true at any other time. Call it before setup().

   SCHOOL HOURS. These games are for home: they are closed to pupils in
   school hours in term time (the school's own hours and holidays, see
   below). They are open after school, on Sundays and in the holidays. A teacher who has
   opened the teacher area in this tab, or who types the teacher password
   on the closed page, can always play them.
   TO CHANGE THE HOURS: edit START and END below.
   TO CHANGE THE HOLIDAYS: edit HOLS_FIXED below (and in parse-first too).
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const KEY = 'classicsGames-soloRival';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const NAME = GREEK ? 'Ἀλώπηξ' : 'Vulpes';
/* School hours and holidays: the school's own, the same as Parse First's
   accelerated-mode lock (parse-first/index.html). Times are UK time.
   Mon, Tue, Thu, Fri 8.00-17.30; Wed 8.00-16.30; Sat 8.00-13.30; Sunday free.
   END is when school finishes, in minutes after midnight, by day (0 = Sunday). */
const START = 8 * 60;
const END = [0, 17 * 60 + 30, 17 * 60 + 30, 16 * 60 + 30, 17 * 60 + 30, 17 * 60 + 30, 13 * 60 + 30];
/* holidays, first and last day off (both included). 2026-27 are the school's own dates;
   later years follow the standard prep-school pattern in holsFor() */
const HOLS_FIXED = [
  ['2026-12-19', '2027-01-12'], // Christmas
  ['2027-02-13', '2027-02-21'], // half term
  ['2027-03-26', '2027-04-20'], // Easter
  ['2027-05-03', '2027-05-03'], // bank holiday
  ['2027-05-29', '2027-06-06'], // half term
  ['2027-07-10', '2027-09-01'], // summer
];
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const onAfter = (y, m, day, wd) => { const d = new Date(y, m - 1, day); while (d.getDay() !== wd) d.setDate(d.getDate() + 1); return d; };
function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); }
function holsFor(Y) { // academic year starting September Y (Y >= 2027)
  const out = [], push = (a, b) => out.push([ymd(a), ymd(b)]);
  const oct = onAfter(Y, 10, 17, 6); push(oct, addD(oct, 15));                       // October half term (two weeks)
  const xs = onAfter(Y, 12, 13, 6), xe = onAfter(Y + 1, 1, 6, 2); push(xs, xe);        // Christmas
  const fh = onAfter(Y + 1, 2, 10, 6); push(fh, addD(fh, 8));                         // February half term
  const E = easter(Y + 1), es0 = onAfter(Y + 1, 3, 22, 5), gf = addD(E, -2); const es = gf < es0 ? gf : es0;
  const ee = new Date(Math.max(addD(es, 25), addD(E, 8))); push(es, ee);             // Easter
  const bh = onAfter(Y + 1, 5, 1, 1); push(bh, bh);                                   // early May bank holiday
  const mh = addD(onAfter(Y + 1, 5, 25, 1), -2); push(mh, addD(mh, 8));               // May half term
  const ss = onAfter(Y + 1, 7, 4, 6), se = onAfter(Y + 1, 9, 1, 3); push(ss, se);      // summer
  return out;
}
function holidays() { let h = HOLS_FIXED.slice(); for (let y = 2027; y <= new Date().getFullYear() + 1; y++) h = h.concat(holsFor(y)); return h; }
/* the date and time now in the UK, whatever the computer's time zone */
function ukNow(d) {
  const P = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(d || new Date()).map(p => [p.type, p.value]));
  const day = `${P.year}-${P.month}-${P.day}`;
  return { day, wd: new Date(+P.year, +P.month - 1, +P.day).getDay(), mins: (+P.hour % 24) * 60 + +P.minute };
}
function schoolHours(d) {
  const n = ukNow(d);
  if (n.wd === 0 || holidays().some(([a, b]) => n.day >= a && n.day <= b)) return false;
  return n.mins >= START && n.mins < END[n.wd];
}
const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
const hm = mins => `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
function gate(title, sub) {
  if (!schoolHours() || isTeacher()) return true;
  if (root.UI) root.UI.topbar(title, sub);
  const app = document.getElementById('app');
  app.innerHTML = `<section class="panel" style="text-align:center;max-width:640px;margin:30px auto"><div style="font-size:3.5rem" aria-hidden="true">🦊💤</div>
    <h2 style="justify-content:center">${esc(NAME)} is asleep until the end of school</h2>
    <p>This game is for playing at home. Today it opens at <b>${hm(END[ukNow().wd])}</b>, when school finishes. It is open all day on Sundays and in the holidays.</p>
    <p class="muted">There are plenty of other games on the homepage to play now.</p>
    <form id="rvPw" style="margin-top:14px"><label for="rvPwIn"><b>Teacher?</b> Type the teacher password to open it on this computer.</label>
      <div class="row" style="justify-content:center;margin-top:8px"><input id="rvPwIn" type="password" autocomplete="off" placeholder="Password" aria-label="Teacher password"><button class="btn" type="submit">Open</button></div>
      <p id="rvPwErr" role="alert" style="color:var(--bad)"></p></form></section>`;
  const loadPw = done => { if (root.EKPW) return done(); const me = document.querySelector('script[src*="solo-rival.js"]'); const sc = document.createElement('script'); sc.src = new URL('pw.js', me.src).href; sc.onload = done; document.body.appendChild(sc); };
  document.getElementById('rvPw').onsubmit = e => { e.preventDefault(); const v = document.getElementById('rvPwIn').value;
    loadPw(() => { if (root.EKPW && root.EKPW.ok('teacher', v)) { try { sessionStorage.setItem('latinGames-teacher', '1'); } catch (er) {} location.reload(); } else document.getElementById('rvPwErr').textContent = 'That is not the teacher password.'; }); };
  return false;
}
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

root.Rival = { NAME, GREEK, gate, schoolHours, teams, panelHTML, bind, right, wait, turnHTML, resultLine, level: () => level };
})(window);
