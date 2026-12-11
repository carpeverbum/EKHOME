/* =====================================================================
   SPEED SORT (Celeriter! / Ταχέως!): words fall down a chute and the pupil
   sorts each one into the right bin before it lands: by case, number,
   person, tense, declension or part of speech. Tap a bin, press its
   number key, or swipe the falling word towards its bin.
   Three rounds of 40 seconds, each with a new way of sorting.
   Works for Latin and Greek: it uses LC.paradigm() from latin-core.js or
   greek-core.js for the forms, and the word lists for the vocabulary.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const GREEK = !!UI.greekInput;
const esc = UI.esc;
const TITLE = 'Speed Sort', SUB = GREEK ? 'Ταχέως! · sort the words before they land' : 'Celeriter! · sort the words before they land';
const topicOK = GREEK ? t => /^(voc_(noun|verb|adj)|v_pres|v_impf|v_fut|v_aor|n1|n2|n3)/.test(t.id)
  : t => /^(voc_(noun|verb|adj|adv)|v_pres|v_impf|v_perf|v_fut|v_plup|v_pass|n\d)/.test(t.id);
const OPTKEY = GREEK ? 'gk-speedsort-opts' : 'speedsort-opts';
const opt = { speed: 'medium' };
try { Object.assign(opt, JSON.parse(localStorage.getItem(OPTKEY) || '{}')); } catch (e) {}
const SPEED = { slow: 7000, medium: 5200, fast: 3800 };   /* ms to fall the whole chute at the start */
const ROUND_S = 40;
const bare = s => UI.norm(s);
const show = s => GREEK ? UI.gk(s) : s;
const ORD = ['1st', '2nd', '3rd', '4th', '5th'];
let G = null;

/* ---------- which ways of sorting the chosen grammar points allow ---------- */
const DECL_OF = GREEK ? { n1f: 1, n1m: 1, n2: 2, n3: 3 } : { n1_na: 1, n1_all: 1, n2_na: 2, n2_all: 2, n3: 3, n4: 4, n5: 5 };
function kindsFor(cfg) {
  const k = [], t = cfg.topics;
  const verbs = t.some(x => /^v_/.test(x)), nouns = t.some(x => /^n\d/.test(x));
  if (t.some(x => /^voc_/.test(x))) k.push('pos');
  if (verbs) { k.push('person', 'vnum'); if (LC.enabledTenses(cfg).length > 1) k.push('tense', 'tense'); }
  if (nouns) { k.push('case', 'case', 'nnum'); if (LC.uniq(t.map(x => DECL_OF[x]).filter(Boolean)).length > 1) k.push('decl'); }
  return k.length ? k : ['pos'];
}
/* ---------- a round: { title, bins: [label], items: [{ text, bin, why }] } ---------- */
function fromTables(cfg, kind, binOf, keep) {
  const items = [], seen = new Map();
  for (let i = 0; i < 6; i++) {
    const P = LC.paradigm(cfg, { kind: /^(case|nnum)$/.test(kind) ? 'noun' : 'verb', minCols: 4 });
    P.cells.forEach(row => row.forEach(c => {
      if (!c || !c.f || !c.faces) return;
      const bin = binOf(c); if (!bin || (keep && !keep(c))) return;
      const key = bare(c.f);
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(bin);
      items.push({ text: c.f, bin, why: `${c.f}: ${c.desc} (“${c.en}”)` });
    }));
  }
  /* a form that could go in two bins (puellae: genitive or dative) is left out */
  const out = [], used = new Set();
  items.forEach(it => { const k = bare(it.text); if (seen.get(k).size === 1 && !used.has(k)) { used.add(k); out.push(it); } });
  return out;
}
function makeRound(cfg, avoid) {
  let kinds = kindsFor(cfg); const k2 = kinds.filter(k => k !== avoid); if (k2.length) kinds = k2;
  for (let tries = 0; tries < 12; tries++) {
    const kind = LC.pick(kinds);
    let R = null;
    try { R = build(cfg, kind); } catch (e) { R = null; }
    if (R && R.bins.length >= 2 && R.items.length >= 8) {
      const binsUsed = R.bins.filter(b => R.items.some(i => i.bin === b));
      if (binsUsed.length >= 2) { R.bins = binsUsed; R.items = LC.shuffle(R.items); R.kind = kind; return R; }
    }
  }
  return null;
}
function build(cfg, kind) {
  if (kind === 'case') {
    const it = fromTables(cfg, kind, c => c.faces[1] === 'vocative' ? null : c.faces[1]);
    const order = ['nominative', 'accusative', 'genitive', 'dative', 'ablative'];
    return { title: 'Sort by case', bins: order.filter(b => it.some(i => i.bin === b)), items: it };
  }
  if (kind === 'nnum') return { title: 'Singular or plural?', bins: ['singular', 'plural'], items: fromTables(cfg, kind, c => c.faces[1] === 'vocative' ? null : c.faces[2]) };
  if (kind === 'vnum') return { title: 'Singular or plural?', bins: ['singular', 'plural'], items: fromTables(cfg, kind, c => (String(c.faces[1]).match(/(singular|plural)/) || [])[1]) };
  if (kind === 'person') return { title: 'Which person?', bins: ['1st person', '2nd person', '3rd person'], items: fromTables(cfg, kind, c => (String(c.faces[1]).match(/^(\S+ person)/) || [])[1]) };
  if (kind === 'tense') {
    const all = LC.enabledTenses(cfg), names = GREEK ? { pres: 'present', impf: 'imperfect', fut: 'future', aor: 'aorist' } : { pres: 'present', impf: 'imperfect', perf: 'perfect', fut: 'future', plup: 'pluperfect' };
    const pickT = LC.shuffle(all).slice(0, Math.min(all.length, 4)).sort((a, b) => all.indexOf(a) - all.indexOf(b)).map(t => names[t]);
    const it = fromTables(cfg, kind, c => String(c.faces[2]).split(' ')[0], c => pickT.includes(String(c.faces[2]).split(' ')[0]));
    return { title: 'Which tense?', bins: pickT, items: it };
  }
  if (kind === 'decl') {
    const decls = LC.uniq(cfg.topics.map(x => DECL_OF[x]).filter(Boolean)).sort();
    let items = [];
    if (GREEK) items = GK.vocabList('voc_noun', cfg).map(w => { const n = GK.NOUNS.find(x => x.nom === w.gk); const d = n && /^[123]/.test(n.t) ? +n.t[0] : 0; return { text: w.dict, bin: d, why: `${w.dict} (${w.en}): ${ORD[d - 1]} declension` }; });
    else { const T = LC.LEVEL[cfg.level].tier; items = LC.D.NOUNS.filter(n => n.tier <= T).map(n => ({ text: `${n.nom}, ${n.gen}`, bin: n.decl, why: `${n.nom}, ${n.gen} (${n.en}): ${ORD[n.decl - 1]} declension: the genitive singular is ${n.gen}.`})); }
    items = items.filter(i => decls.includes(i.bin)).map(i => Object.assign(i, { bin: ORD[i.bin - 1] + ' declension' }));
    return { title: 'Which declension?', bins: decls.map(d => ORD[d - 1] + ' declension'), items: LC.shuffle(items).slice(0, 60) };
  }
  /* parts of speech */
  let lists;
  if (GREEK) lists = [['noun', 'voc_noun'], ['verb', 'voc_verb'], ['adjective', 'voc_adj']].map(([n, t]) => [n, GK.vocabList(t, cfg).map(w => ({ w: w.gk, en: w.en }))]);
  else {
    const T = LC.LEVEL[cfg.level].tier;
    lists = [['noun', LC.D.NOUNS.filter(n => n.tier <= T).map(n => ({ w: n.nom, en: n.en }))], ['verb', LC.D.VERBS.filter(v => v.tier <= T).map(v => ({ w: v.lemma, en: v.gl || v.en }))],
      ['adjective', LC.kit.ADJ.filter(a => a.tier <= T).map(a => ({ w: a.lemma, en: a.en }))]];
    if (cfg.topics.includes('voc_adv')) lists.push(['adverb', LC.D.ADVERBS.filter(r => +r[2] <= T).map(r => ({ w: r[0], en: r[1] }))]);
  }
  lists = lists.filter(l => l[1].length);
  const count = {}; lists.forEach(([, l]) => l.forEach(x => { count[bare(x.w)] = (count[bare(x.w)] || 0) + 1; }));
  const items = [];
  lists.forEach(([n, l]) => LC.shuffle(l).slice(0, 18).forEach(x => { if (count[bare(x.w)] === 1 && !/[\s/]/.test(x.w)) items.push({ text: x.w, bin: n, why: `${x.w} (${x.en}) is ${/^[aeiou]/.test(n) ? 'an' : 'a'} ${n}.` }); }));
  return { title: 'Noun, verb or adjective?' + (lists.length > 3 ? ' Or adverb?' : ''), bins: lists.map(l => l[0]), items };
}

/* ---------- screens ---------- */
function setup() {
  UI.topbar(TITLE, SUB);
  app.innerHTML = `<section class="panel" id="lv"></section>
    <section class="panel"><h2>Speed</h2><div class="chips" id="sp">${['slow', 'medium', 'fast'].map(s => `<button class="chip" data-v="${s}" aria-pressed="${s === opt.speed}">${s}</button>`).join('')}</div>
    <p class="muted small">Sort each falling word into the right bin before it lands. Right: +1, and the words fall a little faster. Wrong: −1. Three rounds of ${ROUND_S} seconds, each with a new way of sorting.</p></section>
    <div class="row end"><button class="btn primary big" id="go">Start</button></div>`;
  UI.settingsPanel($('lv'), { filter: topicOK });
  $('sp').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; opt.speed = c.dataset.v; try { localStorage.setItem(OPTKEY, JSON.stringify(opt)); } catch (er) {} $('sp').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); };
  $('go').onclick = start;
}
function start() { G = { cfg: UI.cfgFor(topicOK), round: 0, score: 0, log: [], best: 0 }; nextRound(); }
function nextRound() {
  UI.topbar(TITLE, SUB, G.cfg);
  if (G.round >= 3) return finish();
  const R = makeRound(G.cfg, G.R && G.R.kind);
  if (!R) { app.innerHTML = '<section class="panel"><p>Sorry: these grammar points do not give enough words to sort. Try switching on more of them.</p><button class="btn" id="b">Back</button></section>'; $('b').onclick = setup; return; }
  G.round++; G.R = R; G.queue = R.items.slice(); G.time = ROUND_S; G.streak = 0; G.fall = SPEED[opt.speed];
  app.innerHTML = `<div class="ss-sign" id="tg">${esc(R.title)}</div>
    <div class="hud"><span>Round <b>${G.round}</b> / 3</span><span>Score <b id="sc">${G.score}</b></span><span>Streak <b id="st">0</b></span><span>Time <b id="tm">${G.time}</b></span></div>
    <div class="chute" id="ch"><div class="word" id="wd" hidden></div><div class="why" id="why" role="status"></div></div>
    <div class="bins b${R.bins.length}" id="bins">${R.bins.map((b, i) => `<button class="bin" data-i="${i}"><span class="k">${i + 1}</span>${esc(b)}</button>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn primary big" id="ready">Ready? Go!</button></div>`;
  $('ready').onclick = () => { $('ready').parentNode.remove(); run(); };
  $('bins').onclick = e => { const b = e.target.closest('.bin'); if (b) sort(+b.dataset.i); };
  /* swipe: let go of the word over a bin */
  const ch = $('ch'); let sx = null;
  ch.addEventListener('pointerdown', e => { sx = e.clientX; });
  ch.addEventListener('pointerup', e => {
    if (sx === null) return; const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) < 30 && e.pointerType === 'mouse') return;
    const bs = [...document.querySelectorAll('.bin')], x = e.clientX;
    let i = bs.findIndex(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right; });
    if (i < 0) i = x < bs[0].getBoundingClientRect().left ? 0 : bs.length - 1;
    if (Math.abs(dx) >= 30) sort(i);
  });
}
function keys(e) {
  if (!G || !G.live) return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= G.R.bins.length) { e.preventDefault(); sort(n - 1); }
}
document.addEventListener('keydown', keys);
function run() {
  G.live = true;
  G.timer = setInterval(() => { G.time--; $('tm').textContent = G.time; if (G.time <= 0) endRound(); }, 1000);
  drop();
}
function drop() {
  if (!G.live) return;
  if (!G.queue.length) G.queue = LC.shuffle(G.R.items);
  G.cur = G.queue.shift();
  const w = $('wd'); w.hidden = false; w.className = 'word lat'; w.textContent = show(G.cur.text);
  w.style.transition = 'none'; w.style.top = '0px';
  const h = $('ch').clientHeight - w.offsetHeight - 6;
  requestAnimationFrame(() => requestAnimationFrame(() => { w.style.transition = `top ${G.fall}ms linear`; w.style.top = h + 'px'; }));
  clearTimeout(G.landT);
  G.landT = setTimeout(landed, G.fall);
}
function landed() {
  if (!G.live || !G.cur) return;
  const it = G.cur; G.cur = null; G.streak = 0; $('st').textContent = 0;
  G.log.push({ it, kind: 'missed' });
  $('wd').className = 'word lat splat';
  $('why').innerHTML = `<span class="miss">Too slow! ${esc(show(it.text))} goes in <b>${esc(it.bin)}</b>.</span>`;
  setTimeout(drop, 650);
}
function sort(i) {
  if (!G.live || !G.cur) return;
  clearTimeout(G.landT);
  const it = G.cur, bin = G.R.bins[i], ok = bin === it.bin; G.cur = null;
  const w = $('wd'), b = document.querySelectorAll('.bin')[i];
  const top = w.offsetTop; w.style.transition = 'none'; w.style.top = top + 'px';
  if (window.Progress) Progress.record({ ok, ask: `${G.R.title} Which bin does it go in?`, prompt: it.text, answer: it.bin, given: bin, lat: true, explain: it.why, options: G.R.bins, topic: 'speedsort', topicLabel: 'Speed Sort: ' + G.R.title.replace(/\?.*$/, '?') });
  if (ok) {
    G.score++; G.streak++; G.best = Math.max(G.best, G.streak);
    G.fall = Math.max(1500, G.fall * 0.95);
    G.log.push({ it, kind: 'good' });
    const br = b.getBoundingClientRect(), wr = w.getBoundingClientRect();
    w.style.transition = 'transform .25s ease-in, opacity .25s'; w.style.transform = `translate(${br.left + br.width / 2 - (wr.left + wr.width / 2)}px, ${br.top - wr.top}px) scale(.5)`; w.style.opacity = '0';
    b.classList.add('yes'); setTimeout(() => b.classList.remove('yes'), 300);
    $('why').innerHTML = `<span class="ok">✓ ${esc(show(it.why))}</span>`;
    setTimeout(() => { w.style.transform = ''; w.style.opacity = ''; drop(); }, 280);
  } else {
    G.score--; G.streak = 0;
    G.log.push({ it, kind: 'bad', given: bin });
    w.className = 'word lat shake'; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400);
    $('why').innerHTML = `<span class="bad">✗ ${esc(show(it.why))} It goes in <b>${esc(it.bin)}</b>.</span>`;
    setTimeout(drop, 1100);
  }
  $('sc').textContent = G.score; $('st').textContent = G.streak;
}
function endRound() {
  G.live = false; clearInterval(G.timer); clearTimeout(G.landT); G.cur = null;
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="card" style="max-width:480px;text-align:center"><h2>Round ${G.round} over</h2><p style="font-size:1.3rem">Score so far: <b>${G.score}</b></p><button class="btn primary big" id="ok">${G.round < 3 ? 'Next round' : 'See results'}</button></div>`;
  document.body.appendChild(ov); $('ok').focus();
  $('ok').onclick = () => { ov.remove(); nextRound(); };
}
function finish() {
  const bad = G.log.filter(l => l.kind === 'bad'), missed = G.log.filter(l => l.kind === 'missed'), good = G.log.filter(l => l.kind === 'good');
  app.innerHTML = `<section class="panel result"><h2>${GREEK ? 'Τέλος!' : 'Finis!'}</h2><div class="score">${G.score}</div>
    <p>${good.length} sorted correctly · ${bad.length} in the wrong bin · ${missed.length} landed · best streak ${G.best}</p>
    ${bad.length || missed.length ? `<div class="review"><h3>Worth another look</h3><ul>${bad.map(l => `<li class="bad">${esc(show(l.it.why))} <span class="muted">(you chose ${esc(l.given)})</span></li>`).join('')}${missed.slice(0, 8).map(l => `<li>${esc(show(l.it.why))}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="set">Change the settings</button></div></section>`;
  if (G.score >= 25) UI.confetti();
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  $('again').onclick = start; $('set').onclick = setup;
}
setup();
})();
