/* =====================================================================
   ENDING WHEEL: type a word and press Enter. The word is split into its
   stem and ending; the stem stays still and the ending spins round, like
   a picker wheel, through the cases (nouns) or the persons (verbs).
   A toggle above the wheel chooses singular or plural (nouns) or the
   tense (verbs). The word's dictionary entry sits to the left of the stem
   and the grammar of the ending on the wheel sits to the right of it.
   Spin with the arrows, by swiping up and down, with the mouse wheel or
   with the arrow keys.

   Used by the Latin page (ending-wheel/), the Greek page
   (greek/ending-wheel/) and, in a small version, under the Word Lookup
   box on both homepages (shared/ending-wheel-mini.js). Every form comes
   from the Word Lookup's tables (shared/lookup-latin.js,
   greek/shared/lookup-greek.js), so the wheel, the lookup and the games
   always agree.

   EndingWheel({ engine, el, compact, title, sub, rules, start, examples, placeholder, setupInput, voiceNames })
     engine: LL or GL
     el: where to build it (the page's <main id="app"> if left out)
     compact: the small homepage version (no level chooser or examples)
     rules(levelIndex): what the chosen level covers (EndingWheel.RULES.la or .el)
       { cases: [...], cell(mood, voice, tense): bool }
     level: the level to start on (the saved one on the activity pages)
     start: the word shown when the page opens (?q=word on the address wins)
   Returns { go(text) }.
   ===================================================================== */
(function (root) {
'use strict';
root.EndingWheel = function (o) {
  const E = o.engine, UI = root.UI || {}, LC = root.LC;
  const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const escF = UI.esc || esc0;             /* forms (the Greek pages follow their accents setting) */
  const esc = UI.esc0 || UI.esc || esc0;   /* everything else */
  const gk = UI.gk || (s => s);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  if (!o.compact && UI.topbar) UI.topbar(o.title, o.sub);

  /* ---------------- names ---------------- */
  const CASE_FULL = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
  const NUM_FULL = { sg: 'singular', pl: 'plural' };
  const TENSE_ID = { 'present': 'pres', 'imperfect': 'impf', 'future': 'fut', 'perfect': 'perf', 'future perfect': 'futp', 'pluperfect': 'plup', 'aorist': 'aor' };
  const TENSE_FULL = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', futp: 'future perfect', plup: 'pluperfect', aor: 'aorist' };
  const MOOD_FULL = { ind: 'indicative', subj: 'subjunctive' };
  const VOICE_FULL = Object.assign({ act: 'active', pass: 'passive' }, o.voiceNames || {});
  const PERS_FULL = ['1st', '2nd', '3rd'];

  /* ---------------- the forms of one word ---------------- */
  const MODELS = new Map();
  function model(h) {
    if (MODELS.has(h)) return MODELS.get(h);
    let m = null;
    const T = h.table;
    if (T && T.type === 'noun') {
      const s = E.table(h)[0];
      if (s && s.cells) {
        m = { kind: 'noun', cell: {} };
        m.nums = s.cols.map(c => /plural/i.test(c) ? 'pl' : 'sg');
        m.cases = s.rows.map(r => r.toLowerCase().slice(0, 3));
        s.cells.forEach((row, i) => row.forEach((f, j) => { if (f) m.cell[m.cases[i] + '|' + m.nums[j]] = f; }));
      }
    } else if (T && (T.type === 'verb' || T.type === 'irr')) {
      m = { kind: 'verb', cell: {}, combos: [] };
      E.table(h).forEach(s => {
        if (!s.cells || !s.rows || s.rows.length !== 6) return;
        const mood = /^subjunctive/i.test(s.title) ? 'subj' : 'ind', voice = /passive|middle/i.test(s.title) ? 'pass' : 'act';
        s.cols.forEach((c, j) => {
          const t = TENSE_ID[c.toLowerCase()]; if (!t) return;
          s.cells.forEach((row, p) => { if (row[j]) m.cell[[mood, voice, t, p].join('|')] = row[j]; });
          if (!m.combos.some(x => x.mood === mood && x.voice === voice && x.t === t)) m.combos.push({ mood, voice, t });
        });
      });
      if (!m.combos.length) m = null;
    }
    MODELS.set(h, m);
    return m;
  }

  /* ---------------- the level (only decides which forms are on the wheel) ---------------- */
  const saved = o.level || (UI.getCfg && UI.getCfg().level) || '';
  const levels = LC.levelsFor(saved);
  let level = levels.some(l => l.id === saved) ? saved : levels[levels.length - 1].id;
  const rules = () => o.rules(LC.lvIndex(level));
  const allowedCases = h => { const m = model(h); return rules().cases.filter(c => m.cases.includes(c)); };
  const allowedCombos = h => model(h).combos.filter(c => rules().cell(c.mood, c.voice, c.t));

  /* ---------------- state ---------------- */
  let h = null;
  const sel = { n: 'sg', t: 'pres', mood: 'ind', voice: 'act', at: 0 };

  /* the toggles above the wheel, and the items on it */
  function verbChoices() {
    const all = allowedCombos(h);
    const voices = [...new Set(all.map(c => c.voice))];
    if (!voices.includes(sel.voice)) sel.voice = voices[0];
    const inVoice = all.filter(c => c.voice === sel.voice);
    const moods = [...new Set(inVoice.map(c => c.mood))].sort((a, b) => a === 'ind' ? -1 : b === 'ind' ? 1 : 0);
    if (!moods.includes(sel.mood)) sel.mood = moods[0];
    const tenses = inVoice.filter(c => c.mood === sel.mood).map(c => c.t);
    if (!tenses.includes(sel.t)) sel.t = tenses.includes('pres') ? 'pres' : tenses[0];
    return { voices, moods, tenses };
  }
  function toggles() {
    const m = model(h);
    if (m.kind === 'noun') {
      if (!m.nums.includes(sel.n)) sel.n = m.nums[0];
      return m.nums.length > 1 ? [{ id: 'n', opts: m.nums.map(n => [n, cap(NUM_FULL[n])]) }] : [];
    }
    if (!allowedCombos(h).length) return [];
    const ch = verbChoices(), out = [];
    out.push({ id: 't', opts: ch.tenses.map(t => [t, cap(TENSE_FULL[t])]) });
    if (ch.moods.length > 1) out.push({ id: 'mood', opts: ch.moods.map(x => [x, cap(MOOD_FULL[x])]) });
    if (ch.voices.length > 1) out.push({ id: 'voice', opts: ch.voices.map(x => [x, cap(VOICE_FULL[x])]) });
    return out;
  }
  /* the items on the wheel: [{ f, c | p }] */
  function items() {
    const m = model(h);
    if (m.kind === 'noun') return allowedCases(h).map(c => ({ c, f: m.cell[c + '|' + sel.n] })).filter(x => x.f);
    if (!allowedCombos(h).length) return [];
    return [0, 1, 2, 3, 4, 5].map(p => ({ p, f: m.cell[[sel.mood, sel.voice, sel.t, p].join('|')] })).filter(x => x.f);
  }

  /* stem and ending: the stem the most forms on the wheel share stays still */
  const first = f => String(f).split(' / ')[0];
  function splitAll(list) {
    const counts = {};
    const parts = list.map(x => {
      const s = E.split(h, first(x.f));
      if (s) { const k = E.key(s[0]); counts[k] = (counts[k] || 0) + 1; }
      return s;
    });
    const stemKey = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || null;
    return parts.map((s, i) => {
      const alt = String(list[i].f).includes(' / ') ? list[i].f.slice(first(list[i].f).length) : '';
      if (s && E.key(s[0]) === stemKey) return { stem: s[0], end: s[1] + (s[2] || '') + alt, whole: false };
      /* the lookup split it at a longer stem (amat-is, from amatum): cut it at the wheel's stem instead */
      const f = first(list[i].f).split(' ')[0];
      if (stemKey && E.key(f).startsWith(stemKey) && E.key(f).length > stemKey.length) {
        const cut = cutAt(f, stemKey.length);
        return { stem: cut[0], end: cut[1] + first(list[i].f).slice(f.length) + alt, whole: false };
      }
      return { stem: '', end: list[i].f, whole: true };      /* a form that does not keep the stem (rex) */
    });
  }

  /* split a form after its first n letters, keeping accents and breathings with their letters */
  function cutAt(f, n) {
    const d = f.normalize('NFD'); let k = 0, i = 0;
    for (; i < d.length; i++) { if (!/[\u0300-\u036f\u0345]/.test(d[i])) { if (k === n) break; k++; } }
    return [d.slice(0, i).normalize('NFC'), d.slice(i).normalize('NFC')];
  }

  /* ---------------- what the forms mean ---------------- */
  function parses(f) {
    const look = first(f).replace(/\(.*?\)/g, '');
    const out = [];
    E.lookup(look).words.forEach(w => w.hits.forEach(x => { if (x.h === h) x.parses.forEach(p => { if (!out.some(y => y.p === p.p)) out.push(p); }); }));
    return out;
  }
  /* the lookup joins readings with the same spelling ("dative or ablative plural"): take them apart */
  function readings(f) {
    const out = [];
    parses(f).forEach(x => {
      const m = x.p.match(/^([a-z]+(?: or [a-z]+)+) (singular|plural)$/);
      if (!m) { out.push(x); return; }
      const cs = m[1].split(' or '), ens = String(x.en || '').split('; ');
      cs.forEach((c, i) => out.push({ p: `${c} ${m[2]}`, en: ens.length === cs.length ? ens[i] : x.en }));
    });
    return out;
  }
  function nameOf(it) {
    if (model(h).kind === 'noun') return `${CASE_FULL[it.c]} ${NUM_FULL[sel.n]}`;
    const all = allowedCombos(h), moods = new Set(all.map(c => c.mood)).size > 1, voices = new Set(all.map(c => c.voice)).size > 1;
    return `${PERS_FULL[it.p % 3]} person ${it.p < 3 ? 'singular' : 'plural'}, ${TENSE_FULL[sel.t]}${moods ? ' ' + MOOD_FULL[sel.mood] : ''}${voices ? ' ' + VOICE_FULL[sel.voice] : ''}`;
  }
  function fits(p, it) {
    if (model(h).kind === 'noun') return p.includes(CASE_FULL[it.c]) && p.endsWith(NUM_FULL[sel.n]);
    if (!p.startsWith(`${PERS_FULL[it.p % 3]} person ${it.p < 3 ? 'singular' : 'plural'}`)) return false;
    if (!new RegExp(`(^|, )${TENSE_FULL[sel.t]} ${MOOD_FULL[sel.mood]}`).test(p)) return false;
    return sel.voice === 'pass' ? /passive|middle/.test(p) : !/ passive| middle/.test(p);
  }

  /* ---------------- the page ---------------- */
  const box = o.el || document.getElementById('app');
  box.innerHTML = `<section class="${o.compact ? 'ew ew-compact' : 'panel ew'}">
      ${o.compact ? '' : `<form class="ew-find" autocomplete="off">
        <input class="typein ew-q" type="search" enterkeyhint="go" spellcheck="false" autocapitalize="off" aria-label="Type a word">
        <button class="btn primary">Turn</button>
      </form>
      <div class="ew-kbd"></div>`}
      <p class="ew-msg" aria-live="polite"></p>
      <div class="ew-toggles"></div>
      <div class="ew-stage"></div>
      ${o.compact ? '' : `<div class="ew-foot">
        <span class="ew-try"></span>
        <label class="ew-lv">Level <select>${levels.map(l => `<option value="${l.id}"${l.id === level ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      </div>`}
    </section>`;
  const $ = s => box.querySelector(s);
  const msg = $('.ew-msg'), tog = $('.ew-toggles'), stage = $('.ew-stage'), lvSel = $('.ew-lv select');
  if (!o.compact) {
    const q0 = $('.ew-q');
    q0.placeholder = o.placeholder || 'Type a word and press Enter';
    q0.lang = o.langCode || '';
    q0.classList.add('lat');
    if (o.setupInput) o.setupInput(q0, $('.ew-kbd'));
    const tr = $('.ew-try');
    tr.innerHTML = (o.examples || []).length ? `Try: ${o.examples.map(x => `<button type="button" class="ew-ex lat" data-q="${esc(x)}">${escF(x)}</button>`).join(' ')}` : '';
    tr.addEventListener('click', e => { const b = e.target.closest('.ew-ex'); if (b) { q0.value = b.dataset.q; go(b.dataset.q); } });
    lvSel.addEventListener('change', () => { level = lvSel.value; if (h) drawAll(items()[sel.at]); });
    $('.ew-find').addEventListener('submit', e => { e.preventDefault(); go(q0.value); if (matchMedia('(pointer: coarse)').matches) q0.blur(); });
  }

  /* type a word: find it, and turn the wheel to the form typed */
  function go(text) {
    text = String(text || '').trim();
    if (!text) return false;
    const hits = [];
    E.lookup(text).words.slice(0, 1).forEach(w => w.hits.forEach(x => { if (!hits.includes(x.h) && model(x.h)) hits.push(x.h); }));
    if (!hits.length) {
      msg.innerHTML = `No noun or verb found for “${esc(text)}”. Check the spelling.`;
      tog.innerHTML = stage.innerHTML = ''; h = null;
      return false;
    }
    const others = hits.slice(1);
    msg.innerHTML = others.length ? `Or did you mean ${others.map(w => `<button type="button" class="ew-alt lat" data-id="${w.id}">${escF(w.lat)}</button> (${esc(w.pos)})`).join(', ')}?` : '';
    msg.querySelectorAll('.ew-alt').forEach(b => b.addEventListener('click', () => { open(E.headwords[+b.dataset.id], text); msg.innerHTML = ''; }));
    open(hits[0], text);
    return true;
  }
  function open(w, text) {
    h = w;
    const m = model(w), key = text ? E.key(text) : null;
    let found = null;
    if (key) {
      const cells = Object.keys(m.cell).filter(c => E.key(first(m.cell[c]).replace(/[()]/g, '')) === key);
      found = cells.find(cellAllowed) || cells[0] || null;
      /* a form beyond the chosen level: move up to the first level that has it */
      if (found && !cellAllowed(found)) {
        const i0 = levels.findIndex(x => x.id === level);
        const up = levels.slice(i0 + 1).find(l => { level = l.id; return cellAllowed(found); });
        if (!up) level = levels[i0].id;
        if (lvSel) lvSel.value = level;
      }
    }
    let it = null;
    if (found) {
      const b = found.split('|');
      if (m.kind === 'noun') { sel.n = b[1]; it = { c: b[0] }; }
      else { sel.mood = b[0]; sel.voice = b[1]; sel.t = b[2]; it = { p: +b[3] }; }
    } else if (m.kind === 'noun') sel.n = 'sg';
    else { sel.mood = 'ind'; sel.voice = 'act'; sel.t = 'pres'; }
    drawAll(it);
  }
  function cellAllowed(c) {
    const b = c.split('|');
    if (model(h).kind === 'noun') return allowedCases(h).includes(b[0]);
    return allowedCombos(h).some(x => x.mood === b[0] && x.voice === b[1] && x.t === b[2]);
  }

  /* ---------------- drawing ---------------- */
  let L = [], S = [];                         /* the items on the wheel, and their stems and endings */
  function drawAll(keep) {
    const tg = toggles();
    tog.innerHTML = tg.map(t => `<div class="ew-seg" role="radiogroup" data-id="${t.id}">${t.opts.map(([v, l]) => `<button type="button" role="radio" data-v="${v}" aria-checked="${String(sel[t.id]) === String(v)}">${l}</button>`).join('')}</div>`).join('');
    L = items();
    if (!L.length) { stage.innerHTML = `<p class="muted ew-none">None of this word’s forms are in ${esc(LC.LEVEL[level].name)}. Choose a higher level below.</p>`; return; }
    S = splitAll(L);
    /* stay on the same case or person when a toggle changes */
    const idx = keep ? L.findIndex(x => ('c' in keep ? x.c === keep.c : x.p === keep.p)) : -1;
    sel.at = idx >= 0 ? idx : 0;
    stage.innerHTML = `
      <div class="ew-vocab"><div class="lat ew-dict">${escF(h.dict || h.lat)}</div><div class="ew-gloss">${esc(h.en)}</div>${h.cls ? `<div class="ew-cls">${esc(h.cls)}</div>` : ''}</div>
      <div class="ew-word">
        <span class="lat ew-stem"></span>
        <div class="ew-spinner">
          <button type="button" class="ew-arrow ew-up" aria-label="Spin back">▲</button>
          <div class="ew-wheel" tabindex="0" role="spinbutton" aria-label="Ending: swipe up or down, or use the arrow keys">
            <div class="ew-window" aria-hidden="true"></div>
            <ol class="ew-reel">${S.map((s, i) => `<li class="ew-item" data-i="${i}"><span class="lat${s.whole ? ' ew-whole' : ' ew-end'}">${escF(s.end)}</span></li>`).join('')}</ol>
          </div>
          <button type="button" class="ew-arrow ew-down" aria-label="Spin on">▼</button>
        </div>
      </div>
      <div class="ew-gram" aria-live="polite"></div>`;
    bindWheel();
    place(false);
  }
  /* turn the wheel to item sel.at */
  function place(animate) {
    const reel = $('.ew-reel'); if (!reel) return;
    reel.classList.toggle('ew-still', !animate);
    reel.style.setProperty('--at', sel.at);
    reel.querySelectorAll('.ew-item').forEach((li, i) => li.classList.toggle('on', i === sel.at));
    const s = S[sel.at], it = L[sel.at], stem = $('.ew-stem');
    stem.textContent = gk(s.whole ? (S.find(x => !x.whole) || {}).stem || '' : s.stem);
    stem.classList.toggle('ew-gone', s.whole);
    $('.ew-wheel').setAttribute('aria-valuetext', `${first(it.f)}, ${nameOf(it)}`);
    const R = readings(it.f), mine = R.filter(p => fits(p.p, it)), others = R.filter(p => !fits(p.p, it));
    const en = (mine[0] && mine[0].en) || '';
    $('.ew-gram').innerHTML = `<div class="ew-name">${esc(nameOf(it))}</div>
      ${en ? `<div class="ew-en">“${esc(en)}”</div>` : ''}
      ${others.length ? `<div class="ew-also">Same spelling: ${others.map(p => esc(p.p)).join(', ')}</div>` : ''}`;
  }
  function spin(step) {
    if (!L.length) return;
    const n = L.length, next = (sel.at + step + n) % n;
    const wrapped = Math.abs(next - sel.at) !== 1 && n > 2;
    sel.at = next; place(!wrapped);
  }
  function bindWheel() {
    const wheel = $('.ew-wheel');
    $('.ew-up').addEventListener('click', () => spin(-1));
    $('.ew-down').addEventListener('click', () => spin(1));
    wheel.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp') { e.preventDefault(); spin(-1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); spin(1); }
    });
    let acc = 0, last = 0;
    wheel.addEventListener('wheel', e => {
      e.preventDefault();
      const now = Date.now(); if (now - last > 250) acc = 0; last = now;
      acc += e.deltaY;
      if (Math.abs(acc) >= 40) { spin(acc > 0 ? 1 : -1); acc = 0; }
    }, { passive: false });
    /* swipe up or down (finger, pen or a dragged mouse): one step for each row moved */
    let y0 = null, moved = 0;
    const rowH = () => (wheel.querySelector('.ew-item') || {}).offsetHeight || 50;
    wheel.addEventListener('pointerdown', e => { y0 = e.clientY; moved = 0; try { wheel.setPointerCapture(e.pointerId); } catch (err) {} });
    wheel.addEventListener('pointermove', e => {
      if (y0 === null) return;
      const dy = e.clientY - y0;
      if (Math.abs(dy) >= rowH() * .6) { spin(dy < 0 ? 1 : -1); y0 = e.clientY; moved++; }
    });
    wheel.addEventListener('pointerup', e => {
      if (y0 === null) return;
      /* a tap (no swipe) on the row above or below the window turns to it */
      if (!moved) {
        const r = wheel.getBoundingClientRect(), third = r.height / 3;
        if (e.clientY < r.top + third) spin(-1); else if (e.clientY > r.bottom - third) spin(1);
      }
      y0 = null;
    });
    wheel.addEventListener('pointercancel', () => { y0 = null; });
  }
  tog.addEventListener('click', e => {
    const b = e.target.closest('.ew-seg button'); if (!b) return;
    const id = b.closest('.ew-seg').dataset.id, keep = L[sel.at];
    sel[id] = b.dataset.v;
    drawAll(keep);
  });

  /* the first word: ?q=word on the address, or the start word */
  if (!o.compact) {
    const fromUrl = new URLSearchParams(location.search).get('q');
    if (fromUrl) { $('.ew-q').value = fromUrl; go(fromUrl); }
    else { const st = o.start && E.headwords.find(w => w.lat === o.start && model(w)); if (st) open(st, ''); }
  }
  return { go };
};

/* What each level puts on the wheel, following the grammar points in latin-core.js
   and greek-core.js. Latin levels: y5 0, y6 1, ce1 2, ce2 3, ce3 4, sch 5, gcse 6.
   Greek levels: l1 0, l2 1, gcse 2. */
const LA_TENSE = { pres: 0, impf: 2, perf: 2, fut: 3, plup: 3, futp: 5 }, LA_SUBJ = { impf: 4, plup: 5, pres: 6, perf: 6 };
const EL_TENSE = { pres: 0, impf: 0, fut: 0, aor: 1 };
root.EndingWheel.RULES = {
  la: i => ({
    cases: i === 0 ? ['nom', 'acc'] : ['nom', 'voc', 'acc', 'gen', 'dat', 'abl'],
    cell: (mood, voice, t) => !(voice === 'pass' && i < 4) && i >= ((mood === 'subj' ? LA_SUBJ : LA_TENSE)[t] ?? 9)
  }),
  el: i => ({
    cases: ['nom', 'voc', 'acc', 'gen', 'dat'],
    cell: (mood, voice, t) => (voice !== 'pass' || i >= 2) && i >= (EL_TENSE[t] ?? 9)
  })
};
})(typeof window !== 'undefined' ? window : globalThis);
