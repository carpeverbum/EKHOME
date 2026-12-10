/* =====================================================================
   THE TWELVE DAYS OF CHRISTMAS, for both sites (feriae-duodecim/ and
   greek/heortai-dodekaemeron/). 25 December is day 1 and 5 January day 12:
   each day’s verse opens on its day (all of them in a preview). For the day’s
   new gift, choose the right number (Year 5–6, Greek Level 1), the right ending
   of the noun (CE 1–2, Greek Level 2), and the right ending of its adjective or
   participle too (CE 3 and Scholarship). Then the whole verse builds up and can
   be sung through, from the newest gift down to the partridge.
   The page calls Dodeca.run(o): o.id, o.title, o.sub, o.intro, o.head(d) (the first
   line of verse d), o.gifts (12 of them, day 1 first), o.numerals (2 to 12),
   o.first and o.and (the partridge line alone, and with “and”).
   A gift: { num, e, en, noun: [right, wrong…], adj: [right, wrong…] or null, mean }.
   Each day also has a Christmas puzzle (o.puzzles, day 1 first; see puzzles.js).
   ===================================================================== */
(function (root) {
'use strict';
const DAY = 864e5;
function run(o) {
  const F = root.Feriae, UI = root.UI, E = F.esc, $ = id => document.getElementById(id), app = $('app');
  if (!F.gate(o.id, o.title, o.sub)) return;
  const f = F.BY_ID[o.id], st = F.stateOf(f), mode = F.modeOf(o.id);
  const today = new Date(), dayNo = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - st.start) / DAY) + 1;
  const canPlay = d => mode !== 'open' || d <= dayNo;
  const KEY = `feriae-twelve-${F.GREEK ? 'gk' : 'la'}-${st.start.getFullYear()}`;
  let done = []; try { done = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  let solved = []; try { solved = JSON.parse(localStorage.getItem(KEY + '-pz') || '[]'); } catch (e) {}
  const band = () => { const t = F.tier(UI.loadSettings().level); return F.GREEK ? (t >= 1 ? 1 : 0) : (t <= 1 ? 0 : t <= 3 ? 1 : 2); };
  addCSS();
  const lineOf = (g, k, d) => k === 0 ? (d === 1 ? o.first : o.and) : `${g.num} ${g.noun[0]}${g.adj ? ' ' + g.adj[0] : ''}`;
  const verse = d => [o.head(d)].concat(Array.from({ length: d }, (_, i) => d - 1 - i).map(k => lineOf(o.gifts[k], k, d)));
  const verseEn = d => [`On the ${['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'][d - 1]} day of Christmas my true love gave to me:`]
    .concat(Array.from({ length: d }, (_, i) => d - 1 - i).map(k => k === 0 ? (d === 1 ? 'a partridge in a pear tree.' : 'and a partridge in a pear tree.') : o.gifts[k].en));
  function home() {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel"><h2>${E(o.title)}</h2><p>${E(o.intro)}</p>
      <div class="dd-days" id="dd">${o.gifts.map((g, i) => { const d = i + 1, ok = canPlay(d);
        return `<button class="dd-day${done.includes(d) && (!o.puzzles || solved.includes(d)) ? ' done' : ''}${d === dayNo && mode === 'open' ? ' today' : ''}" data-d="${d}"${ok ? '' : ' disabled'}><span class="dd-n">${d}</span><span class="dd-e" aria-hidden="true">${ok ? g.e : '🔒'}</span><small>${ok ? E(g.en.replace(/^(a|and a) /, '')) : F.dayText(new Date(st.start.getTime() + i * DAY))}</small>${ok && o.puzzles ? `<span class="dd-marks">${done.includes(d) ? '🎶' : ''}${solved.includes(d) ? '🧩' : ''}</span>` : ''}</button>`; }).join('')}</div>
      <p class="muted small">${mode === 'open' ? 'A new verse opens every day from 25 December (day 1) to 5 January (day 12).' : '<b>Every day can be played now, because this is a preview.</b>'}</p></section>
      <section class="panel" id="lv"></section>`;
    F.levelChips($('lv'));
    $('dd').onclick = e => { const b = e.target.closest('.dd-day'); if (!b || b.disabled) return; (o.puzzles ? menu : play)(+b.dataset.d); };
  }
  /* each day: the verse, and a puzzle */
  function menu(d) {
    const g = o.gifts[d - 1];
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel"><div class="dd-gift"><span aria-hidden="true">${g.e}</span> Day ${d}: ${E(g.en)}</div>
      <div class="dd-menu"><button class="dd-pick" id="ddSong"><span aria-hidden="true">🎶</span><b>Learn the verse</b><small>Choose the right words for the day’s gift, then sing the whole verse.${done.includes(d) ? ' ✓' : ''}</small></button>
      <button class="dd-pick" id="ddPz"><span aria-hidden="true">🧩</span><b>The day’s puzzle</b><small>${E(o.puzzles[d - 1].title || 'A Christmas puzzle')}${solved.includes(d) ? ' ✓' : ''}</small></button></div>
      <div class="row" style="justify-content:center"><button class="btn sm" id="ddBack">All twelve days</button></div></section>`;
    $('ddSong').onclick = () => play(d); $('ddPz').onclick = () => puzzle(d); $('ddBack').onclick = home;
  }
  function puzzle(d) {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel"><p class="dd-tag">${o.gifts[d - 1].e} Day ${d}’s puzzle</p><div id="pz"></div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn sm" id="ddBack">Back to day ${d}</button></div></section>`;
    $('ddBack').onclick = () => menu(d);
    root.Puzzles.render($('pz'), o.puzzles[d - 1], ok => {
      if (ok && !solved.includes(d)) { solved.push(d); try { localStorage.setItem(KEY + '-pz', JSON.stringify(solved)); } catch (e) {} }
      menu(d);
    });
  }
  /* the questions for gift k (0 = the partridge) */
  function questionsFor(k) {
    const g = o.gifts[k], b = band(), qs = [];
    const T = { topic: 'feriae-twelve', topicLabel: 'The Twelve Days of Christmas' };
    if (b === 0) {
      if (k === 0) qs.push(Object.assign({ ask: 'Which word means this?', prompt: g.mean, options: F.shuffle([g.noun[0]].concat(F.shuffle(o.gifts.slice(1).map(x => x.noun[0])).slice(0, 3))), answer: g.noun[0], lat: false }, T));
      else { const near = o.numerals.filter(x => x !== g.num); qs.push(Object.assign({ ask: `How many ${g.mean}? Choose the number.`, prompt: `${g.e} × ${k + 1}`, options: F.shuffle([g.num].concat(F.shuffle(near).slice(0, 3))), answer: g.num, lat: false }, T)); }
    } else {
      qs.push(Object.assign({ ask: `Which form fits? (${g.mean}: the object of “gave”)`, prompt: k ? `${g.num} … ${g.adj ? g.adj[0] : ''}`.trim() : lineOf(g, 0, 1).replace(g.noun[0], '…'), options: F.shuffle(g.noun), answer: g.noun[0], lat: false, explain: g.why }, T));
      if (b === 2 && g.adj) qs.push(Object.assign({ ask: `Which ending agrees with ${g.noun[0]}?`, prompt: `${g.num} ${g.noun[0]} …`, options: F.shuffle(g.adj), answer: g.adj[0], lat: false, explain: g.adjWhy }, T));
    }
    return qs;
  }
  function play(d) {
    const k = d - 1, qs = questionsFor(k);
    /* and one earlier gift, to keep the song going */
    if (d > 1) { const r = Math.floor(Math.random() * k); qs.push(questionsFor(r)[0]); }
    let i = 0, right = 0;
    const step = () => {
      if (i >= qs.length) return sing(d, right, qs.length);
      app.innerHTML = `<section class="panel"><div class="dd-gift"><span aria-hidden="true">${o.gifts[k].e}</span> Day ${d}: ${E(o.gifts[k].en)}</div><div id="qa"></div></section>`;
      F.ask($('qa'), qs[i], ok => { if (ok) right++; i++; step(); }, { next: i < qs.length - 1 ? 'Next' : 'Sing the verse ▶' });
    };
    UI.topbar(o.title, o.sub, UI.getCfg());
    step();
  }
  let singT = null;
  function sing(d, right, of) {
    if (!done.includes(d)) { done.push(d); try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }
    const la = verse(d), en = verseEn(d);
    app.innerHTML = `<section class="panel result"><h2>Day ${d}</h2><div class="score">${right} / ${of}</div></section>
      <section class="panel"><div class="singctl"><button class="btn primary" id="sing">▶ Sing it through</button><button class="btn" id="stop" hidden>■ Stop</button><label class="small">Speed <select id="spd"><option value="3200">slow</option><option value="2400" selected>steady</option><option value="1700">quick</option></select></label>${o.puzzles ? `<button class="btn" id="pzd">🧩 Day ${d}’s puzzle</button>` : ''}<button class="btn" id="back">All twelve days</button>${d < 12 && canPlay(d + 1) ? `<button class="btn" id="nextd">Day ${d + 1} ▶</button>` : ''}</div>
      <div class="dd-sheet">${la.map((l, i) => `<div class="dd-ln${i === 0 ? ' head' : ''}"><span class="lat">${E(l)}</span><small>${E(en[i])}</small></div>`).join('')}</div></section>`;
    const lns = [...app.querySelectorAll('.dd-ln')];
    const stop = () => { clearInterval(singT); lns.forEach(x => x.classList.remove('on')); $('stop').hidden = true; $('sing').hidden = false; };
    $('sing').onclick = () => { let j = -1; $('sing').hidden = true; $('stop').hidden = false; clearInterval(singT); const st2 = () => { j++; if (j >= lns.length) return stop(); lns.forEach((x, q) => x.classList.toggle('on', q === j)); }; st2(); singT = setInterval(st2, +$('spd').value); };
    $('stop').onclick = stop; $('back').onclick = () => { stop(); home(); };
    if ($('pzd')) $('pzd').onclick = () => { stop(); puzzle(d); };
    if ($('nextd')) $('nextd').onclick = () => { stop(); play(d + 1); };
    if (right === of) UI.confetti();
    if (root.Progress) try { root.Progress.gameOver(); } catch (e) {}
  }
  home();
}
function addCSS() {
  if (document.getElementById('ddCSS')) return;
  const s = document.createElement('style'); s.id = 'ddCSS';
  s.textContent = `
.dd-days { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin: 12px 0; }
.dd-day { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 10px 6px; border-radius: 12px; border: 2px solid var(--line); background: #fff; cursor: pointer; font: inherit; }
.dd-day:disabled { opacity: .5; cursor: not-allowed; }
.dd-day.done { border-color: #2f9e44; background: #eef7e6; }
.dd-day.today { box-shadow: 0 0 0 3px #f2c14e; }
.dd-day .dd-n { font-family: var(--f-display); font-size: 1.4rem; color: #8a1c1c; }
.dd-day .dd-e { font-size: 1.8rem; } .dd-day small { font-size: .75rem; color: var(--muted); text-align: center; }
.dd-gift { text-align: center; font-size: 1.2rem; margin-bottom: 8px; } .dd-gift span { font-size: 2rem; }
.dd-marks { font-size: .8rem; min-height: 1em; }
.dd-menu { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin: 12px 0; }
.dd-pick { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 16px; border-radius: 14px; border: 2px solid #c9a46a; background: #fffdf5; cursor: pointer; font: inherit; }
.dd-pick:hover { border-color: #b3261e; transform: translateY(-2px); } .dd-pick span { font-size: 2.4rem; } .dd-pick b { font-size: 1.15rem; color: #8a1c1c; } .dd-pick small { color: var(--muted); text-align: center; }
.dd-tag { text-align: center; color: #8a1c1c; font-weight: 700; margin: 0 0 6px; }
.singctl { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
.dd-sheet { background: linear-gradient(180deg, #fffdf6, #f7ecd2); border: 1px solid #e2cf9f; border-radius: 8px; padding: 16px 20px; }
.dd-ln { padding: 3px 8px; border-radius: 6px; font-size: 1.2rem; transition: background .3s; }
.dd-ln small { display: block; font-size: .8rem; color: var(--muted); font-style: italic; }
.dd-ln.head { font-weight: 700; color: #8a1c1c; }
.dd-ln.on { background: #b3261e; color: #fff; } .dd-ln.on small { color: #ffe1dc; }
`;
  document.head.appendChild(s);
}
root.Dodeca = { run };
})(window);
