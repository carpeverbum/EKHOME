/* =====================================================================
   VOCAB TRAINER (Latin: Verba Discenda · Greek: Λέξεις μανθανόμεναι).
   Used by vocab-trainer/index.html and greek/vocab-trainer/index.html,
   after the language's data, core, ui and ../shared/trainer-lang.js.

   Spaced repetition on the Common Entrance word lists. Every word sits in
   a box from 0 to 5. A right answer moves it up a box, and it comes back
   after a longer gap (box 1: tomorrow, 2: in 2 days, 3: 4 days, 4: 8 days,
   5: 16 days). A wrong answer sends it back to box 0: it comes back later
   in the same session and again tomorrow. Each session starts with the
   words that are due, then adds new words.

   Pupils choose the word lists (by level), the parts of speech, and within
   those the declension, gender, conjugation and so on. Answers are cards
   (turn over and say whether you knew it), multiple choice, typed, or
   "step by step": multiple choice for new words, typed once a word is in
   box 2. Every answer goes to Progressus meus / Ἡ προκοπή μου.

   A teacher (password entered) can make a link that opens the trainer on
   chosen words for a class. Links from the Teacher's Desk (?lv=…&t=voc_…)
   work too. Everything is kept in this browser; nothing is sent anywhere.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, UI = root.UI, TL = root.TL, GK = root.GK;
const G = TL.GREEK;
const $ = id => document.getElementById(id);
const esc = s => UI.esc(s);
const pick = LC.pick, shuffle = LC.shuffle;
const app = $('app');
const TITLE = G ? 'Vocab Trainer' : 'Vocab Trainer';
const SUB = G ? 'Λέξεις μανθανόμεναι · learn the word lists' : 'Verba Discenda · learn the word lists';
const DAY = 86400000, GAP = [0, 1, 2, 4, 8, 16];
const SKEY = TL.storeKey('vocabTrainer-settings'), BKEY = TL.storeKey('vocabTrainer-boxes'), SETKEY = TL.storeKey('vocabTrainer-set');
const MODES = [['steps', 'Step by step', 'Multiple choice for new words, then typed answers once you know a word a little'],
  ['cards', 'Flashcards', 'Turn the card over and say honestly whether you knew it'],
  ['choice', 'Multiple choice', 'Choose from four answers'], ['typed', 'Typed answers', 'Type the meaning or the ' + TL.LANG + ' word']];
const DIRS = [['to-en', TL.LANG + ' → English'], ['to-lang', 'English → ' + TL.LANG], ['both', 'Both ways']];
const STATUS = [['new', 'New', '#a8b0a3'], ['learning', 'Learning', '#e2655a'], ['nearly', 'Getting there', '#f2a93b'], ['secure', 'Secure', '#6fbf73']];

/* ---------------- saved state ---------------- */
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const level = () => UI.loadSettings().level;
function setLevel(lv) { const s = UI.loadSettings(); s.level = lv; UI.saveSettings(s); }
function loadSt() {
  const s = read(SKEY, null) || {};
  if (!Array.isArray(s.lists) || !s.lists.length || s.lv !== level()) { s.lists = TL.listsFor(level()); s.lv = level(); }
  s.pos = Array.isArray(s.pos) ? s.pos : [];
  s.subs = s.subs && typeof s.subs === 'object' ? s.subs : {};
  if (!MODES.some(m => m[0] === s.mode)) s.mode = 'steps';
  if (!DIRS.some(d => d[0] === s.dir)) s.dir = 'both';
  if (![10, 20, 30].includes(s.n)) s.n = 20;
  if (s.src !== 'mine') s.src = 'lists';
  return s;
}
let st = loadSt();
const saveSt = () => write(SKEY, st);
let boxes = read(BKEY, {});
const MKEY = TL.storeKey('vocabTrainer-mine');
let mine = read(MKEY, null) || {};
if (typeof mine.text !== 'string') mine.text = '';
if (!Array.isArray(mine.ids)) mine.ids = [];
const saveMine = () => write(MKEY, mine);
const saveBoxes = () => write(BKEY, boxes);

/* ---------------- a link from the teacher ---------------- */
const TOPIC_POS = G ? { voc_noun: ['noun'], voc_verb: ['verb'], voc_adj: ['adjective'], voc_other: ['adverb', 'conjunction', 'preposition', 'pronoun', 'number', 'other'], voc_gcse: [] }
  : { voc_noun: ['noun'], voc_verb: ['verb'], voc_adj: ['adjective'], voc_adv: ['adverb'], voc_conj: ['conjunction'], voc_prep: ['preposition'], voc_other: ['pronoun', 'question', 'number'], voc_gcse: ['other'] };
(function fromLink() {
  const u = TL.freshLink(); if (!u) return;
  const lv = u.get('lv');
  if (lv && LC.LEVEL[lv]) { setLevel(lv); st.lv = lv; st.lists = TL.listsFor(lv); }
  let set = false;
  if (u.get('vt')) {
    set = true; st.src = 'lists';
    const L = (u.get('lists') || '').split(',').map(Number).filter(n => TL.LISTS.some(l => l.tier === n));
    if (L.length) st.lists = L;
    st.pos = (u.get('pos') || '').split(',').filter(p => TL.POS_OF[p]);
    st.subs = {};
    TL.POS.forEach(p => p.subs.forEach(sb => { const v = (u.get(sb.key) || '').split(',').filter(x => sb.opts.some(o => o[0] === x)); if (v.length) st.subs[sb.key] = v; }));
    if (MODES.some(m => m[0] === u.get('mode'))) st.mode = u.get('mode');
    if (DIRS.some(d => d[0] === u.get('dir'))) st.dir = u.get('dir');
    if ([10, 20, 30].includes(+u.get('n'))) st.n = +u.get('n');
  } else if (u.get('t')) {
    const ts = u.get('t').split(',').filter(t => TOPIC_POS[t]);
    if (ts.length) { set = true; st.src = 'lists'; st.pos = [...new Set(ts.flatMap(t => TOPIC_POS[t]))]; st.subs = {}; if (ts.includes('voc_gcse')) st.lists = TL.LISTS.map(l => l.tier); }
  }
  saveSt();
  if (set) { try { sessionStorage.setItem(SETKEY, '1'); } catch (e) {} }
})();
const teacherSet = () => { try { return sessionStorage.getItem(SETKEY) === '1'; } catch (e) { return false; } };

/* ---------------- the words chosen ---------------- */
const listsShown = () => TL.LISTS.filter(l => !l.teacher || TL.isTeacher() || level() === 'gcse' || st.lists.includes(l.tier));
function chosen() {
  if (st.src === 'mine') return myWords();
  return TL.words().filter(w => st.lists.includes(w.tier) && (!st.pos.length || st.pos.includes(w.pos)) && TL.fitsSub(w, subsFor(w.pos)));
}
/* sub-group filters only apply to the part of speech they belong to */
function subsFor(pos) { const p = TL.POS_OF[pos], o = {}; (p ? p.subs : []).forEach(sb => { if (st.subs[sb.key] && st.subs[sb.key].length) o[sb.key] = st.subs[sb.key]; }); return o; }
const boxOf = w => (boxes[w.id] ? boxes[w.id].b : -1);
function statusOf(w) { const b = boxOf(w); return b < 0 ? 'new' : b <= 1 ? 'learning' : b <= 3 ? 'nearly' : 'secure'; }
const isDue = (w, now) => boxes[w.id] && boxes[w.id].due <= now;
const weak = list => list.filter(w => boxes[w.id] && boxes[w.id].w > 0 && boxes[w.id].b <= 2).sort((a, b) => (boxes[b.id].w - boxes[b.id].r) - (boxes[a.id].w - boxes[a.id].r));
/* the start of tomorrow, so a word learnt at 4 pm is due again in the morning */
function dueAfter(days) { if (!days) return Date.now(); const d = new Date(); d.setHours(4, 0, 0, 0); return d.getTime() + days * DAY; }

/* ---------------- my own words: a pupil types a list, the trainer finds them ---------------- */
/* every spelling a pupil might type for a word: the headword, its principal parts,
   a noun's genitive, an adjective's other endings; Greek with or without the article */
const ARTS = ['ο', 'η', 'το', 'οι', 'αι', 'τα'];
let INDEX = null;
function index() {
  if (INDEX) return INDEX;
  INDEX = new Map();
  const add = (k, w, main) => {
    k = TL.normT(k); if (!k) return;
    const keys = [k]; const sp = k.split(' ');
    if (G && sp.length > 1 && ARTS.includes(sp[0])) keys.push(sp.slice(1).join(' '));
    keys.forEach(x => { if (!INDEX.has(x)) INDEX.set(x, []); const a = INDEX.get(x); if (!a.some(e => e.w === w)) a.push({ w, main }); });
  };
  TL.words().forEach(w => {
    add(w.head, w, true);
    w.ans.forEach(a => String(a).split(/\s*\/\s*|,\s*/).forEach(x => add(x, w, true)));
    String(w.pp).split(/,\s*/).forEach(x => add(x.replace(/\s+sum$/, ''), w, false));
    String(w.dict).split(/,\s*/).forEach(x => { if (/\.$|\+|^-|\(irregular\)/.test(x.trim())) return; add(x.replace(/\(.*?\)/g, ''), w, false); });
  });
  return INDEX;
}
/* the words typed: split at commas, semicolons and new lines (and spaces, if a group is not a word) */
function findWords(text) {
  const I = index(), found = [], missing = [], seen = new Set();
  const take = list => list.forEach(e => { if (!seen.has(e.w.id)) { seen.add(e.w.id); found.push(e.w); } });
  /* a headword beats a principal part ("vici" is not the same as "vinco" if vicus is meant), but both are kept when nothing else fits */
  const look = t => { const k = TL.normT(t); if (!k || !I.has(k)) return null; const L = I.get(k), m = L.filter(e => e.main); return m.length ? m : L; };
  text.split(/[,;\n\r]+/).map(x => x.trim()).filter(Boolean).forEach(chunk => {
    let bits = chunk.split(/\s+/).filter(Boolean);
    /* Greek: "ὁ ἄνθρωπος" or "ἄνθρωπος, ὁ": the article is not a word to learn here */
    if (G && bits.length > 1) bits = bits.filter(x => !ARTS.includes(TL.normT(x)));
    const whole = look(chunk) || look(bits.join(' '));
    if (whole) return take(whole);
    if (bits.length > 1) bits.forEach(b => { const r = look(b); if (r) take(r); else if (TL.normT(b)) missing.push(b); });
    else if (TL.normT(chunk)) missing.push(chunk);
  });
  return { found, missing: [...new Set(missing)] };
}
/* "did you mean...?" for a word that is not on the lists: the nearest headwords */
function suggest(t) {
  const k = TL.normT(t); if (!k) return [];
  const max = k.length >= 7 ? 2 : 1, out = [];
  index().forEach((L, key) => { const d = TL.lev(key, k); if (d <= max) L.forEach(e => out.push([d, e.main ? 0 : 1, e.w.head])); });
  return [...new Set(out.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(o => o[2]))].slice(0, 3);
}
const byId = () => new Map(TL.words().map(w => [w.id, w]));
function myWords() { const M = byId(); return mine.ids.map(id => M.get(id)).filter(Boolean); }
function saveTyped(text) {
  const r = findWords(text);
  mine.text = text; mine.ids = r.found.map(w => w.id); mine.missing = r.missing; saveMine();
  return r;
}
function minePanel() {
  const list = myWords(), missing = Array.isArray(mine.missing) ? mine.missing : [];
  const eg = G ? 'λύω, ἡ κώμη, καλός' : 'porto, rego, mulier';
  return `<section class="panel vt-mine"><h2>My own words <span>type the words you want to practise</span></h2>
    <p class="small">Type the ${TL.LANG} words, with a comma or a new line between them, like this: <span class="lat">${esc(eg)}</span>. Just the word is enough: the trainer finds the meaning and everything else.</p>
    <textarea id="mineText" class="vt-mine-text" rows="4" aria-label="My own words" placeholder="${esc(eg)}">${esc(mine.text)}</textarea>
    <div class="row end" style="margin-top:8px">${list.length ? '<button class="btn" id="mineClear">Clear my list</button>' : ''}<button class="btn primary" id="mineFind">Find my words</button></div>
    ${missing.length ? `<div class="vt-notfound"><p><b>Not found${missing.length > 1 ? ` (${missing.length})` : ''}:</b> these are not on the word lists. Check the spelling, or leave them out.</p>
      <ul>${missing.map(m => { const sg = suggest(m); return `<li><span class="lat">${esc(m)}</span>${sg.length ? ` · did you mean ${sg.map(x => `<button class="chip vt-sugg" data-from="${esc(m)}" data-to="${esc(x)}">${esc(x)}</button>`).join(' ')}?` : ''}</li>`; }).join('')}</ul></div>` : ''}
    ${list.length ? `<div class="label">Found ${list.length} word${list.length === 1 ? '' : 's'}</div><ul class="vt-found">${list.map(w => `<li><span class="lat">${esc(w.dict)}</span> <span class="muted">${esc(w.en)}</span></li>`).join('')}</ul>` : ''}
  </section>`;
}
function mineWire() {
  const ta = $('mineText'); if (!ta) return;
  if (G && UI.greekInput) UI.greekInput(ta);
  $('mineFind').onclick = () => { saveTyped(ta.value); setup(); const t = $('mineText'); if (t) t.focus(); };
  if ($('mineClear')) $('mineClear').onclick = () => { mine = { text: '', ids: [], missing: [] }; saveMine(); setup(); };
  app.querySelectorAll('.vt-sugg').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const from = b.dataset.from, to = b.dataset.to;
    const parts = ta.value.split(/([,;\n\r]+)/).map(p => p.trim() === from ? p.replace(from, to) : p);
    let text = parts.join('');
    if (text === ta.value) text = ta.value.split(/(\s+)/).map(p => p === from ? to : p).join('');
    saveTyped(text); setup();
  });
}

/* ---------------- the setup page ---------------- */
function chipRow(name, opts, on, multi) {
  return `<div class="chips" role="group" aria-label="${esc(name)}">${opts.map(([v, l, t]) => `<button class="chip" data-${name}="${esc(v)}" aria-pressed="${multi ? on.includes(v) : on === v}"${t ? ` title="${esc(t)}"` : ''}>${esc(l)}</button>`).join('')}</div>`;
}
function statusBar(list) {
  const n = list.length || 1, c = Object.fromEntries(STATUS.map(s => [s[0], 0]));
  list.forEach(w => c[statusOf(w)]++);
  return `<div class="vt-bar" aria-hidden="true">${STATUS.map(([k, , col]) => c[k] ? `<span style="width:${c[k] / n * 100}%;background:${col}"></span>` : '').join('')}</div>
    <div class="vt-key">${STATUS.map(([k, l, col]) => `<span><i style="background:${col}"></i>${l}: <b>${c[k]}</b></span>`).join('')}</div>`;
}
function setup() {
  UI.topbar(TITLE, SUB, { level: level() });
  const list = chosen(), now = Date.now(), due = list.filter(w => isDue(w, now)).length, fresh = list.filter(w => !boxes[w.id]).length, wk = weak(list).length;
  const lv = level();
  const posOpts = TL.POS.filter(p => TL.words().some(w => w.pos === p.id && st.lists.includes(w.tier))).map(p => [p.id, p.label]);
  const subRows = TL.POS.filter(p => p.subs.length && (st.pos.length ? st.pos.includes(p.id) : false)).map(p => p.subs.map(sb => {
    const present = sb.opts.filter(o => TL.words().some(w => w.pos === p.id && st.lists.includes(w.tier) && String(w.sub[sb.key] || '').includes(o[0])));
    return present.length > 1 ? `<div class="vt-sub"><span class="label">${esc(p.label)}: ${esc(sb.label.toLowerCase())}</span>${chipRow('sub-' + sb.key, present, st.subs[sb.key] || [], true)}</div>` : '';
  }).join('')).join('');
  const M = st.src === 'mine';
  app.innerHTML = `${teacherSet() && !M ? `<div class="vt-set">📌 Your teacher has chosen these words. You can still change them below.</div>` : ''}
    <div class="vt-src">${chipRow('src', [['lists', 'The word lists', 'Choose by level, word list and part of speech'], ['mine', 'My own words', 'Type in the words you want to practise']], st.src)}</div>
    ${M ? minePanel() : `<section class="panel"><h2>Level <span>sets the word lists below to everything up to that level</span></h2>
      ${chipRow('lv', (LC.levelsFor ? LC.levelsFor(lv) : LC.LEVELS).map(l => [l.id, l.name]), lv)}
      <div class="label">Word lists</div>${chipRow('list', listsShown().map(l => [String(l.tier), l.label]), st.lists.map(String), true)}
      <div class="label">Parts of speech <span class="muted small" style="text-transform:none;letter-spacing:0">(none chosen = all of them)</span></div>
      ${chipRow('pos', posOpts, st.pos, true)}
      ${subRows ? `<div class="vt-subs">${subRows}<p class="muted small">Choose none in a row to have all of them.</p></div>` : ''}
    </section>`}
    <section class="panel"><h2>Your words <span>${list.length} word${list.length === 1 ? '' : 's'} chosen</span></h2>
      ${list.length ? statusBar(list) : `<p class="muted">${M ? 'No words yet. Type some in the box above and press “Find my words”.' : 'No words match. Choose another word list or part of speech.'}</p>`}
      <p class="muted small">${due ? `<b>${due}</b> word${due === 1 ? ' is' : 's are'} due for revision today. ` : 'Nothing is due for revision today. '}${fresh ? `${fresh} word${fresh === 1 ? '' : 's'} you have not met yet.` : 'You have met every word here.'}</p>
      <div class="label">How to answer</div>${chipRow('mode', MODES, st.mode)}
      <p class="muted small" id="modeAbout">${esc(MODES.find(m => m[0] === st.mode)[2])}.</p>
      <div class="label">Which way?</div>${chipRow('dir', DIRS, st.dir)}
      <div class="label">Words per session</div>${chipRow('n', [['10', '10'], ['20', '20'], ['30', '30']], String(st.n))}
      <div class="row end" style="margin-top:12px">
        <button class="btn" id="browse"${list.length ? '' : ' disabled'}>See the words</button>
        <button class="btn" id="weakGo"${wk ? '' : ' disabled'} title="Words you have got wrong and do not know yet">Practise my weak words${wk ? ` (${wk})` : ''}</button>
        <button class="btn primary big" id="go"${list.length ? '' : ' disabled'}>Start</button></div>
    </section>
    ${TL.isTeacher() && !M ? teacherPanel() : ''}`;
  mineWire();
  app.onclick = onSetupClick;
  $('go') && ($('go').onclick = () => start('due'));
  $('weakGo') && ($('weakGo').onclick = () => start('weak'));
  $('browse') && ($('browse').onclick = browse);
  if ($('tcopy')) $('tcopy').onclick = () => { const i = $('tlink'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } $('tcopy').textContent = 'Copied'; };
}
function onSetupClick(e) {
  const b = e.target.closest('.chip'); if (!b || b.classList.contains('vt-sugg')) return;
  const d = b.dataset;
  const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : arr.concat([v]);
  if (d.src) { st.src = d.src; }
  else if (d.lv) { setLevel(d.lv); st.lv = d.lv; st.lists = TL.listsFor(d.lv); }
  else if (d.list != null) { const n = +d.list, L = toggle(st.lists, n); if (L.length) st.lists = L.sort((a, b) => a - b); }
  else if (d.pos) { st.pos = toggle(st.pos, d.pos); }
  else if (d.mode) st.mode = d.mode;
  else if (d.dir) st.dir = d.dir;
  else if (d.n) st.n = +d.n;
  else { const k = Object.keys(d).find(x => x.startsWith('sub')); if (!k) return;
    const key = k.replace(/^sub/, '').replace(/^./, c => c.toLowerCase()); st.subs[key] = toggle(st.subs[key] || [], d[k]); }
  saveSt(); setup();
}

/* the teacher's link for a class */
function teacherLink() {
  const u = new URL(location.href.split('?')[0].split('#')[0]);
  const from = new URLSearchParams(location.search).get('from'); if (from) u.searchParams.set('from', from);
  u.searchParams.set('vt', '1'); u.searchParams.set('lv', level()); u.searchParams.set('lists', st.lists.join(','));
  if (st.pos.length) u.searchParams.set('pos', st.pos.join(','));
  TL.POS.forEach(p => p.subs.forEach(sb => { if (st.pos.includes(p.id) && st.subs[sb.key] && st.subs[sb.key].length) u.searchParams.set(sb.key, st.subs[sb.key].join(',')); }));
  u.searchParams.set('mode', st.mode); u.searchParams.set('dir', st.dir); u.searchParams.set('n', String(st.n));
  return u.href.replace(/%2C/g, ',');
}
function teacherPanel() {
  return `<section class="panel vt-teacher"><h2>For your class <span>teachers only</span></h2>
    <p class="small">Choose the words above (word lists, parts of speech, declensions and so on), how to answer and how many words. Then send this link to the class or put it on the board. Pupils who open it start with exactly these words; each pupil’s spaced repetition is still their own.</p>
    <div class="row"><input type="text" id="tlink" class="vt-link" readonly value="${esc(teacherLink())}" aria-label="Link for your class"><button class="btn" id="tcopy">Copy the link</button></div></section>`;
}

/* ---------------- the list of words, to study ---------------- */
function browse() {
  const list = chosen().slice().sort((a, b) => a.tier - b.tier || TL.POS.findIndex(p => p.id === a.pos) - TL.POS.findIndex(p => p.id === b.pos) || TL.normT(a.head).localeCompare(TL.normT(b.head)));
  const showPP = w => w.pp && w.pos === 'verb' && LC.lvIndex(level()) >= LC.lvIndex(G ? 'l2' : 'ce1');
  app.innerHTML = `<section class="panel"><div class="row"><h2 style="margin:0;flex:1">The words <span>${list.length} chosen</span></h2><button class="btn" id="back">← Back</button></div>
    <table class="vt-table"><thead><tr><th>${TL.LANG}</th><th>English</th><th>How well you know it</th></tr></thead><tbody>
    ${list.map(w => { const s = STATUS.find(x => x[0] === statusOf(w)); return `<tr><td class="lat">${esc(w.dict)}${showPP(w) ? `<div class="vt-pp">${esc(w.pp)}</div>` : ''}</td><td>${esc(w.en)}</td><td><span class="vt-dot" style="background:${s[2]}"></span>${s[1]}</td></tr>`; }).join('')}
    </tbody></table></section>`;
  app.onclick = null;
  $('back').onclick = setup;
}

/* ---------------- a session ---------------- */
let S = null;
function start(kind) {
  const list = chosen(), now = Date.now();
  let pickList;
  if (kind === 'weak') pickList = weak(list).slice(0, st.n);
  else {
    const due = shuffle(list.filter(w => isDue(w, now))).sort((a, b) => boxes[a.id].b - boxes[b.id].b).slice(0, st.n);
    const fresh = shuffle(list.filter(w => !boxes[w.id])).sort((a, b) => a.tier - b.tier).slice(0, Math.max(0, st.n - due.length));
    pickList = due.concat(fresh);
    if (!pickList.length) return caughtUp(list);
  }
  begin(pickList);
}
function caughtUp(list) {
  app.innerHTML = `<section class="panel result"><h2>${G ? 'Εὖ γε!' : 'Optime!'} All caught up</h2><p>Every word you chose is learnt for now, and none is due for revision today. Come back tomorrow, or practise some anyway.</p>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="any">Practise anyway</button><button class="btn" id="set">Change the settings</button></div></section>`;
  app.onclick = null;
  $('any').onclick = () => begin(shuffle(list).sort((a, b) => boxOf(a) - boxOf(b) || boxes[a.id].due - boxes[b.id].due).slice(0, st.n));
  $('set').onclick = setup;
}
function begin(words) {
  S = { queue: shuffle(words), total: words.length, done: 0, first: {}, log: [], up: 0 };
  app.onclick = null;
  UI.topbar(TITLE, SUB, { level: level() });
  next();
}
/* how this card is asked: [mode, direction] */
function howToAsk(w) {
  const b = Math.max(0, boxOf(w));
  const young = ['y5', 'y6'].includes(level());
  let dir = st.dir === 'both' ? (b >= 1 && Math.random() < .5 ? 'to-lang' : 'to-en') : st.dir;
  let mode = st.mode;
  if (mode === 'steps') { mode = b >= 2 ? 'typed' : 'choice'; if (mode === 'typed' && young && dir === 'to-lang' && b < 4) mode = 'choice'; }
  return [mode, dir];
}
function next() {
  if (!S.queue.length) return finish();
  const w = S.queue.shift(); S.cur = w; S.answered = false;
  const [mode, dir] = howToAsk(w);
  S.mode = mode; S.dir = dir;
  const pct = Math.round(S.done / S.total * 100);
  const head = `<div class="vt-head"><div class="vt-prog" aria-hidden="true"><span style="width:${pct}%"></span></div><span class="muted small">${S.done} of ${S.total} learnt this session · ${S.queue.length + 1} to go</span>
    <button class="btn sm" id="quit">Stop</button></div>`;
  const posName = (TL.POS_OF[w.pos] || { one: 'word' }).one;
  if (mode === 'cards') {
    const front = dir === 'to-en' ? `<div class="qprompt"><span class="lat">${esc(w.dict)}</span></div>` : `<div class="qprompt">${esc(w.en)} <span class="vt-pos">${esc(posName)}</span></div>`;
    app.innerHTML = `${head}<section class="panel vt-card" id="card"><div class="qask">${dir === 'to-en' ? 'What does this mean?' : `What is the ${TL.LANG} ${esc(posName)}?`}</div>${front}
      <div id="back" class="vt-back" hidden></div>
      <div class="row" style="justify-content:center" id="cbtns"><button class="btn primary big" id="flip">Turn over <span class="k">(space)</span></button></div></section>`;
    $('flip').onclick = flip; $('flip').focus();
  } else if (mode === 'choice') {
    const q = makeMCQ(w, dir);
    S.q = q;
    app.innerHTML = `${head}<section class="panel">${UI.questionHTML(q)}<div class="row" style="justify-content:center;margin-top:8px"><button class="btn primary" id="nx" hidden>Next <span class="k">(Enter)</span></button></div></section>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
  } else {
    const prompt = dir === 'to-en' ? `<span class="lat">${esc(w.dict)}</span>` : `${esc(w.en)} <span class="vt-pos">${esc(posName)}</span>`;
    app.innerHTML = `${head}<section class="panel qbox"><div class="qask">${dir === 'to-en' ? 'Type what this means' : `Type the ${TL.LANG} ${esc(posName)}`}</div>
      <div class="qprompt">${prompt}</div>
      <form id="tf" autocomplete="off"><input type="text" class="typein${dir === 'to-lang' ? ' lat' : ''}" id="ti" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" type="button" id="idk">I don’t know</button><button class="btn primary" type="submit" id="chk">Check</button></div></form>
      ${dir === 'to-lang' && G ? `<p class="kbdhint">${esc(UI.KBD_HINT || '')}</p>` : ''}
      <div class="feedback" id="fb" role="status"></div><div class="row" style="justify-content:center"><button class="btn primary" id="nx" hidden>Next <span class="k">(Enter)</span></button></div></section>`;
    const ti = $('ti');
    if (dir === 'to-lang' && G && UI.greekInput) UI.greekInput(ti, { after: ti });
    ti.focus();
    $('tf').onsubmit = e => { e.preventDefault(); typed(ti.value); };
    $('idk').onclick = () => typed('');
  }
  $('quit').onclick = () => { if (S.log.length) finish(); else setup(); };
}
/* ---- multiple choice: the wrong answers are words that look like the right one ---- */
function makeMCQ(w, dir) {
  const all = TL.words().filter(x => x.tier <= Math.max(...st.lists) && x.id !== w.id && TL.normT(x.head) !== TL.normT(w.head) && !TL.overlaps(x.en, w.en));
  const key = TL.normT(w.head);
  const near = list => list.map(x => [x, TL.lev(TL.normT(x.head), key) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).map(a => a[0]);
  let cands = near(all.filter(x => x.pos === w.pos)).slice(0, 7);
  if (cands.length < 3) cands = cands.concat(near(all.filter(x => x.pos !== w.pos)).slice(0, 3 - cands.length));
  const field = dir === 'to-en' ? 'en' : 'head';
  const wrongs = []; shuffle(cands).forEach(x => { if (wrongs.length < 3 && !wrongs.includes(x[field]) && x[field] !== w[field]) wrongs.push(x[field]); });
  const posName = (TL.POS_OF[w.pos] || { one: 'word' }).one;
  return { topic: TL.topicOf(w), topicLabel: LC.TOPIC[TL.topicOf(w)] ? LC.TOPIC[TL.topicOf(w)].label : 'Vocabulary',
    ask: dir === 'to-en' ? 'What does this mean?' : `Which ${TL.LANG} ${posName} means this?`, prompt: dir === 'to-en' ? w.dict : w.en, lat: dir === 'to-en',
    answer: w[field], options: shuffle([w[field]].concat(wrongs)), explain: explainOf(w) };
}
const showPP = w => w.pp && w.pos === 'verb' && LC.lvIndex(level()) >= LC.lvIndex(G ? 'l2' : 'ce1');
const explainOf = w => `${w.dict}: ${w.en}${showPP(w) ? `. Principal parts: ${w.pp}` : ''}.`;
function answerCard(w, pre) {
  return `<div class="vt-ans">${pre || ''}<span class="lat">${esc(w.dict)}</span> <span class="muted">=</span> ${esc(w.en)}${showPP(w) ? `<div class="vt-pp">Principal parts: <span class="lat">${esc(w.pp)}</span></div>` : ''}</div>`;
}
function choose(i) {
  if (S.answered) return; S.answered = true;
  const q = S.q, ok = UI.markOptions(app, q, i);   /* Progressus meus records this */
  UI.say($('fb'), answerCard(S.cur, ok ? '✓ ' : '✗ '), ok);
  after(ok, q.options[i]);
}
function typed(v) {
  if (S.answered) return;
  const w = S.cur, dir = S.dir;
  let ok = false, note = '';
  if (dir === 'to-en') { const m = TL.matchEnglish(v, w.en); ok = !!m; if (m === 'close') note = 'Check your spelling. '; }
  else {
    ok = TL.matchTarget(v, w.ans);
    /* another word on the lists with the same meaning is right too */
    if (!ok && v.trim()) { const alt = TL.words().find(x => x.id !== w.id && x.pos === w.pos && TL.overlaps(x.en, w.en) && TL.matchTarget(v, x.ans)); if (alt) { ok = true; note = `${alt.dict} is right too. `; } }
  }
  if (!v.trim()) ok = false;
  S.answered = true;
  $('ti').disabled = true; $('chk').disabled = true; $('idk').disabled = true;
  const posName = (TL.POS_OF[w.pos] || { one: 'word' }).one;
  if (root.Progress) Progress.recordQ({ topic: TL.topicOf(w), topicLabel: LC.TOPIC[TL.topicOf(w)] ? LC.TOPIC[TL.topicOf(w)].label : 'Vocabulary',
    ask: dir === 'to-en' ? 'What does this mean?' : `Which ${TL.LANG} ${posName} means this?`, prompt: dir === 'to-en' ? w.dict : w.en, lat: dir === 'to-en',
    answer: dir === 'to-en' ? w.en : w.head, explain: explainOf(w) }, ok, v);
  UI.say($('fb'), answerCard(w, ok ? '✓ ' + (note ? esc(note) + '<br>' : '') : '✗ ' + (v.trim() ? `You wrote “${esc(v.trim())}”.<br>` : '')), ok);
  after(ok, v);
}
function flip() {
  const w = S.cur;
  $('back').hidden = false; $('back').innerHTML = answerCard(w);
  $('cbtns').innerHTML = `<button class="btn big vt-no" id="no">Not yet <span class="k">(2)</span></button><button class="btn primary big" id="yes">I knew it <span class="k">(1)</span></button>`;
  S.flipped = true;
  const rate = ok => {
    if (S.answered) return; S.answered = true;
    if (root.Progress) Progress.record({ ok, ask: 'Flashcard: did you know it?', prompt: S.dir === 'to-en' ? w.dict : w.en, answer: S.dir === 'to-en' ? w.en : w.dict, given: ok ? 'knew it' : 'not yet',
      topic: TL.topicOf(w), lat: S.dir === 'to-en', explain: explainOf(w) });
    after(ok, ok ? 'knew it' : 'not yet', true);
  };
  $('yes').onclick = () => rate(true); $('no').onclick = () => rate(false); $('yes').focus();
}
/* ---- after every answer: move the word between boxes ---- */
function after(ok, given, auto) {
  const w = S.cur, firstTime = !(w.id in S.first);
  if (firstTime) S.first[w.id] = ok;
  const B = boxes[w.id] || { b: -1, r: 0, w: 0, due: 0 };
  if (ok) {
    B.r++;
    /* a word got wrong earlier in this session only goes back to box 1 */
    B.b = firstTime ? Math.min(5, Math.max(0, B.b) + 1) : 1;
    if (firstTime && B.b > Math.max(0, boxOf(w))) S.up++;
    B.due = dueAfter(GAP[B.b]);
    S.done++;
  } else {
    B.w++; B.b = 0; B.due = dueAfter(1);
    S.queue.splice(Math.min(3, S.queue.length), 0, w);   /* again in a few cards' time */
  }
  B.ts = Date.now();
  boxes[w.id] = B; saveBoxes();
  S.log.push({ w, ok, given, first: firstTime });
  if (auto) { S.answered = false; return next(); }
  const nx = $('nx'); if (nx) { nx.hidden = false; nx.focus(); nx.onclick = () => { S.answered = false; next(); }; }
}
function finish() {
  const firstRight = Object.values(S.first).filter(Boolean).length, seen = Object.keys(S.first).length;
  const missed = [...new Map(S.log.filter(l => !l.ok).map(l => [l.w.id, l.w])).values()];
  const now = Date.now(), tomorrow = dueAfter(1) + DAY / 2;
  const dueSoon = chosen().filter(w => boxes[w.id] && boxes[w.id].due <= tomorrow && boxes[w.id].due > now).length;
  app.innerHTML = `<section class="panel result" id="res"><h2>${G ? 'Τέλος!' : 'Finis!'}</h2><div class="score">${firstRight} / ${seen}</div>
    <p>right first time${S.up ? ` · ${S.up} word${S.up === 1 ? '' : 's'} moved up a box` : ''}</p>
    ${statusBar(chosen())}
    <p class="muted small">${dueSoon ? `${dueSoon} word${dueSoon === 1 ? ' comes' : 's come'} back for revision tomorrow.` : ''} Words you know well come back less and less often; words you got wrong come back tomorrow.</p>
    ${missed.length ? `<div class="review"><h3>Worth another look</h3><ul class="vt-missed">${missed.map(w => `<li><span class="lat">${esc(w.dict)}</span>: ${esc(w.en)}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="set">Change the settings</button></div></section>`;
  app.onclick = null;
  if (seen && firstRight / seen >= .9) UI.confetti();
  $('again').onclick = () => start('due');
  $('set').onclick = setup;
  try { if (root.Progress && Progress.gameOver) Progress.gameOver($('res')); } catch (e) {}
}

/* keys: 1–4 choose, Enter next, space turns a card over */
document.addEventListener('keydown', e => {
  if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target, typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA');
  if (e.key === 'Enter' && $('nx') && !$('nx').hidden && document.activeElement !== $('nx')) { e.preventDefault(); $('nx').click(); return; }
  if (typing) return;
  if (S.mode === 'choice' && !S.answered && /^[1-4]$/.test(e.key)) { const b = app.querySelector(`.opt[data-i="${+e.key - 1}"]`); if (b) { e.preventDefault(); b.click(); } }
  if (S.mode === 'cards') {
    if (e.key === ' ' && $('flip')) { e.preventDefault(); $('flip').click(); }
    else if (e.key === '1' && $('yes')) $('yes').click();
    else if (e.key === '2' && $('no')) $('no').click();
  }
});

setup();
root.VocabTrainer = { setup, _boxes: () => boxes };
})(window);
