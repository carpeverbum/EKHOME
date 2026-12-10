/* =====================================================================
   PONTES / ΓΕΦΥΡΑΙ: bridges from Latin and Greek to the other school
   subjects. One engine for both sites; the words are in
   shared/pontes-latin.js and shared/pontes-greek.js (load one of them
   first, as window.PONTES_DATA), and the page sets window.PONTES_PAGE.

   A round is 10 questions from one subject (or from all of them), mixing
   nine kinds of activity:
     build   Word builder: put tiles together to make the word for a definition
     type    Type the word: from a definition and its root
     sort    Sort the words: put words into the right root's box
     split   Split the word: cut a word into its parts
     match   Match up: roots to meanings (or chemical symbols to elements)
     meaning What does the root mean?
     define  Use your Latin/Greek: which definition fits the word?
     odd     False friend: which word looks related but is not?
     order   Put them in order (metric prefixes, dynamics, polygons...)
   The wrong options always come from the same subject, so that they are
   believable, and none of them repeats a part of the right answer.
   ===================================================================== */
(function (root) {
'use strict';
const D = root.PONTES_DATA, P = root.PONTES_PAGE || { title: 'Pontes', sub: 'bridges to your other subjects' };
if (!D) return;
const LANG = D.lang, GREEK = LANG === 'Greek';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const strip = s => String(s).replace(/<[^>]+>/g, '');

const LEVELS = [
  { lv: 1, name: 'Years 5–6', sub: 'Everyday words and the basics' },
  { lv: 2, name: 'Years 7–8', sub: 'More subject terms, up to Common Entrance' },
  { lv: 3, name: 'Scholarship', sub: 'Every word, the trickiest roots' },
];
const ROUND = 10;
const KEY = 'pontes-' + LANG;
let store = {}; try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
if (![1, 2, 3].includes(store.lv)) store.lv = 1;
store.best = store.best || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

/* ---------------- the words ---------------- */
const SUBJ = D.subjects.map(s => {
  const terms = new Map();
  const roots = s.roots.map(([lv, r, m, ...ts]) => {
    const R = { lv, r, m, terms: [], subj: s.id };
    ts.forEach(str => {
      const [p, def, note] = str.split('#');
      const parts = p.split('|'), word = parts.join(''), k = word.toLowerCase();
      let T = terms.get(k);
      if (!T) { T = { word, parts, def, note: note || '', roots: [], lv }; terms.set(k, T); }
      else { T.lv = Math.min(T.lv, lv); if (note && !T.note) T.note = note; }
      T.roots.push(R); R.terms.push(T);
    });
    return R;
  });
  return Object.assign({}, s, { roots, terms: [...terms.values()], odd: s.odd || [], order: s.order || [], pairs: s.pairs || [] });
});
const BY_ID = Object.fromEntries(SUBJ.map(s => [s.id, s]));

const rootHTML = R => `${LANG} <span class="lat">${esc(R.r)}</span>, “${esc(R.m)}”`;
const rootText = R => `${LANG} ${R.r}, “${R.m}”`;
function explainHTML(T) {
  const parts = T.parts.length > 1 ? ` <span class="pn-parts">(${T.parts.map(esc).join(' + ')})</span>` : '';
  const from = T.roots.map(rootHTML).join(' and ');
  return `<b>${esc(T.word)}</b>${parts}: ${esc(T.def)}. From ${from}.${T.note ? ' ' + esc(T.note) : ''}`;
}
const explainText = T => `${T.word}: ${T.def}. From ${T.roots.map(rootText).join(' and ')}.${T.note ? ' ' + T.note : ''}`;

/* typed answers: forgiving about capitals, spaces, hyphens and British/American spelling */
const canon = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '')
  .replace(/iz(e|a|i)/g, 'is$1').replace(/yz(e|i)/g, 'ys$1').replace(/our/g, 'or').replace(/ae|oe/g, 'e').replace(/amme$/, 'am').replace(/er$/, 're');

/* ---------------- the question makers ---------------- */
/* each returns null if it cannot make a question here, or
   { kind, ask, html, mount(el, done) }; done(ok, given, answer, explain) */
const KINDS = {
  build: { icon: '🧩', name: 'Word builder' },
  type: { icon: '⌨️', name: 'Type the word' },
  sort: { icon: '🗂️', name: 'Sort the words' },
  split: { icon: '✂️', name: 'Split the word' },
  match: { icon: '🔗', name: 'Match up' },
  meaning: { icon: '❓', name: 'What does the root mean?' },
  define: { icon: '🔍', name: `Use your ${LANG}` },
  odd: { icon: '🕵️', name: 'False friend' },
  order: { icon: '🔢', name: 'Put them in order' },
};
const WEIGHT = { build: 3, type: 2, sort: 2, split: 2, match: 2, meaning: 1, define: 2, odd: 1, order: 1 };

function termsAt(S, L, used) {
  const all = S.terms.filter(T => T.lv <= L);
  const fresh = all.filter(T => !used.has(T.word));
  return fresh.length ? fresh : all;
}
const rootsAt = (S, L) => S.roots.filter(R => R.lv <= L);
const clueHTML = (T, L) => `<p class="pn-clue">Clue: it comes from ${T.roots.filter(R => R.lv <= Math.max(L, 2)).map(L === 3 ? (R => `${LANG} <span class="lat">${esc(R.r)}</span>`) : rootHTML).join(' and ') || T.roots.map(rootHTML).join(' and ')}.</p>`;

const MAKE = {
  build(S, L, used) {
    const pool = termsAt(S, L, used).filter(T => T.parts.length > 1);
    if (!pool.length) return null;
    const T = pick(pool), right = T.parts.map(p => p.toLowerCase());
    /* decoys: parts of other words in this subject, from the same place in the word where possible */
    const others = S.terms.filter(x => x !== T && x.parts.length > 1);
    const decoys = [];
    const add = p => { p = p.toLowerCase(); if (!right.includes(p) && !decoys.includes(p)) decoys.push(p); };
    shuffle(others).forEach(x => { if (decoys.length < 2) add(x.parts[0]); });
    shuffle(others).forEach(x => { if (decoys.length < 4) add(x.parts[x.parts.length - 1]); });
    if (decoys.length < 3) shuffle(SUBJ.flatMap(s => s.terms)).forEach(x => { if (x.parts.length > 1 && decoys.length < 4) add(pick(x.parts)); });
    const tiles = shuffle(right.concat(decoys.slice(0, L === 1 ? 3 : 4)));
    return { kind: 'build', T, ask: `Build the word that means: ${T.def}`,
      html: `<p class="pn-q">Build the word that means</p><div class="pn-def">${esc(T.def)}</div>${clueHTML(T, L)}
        <div class="pn-slots" id="slots" aria-live="polite"></div><div class="pn-bank" id="bank">${tiles.map((t, i) => `<button type="button" class="pn-tile lat" data-i="${i}">${esc(t)}</button>`).join('')}</div>
        <div class="row pn-act"><button class="btn primary big" id="chk" disabled>Check</button><button class="btn" id="clr">Clear</button></div>`,
      mount(el, done) {
        const chosen = [];
        const draw = () => {
          $('slots').innerHTML = chosen.length ? chosen.map((i, k) => `<button type="button" class="pn-tile lat on" data-k="${k}" title="Take this tile back">${esc(tiles[i])}</button>`).join('<span class="pn-plus">+</span>') : '<span class="pn-empty">Click the tiles in order to build the word</span>';
          el.querySelectorAll('#bank .pn-tile').forEach(b => { b.disabled = chosen.includes(+b.dataset.i); });
          $('chk').disabled = !chosen.length;
        };
        $('bank').onclick = e => { const b = e.target.closest('.pn-tile'); if (!b || b.disabled) return; chosen.push(+b.dataset.i); draw(); };
        $('slots').onclick = e => { const b = e.target.closest('.pn-tile'); if (!b || $('chk').hidden) return; chosen.splice(+b.dataset.k, 1); draw(); };
        $('clr').onclick = () => { chosen.length = 0; draw(); };
        $('chk').onclick = () => {
          const given = chosen.map(i => tiles[i]).join('');
          const ok = given === T.word.toLowerCase();
          $('chk').hidden = $('clr').hidden = true;
          el.querySelectorAll('.pn-tile').forEach(b => { b.disabled = true; });
          $('slots').classList.add(ok ? 'good' : 'bad');
          done(ok, given, T.word, T);
        };
        draw();
      } };
  },

  type(S, L, used) {
    const pool = termsAt(S, L, used);
    if (!pool.length) return null;
    const T = pick(pool);
    return { kind: 'type', T, ask: `Type the word that means: ${T.def}`,
      html: `<p class="pn-q">Type the English word that means</p><div class="pn-def">${esc(T.def)}</div>${clueHTML(T, L)}
        <form id="tf" class="pn-type" autocomplete="off"><input class="typein" id="tin" type="text" spellcheck="false" autocapitalize="off" aria-label="Your answer"></form>
        <p class="pn-hint" id="hint"></p>
        <div class="row pn-act"><button class="btn primary big" id="chk">Check</button><button class="btn" id="hb">Hint</button></div>`,
      mount(el, done) {
        const inp = $('tin'); inp.focus();
        $('hb').onclick = () => { const w = T.word; $('hint').textContent = `It has ${w.length} letters and begins with “${w[0].toUpperCase()}”: ${w[0].toUpperCase()} ${'_ '.repeat(w.length - 1).trim()}`; inp.focus(); };
        const check = () => {
          const v = inp.value.trim(); if (!v) { inp.focus(); return; }
          const ok = canon(v) === canon(T.word);
          inp.disabled = true; inp.classList.add(ok ? 'ok' : 'no');
          $('chk').hidden = $('hb').hidden = true;
          done(ok, v, T.word, T);
        };
        $('tf').onsubmit = e => { e.preventDefault(); check(); };
        $('chk').onclick = check;
      } };
  },

  sort(S, L, used) {
    const roots = rootsAt(S, L).filter(R => R.terms.filter(T => T.lv <= L).length >= 2);
    const k = L === 1 ? 2 : 3;
    for (let tries = 0; tries < 40; tries++) {
      const pickd = shuffle(roots).slice(0, roots.length >= k ? k : 2);
      if (pickd.length < 2) return null;
      if (new Set(pickd.map(R => R.m)).size < pickd.length) continue;
      const bins = pickd.map(R => ({ R, words: shuffle(R.terms.filter(T => T.lv <= L && T.roots.every(x => x === R || !pickd.includes(x)))).slice(0, 3) }));
      if (bins.some(b => b.words.length < 2)) continue;
      const chips = shuffle(bins.flatMap((b, bi) => b.words.map(T => ({ T, bi }))));
      const label = b => L === 1 ? rootHTML(b.R) : `“${esc(b.R.m)}”`;
      return { kind: 'sort', T: chips[0].T, ask: `Sort the words by their ${LANG} root: ${bins.map(b => rootText(b.R)).join('; ')}`,
        html: `<p class="pn-q">Sort these words by the ${LANG} word they come from${L === 1 ? '' : '. The boxes show what the root means'}.</p>
          <p class="pn-how">Click a word, then click its box. You can also drag the words.</p>
          <div class="pn-tray" id="tray" data-bin="-1">${chips.map((c, i) => `<button type="button" class="pn-chip" draggable="true" data-i="${i}">${esc(c.T.word)}</button>`).join('')}</div>
          <div class="pn-bins">${bins.map((b, bi) => `<div class="pn-bin" data-bin="${bi}" tabindex="0" role="button" aria-label="Box ${bi + 1}: ${esc(strip(label(b)))}"><div class="pn-binh">${label(b)}</div><div class="pn-binw"></div></div>`).join('')}</div>
          <div class="row pn-act"><button class="btn primary big" id="chk" disabled>Check</button></div>`,
        mount(el, done) {
          let sel = null;
          const place = (chip, zone) => { (zone.classList.contains('pn-bin') ? zone.querySelector('.pn-binw') : zone).appendChild(chip); chip.classList.remove('sel'); sel = null; $('chk').disabled = !!$('tray').querySelector('.pn-chip'); };
          el.addEventListener('click', e => {
            if ($('chk').hidden) return;
            const c = e.target.closest('.pn-chip');
            if (c) { if (sel === c) { c.classList.remove('sel'); sel = null; } else { if (sel) sel.classList.remove('sel'); sel = c; c.classList.add('sel'); } return; }
            const z = e.target.closest('.pn-bin, #tray'); if (z && sel) place(sel, z);
          });
          el.addEventListener('keydown', e => { const z = e.target.closest('.pn-bin'); if (z && sel && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); place(sel, z); } });
          el.addEventListener('dragstart', e => { const c = e.target.closest('.pn-chip'); if (c) { sel = c; e.dataTransfer.setData('text/plain', c.dataset.i); } });
          el.querySelectorAll('.pn-bin, #tray').forEach(z => { z.addEventListener('dragover', e => { e.preventDefault(); z.classList.add('over'); }); z.addEventListener('dragleave', () => z.classList.remove('over')); z.addEventListener('drop', e => { e.preventDefault(); z.classList.remove('over'); const c = el.querySelector(`.pn-chip[data-i="${e.dataTransfer.getData('text/plain')}"]`); if (c && !$('chk').hidden) place(c, z); }); });
          $('chk').onclick = () => {
            let ok = true; const given = [];
            el.querySelectorAll('.pn-bin').forEach(z => z.querySelectorAll('.pn-chip').forEach(c => {
              const ch = chips[+c.dataset.i], right = ch.bi === +z.dataset.bin;
              c.classList.add(right ? 'right' : 'wrong'); c.disabled = true; if (!right) { ok = false; given.push(`${ch.T.word} → ${strip(label(bins[+z.dataset.bin]))}`); }
              if (!right) c.title = `Belongs with ${strip(label(bins[ch.bi]))}`;
            }));
            $('chk').hidden = true;
            const ans = bins.map(b => `${b.R.r}: ${b.words.map(T => T.word).join(', ')}`).join('; ');
            done(ok, given.join('; ') || 'all right', ans, { html: bins.map(b => `${rootHTML(b.R)}: <b>${b.words.map(T => esc(T.word)).join(', ')}</b>`).join('<br>'), text: ans });
          };
        } };
    }
    return null;
  },

  split(S, L, used) {
    const pool = termsAt(S, L, used).filter(T => T.parts.length > 1 && T.word.length >= 6);
    if (!pool.length) return null;
    const T = pick(pool), w = T.word, cuts = new Set(); let n = 0;
    T.parts.slice(0, -1).forEach(p => { n += p.length; cuts.add(n); });
    const need = T.parts.length - 1;
    return { kind: 'split', T, ask: `Split ${w} into its ${T.parts.length} parts`,
      html: `<p class="pn-q">Split this word into its <b>${T.parts.length}</b> parts. Click between the letters to cut.</p>
        <div class="pn-word lat" id="sw">${[...w].map((ch, i) => (i ? `<button type="button" class="pn-gap" data-c="${i}" aria-label="Cut before letter ${i + 1}" aria-pressed="false"></button>` : '') + `<span class="pn-let">${esc(ch)}</span>`).join('')}</div>
        <p class="pn-how" id="cn">Cuts: 0 of ${need}</p>
        <div class="row pn-act"><button class="btn primary big" id="chk" disabled>Check</button></div>`,
      mount(el, done) {
        const mine = new Set();
        $('sw').onclick = e => {
          const g = e.target.closest('.pn-gap'); if (!g || $('chk').hidden) return;
          const c = +g.dataset.c;
          if (mine.has(c)) mine.delete(c); else if (mine.size < need) mine.add(c); else return;
          g.classList.toggle('cut', mine.has(c)); g.setAttribute('aria-pressed', String(mine.has(c)));
          $('cn').textContent = `Cuts: ${mine.size} of ${need}`; $('chk').disabled = mine.size !== need;
        };
        $('chk').onclick = () => {
          const ok = [...mine].every(c => cuts.has(c));
          $('chk').hidden = true;
          el.querySelectorAll('.pn-gap').forEach(g => { const c = +g.dataset.c; g.disabled = true; if (cuts.has(c)) g.classList.add('right'); else if (mine.has(c)) g.classList.add('wrong'); });
          const given = [...w].map((ch, i) => (mine.has(i) ? ' | ' : '') + ch).join('');
          done(ok, given, T.parts.join(' | '), T);
        };
      } };
  },

  match(S, L, used, st) {
    const sets = S.pairs.filter(p => p[0] <= L && !st.pairs.has(p));
    if (sets.length && Math.random() < .6) {
      const set = pick(sets); st.pairs.add(set);
      const pairs = shuffle(set[2]).slice(0, L === 1 ? 4 : 5);
      return matchQ(set[1], pairs.map(([a, b]) => [esc(a), esc(b)]), set[3]);
    }
    const seen = new Set();
    const roots = shuffle(rootsAt(S, L)).filter(R => { if (seen.has(R.m) || seen.has(R.r)) return false; seen.add(R.m); seen.add(R.r); return true; });
    const n = L === 1 ? 4 : 5;
    if (roots.length < 4) return null;
    const pr = roots.slice(0, n);
    return matchQ(`Match each ${LANG} word to its meaning.`, pr.map(R => [`<span class="lat">${esc(R.r)}</span>`, esc(R.m)]), '');
  },

  meaning(S, L, used) {
    const roots = rootsAt(S, L).filter(R => R.terms.some(T => T.lv <= L));
    if (!roots.length) return null;
    const fresh = roots.filter(R => !R.terms.some(T => used.has(T.word)));
    const R = pick(fresh.length ? fresh : roots), T = pick(R.terms.filter(x => x.lv <= L));
    const wrong = shuffle(S.roots.filter(x => x.m !== R.m && !T.roots.includes(x))).map(x => x.m).filter((m, i, a) => a.indexOf(m) === i).slice(0, 3);
    if (wrong.length < 3) return null;
    return optQ('meaning', T, `In ${S.name}, <b>${esc(T.word)}</b> comes from ${LANG} <span class="lat">${esc(R.r)}</span>. What does <span class="lat">${esc(R.r)}</span> mean?`,
      `What does ${LANG} ${R.r} mean? (in ${T.word})`, R.m, wrong, T);
  },

  define(S, L, used) {
    const pool = termsAt(S, L, used);
    if (!pool.length) return null;
    const T = pick(pool);
    const wrong = shuffle(S.terms.filter(x => x !== T && x.def !== T.def && !x.roots.some(R => T.roots.includes(R)))).map(x => x.def).slice(0, 3);
    if (wrong.length < 3) return null;
    const clue = L === 1 ? `<p class="pn-clue">Clue: it comes from ${T.roots.map(rootHTML).join(' and ')}.</p>` : `<p class="pn-clue">It comes from ${T.roots.map(R => `${LANG} <span class="lat">${esc(R.r)}</span>`).join(' and ')}.</p>`;
    return optQ('define', T, `Use your ${LANG}: what does <b>${esc(T.word)}</b> mean?${clue}`, `What does ${T.word} mean?`, T.def, wrong, T, true);
  },

  odd(S, L, used, st) {
    const items = S.odd.filter(o => o[0] <= L && !st.odd.has(o));
    if (!items.length) return null;
    const o = pick(items); st.odd.add(o);
    return optQ('odd', null, esc(o[1]), o[1], o[2], o[3], { html: esc(o[4]), text: o[4] });
  },

  order(S, L, used, st) {
    const items = S.order.filter(o => o[0] <= L && !st.order.has(o));
    if (!items.length) return null;
    const o = pick(items); st.order.add(o);
    const right = o[2]; let mix; do { mix = shuffle(right); } while (mix.join() === right.join());
    return { kind: 'order', ask: o[1],
      html: `<p class="pn-q">${esc(o[1])}</p><p class="pn-how">Click them in order. Click one in your list to take it back.</p>
        <ol class="pn-seq" id="seq"></ol><div class="pn-bank" id="bank">${mix.map((t, i) => `<button type="button" class="pn-tile" data-i="${i}">${esc(t)}</button>`).join('')}</div>
        <div class="row pn-act"><button class="btn primary big" id="chk" disabled>Check</button></div>`,
      mount(el, done) {
        const chosen = [];
        const draw = () => {
          $('seq').innerHTML = chosen.map((i, k) => `<li><button type="button" class="pn-tile on" data-k="${k}">${esc(mix[i])}</button></li>`).join('');
          el.querySelectorAll('#bank .pn-tile').forEach(b => { b.disabled = chosen.includes(+b.dataset.i); });
          $('chk').disabled = chosen.length !== mix.length;
        };
        $('bank').onclick = e => { const b = e.target.closest('.pn-tile'); if (!b || b.disabled) return; chosen.push(+b.dataset.i); draw(); };
        $('seq').onclick = e => { const b = e.target.closest('.pn-tile'); if (!b || $('chk').hidden) return; chosen.splice(+b.dataset.k, 1); draw(); };
        $('chk').onclick = () => {
          const given = chosen.map(i => mix[i]);
          const ok = given.join() === right.join();
          $('chk').hidden = true;
          el.querySelectorAll('#seq .pn-tile').forEach((b, k) => { b.disabled = true; b.classList.add(given[k] === right[k] ? 'right' : 'wrong'); });
          el.querySelectorAll('#bank .pn-tile').forEach(b => { b.disabled = true; });
          done(ok, given.join(', '), right.join(', '), { html: esc(o[3]), text: `${right.join(', ')}. ${o[3]}` });
        };
        draw();
      } };
  },
};

function matchQ(ask, pairs, explain) {
  const left = shuffle(pairs.map((p, i) => i)), rightSide = shuffle(pairs.map((p, i) => i));
  return { kind: 'match', ask: strip(ask),
    html: `<p class="pn-q">${ask}</p><p class="pn-how">Click one on the left, then its partner on the right.</p>
      <div class="pn-match"><div class="pn-mcol" id="ml">${left.map(i => `<button type="button" class="pn-m" data-i="${i}">${pairs[i][0]}</button>`).join('')}</div>
      <div class="pn-mcol" id="mr">${rightSide.map(i => `<button type="button" class="pn-m" data-i="${i}">${pairs[i][1]}</button>`).join('')}</div></div>
      <p class="pn-how" id="mm"></p>`,
    mount(el, done) {
      let sel = null, slips = 0, left = pairs.length;
      const clear = () => el.querySelectorAll('.pn-m.sel').forEach(b => b.classList.remove('sel'));
      el.querySelector('.pn-match').onclick = e => {
        const b = e.target.closest('.pn-m'); if (!b || b.disabled) return;
        const side = b.parentNode.id;
        if (!sel || sel.parentNode.id === side) { clear(); sel = b; b.classList.add('sel'); return; }
        if (sel.dataset.i === b.dataset.i) {
          [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; });
          sel = null; left--;
          if (!left) { $('mm').textContent = slips ? `All matched, with ${slips} slip${slips > 1 ? 's' : ''}.` : 'All matched first time!'; done(slips === 0, slips ? `${slips} wrong pairing${slips > 1 ? 's' : ''}` : 'all right', pairs.map(p => strip(p[0]) + ' = ' + strip(p[1])).join('; '), { html: explain ? esc(explain) : '', text: explain }); }
        } else {
          slips++; const a = sel; sel = null;
          [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('wrong'); });
          setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong')), 600);
          $('mm').textContent = `Not a pair. Slips so far: ${slips}`;
        }
      };
    } };
}

function optQ(kind, T, promptHTML, ask, right, wrong, info, long) {
  const opts = shuffle([right].concat(wrong));
  return { kind, T, ask,
    html: `<p class="pn-q pn-big">${promptHTML}</p><div class="opts${long ? ' long' : ''}">${opts.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>`,
    mount(el, done) {
      const btns = [...el.querySelectorAll('.opt')];
      const go = b => {
        const given = opts[+b.dataset.i], ok = given === right;
        btns.forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
        document.removeEventListener('keydown', key);
        done(ok, given, right, info, opts);
      };
      const key = e => { const n = +e.key; if (n >= 1 && n <= btns.length && !btns[0].disabled && !/INPUT|TEXTAREA/.test((e.target.tagName || ''))) go(btns[n - 1]); };
      document.addEventListener('keydown', key);
      el.querySelector('.opts').onclick = e => { const b = e.target.closest('.opt'); if (b && !b.disabled) go(b); };
    } };
}

/* ---------------- a round ---------------- */
let G = null;
function makeRound(subjId, L) {
  const subjects = subjId === 'all' ? SUBJ : [BY_ID[subjId]];
  const st = { odd: new Set(), order: new Set(), pairs: new Set() }, used = new Set(), qs = [];
  const count = {}; let last = '';
  for (let tries = 0; qs.length < ROUND && tries < 400; tries++) {
    const S = pick(subjects);
    const bag = [];
    Object.keys(WEIGHT).forEach(k => { if (k !== last && (count[k] || 0) < (k === 'odd' || k === 'order' ? 2 : 3)) for (let w = 0; w < WEIGHT[k]; w++) bag.push(k); });
    const k = pick(bag);
    const q = MAKE[k](S, L, used, st);
    if (!q) continue;
    q.S = S; qs.push(q); count[k] = (count[k] || 0) + 1; last = k;
    if (q.T) used.add(q.T.word);
  }
  return qs;
}

function start(subjId) {
  G = { subj: subjId, L: store.lv, qs: makeRound(subjId, store.lv), i: 0, score: 0, wrong: [] };
  ask();
}
function subjLabel(id) { return id === 'all' ? 'All subjects' : BY_ID[id].name; }

function ask() {
  const q = G.qs[G.i];
  if (!q) return finish();
  root.UI && UI.topbar(P.title, `${subjLabel(G.subj)} · ${LEVELS[G.L - 1].name}`);
  const K = KINDS[q.kind];
  const app = $('app');
  app.innerHTML = `<section class="panel pn-panel"><div class="qmeta"><span>Question ${G.i + 1} of ${G.qs.length}</span><span id="sc">Score ${G.score}</span></div>
    <div class="qbar"><div style="width:${G.i / G.qs.length * 100}%"></div></div>
    <div class="pn-kind"><span aria-hidden="true">${K.icon}</span> ${esc(K.name)}${G.subj === 'all' ? ` <span class="pn-subj">${q.S.icon} ${esc(q.S.name)}</span>` : ''}</div>
    <div class="pn-body" id="qb">${q.html}</div>
    <div class="feedback pn-fb" id="fb" aria-live="polite"></div>
    <div class="row pn-next" id="nx"></div></section>`;
  q.mount($('qb'), (ok, given, answer, info) => {
    if (ok) G.score++;
    $('sc').textContent = `Score ${G.score}`;
    const ex = info && info.word ? { html: explainHTML(info), text: explainText(info) } : info || { html: '', text: '' };
    if (!ok) G.wrong.push(ex.html || esc(answer));
    $('fb').className = 'feedback pn-fb ' + (ok ? 'good' : 'bad');
    $('fb').innerHTML = `<p class="pn-verdict">${ok ? pick(['✓ Optime!', '✓ Bene!', '✓ Euge!', '✓ Well done!']) : `✗ Not quite. The answer is <b>${esc(answer)}</b>.`}</p>${ex.html ? `<p class="pn-ex">${ex.html}</p>` : ''}`;
    if (root.Progress && Progress.record) try { Progress.record({ ok, prompt: q.ask, answer, given, ask: KINDS[q.kind].name, topic: 'pontes', topicLabel: `${P.title}: ${q.S.name}`, explain: ex.text, lat: false }); } catch (e) {}
    $('nx').innerHTML = `<button class="btn primary big" id="next">${G.i + 1 < G.qs.length ? 'Next' : 'Finish'}</button>`;
    $('next').focus({ preventScroll: true });
    $('next').onclick = () => { G.i++; ask(); window.scrollTo(0, 0); };
  });
}

function finish() {
  const key = G.subj + '-' + G.L, prev = store.best[key] || 0, n = G.qs.length;
  if (G.score > prev) { store.best[key] = G.score; save(); }
  const msg = G.score === n ? 'Perfect! You are a true pontifex, a bridge-builder.' : G.score >= n * .7 ? 'Excellent work.' : G.score >= n * .4 ? 'Good effort. Have another go to beat your score.' : 'Keep going: every word you learn builds another bridge.';
  $('app').innerHTML = `<section class="panel result"><h2>Finis!</h2><div class="score">${G.score} / ${n}</div><p>${msg}${G.score > prev && prev ? ` That beats your best of ${prev}.` : ''}</p>
    ${G.wrong.length ? `<div class="review pn-review"><h3>Worth remembering</h3><ul>${G.wrong.map(h => `<li>${h}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="home">Choose another subject</button></div></section>`;
  if (G.score >= n * .8 && root.UI && UI.confetti) UI.confetti();
  $('again').onclick = () => start(G.subj);
  $('home').onclick = hub;
}

/* ---------------- the hub ---------------- */
const BRIDGE = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 26h56v6H4z" fill="#fff3d6"/><path d="M8 32v20h8V44a8 8 0 0 1 16 0v8h0V44a8 8 0 0 1 16 0v8h8V32" fill="#f3dcb4"/><path d="M2 54h60" stroke="#2f7fc1"/><path d="M6 58q4-2 8 0t8 0 8 0 8 0 8 0 8 0 8 0" stroke="#2f7fc1" stroke-width="1.6"/><path d="M10 26v-4M20 26v-4M30 26v-4M40 26v-4M50 26v-4" stroke-width="1.8"/></svg>';
function hub() {
  root.UI && UI.topbar(P.title, P.sub);
  const L = store.lv;
  const count = S => S.terms.filter(T => T.lv <= L).length;
  const best = id => store.best[id + '-' + L];
  const card = (id, icon, name, la, n) => `<button type="button" class="pn-card" data-s="${id}"><span class="pn-ci" aria-hidden="true">${icon}</span><h3>${esc(name)}</h3><span class="pn-la lat">${esc(la)}</span><span class="pn-n">${n} words</span>${best(id) != null ? `<span class="pn-best">Best: ${best(id)} / ${ROUND}</span>` : ''}</button>`;
  $('app').innerHTML = `<section class="panel pn-intro"><span class="pn-seal">${BRIDGE}</span><div><h2>${esc(P.title)} <span>${esc(P.sub)}</span></h2>
      <p>${P.intro}</p></div></section>
    <section class="panel"><div class="label">Your level</div>
      <div class="pn-levels" id="lv">${LEVELS.map(x => `<button type="button" class="pn-level" data-lv="${x.lv}" aria-pressed="${x.lv === L}"><b>${x.name}</b><small>${x.sub}</small></button>`).join('')}</div></section>
    <section class="panel"><div class="label">Choose a subject</div>
      <div class="pn-grid">${SUBJ.map(S => card(S.id, S.icon, S.name, S.la, count(S))).join('')}${card('all', '🌉', 'All subjects', GREEK ? 'πάντα' : 'omnia', SUBJ.reduce((a, S) => a + count(S), 0))}</div>
      <p class="pn-how">Each round has ${ROUND} questions: building words from tiles, splitting words, sorting, matching, typing, spotting false friends and putting things in order. <a href="#" id="wl">See all the words for your level</a>, for revision or to print.</p></section>`;
  $('lv').onclick = e => { const b = e.target.closest('.pn-level'); if (!b) return; store.lv = +b.dataset.lv; save(); hub(); };
  $('app').querySelector('.pn-grid').onclick = e => { const b = e.target.closest('.pn-card'); if (b) start(b.dataset.s); };
  $('wl').onclick = e => { e.preventDefault(); wordList(); };
}

function wordList() {
  const L = store.lv;
  root.UI && UI.topbar(P.title, `Word lists · ${LEVELS[L - 1].name}`);
  $('app').innerHTML = `<section class="panel pn-list"><div class="row" style="justify-content:space-between"><h2>${LANG} in other subjects <span>${LEVELS[L - 1].name}</span></h2>
      <div class="row"><button class="btn" id="pr">Print</button><button class="btn" id="bk">Back</button></div></div>
      ${SUBJ.map(S => {
        const rs = rootsAt(S, L).filter(R => R.terms.some(T => T.lv <= L));
        return `<h3>${S.icon} ${esc(S.name)} <span class="lat">${esc(S.la)}</span></h3><table class="pn-table"><thead><tr><th>${LANG}</th><th>Meaning</th><th>English words</th></tr></thead><tbody>
          ${rs.map(R => `<tr><td class="lat">${esc(R.r)}</td><td>${esc(R.m)}</td><td>${R.terms.filter(T => T.lv <= L).map(T => `<b>${esc(T.word)}</b>: ${esc(T.def)}`).join('<br>')}</td></tr>`).join('')}</tbody></table>`;
      }).join('')}</section>`;
  $('pr').onclick = () => window.print();
  $('bk').onclick = hub;
}

/* ---------------- styles ---------------- */
const CSS = `
.pn-intro { display: flex; gap: 18px; align-items: center; }
.pn-intro p { margin: 0; }
.pn-seal { flex: none; width: 84px; height: 84px; color: #8a5a14; } .pn-seal svg { width: 100%; height: 100%; }
.pn-levels { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; margin-top: 8px; }
.pn-level { text-align: left; border: 2px solid var(--line); background: var(--ink-3); border-radius: 12px; padding: 10px 14px; cursor: pointer; }
.pn-level b { display: block; font-family: var(--f-display); letter-spacing: .03em; } .pn-level small { color: var(--muted); display: block; line-height: 1.3; }
.pn-level[aria-pressed="true"] { border-color: var(--brass); background: linear-gradient(180deg, #fff, #ffefc9); box-shadow: 0 3px 0 #e2c27c; }
.pn-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(165px, 1fr)); gap: 14px; margin-top: 10px; }
.pn-card { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 14px 10px 12px; border-radius: 14px; border: 2px solid #e2cc9c; background: linear-gradient(180deg, #fffdf7, #f8edd5); box-shadow: 0 4px 0 #d9bf87; cursor: pointer; transition: transform .12s; }
.pn-card:hover, .pn-card:focus-visible { transform: translateY(-3px); border-color: var(--brass); outline: none; }
.pn-card .pn-ci { font-size: 2.1rem; line-height: 1.1; }
.pn-card h3 { margin: 4px 0 0; font-family: var(--f-display); font-size: 1.05rem; color: var(--brass-2); }
.pn-card .pn-la { font-style: italic; color: var(--muted); }
.pn-card .pn-n, .pn-card .pn-best { font-size: .8rem; color: var(--muted); } .pn-card .pn-best { color: var(--good); font-weight: 700; }
.pn-how { color: var(--muted); font-size: .92rem; margin: 6px 0; text-align: center; }
.pn-panel { text-align: center; }
.qmeta { display: flex; justify-content: space-between; color: var(--muted); font-size: .95rem; margin-bottom: 8px; }
.qbar { height: 10px; background: var(--ink-3); border-radius: 99px; overflow: hidden; margin-bottom: 14px; }
.qbar > div { height: 100%; background: linear-gradient(90deg, #ffd56f, #f2a93b); transition: width .3s; }
.pn-kind { display: inline-block; font-family: var(--f-display); letter-spacing: .04em; color: var(--brass-2); border: 1px solid var(--line); background: #fffaf0; border-radius: 999px; padding: 3px 14px; margin-bottom: 8px; }
.pn-subj { font-family: var(--f-body); letter-spacing: 0; color: var(--muted); font-size: .9rem; margin-left: 6px; }
.pn-q { font-size: 1.15rem; margin: 6px 0; } .pn-q.pn-big { font-size: 1.3rem; }
.pn-q .pn-clue { font-size: 1rem; }
.pn-def { display: inline-block; font-size: 1.35rem; padding: 8px 22px; margin: 4px auto 6px; background: linear-gradient(180deg, #fffaf0, #f6e8c8); border: 2px solid #e5cf9f; border-radius: 10px; max-width: 34em; }
.pn-clue { color: var(--blue); margin: 4px 0 10px; }
.pn-slots { min-height: 58px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px; margin: 10px auto; padding: 8px; border: 2px dashed var(--line); border-radius: 12px; max-width: 560px; }
.pn-slots.good { border: 2px solid var(--good); } .pn-slots.bad { border: 2px solid var(--bad); }
.pn-empty { color: var(--muted); font-size: .95rem; }
.pn-plus { color: var(--muted); font-weight: 700; }
.pn-bank { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 10px 0; }
.pn-tile { font-size: 1.25rem; padding: 8px 16px; border-radius: 10px; border: 2px solid #e2cc9c; background: linear-gradient(180deg, #fffdf7, #f8edd5); box-shadow: 0 3px 0 #d9bf87; cursor: pointer; color: var(--text); }
.pn-tile:hover:not(:disabled) { border-color: var(--brass); transform: translateY(-2px); }
.pn-tile:disabled { opacity: .35; cursor: default; box-shadow: none; }
.pn-tile.on { background: #fff6d8; border-color: var(--brass); }
.pn-tile.on:disabled { opacity: 1; }
.pn-tile.right { background: #dff3e3; border-color: var(--good); opacity: 1; } .pn-tile.wrong { background: #fbe0dc; border-color: var(--bad); opacity: 1; }
.pn-act { justify-content: center; margin-top: 10px; }
.pn-type .typein.ok { border-color: var(--good); box-shadow: 0 0 0 2px var(--good) inset; } .pn-type .typein.no { border-color: var(--bad); box-shadow: 0 0 0 2px var(--bad) inset; }
.pn-type .typein { font-family: var(--f-body); }
.pn-hint { color: var(--blue); min-height: 1.4em; margin: 6px 0 0; letter-spacing: .04em; }
.pn-tray { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; min-height: 52px; padding: 8px; margin: 8px 0 12px; border-radius: 12px; background: #fffaf0; border: 1px dashed var(--line); }
.pn-chip { font-size: 1.1rem; padding: 6px 14px; border-radius: 999px; border: 2px solid #b9d6ef; background: #eef7ff; cursor: grab; color: var(--text); }
.pn-chip.sel { border-color: var(--brass); background: #fff1c9; box-shadow: 0 0 0 3px rgba(242,169,59,.35); }
.pn-chip.right { background: #dff3e3; border-color: var(--good); } .pn-chip.wrong { background: #fbe0dc; border-color: var(--bad); text-decoration: line-through; }
.pn-bins { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.pn-bin { border: 2px solid #e2cc9c; border-radius: 14px; background: #fff; padding: 8px; min-height: 120px; cursor: pointer; }
.pn-bin.over, .pn-tray.over { border-color: var(--brass); background: #fff6e0; }
.pn-binh { font-weight: 700; color: var(--brass-2); border-bottom: 1px dashed var(--line); padding-bottom: 6px; margin-bottom: 8px; }
.pn-binw { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.pn-word { display: flex; flex-wrap: wrap; justify-content: center; align-items: stretch; font-size: 2.3rem; margin: 18px 0 8px; }
.pn-let { padding: 2px 1px; }
.pn-gap { width: 16px; margin: 0 -2px; border: 0; background: none; cursor: pointer; position: relative; padding: 0; }
.pn-gap::after { content: ''; position: absolute; left: 7px; top: 12%; bottom: 12%; width: 2px; background: transparent; border-radius: 2px; }
.pn-gap:hover::after { background: #e2cc9c; }
.pn-gap.cut::after { background: var(--brass-2); width: 4px; left: 6px; top: 0; bottom: 0; }
.pn-gap.right::after { background: var(--good); width: 4px; left: 6px; top: 0; bottom: 0; } .pn-gap.wrong::after { background: var(--bad); width: 4px; left: 6px; top: 0; bottom: 0; }
.pn-match { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 30px; max-width: 640px; margin: 10px auto; }
.pn-mcol { display: flex; flex-direction: column; gap: 10px; }
.pn-m { font-size: 1.1rem; padding: 10px 12px; border-radius: 10px; border: 2px solid #e2cc9c; background: linear-gradient(180deg, #fffdf7, #f8edd5); box-shadow: 0 3px 0 #d9bf87; cursor: pointer; color: var(--text); }
.pn-m.sel { border-color: var(--brass); background: #fff1c9; } .pn-m.right { background: #dff3e3; border-color: var(--good); box-shadow: none; } .pn-m.wrong { background: #fbe0dc; border-color: var(--bad); }
.pn-m:disabled { cursor: default; }
.pn-seq { list-style: decimal; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 0; margin: 10px auto; min-height: 20px; list-style-position: inside; font-weight: 700; color: var(--muted); }
.pn-seq li::marker { color: var(--brass-2); }
.pn-fb { text-align: center; } .pn-fb p { margin: 4px auto; max-width: 40em; } .pn-verdict { font-weight: 700; }
.pn-ex { color: var(--text); font-size: 1rem; background: #fffaf0; border: 1px solid var(--line); border-radius: 10px; padding: 8px 14px; }
.pn-parts { color: var(--muted); }
.pn-next { justify-content: center; margin-top: 8px; }
.pn-review { text-align: left; max-width: 44em; margin: 0 auto 14px; } .pn-review li { margin-bottom: 6px; }
.pn-list h3 { font-family: var(--f-display); color: var(--brass-2); margin: 22px 0 6px; } .pn-list h3 .lat { font-family: var(--f-latin); font-style: italic; color: var(--muted); font-size: .95rem; margin-left: 6px; }
.pn-table { width: 100%; border-collapse: collapse; font-size: .95rem; }
.pn-table th, .pn-table td { border: 1px solid var(--line); padding: 5px 8px; text-align: left; vertical-align: top; }
.pn-table th { background: var(--ink-3); } .pn-table td.lat { white-space: nowrap; font-weight: 700; }
@media (max-width: 600px) { .pn-word { font-size: 1.7rem; } .pn-match { gap: 10px; } .pn-m { font-size: .95rem; } .pn-intro { flex-direction: column; text-align: center; } }
@media print { .topbar, .pn-list .row .btn, body::after { display: none !important; } body { background: #fff; } .pn-table { font-size: .8rem; } .pn-list h3 { break-after: avoid; } .pn-table tr { break-inside: avoid; } }
`;
const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

root.Pontes = { SUBJ, makeRound, start, hub, canon };
hub();
})(window);
