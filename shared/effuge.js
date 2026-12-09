/* =====================================================================
   EFFUGE! the escape-room engine, shared by every escape on the Latin site
   and the Greek one. Load it after the site's data, core and ui.js (LC and
   UI must exist), and load ../shared/effuge.css with it.

   An escape is a set of 5 to 10 ROOMS around a central hall, the AULA (the
   αὐλή on the Greek site). Each room tests one grammar or vocabulary point:
   open its locks and it gives up one LETTER of a secret password. Pupils go
   back to the aula after every room, and either choose the next room or
   (in order mode) unlock the next room along. With every letter found, the
   jumbled letters make the password for the FINAL LOCK. Escaping shows a
   certificate to show the teacher.

   The rooms are made from the grammar points switched on in the settings,
   so only those points are ever tested. An escape can add its own
   signature rooms as well.

   Effuge.run(E) takes:
     id, title, sub, icon         name and top-bar subtitle; icon (an emoji)
     story, howto                 HTML for the opening screen
     filter(topic)                which grammar points can be switched on (default: all)
     intro: [html, …] or intro(G) the story, shown before the clock starts
     mission(G)                   optional: what the pupils must do, in the story's words
     places: [[name, icon, line], …]  themed names for the rooms made from grammar
                                  points, with a line of story for each
     special: [{ id, name, icon, line, task, when(G), make(G, room) }]
                                  signature rooms; make() returns a puzzle
     perRoom(G)                   locks in each room (default 3)
     maxRooms(G)                  most rooms (default by level, never more than 10)
     secs(G)                      seconds allowed per lock before the pace is applied
     collect, trayLabel, finalReady  words for what the rooms give, if not letters
     words: [[word, English], …]  themed passwords (any length 5–10); the site's
                                  vocabulary fills any gap
     finale(G)                    optional: a puzzle for the final lock instead of the password
     reward(G, room)              optional: HTML for what a room gives instead of a letter
     lastLock(G, room)            optional: the puzzle for the last lock of every room
     dress(G, puzzle, room)       optional: restyle every puzzle (labels for options…)
     prepare(G)                   optional: set up G.state before the rooms are made
     roomCount(G)                 optional: exactly this many rooms
     init(G)                      optional: after the rooms are made (may change room.letter)
     G.prize                      optional HTML for the certificate instead of the password
     scene(G)                     SVG of the escape; G.done rooms of G.total are open,
                                  G.room is the room you are in, G.last the last one
                                  finished. Mark the moving figure data-mover="me"
                                  and it glides to each new place.
     tick(G, el), caption(G)      optional: animate the scene; a line under it
     win(G), lose(G)              HTML for the end screens
     hintIcon, hintName           what a hint token looks like ('🪙', 'coin')
     clockIcon, lockIcon          emojis for the clock and for an open room
     doorStyle, finalStyle        'wood', 'bars', 'bronze' or 'chest' (a room can set style too)

   A puzzle is either
     { type: 'mcq', ask, prompt, lat, promptHTML?, options, optionsHTML?, labels?, answer, explain, hint? }
     { type: 'code', ask, promptHTML, answer: '47', explain, hint }
     { type: 'typed', ask, prompt, lat, answer (shown if wrong), check(text) → true/false, placeholder?, explain, hint }
   LC.question() objects are already 'mcq' puzzles.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, UI = root.UI;
const $ = id => document.getElementById(id);
const esc = s => UI.esc(s);
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const clock = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const GREEK = LC.LEVELS[0].id === 'l1';
const HUB = GREEK ? 'αὐλή' : 'aula';
const LANG = GREEK ? 'Greek' : 'Latin';
const PENALTY = 20;
const KEYS = '123456789';
const MIN_ROOMS = 5, MAX_ROOMS = 10;
const plain = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');

const PACES = [
  { id: 'relaxed', name: 'Relaxed', mult: 1.5 },
  { id: 'standard', name: 'Standard', mult: 1 },
  { id: 'tight', name: 'Against the clock', mult: 0.7 },
  { id: 'off', name: 'No timer', mult: 0 }
];
const ORDERS = [
  { id: 'free', name: 'Choose any room' },
  { id: 'order', name: 'One room after another' }
];
const OPTS_KEY = 'effuge-opts';
const REC_KEY = 'effuge-records';
/* Locks (questions) in each room: 5 at every CE and Scholarship level (and both Greek levels), 3 for Years 5 and 6.
   Hint tokens: 3 by default; a choice made on the opening screen is remembered for that level only. */
const CE_LEVELS = ['ce1', 'ce2', 'ce3', 'sch', 'l1', 'l2'];
const defaultHints = () => 3;
const hintsFor = (o, level) => (o.hintsBy && o.hintsBy[level] != null) ? o.hintsBy[level] : defaultHints(level);
function loadOpts() { const o = { pace: 'standard', hintsBy: {}, order: 'free', name: '' }; try { Object.assign(o, JSON.parse(localStorage.getItem(OPTS_KEY) || '{}')); } catch (e) {} return o; }
function saveOpts(o) { try { localStorage.setItem(OPTS_KEY, JSON.stringify(o)); } catch (e) {} }
function records() { try { return JSON.parse(localStorage.getItem(REC_KEY) || '{}'); } catch (e) { return {}; } }

/* a multiple-choice puzzle from a right answer and some wrong ones (at most n options) */
function mcq(o, n) {
  const wrongs = shuffle(uniq((o.wrongs || []).filter(w => w && w !== o.answer))).slice(0, (n || 4) - 1);
  return Object.assign({ type: 'mcq', explain: '' }, o, { options: shuffle([o.answer, ...wrongs]) });
}
/* LC.question for the game in progress */
function lcq(G, opts) {
  return LC.question(G.cfg, Object.assign({ seen: G.seen }, opts || {}));
}
const isWordList = t => LC.TOPIC[t] && LC.TOPIC[t].group === 'Word lists';
/* topics the generator can really make questions for (some are reading lists only) */
function workingTopics(cfg, list) {
  /* the Greek site's word-list switches choose vocabulary; they are not grammar points of their own */
  return (list || cfg.topics).filter(t => !isWordList(t)).filter(t => { try { const q = LC.question(cfg, { topic: t }); return q && q.topic === t; } catch (e) { return false; } });
}
const topicLabel = t => LC.TOPIC[t] ? LC.TOPIC[t].label : t;
const groupOf = t => LC.TOPIC[t] ? LC.TOPIC[t].group : '';

/* Share the topics out between n rooms, keeping each room to one group
   (vocabulary, verbs, nouns…) where it can, and the sentences till last. */
function shareTopics(topics, n) {
  const order = LC.TOPICS.map(t => t.id);
  const list = topics.slice().sort((a, b) => order.indexOf(a) - order.indexOf(b));
  if (!list.length || n <= 0) return [];
  let units = list.map(t => [t]);
  while (units.length > n) {
    /* merge the smallest neighbouring pair in the same group, or else the smallest pair */
    let best = -1, bestSize = 1e9;
    for (const same of [true, false]) {
      for (let i = 0; i < units.length - 1; i++) {
        if (same && groupOf(units[i][0]) !== groupOf(units[i + 1][0])) continue;
        const s = units[i].length + units[i + 1].length;
        if (s < bestSize) { best = i; bestSize = s; }
      }
      if (best >= 0) break;
    }
    units.splice(best, 2, units[best].concat(units[best + 1]));
  }
  /* too few grammar points for the rooms: the extra rooms revise them again */
  const base = units.slice();
  for (let i = 0; units.length < n; i++) units.push(base[i % base.length].slice());
  return units.map((ts, i) => ({ topics: ts, again: i >= base.length }));
}
function taskName(ts) {
  const labs = ts.map(topicLabel);
  return labs.length > 3 ? labs.slice(0, 2).join(' · ') + ` and ${labs.length - 2} more` : labs.join(' · ');
}

/* a password with as many letters as there are rooms */
function vocabWords(G) {
  const D = LC.D, tier = LC.LEVEL[G.cfg.level].tier, out = [];
  const ok = w => /^[a-zα-ω]+$/i.test(plain(w).replace(/ς/g, 'σ'));
  (D.NOUNS || []).forEach(n => { if (n.tier <= tier && !n.proper && !n.pl && ok(n.nom)) out.push([n.nom, n.en]); });
  (D.VERBS || []).forEach(v => { if (v.tier <= tier && v.lemma && ok(v.lemma)) out.push([v.lemma, v.gl || String(v.en).split(/,\s*/).map(x => 'I ' + x).join(', ')]); });
  (D.ADJECTIVES || []).forEach(a => { const w = a.lemma || (a.dict || '').split(' ')[0] || a.m; if (w && a.tier <= tier && ok(w)) out.push([w, a.en]); });
  return out;
}
function choosePassword(G, n) {
  const fit = list => list.filter(w => tiles(w[0]).length === n);
  /* on the Greek site, a themed password must be a word in the site's word lists */
  const known = GREEK ? new Set(vocabWords({ cfg: { level: LC.LEVELS[LC.LEVELS.length - 1].id } }).map(w => plain(w[0]))) : null;
  /* passwords used in the last few games (in any room) are skipped, so the same word does not keep coming back */
  let recent = []; try { recent = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) {}
  const fresh = list => list.filter(w => !recent.includes(plain(w[0])));
  const remember = w => { if (G.preview) return w; try { localStorage.setItem(RECENT_KEY, JSON.stringify([plain(w[0])].concat(recent.filter(x => x !== plain(w[0]))).slice(0, 30))); } catch (e) {} return w; };
  const themed = fit(E_words(G).filter(w => !known || known.has(plain(w[0]))));
  const v = fit(vocabWords(G)).filter(w => !themed.some(t => plain(t[0]) === plain(w[0])));
  /* a themed word if one is fresh (most of the time), otherwise any fresh word from the level's vocabulary */
  const ft = fresh(themed), fv = fresh(v);
  if (ft.length && (!fv.length || Math.random() < .6)) return remember(pick(ft));
  if (fv.length) return remember(pick(fv));
  if (themed.length || v.length) return remember(pick(themed.concat(v)));
  /* nothing fits: any word of the right length from any level */
  const all = fit(vocabWords({ cfg: { level: LC.LEVELS[LC.LEVELS.length - 1].id } }));
  return all.length ? pick(all) : [GREEK ? 'ἐλευθερία'.slice(0, n) : 'libertatem'.slice(0, n), 'freedom'];
}
const RECENT_KEY = 'effuge-recent-words';
let E_words = () => [];
/* the letters of a word, as capital tiles without accents */
function tiles(w) { return [...plain(w).toUpperCase().replace(/[^A-ZΑ-Ω]/g, '')]; }

function run(E) {
  const app = $('app');
  let G = null, timer = null, nowTimer = null;
  /* where each moving figure in the scene was last drawn, so it can glide to its new place */
  let movers = {}, glideUntil = 0;
  const opt = loadOpts();
  const hintIcon = E.hintIcon || '🪙', hintName = E.hintName || 'hint token';
  const recKey = cfg => (GREEK ? 'gk-' : '') + E.id + '-' + cfg.level;
  const filter = E.filter || (t => !GREEK || true);
  E_words = () => E.words || [];


  const styleOf = r => r.style || E.doorStyle || 'wood';
  const letterHTML = r => `<span class="ltr${r.letter.length > 1 ? ' word' : ''}">${esc(r.letter)}</span>`;
  /* the moment a room is finished: a key turns, and its door (gate, lid…) opens */
  function showUnlock(style, inside, caption, then) {
    const old = document.querySelector('.eff-unlock'); if (old) old.remove();
    const ov = document.createElement('div');
    ov.className = 'eff-unlock'; ov.setAttribute('role', 'status');
    ov.innerHTML = `<div class="box"><div class="cap">${esc(caption)}</div><div class="eff-keywrap ${style}">${doorArt(style, { size: 'big', inside })}<div class="eff-keyin">${keyArt('flip')}</div></div></div>`;
    document.body.appendChild(ov);
    let done = false;
    const close = () => { if (done) return; done = true; ov.classList.add('gone'); setTimeout(() => { ov.remove(); if (then) then(); }, 330); };
    ov.onclick = close;
    setTimeout(() => { const a = ov.querySelector('.eff-art'); if (a) a.classList.add('open'); }, 900);
    setTimeout(close, 3000);
  }
  function top(cfg) {
    UI.topbar(E.title, E.sub, cfg);
    const b = document.querySelector('#top .brand');
    if (b && E.icon && !b.querySelector('.gicon')) b.insertAdjacentHTML('afterbegin', `<span class="gicon" aria-hidden="true">${E.icon}</span>`);
  }
  const cfgNow = () => UI.cfgFor(filter);
  const perRoom = g => E.perRoom ? E.perRoom(g) : CE_LEVELS.includes(g.cfg.level) ? 5 : 3;
  const maxRooms = g => Math.min(MAX_ROOMS, E.maxRooms ? E.maxRooms(g) : (GREEK ? [7, 8] : [6, 7, 8, 9, 10, 10])[g.li] || 8);
  const secsPer = g => E.secs ? E.secs(g) : 50;
  const roundSecs = s => Math.max(60, Math.round(s / 15) * 15);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ---------------- the rooms ---------------- */
  function buildRooms(g) {
    const topics = g.preview ? g.cfg.topics.filter(t => !isWordList(t)) : workingTopics(g.cfg);
    const specials = (E.special || []).filter(s => { try { return !s.when || s.when(g); } catch (e) { return false; } });
    const max = maxRooms(g);
    const total = E.roomCount ? E.roomCount(g) : Math.max(MIN_ROOMS, Math.min(max, specials.length + topics.length));
    const sp = specials.slice(0, topics.length ? Math.max(1, total - 1) : total);
    const shares = shareTopics(topics.length ? topics : g.cfg.topics.filter(t => !isWordList(t)), total - sp.length);
    const places = (E.places || []).slice();
    const auto = shares.map((s, i) => {
      const pl = places[i % Math.max(1, places.length)] || [`Room ${i + 1}`, '🚪'];
      const sents = s.topics.every(t => groupOf(t) === 'Sentences');
      return { kind: 'topics', topics: s.topics, name: pl[0], icon: pl[1] || '🚪', line: pl[2] || '', task: (s.again ? 'More practice: ' : '') + taskName(s.topics), last: sents };
    });
    /* signature rooms go evenly among the others; sentence rooms go last */
    const rooms = auto.filter(r => !r.last);
    sp.forEach((s, i) => rooms.splice(Math.min(rooms.length, Math.round((i + 0.5) * (rooms.length + sp.length) / sp.length) - 0), 0, Object.assign({ kind: 'special' }, s)));
    auto.filter(r => r.last).forEach(r => rooms.push(r));
    return rooms.map((r, i) => Object.assign(r, { n: i, done: 0, solved: false, locks: perRoom(g) }));
  }
  function setupGame(cfg, preview) {
    const li = LC.lvIndex(cfg.level);
    const g = { cfg, li, state: {}, seen: new Set(), done: 0, frac: 0, preview: !!preview, mistakes: 0, hintsUsed: 0, log: [], pen: 0 };
    if (E.prepare) E.prepare(g);
    g.rooms = buildRooms(g);
    g.total = g.rooms.length;
    const [word, en] = choosePassword(g, g.total);
    g.word = word; g.wordEn = en; g.tiles = tiles(word);
    /* each room hides one letter, in a jumbled order */
    let order = shuffle(g.tiles.map((_, i) => i));
    if (g.total > 2) for (let k = 0; k < 5 && order.every((x, i) => x === i); k++) order = shuffle(order);
    g.rooms.forEach((r, i) => { r.letter = g.tiles[order[i]]; });
    try { if (E.init) E.init(g); } catch (e) { console.warn(e); }
    return g;
  }
  const totalLocks = g => g.rooms.reduce((s, r) => s + r.locks, 0) + 1;

  /* ---------------- opening screen ---------------- */
  function setup() {
    stop();
    document.onkeydown = null;
    top();
    const cfg = cfgNow();
    const rec = records()[recKey(cfg)];
    const pv = setupGame(cfg, true);
    app.innerHTML = `<section class="panel eff-intro">
        <div class="eff-scene eff-preview" aria-hidden="true">${E.scene(pv)}</div>
        <div class="eff-story">${E.story}</div>
      </section>
      <section class="panel" id="lv"></section>
      <section class="panel"><h2>The rooms <span>and the clock</span></h2>
        <div class="label">Rooms</div><div class="chips" id="order">${ORDERS.map(p => `<button class="chip" data-v="${p.id}" aria-pressed="${p.id === opt.order}">${esc(p.name)}</button>`).join('')}</div>
        <div class="label">Timer</div><div class="chips" id="pace">${PACES.map(p => `<button class="chip" data-v="${p.id}" aria-pressed="${p.id === opt.pace}">${esc(p.name)}</button>`).join('')}</div>
        <div class="label">${esc(cap(hintName))}s</div><div class="chips" id="hints">${[0, 1, 3, 5].map(n => `<button class="chip" data-v="${n}" aria-pressed="${n === hintsFor(opt, cfg.level)}">${n ? hintIcon.repeat(Math.min(n, 5)) + ' ' + n : 'None'}</button>`).join('')}</div>
        <div class="label"><label for="pname">Your name, for the certificate</label></div>
        <input id="pname" class="eff-name" maxlength="40" autocomplete="off" placeholder="Your name" value="${esc(opt.name || '')}">
        <div id="sum"></div>
      </section>
      <div class="row end"><button class="btn primary big" id="go">${esc(E.goLabel || 'Go in')}</button></div>
      <section class="panel"><h2>How to escape</h2>${E.howto || ''}
        <ul class="eff-rules">
          <li>You start in the <b>${HUB}</b>, the hall in the middle. Around it are ${MIN_ROOMS} to ${MAX_ROOMS} rooms, and each one tests a different grammar point that is switched on.</li>
          <li>Open all the locks in a room to find <b>one letter</b> of the password, then go back to the ${HUB}. ${opt.order === 'order' ? 'Each room unlocks the next one along.' : 'Choose any room next.'}</li>
          <li>With every letter found, unjumble them to open the <b>final lock</b> and escape. Then show your certificate to your teacher!</li>
          <li>A wrong answer costs you ${PENALTY} seconds, and you get a new question for the same lock.</li>
          <li>Stuck? Spend a ${esc(hintName)} ${hintIcon} to get rid of some wrong answers, to see the first step of a code, or to place a letter of the password.</li>
          <li>Escape with no mistakes and no ${esc(hintName)}s for three stars.</li>
        </ul>
        ${rec ? `<p class="eff-rec">Your best escape at ${esc(LC.LEVEL[cfg.level].name)}: ${'★'.repeat(rec.stars)}${'☆'.repeat(3 - rec.stars)} ${rec.left != null ? `with ${clock(rec.left)} to spare` : `in ${clock(rec.used)}`}.</p>` : ''}
      </section>`;
    const summary = () => {
      const c = cfgNow(), g = setupGame(c, true), p = PACES.find(x => x.id === opt.pace);
      const secs = roundSecs(totalLocks(g) * secsPer(g) * p.mult);
      $('sum').innerHTML = `<p class="muted small">${esc(LC.LEVEL[c.level].name)}: ${g.total} rooms of ${plural(g.rooms[0].locks, 'lock')} each${p.mult ? `, ${clock(secs)} on the clock` : ', no timer'}, ${plural(hintsFor(opt, c.level), hintName)}.</p>
        <ol class="eff-roomlist">${g.rooms.map(r => `<li><span aria-hidden="true">${r.icon}</span> <b>${esc(r.name)}</b>: ${esc(r.task)}</li>`).join('')}</ol>`;
      const el = document.querySelector('.eff-preview'); if (el) el.innerHTML = E.scene(g);
      const hv = hintsFor(opt, c.level);
      $('hints').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', Number(x.dataset.v) === hv));
    };
    UI.settingsPanel($('lv'), { filter, onChange: summary });
    const chips = (id, key, f) => $(id).addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; opt[key] = f(c.dataset.v); saveOpts(opt); $(id).querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); summary(); });
    chips('pace', 'pace', String); $('hints').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; opt.hintsBy = Object.assign({}, opt.hintsBy, { [cfgNow().level]: Number(c.dataset.v) }); saveOpts(opt); summary(); }); chips('order', 'order', String);
    $('pname').oninput = () => { opt.name = $('pname').value.trim(); saveOpts(opt); };
    summary();
    $('go').onclick = start;
  }

  /* ---------------- playing ---------------- */
  function start() {
    const cfg = cfgNow(), pace = PACES.find(p => p.id === opt.pace);
    G = setupGame(cfg, false);
    Object.assign(G, { hints: hintsFor(opt, cfg.level), timed: pace.mult > 0, order: opt.order, name: opt.name || '' });
    G.penalty = () => G.pen;
    G.timeTotal = roundSecs(totalLocks(G) * secsPer(G) * (pace.mult || 1));
    G.timeLeft = G.timeTotal;
    movers = {}; glideUntil = 0;
    top(cfg);
    stop();
    intro();
  }
  /* the story so far: shown before the clock starts */
  function intro() {
    G.where = 'intro'; G.t0 = Date.now();
    const paras = E.intro ? (typeof E.intro === 'function' ? E.intro(G) : E.intro) : [];
    app.innerHTML = `<section class="panel eff-stage"><div class="eff-scene" id="scene"></div></section>
      <section class="panel eff-tale">
        <h2>${esc(E.title)}</h2>
        ${paras.map((p, i) => `<p style="animation-delay:${(i * 0.45).toFixed(1)}s">${p}</p>`).join('')}
        <div class="eff-tale-task" style="animation-delay:${(paras.length * 0.45).toFixed(1)}s">
          <p><b>Your mission:</b> ${E.mission ? E.mission(G) : `get through all ${G.total} rooms, find a letter of the password in each, and open the final lock.`}</p>
          <ol class="eff-roomlist">${G.rooms.map(r => `<li><span aria-hidden="true">${r.icon}</span> <b>${esc(r.name)}</b>: ${esc(r.task)}</li>`).join('')}</ol>
          <p class="muted small">${G.timed ? `You have ${clock(G.timeTotal)}. The clock starts when you go in.` : 'There is no timer: take your time.'}</p>
        </div>
        <div class="row" style="justify-content:center"><button class="btn primary big" id="begin">${esc(E.beginLabel || 'Begin!')}</button></div>
      </section>`;
    drawScene();
    $('begin').onclick = begin; $('begin').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function begin() {
    G.t0 = Date.now(); G.started = new Date();
    aula();
    stop();
    timer = setInterval(tick, 1000);
    tick();
  }
  function stop() { if (timer) clearInterval(timer); timer = null; if (nowTimer) clearInterval(nowTimer); nowTimer = null; }
  function tick() {
    if (!G || G.over) return;
    const used = (Date.now() - G.t0) / 1000;
    if (G.timed) {
      G.timeLeft = G.timeTotal - used - G.penalty();
      if (G.timeLeft <= 0) { G.timeLeft = 0; hud(); return lose(false); }
    } else G.timeLeft = null;
    G.frac = G.timed ? Math.min(1, 1 - G.timeLeft / G.timeTotal) : 0;
    hud();
    const s = $('scene'); if (s) { s.style.setProperty('--t', G.frac.toFixed(3)); if (E.tick && Date.now() > glideUntil) { E.tick(G, s); glide(s, true); } }
  }
  /* Figures marked data-mover="…" in a scene glide (over about a second) from
     where they were last drawn to where they are now, instead of jumping. */
  function glide(s, quiet) {
    s.querySelectorAll('[data-mover]').forEach(g => {
      let b; try { b = g.getBBox(); } catch (e) { return; }
      if (!b || (!b.width && !b.height)) return;
      const id = g.dataset.mover, c = { x: b.x + b.width / 2, y: b.y + b.height / 2 }, old = movers[id];
      movers[id] = c;
      if (quiet || !old || (Math.abs(old.x - c.x) < 3 && Math.abs(old.y - c.y) < 3)) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ms = Math.round(Math.min(1600, 700 + Math.hypot(old.x - c.x, old.y - c.y) * 1.6));
      g.style.transition = 'none';
      g.style.transform = `translate(${(old.x - c.x).toFixed(1)}px, ${(old.y - c.y).toFixed(1)}px)`;
      g.getBoundingClientRect();
      requestAnimationFrame(() => requestAnimationFrame(() => { g.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.35,1)`; g.style.transform = 'translate(0px, 0px)'; }));
      glideUntil = Math.max(glideUntil, Date.now() + ms + 100);
    });
  }
  function hud() {
    const h = $('hud'); if (!h) return;
    const used = (Date.now() - G.t0) / 1000;
    const pct = G.timed ? Math.max(0, G.timeLeft) / G.timeTotal : 1;
    const canHint = G.hints && G.puzzle && !G.answered && G.where !== 'aula';
    h.innerHTML = `<div class="eff-clock${G.timed && pct < .2 ? ' low' : ''}" title="${G.timed ? 'Time left' : 'Time taken'}"><span class="ico" aria-hidden="true">${E.clockIcon || '⏳'}</span><b>${G.timed ? clock(G.timeLeft) : clock(used)}</b>${G.timed ? `<span class="bar"><i style="width:${(pct * 100).toFixed(1)}%"></i></span>` : '<span class="muted small">no timer</span>'}</div>
      <div class="eff-pips" aria-label="${G.done} of ${G.total} rooms done">${G.rooms.map(r => `<span class="pl${r.solved ? ' open' : G.room === r ? ' cur' : ''}" title="${esc(r.name)}">${padlock(r.solved)}</span>`).join('')}</div>
      <button class="btn eff-hintbtn" id="hint"${canHint ? '' : ' disabled'} title="Use a ${esc(hintName)}">${G.hints ? hintIcon.repeat(Math.min(G.hints, 5)) : '–'} <span>${plural(G.hints, esc(hintName))}</span></button>`;
    $('hint').onclick = useHint;
  }
  function drawScene(flash) {
    const s = $('scene'); if (!s) return;
    s.style.setProperty('--t', G.frac.toFixed(3));
    s.innerHTML = E.scene(G);
    if (flash) { s.classList.remove('flash-open', 'flash-wrong'); void s.offsetWidth; s.classList.add('flash-' + flash); }
    if (E.tick) E.tick(G, s);
    glide(s);
    if (E.caption && $('cap')) $('cap').innerHTML = E.caption(G);
  }
  const roomOpen = r => !r.solved && (G.order !== 'order' || G.rooms.every(x => x.n >= r.n || x.solved));
  const tray = () => `<div class="eff-tray" aria-label="Letters found so far">${G.rooms.map(r => `<span class="tile${r.solved ? ' got' : ''}${r.letter.length > 1 ? ' word' : ''}${r === G.just ? ' new' : ''}" title="${esc(r.name)}">${r.solved ? esc(r.letter) : '?'}</span>`).join('')}</div>`;

  /* the aula: the hall in the middle, with a door to every room */
  function aula(flash) {
    G.where = 'aula'; G.room = null; G.puzzle = null; document.onkeydown = null;
    const all = G.rooms.every(r => r.solved);
    app.innerHTML = `<div class="eff-hud panel" id="hud"></div>
      <section class="panel eff-stage"><div class="eff-scene" id="scene"></div><div class="eff-caption" id="cap"></div></section>
      <section class="panel eff-aula">
        <h2><span class="lat">${esc(GREEK ? 'ἡ αὐλή' : 'aula')}</span> <span>${GREEK ? 'the courtyard' : 'the hall'} · ${G.done} of ${G.total} rooms done</span></h2>
        <div class="eff-code-row"><div class="label">${esc(E.trayLabel || 'The password letters you have found')}</div>${tray()}</div>
        <div class="eff-doors">${G.rooms.map(r => {
          const open = roomOpen(r), st = r.solved ? 'solved' : open ? 'open' : 'shut';
          return `<button class="eff-door ${st}${r === G.just ? ' just' : ''}" data-r="${r.n}"${r.solved || !open ? ' disabled' : ''}>
            <span class="num">${r.n + 1}</span><span class="plaque" aria-hidden="true">${r.icon}</span>
            <span class="doorpic" aria-hidden="true">${doorArt(styleOf(r), { open: r.solved && r !== G.just, inside: r.solved ? letterHTML(r) : '', lock: !r.solved && !open })}</span>
            <b>${esc(r.name)}</b><span class="task">${esc(r.task)}</span>
            <span class="st">${r.solved ? `✓ ${r.letter.length > 1 || E.collect ? '' : 'letter '}<span class="tile got${r.letter.length > 1 ? ' word' : ''}">${esc(r.letter)}</span>` : open ? (r.done ? `${r.done} of ${r.locks} locks open: go back in` : `${plural(r.locks, 'lock')}`) : '🔒 Open the room before it first'}</span></button>`;
        }).join('')}
          <button class="eff-door final ${all ? 'open' : 'shut'}" id="final"${all ? '' : ' disabled'}><span class="keyrow" aria-hidden="true">${all ? keyArt() : ''}<span class="doorpic">${doorArt(E.finalStyle || 'bronze', { lock: true })}</span>${all ? keyArt('flip') : ''}</span><b>${esc(E.finalName || 'The final lock')}</b><span class="task">${all ? esc(E.finalReady || 'Every letter found: unjumble the password!') : `Find all ${G.total} ${esc(E.collect || 'letters')} first`}</span></button>
        </div>
      </section>
      <div class="row end"><button class="btn sm" id="quit">Give up and leave</button></div>`;
    app.querySelectorAll('.eff-door[data-r]').forEach(b => b.onclick = () => enter(G.rooms[+b.dataset.r]));
    $('final').onclick = finale;
    $('quit').onclick = () => { if (!G.over) lose(true); };
    drawScene(flash); hud();
    /* the door of the room just finished swings open as you come back into the aula */
    if (G.just) { const b = app.querySelector(`.eff-door[data-r="${G.just.n}"] .eff-art`); if (b) setTimeout(() => b.classList.add('open'), 250); }
    G.just = null;
    const first = app.querySelector('.eff-door.open'); if (first) first.focus({ preventScroll: true });
  }
  function enter(r) {
    G.where = 'room'; G.room = r;
    app.innerHTML = `<div class="eff-hud panel" id="hud"></div>
      <section class="panel eff-stage eff-mini"><div class="eff-scene" id="scene"></div></section>
      <section class="panel eff-roomhead"><span class="ico" aria-hidden="true">${r.icon}</span><div><h2>${esc(r.name)}</h2>${r.line ? `<p class="eff-roomline">${r.line}</p>` : ''}<div class="muted">${esc(r.task)}</div></div>
        <div class="eff-roompips" id="rp"></div></section>
      <section class="panel eff-puzzle" id="pz"></section>
      <div class="row end"><button class="btn sm" id="back">Back to the ${HUB}</button></div>`;
    $('back').onclick = () => aula();
    drawScene();
    nextLock();
  }
  function roomPips() {
    const r = G.room, el = $('rp'); if (!el || !r) return;
    el.innerHTML = Array.from({ length: r.locks }, (_, i) => `<span class="pl${i < r.done ? ' open' : i === r.done ? ' cur' : ''}" title="Lock ${i + 1}">${padlock(i < r.done - (r.springing ? 1 : 0))}</span>`).join('');
    /* the lock just opened springs open in front of you */
    if (r.springing) { const last = el.querySelectorAll('.eff-padlock')[r.done - 1]; r.springing = false; if (last) requestAnimationFrame(() => requestAnimationFrame(() => last.classList.add('open'))); }
  }
  function makePuzzle() {
    const r = G.room;
    let p = null;
    for (let i = 0; i < 6 && !p; i++) {
      try {
        p = E.lastLock && r.done === r.locks - 1 ? E.lastLock(G, r) : r.kind === 'special' ? r.make(G, r) : lcq(G, { topic: pick(r.topics) });
        if (p && r.kind === 'topics' && p.topic && r.topics.length && !r.topics.includes(p.topic)) p = null;
      } catch (e) { console.warn(e); p = null; }
    }
    if (!p) p = lcq(G);
    if (!p.type) p.type = 'mcq';
    if (E.dress) p = E.dress(G, p, r) || p;
    return p;
  }
  function nextLock() {
    G.answered = false; G.removed = [];
    G.puzzle = G.where === 'final' ? finalPuzzle() : makePuzzle();
    drawPuzzle(); roomPips(); hud();
  }
  function drawPuzzle(msg) {
    const p = G.puzzle, pz = $('pz');
    const head = G.where === 'final' ? (E.finalName || 'The final lock') : `Lock ${G.room.done + 1} of ${G.room.locks}`;
    const prompt = p.promptHTML != null ? p.promptHTML : (p.lat ? `<span class="lat">${esc(p.prompt)}</span>` : esc(p.prompt));
    const long = p.long || (p.options && p.options.some(x => String(x).length > 34));
    let body;
    if (p.type === 'code') {
      body = `<div class="eff-code" id="code">${p.answer.split('').map(() => '<span class="dig"></span>').join('')}</div>
        <div class="eff-pad" id="pad">${'1234567890'.split('').map(d => `<button class="btn" data-d="${d}">${d}</button>`).join('')}<button class="btn" data-d="back" title="Rub out">⌫</button><button class="btn primary" data-d="ok">Try the code</button></div>`;
    } else if (p.type === 'typed') {
      /* a typed answer (e.g. derivations): p.check(text) returns true or false; p.answer is shown if wrong */
      body = `<form class="eff-typed" id="tform" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0"><input type="text" id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(p.placeholder || 'Type your answer')}" aria-label="Your answer" style="font-size:1.25rem;padding:9px 12px;width:min(320px,90%);text-align:center"><button class="btn primary" type="submit">Try it</button></form>`;
    } else if (p.type === 'word') {
      body = `<div class="eff-slots" id="slots"></div><div class="eff-tray big" id="pool"></div>
        <div class="row" style="justify-content:center"><button class="btn sm" id="clear">Start again</button></div>`;
    } else {
      body = `<div class="opts${long ? ' long' : ''}${p.labels ? ' labelled' : ''}">${p.options.map((x, i) => `<button class="opt${p.optLat ? ' lat' : ''}" data-i="${i}"${G.removed.includes(i) ? ' disabled style="visibility:hidden"' : ''}><span class="k">${KEYS[i] || ''}</span>${p.labels ? `<span class="eff-lab">${esc(p.labels[i])}</span>` : ''}${p.optionsHTML ? p.optionsHTML[i] : esc(x)}</button>`).join('')}</div>`;
    }
    pz.innerHTML = `<div class="eff-lockhead">${head}</div>
      <div class="qbox"><div class="qask">${esc(p.ask || '')}</div><div class="qprompt${long ? ' long' : ''}">${prompt}</div>${p.note ? `<div class="eff-note">${p.note}</div>` : ''}${body}
      <div class="eff-hinttext" id="ht"${p.hintShown && p.hint ? '' : ' hidden'}>${p.hint ? `${hintIcon} ${p.hint}` : ''}</div>
      <div class="feedback" id="fb" role="status">${msg || ''}</div><div class="row" style="justify-content:center" id="after"></div></div>`;
    if (p.type === 'code') {
      G.typed = '';
      const show = () => $('code').querySelectorAll('.dig').forEach((d, i) => { d.textContent = G.typed[i] || ''; d.classList.toggle('on', i === G.typed.length); });
      const press = d => {
        if (G.answered) return;
        if (d === 'back') G.typed = G.typed.slice(0, -1);
        else if (d === 'ok') { if (G.typed.length === p.answer.length) answer(G.typed === p.answer, G.typed); return; }
        else if (G.typed.length < p.answer.length) G.typed += d;
        show();
        if (G.typed.length === p.answer.length && E.autoSubmit !== false) setTimeout(() => { if (!G.answered && G.typed.length === p.answer.length) answer(G.typed === p.answer, G.typed); }, 250);
      };
      $('pad').onclick = e => { const b = e.target.closest('[data-d]'); if (b) press(b.dataset.d); };
      document.onkeydown = e => { if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('back'); else if (e.key === 'Enter') press('ok'); };
      show();
    } else if (p.type === 'typed') {
      const tin = $('tin'); tin.focus();
      $('tform').onsubmit = e => { e.preventDefault(); if (G.answered || !tin.value.trim()) return; tin.disabled = true; answer(!!p.check(tin.value), tin.value.trim()); };
    } else if (p.type === 'word') {
      drawWord();
    } else {
      pz.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
      document.onkeydown = e => { const k = KEYS.indexOf(e.key); if (k >= 0 && k < p.options.length && !G.removed.includes(k)) choose(k); };
    }
  }
  /* the password puzzle: tap the jumbled letters into order */
  function drawWord() {
    const p = G.puzzle;
    $('slots').innerHTML = p.slots.map((k, i) => `<button class="tile slot${k == null ? ' empty' : ''}${p.fixed[i] ? ' fixed' : ''}" data-s="${i}"${k == null || p.fixed[i] || G.answered ? ' disabled' : ''}>${k == null ? '' : esc(p.letters[k])}</button>`).join('');
    $('pool').innerHTML = p.letters.map((l, k) => `<button class="tile" data-k="${k}"${p.slots.includes(k) || G.answered ? ' disabled style="visibility:hidden"' : ''}>${esc(l)}</button>`).join('');
    $('pool').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || G.answered) return; const i = p.slots.indexOf(null); if (i < 0) return; p.slots[i] = +b.dataset.k; drawWord(); if (!p.slots.includes(null)) setTimeout(checkWord, 250); };
    $('slots').onclick = e => { const b = e.target.closest('[data-s]'); if (!b || G.answered) return; p.slots[+b.dataset.s] = null; drawWord(); };
    $('clear').onclick = () => { if (G.answered) return; p.slots = p.slots.map((k, i) => p.fixed[i] ? k : null); drawWord(); };
    document.onkeydown = e => {
      if (G.answered) return;
      if (e.key === 'Backspace') { for (let i = p.slots.length - 1; i >= 0; i--) if (p.slots[i] != null && !p.fixed[i]) { p.slots[i] = null; break; } drawWord(); return; }
      const ch = plain(e.key).toUpperCase(); const k = p.letters.findIndex((l, j) => l === ch && !p.slots.includes(j));
      if (k >= 0) { const i = p.slots.indexOf(null); if (i >= 0) { p.slots[i] = k; drawWord(); if (!p.slots.includes(null)) setTimeout(checkWord, 250); } }
    };
  }
  function checkWord() {
    const p = G.puzzle; if (G.answered || p.slots.includes(null)) return;
    const given = p.slots.map(k => p.letters[k]).join('');
    answer(given === p.answer, given);
  }
  function finalPuzzle() {
    if (E.finale) { const p = E.finale(G); if (p) return Object.assign({ type: 'mcq' }, p); }
    const letters = G.rooms.map(r => r.letter);
    return { type: 'word', ask: `Put the ${G.total} letters you found in the right order.`, promptHTML: `The password is the ${LANG} for <b>“${esc(G.wordEn)}”</b>.`, prompt: G.wordEn,
      letters, slots: letters.map(() => null), fixed: letters.map(() => false), answer: G.tiles.join(''),
      explain: `${G.word}: ${G.wordEn}.`, hint: 'Each ' + hintName + ' puts one more letter in its right place.' };
  }
  function finale() {
    G.where = 'final'; G.room = null;
    app.innerHTML = `<div class="eff-hud panel" id="hud"></div>
      <section class="panel eff-stage"><div class="eff-scene" id="scene"></div><div class="eff-caption" id="cap"></div></section>
      <section class="panel eff-puzzle eff-final" id="pz"></section>
      <div class="row end"><button class="btn sm" id="back">Back to the ${HUB}</button></div>`;
    $('back').onclick = () => aula();
    drawScene();
    if (!G.finalPuzzle) G.finalPuzzle = finalPuzzle();
    G.answered = false; G.removed = []; G.puzzle = G.finalPuzzle;
    drawPuzzle(); hud();
  }
  function choose(i) {
    if (G.answered) return;
    const p = G.puzzle, ok = p.options[i] === p.answer;
    $('pz').querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (p.options[k] === p.answer) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); else b.classList.add('dim'); });
    answer(ok, p.options[i]);
  }
  function answer(ok, given) {
    const p = G.puzzle; G.answered = true; document.onkeydown = null;
    G.log.push({ ok, p, given });
    if (root.Progress) { try { const txt = p.prompt != null && p.prompt !== ''; root.Progress.record({ ok, given: given == null ? '' : String(given), prompt: txt ? p.prompt : (p.promptHTML || ''), html: !txt, answer: txt ? p.answer : esc(p.answer), ask: p.ask, options: txt && p.type === 'mcq' && !p.optionsHTML ? p.options : null, explain: p.explain, topic: p.topic || ('escape:' + E.title), topicLabel: p.topicLabel || (p.topic && LC.TOPIC[p.topic] ? LC.TOPIC[p.topic].label : E.title), lat: p.lat }); } catch (e) {} }
    const fb = $('fb');
    const praise = pick(E.praise || (GREEK ? ['Εὖ γε!', 'Καλῶς!', 'Ἄριστα!', 'Εὖ!'] : ['Recte!', 'Optime!', 'Bene!', 'Euge!']));
    if (ok) {
      if (p.type === 'code') $('code').classList.add('right');
      if (G.where === 'final') {
        UI.say(fb, `${praise} The final lock springs open!`, true);
        if ($('slots')) $('slots').classList.add('right');
        return setTimeout(() => showUnlock(E.finalStyle || 'bronze', `<span class="ltr">${E.icon || '☀️'}</span>`, E.finalOpen || `${E.finalName || 'The final lock'}: open!`, win), 700);
      }
      const r = G.room; r.done++; r.springing = true;
      if (E.onRight) E.onRight(G, p);
      roomPips(); hud();
      if (r.done >= r.locks) {
        r.solved = true; G.done++; G.just = r; G.last = r;
        UI.say(fb, `${praise}${p.explain ? ` <span class="muted">${esc(p.explain)}</span>` : ''}`, true);
        const reward = E.reward ? E.reward(G, r) : `Behind the last lock is a letter of the password: <span class="tile got big">${esc(r.letter)}</span>`;
        $('after').innerHTML = `<div class="eff-reward">${reward}</div><button class="btn primary" id="out">Back to the ${HUB}</button>`;
        $('out').onclick = () => aula('open'); $('out').focus();
        document.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aula('open'); } };
        setTimeout(() => { if (!G.over && G.room === r) showUnlock(styleOf(r), letterHTML(r), `${r.name}: unlocked!`); }, 500);
        return;
      }
      UI.say(fb, `${praise} ${E.openLine ? E.openLine(G) : 'The lock opens.'}${p.explain ? ` <span class="muted">${esc(p.explain)}</span>` : ''}`, true);
      setTimeout(() => { if (!G.over && G.where === 'room' && G.room === r) nextLock(); }, p.explain && p.explain.length > 60 ? 2600 : 1700);
    } else {
      G.mistakes++;
      G.pen = (G.pen || 0) + (G.timed ? PENALTY : 0);
      if (E.onWrong) E.onWrong(G, p);
      const stop = /[.!?]$/.test(p.answer) ? '' : '.';
      const right = p.type === 'word' ? 'Those letters do not make the password.' : p.type === 'code' ? `The code was <b>${esc(p.answer)}</b>.` : `The answer was <b>${p.optionsHTML ? p.optionsHTML[p.options.indexOf(p.answer)] : esc(p.answer)}</b>${stop}`;
      UI.say(fb, `${E.wrongLine ? E.wrongLine(G) : (GREEK ? 'Οἴμοι! The lock holds.' : 'Eheu! The lock holds.')}${G.timed ? ` <b>−${PENALTY} seconds.</b>` : ''} ${right} ${p.type !== 'word' && p.explain ? esc(p.explain) : ''}`, false);
      if (p.type === 'code') $('code').classList.add('wrong');
      if (p.type === 'word') $('slots').classList.add('wrong');
      tick();
      if (G.over) return;
      $('after').innerHTML = `<button class="btn primary" id="again">${esc(E.retryLabel || 'Try this lock again')}</button>`;
      const again = () => {
        if (p.type === 'word') { p.slots = p.slots.map((k, i) => p.fixed[i] ? k : null); G.answered = false; drawPuzzle(); hud(); }
        else if (G.where === 'final') { G.finalPuzzle = finalPuzzle(); G.answered = false; G.removed = []; G.puzzle = G.finalPuzzle; drawPuzzle(); hud(); }
        else nextLock();
      };
      $('again').onclick = again; $('again').focus();
      document.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); again(); } };
    }
    hud();
  }
  function useHint() {
    const p = G.puzzle;
    if (!G.hints || G.answered || !p || G.where === 'aula') return;
    if (p.type === 'word') {
      /* put the next letter in its right place */
      const i = p.fixed.findIndex(f => !f); if (i < 0) return;
      const want = p.answer[i];
      const placed = p.slots.map((k, j) => p.fixed[j] ? k : null);
      const k = p.letters.findIndex((l, j) => l === want && !placed.includes(j));
      if (k < 0) return;
      p.slots = placed; p.slots[i] = k; p.fixed[i] = true;
      G.hints--; G.hintsUsed++; p.hintShown = true;
      drawPuzzle(); hud();
      if (!p.slots.includes(null)) setTimeout(checkWord, 250);
      return;
    }
    G.hints--; G.hintsUsed++;
    if (p.type === 'mcq') {
      const wrong = p.options.map((x, i) => i).filter(i => p.options[i] !== p.answer && !G.removed.includes(i));
      const left = p.options.length - G.removed.length;
      const n = left > 6 ? Math.floor(wrong.length / 2) : left >= 4 ? 2 : left === 3 ? 1 : 0;
      shuffle(wrong).slice(0, n).forEach(i => G.removed.push(i));
    }
    p.hintShown = true;
    if (p.type === 'mcq' && !p.hint && G.removed.length === 0) p.hint = 'No wrong answers left to take away: it is one of these two!';
    drawPuzzle();
    hud();
  }
  function stars() { return G.mistakes === 0 && G.hintsUsed === 0 ? 3 : G.mistakes <= 2 ? 2 : 1; }
  function win() {
    G.over = true; G.escaped = true; G.done = G.total; stop(); document.onkeydown = null;
    const used = Math.round((Date.now() - G.t0) / 1000), st = stars();
    const recs = records(), k = recKey(G.cfg), old = recs[k];
    const better = !old || st > old.stars || (st === old.stars && (G.timed ? (old.left == null || G.timeLeft > old.left) : (old.used == null || used < old.used)));
    if (better) { recs[k] = { stars: st, left: G.timed ? Math.round(G.timeLeft) : null, used: G.timed ? null : used }; try { localStorage.setItem(REC_KEY, JSON.stringify(recs)); } catch (e) {} }
    const d = new Date();
    const date = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const topics = uniq(G.rooms.flatMap(r => r.kind === 'topics' ? r.topics : [])).map(topicLabel);
    const cert = `<section class="panel eff-cert" aria-label="Certificate of escape">
        <div class="eff-cert-top">${E.icon || '🗝️'} <span>${GREEK ? 'ἘΞΕΦΥΓΕΝ' : 'EVASIT'}</span> ${E.icon || '🗝️'}</div>
        <p class="eff-cert-who">${G.name ? `<b>${esc(G.name)}</b> escaped from` : 'Escaped from'}</p>
        <h2 class="eff-cert-title">${esc(E.title)}</h2>
        <p class="eff-cert-pass">${G.prize || `Password: <span class="eff-tray">${G.tiles.map(l => `<span class="tile got">${esc(l)}</span>`).join('')}</span> <span class="muted">(${esc(G.word)}: ${esc(G.wordEn)})</span>`}</p>
        <div class="eff-stars" aria-label="${st} stars">${'★'.repeat(st)}<span>${'☆'.repeat(3 - st)}</span></div>
        <dl class="eff-cert-facts">
          <div><dt>Level</dt><dd>${esc(LC.LEVEL[G.cfg.level].name)}</dd></div>
          <div><dt>Rooms</dt><dd>${G.total} of ${G.total}</dd></div>
          <div><dt>${G.timed ? 'Time to spare' : 'Time taken'}</dt><dd>${G.timed ? clock(G.timeLeft) : clock(used)}</dd></div>
          <div><dt>Mistakes</dt><dd>${G.mistakes}</dd></div>
          <div><dt>${esc(cap(hintName))}s used</dt><dd>${G.hintsUsed}</dd></div>
          <div><dt>Timer</dt><dd>${esc(PACES.find(p => p.mult === 0 ? !G.timed : p.id === opt.pace).name)}</dd></div>
        </dl>
        ${topics.length ? `<p class="eff-cert-topics"><b>Grammar practised:</b> ${topics.map(esc).join(' · ')}</p>` : ''}
        <p class="eff-cert-when">${esc(date)} · <span id="nowclock"></span></p>
        <p class="eff-cert-show">Show this screen to your teacher!</p>
      </section>`;
    end(true, cert, better && old ? '<p class="eff-endline"><b>A new best for you!</b></p>' : '');
    const nc = () => { const el = $('nowclock'); if (el) el.textContent = 'shown at ' + new Date().toLocaleTimeString('en-GB'); };
    nc(); nowTimer = setInterval(nc, 1000);
    UI.confetti();
  }
  function lose(gaveUp) {
    G.over = true; G.caught = true; G.gaveUp = gaveUp; stop(); document.onkeydown = null;
    end(false, '', `<p class="eff-endline">You finished ${G.done} of ${G.total} rooms.</p>`);
  }
  function end(won, cert, extra) {
    G.where = 'end';
    if (!won) G.frac = 1;
    const wrongs = G.log.filter(x => !x.ok && x.p.type !== 'word');
    app.innerHTML = `${won ? cert : ''}
      <section class="panel eff-stage eff-end ${won ? 'won' : 'lost'}"><div class="eff-scene" id="scene"></div></section>
      <section class="panel result"><h2>${won ? (E.winTitle || (GREEK ? 'Ἐξέφυγες! You escaped!' : 'Evasisti! You escaped!')) : (E.loseTitle || (GREEK ? 'Ἑάλως! You were caught!' : 'Captus es! You were caught!'))}</h2>
        <div class="eff-endtext">${won ? E.win(G) : E.lose(G)}</div>${extra}
        <div class="row" style="justify-content:center"><button class="btn primary big" id="again">${won ? 'Play again' : 'Try again'}</button><button class="btn" id="set">Change the level or timer</button><a class="btn" href="${GREEK ? '../#ekphyge' : '../#effuge'}">Other escape rooms</a></div>
      </section>
      ${wrongs.length ? `<section class="panel"><h2>Look again <span>the locks that held</span></h2><ul class="eff-review">${wrongs.map(x => `<li>${x.p.promptHTML != null ? x.p.promptHTML : (x.p.lat ? `<span class="lat">${esc(x.p.prompt)}</span>` : esc(x.p.prompt))}<br><span class="muted">${esc(x.p.ask || '')}</span> → <b>${x.p.type === 'mcq' && x.p.optionsHTML ? x.p.optionsHTML[x.p.options.indexOf(x.p.answer)] : esc(x.p.answer)}</b>${x.p.explain ? ` <span class="muted">${esc(x.p.explain)}</span>` : ''}</li>`).join('')}</ul></section>` : ''}`;
    drawScene();
    $('again').onclick = start;
    $('set').onclick = setup;
    window.scrollTo(0, 0);
  }
  setup();
  /* for testing in the browser console: Effuge.game() is the game in progress */
  root.Effuge.game = () => G;
  root.Effuge.enter = n => enter(G.rooms[n]);
  root.Effuge.finale = () => finale();
}


/* ---------------- pictures: doors, gates, keys and locks ----------------
   Drawn as layers of HTML and SVG so a door leaf can really swing open in 3D.
   Styles: 'wood' (planked door, iron straps, studs and hinges), 'bars' (an
   iron portcullis that rises), 'bronze' (double temple doors with studs and
   ring handles), 'chest' (a strongbox whose lid lifts). */
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="effWood" x1="0" x2="1"><stop offset="0" stop-color="#7a4a22"/><stop offset=".5" stop-color="#9a6232"/><stop offset="1" stop-color="#6e4019"/></linearGradient>
  <linearGradient id="effWoodDk" x1="0" x2="1"><stop offset="0" stop-color="#5a3415"/><stop offset="1" stop-color="#7a4a22"/></linearGradient>
  <linearGradient id="effIron" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5d636b"/><stop offset="1" stop-color="#2f3338"/></linearGradient>
  <linearGradient id="effBronze" x1="0" x2="1"><stop offset="0" stop-color="#8a5a1c"/><stop offset=".45" stop-color="#d9a441"/><stop offset=".55" stop-color="#e8bc5e"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient>
  <linearGradient id="effBrass" x1="0" x2="1"><stop offset="0" stop-color="#b07a1e"/><stop offset=".5" stop-color="#f2c75c"/><stop offset="1" stop-color="#a06d18"/></linearGradient>
  <linearGradient id="effStone" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9dcc0"/><stop offset="1" stop-color="#c8b48c"/></linearGradient>
  <radialGradient id="effGlow" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffd56f"/><stop offset="1" stop-color="#e0a030"/></radialGradient>
  <clipPath id="effArch"><path d="M6 150V46A44 44 0 0 1 94 46V150Z"/></clipPath>
</defs></svg>`;
function ensureDefs() { if (!document.getElementById('effWood')) document.body.insertAdjacentHTML('afterbegin', DEFS); }
const studs = (xs, ys, r) => xs.flatMap(x => ys.map(y => `<circle cx="${x}" cy="${y}" r="${r || 2.2}" fill="#2b2b2b" stroke="#8a8f96" stroke-width=".8"/>`)).join('');
const keyhole = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k || 1})"><rect x="-6" y="-9" width="12" height="18" rx="2" fill="url(#effBrass)" stroke="#6b4a10" stroke-width="1"/><circle cx="0" cy="-2" r="2.4" fill="#1a1208"/><path d="M-1.3-1h2.6l1 6h-4.6z" fill="#1a1208"/></g>`;
const LEAF = {
  /* one planked door, hinged on the left */
  wood: () => `<svg viewBox="0 0 100 150" preserveAspectRatio="none"><path d="M6 150V46A44 44 0 0 1 94 46V150Z" fill="url(#effWood)" stroke="#3d2210" stroke-width="3"/>
    <g clip-path="url(#effArch)" stroke="#4a2a10" stroke-width="2" opacity=".75">${[22, 39, 56, 73].map(x => `<path d="M${x} 0V150"/>`).join('')}</g>
    <g clip-path="url(#effArch)" opacity=".18" stroke="#000">${[14, 31, 48, 65, 82].map((x, i) => `<path d="M${x} ${20 + i * 7}q3 20 0 40M${x + 4} ${80 + i * 5}q-3 18 0 30" fill="none"/>`).join('')}</g>
    <g clip-path="url(#effArch)">${[44, 112].map(y => `<rect x="0" y="${y}" width="100" height="9" fill="url(#effIron)"/>${studs([14, 30, 46, 62, 78, 90], [y + 4.5])}`).join('')}</g>
    ${[44, 112].map(y => `<path d="M2 ${y + 1}h20a4 4 0 0 1 0 7H2z" fill="#2f3338" stroke="#111" stroke-width="1"/><circle cx="4" cy="${y + 4.5}" r="3.5" fill="#3a3f45" stroke="#111"/>`).join('')}
    <circle cx="78" cy="84" r="8" fill="none" stroke="#2f3338" stroke-width="3.2"/><circle cx="78" cy="76" r="3.2" fill="#3a3f45" stroke="#111"/>
    ${keyhole(78, 100)}</svg>`,
  /* an iron portcullis that rises */
  bars: () => `<svg viewBox="0 0 100 150" preserveAspectRatio="none">
    <g stroke="#4a4f56" stroke-width="7" stroke-linecap="square">${[12, 30, 50, 70, 88].map(x => `<path d="M${x} 4V140"/>`).join('')}</g>
    <g stroke="#2f3338" stroke-width="5">${[24, 62, 100].map(y => `<path d="M6 ${y}H94"/>`).join('')}</g>
    ${studs([12, 30, 50, 70, 88], [24, 62, 100], 2.4)}
    <g fill="#2f3338">${[12, 30, 50, 70, 88].map(x => `<path d="M${x - 4} 138h8l-4 12z"/>`).join('')}</g>
    <g stroke="#b4bac2" stroke-width="2" opacity=".8">${[12, 30, 50, 70, 88].map(x => `<path d="M${x - 1.5} 6V136"/>`).join('')}</g></svg>`,
  /* half of a pair of bronze temple doors; side 'l' or 'r' */
  bronze: side => `<svg viewBox="0 0 50 150" preserveAspectRatio="none"><rect x="1" y="1" width="48" height="148" fill="url(#effBronze)" stroke="#5a3a0c" stroke-width="2"/>
    ${[[6, 8, 38, 60], [6, 78, 38, 64]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="none" stroke="#7a4e14" stroke-width="2.2"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="1" fill="#000" opacity=".08"/>`).join('')}
    ${studs([11, 25, 39], [14, 38, 62, 84, 108, 134], 1.8)}
    <g transform="translate(${side === 'l' ? 41 : 9} 76)"><circle r="7" fill="none" stroke="#5a3a0c" stroke-width="3"/><circle cy="-7" r="4" fill="url(#effBrass)" stroke="#5a3a0c"/></g></svg>`,
  /* the lid of a strongbox */
  chest: () => `<svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M4 40V20Q60-6 116 20V40Z" fill="url(#effWood)" stroke="#3d2210" stroke-width="3"/>
    ${[18, 60, 102].map(x => `<path d="M${x - 5} 40V${x === 60 ? 8 : 14}h10V40" fill="url(#effIron)" stroke="#111" stroke-width="1"/>`).join('')}${studs([18, 60, 102], [30], 1.8)}</svg>`
};
/* the frame round a door, and what you see through it when it opens */
function doorArt(style, opts) {
  ensureDefs();
  opts = opts || {};
  const st = LEAF[style] ? style : 'wood';
  const inside = `<div class="eff-through">${opts.inside || ''}</div>`;
  if (st === 'chest') {
    return `<div class="eff-art chest${opts.open ? ' open' : ''}${opts.size ? ' ' + opts.size : ''}">
      <svg class="frame" viewBox="0 0 120 150"><ellipse cx="60" cy="140" rx="56" ry="8" fill="#000" opacity=".18"/>
        <rect x="4" y="62" width="112" height="76" rx="3" fill="url(#effWood)" stroke="#3d2210" stroke-width="3"/>
        <rect x="8" y="58" width="104" height="10" fill="url(#effGlow)" opacity="${opts.open ? 1 : 0}"/>
        ${[18, 102].map(x => `<path d="M${x - 6} 62V138h12V62" fill="url(#effIron)" stroke="#111"/>`).join('')}<rect x="4" y="96" width="112" height="9" fill="url(#effIron)"/>${studs([18, 40, 80, 102], [100.5], 1.8)}
        ${keyhole(60, 82, 1.3)}</svg>
      ${inside}<div class="leaf lid">${LEAF.chest()}</div></div>`;
  }
  const frame = st === 'bronze'
    ? `<svg class="frame" viewBox="0 0 120 170"><path d="M0 170V14h120V170" fill="url(#effStone)" stroke="#a08458" stroke-width="2"/><path d="M-2 14L60 0L122 14Z" fill="#e9dcc0" stroke="#a08458" stroke-width="2"/>
        <rect x="10" y="18" width="100" height="152" fill="#1d140b"/>${[4, 112].map(x => `<rect x="${x}" y="18" width="4" height="152" fill="#cdb995"/>`).join('')}</svg>`
    : `<svg class="frame" viewBox="0 0 120 170"><path d="M0 170V50A60 58 0 0 1 120 50V170Z" fill="url(#effStone)" stroke="#a08458" stroke-width="2"/>
        ${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (i / 8); return `<path d="M${60 - Math.cos(a) * 50} ${54 - Math.sin(a) * 50}L${60 - Math.cos(a) * 60} ${54 - Math.sin(a) * 60}" stroke="#a08458" stroke-width="1.5"/>`; }).join('')}
        <path d="M10 170V54A50 50 0 0 1 110 54V170Z" fill="#1d140b"/>${[70, 100, 130].map(y => `<path d="M0 ${y}h10M110 ${y}h10" stroke="#a08458" stroke-width="1.5"/>`).join('')}
        <rect x="6" y="164" width="108" height="6" fill="#bfa77a"/></svg>`;
  const leaves = st === 'bronze' ? `<div class="leaf l">${LEAF.bronze('l')}</div><div class="leaf r">${LEAF.bronze('r')}</div>` : `<div class="leaf">${LEAF[st]()}</div>`;
  return `<div class="eff-art ${st}${opts.open ? ' open' : ''}${opts.size ? ' ' + opts.size : ''}">${frame}<div class="opening">${inside}${leaves}</div>${opts.lock ? `<div class="eff-artlock">${padlock(false)}</div>` : ''}</div>`;
}
/* a padlock, shut or sprung open */
function padlock(open) {
  ensureDefs();
  return `<svg class="eff-padlock${open ? ' open' : ''}" viewBox="0 0 40 48" aria-hidden="true">
    <path class="shackle" d="M10 22V14a10 10 0 0 1 20 0v8" fill="none" stroke="#6b7078" stroke-width="5" stroke-linecap="round"/>
    <rect x="4" y="20" width="32" height="26" rx="5" fill="url(#effBrass)" stroke="#6b4a10" stroke-width="1.6"/>
    <circle cx="20" cy="30" r="3.4" fill="#2a1a06"/><path d="M18.6 31h2.8l1 8h-4.8z" fill="#2a1a06"/></svg>`;
}
/* a proper key: a bow to hold, a shaft, and bits cut to fit the lock */
function keyArt(cls) {
  ensureDefs();
  return `<svg class="eff-key ${cls || ''}" viewBox="0 0 120 44" aria-hidden="true">
    <g fill="url(#effBrass)" stroke="#6b4a10" stroke-width="1.6">
      <path d="M20 4a18 18 0 1 0 .01 0Zm0 9a9 9 0 1 1-.01 0Z" fill-rule="evenodd"/>
      <rect x="36" y="18.5" width="72" height="7" rx="2"/>
      <path d="M88 25h6v10h-6zM98 25h8v14h-4v-5h-4z"/>
    </g><circle cx="20" cy="22" r="4" fill="none" stroke="#f9e3a0" stroke-width="1" opacity=".7"/></svg>`;
}

/* ---------------- small SVG helpers for the scenes ---------------- */
const SVG = {
  mix: (a, b, t) => a + (b - a) * t,
  /* an emoji placed in an SVG */
  emo: (x, y, s, e, extra) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central" ${extra || ''}>${e}</text>`,
  /* a drawn person (shared/visuals.js) in Roman or Greek dress, centred on x, y and about s high;
     falls back to the emoji if the drawings have not loaded */
  who: (x, y, s, name, e, extra) => (window.EK && EK.ART[name])
    ? `<g ${extra || ''}>${EK.place(name, x, y - s * 0.05, s * 1.45)}</g>`
    : SVG.emo(x, y, s, e, extra),
  /* the player: the pupil's own avatar (chosen in My Progress) if they have one,
     with mood (an emoji such as 😱 or 🙌) beside it when caught or escaped;
     otherwise the drawn person, or the mood emoji on its own, as before */
  me: (x, y, s, name, e, extra, mood) => {
    const av = window.EK && EK.placeMe ? EK.placeMe(x, y - s * 0.1, s * 1.5) : '';
    if (!av) return mood ? SVG.emo(x, y, s, mood, extra) : SVG.who(x, y, s, name, e, extra);
    return `<g ${extra || ''}><ellipse cx="${x}" cy="${(y + s * 0.72).toFixed(1)}" rx="${(s * 0.45).toFixed(1)}" ry="${(s * 0.1).toFixed(1)}" fill="#000" opacity=".25"/>${av}${mood ? SVG.emo(x + s * 0.65, y - s * 0.65, s * 0.65, mood) : ''}</g>`;
  },
  /* a small door for a scene: a planked leaf in its doorway, swung open (light showing) when open is true */
  door: (x, y, w, h, open, style) => {
    ensureDefs();
    const leaf = (LEAF[style] || LEAF.wood)().replace('<svg ', `<svg x="${open ? x : x}" y="${y}" width="${open ? w * 0.22 : w}" height="${h}" `);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${open ? 'url(#effGlow)' : '#1d140b'}"/>${leaf}`;
  },
  /* text with a white halo, for labels on busy backgrounds */
  label: (x, y, s, t, fill, extra) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${fill || '#3a2608'}" stroke="#fffaf0" stroke-width="${s / 4}" paint-order="stroke" font-family="Cinzel, Georgia, serif" font-weight="700" ${extra || ''}>${t}</text>`
};

root.Effuge = { run, doorArt, padlock, keyArt, mcq, lcq, workingTopics, shareTopics, tiles, SVG, rnd, pick, shuffle, uniq, esc, clock, GREEK, HUB };
})(window);
