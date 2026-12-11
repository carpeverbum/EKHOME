/* =====================================================================
   THE TOP BAR ON THE HOMEPAGE'S INNER PAGES (Latin and Greek).
   The year-group pages, the Teacher page, the escape rooms and the
   festivals are drawn by the homepage itself (#year7, #teacher, ...).
   On those, the big homepage header gives way to the same top bar as
   every activity: Domum / Οἴκαδε (back to the homepage), the page's name,
   Dies/Nox, Litterae clarae, Progressus meus, the other language and
   the date. The "← All years" button stays just below it.

   HomeSubbar({ domum: '<a class="domum" href="#">…</a>', title: hash => ({ title, sub }) or null })
   Call it once the date (#ldate) has been written.
   ===================================================================== */
(function (root) {
'use strict';
root.HomeSubbar = function (o) {
  const header = document.querySelector('body > header');
  const nav = header && header.querySelector('.sitenav');
  if (!header || !nav) return;
  const home = { parent: nav.parentNode, next: nav.nextSibling };
  const bar = document.createElement('div');
  bar.className = 'topbar ek-subbar'; bar.setAttribute('role', 'banner'); bar.hidden = true;
  header.parentNode.insertBefore(bar, header);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  function update() {
    const t = o.title(location.hash.slice(1));
    /* the nav (with the Dies/Nox and other buttons in it) goes back to the header first, so it is never lost */
    if (nav.parentNode !== home.parent) home.parent.insertBefore(nav, home.next);
    document.documentElement.classList.toggle('ek-sub', !!t);
    header.hidden = !!t; bar.hidden = !t;
    if (!t) { bar.innerHTML = ''; return; }
    const date = document.getElementById('ldate');
    bar.innerHTML = `${o.domum}<h1 class="brand">${esc(t.title)}<small>${esc(t.sub)}</small></h1><div class="spacer"></div><span class="ek-sb-nav"></span>${date ? `<span class="ldate" title="${esc(date.title || '')}">${esc(date.textContent)}</span>` : ''}`;
    bar.querySelector('.ek-sb-nav').replaceWith(nav);
  }
  window.addEventListener('hashchange', update);
  update();
};
})(window);
