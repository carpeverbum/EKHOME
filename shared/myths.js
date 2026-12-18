/* =====================================================================
   FABULA DIEI (Latin site) and Ὁ ΜΥΘΟΣ ΤΗΣ ἩΜΕΡΑΣ (Greek site):
   a short myth, legend or episode from history for each day.
   A tile on the homepage opens today's story on a scroll. Reading to the
   end and pressing "Collect" adds it to the pupil's library, which is a
   building in the Forum (Latin) or the Agora (Greek).
   The collection is kept in this browser only, like the rest of the
   pupil's progress.

   The stories themselves are in myth-stories.js (load it first).
   This file uses the scroll from famous.js (load that first too).
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const KEY = GREEK ? 'greekGames-myths-v1' : 'latinGames-myths-v1';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------------- the stories ---------------- */
function parse(text) {
  return String(text || '').split(/^## /m).map(b => b.trim()).filter(Boolean).map(b => {
    const lines = b.split('\n'), head = lines.shift().split('|').map(x => x.trim());
    const p = lines.join('\n').split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
    return { id: head[0], kind: head[1] || 'Myth', t: head[2] || head[0], l: head[3] || '', src: head[4] || '', p };
  }).filter(s => s.id && s.p.length);
}
const STORIES = parse(GREEK ? root.MYTHS_GREEK : root.MYTHS_ROMAN);
const BY_ID = {}; STORIES.forEach(s => { BY_ID[s.id] = s; });

/* ---------------- today ---------------- */
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function dayNumber(d) { d = d || new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
/* a fixed shuffle, so the order is the same for everyone in the class */
function order(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i); let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const ORDER = order(STORIES.length, GREEK ? 1184 : 509);
function storyOfDay(d) { return STORIES.length ? STORIES[ORDER[dayNumber(d) % STORIES.length]] : null; }

/* ---------------- the collection ---------------- */
function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
const has = id => !!load()[id];
const count = () => Object.keys(load()).filter(id => BY_ID[id]).length;
function collect(id) { const c = load(); if (!c[id] && BY_ID[id]) { c[id] = dayKey(new Date()); save(c); return true; } return false; }

const WORD = GREEK
  ? { tile: 'Μῦθοι', tileEn: 'a story every day', head: 'Ὁ μῦθος τῆς ἡμέρας', bye: 'Χαῖρε', where: 'the Library of Pantainos in your Agora', place: 'the Agora', href: 'agora/', lib: 'Βιβλιοθήκη' }
  : { tile: 'Fabula diei', tileEn: 'story of the day', head: 'Fabula diei', bye: 'Valē', where: 'the Library of Trajan in your Forum', place: 'the Forum', href: 'forum/', lib: 'Bibliotheca' };
const KINDS = { Myth: 'gods, heroes and monsters', Legend: 'a story the ancients told as history, which may not be true', History: 'it really happened, as an ancient writer tells it' };

/* a scroll, for the tile and the library shelves */
const SCROLL = (shut) => `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
  <path d="M16 12h34a6 6 0 0 1 0 12H20" fill="${shut ? '#e9e2d2' : '#fbf1d4'}"/><path d="M16 12a6 6 0 0 0 0 12h4v28a6 6 0 0 0 6 6h28V24" fill="${shut ? '#e9e2d2' : '#fbf1d4'}"/>
  <path d="M54 58a6 6 0 0 0 6-6v-4H48v4a6 6 0 0 0 6 6" fill="${shut ? '#d8cfbc' : '#f2c14e'}"/>
  ${shut ? '<path d="M30 34q0-6 6-6t6 6q0 4-6 6v3M36 48v.5" stroke-width="3"/>' : '<path d="M28 32h18M28 39h18M28 46h12" stroke-width="2"/>'}</svg>`;

/* ---------------- styles ---------------- */
const CSS = `
.door.my-tile { background: linear-gradient(180deg, #fff, #fbefd2); border-color: #d8a84a; cursor: pointer; font: inherit; color: inherit; width: 100%; }
.door.my-tile .icon { color: #8a5a2a; }
.door.my-tile { position: relative; }
.door.my-tile .my-star { position: absolute; top: 6px; right: 14px; font-size: 1.1rem; line-height: 1; color: #f2a93b; text-shadow: 0 1px 0 #fff; }
.door.my-tile.got .my-star { color: #2f9e44; }
.door.my-tile .my-today { font-family: var(--f-display, Georgia, serif); font-size: .98rem; color: #7a2a10; line-height: 1.25; }
.door.my-tile .count { font-size: .82rem; color: var(--muted, #6b604c); }
html.ek-nox .door.my-tile { background: #2e2616; }
html.ek-nox .door.my-tile .my-today { color: #ffb48a; }

.fx-scroll .my-kind { display: inline-block; font: 700 .75rem var(--f-body, system-ui, sans-serif); letter-spacing: .08em; text-transform: uppercase; color: #fff; border-radius: 999px; padding: 2px 10px; margin: 0 0 6px; }
.my-kind.k-Myth { background: #7a3a8a; } .my-kind.k-Legend { background: #b35a00; } .my-kind.k-History { background: #2f6f9e; }
.fx-scroll .my-story p { margin: 0 0 11px; line-height: 1.6; font-size: 1.04rem; }
.fx-scroll .my-story p:first-child::first-letter { font-family: 'Cinzel', var(--f-display, Georgia, serif); font-size: 2.6em; float: left; line-height: .9; padding: 4px 6px 0 0; color: #8a3a10; }
.fx-scroll .my-src { font-size: .85rem; color: #6b4a26; border-top: 1px dashed #c9a96a; padding-top: 8px; margin: 6px 0 0; }
.fx-scroll .my-kindnote { font-size: .8rem; color: #6b4a26; margin: -2px 0 12px; font-style: italic; }

.my-coll { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.my-coll li { margin: 0; }
.my-coll button { width: 100%; height: 100%; font: inherit; color: inherit; background: #fff; border: 2px solid #f0e0b8; border-radius: 12px; padding: 8px 8px 10px; text-align: center; cursor: pointer; }
.my-coll button:hover, .my-coll button:focus-visible { border-color: #f2a93b; outline: none; }
.my-coll button[disabled] { cursor: default; border-style: dashed; opacity: .7; }
.my-coll svg { width: 56px; height: 56px; display: block; margin: 0 auto 4px; color: #8a5a2a; }
.my-coll b { display: block; font-family: var(--f-display, Georgia, serif); font-size: .88rem; color: #7a2a10; line-height: 1.2; }
.my-coll small { display: block; color: #6b604c; font-size: .76rem; margin-top: 2px; }
.my-coll .my-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; vertical-align: 1px; }
.my-dot.k-Myth { background: #7a3a8a; } .my-dot.k-Legend { background: #b35a00; } .my-dot.k-History { background: #2f6f9e; }
.my-key { font-size: .85rem; color: #6b604c; margin: 0 0 10px; }
.my-key span { margin-right: 12px; white-space: nowrap; }
html.ek-nox .my-coll button { background: #2d271c; border-color: #5a4a2a; }
html.ek-nox .my-coll b { color: #ffb48a; } html.ek-nox .my-coll small, html.ek-nox .my-key { color: #c8bca4; }
`;
function addCSS() {
  if (root.Famous && root.Famous.addCSS) root.Famous.addCSS();
  if (document.getElementById('my-css')) return;
  const st = document.createElement('style'); st.id = 'my-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
}

/* ---------------- the homepage tile ---------------- */
function countText() { return `${count()} of ${STORIES.length} collected · a new story every day`; }
function tileHTML() {
  addCSS();
  const s = storyOfDay(); if (!s) return '';
  const got = has(s.id);
  /* on the homepage: just the title, with a star (not yet collected) or a tick (collected) in the corner, like the famous person */
  return `<button type="button" class="door my-tile${got ? ' got' : ''}" data-my-open="${esc(s.id)}" aria-label="${esc(WORD.head)}, ${esc(WORD.tileEn)}: ${esc(s.t)}. ${got ? 'In your library. Open to read it again.' : 'Open to read it and collect it.'} ${esc(countText())}">
    <span class="my-star" aria-hidden="true">${got ? '✓' : '★'}</span>
    <span class="icon">${SCROLL(false)}</span><span class="name">${esc(WORD.tile)}</span><span class="latin">${esc(WORD.tileEn)}</span>
    <span class="year">Myths and history</span><span class="my-today">${esc(s.t)}</span></button>`;
}

/* ---------------- the story, on a scroll ---------------- */
function storyHTML(s, today) {
  const got = has(s.id);
  return `<span class="my-kind k-${esc(s.kind)}">${esc(s.kind)}</span><h2 tabindex="-1">${esc(s.t)}</h2>${s.l ? `<p class="fx-sub" lang="${GREEK ? 'grc' : 'la'}">${esc(s.l)}</p>` : ''}
    <p class="my-kindnote">${esc(s.kind)}: ${esc(KINDS[s.kind] || '')}</p>
    <div class="my-story">${s.p.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    ${s.src ? `<p class="my-src"><b>Where this story comes from:</b> ${esc(s.src)}</p>` : ''}
    ${got ? `<p class="fx-got">✓ This story is in your collection, in ${esc(WORD.where)}.</p>` : ''}
    <div class="fx-btns">${!got && today ? `<button type="button" class="fx-btn go" data-my-collect="${esc(s.id)}">★ Collect this story</button>` : ''}
      <button type="button" class="fx-btn plain" data-fx-close>${WORD.bye}: close</button></div>`;
}
function open(id, opts) {
  const s = BY_ID[id]; if (!s || !root.Famous) return;
  addCSS();
  const today = opts && opts.today != null ? opts.today : (storyOfDay() || {}).id === id;
  const ov = root.Famous.openScroll(storyHTML(s, today), s.t);
  /* start at the top of the story, not at the buttons */
  const h = ov && ov.querySelector('h2'); if (h) try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
  if (ov) ov.scrollTop = 0;
}
function afterCollect(s, btn) {
  const btns = btn.closest('.fx-btns');
  btns.insertAdjacentHTML('beforebegin', `<p class="fx-got">★ “${esc(s.t)}” has joined your collection! You can read it again in ${esc(WORD.where)}.</p>`);
  btn.remove();
  if (document.getElementById('pmHome')) btns.insertAdjacentHTML('afterbegin', `<a class="fx-btn go" href="${WORD.href}">See your library</a>`);
  const c = btns.querySelector('[data-fx-close]'); if (c) c.focus();
  document.querySelectorAll('.my-tile[data-my-open="' + s.id + '"]').forEach(el => {
    el.classList.add('got');
    const st = el.querySelector('.my-star'); if (st) st.textContent = '✓';
    el.setAttribute('aria-label', el.getAttribute('aria-label').replace('Open to read it and collect it.', 'In your library. Open to read it again.').replace(/\d+ of \d+ collected/, count() + ' of ' + STORIES.length + ' collected'));
  });
  try { document.dispatchEvent(new CustomEvent('my-collected', { detail: s.id })); } catch (e) {}
}

/* ---------------- the library, for the Forum and the Agora ---------------- */
function collectionHTML() {
  addCSS();
  const c = load(), today = storyOfDay() || {}, n = count();
  const all = STORIES.map(s => c[s.id]
    ? `<li><button type="button" data-my-open="${esc(s.id)}" title="${esc(s.t)}: collected ${esc(c[s.id])}">${SCROLL(false)}<b>${esc(s.t)}</b><small><span class="my-dot k-${esc(s.kind)}"></span>${esc(s.kind)}</small></button></li>`
    : s.id === today.id
      ? `<li><button type="button" data-my-open="${esc(s.id)}" title="Today’s story: open it to read and collect it">${SCROLL(false)}<b>${esc(s.t)}</b><small>today: read and collect!</small></button></li>`
      : `<li><button type="button" disabled title="Not read yet: look out for it on the homepage">${SCROLL(true)}<b>?</b><small>not read yet</small></button></li>`).join('');
  return `<p>${n ? `You have collected <b>${n} of ${STORIES.length}</b> stories.` : 'No stories on your shelves yet.'} A different story appears on the homepage every day: read it to the end and press <b>Collect</b> to add it here. Click any story you have collected to read it again.</p>
    <p class="my-key">${Object.keys(KINDS).map(k => `<span><span class="my-dot k-${k}"></span><b>${k}</b>: ${esc(KINDS[k])}</span>`).join(' ')}</p>
    <ul class="my-coll">${all}</ul>`;
}

/* ---------------- clicks ---------------- */
document.addEventListener('click', e => {
  const t = e.target;
  const col = t.closest && t.closest('[data-my-collect]');
  if (col) { const id = col.getAttribute('data-my-collect'); if (collect(id)) afterCollect(BY_ID[id], col); return; }
  const op = t.closest && t.closest('[data-my-open]');
  if (op) { const id = op.getAttribute('data-my-open'); open(id, { today: (storyOfDay() || {}).id === id }); }
});

root.Myths = { GREEK, STORIES, KINDS, storyOfDay, has, collect, load, count, tileHTML, collectionHTML, open, addCSS, SCROLL, WORD };
})(typeof window !== 'undefined' ? window : this);
