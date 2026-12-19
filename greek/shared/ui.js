/* =====================================================================
   SHARED UI for the Greek activities: top bar, Greek date, the Οἴκαδε
   (home) button, level and grammar-point chooser, accents setting, team
   themes, the Greek keyboard and small helpers.
   Needs greek-data.js and greek-core.js loaded first.
   It mirrors shared/ui.js on the Latin side, so activities can be shared.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, GK = root.GK;

/* ---------- settings: level + grammar points + accents ---------- */
/* The Alphabet area (τὰ γράμματα, #grammata on the homepage) opens the games with
   ?area=grammata&lv=l1&t=abc_name,…: there they keep settings of their own, so
   playing the alphabet version never changes the grammar points a pupil has
   chosen for the ordinary game. */
const AREA = (function () { try { return new URLSearchParams(location.search).get('area') === 'grammata' ? 'grammata' : ''; } catch (e) { return ''; } })();
const AREA_TOPICS = ['abc_name', 'abc_sound', 'tr_en', 'tr_gk', 'tr_names', 'or_breath', 'or_nu', 'or_spell'];
const KEY = 'greekActivities-settings-v1' + (AREA ? '-' + AREA : '');
function fromYear() { try { const f = new URLSearchParams(location.search).get('from') || sessionStorage.getItem('greekGames-from') || ''; return f === 'year8' ? 'l2' : f === 'year7' ? 'l1' : ''; } catch (e) { return ''; } }
function loadSettings() {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!s || !LC.LEVEL[s.level]) s = { level: fromYear() || 'l1', topics: {}, accents: 'auto', sense: s && s.sense };
  if (!s.accents) s.accents = 'auto';
  return s;
}
function saveSettings(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

/* Opening an activity from a year-group page (?from=year5 etc.) starts it at
   that year's level: Year 7 at Level 1, Year 8 at Level 2. Pupils can still change it. A refresh or the Back
   button keeps whatever level was chosen on the page. */
const YEAR_LEVEL = { year7: 'l1', year8: 'l2' };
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
/* Level 1 words are printed without accents in the syllabus; Level 2 words with them */
function showAccents() { const s = loadSettings(); return s.accents === 'on' || (s.accents === 'auto' && s.level !== 'l1'); }

/* every piece of text goes through esc, which also drops accents when they are switched off */
const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const esc = s => esc0(showAccents() ? s : GK.noAccents(s));
const gk = s => showAccents() ? String(s) : GK.noAccents(s);

/* ---------- Greek date + Οἴκαδε (standard across the Greek pages) ---------- */
const LDATE = () => `<span class="ldate" title="Today’s date the Greek way: year ${GK.olympiad(new Date()).yr} of the ${ordinal(GK.olympiad(new Date()).ol)} Olympiad (the first Olympic Games were in 776 BC)">${GK.greekDate(new Date())}</span>`;
function ordinal(n) { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
const TEMPLE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2.5 9.5 12 4l9.5 5.5z" fill="currentColor" fill-opacity=".25"/><path d="M3.5 9.5h17M4 11h16"/><path d="M5.5 11.5v7M9 11.5v7M12.5 11.5v7M16 11.5v7M19 11.5v7" stroke-width="1.4"/><path d="M3 18.5h18M2 20.5h20"/></svg>';
const DOMUM = `<a class="domum" href="../" title="Back to the Greek activities homepage">${TEMPLE}Οἴκαδε</a>`;
const GAME_ICON = { 'The Olympic Games': '🏟️', 'Draw It, Act It': '🎭', 'Crosswords': '✏️', 'Word Searches': '🔎', 'Word Ladder': '🪜', 'Speed Sort': '🗃️', 'Roman Market': '🏺', 'Myth Path': '🗺️', 'Inscription Detective': '🔍', 'Ending Wheel': '🎡', 'Γέφυραι': '🌉', 'Ὁ ἀγὼν τῆς ἡμέρας': '☀️', 'Μετάφρασις': '✍️', 'Battleships': '⛵', 'Labyrinth': '🐂', 'Chariot Race': '🐎', 'Oh No!': '😱', 'Grammar Grave Robbers': '🪲', 'Pandora’s Jar': '🏺', 'Lost Kit': '🪖', 'Quiz Board': '🧮', 'Honeycomb': '🐝', 'Agora Auction': '💰',
  'Verb and Noun Dice': '🎲', 'Whack-a-Mole': '🔨', 'Hoplite Duel': '⚔️', 'Pente Grammata': '🟩', 'Derivatives': '🌳', 'Derivation Tree': '🌳', 'Principal Parts': '🗂️', 'Sentence Colourer': '🖍️', 'Word Lookup': '🔍', 'Words, Tables and Grammar': '📚', 'Unseen Builder': '🧩', 'The Alphabet': '🔤', 'Transliteration': '✍️', 'Vocab Quiz': '⚡' };
function topbar(title, sub, cfg) {
  const lv = cfg ? `<span class="lvbadge" title="Level">${esc0(LC.LEVEL[cfg.level].name)}</span>` : '';
  document.getElementById('top').innerHTML = `${DOMUM}<h1 class="brand">${GAME_ICON[title] ? `<span class="gicon" aria-hidden="true">${GAME_ICON[title]}</span>` : ''}${title}<small>${sub}</small></h1>${lv}<div class="spacer"></div>${LDATE()}`;
}

const areaDefaults = lv => LC.defaultTopics(lv).filter(id => LC.TOPIC[id] && ALWAYS(LC.TOPIC[id])).concat(AREA_TOPICS);
function getCfg() {
  const s = loadSettings();
  const topics = (s.topics[s.level] || (AREA ? areaDefaults(s.level) : LC.defaultTopics(s.level))).filter(t => LC.TOPIC[t]);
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
const ALWAYS = t => t.group === 'Word lists';
/* grammar points that make subject-verb-object sentences, where the sentence setting matters */
const SENSE_TOPIC = t => ['s_svo', 's_imp', 's_inf'].includes(t.id);
/* Render the chooser into el. opts.filter(topic) hides topics an activity cannot use. */
function settingsPanel(el, opts) {
  opts = opts || {};
  /* in the Alphabet area only the alphabet, transliteration and spelling points are offered */
  const filter = t => ALWAYS(t) || ((!AREA || AREA_TOPICS.includes(t.id)) && (opts.filter || (() => true))(t));
  function render() {
    const s = loadSettings(), cfg = getCfg(), li = LC.lvIndex(cfg.level);
    /* the teacher-only GCSE level and grammar points appear only for a teacher, or once a teacher's link has chosen GCSE */
    const usable = (LC.topicsFor ? LC.topicsFor(cfg.level) : LC.TOPICS).filter(filter);
    const now = usable.filter(t => LC.lvIndex(t.from) <= li);
    const later = usable.filter(t => !now.includes(t));
    const groups = [...new Set(usable.map(t => t.group))];
    const row = t => `<div class="trow"><input type="checkbox" id="tp-${t.id}" data-t="${t.id}"${cfg.topics.includes(t.id) ? ' checked' : ''}>
      <label for="tp-${t.id}">${esc0(t.label)}</label>${LC.lvIndex(t.from) > li ? `<span class="later">${esc0(LC.LEVEL[t.from].short)}</span>` : ''}
      ${ALWAYS(t) ? '' : `<button class="only" data-only="${t.id}" title="Practise only this">only this</button>`}</div>`;
    const block = list => `<div class="tgroups">${groups.map(g => { const ts = list.filter(t => t.group === g); return ts.length ? `<div class="tgroup"><h4>${esc0(g)}${g === 'Word lists' || ts.length < 2 ? '' : ` <button class="only" data-group="${esc0(g)}" title="Switch on everything in this group, and nothing else">only these</button>`}</h4>${ts.map(row).join('')}</div>` : ''; }).join('')}</div>`;
    const n = cfg.topics.filter(id => usable.some(t => t.id === id && !ALWAYS(t))).length;
    el.innerHTML = `<h2>Level <span>choose a level, then switch grammar points on or off</span></h2>
      <div class="chips" role="group" aria-label="Level">${(LC.levelsFor ? LC.levelsFor(cfg.level) : LC.LEVELS).map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === cfg.level}">${esc0(l.name)} (Year ${l.year})</button>`).join('')}</div>
      <p class="lv-about">${esc0(LC.LEVEL[cfg.level].about)}</p>
      <div class="row"><span class="tsummary">${n} grammar point${n === 1 ? '' : 's'} switched on.</span><span class="spacer" style="flex:1"></span>
        <button class="btn sm" data-act="default">Level defaults</button><button class="btn sm" data-act="all">Everything at this level</button></div>
      ${block(now)}
      ${later.length ? `<details class="more"${later.some(t => cfg.topics.includes(t.id)) ? ' open' : ''}><summary>Add grammar points from Level 2</summary>${block(later)}</details>` : ''}
      <div class="accrow"><span class="label" style="margin:0">Accents</span><div class="chips" style="margin:0">
        ${[['auto', 'As in the syllabus'], ['on', 'Always show'], ['off', 'Never show']].map(([v, l]) => `<button class="chip" data-acc="${v}" aria-pressed="${s.accents === v}">${l}</button>`).join('')}</div>
        <span class="muted small">The syllabus prints Level 1 words without accents and Level 2 words with them. Breathings are always shown. You never need to type accents.</span></div>
      ${usable.some(t => SENSE_TOPIC(t)) ? senseRow(esc0) : ''}`;
  }
  function setTopics(list) { const s = loadSettings(); s.topics[s.level] = list; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
  el.addEventListener('click', e => {
    const lv = e.target.closest('[data-lv]'), only = e.target.closest('[data-only]'), act = e.target.closest('[data-act]'), acc = e.target.closest('[data-acc]');
    if (lv) { const s = loadSettings(); s.level = lv.dataset.lv; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
    if (acc) { const s = loadSettings(); s.accents = acc.dataset.acc; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
    const sn = e.target.closest('[data-sense]');
    if (sn) { const s = loadSettings(); s.sense = sn.dataset.sense; saveSettings(s); render(); if (opts.onChange) opts.onChange(getCfg()); }
    const grp = e.target.closest('[data-group]');
    if (grp) {
      /* e.g. vocabulary only, with no grammar points: every grammar point in the group at this level */
      const cfg = getCfg(), li = LC.lvIndex(cfg.level), usable = (LC.topicsFor ? LC.topicsFor(cfg.level) : LC.TOPICS).filter(filter);
      const inG = usable.filter(t => t.group === grp.dataset.group), atLv = inG.filter(t => LC.lvIndex(t.from) <= li);
      const keep = cfg.topics.filter(t => LC.TOPIC[t] && ALWAYS(LC.TOPIC[t]));
      setTopics(keep.concat((atLv.length ? atLv : inG).map(t => t.id)));
    }
    if (only) { const keep = getCfg().topics.filter(t => LC.TOPIC[t] && ALWAYS(LC.TOPIC[t])); setTopics(keep.concat([only.dataset.only])); }
    if (act) {
      const cfg = getCfg(), li = LC.lvIndex(cfg.level);
      if (AREA) setTopics(areaDefaults(cfg.level));
      else if (act.dataset.act === 'default') setTopics(LC.defaultTopics(cfg.level));
      else setTopics(LC.TOPICS.filter(t => LC.lvIndex(t.from) <= li).map(t => t.id));
    }
  });
  el.addEventListener('change', e => {
    const cb = e.target.closest('[data-t]'); if (!cb) return;
    const cfg = getCfg(); let list = cfg.topics.slice();
    if (cb.checked) list.push(cb.dataset.t); else list = list.filter(x => x !== cb.dataset.t);
    if (!list.some(t => LC.TOPIC[t] && !ALWAYS(LC.TOPIC[t]))) { cb.checked = true; return; }
    setTopics([...new Set(list)]);
  });
  render();
  return { render };
}
function cfgFor(filter) {
  const c = getCfg();
  if (!filter) return c;
  const keep = id => LC.TOPIC[id] && (ALWAYS(LC.TOPIC[id]) || filter(LC.TOPIC[id]));
  const t = c.topics.filter(keep);
  return { level: c.level, topics: t.some(id => !ALWAYS(LC.TOPIC[id])) ? t : LC.defaultTopics(c.level).filter(keep), sense: c.sense };
}

/* ---------- team themes ---------- */
const SLOT_COLOURS = ['#5b9be0', '#e2655a', '#6fbf73', '#c9a0e8'];
const TEAM_THEMES = [
  { id: 'poleis', name: 'Πόλεις (city-states)', teams: [
    { name: 'Ἀθηναῖοι', en: 'the Athenians', icon: '🦉' }, { name: 'Σπαρτιᾶται', en: 'the Spartans', icon: '🛡️' },
    { name: 'Κορίνθιοι', en: 'the Corinthians', icon: '🐎' }, { name: 'Θηβαῖοι', en: 'the Thebans', icon: '🦁' }] },
  { id: 'theoi', name: 'Θεοί (gods)', teams: [
    { name: 'Ζεύς', en: 'Zeus', icon: '⚡' }, { name: 'Ποσειδῶν', en: 'Poseidon', icon: '🔱' },
    { name: 'Ἀθηνᾶ', en: 'Athena', icon: '🦉' }, { name: 'Ἀπόλλων', en: 'Apollo', icon: '☀️' }] },
  { id: 'heroes', name: 'Ἥρωες (heroes)', teams: [
    { name: 'Ἀχιλλεύς', en: 'Achilles', icon: '⚔️' }, { name: 'Ὀδυσσεύς', en: 'Odysseus', icon: '⛵' },
    { name: 'Ἡρακλῆς', en: 'Heracles', icon: '🦁' }, { name: 'Περσεύς', en: 'Perseus', icon: '🐍' }] },
  { id: 'mousai', name: 'Μοῦσαι (Muses)', teams: [
    { name: 'Καλλιόπη', en: 'Calliope (epic poetry)', icon: '📜' }, { name: 'Κλειώ', en: 'Clio (history)', icon: '🏛️' },
    { name: 'Οὐρανία', en: 'Urania (the stars)', icon: '⭐' }, { name: 'Θάλεια', en: 'Thalia (comedy)', icon: '🎭' }] },
  { id: 'hoplites', name: 'Ὁπλῖται (hoplite shields)', teams: [
    { name: 'Γλαῦξ', en: 'the Owl', icon: '🦉' }, { name: 'Λάμβδα', en: 'the Lambda', icon: '🔺' },
    { name: 'Πήγασος', en: 'the Pegasus', icon: '🐴' }, { name: 'Γοργώ', en: 'the Gorgon', icon: '🐍' }] }
];
TEAM_THEMES.forEach(t => t.teams.forEach((m, k) => { m.colour = m.colour || SLOT_COLOURS[k]; }));
function teamSetup(el, opts) {
  opts = opts || {}; const min = opts.min || 2, max = opts.max || 4;
  let n = opts.n || 2, th = TEAM_THEMES[0].id;
  try { const s = JSON.parse(localStorage.getItem('greekActivities-teams') || '{}'); if (s.th && TEAM_THEMES.some(t => t.id === s.th)) th = s.th; if (s.n) n = Math.min(max, Math.max(min, s.n)); } catch (e) {}
  function render() {
    el.innerHTML = `<h2>Teams</h2><div class="label">How many teams?</div><div class="chips">${Array.from({ length: max - min + 1 }, (_, i) => i + min).map(k => `<button class="chip" data-n="${k}" aria-pressed="${k === n}">${k}</button>`).join('')}</div>
      <div class="label">Team names</div><div class="chips">${TEAM_THEMES.map(t => `<button class="chip" data-th="${t.id}" aria-pressed="${t.id === th}">${t.teams[0].icon} ${esc0(t.name)}</button>`).join('')}</div>
      <div class="muted small">${TEAM_THEMES.find(t => t.id === th).teams.slice(0, n).map(m => `${m.icon} ${esc0(m.name)} (${esc0(m.en)})`).join(' · ')}</div>`;
    try { localStorage.setItem('greekActivities-teams', JSON.stringify({ th, n })); } catch (e) {}
  }
  el.addEventListener('click', e => { const a = e.target.closest('[data-n]'), b = e.target.closest('[data-th]'); if (a) n = +a.dataset.n; if (b) th = b.dataset.th; if (a || b) render(); });
  render();
  return () => TEAM_THEMES.find(t => t.id === th).teams.slice(0, n).map(m => Object.assign({ score: 0 }, m));
}
const teamLabel = m => `${m.icon} ${esc0(m.name)}`;
function winnerLine(teams, unit) {
  unit = unit || 'point';
  const best = Math.max(...teams.map(t => t.score)), win = teams.filter(t => t.score === best);
  const pts = `${best} ${unit}${best === 1 ? '' : 's'}`;
  return win.length > 1 ? `A draw between ${win.map(teamLabel).join(' and ')}, with ${pts} each!` : `Νίκη! ${teamLabel(win[0])} win with ${pts}.`;
}
function teamsBar(teams, cur, fmt) {
  return `<div class="teams">${teams.map((t, i) => `<div class="team${i === cur ? ' cur' : ''}" style="border-color:${t.colour}"><div class="nm">${teamLabel(t)}</div><div class="sc">${fmt ? fmt(t) : t.score}</div></div>`).join('')}</div>`;
}

/* ---------- question card ---------- */
const KEYS = ['1', '2', '3', '4'];
const isGreek = x => /[Ͱ-Ͽἀ-῿]/.test(x);
function questionHTML(q, o) {
  o = o || {};
  const long = q.long || q.options.some(x => x.length > 34);
  return `<div class="qbox"><div class="qask">${esc(q.ask)}</div>
    <div class="qprompt${long ? ' long' : ''}">${q.lat ? `<span class="lat">${esc(q.prompt)}</span>` : esc(q.prompt)}</div>
    ${o.hideOptions ? '' : `<div class="opts${long ? ' long' : ''}">${q.options.map((x, i) => `<button class="opt${isGreek(x) ? ' lat' : ''}" data-i="${i}"><span class="k">${o.keys === false ? '' : KEYS[i]}</span>${esc(x)}</button>`).join('')}</div>`}
    <div class="feedback" id="fb" role="status"></div></div>`;
}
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
/* typed answers: ignore accents, breathings, iota subscripts, final sigma, (ν) and spaces.
   An answer like "ἦ / ἦν" accepts either form. */
const norm = s => GK.bare(s);
function matches(typed, answer) { const t = norm(typed); return String(answer).split(/\s*\/\s*/).some(a => norm(a) === t) || norm(answer) === t; }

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
function confetti() {
  const c = document.createElement('div'); c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden';
  for (let i = 0; i < 60; i++) { const s = document.createElement('span'); const x = Math.random() * 100;
    s.textContent = ['🏺', '🦉', '⭐', '🏆', '🫒'][i % 5];
    s.style.cssText = `position:absolute;left:${x}vw;top:-40px;font-size:${18 + Math.random() * 18}px;transition:transform ${1.8 + Math.random() * 1.6}s cubic-bezier(.2,.6,.4,1),opacity 3s;`;
    c.appendChild(s); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `translate(${(Math.random() - .5) * 30}vw, ${105 + Math.random() * 10}vh) rotate(${Math.random() * 720}deg)`; s.style.opacity = '.2'; })); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
}

/* ---------- Greek keyboard ----------
   Typing on an ordinary keyboard gives Greek letters, laid out as on a Greek
   keyboard (a→α, b→β, u→θ, j→ξ, c→ψ, v→ω, x→χ, w→ς). [ adds a rough
   breathing ῾ to the word, ] a smooth one ᾿. An on-screen keyboard is shown
   under the box for tablets and anyone who has not learnt the layout.        */
const MAP = { a: 'α', b: 'β', g: 'γ', d: 'δ', e: 'ε', z: 'ζ', h: 'η', u: 'θ', i: 'ι', k: 'κ', l: 'λ', m: 'μ', n: 'ν', j: 'ξ', o: 'ο', p: 'π', r: 'ρ', s: 'σ', w: 'ς', t: 'τ', y: 'υ', f: 'φ', x: 'χ', c: 'ψ', v: 'ω', q: ';' };
const KEYROWS = [['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ'], ['ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π'], ['ρ', 'σ', 'ς', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω']];
const LATIN_KEY = Object.fromEntries(Object.entries(MAP).map(([k, v]) => [v, k]));
/* give the current word a breathing */
function breathe(text, mark) {
  const m = text.match(/(\S*)$/), start = text.length - m[1].length, word = m[1].normalize('NFD').replace(/[̓̔]/g, '');
  const chars = [...word];
  let at = -1;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i].toLowerCase();
    if ('αεηιουω'.includes(c)) { const nx = (chars[i + 1] || '').toLowerCase(); at = i; if (['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ου', 'ηυ'].includes(c + nx)) at = i + 1; break; }
    if (c === 'ρ' && i === 0) { at = 0; break; }
    if (!/[̀-ͯ]/.test(c)) break; /* a word starting with a consonant has no breathing */
  }
  if (at < 0) return text;
  chars.splice(at + 1, 0, mark);
  return text.slice(0, start) + chars.join('').normalize('NFC');
}
const finalSigma = t => t.replace(/σ(?=$|[\s,.;·!?])/g, 'ς');
function greekInput(input, opts) {
  opts = opts || {};
  input.setAttribute('lang', 'el'); input.setAttribute('autocomplete', 'off'); input.setAttribute('autocapitalize', 'off'); input.setAttribute('spellcheck', 'false');
  input.classList.add('lat');
  const insert = ch => {
    ch = String(ch);
    const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? input.value.length;
    if (ch === ' ') pending = '';
    let pre = input.value.slice(0, a) + ch;
    /* a breathing chosen before the word was typed: keep it on the word's first vowel (or diphthong) */
    if (pending) pre = breathe(pre, pending);
    let v = pre + input.value.slice(b);
    if (ch === ' ') { v = finalSigma(v); pre = finalSigma(pre); }
    input.value = v; const pos = pre.length; input.setSelectionRange(pos, pos);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  let pending = '';
  const mark = m => { const a = input.selectionStart ?? input.value.length; if (/(^|\s)$/.test(input.value.slice(0, a))) { pending = m; return; } const before = breathe(input.value.slice(0, a), m); input.value = before + input.value.slice(a); input.setSelectionRange(before.length, before.length); input.dispatchEvent(new Event('input', { bubbles: true })); };
  input.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === '[') { e.preventDefault(); mark('̔'); return; }
    if (k === ']') { e.preventDefault(); mark('̓'); return; }
    if (k.length === 1 && /[a-zA-Z]/.test(k) && MAP[k.toLowerCase()]) {
      e.preventDefault(); let g = MAP[k.toLowerCase()];
      if (k !== k.toLowerCase()) g = g.toUpperCase();
      insert(g);
    }
  });
  /* phones and tablets with their own keyboards: convert after the fact */
  input.addEventListener('input', e => {
    if (!/[a-zA-Z\[\]]/.test(input.value)) return;
    const a = input.selectionStart;
    input.value = input.value.replace(/[a-zA-Z]/g, k => { const g = MAP[k.toLowerCase()] || k; return k === k.toLowerCase() ? g : g.toUpperCase(); });
    try { input.setSelectionRange(a, a); } catch (er) {}
  });
  input.addEventListener('blur', () => { input.value = finalSigma(input.value); });
  if (opts.keyboard === false) return;
  const kb = document.createElement('div'); kb.className = 'gkb';
  kb.innerHTML = KEYROWS.map(r => `<div class="gkr">${r.map(c => `<button type="button" class="gkk" data-c="${c}">${c}<small>${LATIN_KEY[c] || ''}</small></button>`).join('')}</div>`).join('') +
    `<div class="gkr"><button type="button" class="gkk wide" data-m="̔" title="Rough breathing (h sound), or press [">῾ rough <small>[</small></button><button type="button" class="gkk wide" data-m="̓" title="Smooth breathing, or press ]">᾿ smooth <small>]</small></button><button type="button" class="gkk wide" data-c=" ">space</button><button type="button" class="gkk wide" data-b="1">⌫</button></div>`;
  kb.addEventListener('mousedown', e => e.preventDefault());
  kb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || input.disabled) return;
    input.focus();
    if (b.dataset.c) insert(b.dataset.c);
    else if (b.dataset.m) mark(b.dataset.m);
    else if (b.dataset.b) { const a = input.selectionStart, z = input.selectionEnd; if (a !== z) { input.value = input.value.slice(0, a) + input.value.slice(z); input.setSelectionRange(a, a); } else if (a > 0) { const pre = [...input.value.slice(0, a)]; pre.pop(); const p = pre.join(''); input.value = p + input.value.slice(a); input.setSelectionRange(p.length, p.length); } input.dispatchEvent(new Event('input', { bubbles: true })); }
  });
  /* phones and tablets: the on-screen Greek keyboard is enough, so the device's own keyboard
     stays down (it would cover the Greek one). A key on the bottom row brings it up if wanted. */
  const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  if (touch) {
    input.setAttribute('inputmode', 'none');
    const last = kb.lastElementChild;
    last.insertAdjacentHTML('beforeend', '<button type="button" class="gkk wide sys" data-sys="1" title="Use your phone’s own keyboard instead">⌨</button>');
    kb.addEventListener('click', e => {
      const b = e.target.closest('[data-sys]'); if (!b) return;
      const own = input.getAttribute('inputmode') === 'none';
      input.setAttribute('inputmode', own ? 'text' : 'none');
      b.textContent = own ? 'αβγ' : '⌨'; b.title = own ? 'Back to the Greek keyboard only' : 'Use your phone’s own keyboard instead';
      input.blur(); setTimeout(() => input.focus(), 50);
    });
  }
  (opts.after || input).insertAdjacentElement('afterend', kb);
  return kb;
}
const KBD_HINT = 'Type with the keys shown on the Greek keyboard (u = θ, j = ξ, c = ψ, v = ω, x = χ). Accents are not needed; σ at the end of a word becomes ς by itself.';

root.UI = { AREA, AREA_TOPICS, numberIn, digitsToWords, numWords, senseNow, senseRow, esc, esc0, gk, LDATE, DOMUM, topbar, settingsPanel, getCfg, cfgFor, loadSettings, saveSettings, showAccents, TEAM_THEMES, teamSetup, teamLabel, teamsBar, winnerLine,
  questionHTML, markOptions, tryOption, norm, matches, say, confetti, greekInput, KEYMAP: MAP, KEYROWS, breathe, finalSigma, KBD_HINT, latinDate: () => GK.greekDate(new Date()) };
})(window);
