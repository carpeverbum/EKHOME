/* =====================================================================
   THE SMALL ENDING WHEEL on the homepages, inside the Word Lookup box
   (Quaere verbum / λεξικόν). It is hidden until a pupil types  help!
   (with the exclamation mark) into the Word Lookup box and presses Enter;
   on the Greek site, where the box types Greek letters, ηελπ (with or
   without !) works too.
   Then it stays for the rest of the day, or until the site is closed
   (sessionStorage, holding today's date). It is one line (a box to type a
   word in) until a word is entered; then it opens out into a small wheel
   with the stem standing still and the ending spinning round. ✕ closes it.

   Nothing heavy is loaded until a word is typed: then the word lists, the
   Word Lookup's forms and the wheel itself (shared/ending-wheel.js) are
   fetched. Load this script on index.html and greek/index.html, after
   famous.js (which makes the Word Lookup box).
   ===================================================================== */
(function () {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const UP = GREEK ? '../' : '';
const T = GREEK
  ? { name: 'Τροχός', en: 'Ending Wheel', ph: 'e.g. λόγος', page: 'ending-wheel/', key: 'greekActivities-settings-v1',
      files: ['shared/greek-data.js', 'shared/greek-core.js', 'shared/extra-words.js', 'shared/lookup-greek.js', '../shared/ending-wheel.js'], need: ['LC', 'LC', 'EXTRA_WORDS_GREEK', 'GL', 'EndingWheel'] }
  : { name: 'Rota', en: 'Ending Wheel', ph: 'e.g. puella', page: 'ending-wheel/', key: 'latinActivities-settings-v1',
      files: ['shared/latin-data.js', 'shared/latin-core.js', 'shared/extra-words.js', 'shared/lookup-latin.js', 'shared/ending-wheel.js'], need: ['LC', 'LC', 'EXTRA_WORDS', 'LL', 'EndingWheel'] };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* load the scripts one after another, skipping any the page already has */
let loading = null;
function load() {
  if (loading) return loading;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = UP + 'shared/ending-wheel.css'; document.head.appendChild(css);
  loading = T.files.reduce((p, f, i) => p.then(() => new Promise((ok, bad) => {
    /* the word lists (with no global of their own) go with the core */
    if (window[T.need[i]] || (i === 0 && window.LC)) return ok();
    const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
  })), Promise.resolve());
  return loading;
}

/* "help!" unlocks it for today (on the Greek site the box turns the letters into ηελπ) */
const HELP_KEY = 'classicsGames-endingWheelHelp';
const today = () => new Date().toDateString();
const unlocked = () => { try { return sessionStorage.getItem(HELP_KEY) === today(); } catch (e) { return false; } };
/* Latin: help!   Greek: help!, ηελπ! or ηελπ (accents and breathings ignored; ηελπ is not a Greek word) */
const isHelp = v => {
  const t = String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '');
  return t === 'help!' || (GREEK && (t === 'ηελπ!' || t === 'ηελπ'));
};

function mount(look) {
  if (look.querySelector('.ewm')) return;
  const box = document.createElement('div'); box.className = 'ewm';
  box.hidden = !unlocked();
  const lookIn = look.querySelector('input[name="q"]');
  look.addEventListener('submit', e => {
    if (!lookIn || !isHelp(lookIn.value)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    try { sessionStorage.setItem(HELP_KEY, today()); } catch (err) {}
    lookIn.value = ''; box.hidden = false;
    look.querySelectorAll('.fx-gkb').forEach(k => { k.hidden = true; });
    box.querySelector('input').focus();
  }, true);
  box.innerHTML = `<div class="ewm-row">
      <a class="ewm-name" href="${T.page}" title="Open the full Ending Wheel">🎡 ${esc(T.name)}</a>
      <input type="search" spellcheck="false" autocapitalize="off" autocomplete="off" enterkeyhint="go" placeholder="${esc(T.ph)}" aria-label="${esc(T.en)}: type a noun or verb to spin its endings"${GREEK ? ' lang="el"' : ''}>
      <button type="button" class="ewm-go" aria-label="Spin the endings">↻</button>
    </div>
    <div class="ewm-out" hidden><div class="ewm-wheel"></div>
      <div class="ewm-foot"><a class="ewm-full" href="${T.page}">Open the full wheel</a><button type="button" class="ewm-x" aria-label="Close the wheel">✕ close</button></div></div>`;
  look.appendChild(box);
  /* a page left open overnight hides it again the next day */
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !unlocked()) box.hidden = true; });
  const inp = box.querySelector('input'), out = box.querySelector('.ewm-out'), full = box.querySelector('.ewm-full');
  if (GREEK) greekLetters(inp);
  let wheel = null;
  async function go() {
    const text = inp.value.trim(); if (!text) return;
    box.classList.add('ewm-busy');
    try { await load(); } catch (e) { box.classList.remove('ewm-busy'); return; }
    box.classList.remove('ewm-busy');
    if (!wheel) {
      let level = ''; try { level = (JSON.parse(localStorage.getItem(T.key)) || {}).level || ''; } catch (e) {}
      wheel = window.EndingWheel({ engine: GREEK ? window.GL : window.LL, el: box.querySelector('.ewm-wheel'), compact: true, level,
        rules: window.EndingWheel.RULES[GREEK ? 'el' : 'la'], voiceNames: GREEK ? { pass: 'middle or passive' } : null });
    }
    out.hidden = false; look.classList.add('ewm-open');
    wheel.go(text);
    full.href = `${T.page}?q=${encodeURIComponent(text)}`;
    if (matchMedia('(pointer: coarse)').matches) inp.blur();
  }
  /* the box sits inside the Word Lookup form: Enter here spins the wheel instead of looking the word up */
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } else if (e.key === 'Escape') close(); });
  box.querySelector('.ewm-go').addEventListener('click', go);
  function close() { out.hidden = true; look.classList.remove('ewm-open'); }
  box.querySelector('.ewm-x').addEventListener('click', close);
  /* fetch the scripts as soon as someone starts typing, so the wheel opens at once */
  inp.addEventListener('focus', () => { load().catch(() => {}); }, { once: true });
}
/* English keys type Greek letters (the same keys as everywhere else on the Greek site) */
function greekLetters(inp) {
  const K = { a: 'α', b: 'β', g: 'γ', d: 'δ', e: 'ε', z: 'ζ', h: 'η', u: 'θ', i: 'ι', k: 'κ', l: 'λ', m: 'μ', n: 'ν', j: 'ξ', o: 'ο', p: 'π', r: 'ρ', s: 'σ', w: 'ς', t: 'τ', y: 'υ', f: 'φ', x: 'χ', c: 'ψ', v: 'ω' };
  inp.addEventListener('input', () => {
    if (!/[a-zA-Z]/.test(inp.value)) return;
    const a = inp.selectionStart;
    inp.value = inp.value.replace(/[a-zA-Z]/g, k => K[k.toLowerCase()] || k).replace(/σ$/, 'ς');
    try { inp.setSelectionRange(a, a); } catch (e) {}
  });
}

const css = document.createElement('style');
css.textContent = `
.ewm[hidden] { display: none; }
.ewm { margin-top: 7px; padding-top: 7px; border-top: 1px dashed #e3c88e; }
.ewm-row { display: flex; align-items: center; gap: 6px; }
.ewm-name { flex: none; font-family: var(--f-display, Georgia, serif); font-weight: 700; font-size: .85rem; letter-spacing: .04em; color: var(--brass-2, #b35a00); text-decoration: none; white-space: nowrap; }
.ewm-name:hover { text-decoration: underline; }
.ewm-row input { flex: 1; min-width: 0; font: .95rem var(--f-latin, Georgia, serif); padding: 4px 9px; border: 2px solid #e3c88e; border-radius: 9px; background: #fff; color: #2b2418; }
.ewm-row input:focus { outline: none; border-color: var(--brass, #d8a84a); }
.ewm-go { flex: none; font-size: 1rem; border: 0; border-radius: 9px; background: #f2a93b; padding: 3px 10px; cursor: pointer; box-shadow: 0 2px 0 #d0851e; }
.ewm-go:hover { background: #ffbf55; }
.ewm-busy .ewm-go { opacity: .5; }
.ewm-out[hidden] { display: none; }
.ewm-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 4px; font-size: .8rem; }
.ewm-foot a { color: var(--brass-2, #b35a00); }
.ewm-x { border: 0; background: none; color: #6b604c; cursor: pointer; font-size: .8rem; }
.fx-look.ewm-open { box-shadow: 0 8px 24px rgba(120, 90, 30, .22); }
html.ek-nox .ewm-row input { background: #1e1a12; color: #ece6d6; border-color: #5a4a2a; }
`;
document.head.appendChild(css);

/* famous.js makes the Word Lookup box when the page loads: wait for it */
let tries = 0;
(function wait() {
  const look = document.querySelector('.fx-look');
  if (look) mount(look); else if (tries++ < 50) setTimeout(wait, 100);
})();
})();
