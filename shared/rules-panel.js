/* RULES PANEL: keeps a game's instructions in view while pupils play.
   On a wide landscape screen (laptop, whiteboard, tablet held sideways) the
   rules sit in a panel down the right-hand side of the game. On a narrower
   or portrait screen (phone, tablet held upright) they become a bar above
   the game that pupils tap to open and close.

   Use:  Rules.watch()   copies the setup screen's "How to play" panel, or
         Rules.watch({ html: '<p>Hit only the words that fit…</p>' })
   The panel appears while the game is being played and disappears on the
   setup and results screens, which show the instructions anyway.
   Rules.show(html) and Rules.hide() do the same by hand. */
(function (root) {
  const CSS = `
.rules-side { display: none; }
body.has-rules .rules-side { display: block; }
.rules-side { padding: 0 !important; margin: 12px auto 0; width: calc(100% - 36px); max-width: 1024px; font-size: .95rem; line-height: 1.45; }
.rules-side summary { cursor: pointer; list-style: none; padding: 10px 16px; font-family: var(--f-display); font-weight: 700; letter-spacing: .04em; color: var(--ek-head, var(--brass-2)); display: flex; align-items: center; gap: 8px; }
.rules-side summary::-webkit-details-marker { display: none; }
.rules-side summary::after { content: '▸ tap to open'; margin-left: auto; font-family: var(--f-body); font-weight: 400; letter-spacing: 0; font-size: .8rem; opacity: .7; }
.rules-side[open] summary::after { content: '▾ tap to close'; }
.rules-side .rules-body { padding: 0 16px 12px; }
.rules-side .rules-body p { margin: 0 0 8px; }
.rules-side .rules-body ul { margin: 0 0 8px; padding-left: 1.2em; }
.rules-side .rules-body li { margin-bottom: 4px; }
.rules-side kbd { font: inherit; font-size: .85em; border: 1px solid currentColor; border-radius: 4px; padding: 0 4px; opacity: .85; }
@media (min-width: 1100px) and (orientation: landscape) {
  body.has-rules.rules-open main { max-width: 1400px; padding-right: 334px; }
  .rules-side { position: fixed; z-index: 30; top: 92px; right: max(16px, calc((100vw - 1400px) / 2 + 18px)); width: 296px; margin: 0; max-height: calc(100vh - 110px); overflow: auto; }
  .rules-side summary::after { content: '▾ hide'; }
  .rules-side:not([open]) summary::after { content: '▸ show'; }
  /* collapsed: just a small tab in the corner, and the game takes the full width again */
  .rules-side:not([open]) { width: auto; }
  .rules-side:not([open]) summary { padding: 6px 12px; font-size: .85rem; }
}
@media print { .rules-side { display: none !important; } }`;
  let el, watching = null, html = '';
  const wide = () => root.matchMedia('(min-width: 1100px) and (orientation: landscape)').matches;
  function build() {
    if (el) return el;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement('details'); el.className = 'panel rules-side'; el.setAttribute('aria-label', 'How to play');
    el.addEventListener('toggle', sync);
    const main = document.querySelector('main');
    if (main) main.parentNode.insertBefore(el, main); else document.body.appendChild(el);
    return el;
  }
  function show(h, title) {
    build();
    if (h !== undefined && h !== html) {
      html = h;
      el.innerHTML = `<summary>📜 ${title || 'How to play'}</summary><div class="rules-body">${h}</div>`;
    }
    if (!document.body.classList.contains('has-rules')) { el.open = wide(); sync(); document.body.classList.add('has-rules'); }
  }
  function sync() { if (el) document.body.classList.toggle('rules-open', el.open); }
  function hide() { document.body.classList.remove('has-rules'); }
  /* the setup screen's own "How to play" panel, copied without its heading */
  function grabDefault(main) {
    const box = [...main.querySelectorAll('.panel')].find(x => { const h = x.querySelector('h2'); return h && /^\s*How to play/i.test(h.textContent); });
    if (!box) return '';
    const c = box.cloneNode(true); c.querySelectorAll('h2, button, input, select').forEach(x => x.remove());
    return c.innerHTML.trim();
  }
  /* o.html: the rules (text). o.grab: CSS selector for setup-screen elements to copy instead.
     o.play: CSS selector (or function) that is true while the game is being played; by default,
     whenever the page shows neither the settings (#lv) nor a results screen (.result). */
  function watch(o) {
    o = o || {};
    const main = document.querySelector('main') || document.body;
    const isPlaying = typeof o.play === 'function' ? o.play
      : o.play ? () => !!main.querySelector(o.play)
      : () => main.children.length > 0 && !main.querySelector('#lv, .result, #go');
    const grab = () => {
      if (o.grab) { const els = main.querySelectorAll(o.grab); return [...els].map(e => e.outerHTML).join(''); }
      return grabDefault(main);
    };
    let found = o.html || '';
    const check = () => {
      if (!o.html) { const g = grab(); if (g) found = g; }
      if (found && isPlaying()) show(found, o.title); else hide();
    };
    if (watching) watching.disconnect();
    watching = new MutationObserver(check);
    watching.observe(main, { childList: true, subtree: true });
    check();
  }
  /* turning a tablet round: open the panel when it moves to the side */
  root.matchMedia('(min-width: 1100px) and (orientation: landscape)').addEventListener('change', e => { if (el && e.matches) el.open = true; sync(); });
  root.Rules = { show, hide, watch };
})(window);
