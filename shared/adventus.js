/* =====================================================================
   ADVENT CALENDAR, for both sites (feriae-adventus/ and greek/heortai-adventus/).
   One door for each day from Advent Sunday to Christmas Eve (22 to 28 doors,
   depending on the year). A door opens on its own day or later: solve the
   day’s puzzle (a riddle, mystery, code, word search, anagram, snowman, memory
   game…) to open it, and find a Christmassy Latin or Greek word behind it.
   Opened doors are remembered on this computer for this Advent.
   A teacher preview, the owner’s password or an early link opens every door.
   Needs ui.js, feriae.js and puzzles.js. The page calls
   Adventus.run({ id, title, sub, words, puzzles }), where each word is
   [emoji, word, meaning, note] and each puzzle is as in puzzles.js.
   The last word and the last puzzle are always for Christmas Eve.
   ===================================================================== */
(function (root) {
'use strict';
const DAY = 864e5;
function run(o) {
  const F = root.Feriae, UI = root.UI, E = F.esc, $ = id => document.getElementById(id), app = $('app');
  if (!F.gate(o.id, o.title, o.sub)) return;
  const f = F.BY_ID[o.id], st = F.stateOf(f), mode = F.modeOf(o.id);
  const start = st.start, n = Math.round((new Date(start.getFullYear(), 11, 24) - start) / DAY) + 1;
  const KEY = `feriae-advent-${F.GREEK ? 'gk' : 'la'}-${start.getFullYear()}`;
  let opened = []; try { opened = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(opened)); } catch (e) {} };
  const today = new Date(), dayNo = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - start) / DAY) + 1;
  const allOpen = mode !== 'open';
  const canOpen = k => allOpen || k <= dayNo;
  /* the doors are laid out in a jumbled order, the same every year */
  const order = F.withSeed(start.getFullYear(), () => F.shuffle(Array.from({ length: n }, (_, i) => i + 1)));
  /* the last word is always for Christmas Eve */
  const wordFor = k => k === n ? o.words[o.words.length - 1] : o.words[(k - 1) % (o.words.length - 1)];
  const puzzleFor = k => k === n ? o.puzzles[o.puzzles.length - 1] : o.puzzles[(k - 1) % (o.puzzles.length - 1)];
  const dateOf = k => new Date(start.getTime() + (k - 1) * DAY);
  addCSS();
  function home(msg) {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel adv-wrap"><div class="adv-head"><h2>${E(o.heading)}</h2><p class="muted">${E(o.intro)} ${allOpen ? '<b>Every door can be opened now, because this is a preview.</b>' : `Today is door <b>${Math.min(dayNo, n)}</b>.`}</p></div>
      <div class="adv" id="adv">${order.map(k => { const got = opened.includes(k), ok = canOpen(k), w = wordFor(k);
        return `<button class="door-a${got ? ' open' : ''}${!got && ok && (k === dayNo) ? ' today' : ''}" data-k="${k}"${ok ? '' : ' disabled'} aria-label="${got ? `Door ${k}: ${E(w[1])}, ${E(w[2])}` : ok ? `Door ${k}: open it` : `Door ${k}: opens on ${F.dayText(dateOf(k))}`}">
          ${got ? `<span class="adv-e" aria-hidden="true">${w[0]}</span><span class="adv-w lat">${E(w[1])}</span>` : `<span class="adv-n">${k}</span>${ok ? '' : '<span class="adv-l" aria-hidden="true">🔒</span>'}`}</button>`; }).join('')}</div>
      ${msg || ''}<p class="muted small" style="margin-top:10px">${opened.length} of ${n} doors open. Click an open door to read it again, or to play its puzzle again.</p></section>`;
    $('adv').onclick = e => { const b = e.target.closest('.door-a'); if (!b || b.disabled) return; const k = +b.dataset.k; if (opened.includes(k)) return home(card(k, true)); ask(k); };
    const again = $('advAgain'); if (again) again.onclick = () => ask(+again.dataset.k);
  }
  function card(k, replay) {
    const w = wordFor(k);
    return `<div class="adv-card"><div class="adv-big" aria-hidden="true">${w[0]}</div><div><div class="adv-day">Door ${k} · ${F.dayText(dateOf(k))}</div><div class="adv-word lat">${E(w[1])}</div><div class="adv-mean">${E(w[2])}</div><p>${E(w[3])}</p>${replay ? `<button class="btn sm" id="advAgain" data-k="${k}">🧩 Play this door’s puzzle again</button>` : ''}</div></div>`;
  }
  function ask(k) {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel adv-pz"><p class="adv-tag">🚪 Door ${k} · ${F.dayText(dateOf(k))}</p><div id="pz"></div>
      <div class="row" style="justify-content:center;margin-top:10px"><button class="btn sm" id="advBack">Back to the calendar</button></div></section>`;
    $('advBack').onclick = () => home();
    root.Puzzles.render($('pz'), puzzleFor(k), () => {
      const first = !opened.includes(k);
      if (first) opened.push(k); save(); home(card(k));
      if (first && opened.length === n) UI.confetti();
    });
  }
  home();
}
function addCSS() {
  if (document.getElementById('advCSS')) return;
  const s = document.createElement('style'); s.id = 'advCSS';
  s.textContent = `
.adv-wrap { background: linear-gradient(180deg, #1d2a4a, #2e3f6b); color: #fff; }
.adv-wrap h2 { color: #ffe680; }
.adv-wrap .muted, .adv-wrap .muted b { color: #dfe6f5; }
.adv { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 10px; }
.door-a { position: relative; aspect-ratio: 1; border-radius: 10px; border: 2px solid #f2c14e; cursor: pointer; color: #5a1010; font: inherit;
  background: linear-gradient(135deg, #b3261e, #8a1c1c); box-shadow: 0 4px 0 #5a1010; transition: transform .15s; overflow: hidden; }
.door-a:nth-child(3n) { background: linear-gradient(135deg, #2f7a3a, #1f5a2a); box-shadow: 0 4px 0 #123a1a; }
.door-a:nth-child(4n) { background: linear-gradient(135deg, #c98a1a, #a06a10); box-shadow: 0 4px 0 #6a440a; }
.door-a:hover:not(:disabled) { transform: translateY(-3px) rotate(-1deg); }
.door-a:disabled { cursor: not-allowed; filter: saturate(.5) brightness(.8); }
.door-a .adv-n { font-family: var(--f-display); font-size: 1.8rem; color: #fff8e0; text-shadow: 0 2px 0 rgba(0,0,0,.3); }
.door-a .adv-l { position: absolute; bottom: 4px; right: 6px; font-size: .9rem; }
.door-a.today { animation: glow 1.6s ease-in-out infinite alternate; }
@keyframes glow { to { box-shadow: 0 0 0 4px #ffe680, 0 0 18px #ffe680; } }
.door-a.open { background: #fffdf5 !important; box-shadow: inset 0 0 0 3px #f2c14e !important; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.door-a.open .adv-e { font-size: 2rem; } .door-a.open .adv-w { font-size: .9rem; color: #2a2116; }
.adv-card { display: flex; gap: 16px; align-items: center; margin-top: 14px; background: #fffdf5; color: var(--text); border: 2px solid #f2c14e; border-radius: 12px; padding: 12px 16px; }
.adv-big { font-size: 3.6rem; } .adv-day { font-size: .85rem; color: var(--muted); }
.adv-word { font-size: 1.8rem; color: #8a1c1c; } .adv-mean { font-weight: 700; } .adv-card p { margin: 6px 0 0; }
.adv-pz .adv-tag { text-align: center; color: #8a1c1c; font-weight: 700; margin: 0 0 6px; }
.adv-card .btn { margin-top: 8px; }
@media (prefers-reduced-motion: reduce) { .door-a.today { animation: none; box-shadow: 0 0 0 4px #ffe680; } }
`;
  document.head.appendChild(s);
}
root.Adventus = { run };
})(window);
