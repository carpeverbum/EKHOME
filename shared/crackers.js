/* =====================================================================
   CHRISTMAS CRACKERS: derivations, for both sites (feriae-crepitacula/
   and greek/heortai-crackers/).

   Eight crackers on the table. Pull one: answer a derivation question
   (which English word comes from this Latin / Greek word?, or, at the
   higher levels, which Latin / Greek word does this English word come
   from?). Get it right and the cracker goes BANG: inside are a paper
   crown, a little gift (with its Latin / Greek name) and a joke.
   With two players, the players take turns to pull. Whoever answers
   right gets the big end; a wrong answer and the big end goes to the
   other player. With one player, a wrong answer is a dud.

   Needs ui.js and feriae.js. The page calls Crackers.run({...}) with:
   - id, title, sub, heading, intro (HTML), lang ('Latin' or 'Greek')
   - items: [word, meaning, English word, note, level band, group]
       level band: 0 for the first level(s), up to 5 for Scholarship;
       group: items with the same group are never used as each other's wrong answers.
   - bands(tier): turns the pupil's level (Feriae.tier) into the highest band to use.
   - reverseFrom: the band from which the questions are sometimes turned round.
   - gifts: [emoji, word, meaning, a word that comes from it]
   - jokes: [question, answer]
   ===================================================================== */
(function (root) {
'use strict';
const COLOURS = [['#c0392b', '#e74c3c'], ['#1e7a46', '#2ecc71'], ['#2c5aa0', '#5b8ee0'], ['#b7950b', '#f1c40f'], ['#7d3c98', '#af7ac5'], ['#ca6f1e', '#f0a04b'], ['#a93226', '#f1948a'], ['#117864', '#48c9b0']];
const CROWNS = [['red', '#e74c3c'], ['green', '#2ecc71'], ['blue', '#5b8ee0'], ['yellow', '#f1c40f'], ['purple', '#af7ac5'], ['orange', '#f0a04b'], ['pink', '#f1948a'], ['turquoise', '#48c9b0']];
const N = 8;

function addCSS() {
  if (document.getElementById('crackersCSS')) return;
  const s = document.createElement('style'); s.id = 'crackersCSS';
  s.textContent = `
.ck-table { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px 18px; padding: 18px; border-radius: 16px; background: radial-gradient(circle at 50% 0, #fff7e6, #f3dfb8); border: 1px solid #e0c56a; }
.ck { position: relative; display: flex; align-items: center; justify-content: center; height: 64px; border: 0; background: none; cursor: pointer; padding: 0; }
.ck:disabled { cursor: default; }
.ck .end, .ck .mid { height: 40px; background: var(--c1); }
.ck .end { width: 38px; clip-path: polygon(0 0, 100% 22%, 100% 78%, 0 100%); }
.ck .end.r { clip-path: polygon(0 22%, 100% 0, 100% 100%, 0 78%); }
.ck .neck { width: 10px; height: 22px; background: var(--c2); }
.ck .mid { width: 92px; height: 48px; border-radius: 6px; background: repeating-linear-gradient(135deg, var(--c1) 0 12px, var(--c2) 12px 18px); box-shadow: inset 0 -6px 0 rgba(0,0,0,.15); display: grid; place-items: center; color: #fff; font-size: 1.4rem; }
.ck:hover:not(:disabled) .mid { transform: translateY(-2px) rotate(-2deg); }
.ck.gone { opacity: .25; filter: grayscale(.8); }
.ck.gone .mid { font-size: 1.6rem; }
.ck .half { display: flex; align-items: center; }
.ck.bang .half.l { animation: ckL .6s ease-out forwards; }
.ck.bang .half.r { animation: ckR .6s ease-out forwards; }
@keyframes ckL { to { transform: translateX(-40px) rotate(-14deg); } }
@keyframes ckR { to { transform: translateX(40px) rotate(14deg); } }
.ck-bang { text-align: center; font-family: var(--f-display); font-size: clamp(2rem, 7vw, 3.4rem); color: #c0392b; letter-spacing: .08em; margin: 4px 0; animation: ckPop .5s ease-out; }
@keyframes ckPop { from { transform: scale(.3); opacity: 0; } }
.ck-pull { display: flex; justify-content: center; margin: 10px 0 4px; }
.ck-pull .ck { transform: scale(1.5); margin: 18px 0; }
.ck-prize { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin: 12px 0; }
.ck-prize > div { background: #fffdf5; border: 2px solid #e0c56a; border-radius: 12px; padding: 10px 12px; text-align: center; }
.ck-prize .e { font-size: 2.4rem; line-height: 1.1; }
.ck-prize .w { font-family: var(--f-latin); font-size: 1.25rem; color: #5a1010; }
.ck-prize small { display: block; color: var(--muted); }
.ck-joke { text-align: left !important; }
.ck-joke .a { display: block; margin-top: 6px; font-weight: 700; color: #1f6a2a; }
.ck-crown { display: inline-block; width: 46px; height: 28px; background: var(--cc); clip-path: polygon(0 100%, 0 20%, 20% 55%, 35% 5%, 50% 50%, 65% 5%, 80% 55%, 100% 20%, 100% 100%); vertical-align: middle; }
.ck-players { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin: 0 0 12px; }
.ck-players > div { border: 2px solid var(--line); border-radius: 12px; padding: 6px 14px; background: var(--panel, #fff); min-width: 160px; text-align: center; }
.ck-players > div.on { border-color: #c0392b; box-shadow: 0 0 0 3px rgba(192,57,43,.15); font-weight: 700; }
.ck-players .loot { font-size: 1.3rem; min-height: 1.6em; }
.ck-names { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
.ck-names input { font: inherit; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--line); }
@media (max-width: 520px) { .ck-table { grid-template-columns: repeat(2, 1fr); gap: 6px; padding: 10px; } .ck-table .ck { transform: scale(.72); } }
@media (prefers-reduced-motion: reduce) { .ck.bang .half.l, .ck.bang .half.r, .ck-bang { animation: none; } }
`;
  document.head.appendChild(s);
}
/* a cracker drawn in CSS: two halves, so that it can be pulled apart */
function crackerHTML(i, c, cls, label, inner) {
  return `<button class="ck ${cls || ''}" data-i="${i}" style="--c1:${c[0]};--c2:${c[1]}" aria-label="${label}"><span class="half l"><span class="end"></span><span class="neck"></span><span class="mid" style="width:46px;border-radius:6px 0 0 6px">${inner || ''}</span></span><span class="half r"><span class="mid" style="width:46px;border-radius:0 6px 6px 0"></span><span class="neck"></span><span class="end r"></span></span></button>`;
}

function run(o) {
  const F = root.Feriae, UI = root.UI, E = F.esc, $ = id => document.getElementById(id), app = $('app');
  if (!F.gate(o.id, o.title, o.sub)) return;
  addCSS();
  let players = 1, names = ['', ''], G = null;
  try { players = +localStorage.getItem('feriae-crackers-players') || 1; names = JSON.parse(localStorage.getItem('feriae-crackers-names') || '["",""]'); } catch (e) {}

  function setup() {
    UI.topbar(o.title, o.sub);
    app.innerHTML = `<section class="panel"><h2>${E(o.heading)}</h2>${o.intro}
        <p>Pull a cracker and answer its question: which English word comes from the ${E(o.lang)} word? (At the higher levels the question is sometimes turned round.) Get it right and the cracker goes <b>BANG!</b> Inside: a paper crown, a little gift with its ${E(o.lang)} name, and a joke.</p>
        <div class="chips" id="pl"><button class="chip" data-n="1" aria-pressed="${players === 1}">🎉 One player</button><button class="chip" data-n="2" aria-pressed="${players === 2}">🤝 Two players: pull it together</button></div>
        <div class="ck-names" id="nm"${players === 2 ? '' : ' hidden'}><input id="n0" placeholder="Player 1" aria-label="Name of player 1" maxlength="20"><input id="n1" placeholder="Player 2" aria-label="Name of player 2" maxlength="20"></div>
        <p class="muted small" id="rule2"${players === 2 ? '' : ' hidden'}>Two players take turns to pull. Whoever is pulling answers the question: get it right and you win the big end, with everything inside; get it wrong and the big end goes to the other player!</p></section>
      <section class="panel" id="lv"></section>
      <div class="row end"><button class="btn primary big" id="go">To the Christmas table 🎄</button></div>`;
    $('n0').value = names[0] || ''; $('n1').value = names[1] || '';
    $('pl').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; players = +b.dataset.n; try { localStorage.setItem('feriae-crackers-players', players); } catch (er) {} $('pl').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); $('nm').hidden = $('rule2').hidden = players !== 2; };
    F.levelChips($('lv'));
    $('go').onclick = start;
  }
  function start() {
    names = [$('n0') ? $('n0').value.trim() : names[0], $('n1') ? $('n1').value.trim() : names[1]];
    try { localStorage.setItem('feriae-crackers-names', JSON.stringify(names)); } catch (e) {}
    const band = o.bands(F.tier(UI.loadSettings().level));
    let pool = o.items.filter(x => x[4] <= band);
    /* mostly words from the pupil's own band, then the easier ones */
    const own = F.shuffle(pool.filter(x => x[4] >= band - 1)), rest = F.shuffle(pool.filter(x => x[4] < band - 1));
    const items = own.slice(0, 5).concat(rest).concat(own.slice(5)).slice(0, N);
    G = { band, pool, items: F.shuffle(items), jokes: F.shuffle(o.jokes), gifts: F.shuffle(o.gifts), crowns: F.shuffle(CROWNS), colours: F.shuffle(COLOURS),
      pulled: [], cur: 0, n: 0,
      p: Array.from({ length: players }, (_, k) => ({ name: names[k] || `Player ${k + 1}`, loot: [], right: 0 })) };
    UI.topbar(o.title, o.sub, UI.getCfg());
    table();
    window.scrollTo(0, 0);
  }
  const playersHTML = () => G.p.length < 2 ? `<div class="ck-players"><div><div>Your crowns and gifts</div><div class="loot">${G.p[0].loot.map(l => `<span class="ck-crown" style="--cc:${l.crown[1]}"></span>${l.gift[0]}`).join(' ') || '…'}</div></div></div>`
    : `<div class="ck-players">${G.p.map((p, k) => `<div class="${k === G.cur ? 'on' : ''}"><div>${k === G.cur ? '👉 ' : ''}${E(p.name)}</div><div class="loot">${p.loot.map(l => `<span class="ck-crown" style="--cc:${l.crown[1]}" title="a ${l.crown[0]} crown"></span>${l.gift[0]}`).join(' ') || '…'}</div></div>`).join('')}</div>`;
  function table(msg) {
    if (G.pulled.length >= N) return end();
    app.innerHTML = `<section class="panel">${playersHTML()}<p style="text-align:center">${msg || (G.p.length > 1 ? `<b>${E(G.p[G.cur].name)}</b>, choose a cracker to pull!` : 'Choose a cracker to pull!')}</p>
      <div class="ck-table" id="tb">${G.items.map((x, i) => crackerHTML(i, G.colours[i], G.pulled.includes(i) ? 'gone' : '', G.pulled.includes(i) ? 'A pulled cracker' : `Cracker ${i + 1}`, G.pulled.includes(i) ? '' : '')).join('')}</div></section>`;
    app.querySelectorAll('.ck.gone').forEach(b => { b.disabled = true; });
    $('tb').onclick = e => { const b = e.target.closest('.ck'); if (!b || b.disabled) return; pull(+b.dataset.i); };
  }
  /* the question inside a cracker */
  function questionFor(x) {
    const others = G.pool.filter(y => y !== x && !(x[5] && y[5] === x[5]));
    const sameBand = F.shuffle(others.filter(y => Math.abs(y[4] - x[4]) <= 2)), any = F.shuffle(others);
    const wrong = [...new Set(sameBand.concat(any))].slice(0, 3);
    const reverse = G.band >= o.reverseFrom && Math.random() < 0.4;
    if (reverse) return { ask: `Which ${o.lang} word does the English word “${x[2]}” come from?`, prompt: x[2], options: F.shuffle([x[0]].concat(wrong.map(y => y[0]))), answer: x[0], lat: false, explain: x[3], topic: o.topic, topicLabel: o.topicLabel };
    return { ask: `Which English word comes from ${x[0]} (${x[1]})?`, prompt: x[0], options: F.shuffle([x[2]].concat(wrong.map(y => y[2]))), answer: x[2], lat: true, explain: x[3], topic: o.topic, topicLabel: o.topicLabel };
  }
  function pull(i) {
    const x = G.items[i], q = questionFor(x), c = G.colours[i];
    app.innerHTML = `<section class="panel">${playersHTML()}<div class="ck-pull" id="ckp">${crackerHTML(i, c, '', 'The cracker you are pulling')}</div><div id="qa"></div></section>`;
    $('ckp').querySelector('.ck').disabled = true;
    F.ask($('qa'), q, ok => open(i, x, ok), { next: 'Pull! 💥', good: 'Recte! Now pull!', bad: 'Not quite.' });
  }
  function open(i, x, ok) {
    const me = G.p[G.cur], other = G.p[(G.cur + 1) % G.p.length];
    const joke = G.jokes[G.n % G.jokes.length], gift = G.gifts[G.n % G.gifts.length], crown = G.crowns[G.n % G.crowns.length];
    G.n++; G.pulled.push(i);
    if (ok) me.right++;
    const winner = ok ? me : G.p.length > 1 ? other : null;
    if (winner) winner.loot.push({ crown, gift });
    const head = winner ? (G.p.length > 1 ? `<b>${E(winner.name)}</b> gets the big end!` : 'You win what is inside!') : 'Fizz… it’s a dud! But the joke fell out anyway.';
    app.innerHTML = `<section class="panel">${playersHTML()}<div class="ck-pull">${crackerHTML(i, G.colours[i], winner ? 'bang' : '', 'The pulled cracker')}</div>
      ${winner ? '<div class="ck-bang" aria-hidden="true">BANG!</div>' : ''}<p style="text-align:center;font-size:1.15rem">${head}</p>
      <p class="muted" style="text-align:center"><b class="lat">${E(x[0])}</b> (${E(x[1])}) → <b>${E(x[2])}</b>. ${E(x[3])}</p>
      <div class="ck-prize">${winner ? `<div><div class="e"><span class="ck-crown" style="--cc:${crown[1]};width:70px;height:42px"></span></div>A ${E(crown[0])} paper crown<small>Put it on!</small></div>
        <div><div class="e" aria-hidden="true">${gift[0]}</div><div class="w">${E(gift[1])}</div>${E(gift[2])}<small>${E(gift[3])}</small></div>` : ''}
        <div class="ck-joke">🃏 ${E(joke[0])}<span class="a">${E(joke[1])}</span></div></div>
      <div class="row" style="justify-content:center"><button class="btn primary" id="nx">${G.pulled.length >= N ? 'See the prizes' : 'Back to the table'}</button></div></section>`;
    if (winner) try { root.UI.confetti(); } catch (e) {}
    if (G.p.length > 1) G.cur = (G.cur + 1) % G.p.length;
    $('nx').onclick = () => table();
    $('nx').focus();
  }
  function end() {
    const best = Math.max(...G.p.map(p => p.loot.length)), tops = G.p.filter(p => p.loot.length === best);
    const line = G.p.length < 2 ? `You won ${best} of the ${N} crackers.` : tops.length > 1 ? 'It’s a draw: everyone shares the last mince pie!' : `${E(tops[0].name)} wins the most crackers!`;
    app.innerHTML = `<section class="panel result"><h2>The crackers are all pulled</h2><p style="font-size:1.2rem">${line}</p>
      ${G.p.map(p => `<div class="panel" style="margin:10px 0;text-align:left"><b>${E(p.name)}</b>${G.p.length > 1 ? `: ${p.loot.length} cracker${p.loot.length === 1 ? '' : 's'}` : ''}
        <div class="ck-prize">${p.loot.map(l => `<div><span class="ck-crown" style="--cc:${l.crown[1]}"></span> <span class="e" aria-hidden="true" style="font-size:1.6rem">${l.gift[0]}</span><div class="w">${E(l.gift[1])}</div>${E(l.gift[2])}</div>`).join('') || '<p class="muted">No prizes this time.</p>'}</div></div>`).join('')}
      <div class="row" style="justify-content:center"><button class="btn primary" id="again">More crackers</button><button class="btn" id="set">Change the level</button></div></section>`;
    $('again').onclick = start; $('set').onclick = setup;
    UI.confetti();
    if (root.Progress) try { root.Progress.gameOver(); } catch (e) {}
  }
  setup();
}
root.Crackers = { run };
})(window);
