/* =====================================================================
   ARRANGE THE TILES (teacher only): put the tiles on the homepage, the
   year-group pages and the escape-room page in the order the teacher wants.
   Shared by index.html (Latin) and greek/index.html (Greek).

   The order pupils see is in shared/tile-order.js (or greek/shared/tile-order.js),
   as window.TILE_ORDER = { home: [...], year5: [...], effuge: [...] }.
   Each tile is named by its link (e.g. "#year5", "pontes/", "dice/"), or
   "stone" for the fact of the day and "myths" for the story of the day.
   A tile that is not in the list (a new game, say) goes after the others,
   in its usual place among them. A page with no list keeps the usual order.
   On the year pages the tiles sit under headings (Learn, Practise, ...):
   each tile moves only within its own heading.

   Like Verba Nova, this is a static website, so the teacher publishes the
   order by writing that file in the GitHub repository through the GitHub API,
   with the same GitHub key as Verba Nova (kept in this browser only).
   Changes not yet published are kept on this device, so the teacher sees
   them straight away; pupils see them once they are published.

   TileArrange({ file, verbaNova, storeKey, views: { home: 'the homepage', ... } })
   ===================================================================== */
(function (root) {
'use strict';
const TOKEN_KEY = 'latinGames-githubKey', TEACHER_KEY = 'latinGames-teacher';
const REPO = 'carpeverbum/EKHOME', BRANCH = 'main';

root.TileArrange = function (o) {
  const API = `https://api.github.com/repos/${REPO}/contents/${o.file}`;
  const EDIT = `https://github.com/${REPO}/edit/${BRANCH}/${o.file}`;
  const DRAFT = o.storeKey + '-draft', START = o.storeKey + '-start';
  const isTeacher = () => { try { return sessionStorage.getItem(TEACHER_KEY) === '1'; } catch (e) { return false; } };
  const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const clean = x => JSON.parse(JSON.stringify(x || {}));
  let published = clean(root.TILE_ORDER);
  /* the draft holds only the pages the teacher has changed; null means "back to the usual order" */
  let draft = {}; try { draft = JSON.parse(localStorage.getItem(DRAFT) || '{}') || {}; } catch (e) {}
  const saveDraft = () => { try { Object.keys(draft).length ? localStorage.setItem(DRAFT, JSON.stringify(draft)) : localStorage.removeItem(DRAFT); } catch (e) {} };
  const merged = base => { const m = clean(base); Object.keys(draft).forEach(k => { if (draft[k]) m[k] = draft[k]; else delete m[k]; }); return m; };
  /* pupils never see a draft, even on a shared computer, once the teacher has left */
  const orderNow = () => isTeacher() ? merged(published) : published;
  let on = false, busy = false, natural = [], dragged = null;

  addCSS();
  const viewKey = () => { const h = location.hash.slice(1); return h === '' ? 'home' : o.views[h] ? h : null; };
  /* a page can have several boxes of tiles (the year pages have one under each heading);
     tiles move only within their own box, and the saved order lists them all */
  const boxes = () => Array.from(document.querySelectorAll('#app .doors, #app .grid'));
  function keyOf(el) {
    if (el.dataset.tile) return el.dataset.tile;
    const h = el.getAttribute('href');
    if (h) return h.replace(/[?].*$/, '').replace(/^\.\//, '');
    if (el.classList.contains('fx-stone')) return 'stone';
    if (el.classList.contains('my-tile')) return 'myths';
    return '';
  }
  const tiles = b => Array.from(b.children).filter(el => !el.classList.contains('ta-bar'));
  const allTiles = bs => bs.flatMap(tiles);
  /* tiles in the list come first, in its order; the rest keep their usual order (nat) */
  function sortBox(b, list, nat) {
    const all = tiles(b), pos = new Map((list || []).map((k, i) => [k, i]));
    const usual = k => { const j = (nat || []).indexOf(k); return j < 0 ? 1e6 : j; };
    const ranked = all.map((el, i) => ({ el, i: usual(keyOf(el)) * 1000 + i, p: pos.has(keyOf(el)) ? pos.get(keyOf(el)) : Infinity }));
    ranked.sort((a, c) => a.p - c.p || a.i - c.i).forEach(x => b.appendChild(x.el));
  }
  const sortAll = (bs, list) => bs.forEach((b, n) => sortBox(b, list, natural[n]));

  /* run after the homepage has drawn a page */
  function apply() {
    on = false;
    const v = viewKey(), bs = boxes();
    document.querySelectorAll('.ta-bar').forEach(x => x.remove());
    if (!v || !bs.length) return;
    natural = bs.map(b => tiles(b).map(keyOf));
    sortAll(bs, orderNow()[v]);
    if (!isTeacher()) return;
    const bar = document.createElement('div'); bar.className = 'ta-bar'; bar.setAttribute('aria-live', 'polite');
    const anchor = bs[0].closest('.ygroup') || bs[0];
    anchor.parentNode.insertBefore(bar, anchor);
    let start = false; try { start = sessionStorage.getItem(START) === '1'; sessionStorage.removeItem(START); } catch (e) {}
    if (start && v === 'home') { on = true; bs.forEach(b => b.classList.add('ta-on')); decorate(bs); }
    showBar();
  }

  function decorate(bs) {
    bs.forEach(b => tiles(b).forEach((el, i, all) => {
      el.setAttribute('draggable', 'true');
      let c = el.querySelector(':scope > .ta-ctl');
      if (!c) { c = document.createElement('span'); c.className = 'ta-ctl'; el.appendChild(c); }
      /* spans, not buttons, because some tiles are buttons themselves */
      c.innerHTML = `<span role="button" tabindex="0" class="ta-mv" data-mv="-1" aria-label="Move earlier"${i ? '' : ' aria-disabled="true"'}>◀</span><span class="ta-n">${i + 1}</span><span role="button" tabindex="0" class="ta-mv" data-mv="1" aria-label="Move later"${i < all.length - 1 ? '' : ' aria-disabled="true"'}>▶</span>`;
    }));
  }
  function undecorate(bs) { allTiles(bs).forEach(el => { el.removeAttribute('draggable'); const c = el.querySelector(':scope > .ta-ctl'); if (c) c.remove(); }); }

  function changed() {
    const v = viewKey(), bs = boxes(); if (!v || !bs.length) return;
    const now = allTiles(bs).map(keyOf).filter(Boolean);
    if (same(now, natural.flatMap(k => sortedKeys(k, published[v] || [])))) delete draft[v]; else draft[v] = now;
    saveDraft(); decorate(bs); showBar();
  }
  const same = (a, c) => JSON.stringify(a) === JSON.stringify(c);
  function sortedKeys(keys, list) { const pos = new Map(list.map((k, i) => [k, i])); return keys.filter(Boolean).map((k, i) => ({ k, i, p: pos.has(k) ? pos.get(k) : Infinity })).sort((a, c) => a.p - c.p || a.i - c.i).map(x => x.k); }

  function showBar(msg) {
    const bar = document.querySelector('.ta-bar'), v = viewKey(); if (!bar || !v) return;
    const pending = Object.keys(draft).length, here = v in draft;
    const others = Object.keys(draft).filter(k => k !== v).map(k => o.views[k] || k);
    const status = msg || (pending
      ? `<p class="ta-pend"><b>Pupils cannot see your new order yet${others.length ? ` (${here ? 'this page and ' : ''}${esc(others.join(', '))})` : ''}.</b>
          ${getToken() ? '<button type="button" class="ta-btn primary" data-ta="publish">Publish to pupils</button>' : `To publish it, connect this device to GitHub on the <a href="${esc(o.verbaNova)}">Verba Nova</a> page first (once only), then come back here.`}
          <button type="button" class="ta-btn" data-ta="undo">Undo my changes</button></p>`
      : (on ? '<p class="ta-note">Pupils see the tiles in this order.</p>' : ''));
    bar.innerHTML = on
      ? `<div class="ta-row"><span class="ta-title">Arranging ${esc(o.views[v])}</span>
          <span class="ta-help">Drag a tile to where you want it, or use ◀ ▶ on each tile.</span>
          <button type="button" class="ta-btn" data-ta="default">Back to the usual order</button>
          <button type="button" class="ta-btn primary" data-ta="done">Done</button></div>${status}`
      : `<div class="ta-row"><button type="button" class="ta-btn" data-ta="start" title="Teachers only: change the order of these tiles for every pupil">✥ Arrange these tiles</button></div>${status}`;
  }

  /* ---------------- moving the tiles ---------------- */
  document.addEventListener('click', e => {
    /* the "Arrange the tiles" tile in the teacher section opens the homepage ready to arrange */
    if (e.target.closest && e.target.closest('[data-ta-start]')) { try { sessionStorage.setItem(START, '1'); } catch (er) {} return; }
    const bs = boxes(); if (!bs.length) return;
    const t = e.target.closest && e.target.closest('[data-ta]');
    if (t) {
      const a = t.dataset.ta;
      if (a === 'start') { on = true; bs.forEach(b => b.classList.add('ta-on')); decorate(bs); showBar(); }
      else if (a === 'done') { on = false; bs.forEach(b => b.classList.remove('ta-on')); undecorate(bs); showBar(); }
      else if (a === 'default') { const v = viewKey(); sortAll(bs, []); if (published[v]) draft[v] = null; else delete draft[v]; saveDraft(); decorate(bs); showBar(); }
      else if (a === 'undo') { draft = {}; saveDraft(); sortAll(bs, published[viewKey()] || []); if (on) decorate(bs); showBar(); }
      else if (a === 'publish') publish();
      return;
    }
    if (!on || !bs.some(b => b.contains(e.target))) return;
    /* while arranging, a click on a tile does not open it */
    e.preventDefault(); e.stopPropagation();
    const mv = e.target.closest('.ta-mv'); if (mv && mv.getAttribute('aria-disabled') !== 'true') move(mv.closest('.ta-ctl').parentNode, +mv.dataset.mv);
  }, true);
  document.addEventListener('keydown', e => {
    const mv = e.target.closest && e.target.closest('.ta-mv');
    if (mv && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); if (mv.getAttribute('aria-disabled') !== 'true') { const el = mv.closest('.ta-ctl').parentNode; move(el, +mv.dataset.mv); const n = el.querySelector(`.ta-mv[data-mv="${mv.dataset.mv}"]`); if (n) n.focus(); } }
  }, true);
  function move(el, d) {
    const b = el.parentNode, all = tiles(b), i = all.indexOf(el), j = i + d;
    if (j < 0 || j >= all.length) return;
    if (d < 0) b.insertBefore(el, all[j]); else b.insertBefore(el, all[j].nextSibling);
    changed();
  }
  document.addEventListener('dragstart', e => {
    if (!on) return;
    const el = e.target.closest && e.target.closest('[draggable="true"]');
    if (!el || !boxes().includes(el.parentNode)) return;
    dragged = el; el.classList.add('ta-drag');
    e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', keyOf(el)); } catch (er) {}
  });
  document.addEventListener('dragover', e => {
    if (!dragged) return;
    const b = dragged.parentNode, over = e.target.closest && e.target.closest('[draggable="true"]');
    e.preventDefault(); e.dataTransfer.dropEffect = 'move';
    if (!over || over === dragged || over.parentNode !== b) return;
    const r = over.getBoundingClientRect(), after = e.clientX > r.left + r.width / 2;
    b.insertBefore(dragged, after ? over.nextSibling : over);
  });
  document.addEventListener('drop', e => { if (dragged) e.preventDefault(); });
  document.addEventListener('dragend', () => { if (!dragged) return; dragged.classList.remove('ta-drag'); dragged = null; changed(); });

  /* ---------------- publishing ---------------- */
  const b64enc = s => { const b = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(t); };
  const b64dec = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
  async function gh(method, body) {
    const r = await fetch(API + (method === 'GET' ? `?ref=${BRANCH}&t=${Date.now()}` : ''), {
      method, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + getToken(), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: body ? JSON.stringify(body) : undefined });
    let j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) { const er = new Error(j.message || r.statusText); er.status = r.status; throw er; }
    return j;
  }
  function fileText(order) {
    const lines = Object.keys(order).map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(order[k])}`).join(',\n');
    return `/* The order of the tiles that pupils see (${o.views.home} and the pages behind it).
   Written by the "Arrange these tiles" button, which teachers see on those pages
   once they have entered the teacher password. See shared/tile-arrange.js. */
window.TILE_ORDER = {\n${lines ? lines + '\n' : ''}};\n`;
  }
  async function remote() {
    const j = await gh('GET'), text = b64dec(j.content), m = text.match(/TILE_ORDER\s*=\s*(\{[\s\S]*\});/);
    let list; try { list = JSON.parse(m[1]); } catch (e) { throw new Error(`The tile order file on GitHub is not in the form this page expects, so it has not been changed. Ask Claude to look at ${o.file}.`); }
    return { sha: j.sha, list };
  }
  function explain(er) {
    if (er.status === 401) return `GitHub did not accept the key: it may have expired. Make a new one on the <a href="${esc(o.verbaNova)}">Verba Nova</a> page.`;
    if (er.status === 403) return 'The key can read the website but not change it: it needs <b>Contents: Read and write</b>.';
    if (er.status === 404) return 'The key cannot see the website’s repository.';
    if (!er.status) return 'Could not reach GitHub: check the internet connection and try again.';
    return esc(er.message);
  }
  async function publish() {
    if (busy || !getToken()) return;
    busy = true; showBar('<p class="ta-note">Publishing to the website…</p>');
    try {
      for (let tries = 0; ; tries++) {
        const r = await remote(), next = merged(r.list);
        try { await gh('PUT', { message: `New tile order: ${Object.keys(draft).map(k => o.views[k] || k).join(', ')}`, content: b64enc(fileText(next)), sha: r.sha, branch: BRANCH }); published = next; break; }
        catch (er) { if (er.status === 409 && tries < 2) continue; throw er; }
      }
      busy = false; draft = {}; saveDraft();
      showBar('<p class="ta-good"><b>Published.</b> Every pupil will see the new order within a few minutes.</p>');
    } catch (er) {
      busy = false; showBar(`<p class="ta-bad"><b>Not published yet.</b> ${explain(er)} Your order is kept on this device. <button type="button" class="ta-btn" data-ta="publish">Try again</button></p>`);
    }
  }
  /* with a key, start from the order as it is on GitHub now */
  if (isTeacher() && getToken()) remote().then(r => { if (!busy && !same(r.list, published)) { published = r.list; if (!on) apply(); } }).catch(() => {});

  window.addEventListener('hashchange', apply);
  apply();
  return { apply };
};

function addCSS() {
  if (document.getElementById('taCSS')) return;
  const s = document.createElement('style'); s.id = 'taCSS';
  s.textContent = `
.ta-bar { margin: 0 0 14px; font-size: .95rem; }
.ta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; justify-content: flex-end; }
.ta-title { font-family: var(--f-display, serif); font-weight: 700; color: var(--teacher, #c0703f); letter-spacing: .04em; }
.ta-help { color: var(--muted, #776); flex: 1 1 260px; }
.ta-btn { font: inherit; font-size: .9rem; padding: 5px 14px; border-radius: 999px; border: 1px dashed var(--teacher, #c0703f); background: #fff; color: inherit; cursor: pointer; }
.ta-btn:hover, .ta-btn:focus-visible { background: #fff3ea; outline: none; }
.ta-btn.primary { border-style: solid; background: var(--teacher, #c0703f); color: #fff; font-weight: 700; }
.ta-btn.primary:hover, .ta-btn.primary:focus-visible { filter: brightness(1.08); background: var(--teacher, #c0703f); }
.ta-bar p { margin: 8px 0 0; }
.ta-pend { background: #fff3ea; border: 1px solid var(--teacher, #c0703f); border-radius: 10px; padding: 8px 12px; }
.ta-pend .ta-btn { margin-left: 6px; }
.ta-note { color: var(--muted, #776); }
.ta-good { color: #2f7a3a; } .ta-bad { color: #b3261e; }
.ta-on > * { position: relative; cursor: grab; outline: 2px dashed var(--teacher, #c0703f); outline-offset: 3px; }
.ta-on > *:hover { transform: none !important; }
.ta-on > .ta-drag { opacity: .4; }
.ta-ctl { position: absolute; top: 8px; right: 8px; z-index: 5; display: flex; align-items: center; gap: 4px; background: #fff; border: 1px solid var(--teacher, #c0703f); border-radius: 999px; padding: 2px 4px; font: 700 .85rem/1 var(--f-body, sans-serif); color: #5a3a10; box-shadow: 0 2px 6px rgba(0,0,0,.12); }
.ta-mv { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; color: var(--teacher, #c0703f); }
.ta-mv:hover, .ta-mv:focus-visible { background: #fff3ea; outline: none; }
.ta-mv[aria-disabled="true"] { opacity: .25; cursor: default; }
.ta-n { min-width: 1.4em; text-align: center; }
html.ek-nox .ta-btn, html.ek-nox .ta-ctl { background: #2a2418; color: #f3e6c8; }
html.ek-nox .ta-pend { background: #2a2418; }`;
  document.head.appendChild(s);
}
})(window);
