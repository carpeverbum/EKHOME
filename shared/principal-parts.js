/* =====================================================================
   PRINCIPAL PARTS FLIPPER: type a verb (any form of it) and its principal
   parts are laid out as cards. Tap a card to flip it between the Latin
   (or Greek) and the English, with what each part is used for.
   "Test me" turns every part but the first face down: say the parts aloud,
   then tap each card to check.

   Used by principal-parts/ (Latin) and greek/principal-parts/ (Greek).
   The parts are the ones in the site's word lists (the dictionary entry
   the Word Lookup shows), and the English comes from the Word Lookup's
   parsing, so the flipper, the lookup and the games always agree.

   PartsFlipper({ engine, lang, langCode, title, sub, start, examples, placeholder, setupInput })
     engine: LL (shared/lookup-latin.js) or GL (greek/shared/lookup-greek.js)
     lang: 'la' or 'el'
   ===================================================================== */
(function (root) {
'use strict';
root.PartsFlipper = function (o) {
  const E = o.engine, UI = root.UI, LC = root.LC, GREEK = o.lang === 'el';
  const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const escF = UI.esc || esc0, esc = UI.esc0 || UI.esc || esc0;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  UI.topbar(o.title, o.sub);

  /* ---------------- the parts of one verb ---------------- */
  const partsOf = h => String(h.dict).split(/,\s*/).map(s => s.trim()).filter(Boolean);
  const stems = h => {
    const m = {};
    String(h.stemInfo || '').split(/;\s*/).forEach(x => { const r = /^(\w+) stem (.+)$/.exec(x); if (r) m[r[1]] = r[2]; });
    return m;
  };
  const partOf = (h, name) => (h.parts || []).find(p => p[2] === name);
  /* the English of a form of this verb, and what the lookup calls it */
  function parse(h, f) {
    const w = E.lookup(f).words[0];
    const hit = w && w.hits.find(x => x.h === h);
    return hit && hit.parses.length ? hit.parses[0] : null;
  }
  function cards(h) {
    const P = partsOf(h), st = stems(h), v = h.table && h.table.v, dep = /deponent/.test(h.cls);
    return P.map((f, i) => {
      const p = parse(h, f), ps = p ? p.p : '';
      let name, en = p ? p.en : '', use = '';
      if (/infinitive/.test(ps)) {
        name = /perfect infinitive/.test(ps) ? 'Perfect infinitive' : 'Infinitive';
        if (!GREEK && name === 'Infinitive') use = /conjugation/.test(h.cls) ? `The ending shows the conjugation: ${h.cls.replace(/,.*/, '').replace(/ \(like capio\)/, '')}.` : 'The infinitive: “to …”.';
      } else if (!GREEK && i === 3 || /participle/.test(ps)) {
        name = 'Supine';
        const ppp = partOf(h, 'perfect passive participle'), fap = partOf(h, 'future participle');
        en = v && v.t && ppp ? ppp[3] : fap ? fap[3] : en;
        const made = [v && v.t && ppp ? `the perfect passive participle <span class="lat">${escF(ppp[0])}</span>` : '', fap ? `the future participle <span class="lat">${escF(fap[0])}</span>` : ''].filter(Boolean);
        use = (st.supine ? `Supine stem <span class="lat">${escF(st.supine)}</span>` : 'Its stem') + (made.length ? ` gives ${made.join(' and ')}.` : '.');
      } else {
        const t = (/(pluperfect|perfect|imperfect|future|aorist|present)/.exec(ps) || [])[1] || (i === 0 ? 'present' : '');
        name = cap(t || 'Part ' + (i + 1));
        if (t === 'perfect' && v && v.e && !dep && /^I /.test(en)) en = `I ${v.e.past}, I have ${v.e.pp}`;
        if (t === 'perfect' && dep && v && v.e) en = `I ${v.e.past}, I have ${v.e.pp}`;
        if (t === 'present' && st.present) use = `Present stem <span class="lat">${escF(st.present)}</span>: the present${GREEK ? ' and imperfect' : ', imperfect and future'}.`;
        if (t === 'perfect') use = dep ? 'Passive in form but active in meaning: it is a deponent verb.' : st.perfect ? `Perfect stem <span class="lat">${escF(st.perfect)}</span>: the perfect, pluperfect and future perfect.` : 'The perfect tense.';
        if (t === 'future') use = st.future ? `Future stem <span class="lat">${escF(st.future)}</span>: the future tense.` : 'The future tense.';
        if (t === 'aorist') use = (st.aorist ? `Aorist stem <span class="lat">${escF(st.aorist)}</span>: ` : '') + (/strong/.test(h.cls) ? 'a strong (2nd) aorist, with imperfect-style endings.' : 'the aorist, the simple past (“I …ed”).');
      }
      return { f, name, en, use };
    });
  }
  const verbs = E.headwords.filter(h => h.pos === 'verb' && partsOf(h).length > 1 && !h.beyond);

  /* ---------------- the level (only for "Another verb") ---------------- */
  const saved = (UI.getCfg && UI.getCfg().level) || '';
  const levels = LC.levelsFor(saved);
  let level = levels.some(l => l.id === saved) ? saved : levels[levels.length - 1].id;
  const pool = () => { const t = LC.LEVEL[level].tier, p = verbs.filter(h => h.tier <= t); return p.length ? p : verbs; };

  /* ---------------- the page ---------------- */
  const app = document.getElementById('app');
  app.innerHTML = `<section class="panel pp">
      <form class="hx-find" autocomplete="off">
        <input class="typein hx-q" type="search" enterkeyhint="go" spellcheck="false" autocapitalize="off" aria-label="Type a verb">
        <button class="btn primary">Show</button>
      </form>
      <div class="hx-kbd"></div>
      <p class="hx-msg" aria-live="polite"></p>
      <div class="pp-head"></div>
      <div class="pp-cards" role="list"></div>
      <div class="pp-tools row">
        <button type="button" class="btn" data-a="flip">Flip all</button>
        <button type="button" class="btn" data-a="test" aria-pressed="false">Test me</button>
        <button type="button" class="btn" data-a="next">Another verb</button>
      </div>
      <div class="hx-foot">
        <span class="hx-try"></span>
        <label class="hx-lv">Level <select>${levels.map(l => `<option value="${l.id}"${l.id === level ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      </div>
    </section>
    <section class="panel pp-help"><h2>How to learn principal parts</h2>
      <p>${GREEK
        ? 'Each part gives you a stem. The present gives the present and imperfect, the future gives the future, and the aorist gives the aorist. Learn them aloud as a chant: <span class="lat">' + escF('λύω, λύσω, ἔλυσα') + '</span>.'
        : 'Each part gives you a stem. The 1st part gives the present stem (present, imperfect, future), the 3rd part gives the perfect stem (perfect, pluperfect, future perfect) and the 4th part, the supine, gives the participles. Learn them aloud as a chant: <span class="lat">amo, amare, amavi, amatum</span>.'}</p>
      <p class="muted small">Tap a card, or press Space on it, to flip it. “Test me” hides all but the first part: say the rest aloud, then tap to check.</p>
    </section>`;
  const $ = s => app.querySelector(s);
  const q = $('.hx-q'), msg = $('.hx-msg'), head = $('.pp-head'), row = $('.pp-cards'), lvSel = $('.hx-lv select');
  q.placeholder = o.placeholder || 'Type a verb and press Enter';
  q.lang = o.langCode || ''; q.classList.add('lat');
  if (o.setupInput) o.setupInput(q, $('.hx-kbd'));
  $('.hx-try').innerHTML = (o.examples || []).length ? `Try: ${o.examples.map(x => `<button type="button" class="hx-ex lat" data-q="${esc(x)}">${escF(x)}</button>`).join(' ')}` : '';
  $('.hx-try').addEventListener('click', e => { const b = e.target.closest('.hx-ex'); if (b) { q.value = b.dataset.q; go(b.dataset.q); } });
  lvSel.addEventListener('change', () => { level = lvSel.value; });

  let h = null, C = [], state = [], test = false;
  function go(text) {
    text = String(text || '').trim(); if (!text) return;
    const w = E.lookup(text).words[0];
    const hits = w ? w.hits.concat(w.enclitic ? w.enclitic.hits : []) : [];
    const vs = [...new Set(hits.map(x => x.h).filter(x => x.pos === 'verb'))];
    if (!vs.length) {
      const other = hits[0] && hits[0].h;
      msg.innerHTML = other ? `<span class="lat">${escF(text)}</span> is ${/^[aeiou]/.test(other.pos) ? 'an' : 'a'} ${esc(other.pos)} (<span class="lat">${escF(other.dict)}</span>), not a verb. Type a verb.` : `I could not find a verb “${esc(text)}”. Check the spelling.`;
      return;
    }
    open(vs[0]);
    msg.innerHTML = vs.length > 1 ? `Or did you mean ${vs.slice(1).map(x => `<button type="button" class="hx-alt lat" data-id="${x.id}">${escF(x.dict)}</button>`).join(', ')}?` : '';
    msg.querySelectorAll('.hx-alt').forEach(b => b.addEventListener('click', () => { open(E.headwords[+b.dataset.id]); msg.innerHTML = ''; }));
  }
  function open(x) {
    h = x; C = cards(h);
    state = C.map((c, i) => test && i > 0 ? 0 : 1);
    try { const u = new URL(location.href); u.searchParams.set('q', h.lat); history.replaceState(null, '', u); } catch (e) {}
    draw();
  }
  function draw() {
    if (!h) return;
    const one = C.length < 2;
    head.innerHTML = `<div class="pp-dict lat">${test ? escF(C[0].f) + C.slice(1).map(() => ', …').join('') : escF(h.dict)}</div>
      <div class="pp-mean">${esc(h.en)}</div><div class="pp-cls">${esc(h.cls)}${h.level ? ' · ' + esc(h.level) : ''}</div>
      ${one ? `<p class="muted small">The word list gives only this part of the verb.</p>` : ''}`;
    row.innerHTML = C.map((c, i) => `<div role="listitem" class="pp-slot"><button type="button" class="pp-card s${state[i]}" data-i="${i}" aria-label="${esc(c.name)}">
        <span class="pp-in">
          <span class="pp-face pp-front"><span class="pp-n">${i + 1}</span><span class="pp-name">${esc(c.name)}</span><span class="pp-form lat">${state[i] === 0 ? '?' : escF(c.f)}</span><span class="pp-tap">${state[i] === 0 ? 'say it, then tap' : 'tap for English'}</span></span>
          <span class="pp-face pp-back"><span class="pp-n">${i + 1}</span><span class="pp-name">${esc(c.name)}</span><span class="pp-en">${esc(c.en || '–')}</span><span class="pp-use">${c.use}</span></span>
        </span></button></div>`).join('');
  }
  function flip(i) {
    state[i] = state[i] === 0 ? 1 : state[i] === 1 ? 2 : 1;
    const b = row.querySelector(`.pp-card[data-i="${i}"]`);
    if (state[i] === 1 && b.classList.contains('s0')) { draw(); row.querySelector(`.pp-card[data-i="${i}"]`).focus(); return; }
    b.className = 'pp-card s' + state[i];
    if (test && state.every(s => s > 0)) head.querySelector('.pp-dict').innerHTML = escF(h.dict);
  }
  row.addEventListener('click', e => { const b = e.target.closest('.pp-card'); if (b) flip(+b.dataset.i); });
  row.addEventListener('keydown', e => {
    const b = e.target.closest('.pp-card'); if (!b) return;
    const i = +b.dataset.i, n = C.length;
    const to = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i + n - 1) % n : -1;
    if (to >= 0) { e.preventDefault(); row.querySelector(`.pp-card[data-i="${to}"]`).focus(); }
  });
  $('.pp-tools').addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'flip') { if (!h) return; const back = state.some(s => s !== 2); state = state.map(() => back ? 2 : 1); draw(); }
    if (b.dataset.a === 'test') { test = !test; b.setAttribute('aria-pressed', test); if (h) open(h); }
    if (b.dataset.a === 'next') { const p = pool().filter(x => x !== h); open(LC.pick(p)); q.value = ''; msg.innerHTML = ''; }
  });
  $('.hx-find').addEventListener('submit', e => { e.preventDefault(); go(q.value); if (matchMedia('(pointer: coarse)').matches) q.blur(); });

  const P = new URLSearchParams(location.search);
  go(P.get('q') || o.start);
};
})(window);
