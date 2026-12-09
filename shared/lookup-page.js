/* =====================================================================
   WORD LOOKUP PAGE: the search box, results and tables. Shared by the
   Latin page (lookup/) and the Greek page (greek/lookup/).
   LookupPage({ engine, lang, examples, setupInput, title, sub, show })
     engine: LL (shared/lookup-latin.js) or GL (greek/shared/lookup-greek.js)
     show(form): how to write a form on screen (the Greek page uses it for accents)
   ===================================================================== */
(function (root) {
'use strict';
root.LookupPage = function (o) {
  const E = o.engine, esc = root.UI.esc || root.UI.esc0, $ = id => document.getElementById(id);
  const show = o.show || (x => x);
  const app = $('app');
  let mode = 'lat';
  root.UI.topbar(o.title, o.sub);
  app.innerHTML = `<section class="panel lk-search">
      <div class="chips lk-mode" id="mode" role="group" aria-label="Look up">
        <button class="chip" data-v="lat" aria-pressed="true">${o.lang} → English</button>
        <button class="chip" data-v="en" aria-pressed="false">English → ${o.lang}</button>
      </div>
      <form id="f" class="lk-form" autocomplete="off">
        <input id="q" class="typein lk-in" type="search" spellcheck="false" autocapitalize="off" aria-label="Word to look up">
        <button class="btn primary big" id="go">Look up</button>
      </form>
      <div id="kbd"></div>
      <p class="muted small lk-help" id="help"></p>
      <p class="small lk-try" id="try"></p>
    </section>
    <div id="res" aria-live="polite"></div>`;
  let q = $('q');
  const res = $('res');
  const HELP = {
    lat: `Type any form of a ${o.lang} word, or a whole sentence, and see every way it could be parsed, the dictionary word it comes from and what it means. ${o.helpExtra || ''}`,
    en: `Type an English word to find the ${o.lang} words that mean it.`
  };
  function setMode(m) {
    mode = m;
    $('mode').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.v === m));
    $('help').textContent = HELP[m];
    q.placeholder = m === 'lat' ? o.placeholder : 'e.g. girl, love, quickly';
    /* the Greek page turns English keys into Greek letters: only in Greek → English */
    if (o.setupInput) {
      const fresh = q.cloneNode(false); fresh.value = ''; q.replaceWith(fresh); q = fresh;
      if (o.teardown) o.teardown();
      if (m === 'lat') o.setupInput(q, $('kbd'));
    }
    q.lang = m === 'lat' ? o.langCode : 'en-GB';
    q.classList.toggle('lat', m === 'lat');
    $('try').innerHTML = m === 'lat' ? `Try: ${o.examples.map(x => `<button type="button" class="lk-ex lat" data-q="${esc(x)}">${esc(show(x))}</button>`).join(' ')}` : '';
  }
  $('mode').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c && c.dataset.v !== mode) { setMode(c.dataset.v); q.value = ''; res.innerHTML = ''; q.focus(); } });
  $('try').addEventListener('click', e => { const b = e.target.closest('.lk-ex'); if (b) { q.value = b.dataset.q; run(); } });
  res.addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (b && !b.classList.contains('lk-ex')) { if (b.dataset.mode) setMode(b.dataset.mode); q.value = b.dataset.q; run(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const t = e.target.closest('.lk-more'); if (t) { const box = t.nextElementSibling; const open = box.hidden; box.hidden = !open; t.setAttribute('aria-expanded', open); t.textContent = open ? 'Hide the forms' : 'See every form'; if (open && !box.innerHTML) box.innerHTML = tables(E.headwords[+t.dataset.h]); }
  });
  $('f').onsubmit = e => { e.preventDefault(); run(); };

  const LV = lv => lv ? `<span class="lk-lv">${esc(lv)}</span>` : '';
  function card(hit, opts) {
    const h = hit.h;
    const parses = (hit.parses || []).map(p => `<li><span class="lk-p">${esc(p.p)}</span>${p.en ? `<span class="lk-en">${esc(p.en)}</span>` : ''}</li>`).join('');
    const der = h.words && h.words.length ? `<p class="lk-der"><b>English words from ${esc(show(h.lat.replace(/\?$/, '')))}:</b> ${esc(h.words.slice(0, 10).join(', '))}</p>` : '';
    return `<article class="lk-card">
      <header><span class="lk-dict lat">${esc(show(h.dict))}</span>${LV(h.level)}</header>
      <p class="lk-cls">${esc(h.cls)}</p>
      <p class="lk-mean">${esc(h.en)}</p>
      ${parses ? `<p class="lk-this">${opts && opts.formLabel ? opts.formLabel : 'This form is:'}</p><ul class="lk-parses">${parses}</ul>` : ''}
      ${h.note ? `<p class="lk-note">${esc(h.note)}</p>` : ''}
      ${der}
      <button type="button" class="btn lk-more" data-h="${h.id}" aria-expanded="false">See every form</button><div class="lk-tables" hidden></div>
    </article>`;
  }
  function tables(h) {
    return E.table(h).map(s => s.items
      ? `<div class="lk-sec"><h4>${esc(s.title)}</h4><table class="lk-list"><tbody>${s.items.map(([f, p, en]) => `<tr><td class="lat">${esc(show(f))}</td><td>${esc(p)}</td><td class="lk-en">${esc(en || '')}</td></tr>`).join('')}</tbody></table></div>`
      : `<div class="lk-sec"><h4>${esc(s.title)}</h4><div class="lk-scroll"><table class="lk-grid"><thead><tr><th></th>${s.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.rows.map((r, i) => `<tr><th>${esc(r)}</th>${s.cells[i].map(c => `<td class="lat">${esc(show(c || '–'))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('') || '<p class="muted">No table for this word.</p>';
  }
  function run() {
    const t = q.value.trim();
    try { const u = new URL(location.href); if (t) u.searchParams.set('q', t); else u.searchParams.delete('q'); if (mode === 'en') u.searchParams.set('en', '1'); else u.searchParams.delete('en'); history.replaceState(null, '', u); } catch (e) {}
    if (!t) { res.innerHTML = ''; return; }
    if (mode === 'en') {
      const hs = E.english(t);
      res.innerHTML = `<section class="panel"><h2>${o.lang} words for “${esc(t)}”</h2>${hs.length ? hs.map(h => card({ h })).join('') : `<p>I could not find “${esc(t)}” in the meanings of the words on the site's lists. Try a simpler word (e.g. “fight” rather than “fighting”).</p>`}</section>`;
      return;
    }
    const r = E.lookup(t);
    res.innerHTML = r.words.map(w => {
      let body = '';
      if (w.hits.length) body += w.hits.map(hit => card(hit)).join('');
      if (w.enclitic) body += `<p class="lk-encl"><span class="lat">${esc(show(w.input))}</span> can also be <span class="lat">${esc(show(w.enclitic.base))}</span> + <span class="lat">-${esc(w.enclitic.e)}</span> (${esc(w.enclitic.means === 'a question' ? 'it makes a question' : '“' + w.enclitic.means + '”')}):</p>` + w.enclitic.hits.map(hit => card(hit)).join('');
      if (!body) body = `<p>I could not find <span class="lat">${esc(show(w.input))}</span> in the site's word lists (Year 5 to GCSE).</p>` +
        (w.near.length ? `<p>Did you mean ${w.near.map(n => `<button type="button" class="lk-ex lat lk-near" data-q="${esc(n)}">${esc(show(n))}</button>`).join(' ')}?</p>` : '') +
        `<p class="muted small">${o.notFoundTip || 'Check the spelling. Names of people and places, and words that are not on the lists, are not included.'}</p>`;
      return `<section class="panel lk-word"><h2><span class="lat">${esc(show(w.input))}</span>${w.hits.length + (w.enclitic ? w.enclitic.hits.length : 0) > 1 ? ` <small class="lk-count">${w.hits.length + (w.enclitic ? w.enclitic.hits.length : 0)} possible words</small>` : ''}</h2>${body}</section>`;
    }).join('');
  }
  /* a link can open a lookup: ?q=puellae (or ?q=girl&en=1) */
  const P = new URLSearchParams(location.search);
  setMode(P.get('en') ? 'en' : 'lat');
  if (P.get('q')) { q.value = P.get('q'); run(); }
  q.focus();
};
})(window);
