/* =====================================================================
   SHARED UI for the levelled activities: top bar, Latin date, Domum
   button, level and grammar-point chooser, team themes, small helpers.
   Needs latin-data.js and latin-core.js loaded first.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------- Latin date + Domum (standard across the site) ---------- */
function romanNumeral(n) { const v = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let r = ''; v.forEach(([a, b]) => { while (n >= a) { r += b; n -= a; } }); return r; }
function latinDate(dt) {
  const M = ['Ian.', 'Feb.', 'Mart.', 'Apr.', 'Mai.', 'Iun.', 'Iul.', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  const d = dt.getDate(), m = dt.getMonth(), y = dt.getFullYear();
  const nones = [2, 4, 6, 9].includes(m) ? 7 : 5, ides = nones + 8;
  const dim = new Date(y, m + 1, 0).getDate();
  const count = (target, label, mon) => { const n = target - d + 1; return (n === 2 ? 'prid. ' : 'a.d. ' + romanNumeral(n) + ' ') + label + ' ' + mon; };
  let s;
  if (d === 1) s = 'Kal. ' + M[m];
  else if (d < nones) s = count(nones, 'Non.', M[m]);
  else if (d === nones) s = 'Non. ' + M[m];
  else if (d < ides) s = count(ides, 'Id.', M[m]);
  else if (d === ides) s = 'Id. ' + M[m];
  else s = count(dim + 1, 'Kal.', M[(m + 1) % 12]);
  return s + ' ' + romanNumeral(y);
}
const LDATE = () => `<span class="ldate" title="Today’s date in Latin">${latinDate(new Date())}</span>`;
const DOMUM = `<a class="domum" href="../" title="Back to the activities homepage"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2.5 10 12 4l9.5 6z" fill="currentColor" fill-opacity=".25"/><path d="M3.5 10h17"/><path d="M5.5 10.5v8M9 10.5v8M15 10.5v8M18.5 10.5v8"/><path d="M10.8 18.5v-4.2a1.2 1.2 0 0 1 2.4 0v4.2"/><path d="M3 18.5h18M2 20.5h20"/></svg>Domum</a>`;
const GAME_ICON = { 'The Roman Games': '🏟️', 'Crosswords': '✏️', 'Word Searches': '🔎', 'Word Ladder': '🪜', 'Speed Sort': '🗃️', 'Roman Market': '🏺', 'Myth Path': '🗺️', 'Inscription Detective': '🔍', 'Ending Wheel': '🎡', 'Pontes': '🌉', 'Certamen Hodiernum': '☀️', 'Versio': '✍️', 'Battleships': '🚢', 'Trapdoor': '🚪', 'Chariot Race': '🐎', 'Oh No!': '😱', 'Grammar Grave Robbers': '🪲', 'Mystery Box': '🎁', 'Quiz Board': '🧮', 'Honeycomb': '🐝', 'Grammar Auction': '💰', 'Verb and Noun Dice': '🎲', 'Whack-a-Mole': '🔨', 'Quinque Litterae': '🟩', 'Derivatives': '🌳', 'Derivation Tree': '🌳', 'Principal Parts': '🗂️', 'Sentence Colourer': '🖍️', 'Word Lookup': '🔍', 'Words, Tables and Grammar': '📚', 'Unseen Builder': '🧩', 'Lost Kit': '🪖', 'Gladiator': '⚔️', 'Nonsense Words': '🤪', 'Draw It, Act It': '🎭' };
function topbar(title, sub, cfg) {
  const lv = cfg ? `<span class="lvbadge" title="Level">${esc(LC.LEVEL[cfg.level].name)}</span>` : '';
  document.getElementById('top').innerHTML = `${DOMUM}<h1 class="brand">${GAME_ICON[title] ? `<span class="gicon" aria-hidden="true">${GAME_ICON[title]}</span>` : ''}${title}<small>${sub}</small></h1>${lv}<div class="spacer"></div>${LDATE()}`;
}

/* ---------- settings: level + grammar points, shared by every activity ---------- */
const KEY = 'latinActivities-settings-v1';
function loadSettings() {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!s || !LC.LEVEL[s.level]) s = { level: 'y5', topics: {}, sense: s && s.sense };
  return s;
}
function saveSettings(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

/* Opening an activity from a year-group page (?from=year5 etc.) starts it at
   that year's level: Year 5 and 6 at their own levels, Year 7 at CE Level 1,
   Year 8 at CE Level 2. Pupils can still change it. A refresh or the Back
   button keeps whatever level was chosen on the page. */
const YEAR_LEVEL = { year5: 'y5', year6: 'y6', year7: 'ce1', year8: 'ce2' };
(function () {
  try {
    const lv = YEAR_LEVEL[new URLSearchParams(location.search).get('from')];
    if (!lv) return;
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return;
    const s = loadSettings();
    if (s.level !== lv) { s.level = lv; saveSettings(s); }
  } catch (e) {}
})();
/* A link from the teacher's desk (magister/) can set the level and grammar
   points: ?lv=ce1&t=v_impf,n1_all. Pupils can still change them afterwards. */
(function () {
  try {
    const u = new URLSearchParams(location.search), lv = u.get('lv');
    if (!lv || !LC.LEVEL[lv]) return;
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return;
    const s = loadSettings(); s.level = lv;
    const t = (u.get('t') || '').split(',').filter(x => LC.TOPIC[x]);
    if (t.length) s.topics[lv] = t;
    saveSettings(s);
  } catch (e) {}
})();
/* grammar points that make subject-verb-object sentences, where the sentence setting matters */
const SENSE_TOPIC = t => ['s_svo', 's_purp', 's_indcom', 's_indst', 's_cum', 's_indq', 's_result', 's_fear', 's_gerv'].includes(t.id);
function getCfg() {
  const s = loadSettings();
  const topics = (s.topics[s.level] || LC.defaultTopics(s.level)).filter(t => LC.TOPIC[t]);
  return { level: s.level, topics: topics.length ? topics : LC.defaultTopics(s.level), sense: senseNow(s) };
}
/* Serious, silly or both kinds of made-up sentence (see LC.SENSES) */
function senseNow(s) { s = s || loadSettings(); return LC.SENSES.some(x => x[0] === s.sense) ? s.sense : 'serious'; }
/* A link can set it too: ?sense=silly (the teacher's desk adds it). */
(function () {
  try {
    const v = new URLSearchParams(location.search).get('sense');
    if (!v || !LC.SENSES.some(x => x[0] === v)) return;
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) return;
    const s = loadSettings(); s.sense = v; saveSettings(s);
  } catch (e) {}
})();
/* the chips for the sentence setting, shown when an activity uses sentences */
function senseRow(e) {
  const cur = senseNow(), about = LC.SENSES.find(x => x[0] === cur)[2];
  return `<div class="accrow senserow"><span class="label" style="margin:0">Serious or silly sentences?</span><div class="chips" style="margin:0" role="group" aria-label="Serious or silly sentences">
    ${LC.SENSES.map(([v, l]) => `<button class="chip" data-sense="${v}" aria-pressed="${cur === v}" title="${e(LC.SENSES.find(x => x[0] === v)[2])}">${l}</button>`).join('')}</div>
    <span class="muted small">${e(cur === 'both' ? 'A mixture of serious sentences (grammatically correct and sensible) and silly ones (grammatically correct but nonsense).' : cur[0].toUpperCase() + cur.slice(1) + ' sentences are ' + about + '.')}</span></div>`;
}
/* Render the chooser into el. opts.filter(topic) hides topics an activity cannot use.
   opts.onChange(cfg) runs after every change. */
function settingsPanel(el, opts) {
  opts = opts || {};
  const filter = opts.filter || (() => true);
  function render() {
    const s = loadSettings(), cfg = getCfg(), li = LC.lvIndex(cfg.level);
    const ext = LC.extensionTopics(cfg.level);
    /* GCSE (teacher-only) grammar points and level appear only for a teacher, or once a teacher's link has chosen GCSE */
    const usable = (LC.topicsFor ? LC.topicsFor(cfg.level) : LC.TOPICS).filter(filter);
    const now = usable.filter(t => LC.lvIndex(t.from) <= li || ext.includes(t.id));
    const later = usable.filter(t => !now.includes(t));
    const groups = [...new Set(usable.map(t => t.group))];
    const row = t => `<div class="trow"><input type="checkbox" id="tp-${t.id}" data-t="${t.id}"${cfg.topics.includes(t.id) ? ' checked' : ''}>
      <label for="tp-${t.id}">${esc(t.label)}</label>${ext.includes(t.id) ? '<span class="ext" title="Not part of this level by default: tick to add it">extension</span>' : ''}${LC.lvIndex(t.from) > li && !ext.includes(t.id) ? `<span class="later">${esc(LC.LEVEL[t.from].short)}</span>` : ''}
      <button class="only" data-only="${t.id}" title="Practise only this">only this</button></div>`;
    const block = list => `<div class="tgroups">${groups.map(g => { const ts = list.filter(t => t.group === g); return ts.length ? `<div class="tgroup"><h4>${esc(g)}</h4>${ts.map(row).join('')}</div>` : ''; }).join('')}</div>`;
    const n = cfg.topics.filter(id => usable.some(t => t.id === id)).length;
    el.innerHTML = `<h2>Level <span>choose a level, then switch grammar points on or off</span></h2>
      <div class="chips" role="group" aria-label="Level">${(LC.levelsFor ? LC.levelsFor(cfg.level) : LC.LEVELS).map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === cfg.level}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(LC.LEVEL[cfg.level].about)}</p>
      <div class="row"><span class="tsummary">${n} grammar point${n === 1 ? '' : 's'} switched on.</span><span class="spacer" style="flex:1"></span>
        <button class="btn sm" data-act="default">Level defaults</button><button class="btn sm" data-act="all">Everything at this level</button></div>
      ${block(now)}
      ${later.length ? `<details class="more"${later.some(t => cfg.topics.includes(t.id)) ? ' open' : ''}><summary>Add grammar points from later levels</summary>${block(later)}</details>` : ''}
      ${usable.some(t => SENSE_TOPIC(t)) ? senseRow(esc) : ''}`;
  }
  function setTopics(list) {
    const s = loadSettings(); s.topics[s.level] = list; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg());
  }
  el.addEventListener('click', e => {
    const lv = e.target.closest('[data-lv]'), only = e.target.closest('[data-only]'), act = e.target.closest('[data-act]');
    if (lv) { const s = loadSettings(); s.level = lv.dataset.lv; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
    const sn = e.target.closest('[data-sense]');
    if (sn) { const s = loadSettings(); s.sense = sn.dataset.sense; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
    if (only) setTopics([only.dataset.only]);
    if (act) {
      const cfg = getCfg(), li = LC.lvIndex(cfg.level), ext = LC.extensionTopics(cfg.level);
      if (act.dataset.act === 'default') setTopics(LC.defaultTopics(cfg.level));
      else setTopics(LC.TOPICS.filter(t => LC.lvIndex(t.from) <= li || ext.includes(t.id)).map(t => t.id));
    }
  });
  el.addEventListener('change', e => {
    const cb = e.target.closest('[data-t]'); if (!cb) return;
    const cfg = getCfg(); let list = cfg.topics.slice();
    if (cb.checked) list.push(cb.dataset.t); else list = list.filter(x => x !== cb.dataset.t);
    if (!list.length) { cb.checked = true; return; }
    setTopics([...new Set(list)]);
  });
  render();
  return { render };
}
/* the cfg used by an activity, keeping only topics it can use */
function cfgFor(filter) {
  const c = getCfg();
  if (!filter) return c;
  const t = c.topics.filter(id => filter(LC.TOPIC[id]));
  return { level: c.level, topics: t.length ? t : LC.defaultTopics(c.level).filter(id => filter(LC.TOPIC[id])), sense: c.sense };
}

/* ---------- team themes (shared with Quiz Show) ---------- */
const SLOT_COLOURS = ['#5b9be0', '#e2655a', '#6fbf73', '#c9a0e8'];
const TEAM_THEMES = [
  { id: 'circus', name: 'Factiones (Circus Maximus)', teams: [
    { name: 'Factio Veneta', en: 'the Blues', icon: '🔵', colour: '#5b9be0' }, { name: 'Factio Russata', en: 'the Reds', icon: '🔴', colour: '#e2655a' },
    { name: 'Factio Prasina', en: 'the Greens', icon: '🟢', colour: '#6fbf73' }, { name: 'Factio Albata', en: 'the Whites', icon: '⚪', colour: '#e8e4da' }] },
  { id: 'populi', name: 'Populi (peoples)', teams: [
    { name: 'Romani', en: 'the Romans', icon: '🦅' }, { name: 'Graeci', en: 'the Greeks', icon: '🏺' },
    { name: 'Galli', en: 'the Gauls', icon: '🐗' }, { name: 'Britanni', en: 'the Britons', icon: '🛡️' }] },
  { id: 'gladiatores', name: 'Gladiatores (gladiators)', teams: [
    { name: 'Murmillones', en: 'the fish-helmet fighters', icon: '🐟' }, { name: 'Retiarii', en: 'the net-and-trident fighters', icon: '🔱' },
    { name: 'Secutores', en: 'the chasers', icon: '⚔️' }, { name: 'Thraeces', en: 'the Thracians', icon: '🗡️' }] },
  { id: 'gentes', name: 'Gentes (Roman families)', teams: [
    { name: 'Iulii', en: 'the Julii', icon: '⭐' }, { name: 'Cornelii', en: 'the Cornelii', icon: '📜' },
    { name: 'Claudii', en: 'the Claudii', icon: '🏺' }, { name: 'Fabii', en: 'the Fabii', icon: '🫘' }] },
  { id: 'legiones', name: 'Legiones (legions)', teams: [
    { name: 'Legio II Augusta', en: 'the Second Legion', icon: '♑' }, { name: 'Legio IX Hispana', en: 'the Ninth Legion', icon: '🦅' },
    { name: 'Legio X Fretensis', en: 'the Tenth Legion', icon: '🐬' }, { name: 'Legio XX Valeria Victrix', en: 'the Twentieth Legion', icon: '🐗' }] }
];
TEAM_THEMES.forEach(t => t.teams.forEach((m, k) => { m.colour = m.colour || SLOT_COLOURS[k]; }));
/* team setup block: returns a function that reads {theme, n} */
function teamSetup(el, opts) {
  opts = opts || {}; const min = opts.min || 2, max = opts.max || 4;
  let n = opts.n || 2, th = TEAM_THEMES[0].id;
  try { const s = JSON.parse(localStorage.getItem('latinActivities-teams') || '{}'); if (s.th) th = s.th; if (s.n) n = Math.min(max, Math.max(min, s.n)); } catch (e) {}
  function render() {
    el.innerHTML = `<h2>Teams</h2><div class="label">How many teams?</div><div class="chips">${Array.from({ length: max - min + 1 }, (_, i) => i + min).map(k => `<button class="chip" data-n="${k}" aria-pressed="${k === n}">${k}</button>`).join('')}</div>
      <div class="label">Team names</div><div class="chips">${TEAM_THEMES.map(t => `<button class="chip" data-th="${t.id}" aria-pressed="${t.id === th}">${t.teams[0].icon} ${esc(t.name)}</button>`).join('')}</div>
      <div class="muted small">${TEAM_THEMES.find(t => t.id === th).teams.slice(0, n).map(m => `${m.icon} ${esc(m.name)} (${esc(m.en)})`).join(' · ')}</div>`;
    try { localStorage.setItem('latinActivities-teams', JSON.stringify({ th, n })); } catch (e) {}
  }
  el.addEventListener('click', e => { const a = e.target.closest('[data-n]'), b = e.target.closest('[data-th]'); if (a) n = +a.dataset.n; if (b) th = b.dataset.th; if (a || b) render(); });
  render();
  return () => TEAM_THEMES.find(t => t.id === th).teams.slice(0, n).map(m => Object.assign({ score: 0 }, m));
}
const teamLabel = m => `${m.icon} ${esc(m.name)}`;
function winnerLine(teams, unit) {
  unit = unit || 'point';
  const best = Math.max(...teams.map(t => t.score)), win = teams.filter(t => t.score === best);
  const pts = `${best} ${unit}${best === 1 ? '' : 's'}`;
  return win.length > 1 ? `A draw between ${win.map(teamLabel).join(' and ')}, with ${pts} each!` : `Victoria! ${teamLabel(win[0])} win with ${pts}.`;
}
function teamsBar(teams, cur, fmt) {
  return `<div class="teams">${teams.map((t, i) => `<div class="team${i === cur ? ' cur' : ''}" style="border-color:${t.colour}"><div class="nm">${teamLabel(t)}</div><div class="sc">${fmt ? fmt(t) : t.score}</div></div>`).join('')}</div>`;
}

/* ---------- question card ---------- */
const KEYS = ['1', '2', '3', '4'];
function questionHTML(q, o) {
  o = o || {};
  const long = q.long || q.options.some(x => x.length > 34);
  return `<div class="qbox"><div class="qask">${esc(q.ask)}</div>
    <div class="qprompt${long ? ' long' : ''}">${q.lat ? `<span class="lat">${esc(q.prompt)}</span>` : esc(q.prompt)}</div>
    ${o.hideOptions ? '' : `<div class="opts${long ? ' long' : ''}">${q.options.map((x, i) => `<button class="opt${/[a-z]/.test(x) && q.lat === false ? ' lat' : ''}" data-i="${i}"><span class="k">${o.keys === false ? '' : KEYS[i]}</span>${esc(x)}</button>`).join('')}</div>`}
    <div class="feedback" id="fb" role="status"></div></div>`;
}
/* mark the options after an answer; returns true if right */
function markOptions(container, q, i) {
  const ok = q.options[i] === q.answer;
  container.querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (q.options[k] === q.answer) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); else b.classList.add('dim'); });
  return ok;
}
/* passing: after a wrong answer the question passes once to the next team.
   tryOption marks only the wrong choice, so the answer stays hidden for them. */
function tryOption(container, q, i, canPass) {
  if (q.options[i] === q.answer || !canPass) return markOptions(container, q, i);
  const b = container.querySelectorAll('.opt')[i]; b.disabled = true; b.classList.add('wrong');
  return false;
}
/* typed answers: ignore case, accents, macrons and extra spaces */
const norm = s => digitsToWords(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim().replace(/j/g, 'i');

/* numbers typed as digits: "8" counts as "eight", "21" as "twenty one", "100" as "one hundred".
   numberIn reads a whole answer as a number ("8", "eight", "twenty-one", "a hundred") or gives null;
   digitsToWords turns every run of digits in a piece of text into words. */
const NUM_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const NUM_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function numWords(n) {
  if (n < 20) return NUM_ONES[n];
  if (n < 100) return NUM_TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + NUM_ONES[n % 10] : '');
  if (n < 1000) return NUM_ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + numWords(n % 100) : '');
  if (n < 1000000) return numWords(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + numWords(n % 1000) : '');
  return String(n);
}
const NUM_OF = new Map();
for (let n = 0; n <= 1000; n++) { NUM_OF.set(numWords(n), n); NUM_OF.set(numWords(n).replace(/ and /, ' '), n); }
[['a hundred', 100], ['hundred', 100], ['a thousand', 1000], ['thousand', 1000]].forEach(([w, n]) => NUM_OF.set(w, n));
const digitsToWords = s => String(s).replace(/\d[\d,]*/g, d => { const n = +d.replace(/,/g, ''); return Number.isFinite(n) && n < 1000000 ? ' ' + numWords(n) + ' ' : d; });
function numberIn(s) {
  const t = String(s).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[-–]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (/^\d+$/.test(t)) return +t;
  return NUM_OF.has(t) ? NUM_OF.get(t) : null;
}

function say(el, html, good) { el.innerHTML = html; el.className = 'feedback ' + (good === true ? 'good' : good === false ? 'bad' : ''); }
function confetti() { /* a small celebration, no libraries */
  const c = document.createElement('div'); c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden';
  for (let i = 0; i < 60; i++) { const s = document.createElement('span'); const x = Math.random() * 100;
    s.textContent = ['🏛️', '🦅', '⭐', '🏆', '🌿'][i % 5];
    s.style.cssText = `position:absolute;left:${x}vw;top:-40px;font-size:${18 + Math.random() * 18}px;transition:transform ${1.8 + Math.random() * 1.6}s cubic-bezier(.2,.6,.4,1),opacity 3s;`;
    c.appendChild(s); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${(Math.random() - .5) * 30}vw, ${105 + Math.random() * 10}vh) rotate(${Math.random() * 720}deg)`; s.style.opacity = '.2'; })); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
}

root.UI = { numberIn, digitsToWords, numWords, senseNow, senseRow, esc, latinDate, LDATE, DOMUM, topbar, settingsPanel, getCfg, cfgFor, loadSettings, saveSettings, TEAM_THEMES, teamSetup, teamLabel, teamsBar, winnerLine,
  questionHTML, markOptions, tryOption, norm, say, confetti };
})(window);
