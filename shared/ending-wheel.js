/* =====================================================================
   ENDING WHEEL: turn the ending of a noun through its cases and numbers,
   or of a verb through its persons, numbers, tenses, moods and voices,
   and watch the stem stay put while the ending changes. Shared by the
   Latin page (ending-wheel/) and the Greek page (greek/ending-wheel/).

   Three ways to use it:
     Turn the wheel  - explore: turn the dials and see each form, what it
                       means and what else it could be
     Name the form   - a form is shown: set the dials to say what it is
     Make the form   - the dials are set: turn the ending until it is right

   Every form comes from the Word Lookup's tables (shared/lookup-latin.js,
   greek/shared/lookup-greek.js), so the wheel, the lookup and the games
   always agree.

   EndingWheel({ engine, lang, title, sub, rules, start, placeholder, setupInput, teardown })
     engine: LL or GL
     rules(levelIndex): what the chosen level covers
       { cases: [...], noun(h): bool, verb(h): bool, cell(mood, voice, tense): bool }
     start: { noun: 'puella', verb: 'amo' } - the first word shown
   ===================================================================== */
(function (root) {
'use strict';
root.EndingWheel = function (o) {
  const E = o.engine, UI = root.UI, LC = root.LC;
  const escF = UI.esc;                     /* forms (the Greek page follows its accents setting) */
  const esc = UI.esc0 || UI.esc;           /* everything else */
  const $ = id => document.getElementById(id);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  UI.topbar(o.title, o.sub);

  /* ---------------- names ---------------- */
  const CASE_FULL = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
  const CASE_TAG = { nom: 'nom.', voc: 'voc.', acc: 'acc.', gen: 'gen.', dat: 'dat.', abl: 'abl.' };
  const NUM_FULL = { sg: 'singular', pl: 'plural' };
  const TENSE_ID = { 'present': 'pres', 'imperfect': 'impf', 'future': 'fut', 'perfect': 'perf', 'future perfect': 'futp', 'pluperfect': 'plup', 'aorist': 'aor' };
  const TENSE_FULL = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', futp: 'future perfect', plup: 'pluperfect', aor: 'aorist' };
  const MOOD_FULL = { ind: 'indicative', subj: 'subjunctive' };
  const VOICE_FULL = Object.assign({ act: 'active', pass: 'passive' }, o.voiceNames || {});
  const PERS_FULL = ['1st', '2nd', '3rd'];
  const PRONOUN = ['I', 'you (sg.)', 'he / she / it', 'we', 'you (pl.)', 'they'];
  const pIndex = (person, num) => person + (num === 'pl' ? 3 : 0);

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

  /* ---------------- the level ---------------- */
  const saved = (UI.getCfg && UI.getCfg().level) || '';
  let levels = LC.levelsFor(saved);
  let level = levels.some(l => l.id === saved) ? saved : levels[0].id;
  const rules = () => o.rules(LC.lvIndex(level));
  const tierOK = h => (h.tier || 0) <= LC.LEVEL[level].tier;
  function allowedCombos(h) {
    const m = model(h), R = rules();
    return m && m.kind === 'verb' ? m.combos.filter(c => R.cell(c.mood, c.voice, c.t)) : [];
  }
  function allowedCases(h) { const m = model(h); return m && m.kind === 'noun' ? rules().cases.filter(c => m.cases.includes(c)) : []; }
  function usable(h, kind) {
    const m = model(h); if (!m || m.kind !== kind) return false;
    const R = rules();
    if (kind === 'noun') return R.noun(h) && allowedCases(h).length > 0;
    return R.verb(h) && allowedCombos(h).length > 0;
  }

  /* the family a word belongs to, for the filter chips */
  function groupOf(h) {
    const c = h.cls || '';
    let x;
    if (h.pos === 'noun') return (x = c.match(/^(\d\w\w) declension/)) ? x[1] + ' declension' : 'Other nouns';
    if (/semi-deponent/.test(c)) return 'Semi-deponent verbs';
    if (/deponent/.test(c)) return 'Deponent verbs';
    if ((x = c.match(/^(\d\w\w|mixed) conjugation/))) return cap(x[1]) + ' conjugation';
    if (/irregular/.test(c)) return 'Irregular verbs';
    return 'Regular verbs';
  }
  const GROUP_ORDER = ['1st declension', '2nd declension', '3rd declension', '4th declension', '5th declension', 'Other nouns',
    '1st conjugation', '2nd conjugation', '3rd conjugation', '4th conjugation', 'Mixed conjugation', 'Regular verbs', 'Irregular verbs', 'Deponent verbs', 'Semi-deponent verbs'];

  /* ---------------- state ---------------- */
  let kind = 'noun', group = 'all', mode = 'turn', keepWord = false;
  let h = null;
  const sel = { c: 'nom', n: 'sg', person: 0, num: 'sg', t: 'pres', mood: 'ind', voice: 'act' };
  let q = null;                   /* the current question in Name / Make */
  const score = { right: 0, tried: 0, streak: 0 };

  function pool() {
    return E.headwords.filter(w => tierOK(w) && usable(w, kind) && (group === 'all' || groupOf(w) === group))
      .sort((a, b) => GROUP_ORDER.indexOf(groupOf(a)) - GROUP_ORDER.indexOf(groupOf(b)) || E.key(a.lat).localeCompare(E.key(b.lat)));
  }
  function groups() {
    const g = new Set(E.headwords.filter(w => tierOK(w) && usable(w, kind)).map(groupOf));
    return GROUP_ORDER.filter(x => g.has(x));
  }

  /* ---------------- the dials ---------------- */
  /* each dial: { id, label, opts: [[value, label]], value } */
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
  function dials() {
    if (!h) return [];
    if (model(h).kind === 'noun') {
      const cases = allowedCases(h), nums = model(h).nums;
      if (!cases.includes(sel.c)) sel.c = cases[0];
      if (!nums.includes(sel.n)) sel.n = nums[0];
      return [
        { id: 'c', label: 'Case', opts: cases.map(c => [c, cap(CASE_FULL[c])]), value: sel.c },
        { id: 'n', label: 'Number', opts: nums.map(n => [n, cap(NUM_FULL[n])]), value: sel.n }
      ];
    }
    const ch = verbChoices(), out = [
      { id: 'person', label: 'Person', opts: [[0, '1st'], [1, '2nd'], [2, '3rd']], value: sel.person },
      { id: 'num', label: 'Number', opts: [['sg', 'Singular'], ['pl', 'Plural']], value: sel.num },
      { id: 't', label: 'Tense', opts: ch.tenses.map(t => [t, cap(TENSE_FULL[t])]), value: sel.t }
    ];
    if (ch.moods.length > 1) out.push({ id: 'mood', label: 'Mood', opts: ch.moods.map(x => [x, cap(MOOD_FULL[x])]), value: sel.mood });
    if (ch.voices.length > 1) out.push({ id: 'voice', label: 'Voice', opts: ch.voices.map(x => [x, cap(VOICE_FULL[x])]), value: sel.voice });
    return out;
  }
  function dialsHTML() {
    return `<div class="ew-dials">${dials().map(d => `<div class="ew-dial" data-dial="${d.id}">
        <div class="ew-dlabel">${d.label}</div>
        <div class="ew-drow">
          <button type="button" class="ew-turn" data-turn="-1" aria-label="Turn the ${d.label.toLowerCase()} back">‹</button>
          <div class="ew-opts" role="radiogroup" aria-label="${d.label}">${d.opts.map(([v, l]) => `<button type="button" class="ew-opt" role="radio" data-v="${v}" aria-checked="${String(v) === String(d.value)}">${l}</button>`).join('')}</div>
          <button type="button" class="ew-turn" data-turn="1" aria-label="Turn the ${d.label.toLowerCase()} on">›</button>
        </div></div>`).join('')}</div>`;
  }
  function setDial(id, v) {
    if (id === 'person') sel.person = +v; else sel[id] = v;
    verbFix();
  }
  function turnDial(id, step) {
    const d = dials().find(x => x.id === id); if (!d) return;
    const i = d.opts.findIndex(x => String(x[0]) === String(d.value));
    setDial(id, d.opts[(i + step + d.opts.length) % d.opts.length][0]);
  }
  const verbFix = () => { if (h && model(h).kind === 'verb') verbChoices(); };

  /* the form the dials make, and the reel (the forms on the wheel's drum) */
  function current() {
    const m = model(h);
    if (m.kind === 'noun') return m.cell[sel.c + '|' + sel.n] || '';
    return m.cell[[sel.mood, sel.voice, sel.t, pIndex(sel.person, sel.num)].join('|')] || '';
  }
  function reel() {
    const m = model(h);
    if (m.kind === 'noun') {
      const cases = allowedCases(h);
      return { items: cases.map(c => ({ tag: CASE_TAG[c], f: m.cell[c + '|' + sel.n] || '—', key: c })), at: cases.indexOf(sel.c) };
    }
    const items = [0, 1, 2, 3, 4, 5].map(p => ({ tag: PRONOUN[p], f: m.cell[[sel.mood, sel.voice, sel.t, p].join('|')] || '—', key: p }));
    return { items, at: pIndex(sel.person, sel.num) };
  }
  /* stem in blue, ending in red, any helping word (sum, est...) in grey */
  function formHTML(f) {
    const parts = f.split(' / ').map(one => {
      const s = E.split(h, one);
      if (!s) return `<span class="ew-whole">${escF(one)}</span>`;
      return `<span class="ew-st">${escF(s[0])}</span><span class="ew-end">${escF(s[1])}</span>${s[2] ? `<span class="ew-aux">${escF(s[2])}</span>` : ''}`;
    });
    return parts.join('<span class="ew-aux"> / </span>');
  }
  /* what the lookup says the form can be, for this word only */
  function parses(f) {
    const look = String(f).split(' / ')[0].replace(/\(.*?\)/g, '');
    const out = [];
    E.lookup(look).words.forEach(w => w.hits.forEach(x => { if (x.h === h) x.parses.forEach(p => { if (!out.some(y => y.p === p.p)) out.push(p); }); }));
    return out;
  }
  function selName() {
    if (model(h).kind === 'noun') return `${CASE_FULL[sel.c]} ${NUM_FULL[sel.n]}`;
    const m = allowedCombos(h), multiMood = new Set(m.map(c => c.mood)).size > 1 || sel.mood !== 'ind', multiVoice = new Set(m.map(c => c.voice)).size > 1;
    return `${PERS_FULL[sel.person]} person ${NUM_FULL[sel.num]}, ${TENSE_FULL[sel.t]}${multiMood ? ' ' + MOOD_FULL[sel.mood] : ''}${multiVoice ? ' ' + VOICE_FULL[sel.voice] : ''}`;
  }
  /* the lookup joins readings with the same spelling ("dative or ablative plural",
     "to / for the girls; by / with / from the girls"): take them apart again */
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
  /* does a lookup description fit the dials? */
  function fits(p) {
    if (model(h).kind === 'noun') return p.includes(CASE_FULL[sel.c]) && p.endsWith(NUM_FULL[sel.n]);
    if (!p.startsWith(`${PERS_FULL[sel.person]} person ${NUM_FULL[sel.num]}`)) return false;
    if (!new RegExp(`(^|, )${TENSE_FULL[sel.t]} ${MOOD_FULL[sel.mood]}`).test(p)) return false;
    return sel.voice === 'pass' ? /passive|middle/.test(p) : !/ passive| middle/.test(p);
  }

  /* ---------------- the page ---------------- */
  const app = $('app');
  app.innerHTML = `<section class="panel ew-setup">
      <div class="ew-line"><span class="label">Level</span><div class="chips" id="lv" role="group" aria-label="Level"></div></div>
      <p class="muted small ew-lvabout" id="lvabout"></p>
      <div class="ew-line"><span class="label">Words</span><div class="chips" id="kind" role="group" aria-label="Nouns or verbs">
        <button class="chip" data-v="noun" aria-pressed="true">Nouns</button><button class="chip" data-v="verb" aria-pressed="false">Verbs</button></div></div>
      <div class="chips ew-groups" id="grp" role="group" aria-label="Declension or conjugation"></div>
      <div class="ew-pickrow">
        <label class="ew-pick"><span class="sr">Choose a word</span><select id="word" class="lat"></select></label>
        <button type="button" class="btn" id="rnd">🎲 Another word</button>
      </div>
      <details class="ew-findbox"${o.findOpen === false ? '' : ' open'}><summary>Find a word by typing any form of it</summary>
        <form id="find" class="ew-find" autocomplete="off">
          <input id="q" class="typein" type="search" spellcheck="false" autocapitalize="off" aria-label="Type any form of a word">
          <button class="btn">Find</button>
        </form>
        <div id="kbd"></div>
        <p class="muted small ew-findmsg" id="findmsg" aria-live="polite"></p>
      </details>
    </section>
    <div class="chips ew-modes" id="mode" role="group" aria-label="What to do">
      <button class="chip" data-v="turn" aria-pressed="true">Turn the wheel</button>
      <button class="chip" data-v="name" aria-pressed="false">Name the form</button>
      <button class="chip" data-v="make" aria-pressed="false">Make the form</button>
    </div>
    <section class="panel ew-main" id="main"></section>`;
  const q0 = $('q');
  q0.placeholder = o.placeholder || '';
  q0.lang = o.langCode || '';
  q0.classList.add('lat');
  if (o.setupInput) o.setupInput(q0, $('kbd'));

  function drawLevels() {
    levels = LC.levelsFor(level);
    $('lv').innerHTML = levels.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === level}">${esc(l.name)}</button>`).join('');
    $('lvabout').textContent = o.levelNote ? o.levelNote(LC.lvIndex(level)) : '';
  }
  function drawGroups() {
    const g = groups();
    if (group !== 'all' && !g.includes(group)) group = 'all';
    $('grp').innerHTML = g.length > 1 ? [['all', kind === 'noun' ? 'All nouns' : 'All verbs']].concat(g.map(x => [x, x])).map(([v, l]) => `<button class="chip" data-v="${esc(v)}" aria-pressed="${v === group}">${esc(l)}</button>`).join('') : '';
  }
  function drawWords() {
    const P = pool();
    if (!P.includes(h)) h = (o.start && P.find(w => w.lat === o.start[kind])) || P[0] || null;
    let last = '', html = '';
    P.forEach(w => {
      const g = groupOf(w);
      if (g !== last) { html += (last ? '</optgroup>' : '') + `<optgroup label="${esc(g)}">`; last = g; }
      html += `<option value="${w.id}"${w === h ? ' selected' : ''}>${escF(w.lat)} · ${esc(String(w.en).split(/[,;]/)[0])}</option>`;
    });
    $('word').innerHTML = html + (last ? '</optgroup>' : '');
  }
  function setWord(w) { h = w; q = null; verbFix(); $('word').value = w ? w.id : ''; draw(); }
  function refresh() { drawLevels(); drawGroups(); drawWords(); verbFix(); q = null; draw(); }

  $('lv').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c || c.dataset.v === level) return; level = c.dataset.v; refresh(); });
  $('kind').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c || c.dataset.v === kind) return;
    kind = c.dataset.v; group = 'all'; h = null;
    $('kind').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === kind));
    refresh();
  });
  $('grp').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; group = c.dataset.v; drawGroups(); drawWords(); q = null; draw(); });
  $('word').addEventListener('change', () => setWord(E.headwords[+$('word').value]));
  $('rnd').addEventListener('click', () => { const P = pool().filter(w => w !== h); if (P.length) setWord(pick(P)); });
  $('mode').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c || c.dataset.v === mode) return;
    mode = c.dataset.v; q = null;
    $('mode').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === mode));
    draw();
  });

  /* type any form: find its word, and set the dials to that form */
  $('find').addEventListener('submit', e => {
    e.preventDefault();
    const text = $('q').value.trim(), msg = $('findmsg');
    if (!text) return;
    const hits = [];
    E.lookup(text).words.forEach(w => w.hits.forEach(x => { if (!hits.includes(x.h) && model(x.h)) hits.push(x.h); }));
    const w = hits.find(x => usable(x, 'noun') || usable(x, 'verb'));
    if (!w) {
      msg.textContent = hits.length ? `That word has forms beyond ${LC.LEVEL[level].name}. Choose a higher level to turn its endings.`
        : `No noun or verb found for “${text}”. Check the spelling, or look it up in the Word Lookup.`;
      return;
    }
    const k = model(w).kind;
    if (k !== kind) { kind = k; group = 'all'; $('kind').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === kind)); }
    h = w; drawGroups();
    if (group !== 'all' && groupOf(w) !== group) { group = 'all'; drawGroups(); }
    drawWords();
    /* the dials go to the first reading of that form the level allows */
    const key = E.key(text), m = model(w);
    const found = Object.keys(m.cell).find(c => E.key(String(m.cell[c]).split(' / ')[0].replace(/[()]/g, '')) === key && cellAllowed(w, c));
    if (found) {
      const bits = found.split('|');
      if (m.kind === 'noun') { sel.c = bits[0]; sel.n = bits[1]; }
      else { sel.mood = bits[0]; sel.voice = bits[1]; sel.t = bits[2]; sel.person = +bits[3] % 3; sel.num = +bits[3] < 3 ? 'sg' : 'pl'; }
      msg.textContent = '';
    } else msg.textContent = `Found ${w.lat}. That form is not on the wheel at this level, so the wheel starts at the beginning.`;
    if (mode !== 'turn') { mode = 'turn'; $('mode').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === mode)); }
    q = null; verbFix(); draw();
  });
  function cellAllowed(w, c) {
    const b = c.split('|'), m = model(w);
    if (m.kind === 'noun') return allowedCases(w).includes(b[0]);
    return allowedCombos(w).some(x => x.mood === b[0] && x.voice === b[1] && x.t === b[2]);
  }

  /* ---------------- drawing ---------------- */
  function headHTML(w) {
    return `<div class="ew-head"><span class="lat ew-dict">${escF(w.dict || w.lat)}</span>
      <span class="ew-gloss">${esc(w.en)}</span><span class="ew-cls">${esc(w.cls || '')}</span></div>`;
  }
  function draw() {
    const main = $('main');
    if (!h) { main.innerHTML = `<p class="muted">No ${kind === 'noun' ? 'nouns' : 'verbs'} at this level. Choose a higher level.</p>`; return; }
    if (mode === 'turn') return drawTurn(main);
    if (!q) newQuestion();
    if (!q) { main.innerHTML = `<p class="muted">There is nothing to practise here yet. Choose another word or a higher level.</p>`; return; }
    if (mode === 'name') drawName(main); else drawMake(main);
  }

  /* TURN THE WHEEL */
  function drawTurn(main) {
    const f = current(), R = reel(), P = readings(f), mine = P.filter(p => fits(p.p)), others = P.filter(p => !fits(p.p));
    const en = (mine[0] && mine[0].en) || '';
    main.innerHTML = `${headHTML(h)}
      <div class="ew-wheel" tabindex="0" aria-label="The wheel: use the up and down arrows to turn it">
        <div class="ew-window" aria-hidden="true"></div>
        <ol class="ew-reel" style="--at:${R.at}">${R.items.map((it, i) => `<li class="ew-item${i === R.at ? ' on' : ''}" data-k="${it.key}"><span class="ew-tag">${esc(it.tag)}</span><span class="lat ew-form">${formHTML(it.f)}</span></li>`).join('')}</ol>
      </div>
      <div class="ew-says" aria-live="polite">
        <div class="ew-now"><span class="lat ew-nowf">${escF(f)}</span> <span class="ew-nowp">${esc(selName())}</span></div>
        ${en ? `<div class="ew-en">${esc(en)}</div>` : ''}
        ${others.length ? `<div class="ew-also">Same spelling, so it could also be: ${others.map(p => `<b>${esc(p.p)}</b>${p.en ? ` (${esc(p.en)})` : ''}`).join('; ')}. Look at the rest of the sentence to decide.</div>` : ''}
      </div>
      ${dialsHTML()}
      <div class="ew-key small"><span class="ew-st">stem</span> + <span class="ew-end">ending</span>${Object.values(model(h).cell).some(x => / /.test(x.replace(' / ', ''))) ? ' (+ <span class="ew-aux">helping verb</span>)' : ''} · Use the arrows on the wheel, or tap a form.</div>
      <details class="ew-tablebox"><summary>See the whole table</summary>${tableHTML()}</details>`;
    const wheel = main.querySelector('.ew-wheel');
    wheel.addEventListener('keydown', e => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault(); spinReel(e.key === 'ArrowDown' ? 1 : -1);
      main.querySelector('.ew-wheel').focus();
    });
    wheel.addEventListener('click', e => { const it = e.target.closest('.ew-item'); if (it) setReel(it.dataset.k); });
    wheel.addEventListener('wheel', e => { if (Math.abs(e.deltaY) < 4) return; e.preventDefault(); spinReel(e.deltaY > 0 ? 1 : -1); main.querySelector('.ew-wheel').focus(); }, { passive: false });
    bindDials(main, () => drawTurn(main));
    main.querySelectorAll('.ew-tablebox td[data-cell]').forEach(td => td.addEventListener('click', () => { goCell(td.dataset.cell); drawTurn(main); main.querySelector('.ew-tablebox').open = true; }));
  }
  function spinReel(step) {
    const R = reel(), k = R.items[(R.at + step + R.items.length) % R.items.length].key;
    setReel(k);
  }
  function setReel(k) {
    if (model(h).kind === 'noun') sel.c = k; else { sel.person = +k % 3; sel.num = +k < 3 ? 'sg' : 'pl'; }
    drawTurn($('main'));
  }
  function goCell(c) {
    const b = c.split('|');
    if (model(h).kind === 'noun') { sel.c = b[0]; sel.n = b[1]; }
    else { sel.t = b[0]; sel.person = +b[1] % 3; sel.num = +b[1] < 3 ? 'sg' : 'pl'; }
  }
  function bindDials(main, redraw) {
    main.querySelectorAll('.ew-dial').forEach(d => d.addEventListener('click', e => {
      const t = e.target.closest('.ew-turn'), b = e.target.closest('.ew-opt');
      if (t) turnDial(d.dataset.dial, +t.dataset.turn); else if (b) setDial(d.dataset.dial, b.dataset.v); else return;
      redraw();
      const again = $('main').querySelector(`.ew-dial[data-dial="${d.dataset.dial}"] ${t ? `.ew-turn[data-turn="${t.dataset.turn}"]` : '.ew-opt[aria-checked="true"]'}`);
      if (again) again.focus();
    }));
  }
  /* the whole table, with the form on the wheel picked out (tap a cell to go to it) */
  function tableHTML() {
    const m = model(h);
    if (m.kind === 'noun') {
      const cases = allowedCases(h);
      return `<div class="ew-scroll"><table class="ew-table"><thead><tr><th></th>${m.nums.map(n => `<th>${cap(NUM_FULL[n])}</th>`).join('')}</tr></thead><tbody>${cases.map(c => `<tr><th>${cap(CASE_FULL[c])}</th>${m.nums.map(n => `<td data-cell="${c}|${n}" class="lat${c === sel.c && n === sel.n ? ' on' : ''}">${formHTML(m.cell[c + '|' + n] || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    const ts = verbChoices().tenses;
    return `<p class="small muted">${cap(MOOD_FULL[sel.mood])}${new Set(allowedCombos(h).map(c => c.voice)).size > 1 ? ', ' + VOICE_FULL[sel.voice] : ''}</p>
      <div class="ew-scroll"><table class="ew-table"><thead><tr><th></th>${ts.map(t => `<th>${cap(TENSE_FULL[t])}</th>`).join('')}</tr></thead><tbody>${[0, 1, 2, 3, 4, 5].map(p => `<tr><th>${PRONOUN[p]}</th>${ts.map(t => {
        const on = t === sel.t && p === pIndex(sel.person, sel.num);
        return `<td data-cell="${t}|${p}" class="lat${on ? ' on' : ''}">${formHTML(m.cell[[sel.mood, sel.voice, t, p].join('|')] || '—')}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------------- practice ---------------- */
  /* every form of a word the level allows: [{ cell, f, set }] (set: the dials for it) */
  function cellsOf(w) {
    const m = model(w), out = [];
    if (m.kind === 'noun') allowedCases(w).forEach(c => m.nums.forEach(n => { const f = m.cell[c + '|' + n]; if (f) out.push({ f, set: { c, n } }); }));
    else allowedCombos(w).forEach(x => [0, 1, 2, 3, 4, 5].forEach(p => { const f = m.cell[[x.mood, x.voice, x.t, p].join('|')]; if (f) out.push({ f, set: { mood: x.mood, voice: x.voice, t: x.t, person: p % 3, num: p < 3 ? 'sg' : 'pl' } }); }));
    return out;
  }
  /* the endings to choose from when making a form: every ending on the same stem, in the same mood and voice */
  function endingsFor(w, target) {
    const s = E.split(w, target.f.split(' / ')[0]); if (!s) return null;
    const stemKey = E.key(s[0]), seen = new Map();
    cellsOf(w).filter(c => model(w).kind === 'noun' || (c.set.mood === target.set.mood && c.set.voice === target.set.voice)).forEach(c => {
      const x = E.split(w, c.f.split(' / ')[0]);
      if (!x || E.key(x[0]) !== stemKey) return;
      const end = x[1] + (x[2] || ''), k = E.key(end) || end;
      if (!seen.has(k)) seen.set(k, end);
    });
    const opts = [...seen.values()];
    return opts.length > 1 ? { stem: s[0], opts } : null;
  }
  function newQuestion() {
    const P = keepWord ? [h] : pool();
    for (let tries = 0; tries < 40; tries++) {
      const w = pick(P), cells = cellsOf(w); if (!cells.length) continue;
      const target = pick(cells);
      if (q && q.w === w && q.target.f === target.f && tries < 30) continue;
      if (mode === 'make') {
        const E2 = endingsFor(w, target); if (!E2) continue;
        q = { w, target, stem: E2.stem, opts: E2.opts, at: Math.floor(Math.random() * E2.opts.length), done: false };
      } else {
        q = { w, target, done: false };
        /* the dials start somewhere else, so they have to be turned */
        const start = pick(cells.filter(c => c.f !== target.f).concat([target]));
        Object.assign(sel, start.set);
      }
      h = w; $('word').value = w.id; verbFix();
      return;
    }
    q = null;
  }
  function scoreHTML() {
    return `<div class="ew-score"><span>Right <b>${score.right}</b> of <b>${score.tried}</b></span>${score.streak > 1 ? `<span>Streak <b>${score.streak}</b> 🔥</span>` : ''}
      <label class="ew-keep"><input type="checkbox" id="keep"${keepWord ? ' checked' : ''}> Keep to this word</label></div>`;
  }
  function bindPractice(main, check) {
    const k = main.querySelector('#keep'); if (k) k.addEventListener('change', () => { keepWord = k.checked; });
    const c = main.querySelector('#check'); if (c) c.addEventListener('click', check);
    const n = main.querySelector('#next'); if (n) n.addEventListener('click', () => { q = null; draw(); const b = $('main').querySelector('#check'); if (b) b.focus(); });
  }
  function mark(ok, prompt, answer, given, ask) {
    score.tried++; if (ok) { score.right++; score.streak++; } else score.streak = 0;
    if (root.Progress) root.Progress.record({ prompt, answer, given, ok, ask, lat: true });
    if (ok && score.streak && score.streak % 5 === 0 && UI.confetti) UI.confetti();
  }

  /* NAME THE FORM: set the dials to say what the form is */
  function drawName(main) {
    const f = q.target.f;
    main.innerHTML = `${scoreHTML()}${headHTML(h)}
      <p class="ew-ask">What is this form? Turn the dials to say.</p>
      <div class="ew-target lat">${escF(f)}</div>
      ${dialsHTML()}
      <div class="ew-act">${q.done ? '<button type="button" class="btn primary big" id="next">Next ›</button>' : '<button type="button" class="btn primary big" id="check">Check</button>'}</div>
      <div class="feedback${q.done ? (q.ok ? ' good' : ' bad') : ''}" id="fb" aria-live="polite">${q.done ? q.fb : ''}</div>`;
    if (!q.done) bindDials(main, () => drawName(main));
    bindPractice(main, () => {
      const made = current(), ok = made === f;
      const P = readings(f);
      const all = P.map(p => `<b>${esc(p.p)}</b>${p.en ? ` (${esc(p.en)})` : ''}`).join('; ');
      q.done = true; q.ok = ok;
      q.fb = ok ? `✓ Right: ${escF(f)} is ${esc(selName())}.${P.length > 1 ? ` It could also be: ${all}.` : (P[0] && P[0].en ? ` It means “${esc(P[0].en)}”.` : '')}`
        : `✗ Your dials make <span class="lat">${formHTML(made || '—')}</span>, the ${esc(selName())}. <span class="lat">${escF(f)}</span> is ${all || 'shown on the dials now'}.`;
      mark(ok, f, P.map(p => p.p).join('; ') || f, selName(), 'Name the form');
      if (!ok) Object.assign(sel, q.target.set);
      drawName(main);
      const n = $('main').querySelector('#next'); if (n) n.focus();
    });
  }

  /* MAKE THE FORM: the dials are set; turn the ending until it is right */
  function drawMake(main) {
    Object.assign(sel, q.target.set);
    const name = selName(), P = readings(q.target.f), en = (P.find(p => fits(p.p)) || {}).en || '';
    const n = q.opts.length, at = q.at;
    main.innerHTML = `${scoreHTML()}${headHTML(h)}
      <p class="ew-ask">Make the <b>${esc(name)}</b>${en ? ` <span class="muted">(${esc(en)})</span>` : ''}. Turn the ending until it is right.</p>
      <div class="ew-make">
        <span class="lat ew-st ew-mstem">${escF(q.stem)}</span>
        <div class="ew-spin">
          <button type="button" class="ew-turn" id="up" aria-label="Turn the ending back"${q.done ? ' disabled' : ''}>▲</button>
          <div class="ew-ewheel" tabindex="0" aria-label="The ending: use the up and down arrows to turn it">
            <div class="ew-window" aria-hidden="true"></div>
            <ol class="ew-reel" style="--at:${at}">${q.opts.map((x, i) => `<li class="ew-item${i === at ? ' on' : ''}" data-i="${i}"><span class="lat ew-end">${escF(x)}</span></li>`).join('')}</ol>
          </div>
          <button type="button" class="ew-turn" id="down" aria-label="Turn the ending on"${q.done ? ' disabled' : ''}>▼</button>
        </div>
      </div>
      <p class="small muted ew-count">${n} endings on this wheel</p>
      <div class="ew-act">${q.done ? '<button type="button" class="btn primary big" id="next">Next ›</button>' : '<button type="button" class="btn primary big" id="check">Check</button>'}</div>
      <div class="feedback${q.done ? (q.ok ? ' good' : ' bad') : ''}" id="fb" aria-live="polite">${q.done ? q.fb : ''}</div>`;
    const spin = step => { if (q.done) return; q.at = (q.at + step + n) % n; drawMake(main); $('main').querySelector('.ew-ewheel').focus(); };
    main.querySelector('#up').addEventListener('click', () => spin(-1));
    main.querySelector('#down').addEventListener('click', () => spin(1));
    const ew = main.querySelector('.ew-ewheel');
    ew.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); spin(e.key === 'ArrowDown' ? 1 : -1); } else if (e.key === 'Enter' && !q.done) main.querySelector('#check').click(); });
    ew.addEventListener('click', e => { const it = e.target.closest('.ew-item'); if (it && !q.done) { q.at = +it.dataset.i; drawMake(main); $('main').querySelector('.ew-ewheel').focus(); } });
    ew.addEventListener('wheel', e => { if (Math.abs(e.deltaY) < 4) return; e.preventDefault(); spin(e.deltaY > 0 ? 1 : -1); }, { passive: false });
    bindPractice(main, () => {
      const made = q.stem + q.opts[q.at], f = q.target.f.split(' / ')[0];
      const ok = E.key(made) === E.key(f);
      q.done = true; q.ok = ok;
      q.fb = ok ? `✓ Right: <span class="lat">${formHTML(q.target.f)}</span> is the ${esc(name)}.`
        : `✗ <span class="lat">${escF(made)}</span> is not the ${esc(name)}. It is <span class="lat">${formHTML(q.target.f)}</span>.`;
      if (!ok) q.at = Math.max(0, q.opts.findIndex(x => E.key(q.stem + x) === E.key(f)));
      mark(ok, `${name} of ${h.lat}`, q.target.f, made, 'Make the form');
      drawMake(main);
      const nx = $('main').querySelector('#next'); if (nx) nx.focus();
    });
  }

  refresh();
};
})(typeof window !== 'undefined' ? window : globalThis);
