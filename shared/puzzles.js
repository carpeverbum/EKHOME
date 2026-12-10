/* =====================================================================
   PUZZLES for the Advent calendars and the Twelve Days of Christmas.
   Puzzles.render(el, p, done) draws puzzle p in el and calls done(solved)
   when it is finished (solved, or the answer was shown after trying).
   Types (p.t):
     choice    a riddle, mystery, odd one out or sum: p.text (lines), p.q, p.options, p.answer
     anagram   unscramble p.word (letters without accents); p.clue
     snowman   guess the letters of p.word before the snowman melts; p.clue
     memory    turn over cards to match p.pairs ([[a, b], …])
     search    find p.words (capitals) in a grid of letters
     code      p.text explains the code, p.code is the message; type p.answer
     order     click p.items into the right order (p.items is the right order)
   Every type can have p.title, p.intro, p.help (a glossary line) and p.explain
   (shown when it is solved). p.shown: the answer as it should be written
   (with accents), for anagram, snowman and code.
   ===================================================================== */
(function (root) {
'use strict';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bare = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^a-zα-ω]/g, '');
const GREEKISH = s => /[Ͱ-Ͽἀ-῿]/.test(s);
const record = (p, ok) => { if (root.Progress) try { root.Progress.record({ ok, ask: p.title || 'Puzzle', prompt: p.q || p.clue || p.title || '', answer: p.shown || p.answer || p.word || 'solved', topic: 'feriae-puzzles', topicLabel: 'Christmas puzzles' }); } catch (e) {} };

function render(el, p, done) {
  addCSS();
  let tries = 0, over = false;
  const head = `${p.title ? `<h2>${esc(p.title)}</h2>` : ''}${p.intro ? `<p>${esc(p.intro)}</p>` : ''}`;
  const helpHTML = p.help ? `<details class="pz-help"><summary>Need help with the words?</summary><p>${esc(p.help)}</p></details>` : '';
  const finish = (ok, extra) => {
    if (over) return; over = true; record(p, ok);
    const f = el.querySelector('.pz-end');
    f.innerHTML = `<p class="feedback ${ok ? 'good' : ''}">${ok ? '🎉 Solved! ' : ''}${extra || ''}</p>${p.explain ? `<p class="pz-ex">${esc(p.explain)}</p>` : ''}<div class="row" style="justify-content:center"><button class="btn primary" id="pzGo">${ok ? 'Open the door ▶' : 'Carry on ▶'}</button></div>`;
    f.querySelector('#pzGo').onclick = () => done(ok);
    f.querySelector('#pzGo').focus();
    if (ok && root.UI) root.UI.confetti();
  };
  const giveUp = (answerText) => `<button class="btn sm" id="pzGive">Show me the answer</button>`;
  const bindGiveUp = (answerText) => { const g = el.querySelector('#pzGive'); if (g) g.onclick = () => finish(false, `The answer: <b>${esc(answerText)}</b>.`); };
  const lines = t => (Array.isArray(t) ? t : t ? [t] : []).map(l => `<p class="pz-line${GREEKISH(l) ? ' lat' : ''}">${esc(l)}</p>`).join('');

  if (p.t === 'choice') {
    el.innerHTML = `${head}${lines(p.text)}${p.q ? `<p class="pz-q">${esc(p.q)}</p>` : ''}${helpHTML}<div class="pz-opts">${p.options.map((o, i) => `<button class="pz-opt${GREEKISH(o) ? ' lat' : ''}" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="pz-end"></div>`;
    el.querySelectorAll('.pz-opt').forEach(b => b.onclick = () => {
      if (over) return; const o = p.options[+b.dataset.i];
      if (o === p.answer) { b.classList.add('right'); el.querySelectorAll('.pz-opt').forEach(x => x.disabled = true); finish(tries === 0, tries ? 'Got it in the end!' : ''); }
      else { tries++; b.classList.add('wrong'); b.disabled = true; if (tries >= 2) { el.querySelectorAll('.pz-opt').forEach(x => { x.disabled = true; if (x.textContent === p.answer) x.classList.add('right'); }); finish(false, `It was <b>${esc(p.answer)}</b>.`); } }
    });
    return;
  }
  if (p.t === 'anagram') {
    const letters = p.word.split(''); let order; do { order = shuffle(letters.map((_, i) => i)); } while (letters.length > 2 && order.map(i => letters[i]).join('') === p.word);
    let built = [];
    const draw = () => {
      el.innerHTML = `${head}<p class="pz-q">${esc(p.clue)}</p>${helpHTML}<div class="pz-slots">${letters.map((_, i) => `<span class="pz-slot${GREEKISH(p.word) ? ' lat' : ''}">${built[i] != null ? esc(letters[built[i]]) : ''}</span>`).join('')}</div>
        <div class="pz-tiles">${order.map(i => `<button class="pz-tile${GREEKISH(p.word) ? ' lat' : ''}" data-i="${i}"${built.includes(i) ? ' disabled' : ''}>${esc(letters[i])}</button>`).join('')}</div>
        <div class="row" style="justify-content:center"><button class="btn sm" id="pzUndo">⌫ Undo</button><button class="btn sm" id="pzClear">Start again</button>${giveUp()}</div><div class="pz-end"></div>`;
      el.querySelectorAll('.pz-tile').forEach(b => b.onclick = () => { if (over) return; built.push(+b.dataset.i); check(); });
      el.querySelector('#pzUndo').onclick = () => { if (over) return; built.pop(); draw(); };
      el.querySelector('#pzClear').onclick = () => { if (over) return; built = []; draw(); };
      bindGiveUp(p.shown || p.word);
    };
    const check = () => {
      const w = built.map(i => letters[i]).join('');
      draw();
      if (w.length < letters.length) return;
      if (w === p.word) { el.querySelector('.pz-slots').classList.add('ok'); finish(true, `<b>${esc(p.shown || p.word)}</b>`); }
      else { el.querySelector('.pz-slots').classList.add('no'); setTimeout(() => { if (!over) { built = []; draw(); } }, 700); }
    };
    draw(); return;
  }
  if (p.t === 'snowman') {
    const word = p.word, gk = GREEKISH(word), keys = gk ? 'αβγδεζηθικλμνξοπρστυφχψω'.split('') : 'abcdefghijklmnopqrstuvwxyz'.split('');
    const got = new Set(), miss = new Set(), LIVES = 6;
    const norm = c => c === 'ς' ? 'σ' : c;
    const draw = () => {
      const left = LIVES - miss.size, win = [...word].every(c => got.has(norm(c)));
      el.innerHTML = `${head}<p class="pz-q">${esc(p.clue)}</p>${helpHTML}<div class="pz-snow" aria-label="${left} of ${LIVES} tries left">${'⛄'.repeat(1)}<span class="pz-melt" style="opacity:${left / LIVES}">${'❄️'.repeat(left)}</span></div>
        <div class="pz-slots">${[...word].map(c => `<span class="pz-slot${gk ? ' lat' : ''}">${got.has(norm(c)) || left <= 0 ? esc(c) : ''}</span>`).join('')}</div>
        <div class="pz-keys">${keys.map(k => `<button class="pz-key${gk ? ' lat' : ''}${got.has(k) ? ' hit' : miss.has(k) ? ' miss' : ''}" data-k="${k}"${got.has(k) || miss.has(k) || win || left <= 0 ? ' disabled' : ''}>${k}</button>`).join('')}</div><div class="pz-end"></div>`;
      el.querySelectorAll('.pz-key').forEach(b => b.onclick = () => { const k = b.dataset.k; if ([...word].some(c => norm(c) === k)) got.add(k); else miss.add(k); draw(); });
      if (win) finish(true, `<b>${esc(p.shown || word)}</b>, with ${left} snowflake${left === 1 ? '' : 's'} to spare.`);
      else if (left <= 0) finish(false, `The snowman melted! The word was <b>${esc(p.shown || word)}</b>.`);
    };
    draw(); return;
  }
  if (p.t === 'memory') {
    const cards = shuffle(p.pairs.flatMap((pr, i) => [{ i, s: pr[0] }, { i, s: pr[1] }]));
    let up = [], found = new Set(), turns = 0, lock = false;
    const draw = () => {
      el.innerHTML = `${head}<p class="muted">Turn over two cards at a time to find the pairs. Turns: <b>${turns}</b></p><div class="pz-mem">${cards.map((c, k) => `<button class="pz-card${found.has(c.i) ? ' done' : up.includes(k) ? ' up' : ''}${GREEKISH(c.s) ? ' lat' : ''}" data-k="${k}"${found.has(c.i) ? ' disabled' : ''}>${found.has(c.i) || up.includes(k) ? esc(c.s) : '🎄'}</button>`).join('')}</div><div class="pz-end"></div>`;
      el.querySelectorAll('.pz-card').forEach(b => b.onclick = () => {
        const k = +b.dataset.k; if (lock || up.includes(k) || found.has(cards[k].i)) return;
        up.push(k); draw();
        if (up.length === 2) { turns++; lock = true; const [a, b2] = up;
          setTimeout(() => { if (cards[a].i === cards[b2].i) found.add(cards[a].i); up = []; lock = false; draw(); if (found.size === p.pairs.length) finish(true, `All the pairs in ${turns} turns.`); }, cards[a].i === cards[b2].i ? 350 : 950); }
      });
    };
    draw(); return;
  }
  if (p.t === 'search') {
    const N = p.size || 9, words = p.words.map(w => w.toUpperCase());
    const alpha = GREEKISH(words.join('')) ? 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ' : 'ABCDEFGHILMNOPQRSTUVX';
    const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    let grid, place;
    for (let attempt = 0; attempt < 200; attempt++) {
      grid = Array.from({ length: N }, () => Array(N).fill('')); place = {}; let ok = true;
      for (const w of shuffle(words)) {
        let put = false;
        for (let t = 0; t < 200 && !put; t++) {
          const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)], r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
          const cells = [...w].map((_, i) => [r + dr * i, c + dc * i]);
          if (cells.every(([y, x], i) => y >= 0 && y < N && x >= 0 && x < N && (grid[y][x] === '' || grid[y][x] === w[i]))) { cells.forEach(([y, x], i) => grid[y][x] = w[i]); place[w] = cells; put = true; }
        }
        if (!put) { ok = false; break; }
      }
      if (ok) break;
    }
    grid.forEach(row => row.forEach((v, i) => { if (!v) row[i] = alpha[Math.floor(Math.random() * alpha.length)]; }));
    const foundW = new Set(); let first = null;
    const key = (y, x) => y + ',' + x;
    const draw = () => {
      const lit = new Set([...foundW].flatMap(w => place[w].map(([y, x]) => key(y, x))));
      el.innerHTML = `${head}<p class="muted">Click the first letter of a word, then its last letter. Words run across, down or diagonally.</p>${helpHTML}
        <div class="pz-grid${alpha[0] === 'Α' ? ' lat' : ''}" style="grid-template-columns:repeat(${N},1fr)">${grid.map((row, y) => row.map((v, x) => `<button class="pz-cell${lit.has(key(y, x)) ? ' found' : ''}${first && first[0] === y && first[1] === x ? ' sel' : ''}" data-y="${y}" data-x="${x}">${v}</button>`).join('')).join('')}</div>
        <p class="pz-words">${words.map(w => `<span class="${foundW.has(w) ? 'got' : ''}${GREEKISH(w) ? ' lat' : ''}">${esc(w)}</span>`).join(' ')}</p><div class="row" style="justify-content:center">${giveUp()}</div><div class="pz-end"></div>`;
      el.querySelectorAll('.pz-cell').forEach(b => b.onclick = () => {
        if (over) return; const y = +b.dataset.y, x = +b.dataset.x;
        if (!first) { first = [y, x]; return draw(); }
        const hit = words.find(w => !foundW.has(w) && place[w] && ((place[w][0][0] === first[0] && place[w][0][1] === first[1] && place[w][w.length - 1][0] === y && place[w][w.length - 1][1] === x) || (place[w][0][0] === y && place[w][0][1] === x && place[w][w.length - 1][0] === first[0] && place[w][w.length - 1][1] === first[1])));
        first = null; if (hit) foundW.add(hit); draw();
        if (foundW.size === words.length) finish(true, 'Every word found!');
      });
      const g = el.querySelector('#pzGive'); if (g) g.onclick = () => { words.forEach(w => foundW.add(w)); draw(); finish(false, 'Here they all are.'); };
    };
    draw(); return;
  }
  if (p.t === 'code') {
    el.innerHTML = `${head}${lines(p.text)}<p class="pz-code${GREEKISH(p.code) ? ' lat' : ''}">${esc(p.code)}</p>${helpHTML}
      <div class="row" style="justify-content:center"><input type="text" id="pzIn" class="pz-in${GREEKISH(p.answer) ? ' lat' : ''}" autocomplete="off" spellcheck="false" aria-label="Your answer" placeholder="${GREEKISH(p.answer) ? 'Type in Greek, or with English keys' : 'Type the answer'}"><button class="btn primary" id="pzCheck">Check</button>${giveUp()}</div>${GREEKISH(p.answer) && root.UI && root.UI.KBD_HINT ? `<p class="muted small" style="text-align:center">${esc(root.UI.KBD_HINT)}</p>` : ''}<p class="feedback" id="pzFb"></p><div class="pz-end"></div>`;
    const inp = el.querySelector('#pzIn');
    if (GREEKISH(p.answer) && root.UI && root.UI.greekInput) try { root.UI.greekInput(inp); } catch (e) {}
    const check = () => { if (over) return; if (bare(inp.value) === bare(p.answer)) finish(true, `<b>${esc(p.shown || p.answer)}</b>`); else { tries++; el.querySelector('#pzFb').textContent = 'Not yet: check the code again.'; el.querySelector('#pzFb').className = 'feedback bad'; } };
    el.querySelector('#pzCheck').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    bindGiveUp(p.shown || p.answer); inp.focus(); return;
  }
  if (p.t === 'order') {
    const items = p.items, mixed = shuffle(items.map((_, i) => i)); let next = 0;
    const draw = (bad) => {
      el.innerHTML = `${head}${p.q ? `<p class="pz-q">${esc(p.q)}</p>` : ''}${helpHTML}<ol class="pz-done">${items.slice(0, next).map(t => `<li class="${GREEKISH(t) ? 'lat' : ''}">${esc(t)}</li>`).join('')}</ol>
        <div class="pz-left">${mixed.filter(i => i >= next).map(i => `<button class="pz-item${GREEKISH(items[i]) ? ' lat' : ''}${bad === i ? ' wrong' : ''}" data-i="${i}">${esc(items[i])}</button>`).join('')}</div><div class="row" style="justify-content:center">${giveUp()}</div><div class="pz-end"></div>`;
      el.querySelectorAll('.pz-item').forEach(b => b.onclick = () => { if (over) return; const i = +b.dataset.i; if (i === next) { next++; draw(); if (next === items.length) finish(tries < 2, tries ? `With ${tries} slip${tries === 1 ? '' : 's'} on the way.` : 'Perfect order!'); } else { tries++; draw(i); } });
      const g = el.querySelector('#pzGive'); if (g) g.onclick = () => { next = items.length; draw(); finish(false, 'Here is the right order.'); };
    };
    draw(); return;
  }
}
function addCSS() {
  if (document.getElementById('pzCSS')) return;
  const s = document.createElement('style'); s.id = 'pzCSS';
  s.textContent = `
.pz-line { font-size: 1.15rem; margin: 4px 0; }
.pz-line.lat, .pz-code.lat { font-size: 1.3rem; }
.pz-q { font-weight: 700; font-size: 1.1rem; }
.pz-help summary { cursor: pointer; color: var(--brass-2); font-size: .9rem; } .pz-help p { font-size: .9rem; color: var(--muted); }
.pz-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; margin: 12px 0; }
.pz-opt, .pz-item { font: inherit; font-size: 1.1rem; padding: 10px 12px; border-radius: 10px; border: 2px solid #e2cc9c; background: #fffdf7; cursor: pointer; }
.pz-opt.lat, .pz-item.lat, .pz-tile.lat, .pz-key.lat, .pz-card.lat, .pz-in.lat { font-family: var(--f-greek, 'Gentium Book Plus', serif); }
.pz-opt.right { background: #e6f5e8; border-color: #2f9e44; } .pz-opt.wrong, .pz-item.wrong { background: #fbe4e1; border-color: #d9483b; }
.pz-slots { display: flex; gap: 6px; justify-content: center; margin: 14px 0; flex-wrap: wrap; }
.pz-slot { width: 44px; height: 50px; border-bottom: 3px solid #b3261e; display: grid; place-items: center; font-size: 1.6rem; font-family: var(--f-display); text-transform: uppercase; }
.pz-slot.lat { font-family: var(--f-greek, serif); text-transform: none; }
.pz-slots.ok .pz-slot { border-color: #2f9e44; color: #2f9e44; } .pz-slots.no { animation: pzshake .4s; }
@keyframes pzshake { 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
.pz-tiles, .pz-keys { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-bottom: 12px; }
.pz-tile { width: 48px; height: 52px; font: inherit; font-size: 1.5rem; border-radius: 8px; border: 2px solid #c9a46a; background: #fff; cursor: pointer; text-transform: uppercase; box-shadow: 0 3px 0 #c9a46a; }
.pz-tile.lat { text-transform: none; }
.pz-tile:disabled { opacity: .25; }
.pz-key { width: 38px; height: 42px; font: inherit; border-radius: 6px; border: 1px solid #c9a46a; background: #fff; cursor: pointer; }
.pz-key.hit { background: #e6f5e8; } .pz-key.miss { background: #eee; color: #aaa; }
.pz-snow { text-align: center; font-size: 2.6rem; } .pz-melt { font-size: 1.2rem; margin-left: 8px; }
.pz-mem { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 8px; margin: 10px 0; }
.pz-card { min-height: 74px; font: inherit; font-size: 1.05rem; border-radius: 10px; border: 2px solid #2f7a3a; background: #e8f4ea; cursor: pointer; padding: 6px; }
.pz-card.up { background: #fffdf5; border-color: #f2a93b; } .pz-card.done { background: #fffdf5; border-color: #2f9e44; color: #2f6a2a; }
.pz-grid { display: grid; gap: 3px; max-width: 440px; margin: 10px auto; }
.pz-cell { aspect-ratio: 1; font: inherit; font-weight: 700; font-size: 1.1rem; border: 1px solid #e2cc9c; border-radius: 5px; background: #fffdf7; cursor: pointer; padding: 0; }
.pz-grid.lat .pz-cell { font-family: var(--f-greek, serif); }
.pz-cell.found { background: #c8ecc9; } .pz-cell.sel { background: #ffe680; }
.pz-words { text-align: center; } .pz-words span { margin: 0 6px; font-weight: 700; } .pz-words span.got { text-decoration: line-through; color: #2f9e44; }
.pz-code { font-family: var(--f-display); font-size: 1.5rem; letter-spacing: .12em; text-align: center; color: #8a1c1c; margin: 10px 0; }
.pz-in { font: inherit; font-size: 1.2rem; padding: 6px 10px; border-radius: 8px; border: 2px solid var(--line); min-width: 220px; }
.pz-done { font-size: 1.05rem; } .pz-done li { margin: 4px 0; color: #2f6a2a; }
.pz-left { display: grid; gap: 8px; margin: 10px 0; }
.pz-ex { color: var(--muted); font-size: .95rem; text-align: center; }
`;
  document.head.appendChild(s);
}
root.Puzzles = { render, bare };
})(window);
