/* =====================================================================
   COMPACT TILES ON THE TEACHER PAGE (both homepages). See
   shared/teacher-tiles.css. While the unlocked Teacher page (#teacher) is
   showing, #app gets the class "tview", and every tile with a description
   gets an ⓘ button. On a touch screen, tapping ⓘ opens the description
   over the tile; tapping ⓘ again, or anywhere else, closes it. Tapping the
   open description opens the activity, as tapping the tile always does.
   ===================================================================== */
(function () {
  const app = document.getElementById('app');
  if (!app) return;
  let busy = false;
  function mark() {
    if (busy) return;
    busy = true;
    const on = location.hash === '#teacher' && !!app.querySelector('.grid .tile');
    app.classList.toggle('tview', on);
    if (on) app.querySelectorAll('.grid .tile').forEach(t => {
      if (t.querySelector(':scope > .tinfo') || !t.querySelector('.body > p')) return;
      const b = document.createElement('span');
      b.className = 'tinfo'; b.textContent = 'i';
      b.setAttribute('role', 'button'); b.setAttribute('aria-hidden', 'true');
      b.title = 'What is this activity?';
      t.appendChild(b);
    });
    busy = false;
  }
  const closeAll = except => app.querySelectorAll('.tile.ti-open').forEach(t => { if (t !== except) { t.classList.remove('ti-open'); const b = t.querySelector('.tinfo'); if (b) b.textContent = 'i'; } });
  document.addEventListener('click', e => {
    if (!app.classList.contains('tview')) return;
    const b = e.target.closest && e.target.closest('.tinfo');
    if (b && app.contains(b)) {
      e.preventDefault(); e.stopPropagation();
      const t = b.closest('.tile');
      closeAll(t);
      const open = t.classList.toggle('ti-open');
      b.textContent = open ? '✕' : 'i';
      return;
    }
    const t = e.target.closest && e.target.closest('.tile');
    if (!t || !t.classList.contains('ti-open')) closeAll();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  new MutationObserver(mark).observe(app, { childList: true });
  window.addEventListener('hashchange', () => setTimeout(mark, 0));
  mark();
})();
