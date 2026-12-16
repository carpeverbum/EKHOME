/* =====================================================================
   THE TEACHER'S DESK (Tabula Magistri / Τράπεζα τοῦ διδασκάλου).
   Used by magister/index.html (Latin) and greek/magister/index.html (Greek).
   The page sets window.MAGISTER = { greek: true|false, games: [...] } first.

   1. Choose a game, a year group, a level, the grammar points and word lists,
      and a timer. The page makes a link to send to pupils (or to open on the
      board). The link sets the level and grammar points when it is opened
      (see the ?lv=…&t=… code in ui.js), and whether made-up sentences are
      serious, silly or both (?sense=…), and shows the timer (?tempus=…,
      see progress.js).
   2. Print a worksheet of questions on the same grammar points, before the
      game or as a follow-up. The follow-up can use the mistakes recorded on
      this computer (for example after a class game on the board).
   Nothing is sent anywhere: the links and worksheets are made on this page.
   ===================================================================== */
(function (root) {
'use strict';
const M = root.MAGISTER, LC = root.LC, GREEK = !!M.greek;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const YEARS = GREEK ? [7, 8] : [5, 6, 7, 8];
const YEAR_LEVEL = GREEK ? { 7: 'l1', 8: 'l2' } : { 5: 'y5', 6: 'y6', 7: 'ce1', 8: 'ce2' };
const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
const KEY = GREEK ? 'greekGames-magister' : 'latinGames-magister';

let st = { game: M.games[0].href, year: YEARS[0], level: YEAR_LEVEL[YEARS[0]], topics: null, tempus: 0, n: 15, style: 'written', key: true, source: 'new', title: '', sense: 'serious' };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (!LC.LEVEL[st.level]) st.level = YEAR_LEVEL[st.year] || LC.LEVELS[0].id;
/* the teacher section's GCSE tile opens the desk at that level: magister/?lv=gcse */
try { const q = new URLSearchParams(location.search).get('lv'); if (q && LC.LEVEL[q] && q !== st.level) { st.level = q; st.topics = null; } } catch (e) {}
/* every level, including the teacher-only GCSE level on the Latin site */
const DESK_LEVELS = LC.ALL_LEVELS || LC.LEVELS;
if (!M.games.some(g => g.href === st.game)) st.game = M.games[0].href;
if (!LC.SENSES.some(x => x[0] === st.sense)) st.sense = 'serious';
const saveSt = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const topicsNow = () => (Array.isArray(st.topics) ? st.topics : LC.defaultTopics(st.level)).filter(t => LC.TOPIC[t]);
const game = () => M.games.find(g => g.href === st.game);
const lvIndex = id => DESK_LEVELS.findIndex(l => l.id === id);
/* Greek Level 1 is printed without accents, as in the syllabus */
const gkShow = s => (GREEK && st.level === 'l1' && root.GK && root.GK.noAccents) ? root.GK.noAccents(String(s)) : String(s);

function link() {
  const g = game(); if (!g || g.href === '') return '';
  const u = new URL('../' + g.href, location.href);
  u.searchParams.set('from', 'year' + st.year);
  if (g.levelled) { u.searchParams.set('lv', st.level); u.searchParams.set('t', topicsNow().join(',')); }
  if (g.levelled || g.sentences) u.searchParams.set('sense', st.sense);
  if (st.tempus) u.searchParams.set('tempus', String(st.tempus));
  return u.href.replace(/%2C/g, ',');
}

function render() {
  const app = $('app');
  if (!isTeacher()) {
    app.innerHTML = `<section class="panel"><h2>${GREEK ? 'Strategos' : 'Legatus'} only</h2><p>The teacher's desk is for teachers. Please open the teacher section and enter the teacher password first.</p>
      <p><a class="btn primary" href="../#teacher">Go to the teacher section</a></p></section>`;
    return;
  }
  const g = game(), li = lvIndex(st.level), on = topicsNow();
  const groups = [...new Set(LC.TOPICS.map(t => t.group))];
  const nowT = LC.TOPICS.filter(t => lvIndex(t.from) <= li), later = LC.TOPICS.filter(t => lvIndex(t.from) > li);
  const box = list => `<div class="tgroups">${groups.map(gr => { const ts = list.filter(t => t.group === gr); return ts.length ? `<div class="tgroup"><h4>${esc(gr)}</h4>${ts.map(t => `<label class="trow"><input type="checkbox" data-t="${t.id}"${on.includes(t.id) ? ' checked' : ''}> ${esc(t.label)}</label>`).join('')}</div>` : ''; }).join('')}</div>`;
  const opt = (gs, label) => gs.length ? `<optgroup label="${esc(label)}">${gs.map(x => `<option value="${esc(x.href)}"${x.href === st.game ? ' selected' : ''}>${esc(x.title)}${x.sub ? ' · ' + esc(x.sub) : ''}</option>`).join('')}</optgroup>` : '';
  const cats = [['class', 'Class games (on the board)'], ['pupil', 'Pupil games'], ['escape', GREEK ? 'ἔκφυγε! escape rooms' : 'Effuge! escape rooms'], ['none', 'No game']];
  const errs = root.Progress ? root.Progress.reviewList().length : 0;
  const L = link();
  app.innerHTML = `
  <section class="panel"><h2>1. Choose <span>the game, the class and what to practise</span></h2>
    <div class="label">Game</div>
    <select id="game" class="sel">${cats.map(([c, l]) => opt(M.games.filter(x => x.cat === c), l)).join('')}</select>
    ${g && !g.levelled && g.href ? `<p class="muted small">${esc(g.title)} has its own word lists and settings, so the level and grammar points below are used only for the worksheet. The timer still works.</p>` : ''}
    <div class="label">Year group</div><div class="chips" id="years">${YEARS.map(y => `<button class="chip" data-y="${y}" aria-pressed="${y === st.year}">Year ${y}</button>`).join('')}</div>
    <div class="label">Level</div><div class="chips" id="levels">${DESK_LEVELS.map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === st.level}">${esc(l.name)}</button>`).join('')}</div>
    <p class="muted small">${esc(LC.LEVEL[st.level].about)}</p>
    ${LC.LEVEL[st.level].teacher ? `<p class="muted small"><b>Teachers only for now:</b> pupils cannot choose ${esc(LC.LEVEL[st.level].name)} in the games. A link made here still opens the game at this level, so use it on the board, or send it only when you want pupils to try it. GCSE grammar points win no ${GREEK ? 'cities' : 'legion standards'} yet. The extra words are ${GREEK ? 'OCR GCSE Classical Greek (J292) words' : 'the OCR GCSE Latin (J282) Defined Vocabulary List words'} that the CE lists do not have.</p>` : ''}
    <div class="label">Grammar points and vocabulary lists <span class="muted">(${on.length} chosen)</span></div>
    <div class="row" style="margin:6px 0 10px"><button class="btn sm" data-act="def">Level defaults</button>${(LC.presetsFor ? LC.presetsFor(st.level) : []).map(p => `<button class="btn sm" data-preset="${p.id}" title="${esc(p.about)}">${esc(p.label)}</button>`).join('')}<button class="btn sm" data-act="all">Everything at this level</button><button class="btn sm" data-act="none">Clear</button></div>
    ${box(nowT)}
    ${later.length ? `<details class="more"${later.some(t => on.includes(t.id)) ? ' open' : ''}><summary>Grammar points from later levels</summary>${box(later)}</details>` : ''}
    <div class="label">Serious or silly sentences?</div><div class="chips" id="sense">${LC.SENSES.map(([v, l]) => `<button class="chip" data-sense="${v}" aria-pressed="${v === st.sense}">${l}</button>`).join('')}</div>
    <p class="muted small">${esc(st.sense === 'both' ? 'A mixture of serious sentences (grammatically correct and sensible) and silly ones (grammatically correct but nonsense).' : LC.SENSES.find(x => x[0] === st.sense)[1] + ' sentences are ' + LC.SENSES.find(x => x[0] === st.sense)[2] + '.')} This is used by the games that make up sentences, and by the worksheet.</p>
    <div class="label">Timer</div><div class="chips" id="tempus">${[0, 5, 10, 15, 20, 30].map(m => `<button class="chip" data-m="${m}" aria-pressed="${m === st.tempus}">${m ? m + ' minutes' : 'No timer'}</button>`).join('')}</div>
  </section>

  <section class="panel"><h2>2. Set the game <span>send this link to pupils, or open it on the board</span></h2>
    ${L ? `<div class="linkrow"><input id="link" class="linkbox" readonly value="${esc(L)}" aria-label="Link to the game"><button class="btn primary" data-act="copy">Copy the link</button><a class="btn" href="${esc(L)}" target="_blank" rel="noopener">Open the game</a></div>
    <p class="muted small" id="copied" role="status">Opening the link sets the level and grammar points on that computer. Pupils can still change them in the game.</p>`
    : '<p class="muted">No game chosen: use the worksheet below on its own.</p>'}
  </section>

  <section class="panel"><h2>3. Worksheet <span>print it before the game, or as a follow-up</span></h2>
    <div class="label">Questions from</div>
    <div class="chips" id="source"><button class="chip" data-src="new" aria-pressed="${st.source === 'new'}">The grammar points chosen above</button>
      <button class="chip" data-src="errors" aria-pressed="${st.source === 'errors'}"${errs ? '' : ' disabled'}>Follow-up: mistakes made on this computer (${errs})</button></div>
    <p class="muted small">The follow-up uses the words and forms that were answered wrongly on this computer, for example in a class game on the board. Pupils can see their own list under ${esc(GREEK ? 'Ἡ προκοπή μου' : 'Progressus meus')}.</p>
    <div class="label">How many questions?</div><div class="chips" id="num">${[10, 15, 20, 30].map(n => `<button class="chip" data-n="${n}" aria-pressed="${n === st.n}">${n}</button>`).join('')}</div>
    <div class="label">Answers</div><div class="chips" id="style"><button class="chip" data-s="written" aria-pressed="${st.style === 'written'}">Written on a line</button><button class="chip" data-s="mc" aria-pressed="${st.style === 'mc'}">Multiple choice</button></div>
    <label class="trow"><input type="checkbox" id="key"${st.key ? ' checked' : ''}> Add an answer sheet on a separate page</label>
    <div class="label">Title</div><input id="title" class="linkbox" value="${esc(st.title || defaultTitle())}" aria-label="Worksheet title">
    <div class="row" style="margin-top:14px"><button class="btn primary big" data-act="print">🖨 Print the worksheet</button><button class="btn" data-act="preview">New questions</button></div>
    <div id="preview" class="preview" aria-label="Worksheet preview"></div>
  </section>
  ${confusaPanel()}${badgesPanel()}`;
  makeSheet();
}
function defaultTitle() { const g = game(); return `${g && g.href ? g.title + ': ' : ''}${LC.LEVEL[st.level].name} worksheet`; }


/* the list of easily confused words, edited on its own page (verba-confusa/) */
function confusaPanel() {
  const C = M.confusa; if (!C) return '';
  return `<section class="panel"><h2>Easily confused words <span>the list used in ${esc(C.game)}</span></h2>
    <p>Add, change or remove the pairs of easily confused words and the false friends. When you publish, every pupil gets the new list.</p>
    <div class="row"><a class="btn primary" href="${esc(C.editor)}">Edit the list</a></div></section>`;
}

/* every badge a pupil can win, and how (the badges themselves live in progress.js) */
function badgesPanel() {
  const B = root.Progress && root.Progress.BADGES; if (!B) return '';
  const lvName = id => LC.LEVEL[id] ? LC.LEVEL[id].name : id;
  const ranks = B.RANKS.map((r, k) => `<tr><td class="bsvg">${B.rankSVG(k, r[3], true)}</td><td><b>${esc(r[1])}</b><div class="muted small">${esc(r[2])}</div></td><td class="num">${r[0]}</td><td class="muted small">${r[3] === 'civic' ? (GREEK ? 'Offices of Athens' : 'Cursus honorum') : (GREEK ? 'Army' : 'Roman army')}</td></tr>`).join('');
  const stds = B.standardTopics().map(t => { const b = B.standardFor(t.id); return `<tr><td class="bsvg">${B.stdSVG(b, true)}</td><td><b>${esc(b.name)}</b></td><td>${esc(t.label)}</td><td class="muted small">${esc(lvName(t.from))}</td></tr>`; }).join('');
  return `<section class="panel" id="badges"><h2>4. Badges <span>what pupils can win in ${esc(GREEK ? 'Ἡ προκοπή μου' : 'Progressus meus')}</span></h2>
    <p>Pupils earn points as they play: <b>${B.XP_RIGHT}</b> for each right answer, <b>${B.XP_SECURE}</b> more when a word or form becomes secure (right four times in a row), and <b>${B.XP_STANDARD}</b> more for each ${GREEK ? 'city' : 'standard'} won. Points raise their rank. Everything is kept on the pupil’s own computer or tablet, so pupils should use the same device (and browser) to keep climbing.</p>
    <details open><summary><b>Ranks</b> (${B.RANKS.length})</summary><table class="btable"><thead><tr><th></th><th>Rank</th><th class="num">Points</th><th>Ladder</th></tr></thead><tbody>${ranks}</tbody></table></details>
    <details><summary><b>${GREEK ? 'Cities' : 'Legion standards'}</b> (${B.standardTopics().length}): one for each language point mastered, which means at least 20 answers on it, with 80% right in the most recent 20 or so</summary>
    <table class="btable"><thead><tr><th></th><th>${GREEK ? 'City' : 'Standard'}</th><th>Grammar point</th><th>First taught</th></tr></thead><tbody>${stds}</tbody></table></details>
  </section>`;
}

/* ---------------- worksheet ---------------- */
let sheetQs = [];
function makeQuestions() {
  if (st.source === 'errors' && root.Progress) {
    return root.Progress.reviewList().slice(0, st.n).map(it => ({ ask: it.k || '', prompt: it.p, answer: it.a, options: it.o && !it.html ? it.o : null, html: !!it.html, explain: it.x || '' }));
  }
  const cfg = { level: st.level, topics: topicsNow(), sense: st.sense };
  let qs = [];
  try { qs = LC.questions(cfg, st.n); } catch (e) { console.warn(e); }
  return qs.map(q => ({ ask: q.ask, prompt: q.prompt, answer: q.answer, options: q.options, lat: q.lat, explain: q.explain || '', long: q.long || String(q.prompt).length > 40 }));
}
function makeSheet() { sheetQs = makeQuestions(); drawSheet(); }
function drawSheet() {
  const P = q => q.html ? q.prompt : esc(gkShow(q.prompt));
  const A = q => q.html ? q.answer : esc(gkShow(q.answer));
  const title = ($('title') && $('title').value) || defaultTitle();
  const letters = 'abcdef';
  const items = sheetQs.map((q, i) => `<li class="ws-q">
      <div class="ws-ask">${esc(gkShow(q.ask))}</div>
      <div class="ws-prompt${q.lat === false ? ' en' : ''}">${P(q)}</div>
      ${st.style === 'mc' && q.options ? `<div class="ws-opts">${q.options.map((o, k) => `<span><b>${letters[k]})</b> ${esc(gkShow(o))}</span>`).join('')}</div>`
        : `<div class="ws-line"></div>${q.long || String(q.answer).length > 40 ? '<div class="ws-line"></div>' : ''}`}
    </li>`).join('');
  const key = st.key ? `<section class="ws-page ws-key"><h1>${esc(title)}: answers</h1><ol>${sheetQs.map(q => `<li><span class="ws-k-p">${P(q)}</span> → <b>${A(q)}</b>${q.explain ? `<div class="ws-ex">${esc(gkShow(q.explain))}</div>` : ''}</li>`).join('')}</ol></section>` : '';
  const html = `<section class="ws-page"><h1>${esc(title)}</h1>
      <div class="ws-name"><span>Name</span><div class="ws-fill"></div><span>Date</span><div class="ws-fill short"></div></div>
      ${st.style === 'mc' ? '<p class="ws-instr">Circle the right answer.</p>' : '<p class="ws-instr">Write your answer on the line below each question.</p>'}
      ${sheetQs.length ? `<ol class="ws-list">${items}</ol>` : '<p>No questions: choose at least one grammar point.</p>'}</section>${key}`;
  $('preview').innerHTML = html;
  $('sheet').innerHTML = html;
}

/* ---------------- events ---------------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-y],[data-lv],[data-m],[data-n],[data-s],[data-src],[data-sense],[data-act],[data-preset]');
  if (!t || !t.closest('#app')) return;
  const d = t.dataset;
  if (d.y) { st.year = +d.y; st.level = YEAR_LEVEL[st.year]; st.topics = null; }
  else if (d.lv) { st.level = d.lv; st.topics = null; }
  else if (d.m != null) st.tempus = +d.m;
  else if (d.n) { st.n = +d.n; }
  else if (d.s) st.style = d.s;
  else if (d.src) st.source = d.src;
  else if (d.sense) st.sense = d.sense;
  else if (d.act === 'def') st.topics = null;
  else if (d.preset) { const P = (LC.presetsFor ? LC.presetsFor(st.level) : []).find(x => x.id === d.preset); if (P) { st.topics = LC.presetTopics(P); } }
  else if (d.act === 'all') st.topics = LC.TOPICS.filter(x => lvIndex(x.from) <= lvIndex(st.level)).map(x => x.id);
  else if (d.act === 'none') st.topics = [];
  else if (d.act === 'copy') { const v = $('link').value; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => { $('copied').textContent = 'Copied. Paste it into an email, Teams, Google Classroom or a document.'; }, () => { $('link').select(); document.execCommand('copy'); $('copied').textContent = 'Copied.'; }); return; }
  else if (d.act === 'print') { saveSt(); drawSheet(); window.print(); return; }
  else if (d.act === 'preview') { makeSheet(); return; }
  saveSt(); render();
});
document.addEventListener('change', e => {
  if (e.target.id === 'game') { st.game = e.target.value; saveSt(); render(); }
  else if (e.target.matches('[data-t]')) {
    let list = topicsNow().slice();
    if (e.target.checked) list.push(e.target.dataset.t); else list = list.filter(x => x !== e.target.dataset.t);
    st.topics = [...new Set(list)]; saveSt(); render();
  } else if (e.target.id === 'key') { st.key = e.target.checked; saveSt(); drawSheet(); }
});
document.addEventListener('input', e => { if (e.target.id === 'title') { st.title = e.target.value; saveSt(); drawSheet(); } });

render();
})(window);
