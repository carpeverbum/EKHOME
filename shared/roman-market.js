/* =====================================================================
   ROMAN MARKET (Mercatus): the pupil runs a market stall. Customers ask in
   Latin for so many of something ("tres gladios volo"), and the pupil hands
   over the right goods. Then they make an offer in Latin numbers ("septem
   asses do"), and the pupil accepts it or haggles back up to the price on
   the tag (in Roman numerals). Eight customers make a market day.
   The level sets the numbers (to 10, 20, 50 or 100) and how the customers
   talk: Year 5 and 6 "volo", CE Level 1 the perfect, CE Level 2 the future,
   CE Level 3 purpose clauses, Scholarship indirect commands.
   Latin only. Needs latin-data.js, latin-core.js and ui.js.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const esc = UI.esc;
const TITLE = 'Roman Market', SUB = 'Mercatus · buy, sell and haggle in Latin';
const KEY = 'roman-market-best';

/* goods: nom. sg | acc. sg | acc. pl | gender | English sg | English pl | picture | first level (tier) */
const GOODS = [
  ['rosa', 'rosam', 'rosas', 'f', 'rose', 'roses', '🌹', 0], ['lucerna', 'lucernam', 'lucernas', 'f', 'lamp', 'lamps', '🪔', 0],
  ['amphora', 'amphoram', 'amphoras', 'f', 'jar', 'jars', '🏺', 0], ['corona', 'coronam', 'coronas', 'f', 'garland', 'garlands', '💐', 0],
  ['malum', 'malum', 'mala', 'n', 'apple', 'apples', '🍎', 0], ['ovum', 'ovum', 'ova', 'n', 'egg', 'eggs', '🥚', 0],
  ['poculum', 'poculum', 'pocula', 'n', 'cup', 'cups', '🍷', 0], ['gladius', 'gladium', 'gladios', 'm', 'sword', 'swords', '🗡️', 0],
  ['caseus', 'caseum', 'caseos', 'm', 'cheese', 'cheeses', '🧀', 0], ['calceus', 'calceum', 'calceos', 'm', 'shoe', 'shoes', '👞', 0],
  ['panis', 'panem', 'panes', 'm', 'loaf', 'loaves', '🍞', 3], ['piscis', 'piscem', 'pisces', 'm', 'fish', 'fish', '🐟', 3],
  ['vestis', 'vestem', 'vestes', 'f', 'tunic', 'tunics', '👘', 3]
].map(r => ({ nom: r[0], acc: r[1], accPl: r[2], g: r[3], en: r[4], enPl: r[5], pic: r[6], tier: r[7] }));
const CUSTOMERS = [['Marcus', '👨🏻'], ['Iulia', '👩🏽'], ['Sextus', '👴🏼'], ['Cornelia', '👵🏻'], ['Quintus', '🧔🏽'], ['Flavia', '👧🏼'], ['Gaius', '👦🏽'], ['Claudia', '👩🏻‍🦰'], ['Lucius', '👨🏾'], ['Aurelia', '👩🏼‍🦱']];

/* Latin numbers */
const ONES = ['', 'unus', 'duo', 'tres', 'quattuor', 'quinque', 'sex', 'septem', 'octo', 'novem', 'decem', 'undecim', 'duodecim', 'tredecim', 'quattuordecim', 'quindecim', 'sedecim', 'septendecim', 'duodeviginti', 'undeviginti'];
const TENS = ['', 'decem', 'viginti', 'triginta', 'quadraginta', 'quinquaginta', 'sexaginta', 'septuaginta', 'octoginta', 'nonaginta', 'centum'];
/* the accusative of a number with a noun of gender g (asses are masculine) */
function numAcc(n, g) {
  const small = k => k === 1 ? { m: 'unum', f: 'unam', n: 'unum' }[g] : k === 2 ? { m: 'duos', f: 'duas', n: 'duo' }[g] : k === 3 ? (g === 'n' ? 'tria' : 'tres') : ONES[k];
  if (n < 20) return small(n);
  if (n === 100) return 'centum';
  const t = Math.floor(n / 10), u = n % 10;
  return TENS[t] + (u ? ' ' + small(u) : '');
}
function roman(n) { const v = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let r = ''; v.forEach(([a, b]) => { while (n >= a) { r += b; n -= a; } }); return r; }
const asses = n => n === 1 ? 'unum assem' : `${numAcc(n, 'm')} asses`;
const goodsPhrase = (q, it) => `${numAcc(q, it.g)} ${q === 1 ? it.acc : it.accPl}`;
const enGoods = (q, it) => `${q} ${q === 1 ? it.en : it.enPl}`;

/* the numbers each level uses: [largest quantity, largest total] */
const RANGE = { y5: [5, 10], y6: [5, 10], ce1: [6, 10], ce2: [8, 20], ce3: [10, 50], sch: [10, 100], gcse: [10, 100] };
/* what customers say at each level: [Latin, English]. G = the goods, P = their price */
const ASK = {
  y5: [['salve! G volo.', 'Hello! I want G.'], ['salve, mercator! G volo.', 'Hello, trader! I want G.']],
  y6: [['salve, mercator! G volo.', 'Hello, trader! I want G.'], ['salve! da mihi G!', 'Hello! Give me G!'], ['salve! G emere volo.', 'Hello! I want to buy G.']],
  ce1: [['salve! heri hic G emi. hodie G2 emere volo.', 'Hello! Yesterday I bought G here. Today I want to buy G2.'], ['salve, mercator! dominus me misit. G emere volo.', 'Hello, trader! My master sent me. I want to buy G.']],
  ce2: [['salve! cras amici ad cenam venient. G emam.', 'Hello! Tomorrow friends will come to dinner. I will buy G.'], ['salve, mercator! G emere volo, si pretium bonum erit.', 'Hello, trader! I want to buy G, if the price is good.']],
  ce3: [['salve! ad forum veni ut G emerem.', 'Hello! I came to the forum to buy G.'], ['salve, mercator! uxor me misit ut G emerem.', 'Hello, trader! My wife sent me to buy G.']],
  sch: [['salve! domina mihi imperavit ut G emerem.', 'Hello! My mistress ordered me to buy G.'], ['salve, mercator! pater dixit te G optima vendere. G2 emere volo.', 'Hello, trader! My father said that you sell the best G. I want to buy G2.']]
};
ASK.gcse = ASK.sch;
const OFFER = { y5: 'P do.', y6: 'P do.', ce1: 'P tibi do.', ce2: 'P tibi dabo.', ce3: 'P tibi dabo.', sch: 'P tibi dabo.', gcse: 'P tibi dabo.' };

let level = UI.getCfg().level, G = null;
const lvKey = () => (RANGE[level] ? level : 'sch');

function setup() {
  UI.topbar(TITLE, SUB);
  const levels = LC.levelsFor ? LC.levelsFor(level) : LC.LEVELS;
  let best = 0; try { best = +(JSON.parse(localStorage.getItem(KEY) || '{}')[level] || 0); } catch (e) {}
  app.innerHTML = `<section class="panel"><h2>Level <span>this sets the numbers and how the customers talk</span></h2>
      <div class="chips" id="lv">${levels.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === level}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(levelAbout())}</p>${best ? `<p class="muted small">Your best market day at this level: <b>${best} asses</b>.</p>` : ''}</section>
    <section class="panel"><h2>How to trade</h2>
      <ol class="how"><li><b>Read what the customer wants</b> and tap those goods on your stall, then hand them over.</li>
      <li><b>Read their offer.</b> The tag on each item shows its price in Roman numerals. If they offer the full price or more, say <i>placet!</i> If they offer less, haggle: choose the Latin for your full price.</li>
      <li>Eight customers make a market day. How many asses can you earn?</li></ol></section>
    <div class="row end"><button class="btn primary big" id="go">Open the stall</button></div>`;
  $('lv').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; level = c.dataset.v; const s = UI.loadSettings(); s.level = level; UI.saveSettings(s); setup(); };
  $('go').onclick = start;
}
function levelAbout() {
  const [q, t] = RANGE[lvKey()];
  const talk = { y5: 'Customers say “volo” (I want). A numbers card helps with the numbers.', y6: 'Customers say “volo” and give commands.', ce1: 'Customers use the perfect tense.', ce2: 'Customers use the future tense and the 3rd declension.', ce3: 'Customers use purpose clauses.', sch: 'Customers use indirect commands and indirect statement.', gcse: 'Customers use indirect commands and indirect statement.' }[lvKey()];
  return `Quantities up to ${q}, prices up to ${t} asses. ${talk}`;
}
function start() {
  const T = LC.LEVEL[level] ? LC.LEVEL[level].tier : 5;
  const stock = LC.shuffle(GOODS.filter(g => g.tier <= T)).slice(0, 6).map(g => Object.assign({}, g));
  const [maxQ, maxT] = RANGE[lvKey()];
  stock.forEach(g => { g.price = 1 + LC.rnd(Math.max(1, Math.min(12, Math.floor(maxT / 3)))); });
  G = { stock, n: 0, money: 0, log: [], maxQ, maxT, people: LC.shuffle(CUSTOMERS), card: lvKey() === 'y5' || lvKey() === 'y6' };
  next();
}
function next() {
  if (G.n >= 8) return finish();
  G.n++;
  /* choose goods and a quantity whose total price fits the level */
  let it, q;
  for (let i = 0; i < 50; i++) {
    it = LC.pick(G.stock); q = 1 + LC.rnd(G.maxQ);
    const tot = q * it.price;
    if (tot >= 2 && tot <= G.maxT && (tot <= 20 || ![1, 2].includes(tot % 10))) break;
  }
  const [name, face] = G.people[(G.n - 1) % G.people.length];
  const [lat, en] = LC.pick(ASK[lvKey()]);
  let other = LC.pick(G.stock.filter(x => x !== it)), q2 = 1 + LC.rnd(G.maxQ);
  const fill = s => s.replace('G2', goodsPhrase(q, it)).replace(/\bG\b/, s.includes('G2') ? goodsPhrase(q2, other) : goodsPhrase(q, it));
  const fillEn = s => s.replace('G2', enGoods(q, it)).replace(/\bG\b/, s.includes('G2') ? enGoods(q2, other) : enGoods(q, it));
  /* "te G optima vendere": the best G, with the adjective agreeing (neuter plural acc. of optimus) */
  let latLine = fill(lat), enLine = fillEn(en);
  if (lat.includes('G optima')) { const adj = { m: 'optimos', f: 'optimas', n: 'optima' }[other.g]; latLine = latLine.replace(goodsPhrase(q2, other) + ' optima', other.accPl + ' ' + adj); enLine = enLine.replace('the best ' + enGoods(q2, other), 'the best ' + other.enPl); }
  G.c = { it, q, name, face, lat: latLine, en: enLine, basket: {}, total: q * it.price };
  drawStall(1);
}
function stallHTML(interactive) {
  return `<div class="stall"><div class="awning" aria-hidden="true"></div><div class="goods">${G.stock.map((g, i) => `<button class="good" data-i="${i}"${interactive ? '' : ' disabled'}><span class="pic" aria-hidden="true">${g.pic}</span><span class="nm lat">${esc(g.nom)}</span><span class="tag" title="${g.price} as${g.price === 1 ? '' : 'ses'} each">${roman(g.price)}</span>${G.c.basket[i] ? `<span class="cnt">${G.c.basket[i]}</span>` : ''}</button>`).join('')}</div></div>`;
}
function numbersCard() {
  return `<details class="ncard"${G.card ? ' open' : ''}><summary>Numbers card</summary><div class="nlist">${ONES.slice(1, 11).map((w, i) => `<span><b>${roman(i + 1)}</b> ${w}</span>`).join('')}${G.maxT > 10 ? ONES.slice(11, 20).map((w, i) => `<span><b>${roman(i + 11)}</b> ${w}</span>`).join('') + '<span><b>XX</b> viginti</span>' : ''}${G.maxT > 20 ? TENS.slice(3).map((w, i) => `<span><b>${roman((i + 3) * 10)}</b> ${w}</span>`).join('') : ''}</div>
    <p class="muted small">unus, duo and tres change their endings: <span class="lat">unum gladium, unam rosam · duos gladios, duas rosas, duo mala · tres gladios, tria mala</span>.</p></details>`;
}
function hud() { return `<div class="hud"><span>Customer <b>${G.n}</b> / 8</span><span>Purse <b>${G.money}</b> asses</span></div>`; }
function drawStall() {
  UI.topbar(TITLE, SUB, { level });
  const c = G.c;
  app.innerHTML = `${hud()}
    <div class="scene"><div class="cust"><div class="face" aria-hidden="true">${c.face}</div><div class="who">${esc(c.name)}</div></div>
      <div class="bubble lat" id="bub">${esc(c.lat)}</div></div>
    <div class="step">What does ${esc(c.name)} want? Tap the goods on your stall (tap again to add more), then hand them over.</div>
    ${stallHTML(true)}
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="clr">Start again</button><button class="btn primary big" id="hand">Hand them over</button></div>
    <div class="feedback" id="fb" role="status" style="text-align:center"></div>${numbersCard()}`;
  app.querySelector('.goods').onclick = e => { const b = e.target.closest('.good'); if (!b || b.disabled) return; const i = +b.dataset.i; c.basket[i] = (c.basket[i] || 0) + 1; refreshStall(); };
  $('clr').onclick = () => { c.basket = {}; refreshStall(); };
  $('hand').onclick = hand;
}
function refreshStall() { const s = app.querySelector('.stall'); s.outerHTML = stallHTML(true); app.querySelector('.goods').onclick = e => { const b = e.target.closest('.good'); if (!b) return; const i = +b.dataset.i; G.c.basket[i] = (G.c.basket[i] || 0) + 1; refreshStall(); }; }
function hand() {
  const c = G.c, keys = Object.keys(c.basket).filter(k => c.basket[k]);
  if (!keys.length) return UI.say($('fb'), 'Tap the goods on your stall first.', null);
  const want = G.stock.indexOf(c.it);
  const ok = keys.length === 1 && +keys[0] === want && c.basket[want] === c.q;
  const given = keys.map(k => enGoods(c.basket[k], G.stock[k])).join(' and ');
  if (window.Progress) Progress.record({ ok, ask: 'What does the customer want?', prompt: c.lat, answer: enGoods(c.q, c.it), given, lat: true, explain: `“${c.lat}” means “${c.en}”`, topic: 'num' });
  G.log.push({ ok, step: 'goods', lat: c.lat, en: c.en, given });
  app.querySelectorAll('.good, #hand, #clr').forEach(b => { b.disabled = true; });
  if (ok) UI.say($('fb'), `✓ <i>gratias!</i> “${esc(c.en)}”`, true);
  else UI.say($('fb'), `✗ ${esc(c.name)} wanted <b>${esc(enGoods(c.q, c.it))}</b> (<span class="lat">${esc(goodsPhrase(c.q, c.it))}</span>). “${esc(c.en)}” You swap them for the right ones.`, false);
  $('fb').insertAdjacentHTML('afterend', `<div class="row" style="justify-content:center"><button class="btn primary" id="nx">Now the price</button></div>`);
  $('nx').onclick = haggle; $('nx').focus();
}
function haggle() {
  const c = G.c, tot = c.total;
  /* the customer offers the price, more, or (most often) less */
  const r = Math.random();
  let offer = r < .25 ? tot : r < .4 ? Math.min(G.maxT, tot + 1 + LC.rnd(3)) : Math.max(1, tot - 1 - LC.rnd(Math.max(2, Math.ceil(tot / 3))));
  if (offer > 20 && [1, 2].includes(offer % 10)) offer = offer % 10 === 1 ? offer - 1 : offer + 1;
  if (offer === tot && r >= .25) offer = Math.max(1, tot - 1);
  c.offer = offer;
  const line = OFFER[lvKey()].replace('P', asses(offer));
  const near = LC.shuffle(LC.uniq([tot + 1, tot - 1, tot + 2, tot - 2].concat(G.maxT > 10 ? [tot + 10, tot - 10] : []).filter(n => n >= 2 && n <= G.maxT + (G.maxT > 10 ? 10 : 2) && n !== tot && n !== offer && (n <= 20 || ![1, 2].includes(n % 10))))).slice(0, 3);
  /* offering their own price back to them would make no sense, so then the full price is not one of the haggles */
  const counters = LC.shuffle((offer === tot ? [] : [tot]).concat(near).slice(0, 3));
  app.innerHTML = `${hud()}
    <div class="scene"><div class="cust"><div class="face" aria-hidden="true">${c.face}</div><div class="who">${esc(c.name)}</div></div>
      <div class="bubble lat">quanti constant? … ${esc(line)}</div></div>
    <div class="pricebox"><span class="pic">${c.it.pic}</span> ${c.q} × <span class="tag big">${roman(c.it.price)}</span> = your full price</div>
    <div class="step">Read the offer. Is it your full price or more? Then agree. If it is less, haggle with your full price.</div>
    <div class="opts"><button class="opt" data-a="yes"><span class="k">1</span><i>placet!</i> (Agreed!)</button>${counters.map((n, i) => `<button class="opt lat" data-n="${n}"><span class="k">${i + 2}</span>minime! ${esc(asses(n))}.</button>`).join('')}</div>
    <div class="feedback" id="fb" role="status"></div>${numbersCard()}`;
  const choose = b => {
    if (!b || b.disabled) return;
    app.querySelectorAll('.opt').forEach(x => { x.disabled = true; });
    const fair = offer >= tot, yes = b.dataset.a === 'yes', n = +b.dataset.n;
    let ok, earned, msg;
    if (yes && fair) { ok = true; earned = offer; msg = `✓ ${esc(c.name)} offered ${offer} (<span class="lat">${esc(asses(offer))}</span>): ${offer > tot ? 'more than' : 'just'} your price of ${tot}. <i>vale!</i>`; }
    else if (yes) { ok = false; earned = offer; msg = `✗ <span class="lat">${esc(asses(offer))}</span> is only ${offer}, but your price was ${tot}. You lost ${tot - offer} as${tot - offer === 1 ? '' : 'ses'}.`; }
    else if (fair) { ok = false; earned = 0; msg = `✗ <span class="lat">${esc(asses(offer))}</span> was ${offer}: already ${offer > tot ? 'more than' : ''} your price of ${tot}! ${esc(c.name)} is offended and walks off. <i>abeo!</i>`; }
    else if (n === tot) { ok = true; earned = tot; msg = `✓ ${esc(c.name)} offered only ${offer}. You asked for ${tot} (<span class="lat">${esc(asses(tot))}</span>). <i>esto!</i> (All right then!)`; }
    else if (n < tot) { ok = false; earned = n; msg = `✗ <span class="lat">${esc(asses(n))}</span> is ${n}: less than your price of ${tot}. ${esc(c.name)} happily pays ${n}.`; }
    else { ok = false; earned = 0; msg = `✗ <span class="lat">${esc(asses(n))}</span> is ${n}: more than your price of ${tot}! ${esc(c.name)} says <i>nimium!</i> (too much!) and leaves.`; }
    G.money += earned; b.classList.add(ok ? 'right' : 'wrong');
    if (window.Progress) Progress.record({ ok, ask: `Your price is ${tot}. The customer says this: agree or haggle?`, prompt: line, answer: fair ? 'placet!' : `minime! ${asses(tot)}.`, given: yes ? 'placet!' : `minime! ${asses(n)}.`, lat: true, explain: `${asses(offer)} = ${offer}; ${asses(tot)} = ${tot}.`, topic: 'num' });
    G.log.push({ ok, step: 'price', lat: line, en: `${offer} asses (your price ${tot})`, given: yes ? 'placet!' : asses(n) });
    UI.say($('fb'), msg + ` <b>+${earned}</b>`, ok);
    $('fb').insertAdjacentHTML('afterend', `<div class="row" style="justify-content:center"><button class="btn primary" id="nx">${G.n >= 8 ? 'Close the stall' : 'Next customer'}</button></div>`);
    $('nx').onclick = next; $('nx').focus();
  };
  app.querySelector('.opts').onclick = e => choose(e.target.closest('.opt'));
  G.keys = e => { const k = parseInt(e.key, 10); const bs = app.querySelectorAll('.opt'); if (k >= 1 && k <= bs.length) choose(bs[k - 1]); };
}
document.addEventListener('keydown', e => { if (G && G.keys && document.querySelector('.opt:not(:disabled)')) G.keys(e); });
function finish() {
  G.keys = null;
  let best = {}; try { best = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  const rec = G.money > (best[level] || 0); if (rec) { best[level] = G.money; try { localStorage.setItem(KEY, JSON.stringify(best)); } catch (e) {} }
  const bad = G.log.filter(l => !l.ok), right = G.log.length - bad.length;
  app.innerHTML = `<section class="panel result"><h2>Finis! The market closes</h2><div class="score">${G.money} asses</div>
    <p>${right} of ${G.log.length} right${rec ? ' · <b>your best market day at this level!</b>' : ''}</p>
    ${bad.length ? `<div class="review"><h3>Worth another look</h3><ul>${bad.map(l => `<li><span class="lat">${esc(l.lat)}</span><br><span class="muted">${esc(l.en)}</span></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Another market day</button><button class="btn" id="set">Change the level</button></div></section>`;
  if (right >= 14) UI.confetti();
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  $('again').onclick = start; $('set').onclick = setup;
}
setup();
})();
