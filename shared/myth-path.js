/* =====================================================================
   MYTH PATH (Iter Fabulosum / ὁδὸς μυθική): a short myth told scene by
   scene. In each scene a Latin (or Greek) sentence tells you what is
   happening; choose its right translation to take the right path. A wrong
   translation leads you into trouble and costs a life. Lose three lives and
   the story ends early (you can try again).
   The stories are in myth-path-latin.js and myth-path-greek.js; each
   sentence has a version for each band of levels, so every level reads
   the same story at its own grammar. Works for Latin and Greek.
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const GREEK = !!UI.greekInput;
const esc = UI.esc;
const TITLE = 'Myth Path', SUB = GREEK ? 'ὁδὸς μυθική · translate to choose your path' : 'Iter Fabulosum · translate to choose your path';
const STORIES = window.MYTH_PATHS || [];
const KEY = GREEK ? 'gk-mythpath-stars' : 'mythpath-stars';
const LIVES = 3;
let level = UI.getCfg().level, S = null;
/* which version of each sentence a level reads */
const band = () => GREEK ? (level === 'l1' ? 'a' : 'b') : (['y5', 'y6'].includes(level) ? 'a' : ['ce1', 'ce2'].includes(level) ? 'b' : 'c');
const BAND_ABOUT = GREEK ? { a: 'Level 1 sentences: the present, imperfect and future, with 1st and 2nd declension nouns.', b: 'Level 2 sentences: adds the aorist, the 3rd declension and pronouns.' }
  : { a: 'Year 5 and 6 sentences: the present tense, with subjects and objects.', b: 'CE Level 1 and 2 sentences: past and future tenses, and all the cases.', c: 'CE Level 3 and Scholarship sentences: the passive, participles, relative clauses, purpose clauses and indirect commands.' };
const stars = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };

function setup() {
  UI.topbar(TITLE, SUB);
  const levels = LC.levelsFor ? LC.levelsFor(level) : LC.LEVELS;
  const st = stars();
  app.innerHTML = `<section class="panel"><h2>Level <span>every level reads the same story, in its own grammar</span></h2>
      <div class="chips" id="lv">${levels.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === level}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(BAND_ABOUT[band()])}</p></section>
    <section class="panel"><h2>Choose a story</h2><div class="stories">${STORIES.map(s => { const n = st[s.id + ':' + band()] || 0;
      return `<button class="story" data-id="${s.id}"><span class="em" aria-hidden="true">${s.emoji}</span><b>${esc(s.title)}</b><span class="lat sub">${esc(s.latin)}</span><span class="muted small">${s.scenes.length} scenes · you are ${esc(s.you)}</span><span class="stars" title="Your best">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span></button>`; }).join('')}</div>
      <p class="muted small">In each scene, read the ${GREEK ? 'Greek' : 'Latin'} and choose the right translation to take the right path. A wrong path costs one of your ${LIVES} lives. Three stars for a story with no wrong turnings.</p></section>`;
  $('lv').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; level = c.dataset.v; const s = UI.loadSettings(); s.level = level; UI.saveSettings(s); setup(); };
  app.querySelector('.stories').onclick = e => { const b = e.target.closest('.story'); if (b) start(STORIES.find(s => s.id === b.dataset.id)); };
}
function start(story) {
  S = { story, i: 0, lives: LIVES, wrong: 0, log: [] };
  UI.topbar(TITLE, SUB, { level });
  app.innerHTML = `<section class="panel scroll"><div class="em big" aria-hidden="true">${story.emoji}</div><h2>${esc(story.title)}</h2><p class="lat sub">${esc(story.latin)}</p>
    <p class="tale">${esc(story.intro)}</p><div class="row" style="justify-content:center"><button class="btn primary big" id="go">Begin the story</button></div></section>`;
  $('go').onclick = scene; $('go').focus();
}
const hearts = () => `<span class="lives" aria-label="${S.lives} lives left">${'❤️'.repeat(S.lives)}${'🖤'.repeat(LIVES - S.lives)}</span>`;
function scene() {
  const sc = S.story.scenes[S.i], v = sc[band()] || sc.a;
  const [lat, right, w1, w2, gl] = v;
  const opts = LC.shuffle([right, w1, w2]);
  const PATHS = ['🌿', '🪨', '🔥'];
  app.innerHTML = `<div class="hud"><span>Scene <b>${S.i + 1}</b> / ${S.story.scenes.length}</span>${hearts()}</div>
    <section class="panel scroll">
      <p class="tale">${esc(sc.text)}</p>
      <div class="latline lat">${esc(lat)}</div>
      ${gl && Object.keys(gl).length ? `<div class="gloss">${Object.entries(gl).map(([k, m]) => `<span><b class="lat">${esc(k)}</b> ${esc(m)}</span>`).join('')}</div>` : ''}
      <div class="ask">What does it mean? Choose your path:</div>
      <div class="paths">${opts.map((o, i) => `<button class="path" data-i="${i}"><span class="pe" aria-hidden="true">${PATHS[i]}</span><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>
      <div class="outcome" id="out" role="status"></div>
    </section>`;
  const choose = b => {
    if (!b || b.disabled || S.done) return;
    S.done = true;
    const given = opts[+b.dataset.i], ok = given === right;
    app.querySelectorAll('.path').forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === right) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
    if (window.Progress) Progress.record({ ok, ask: 'Translate this sentence', prompt: lat, answer: right, given, lat: true, options: opts, explain: `“${lat}” means “${right}”`, topic: 'mythpath', topicLabel: 'Myth Path: translating sentences' });
    if (!ok) { S.lives--; S.wrong++; S.log.push({ lat, right, given }); }
    const last = S.i >= S.story.scenes.length - 1, dead = S.lives <= 0;
    $('out').className = 'outcome ' + (ok ? 'good' : 'bad');
    $('out').innerHTML = `<p>${ok ? '✓' : '✗ It means: <b>“' + esc(right) + '”</b><br>'} ${esc(ok ? sc.good : sc.bad)}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="nx">${dead ? 'What happens?' : last ? 'The end of the story' : 'Go on'}</button></div>`;
    document.querySelector('.hud .lives').outerHTML = hearts();
    $('nx').onclick = () => { S.done = false; if (dead) return finish(false); if (last) return finish(true); S.i++; scene(); };
    $('nx').focus();
  };
  app.querySelector('.paths').onclick = e => choose(e.target.closest('.path'));
  S.keys = e => { const k = parseInt(e.key, 10); const bs = app.querySelectorAll('.path'); if (k >= 1 && k <= bs.length) choose(bs[k - 1]); };
}
document.addEventListener('keydown', e => { if (S && S.keys && document.querySelector('.path:not(:disabled)')) S.keys(e); });
function finish(won) {
  S.keys = null;
  const n = won ? (S.wrong === 0 ? 3 : S.wrong === 1 ? 2 : 1) : 0;
  const st = stars(), k = S.story.id + ':' + band();
  if (n > (st[k] || 0)) { st[k] = n; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  app.innerHTML = `<section class="panel result scroll"><h2>${won ? (GREEK ? 'Τέλος!' : 'Finis!') : 'Your lives have run out'}</h2>
    ${won ? `<div class="score stars">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</div><p class="tale">${esc(S.story.end)}</p>` : `<p class="tale">Too many wrong turnings! The adventure ends here, at scene ${S.i + 1}. Read the sentences again and have another go.</p>`}
    ${S.log.length ? `<div class="review"><h3>Worth another look</h3><ul>${S.log.map(l => `<li><span class="lat">${esc(l.lat)}</span><br>✓ ${esc(l.right)}<br><span class="muted">✗ you chose: ${esc(l.given)}</span></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">${won ? 'Read it again' : 'Try again'}</button><button class="btn" id="set">Choose another story</button></div></section>`;
  if (n === 3) UI.confetti();
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  const story = S.story;
  $('again').onclick = () => start(story); $('set').onclick = setup;
}
setup();
})();
