/* =====================================================================
   PRACTISE ONE GRAMMAR POINT (both homepages: the year pages and the
   teacher page). Choose a grammar point and the tiles that can practise
   it light up; the others fade. Each lit tile opens its game with only
   that grammar point switched on (the same ?lv=…&t=… link the Teacher's
   Desk makes), at the level chosen.

   A tile can practise grammar points if it has data-gf="all" (any grammar
   point) or data-gf="voc" (the vocabulary lists only). The homepage sets
   these from the "gf" field of each activity in GAMES.

   The grammar points come from LC.TOPICS (latin-core.js or greek-core.js).
   The Latin homepage does not load latin-core.js until it is needed, so
   GrammarFilter is given a load() that loads it.

   GrammarFilter({ load: done => …, levels: { year5: 'y5', … }, teacherLevels: ['y5', …] })
   ===================================================================== */
(function (root) {
'use strict';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
root.GrammarFilter = function (o) {
  let state = { lv: '', t: '' };
  const KEY = 'ek-gf-' + (/\/greek\//.test(location.pathname) ? 'grc' : 'la');
  try { state = Object.assign(state, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const hash = () => location.hash.slice(1);
  const fixedLv = () => o.levels[hash()] || '';
  const topicsUpTo = lv => {
    const LC = root.LC; if (!LC) return [];
    const i = LC.lvIndex(lv);
    return LC.TOPICS.filter(t => !t.extra && LC.lvIndex(t.from) <= i && (t.from !== 'gcse' || lv === 'gcse'));
  };
  const isVoc = id => /^(voc_|wl_)/.test(id);

  function draw() {
    const box = document.querySelector('#app .gfilter'); if (!box) return;
    const LC = root.LC;
    if (!LC) { box.innerHTML = '<span class="gf-wait">Practise one grammar point: loading…</span>'; o.load(draw); return; }
    const lv = fixedLv() || (o.teacherLevels.includes(state.lv) ? state.lv : o.teacherLevels[0]);
    const tps = topicsUpTo(lv);
    if (!tps.some(t => t.id === state.t)) state.t = '';
    const groups = [...new Set(tps.map(t => t.group))];
    box.innerHTML = `<label class="gf-l" for="gfT">🔎 <b>Practise one grammar point</b></label>
      ${fixedLv() ? '' : `<select id="gfL" aria-label="Level">${o.teacherLevels.map(l => `<option value="${l}"${l === lv ? ' selected' : ''}>${esc(LC.LEVEL[l].name)}</option>`).join('')}</select>`}
      <select id="gfT"><option value="">Choose…</option>${groups.map(g => `<optgroup label="${esc(g)}">${tps.filter(t => t.group === g).map(t => `<option value="${t.id}"${t.id === state.t ? ' selected' : ''}>${esc(t.label)}</option>`).join('')}</optgroup>`).join('')}</select>
      ${state.t ? '<button type="button" class="gf-x" id="gfX">Show all activities</button>' : ''}
      <span class="gf-n" id="gfN" aria-live="polite"></span>`;
    apply(lv);
  }
  function apply(lv) {
    const tiles = document.querySelectorAll('#app .grid > a.tile');
    let n = 0;
    tiles.forEach(a => {
      if (!a.dataset.href0) a.dataset.href0 = a.getAttribute('href');
      const gf = a.dataset.gf || '';
      const fits = state.t && (gf === 'all' || (gf === 'voc' && isVoc(state.t)));
      a.classList.toggle('gf-yes', !!fits); a.classList.toggle('gf-no', !!state.t && !fits && !a.classList.contains('desk'));
      a.setAttribute('href', fits ? `${a.dataset.href0}${a.dataset.href0.includes('?') ? '&' : '?'}lv=${encodeURIComponent(lv)}&t=${encodeURIComponent(state.t)}` : a.dataset.href0);
      if (fits) n++;
    });
    document.querySelectorAll('#app .ygroup').forEach(g => g.classList.toggle('gf-empty', !!state.t && !g.querySelector('.gf-yes')));
    const lab = state.t && root.LC && root.LC.TOPIC[state.t] ? root.LC.TOPIC[state.t].label : '';
    const out = document.getElementById('gfN');
    if (out) out.textContent = state.t ? (n ? `${n} ${n === 1 ? 'activity' : 'activities'} can practise “${lab}”: they open with only that switched on.` : `No activity here practises “${lab}” on its own yet.`) : '';
  }
  document.addEventListener('change', e => {
    if (e.target.id === 'gfT') { state.t = e.target.value; save(); draw(); }
    else if (e.target.id === 'gfL') { state.lv = e.target.value; save(); draw(); }
  });
  document.addEventListener('click', e => { if (e.target.id === 'gfX') { state.t = ''; save(); draw(); } });
  window.addEventListener('hashchange', () => setTimeout(draw, 0));
  draw();
};
})(window);
