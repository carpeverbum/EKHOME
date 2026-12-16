/* =====================================================================
   COMPACT TILES ON THE TEACHER PAGE (both homepages). See
   shared/teacher-tiles.css. While the unlocked Teacher page (#teacher) is
   showing, #app gets the class "tview", and every tile with a description
   gets an ⓘ button. On a touch screen, tapping ⓘ opens the description
   over the tile; tapping ⓘ again, or anywhere else, closes it. Tapping the
   open description opens the activity, as tapping the tile always does.

   TABS: below the Teacher's desk, the activities are split into tabs
   (Class activities, All pupil activities, Escape rooms, Feriae, and All
   activities, which shows the whole list). The tab chosen is remembered
   for the session. While "Practise one grammar point" has a grammar point
   chosen, the tabs step aside: every matching activity from every tab
   shows, and the ones that do not match are hidden.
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
  /* ---------- the tabs ---------- */
  const TAB_KEY = 'classicsGames-teacherTab';
  const tabNow = () => { try { return sessionStorage.getItem(TAB_KEY) || 'class'; } catch (e) { return 'class'; } };
  function syncTabs() {
    const bar = app.querySelector('.ttabs'); if (!bar) return;
    const t = tabNow(), sel = app.querySelector('#gfT'), gf = !!(sel && sel.value);
    app.classList.toggle('gf-on', gf);
    bar.querySelectorAll('[data-ttab]').forEach(b => { const on = b.dataset.ttab === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    app.querySelectorAll('.tsec').forEach(sec => {
      sec.classList.toggle('tsec-on', t === 'all' || sec.dataset.tsec === t);
      sec.classList.toggle('tsec-none', gf && !sec.querySelector('.gf-yes'));
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ttab]');
    if (!b || !app.contains(b)) return;
    try { sessionStorage.setItem(TAB_KEY, b.dataset.ttab); } catch (er) {}
    /* choosing a tab clears the grammar search, so the tab shows all of its activities */
    const x = app.querySelector('#gfX'); if (x) x.click();
    syncTabs();
  });
  /* the grammar search redraws its own box each time it changes */
  let gfObs = null;
  function watchFilter() {
    const box = app.querySelector('.gfilter');
    if (gfObs) gfObs.disconnect();
    if (box) { gfObs = new MutationObserver(syncTabs); gfObs.observe(box, { childList: true }); }
    syncTabs();
  }

  new MutationObserver(() => { mark(); watchFilter(); }).observe(app, { childList: true });
  window.addEventListener('hashchange', () => setTimeout(() => { mark(); watchFilter(); }, 0));
  mark(); watchFilter();
})();
