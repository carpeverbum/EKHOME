/* =====================================================================
   GRAMMAR TRAINER (Latin: Ludus Grammaticus · Greek: Γυμνάσιον γραμματικῆς).
   Used by grammar-trainer/index.html and greek/grammar-trainer/index.html,
   after the language's data, core and ui scripts, ../shared/trainer-lang.js
   and ../shared/grammar-terms.js.

   One grammar point at a time, from the Common Entrance syllabus, in three
   steps:
     1. Tabula / Πίναξ: fill in a table of forms (a noun declined, a verb in
        one tense, an adjective, a pronoun, principal parts…).
     2. Quid est? / Τί ἐστι;: parse single forms (multiple choice).
     3. Verte / Μετάφραζε: translate short sentences that use the point
        (or single forms, where a sentence would not show it).
   A point is mastered after 3 sessions of 80% or more, on at least 2
   different days. Every answer goes to Progressus meus, so mistakes feed
   Errata crebra / Ἁμαρτήματα συχνά.

   Sorting games (shared/grammar-kinds.js builds what to sort): parts of
   speech, declensions, genders, conjugations (Greek: kinds of aorist),
   tenses, persons, and case endings that look the same (a form goes in
   every box it could be). And grammar terms (what "accusative",
   "conjunction" or "ablative absolute" mean). They are the "g_" grammar
   points, so the teacher-led games can ask the same things.

   A teacher (password entered) can choose grammar points and make a link
   for a class; links from the Teacher's Desk (?lv=…&t=…) work too.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, UI = root.UI, TL = root.TL, GK = root.GK, GT = root.GrammarTerms;
const G = TL.GREEK;
const $ = id => document.getElementById(id);
const esc = s => UI.esc(s);
const pick = LC.pick, shuffle = LC.shuffle, uniq = a => [...new Set(a)];
const app = $('app');
const TITLE = 'Grammar Trainer';
const SUB = G ? 'Γυμνάσιον γραμματικῆς · tables, parsing and translation' : 'Ludus Grammaticus · tables, parsing and translation';
const MKEY = TL.storeKey('grammarTrainer'), SETKEY = TL.storeKey('grammarTrainer-set');
const STEP_NAMES = G ? ['Πίναξ', 'Τί ἐστι;', 'Μετάφραζε'] : ['Tabula', 'Quid est?', 'Verte'];
const level = () => UI.loadSettings().level;
function setLevel(lv) { const s = UI.loadSettings(); s.level = lv; UI.saveSettings(s); }
const tier = () => TL.levelTier(level());
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const sense = () => (UI.senseNow ? UI.senseNow() : 'serious');

/* ======================= which grammar points ======================= */
const SKIP = G ? /^(wl_|g_|voc_(?!pp$))/ : /^(g_|voc_(?!pp$))/;
const GKS = root.GKinds;
const SPECIAL_ALL = [
  { id: 'g_pos', label: 'Sort the words: parts of speech', icon: '🗂️', about: 'Put each word in the right box: noun, verb, adjective, adverb and so on.' },
  { id: 'g_decl', label: 'Sort by declension', icon: '📦', about: G ? 'Nouns and adjectives into their declensions. An adjective like καλός, -ή, -όν goes in two boxes.' : 'Nouns and adjectives into their declensions. An adjective like bonus, -a, -um goes in two boxes.' },
  { id: 'g_gender', label: 'Sort by gender', icon: '⚖️', about: 'Nouns into masculine, feminine and neuter.' },
  G ? { id: 'g_conj', label: 'Sort the aorists', icon: '🔧', about: 'Verbs with a weak aorist (ἔλυσα) and verbs with a strong aorist (ἔλαβον).' }
    : { id: 'g_conj', label: 'Sort by conjugation', icon: '🔧', about: 'Verbs into their conjugations, from their principal parts.' },
  { id: 'g_tense', label: 'Sort by tense', icon: '⏳', about: G ? 'Verb forms into present, imperfect, future and aorist.' : 'Verb forms into present, imperfect, perfect and the other tenses.' },
  { id: 'g_person', label: 'Sort by person', icon: '👥', about: 'Verb forms by their personal endings: I, you, he, she or it, we, you, they.' },
  { id: 'g_case', label: 'Case endings that look the same', icon: '🔍', about: G ? 'Put each form in every box it could be: χώρας can be genitive singular or accusative plural.' : 'Put each form in every box it could be: puellae can be genitive singular, dative singular or nominative plural.' },
  { id: 'g_terms', label: 'Grammar terms', icon: '📖', about: 'What do “accusative”, “conjunction” and “subjunctive” mean? Learn the words for talking about grammar.' }
];
/* the sorting games of this level */
const specialsHere = () => SPECIAL_ALL.filter(s => LC.TOPIC[s.id] && LC.lvIndex(LC.TOPIC[s.id].from) <= LC.lvIndex(level()));
const isSpecial = id => SPECIAL_ALL.some(s => s.id === id);
/* the old names of the first two (before they were grammar points of their own) */
const OLD_ID = { x_sort: 'g_pos', x_terms: 'g_terms' };
const topicsAll = () => (LC.topicsFor ? LC.topicsFor(level()) : LC.TOPICS).filter(t => !SKIP.test(t.id) && (TABLE[t.id] || LC.TOPIC[t.id]));
const label = id => (SPECIAL_ALL.find(s => s.id === id) || LC.TOPIC[id] || { label: id }).label;
/* sentence points have no table of their own: practise the forms they are built on */
const SUPPORT = G ? { s_svo: 'n2', s_imp: 'v_imper', s_dpos: 'n1f', s_inf: 'v_inf', s_comp: 'comp', s_time: 'n3' }
  : { s_svo: null, s_purp: 'v_subj1', s_indcom: 'v_subj1', s_ablabs: 'v_part', s_indst: 'v_infall', s_cum: 'v_subj2', s_indq: 'v_subj3', s_result: 'v_subj3', s_fear: 'v_subj3', s_gerv: null };
function supportOf(t) {
  if (!(t in SUPPORT)) return null;
  if (!G && t === 's_svo') return LC.lvIndex(level()) >= LC.lvIndex('y6') ? 'n2_all' : 'n1_na';
  return SUPPORT[t];
}

/* ---- a teacher's link: ?gt=1&lv=…&t=… (from this page) or ?lv=…&t=… (from the Teacher's Desk) ---- */
(function fromLink() {
  const u = TL.freshLink(); if (!u) return;
  const lv = u.get('lv'); if (lv && LC.LEVEL[lv]) setLevel(lv);
  const t = uniq((u.get('t') || '').split(',').map(x => OLD_ID[x] || x).filter(x => LC.TOPIC[x] || isSpecial(x)));
  try { if (t.length) sessionStorage.setItem(SETKEY, JSON.stringify(t)); } catch (e) {}
})();
const teacherSet = () => { try { const t = JSON.parse(sessionStorage.getItem(SETKEY) || 'null'); return Array.isArray(t) && t.length ? t : null; } catch (e) { return null; } };
let showAll = false;

/* ======================= mastery ======================= */
let M = read(MKEY, {});
Object.entries(OLD_ID).forEach(([o, n]) => { if (M[o] && !M[n]) { M[n] = M[o]; delete M[o]; write(MKEY, M); } });
const rec = id => M[id] || { s: [] };
function goodDays(id) { const s = rec(id).s.filter(x => x.p >= 80); return { n: s.length, days: uniq(s.map(x => x.d)).length }; }
const mastered = id => !!rec(id).m;
function saveSession(id, p) {
  const r = rec(id); r.s.push({ d: today(), p }); r.s = r.s.slice(-12);
  const g = r.s.filter(x => x.p >= 80);
  if (!r.m && g.length >= 3 && uniq(g.map(x => x.d)).length >= 2) r.m = today();
  M[id] = r; write(MKEY, M);
  return r;
}
function stars(id) {
  if (mastered(id)) return '<span class="gt-stars won" title="Mastered">🏅 Mastered</span>';
  const n = Math.min(3, goodDays(id).n);
  return `<span class="gt-stars" title="${n} good session${n === 1 ? '' : 's'} (80% or more). Three, on two different days, masters it.">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
}
const lastScore = id => { const s = rec(id).s; return s.length ? s[s.length - 1].p : null; };

/* ======================= home ======================= */
function home() {
  S = null;
  UI.topbar(TITLE, SUB, { level: level() });
  const lv = level(), li = LC.lvIndex(lv), set = teacherSet(), limit = set && !showAll ? set : null;
  const all = topicsAll().filter(t => !limit || limit.includes(t.id));
  const now = all.filter(t => LC.lvIndex(t.from) <= li), later = all.filter(t => LC.lvIndex(t.from) > li);
  const groups = uniq(all.map(t => t.group));
  const row = t => { const p = lastScore(t.id); return `<button class="gt-topic${mastered(t.id) ? ' won' : ''}" data-topic="${t.id}"><span class="gt-tl">${esc(t.label)}</span>
    ${LC.lvIndex(t.from) > li ? `<span class="later">${esc(LC.LEVEL[t.from].short)}</span>` : ''}${p != null ? `<span class="muted small">last time ${p}%</span>` : ''}${stars(t.id)}</button>`; };
  const block = list => groups.map(g => { const ts = list.filter(t => t.group === g); return ts.length ? `<div class="gt-group"><h3>${esc(g)}</h3>${ts.map(row).join('')}</div>` : ''; }).join('');
  const specials = (limit ? SPECIAL_ALL.filter(s => LC.TOPIC[s.id] && limit.includes(s.id)) : specialsHere());
  app.innerHTML = `${set ? `<div class="vt-set">📌 Your teacher has chosen ${set.length === 1 ? 'this' : 'these'} for you. <button class="btn sm" id="showall">${showAll ? 'Show only my teacher’s choice' : 'Show everything'}</button></div>` : ''}
    <section class="panel"><h2>Level</h2>
      <div class="chips" role="group" aria-label="Level">${(LC.levelsFor ? LC.levelsFor(lv) : LC.LEVELS).map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === lv}">${esc(l.name)}</button>`).join('')}</div>
      <p class="lv-about">${esc(LC.LEVEL[lv].about)}</p>
      <p class="muted small">Choose a grammar point. Each session has three steps: <b>${STEP_NAMES[0]}</b> (fill in a table), <b>${STEP_NAMES[1]}</b> (what form is it?) and <b>${STEP_NAMES[2]}</b> (translate). Score 80% or more in three sessions, on at least two different days, to master it.</p></section>
    ${specials.length ? `<section class="panel"><h2>Sorting games and grammar terms</h2><div class="gt-specials">${specials.map(s => `<button class="gt-special" data-topic="${s.id}"><span class="gt-icon" aria-hidden="true">${s.icon}</span><span><b>${esc(s.label)}</b><small>${esc(s.about)}</small></span>${stars(s.id)}</button>`).join('')}</div></section>` : ''}
    <section class="panel"><h2>Grammar points <span>${now.filter(t => mastered(t.id)).length} of ${now.length} mastered at this level</span></h2>
      ${now.length ? block(now) : '<p class="muted">None at this level.</p>'}
      ${later.length ? `<details class="more"><summary>Grammar points from later levels</summary>${block(later)}</details>` : ''}</section>
    ${TL.isTeacher() ? teacherPanelHTML() : ''}`;
  app.onclick = e => {
    const c = e.target.closest('[data-lv]'); if (c) { setLevel(c.dataset.lv); return home(); }
    const t = e.target.closest('[data-topic]'); if (t) return openTopic(t.dataset.topic);
    if (e.target.id === 'showall') { showAll = !showAll; return home(); }
    if (e.target.id === 'tcopy') { const i = $('tlink'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (er) { document.execCommand('copy'); } e.target.textContent = 'Copied'; }
  };
  if ($('tpick')) $('tpick').onchange = () => { $('tlink').value = teacherLink(); };
}
function teacherPanelHTML() {
  const li = LC.lvIndex(level());
  const list = specialsHere().concat(topicsAll().filter(t => LC.lvIndex(t.from) <= li));
  return `<section class="panel vt-teacher"><h2>For your class <span>teachers only</span></h2>
    <p class="small">Tick what the class should practise, then send the link or put it on the board. Pupils who open it see only these, at this level (they can still show everything). Each pupil’s mastery is their own.</p>
    <div class="gt-pick" id="tpick">${list.map(t => `<label><input type="checkbox" value="${t.id}"> ${esc(t.label)}</label>`).join('')}</div>
    <div class="row"><input type="text" id="tlink" class="vt-link" readonly value="${esc(teacherLink())}" aria-label="Link for your class"><button class="btn" id="tcopy">Copy the link</button></div></section>`;
}
function teacherLink() {
  const u = new URL(location.href.split('?')[0].split('#')[0]);
  u.searchParams.set('gt', '1'); u.searchParams.set('lv', level());
  const t = $('tpick') ? [...$('tpick').querySelectorAll('input:checked')].map(i => i.value) : [];
  if (t.length) u.searchParams.set('t', t.join(','));
  return u.href.replace(/%2C/g, ',');
}

/* ======================= tables ======================= */
const ROWS_P = ['1st sg. (I)', '2nd sg. (you)', '3rd sg. (he, she, it)', '1st pl. (we)', '2nd pl. (you)', '3rd pl. (they)'];
const TN = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', plup: 'pluperfect', aor: 'aorist' };
const cell = (f, desc) => (f == null || f === '' ? null : { f, desc: desc || '' });
const firstGiven = T => { for (let r = 0; r < T.cells.length; r++) for (let c = 0; c < T.cells[r].length; c++) if (T.cells[r][c]) { T.cells[r][c].given = true; return T; } return T; };
/* a pool of words up to the level, widened if that leaves none */
function upTo(list, test, min) {
  min = min || 1;
  let t = tier(), p = list.filter(x => x.tier <= t && test(x));
  for (let k = t + 1; p.length < min && k <= 6; k++) p = list.filter(x => x.tier <= k && test(x));
  return p.length >= min ? p : list.filter(test);
}

/* ----- Latin ----- */
const L = G ? null : (() => {
  const D = LC.D, K = LC.kit;
  const CN = K.CASE_NAME, CASES = K.CASES, ORDER = K.CASE_ORDER;
  const plain = n => !n.flags.includes('pl') && !n.flags.includes('sg');
  const vDict = v => `${LC.verbDict(v)}: ${v.gl}`;
  const tensesHere = () => LC.enabledTenses({ topics: LC.defaultTopics(level()).concat(['v_pres12']) });
  function nounT(decl, cases) {
    const n = pick(upTo(D.NOUNS, x => x.decl === decl && plain(x)));
    const t = LC.decline(n), rows = ORDER.filter(c => cases.includes(c));
    return firstGiven({ title: `${n.nom}, ${n.gen}, ${n.g}.`, sub: n.en, cols: ['singular', 'plural'], rows: rows.map(c => CN[c]),
      cells: rows.map(c => ['sg', 'pl'].map(num => cell(t[num][CASES.indexOf(c)], `${CN[c]} ${num === 'sg' ? 'singular' : 'plural'}`))) });
  }
  function col(v, tense, voice) { const cs = LC.verbCells(v, { tenses: [tense], pass: voice === 'pass' }).filter(c => c.voice === (voice || 'act')); return [0, 1, 2, 3, 4, 5].map(p => { const c = cs.find(x => x.p === p); return c ? cell(c.f, c.desc) : null; }); }
  function verbT(verbs, combos, title) {
    const cols = combos.map(([v, t, voice]) => col(v, t, voice));
    return firstGiven({ title: title || vDict(verbs[0]), cols: combos.map(([v, t, voice]) => (verbs.length > 1 ? LC.verbDict(v) + ': ' : '') + TN[t] + (voice === 'pass' ? ' passive' : '')),
      rows: ROWS_P, cells: ROWS_P.map((_, p) => cols.map(c => c[p])) });
  }
  const regular = test => upTo(D.VERBS, v => test(v), 2);
  function twoVerbs(test) { const p = shuffle(regular(test)); const a = p[0]; const b = p.find(v => v.conj !== a.conj) || p[1] || a; return [a, b]; }
  const tenseT = (tense, test) => { const [a, b] = twoVerbs(test || (() => true)); return verbT(a === b ? [a] : [a, b], [[a, tense], [b, tense]].slice(0, a === b ? 1 : 2), a === b ? null : `${vDict(a)} · ${vDict(b)}`); };
  const irrT = keys => { const v = LC.IRR[pick(keys)], ts = shuffle(tensesHere().filter(t => v.t[t])).slice(0, 2).sort((x, y) => ['pres', 'impf', 'fut', 'perf', 'plup'].indexOf(x) - ['pres', 'impf', 'fut', 'perf', 'plup'].indexOf(y));
    return verbT([v], ts.map(t => [v, t]), `${v.lemma} (irregular): ${v.gl}`); };
  function subjT(which, which2) {
    const v = pick(regular(x => x.t));
    const A = K.subjCells(v, which), B = which2 ? K.subjCells(v, which2) : A.slice(6);
    const c1 = A.slice(0, 6), c2 = which2 ? B.slice(0, 6) : B;
    const name = { impf: 'imperfect', plup: 'pluperfect', pres: 'present', perf: 'perfect' };
    return firstGiven({ title: vDict(v), rows: ROWS_P, cols: which2 ? [name[which] + ' subjunctive', name[which2] + ' subjunctive'] : [name[which] + ' subjunctive active', name[which] + ' subjunctive passive'],
      cells: ROWS_P.map((_, p) => [cell(c1[p] && c1[p].f, c1[p] && c1[p].desc), cell(c2[p] && c2[p].f, c2[p] && c2[p].desc)]) });
  }
  function adjT(type) {
    const a = pick(upTo(D.ADJECTIVES, x => x.type === type && !['ceteri', 'meus', 'tuus', 'noster', 'vester', 'suus'].includes(x.lemma)));
    const F = LC.adjForms(a), num = pick(['sg', 'pl']);
    return firstGiven({ title: a.dict.split(' ').join(', '), sub: `${a.en} · ${num === 'sg' ? 'singular' : 'plural'}`, cols: ['masculine', 'feminine', 'neuter'], rows: ORDER.map(c => CN[c]),
      cells: ORDER.map(c => ['m', 'f', 'n'].map(g => cell(F[g][num][CASES.indexOf(c)], `${CN[c]} ${num === 'sg' ? 'singular' : 'plural'} ${g === 'm' ? 'masculine' : g === 'f' ? 'feminine' : 'neuter'}`))) });
  }
  function pronT(key) {
    const P = K.PRON[key], num = pick(['sg', 'pl']), cs = ['nom', 'acc', 'gen', 'dat', 'abl'];
    return firstGiven({ title: `${key}, ${P.f[0].split(' ')[0]}, ${P.n[0].split(' ')[0]}`, sub: `${P.mean} · ${num === 'sg' ? 'singular' : 'plural'}`, cols: ['masculine', 'feminine', 'neuter'], rows: cs.map(c => CN[c]),
      cells: cs.map((c, ci) => ['m', 'f', 'n'].map(g => cell(P[g][num === 'sg' ? 0 : 1].split(' ')[ci], `${CN[c]} ${num === 'sg' ? 'singular' : 'plural'}`))) });
  }
  const T = {
    n1_na: () => nounT(1, ['nom', 'acc']), n2_na: () => nounT(2, ['nom', 'acc']),
    n1_all: () => nounT(1, CASES), n2_all: () => nounT(2, CASES), n3: () => nounT(3, CASES), n4: () => nounT(4, CASES), n5: () => nounT(5, CASES),
    v_pres12: () => tenseT('pres', v => v.conj <= 2), v_pres345: () => tenseT('pres', v => v.conj >= 3),
    v_impf: () => tenseT('impf'), v_perf: () => tenseT('perf'), v_fut: () => tenseT('fut'), v_plup: () => tenseT('plup'),
    v_sum: () => verbT([LC.IRR.sum], [[LC.IRR.sum, 'pres']], 'sum (irregular): I am'),
    v_sumpast: () => verbT([LC.IRR.sum], [[LC.IRR.sum, 'impf'], [LC.IRR.sum, 'perf']], 'sum (irregular): I am'),
    v_irreg2: () => irrT(['possum', 'eo']), v_irreg3: () => irrT(['volo', 'nolo', 'fero']),
    v_pass: () => { const v = pick(regular(x => x.t)), ts = shuffle(tensesHere()).slice(0, 2).sort((a, b) => ['pres', 'impf', 'fut', 'perf', 'plup'].indexOf(a) - ['pres', 'impf', 'fut', 'perf', 'plup'].indexOf(b));
      return verbT([v], ts.map(t => [v, t, 'pass'])); },
    v_dep: () => { const v = pick(D.DEPONENTS); return verbT([v], [[v, 'pres'], [v, 'perf']]); },
    v_subj1: () => subjT('impf'), v_subj2: () => subjT('plup'), v_subj3: () => subjT('pres', 'perf'),
    v_imper: () => { const vs = shuffle(regular(v => !!K.imperatives(v))).slice(0, 4);
      return firstGiven({ title: 'Orders', sub: 'singular: to one person · plural: to more than one', latRows: true, cols: ['singular', 'plural'], rows: vs.map(LC.verbDict),
        cells: vs.map(v => { const i = K.imperatives(v); return [cell(i[0], 'imperative singular'), cell(i[1], 'imperative plural')]; }) }); },
    v_inf: () => { const vs = [1, 2, 3, 4, 5].map(c => pick(regular(v => v.conj === c))).filter(Boolean);
      return firstGiven({ title: 'Present infinitives', sub: '“to …”', latRows: true, cols: ['present infinitive'], rows: vs.map(LC.verbDict), cells: vs.map(v => [cell(v.inf, 'present infinitive active')]) }); },
    v_infall: () => { const v = pick(regular(x => x.t && x.ppp && x.fap)), um = s => s.replace(/us$/, 'um');
      return firstGiven({ title: vDict(v), cols: ['infinitive'], rows: ['present active', 'present passive', 'perfect active', 'perfect passive', 'future active'],
        cells: [[cell(v.inf, 'present infinitive active')], [cell(K.infPas(v), 'present infinitive passive')], [cell(v.perf + 'isse', 'perfect infinitive active')],
          [cell(`${v.ppp} esse / ${um(v.ppp)} esse`, 'perfect infinitive passive')], [cell(`${v.fap} esse / ${um(v.fap)} esse`, 'future infinitive active')]] }); },
    v_part: () => { const v = pick(regular(x => x.t && x.ppp));
      return firstGiven({ title: vDict(v), sub: 'nominative singular masculine', cols: ['participle'], rows: ['present participle (…ing)', 'perfect participle (having been …ed)'],
        cells: [[cell(K.presPart(v), 'present participle')], [cell(v.ppp, 'perfect participle')]] }); },
    v_futpart: () => { const v = pick(regular(x => x.t && x.ppp && x.fap));
      return firstGiven({ title: vDict(v), sub: 'nominative singular masculine', cols: ['participle'], rows: ['present participle (…ing)', 'perfect participle (having been …ed)', 'future participle (about to …)'],
        cells: [[cell(K.presPart(v), 'present participle')], [cell(v.ppp, 'perfect participle')], [cell(v.fap, 'future participle')]] }); },
    voc_pp: () => { const vs = shuffle(regular(() => true)).slice(0, 5);
      return { title: 'Principal parts', sub: 'the first is given', latRows: true, cols: ['infinitive', 'perfect', 'supine'], rows: vs.map(LC.verbDict),
        cells: vs.map(v => [cell(v.inf, 'present infinitive'), cell(v.perf + 'i', 'perfect'), cell(v.sup, 'supine')]) }; },
    adj12: () => adjT(12), adj3: () => adjT(3),
    comp: () => { const rs = shuffle(D.COMPARISON).slice(0, 5);
      return { title: 'Comparison', sub: 'masculine nominative singular', latRows: true, cols: ['comparative', 'superlative'], rows: rs.map(r => `${r[0]} (${r[3]})`), cells: rs.map(r => [cell(r[1], `comparative: ${r[4]}`), cell(r[2], `superlative: ${r[5]}`)]) }; },
    pron1: () => { const F = { ego: ['ego', 'me', 'mei', 'mihi', 'me'], tu: ['tu', 'te', 'tui', 'tibi', 'te'], nos: ['nos', 'nos', 'nostrum', 'nobis', 'nobis'], vos: ['vos', 'vos', 'vestrum', 'vobis', 'vobis'] };
      const cs = ['nom', 'acc', 'gen', 'dat', 'abl'];
      return firstGiven({ title: 'ego, tu, nos, vos', sub: 'I, you (sg.), we, you (pl.)', cols: ['ego', 'tu', 'nos', 'vos'], rows: cs.map(c => CN[c]), cells: cs.map((c, ci) => ['ego', 'tu', 'nos', 'vos'].map(k => cell(F[k][ci], CN[c]))) }); },
    pron2: () => pronT('is'), pron3: () => pronT(pick(['hic', 'ille', 'qui', 'idem', 'ipse'])),
    num: () => { const rs = shuffle(D.NUMBERS.filter(r => +r[2] <= Math.max(2, tier()))).slice(0, 6).sort((a, b) => +a[1] - +b[1]);
      return { title: 'Numbers', cols: ['Latin'], rows: rs.map(r => r[1]), cells: rs.map(r => [cell(r[0], 'number ' + r[1])]) }; },
    prep: () => { const rs = shuffle(D.PREPOSITIONS.filter(r => +r[3] <= Math.max(2, tier()))).slice(0, 6);
      const ans = c => c === 'acc' ? 'accusative / acc' : c === 'abl' ? 'ablative / abl' : 'accusative or ablative / both / acc or abl / either';
      return { title: 'Prepositions', sub: 'which case follows each one?', latRows: true, cols: ['case'], rows: rs.map(r => `${r[0]} (${r[1]})`), cells: rs.map(r => [cell(ans(r[2]), 'case after ' + r[0])]), words: true }; }
  };
  /* forms that show a grammar point in a sentence (for the translation step) */
  function forms(topic) {
    const set = new Set(), add = f => set.add(TL.normT(f));
    const tense = { v_pres12: 'pres', v_pres345: 'pres', v_impf: 'impf', v_perf: 'perf', v_fut: 'fut', v_plup: 'plup' }[topic];
    if (tense) D.VERBS.forEach(v => { if (topic === 'v_pres12' && v.conj > 2) return; if (topic === 'v_pres345' && v.conj < 3) return; LC.verbCells(v, { tenses: [tense] }).forEach(c => c.voice === 'act' && add(c.f)); });
    else if (topic === 'v_pass') D.VERBS.forEach(v => v.t && LC.verbCells(v, { tenses: ['pres', 'impf', 'fut'], pass: true }).forEach(c => c.voice === 'pass' && add(c.f)));
    else if (/^n\d/.test(topic)) { const d = +topic[1]; D.NOUNS.forEach(n => { if (n.decl !== d) return; const t = LC.decline(n); (t.sg || []).concat(t.pl || []).forEach(add); }); }
    else if (topic === 'adj12' || topic === 'adj3') D.ADJECTIVES.forEach(a => { if (a.type !== (topic === 'adj12' ? 12 : 3)) return; const F = LC.adjForms(a); ['m', 'f', 'n'].forEach(g => ['sg', 'pl'].forEach(n => (F[g][n] || []).forEach(add))); });
    else return null;
    return set;
  }
  return { T, forms };
})();

/* ----- Greek ----- */
const GR = !G ? null : (() => {
  const D = root.GREEK_DATA, CN = ['nominative', 'vocative', 'accusative', 'genitive', 'dative'];
  const GK_EN = v => 'I ' + (v.e || v.en.split(',')[0]);
  const tenses = () => level() === 'l1' ? ['pres', 'impf', 'fut'] : ['pres', 'impf', 'fut', 'aor'];
  const verbs = test => upTo(GK.VERBS.filter(v => !v.irr), test, 2);
  const typeOf = n => n.t[0] === '3' ? '3' : n.t[0] === '2' ? '2' : (n.t === '1m' || n.t === '1ma') ? '1m' : n.t === 'x' ? 'x' : '1f';
  function col(v, t) { const F = GK.tenseForms(v, t) || []; return [0, 1, 2, 3, 4, 5].map(p => cell(F[p], `${ROWS_P[p].replace(/ \(.*/, '').replace('sg.', 'person singular').replace('pl.', 'person plural')}, ${TN[t]}`)); }
  function verbT(combos, title) {
    const cols = combos.map(([v, t]) => col(v, t)), two = combos.some(c => c[0] !== combos[0][0]);
    return firstGiven({ title: title || `${combos[0][0].lemma}: ${GK_EN(combos[0][0])}`, rows: ROWS_P, cols: combos.map(([v, t]) => (two ? v.lemma + ': ' : '') + TN[t]), cells: ROWS_P.map((_, p) => cols.map(c => c[p])) });
  }
  function tenseT(t) { const key = { pres: 'p', impf: 'i', fut: 'f', aor: 'a' }[t]; const p = shuffle(verbs(v => !!v[key] && !!GK.tenseForms(v, t))); const a = p[0], b = p[1];
    return b ? verbT([[a, t], [b, t]], `${a.lemma}: ${GK_EN(a)} · ${b.lemma}: ${GK_EN(b)}`) : verbT([[a, t]]); }
  function irrT(key, name) { const X = D.IRREG[key];
    return firstGiven({ title: name, rows: ROWS_P, cols: ['present', 'imperfect'], cells: ROWS_P.map((_, p) => [cell(X.pres[p], 'present'), cell(X.impf[p], 'imperfect')]) }); }
  function nounT(type) {
    const n = pick(upTo(GK.NOUNS, x => (typeOf(x) === type || (type === '1f' && typeOf(x) === 'x' && !x.sg)) && !x.pl && !x.sg && !x.proper));
    const T = GK.decline(n);
    return firstGiven({ title: GK.nounDict(n), sub: n.en, cols: ['singular', 'plural'], rows: CN, cells: CN.map((c, i) => [cell(T.sg && T.sg[i], c + ' singular'), cell(T.pl && T.pl[i], c + ' plural')]) });
  }
  const genders = ['m', 'f', 'n'], GN = { m: 'masculine', f: 'feminine', n: 'neuter' };
  const T = {
    v_pres: () => tenseT('pres'), v_impf: () => tenseT('impf'), v_fut: () => tenseT('fut'), v_aor: () => tenseT('aor'),
    v_eimi: () => irrT('eimi', 'εἰμί: I am'), v_irr: () => pick([() => irrT('pareimi', 'πάρειμι: I am present'), () => irrT('hoios', 'οἷός τ’ εἰμί: I am able')])(),
    v_imper: () => { const vs = shuffle(verbs(v => !!GK.imperatives(v))).slice(0, 4);
      return firstGiven({ title: 'Orders', sub: 'singular: to one person · plural: to more than one', latRows: true, cols: ['singular', 'plural'], rows: vs.map(v => `${v.lemma} (${v.e || v.en.split(',')[0]})`),
        cells: vs.map(v => { const i = GK.imperatives(v); return [cell(i[0], 'imperative singular'), cell(i[1], 'imperative plural')]; }) }); },
    v_inf: () => { const vs = shuffle(verbs(v => !!GK.presInf(v))).slice(0, 5);
      return firstGiven({ title: 'Present infinitives', sub: '“to …”', latRows: true, cols: ['present infinitive'], rows: vs.map(v => v.lemma), cells: vs.map(v => [cell(GK.presInf(v), 'present infinitive')]) }); },
    voc_pp: () => { const vs = shuffle(verbs(v => !!(GK.tenseForms(v, 'fut') && GK.tenseForms(v, 'aor')))).slice(0, 5);
      return { title: 'Principal parts', sub: 'the present is given', latRows: true, cols: ['future', 'aorist'], rows: vs.map(v => v.lemma), cells: vs.map(v => [cell(GK.tenseForms(v, 'fut')[0], 'future'), cell(GK.tenseForms(v, 'aor')[0], 'aorist')]) }; },
    art: () => { const num = pick(['sg', 'pl']), cs = [0, 2, 3, 4];
      return firstGiven({ title: 'ὁ, ἡ, τό', sub: `the · ${num === 'sg' ? 'singular' : 'plural'}`, cols: genders.map(g => GN[g]), rows: cs.map(i => CN[i]), cells: cs.map(i => genders.map(g => cell(GK.ART[g][num][i], CN[i]))) }); },
    n1f: () => nounT('1f'), n1m: () => nounT('1m'), n2: () => nounT('2'), n3: () => nounT('3'),
    adj: () => { const a = pick(upTo(GK.ADJ, x => !x.neut)), F = GK.adjForms(a), num = pick(['sg', 'pl']);
      return firstGiven({ title: GK.adjDict(a), sub: `${a.en} · ${num === 'sg' ? 'singular' : 'plural'}`, cols: genders.map(g => GN[g]), rows: CN, cells: CN.map((c, i) => genders.map(g => cell(F[g][num][i], `${c} ${num === 'sg' ? 'singular' : 'plural'} ${GN[g]}`))) }); },
    comp: () => { const as = shuffle(upTo(GK.ADJ, a => !!a.cmp, 3)).slice(0, 5);
      return { title: 'Comparison', sub: 'masculine nominative singular', latRows: true, cols: ['comparative', 'superlative'], rows: as.map(a => `${a.lemma} (${a.enC || a.en.split(',')[0]})`), cells: as.map(a => [cell(a.cmp[0], 'comparative'), cell(a.cmp[1], 'superlative')]) }; },
    pron: () => { const P = D.PRONOUNS, cs = [0, 2, 3, 4];
      if (Math.random() < .5) return firstGiven({ title: 'ἐγώ and σύ', sub: 'I, we, you (sg.), you (pl.)', cols: ['ἐγώ', 'ἡμεῖς', 'σύ', 'ὑμεῖς'], rows: cs.map(i => CN[i]),
        cells: cs.map(i => [cell(P.ego.sg[i], CN[i]), cell(P.ego.pl[i], CN[i]), cell(P.su.sg[i], CN[i]), cell(P.su.pl[i], CN[i])]) });
      const num = pick(['sg', 'pl']);
      return firstGiven({ title: 'αὐτός, αὐτή, αὐτό', sub: `him, her, it, them · ${num === 'sg' ? 'singular' : 'plural'}`, cols: genders.map(g => GN[g]), rows: cs.map(i => CN[i]), cells: cs.map(i => genders.map(g => cell(P.autos[g][num][i], CN[i]))) }); },
    tis: () => { const P = D.PRONOUNS[pick(['tis', 'tis2'])], cs = [0, 2, 3, 4];
      return firstGiven({ title: P.label, cols: ['masc. / fem. singular', 'neuter singular', 'masc. / fem. plural', 'neuter plural'], rows: cs.map(i => CN[i]),
        cells: cs.map(i => [cell(P.m.sg[i], CN[i]), cell(P.n.sg[i], CN[i]), cell(P.m.pl[i], CN[i]), cell(P.n.pl[i], CN[i])]) }); },
    num: () => { const k = pick(['heis', 'oudeis']), X = D.NUMBERS[k], cs = ['nominative', 'accusative', 'genitive', 'dative'];
      return firstGiven({ title: `${X.m[0]}, ${X.f[0]}, ${X.n[0]}`, sub: X.en, cols: genders.map(g => GN[g]), rows: cs, cells: cs.map((c, i) => genders.map(g => cell(X[g][i], c))) }); },
    prep: () => { const rs = shuffle(D.PREPS.filter(r => r[3] <= tier())).slice(0, 6);
      const ans = c => ({ gen: 'genitive / gen', acc: 'accusative / acc', dat: 'dative / dat' })[c];
      return { title: 'Prepositions', sub: 'which case follows each one, with this meaning?', latRows: true, cols: ['case'], rows: rs.map(r => `${r[0]} (${r[2]})`), cells: rs.map(r => [cell(ans(r[1]), 'case after ' + r[0])]), words: true }; }
  };
  function forms(topic) {
    const set = new Set(), add = f => f && String(f).split(/\s*\/\s*/).forEach(x => { set.add(TL.normT(x)); if (/\(ν\)/.test(x)) { set.add(TL.normT(x.replace(/\(ν\)/, 'ν'))); set.add(TL.normT(x.replace(/\(ν\)/, ''))); } });
    const t = { v_pres: 'pres', v_impf: 'impf', v_fut: 'fut', v_aor: 'aor' }[topic];
    if (t) GK.VERBS.forEach(v => !v.irr && (GK.tenseForms(v, t) || []).forEach(add));
    else if (/^n(1f|1m|2|3)$/.test(topic)) { const ty = topic.slice(1); GK.NOUNS.forEach(n => { if (typeOf(n) !== ty) return; const T = GK.decline(n); (T.sg || []).concat(T.pl || []).forEach(add); }); }
    else if (topic === 'adj') GK.ADJ.forEach(a => { const F = GK.adjForms(a); genders.forEach(g => ['sg', 'pl'].forEach(n => F[g][n].forEach(add))); });
    else return null;
    return set;
  }
  return { T, forms };
})();
const LANGK = G ? GR : L;
const TABLE = LANGK.T;
function tableFor(topic) {
  const id = supportOf(topic) || topic;
  if (!TABLE[id]) return null;
  for (let i = 0; i < 6; i++) { try { const T = TABLE[id](); if (T && T.cells.some(r => r.some(Boolean))) { T.topic = id; return T; } } catch (e) { if (i === 5) console.warn(e); } }
  return null;
}

/* ======================= questions ======================= */
const cfgOf = topics => ({ level: level(), topics, sense: sense() });
function parseQ(topic, seen) {
  const id = supportOf(topic) || topic;
  return LC.question(cfgOf([id]), { topic: id, dir: 'parse', seen });
}
const wordsIn = s => String(s).split(/[\s,.;·!?]+/).map(TL.normT).filter(Boolean);
const FORMS = {};
function transQ(topic, seen) {
  if (/^s_/.test(topic)) return LC.question(cfgOf([topic]), { topic, seen });
  const set = topic in FORMS ? FORMS[topic] : (FORMS[topic] = LANGK.forms(topic));
  if (set) {
    for (let i = 0; i < 50; i++) {
      let q; try { q = LC.question(cfgOf([topic, 's_svo']), { topic: 's_svo' }); } catch (e) { continue; }
      if (q && !seen.has(q.prompt) && wordsIn(q.prompt).some(w => set.has(w))) { seen.add(q.prompt); q.topic = topic; q.topicLabel = label(topic); return q; }
    }
  }
  return LC.question(cfgOf([topic]), { topic, dir: pick(['toEn', 'toLat']), seen });
}

/* ======================= a session on one grammar point ======================= */
let S = null;
function openTopic(id) {
  id = OLD_ID[id] || id;
  if (id === 'g_pos') return sortStart();
  if (id === 'g_terms') return termsHome();
  if (isSpecial(id)) return binSortStart(id);
  const sentence = /^s_/.test(id);
  const T = tableFor(id);
  S = { id, kind: 'topic', T, seen: new Set(), steps: [], res: {} };
  app.onclick = null;
  if (T) S.steps.push('table');
  S.steps.push('parse', 'trans');
  S.n = { parse: sentence ? 4 : 6, trans: sentence ? 6 : 4 };
  S.si = 0;
  UI.topbar(TITLE, SUB, { level: level() });
  step();
}
function stepHead() {
  const names = { table: `${STEP_NAMES[0]}: fill in the table`, parse: `${STEP_NAMES[1]}: what form is it?`, trans: `${STEP_NAMES[2]}: translate` };
  return `<div class="gt-steps">${S.steps.map((s, i) => `<span class="${i === S.si ? 'on' : i < S.si ? 'done' : ''}">${i + 1}. ${esc(names[s])}</span>`).join('')}<button class="btn sm" id="quit">Stop</button></div>
    <h2 class="gt-title">${esc(label(S.id))}</h2>`;
}
function step() {
  const s = S.steps[S.si];
  if (!s) return finishTopic();
  if (s === 'table') return tableStep();
  S.qi = 0; S.right = 0; S.res[s] = [0, S.n[s]];
  ask();
}
function bindQuit() { const q = $('quit'); if (q) q.onclick = () => home(); }

/* ---- step 1: the table ---- */
function tableStep() {
  const T = S.T;
  const inputs = [];
  app.innerHTML = `${stepHead()}<section class="panel"><div class="gt-tt"><span class="lat">${esc(T.title)}</span>${T.sub ? ` <span class="muted">· ${esc(T.sub)}</span>` : ''}</div>
    <p class="muted small">Fill in every empty box${T.cells.some(r => r.some(c => c && c.given)) ? ' (the first one is done for you)' : ''}, then press Check.${G && !T.words ? ' Type Greek with the keys of an ordinary keyboard (u = θ, j = ξ, c = ψ, v = ω, x = χ); accents are not needed.' : ''}</p>
    <div class="gt-tablewrap"><table class="gt-table"><thead><tr><th></th>${T.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>
    ${T.rows.map((r, ri) => `<tr><th scope="row"${T.latRows ? ' class="lat"' : ''}>${esc(r)}</th>${T.cells[ri].map((c, ci) => !c ? '<td class="gt-none">—</td>'
      : c.given ? `<td class="gt-given lat">${esc(c.f.split(/\s*\/\s*/)[0])}</td>` : `<td><input type="text" class="gt-in${T.words ? '' : ' lat'}" data-r="${ri}" data-c="${ci}" aria-label="${esc(r + ', ' + T.cols[ci])}" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="gt-fix" hidden></div></td>`).join('')}</tr>`).join('')}
    </tbody></table></div>
    <div class="row end" style="margin-top:12px"><button class="btn primary big" id="chk">Check</button></div><div class="feedback" id="fb" role="status"></div></section>`;
  app.querySelectorAll('.gt-in').forEach(i => { inputs.push(i); if (G && !T.words && UI.greekInput) UI.greekInput(i, { keyboard: false }); });
  /* Enter moves down the column, as in a printed table */
  inputs.forEach(i => i.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); const k = inputs.indexOf(i); const nx = inputs.slice(k + 1).find(x => x.dataset.c === i.dataset.c) || inputs[k + 1]; if (nx) nx.focus(); else $('chk').click(); }));
  if (inputs[0]) inputs[0].focus();
  bindQuit();
  $('chk').onclick = () => {
    let right = 0;
    inputs.forEach(i => {
      const c = T.cells[+i.dataset.r][+i.dataset.c], ok = TL.matchTarget(i.value, c.f.split(/\s*\/\s*/));
      i.disabled = true; i.classList.add(ok ? 'right' : 'wrong');
      if (ok) right++; else { const fx = i.nextElementSibling; fx.hidden = false; fx.textContent = c.f.split(/\s*\/\s*/)[0]; }
      if (root.Progress) Progress.record({ ok, ask: `Fill in the table: ${T.title}`, prompt: `${T.rows[+i.dataset.r]}, ${T.cols[+i.dataset.c]} (${T.title})`, answer: c.f.split(/\s*\/\s*/)[0], given: i.value,
        topic: T.topic, topicLabel: label(T.topic), lat: false, termText: c.desc });
    });
    S.res.table = [right, inputs.length];
    UI.say($('fb'), `${right} of ${inputs.length} right.${right === inputs.length ? ' ' + (G ? 'Εὖ γε!' : 'Optime!') : ' The right forms are shown under the boxes in red.'}`, right === inputs.length);
    $('chk').textContent = 'Next step →'; $('chk').onclick = () => { S.si++; step(); }; $('chk').focus();
  };
}
/* ---- steps 2 and 3: questions ---- */
function ask() {
  const s = S.steps[S.si];
  if (S.qi >= S.n[s]) { S.si++; return step(); }
  let q;
  try { q = s === 'parse' ? parseQ(S.id, S.seen) : transQ(S.id, S.seen); } catch (e) { console.warn(e); q = null; }
  if (!q) { S.res[s][1]--; S.qi++; return ask(); }
  S.q = q; S.answered = false;
  app.innerHTML = `${stepHead()}<section class="panel"><div class="muted small" style="text-align:center">Question ${S.qi + 1} of ${S.n[s]}</div>${UI.questionHTML(q)}
    <div class="row" style="justify-content:center;margin-top:8px"><button class="btn primary" id="nx" hidden>Next <span class="k">(Enter)</span></button></div></section>`;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
  bindQuit();
}
function answer(i) {
  if (S.answered) return; S.answered = true;
  const q = S.q, ok = UI.markOptions(app, q, i);   /* recorded in Progressus meus */
  if (ok) S.res[S.steps[S.si]][0]++;
  UI.say($('fb'), (ok ? '✓ ' : '✗ ') + esc(q.explain || ''), ok);
  const nx = $('nx'); nx.hidden = false; nx.focus();
  nx.onclick = () => { S.qi++; ask(); };
}
function finishTopic() {
  const parts = S.steps.map(s => S.res[s]).filter(r => r && r[1] > 0);
  const pct = parts.length ? Math.round(parts.reduce((a, r) => a + r[0] / r[1], 0) / parts.length * 100) : 0;
  const before = mastered(S.id), r = saveSession(S.id, pct), now = mastered(S.id);
  const names = { table: STEP_NAMES[0], parse: STEP_NAMES[1], trans: STEP_NAMES[2] };
  const g = goodDays(S.id);
  app.innerHTML = `<section class="panel result" id="res"><h2>${esc(label(S.id))}</h2><div class="score">${pct}%</div>
    <p>${S.steps.map(s => S.res[s] ? `${names[s]}: <b>${S.res[s][0]} / ${S.res[s][1]}</b>` : '').filter(Boolean).join(' · ')}</p>
    <p>${stars(S.id)}</p>
    <p class="muted">${now && !before ? `<b>You have mastered this grammar point!</b>` : now ? 'Already mastered. Keep it fresh!' : pct >= 80 ? `A good session: ${g.n} so far${g.days < 2 && g.n >= 3 ? ', but come back on another day to master it' : ''}.` : 'Score 80% or more to count towards mastering it.'}</p>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="home">Choose another grammar point</button></div></section>`;
  if (pct >= 80) UI.confetti();
  $('again').onclick = () => openTopic(S.id);
  $('home').onclick = home;
  try { if (root.Progress && Progress.gameOver) Progress.gameOver($('res')); } catch (e) {}
}

/* ======================= sort the words: parts of speech ======================= */
const BINS = G ? [['noun', 'noun'], ['verb', 'verb'], ['adjective', 'adjective'], ['adverb', 'adverb'], ['conjunction', 'conjunction or particle'], ['preposition', 'preposition'], ['pronoun', 'pronoun']]
  : [['noun', 'noun'], ['verb', 'verb'], ['adjective', 'adjective'], ['adverb', 'adverb'], ['conjunction', 'conjunction'], ['preposition', 'preposition'], ['pronoun', 'pronoun']];
let FORM_POS = null;
/* every form of every word, with the parts of speech it could be, so that no form is ambiguous */
function formPos() {
  if (FORM_POS) return FORM_POS;
  const m = new Map(), add = (f, pos) => { const k = TL.normT(f); if (!k) return; if (!m.has(k)) m.set(k, new Set()); m.get(k).add(pos); };
  TL.words().forEach(w => { w.ans.forEach(a => add(a, w.pos)); formsOf(w, true).forEach(f => add(f, w.pos)); });
  return (FORM_POS = m);
}
function formsOf(w, all) {
  try {
    if (!G) {
      const D = LC.D;
      if (w.pos === 'noun') { const n = D.NOUNS.find(x => x.nom === w.head && x.en === w.en); if (!n) return []; const t = LC.decline(n); return (t.sg || []).concat(t.pl || []); }
      if (w.pos === 'verb') { const v = D.VERBS.find(x => x.lemma === w.head); if (!v) return []; return LC.verbCells(v, { tenses: ['pres', 'impf', 'fut', 'perf', 'plup'], pass: !!all && v.t }).map(c => c.f).concat(all ? [v.inf].concat(LC.kit.imperatives(v) || []) : []); }
      if (w.pos === 'adjective') { const a = D.ADJECTIVES.find(x => x.lemma === w.head); if (!a) return []; const F = LC.adjForms(a); return ['m', 'f', 'n'].flatMap(g => (F[g].sg || []).concat(F[g].pl || [])); }
    } else {
      if (w.pos === 'noun') { const n = GK.NOUNS.find(x => x.nom === w.head); if (!n) return []; const T = GK.decline(n); return (T.sg || []).concat(T.pl || []).filter(Boolean); }
      if (w.pos === 'verb') { const v = GK.VERBS.find(x => x.lemma === w.head); if (!v || v.irr) return []; return ['pres', 'impf', 'fut', 'aor'].flatMap(t => GK.tenseForms(v, t) || []); }
      if (w.pos === 'adjective') { const a = GK.ADJ.find(x => x.lemma === w.head); if (!a) return []; const F = GK.adjForms(a); return ['m', 'f', 'n'].flatMap(g => F[g].sg.concat(F[g].pl)); }
    }
  } catch (e) {}
  return [];
}
const sortSt = read(TL.storeKey('grammarTrainer-sort'), { forms: false });
const SORT_SKIP = ['meus', 'tuus', 'noster', 'vester', 'suus', 'hic', 'quod', 'cum', 'ubi', 'ut', 'ne', 'quam', 'qui', 'quid', 'quis', 'num', 'si', 'dum', 'ἤ', 'ὅτι'];
function sortStart() {
  S = { kind: 'sort' };
  app.onclick = null;
  UI.topbar(TITLE, SUB, { level: level() });
  const canForms = LC.lvIndex(level()) >= LC.lvIndex(G ? 'l1' : 'ce1');
  const bins = BINS.filter(b => TL.words().some(w => w.pos === b[0] && w.tier <= tier()));
  const amb = formPos();
  const pool = TL.words().filter(w => w.tier <= tier() && bins.some(b => b[0] === w.pos) && !SORT_SKIP.includes(w.head) && w.ans.every(a => (amb.get(TL.normT(a)) || new Set([w.pos])).size === 1));
  /* a balanced handful: at least one of each kind, then any */
  const items = [];
  bins.forEach(b => { const p = pool.filter(w => w.pos === b[0]); if (p.length) items.push(pick(p)); });
  while (items.length < 12) { const w = pick(pool); if (!items.includes(w)) items.push(w); }
  S.items = shuffle(items).map(w => {
    let text = w.head;
    if (sortSt.forms && canForms && ['noun', 'verb', 'adjective'].includes(w.pos)) {
      const fs = formsOf(w).filter(f => f && !/\s/.test(f) && (amb.get(TL.normT(f)) || new Set()).size === 1 && TL.normT(f) !== TL.normT(w.head));
      if (fs.length) text = pick(fs);
    }
    return { w, text, done: false, tries: 0 };
  });
  S.bins = bins; S.sel = null; S.first = 0; S.wrongs = 0;
  app.innerHTML = `<div class="gt-steps"><span class="on">${esc(label('g_pos'))}</span><button class="btn sm" id="quit">Stop</button></div>
    <section class="panel"><p class="muted small" style="margin-top:0">Pick a word, then the box it belongs in (or drag it there).${canForms ? '' : ''}</p>
    ${canForms ? `<label class="small gt-formsopt"><input type="checkbox" id="forms"${sortSt.forms ? ' checked' : ''}> Harder: words in different forms (ducebat, puellas…), not just as they are listed</label>` : ''}
    <div class="gt-tray" id="tray"></div>
    <div class="gt-bins" id="bins">${bins.map(b => `<button class="gt-bin" data-bin="${b[0]}"><b>${esc(b[1])}</b><span class="gt-binwords"></span></button>`).join('')}</div>
    <div class="feedback" id="fb" role="status"></div></section>`;
  if ($('forms')) $('forms').onchange = e => { sortSt.forms = e.target.checked; write(TL.storeKey('grammarTrainer-sort'), sortSt); sortStart(); };
  bindQuit();
  drawTray();
  $('bins').onclick = e => { const b = e.target.closest('[data-bin]'); if (b && S.sel != null) drop(S.sel, b.dataset.bin); };
  $('bins').addEventListener('dragover', e => { if (e.target.closest('[data-bin]')) e.preventDefault(); });
  $('bins').addEventListener('drop', e => { const b = e.target.closest('[data-bin]'); if (!b) return; e.preventDefault(); drop(+e.dataTransfer.getData('text/plain'), b.dataset.bin); });
}
function drawTray() {
  const tray = $('tray');
  tray.innerHTML = S.items.map((it, k) => it.done ? '' : `<button class="gt-word lat${S.sel === k ? ' sel' : ''}" draggable="true" data-k="${k}">${esc(it.text)}</button>`).join('') || '<span class="muted">All sorted!</span>';
  tray.querySelectorAll('.gt-word').forEach(b => {
    b.onclick = () => { S.sel = +b.dataset.k; drawTray(); };
    b.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', b.dataset.k); S.sel = +b.dataset.k; });
  });
}
const aOrAn = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
function drop(k, bin) {
  const it = S.items[k]; if (!it || it.done) return;
  const ok = it.w.pos === bin, w = it.w, name = (TL.POS_OF[w.pos] || {}).one || w.pos;
  const from = it.text !== w.head ? ` (a form of ${w.dict})` : '';
  if (it.tries === 0 && root.Progress) Progress.record({ ok, ask: 'Which part of speech is this word?', prompt: it.text, answer: name, given: bin, lat: true, topic: 'g_pos', topicLabel: (LC.TOPIC.g_pos || {}).label || 'Parts of speech',
    explain: `${it.text}${from}: ${w.en}. It is ${aOrAn(name)}.` });
  it.tries++;
  if (ok) {
    it.done = true; if (it.tries === 1) S.first++;
    const b = $('bins').querySelector(`[data-bin="${bin}"] .gt-binwords`); b.insertAdjacentHTML('beforeend', `<span class="lat">${esc(it.text)}</span>`);
    UI.say($('fb'), `✓ <span class="lat">${esc(it.text)}</span>${esc(from)}: ${esc(w.en)}.`, true);
  } else {
    S.wrongs++;
    UI.say($('fb'), `✗ <span class="lat">${esc(it.text)}</span> is not ${aOrAn(BINS.find(b => b[0] === bin)[1])}. Think about what it means: ${esc(w.en)}.`, false);
    const el = $('tray').querySelector(`[data-k="${k}"]`); if (el) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 500); }
  }
  S.sel = null; drawTray();
  if (S.items.every(x => x.done)) setTimeout(sortEnd, 700);
}
function sortEnd() {
  const pct = Math.round(S.first / S.items.length * 100);
  saveSession('g_pos', pct);
  const missed = S.items.filter(x => x.tries > 1);
  app.innerHTML = `<section class="panel result" id="res"><h2>${esc(label('g_pos'))}</h2><div class="score">${S.first} / ${S.items.length}</div><p>right first time</p><p>${stars('g_pos')}</p>
    ${missed.length ? `<div class="review"><h3>Worth another look</h3><ul>${missed.map(x => `<li><span class="lat">${esc(x.text)}</span>${x.text !== x.w.head ? ` (from <span class="lat">${esc(x.w.dict)}</span>)` : ''}: ${esc(x.w.en)} · <b>${esc((TL.POS_OF[x.w.pos] || {}).one || x.w.pos)}</b></li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="home">Back to the Grammar Trainer</button></div></section>`;
  if (pct >= 80) UI.confetti();
  $('again').onclick = sortStart; $('home').onclick = home;
  try { if (root.Progress && Progress.gameOver) Progress.gameOver($('res')); } catch (e) {}
}

/* ======================= sorting games: declension, gender, conjugation, tense, person, case ======================= */
/* GKinds (grammar-kinds.js) makes the things to sort. A thing can belong in more than one box
   (bonus: 1st and 2nd declension; puellae: genitive singular, dative singular, nominative plural);
   it stays in the tray until it is in every box it belongs in. */
const HOW = {
  g_decl: G ? 'Put each noun or adjective in its declension. Look at the genitive! An adjective like καλός, -ή, -όν goes in two boxes.' : 'Put each noun or adjective in its declension. Look at the genitive! An adjective like bonus, -a, -um goes in two boxes.',
  g_gender: G ? 'Put each noun in its gender. A noun that can be either (like παῖς, child) goes in both boxes.' : 'Put each noun in its gender.',
  g_conj: G ? 'Put each verb in the box for its kind of aorist. The last principal part tells you.' : 'Put each verb in its conjugation. The first two principal parts tell you.',
  g_tense: 'Put each verb in the box for its tense.',
  g_person: G ? 'Put each verb in the box for its person. Some forms (like ἔλυον) could be two persons: put them in both boxes.' : 'Put each verb in the box for its person: who is doing the action?',
  g_case: 'Put each form in every box it could be. Some endings look the same, so some forms go in two or three boxes. (The vocative is left out here.)'
};
const SUBLINE = { g_gender: it => it.from, g_conj: it => it.from, g_tense: it => 'from ' + it.from, g_person: it => 'from ' + it.from, g_case: it => 'from ' + it.from };
function binItems(id, cfg, n) {
  const K = GKS.KINDS[id], keys = K.bins(cfg).map(b => b[0]), out = [];
  /* case endings: the forms of a few nouns, so that the look-alikes can be compared */
  const nouns = id === 'g_case' ? shuffle(GKS.poolOf(GKS.NOUNS, cfg, x => GKS.declsAt(cfg).includes(G ? x.t[0] : String(x.decl)))).slice(0, 3) : null;
  for (let i = 0; i < 300 && out.length < n; i++) {
    const it = nouns ? K.item(cfg, { noun: nouns[i % nouns.length] }) : K.item(cfg);
    if (!it || !it.keys.length || !it.keys.every(k => keys.includes(k))) continue;
    if (out.some(x => x.text === it.text)) continue;
    out.push(it);
  }
  return out;
}
function binSortStart(id) {
  const K = GKS.KINDS[id], cfg = cfgOf([id]);
  S = { kind: 'bins', id, sel: null, first: 0 };
  app.onclick = null;
  UI.topbar(TITLE, SUB, { level: level() });
  const bins = K.bins(cfg), grid = K.grid ? K.grid(cfg) : null;
  S.bins = bins;
  S.items = binItems(id, cfg, id === 'g_case' ? 10 : 12).map(it => Object.assign(it, { sub: SUBLINE[id] ? SUBLINE[id](it) : '', placed: [], wrong: 0, done: false }));
  const binHTML = (k, l, short) => `<button class="gt-bin${grid ? ' gt-cell' : ''}" data-bin="${k}" aria-label="${esc(l)}">${short ? '' : `<b>${esc(l)}</b>`}<span class="gt-binwords"></span></button>`;
  const binsHTML = grid
    ? `<div class="gt-grid" id="bins" style="grid-template-columns:auto repeat(${grid.cols.length}, minmax(0, 1fr))"><span></span>${grid.cols.map(c => `<b class="gt-gh">${esc(c[1])}</b>`).join('')}
        ${grid.rows.map(r => `<b class="gt-gr">${esc(r[1])}</b>${grid.cols.map(c => binHTML(r[0] + '_' + c[0], `${r[1]} ${c[1]}`, true)).join('')}`).join('')}</div>`
    : `<div class="gt-bins" id="bins">${bins.map(b => binHTML(b[0], b[1])).join('')}</div>`;
  app.innerHTML = `<div class="gt-steps"><span class="on">${esc(label(id))}</span><button class="btn sm" id="quit">Stop</button></div>
    <section class="panel"><p class="muted small" style="margin-top:0">${esc(HOW[id] || '')} Pick one, then the box (or drag it there).</p>
    <div class="gt-tray" id="tray"></div>${binsHTML}
    <div class="feedback" id="fb" role="status"></div></section>`;
  bindQuit();
  binTray();
  const B = $('bins');
  B.onclick = e => { const b = e.target.closest('[data-bin]'); if (b && S.sel != null) binDrop(S.sel, b.dataset.bin); };
  B.addEventListener('dragover', e => { if (e.target.closest('[data-bin]')) e.preventDefault(); });
  B.addEventListener('drop', e => { const b = e.target.closest('[data-bin]'); if (!b) return; e.preventDefault(); binDrop(+e.dataTransfer.getData('text/plain'), b.dataset.bin); });
}
function binTray() {
  const tray = $('tray');
  tray.innerHTML = S.items.map((it, k) => it.done ? '' : `<button class="gt-word${S.sel === k ? ' sel' : ''}${it.placed.length ? ' part' : ''}" draggable="true" data-k="${k}"><span class="lat">${esc(it.text)}</span>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</button>`).join('') || '<span class="muted">All sorted!</span>';
  tray.querySelectorAll('.gt-word').forEach(b => {
    b.onclick = () => { S.sel = +b.dataset.k; binTray(); };
    b.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', b.dataset.k); S.sel = +b.dataset.k; });
  });
}
const binName = k => { const b = S.bins.find(x => x[0] === k); return b ? b[1] : k; };
function binDrop(k, bin) {
  const it = S.items[k]; if (!it || it.done) return;
  const el = () => $('tray').querySelector(`[data-k="${k}"]`);
  if (it.placed.includes(bin)) { UI.say($('fb'), `<span class="lat">${esc(it.text)}</span> is already in that box.`, true); return; }
  if (it.keys.includes(bin)) {
    it.placed.push(bin);
    $('bins').querySelector(`[data-bin="${bin}"] .gt-binwords`).insertAdjacentHTML('beforeend', `<span class="lat">${esc(it.text)}</span>`);
    if (it.placed.length === it.keys.length) {
      it.done = true; S.sel = null;
      if (!it.wrong) S.first++;
      if (root.Progress) Progress.record({ ok: !it.wrong, ask: (LC.TOPIC[S.id] || {}).label || '', prompt: it.text, answer: it.keys.map(binName).join(', '), given: it.wrong ? it.lastWrong : it.keys.map(binName).join(', '), lat: true, topic: S.id, topicLabel: (LC.TOPIC[S.id] || {}).label || '', explain: it.why });
      UI.say($('fb'), `✓ ${esc(it.why)}`, true);
    } else {
      S.sel = k;
      UI.say($('fb'), `✓ Yes! <span class="lat">${esc(it.text)}</span> goes in another box too. Can you find it?`, true);
    }
  } else {
    it.wrong++; it.lastWrong = binName(bin);
    UI.say($('fb'), `✗ <span class="lat">${esc(it.text)}</span>${it.sub ? ` (${esc(it.sub)})` : ''} does not go in “${esc(binName(bin))}”. Try again.`, false);
    const e = el(); if (e) { e.classList.add('shake'); setTimeout(() => e.classList.remove('shake'), 500); }
    S.sel = k;
  }
  binTray();
  if (S.items.every(x => x.done)) setTimeout(binEnd, 900);
}
function binEnd() {
  const n = S.items.length, pct = n ? Math.round(S.first / n * 100) : 0, id = S.id;
  saveSession(id, pct);
  const missed = S.items.filter(x => x.wrong);
  app.innerHTML = `<section class="panel result" id="res"><h2>${esc(label(id))}</h2><div class="score">${S.first} / ${n}</div><p>right first time</p><p>${stars(id)}</p>
    ${missed.length ? `<div class="review"><h3>Worth another look</h3><ul>${missed.map(x => `<li>${esc(x.why)}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="home">Back to the Grammar Trainer</button></div></section>`;
  if (pct >= 80) UI.confetti();
  $('again').onclick = () => binSortStart(id); $('home').onclick = home;
  try { if (root.Progress && Progress.gameOver) Progress.gameOver($('res')); } catch (e) {}
}

/* ======================= grammar terms ======================= */
const termsHere = () => { const li = LC.lvIndex(level()); return (G ? GT.greek : GT.latin).filter(t => LC.lvIndex(t.from) <= li && (t.from !== 'gcse' || li >= LC.lvIndex('gcse'))); };
const spotsHere = () => { const li = LC.lvIndex(level()); return (G ? GT.spot.greek : GT.spot.latin).concat(GT.spot.english).filter(s => LC.lvIndex(s.from) <= li || (G && s.from[0] === 'y')); };
function termsHome() {
  S = { kind: 'termsHome' };
  UI.topbar(TITLE, SUB, { level: level() });
  const list = termsHere(), fams = uniq(list.map(t => t.f));
  const FAM = { class: 'Kinds of word', role: 'Jobs in a sentence', nounbits: 'Nouns and adjectives', case: 'Cases', number: 'Number', verbbits: 'Verbs', tense: 'Tenses', mood: 'Moods and verb forms',
    voice: 'Voice', compare: 'Comparison', clause: 'Clauses', construction: 'Constructions', writing: 'Writing Greek', other: 'Other terms' };
  app.innerHTML = `<div class="gt-steps"><span class="on">${esc(label('g_terms'))}</span><button class="btn sm" id="quit">Back</button></div>
    <section class="panel"><h2>${esc(label('g_terms'))} <span>${list.length} terms at this level</span></h2>
    <p class="muted small">Read through the terms, then test yourself. The quiz asks what terms mean, which term fits a description, and which word in a sentence is the noun, the adverb, the subject and so on.</p>
    <div class="row end"><button class="btn primary big" id="quiz">Test me</button></div></section>
    <section class="panel"><dl class="gt-gloss">${fams.map(f => `<div class="gt-fam"><h3>${esc(FAM[f] || f)}</h3>${list.filter(t => t.f === f).map(t => `<dt>${esc(t.t)}</dt><dd>${esc(t.d)}</dd>`).join('')}</div>`).join('')}</dl></section>`;
  app.onclick = null;
  bindQuit();
  $('quiz').onclick = termsQuiz;
}
function termQ() { return GKS.termQ(cfgOf(['g_terms']), 'g_terms'); }
function termsQuiz() {
  S = { kind: 'terms', qi: 0, n: 10, right: 0, seen: new Set() };
  termAsk();
}
function termAsk() {
  if (S.qi >= S.n) return termsEnd();
  let q; for (let i = 0; i < 20; i++) { q = termQ(); if (!S.seen.has(q.prompt)) break; }
  S.seen.add(q.prompt); S.q = q; S.answered = false;
  app.innerHTML = `<div class="gt-steps"><span class="on">${esc(label('g_terms'))}</span><button class="btn sm" id="quit">Stop</button></div>
    <section class="panel"><div class="muted small" style="text-align:center">Question ${S.qi + 1} of ${S.n}</div>${UI.questionHTML(q)}
    <div class="row" style="justify-content:center;margin-top:8px"><button class="btn primary" id="nx" hidden>Next <span class="k">(Enter)</span></button></div></section>`;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (S.answered) return; S.answered = true;
    const ok = UI.markOptions(app, q, +b.dataset.i); if (ok) S.right++;
    UI.say($('fb'), (ok ? '✓ ' : '✗ ') + esc(q.explain), ok);
    const nx = $('nx'); nx.hidden = false; nx.focus(); nx.onclick = () => { S.qi++; termAsk(); };
  });
  $('quit').onclick = termsHome;
}
function termsEnd() {
  const pct = Math.round(S.right / S.n * 100);
  saveSession('g_terms', pct);
  app.innerHTML = `<section class="panel result" id="res"><h2>${esc(label('g_terms'))}</h2><div class="score">${S.right} / ${S.n}</div><p>${stars('g_terms')}</p>
    <div class="row" style="justify-content:center"><button class="btn primary big" id="again">Play again</button><button class="btn" id="list">See the terms</button><button class="btn" id="home">Back to the Grammar Trainer</button></div></section>`;
  if (pct >= 80) UI.confetti();
  $('again').onclick = termsQuiz; $('list').onclick = termsHome; $('home').onclick = home;
  try { if (root.Progress && Progress.gameOver) Progress.gameOver($('res')); } catch (e) {}
}

/* keys: 1–4 choose, Enter for Next */
document.addEventListener('keydown', e => {
  if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
  if (e.key === 'Enter' && $('nx') && !$('nx').hidden && document.activeElement !== $('nx')) { e.preventDefault(); $('nx').click(); return; }
  if (/^[1-4]$/.test(e.key) && !S.answered) { const b = app.querySelector(`.opt[data-i="${+e.key - 1}"]`); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
});

home();
root.GrammarTrainer = { home, openTopic, tableFor, parseQ, transQ, _forms: t => LANGK.forms(t), SUPPORT, topicsAll };
})(window);
