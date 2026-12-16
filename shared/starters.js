/* =====================================================================
   STARTERS AND FINISHERS (Initium et Finis / Ἀρχὴ καὶ τέλος).
   Used by starters/index.html (Latin) and greek/starters/index.html (Greek),
   after the language's data, core and ui scripts, trainer-lang.js, the
   grammar scripts, the Word Lookup (lookup-latin.js or lookup-greek.js) and
   the famous people (famous-romans.js or famous-greeks.js).

   A teacher chooses a year group (or level), the grammar points and the
   vocabulary (word lists and parts of speech), then an activity of about
   five minutes for the start or the end of a lesson. It shows on the board
   (full screen, with a timer), each answer is revealed by clicking its
   question, or all at once, and it prints as a worksheet with an answer sheet.

   Every form, sentence and translation comes from the site's own question
   makers (latin-core.js / greek-core.js) and Word Lookup, so the activities
   always agree with the games. Nothing is sent anywhere.

   TO ADD AN ACTIVITY: add an entry to ACTS below. make(n) returns
   { items: [{ q, a, lines }], note } where q and a are HTML.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, TL = root.TL, GK = root.GK;
const GREEK = !!GK, LANG = GREEK ? 'Greek' : 'Latin';
const LOOK = GREEK ? root.GL : root.LL;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const pick = LC.pick, shuffle = LC.shuffle, uniq = a => [...new Set(a)];
const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const YEARS = GREEK ? [7, 8] : [5, 6, 7, 8];
const YEAR_LEVEL = GREEK ? { 7: 'l1', 8: 'l2' } : { 5: 'y5', 6: 'y6', 7: 'ce1', 8: 'ce2' };
const LEVELS = LC.ALL_LEVELS || LC.LEVELS;
const KEY = GREEK ? 'greekGames-starters' : 'latinGames-starters';
const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
const VOCAB_GROUPS = ['Vocabulary', 'Vocabulary in groups', 'Word lists'];
const GRAMMAR = LC.TOPICS.filter(t => !VOCAB_GROUPS.includes(t.group));
const lvIndex = id => LEVELS.findIndex(l => l.id === id);
const tierNow = () => (LC.LEVEL[st.level] ? LC.LEVEL[st.level].tier : 0);

/* ---------------- settings ---------------- */
let st = { year: YEARS[0], level: YEAR_LEVEL[YEARS[0]], topics: null, lists: null, pos: [], subs: {}, when: 'starter', act: 'any', size: 'std', key: true, mins: 5 };
try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (!LC.LEVEL[st.level]) st.level = YEAR_LEVEL[st.year] || LEVELS[0].id;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
/* the level's grammar points (no vocabulary topics: the word lists below do that) */
const grammarDefault = () => LC.defaultTopics(st.level).filter(t => GRAMMAR.some(g => g.id === t));
const topicsNow = () => (Array.isArray(st.topics) ? st.topics : grammarDefault()).filter(t => LC.TOPIC[t]);
const listsAll = () => TL.LISTS.filter(l => l.tier <= tierNow()).map(l => l.tier);
const listsNow = () => (Array.isArray(st.lists) ? st.lists : listsAll()).filter(t => TL.LISTS.some(l => l.tier === t));
/* the topics given to the question makers: the grammar points, plus a vocabulary topic for each part of speech */
const VOC_OF = { noun: 'voc_noun', verb: 'voc_verb', adjective: 'voc_adj', adverb: 'voc_adv', conjunction: 'voc_conj', preposition: 'voc_prep' };
const cfg = (extra) => Object.assign({ level: st.level, topics: topicsNow(), sense: 'serious' }, extra || {});
/* Greek Level 1 is printed without accents, as in the syllabus */
const show = s => (GREEK && st.level === 'l1' && GK.noAccents) ? GK.noAccents(String(s)) : String(s);
/* Year 5 have not met the genitive: explain declensions by the dictionary form instead */
const y5Text = s => (!GREEK && st.level === 'y5') ? String(s).replace(/look at the genitive, (\S+?)\./g, 'look at the second form in the dictionary, $1.') : String(s);
const H = s => esc(show(y5Text(s)));
const same = (a, b) => (GREEK && GK.bare) ? GK.bare(a) === GK.bare(b) : a === b;

/* the words in the chosen vocabulary sets */
function wordsNow() {
  const L = listsNow(), P = st.pos || [];
  return TL.words().filter(w => L.includes(w.tier) && (!P.length || P.includes(w.pos)) && TL.fitsSub(w, (st.subs || {})[w.pos]));
}
/* ---------------- the Word Lookup, kept to the level ---------------- */
/* a parse is kept only if the level (or the grammar points chosen) has taught it:
   no participles in CE Level 1, no genitives in Year 5 and so on */
const NEEDS = [
  [/future participle/, ['v_futpart']], [/participle/, ['v_part']], [/gerundive/, ['s_gerv']], [/gerund\b|supine/, []],
  [/subjunctive/, ['v_subj1', 'v_subj2', 'v_subj3']], [/infinitive/, ['v_inf', 'v_infall']], [/imperative/, ['v_imper']],
  [/passive/, ['v_pass', 'v_mid']], [/middle/, ['v_mid']], [/pluperfect/, ['v_plup']], [/(^|[^u])perfect/, ['v_perf']],
  [/imperfect/, ['v_impf']], [/future/, ['v_fut']], [/aorist/, ['v_aor']]
];
const taught = id => LC.TOPIC[id] && (topicsNow().includes(id) || lvIndex(LC.TOPIC[id].from) <= lvIndex(st.level));
function parseOK(p) {
  p = String(p).toLowerCase();
  return NEEDS.every(([re, ids]) => !re.test(p) || ids.some(taught));
}
/* Year 5 (Latin) learns only the nominative and accusative, unless "all cases" is chosen */
const CASE_RE = /^((?:nominative|vocative|accusative|genitive|dative|ablative)(?:, | or ))*(?:nominative|vocative|accusative|genitive|dative|ablative)/;
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
function trimCases(x) {
  if (GREEK || st.level !== 'y5' || ['n1_all', 'n2_all'].some(t => topicsNow().includes(t))) return x;
  const m = String(x.p).match(CASE_RE); if (!m) return x;
  const keep = m[0].split(/, | or /).filter(c => c === 'nominative' || c === 'accusative');
  if (!keep.length) return null;
  const en = String(x.en || '').split('; ').filter(e => !/^(of |to |by |O )/.test(e)).join('; ');
  return Object.assign({}, x, { p: orList(keep) + String(x.p).slice(m[0].length), en });
}
function parses(form) {
  let r; try { r = LOOK.lookup(form); } catch (e) { return []; }
  const w = r && r.words && r.words[0]; if (!w) return [];
  const t = tierNow();
  return (w.hits || []).filter(h => h.h && h.h.tier != null && h.h.tier <= t && h.parses && h.parses.length)
    .map(h => Object.assign({}, h, { parses: h.parses.map(trimCases).filter(x => x && parseOK(x.p)) })).filter(h => h.parses.length);
}
/* dictionary forms in the house style for the younger years ("duco (3)"), with principal parts from CE Level 1 */
const SHORT_DICT = () => GREEK ? st.level === 'l1' : (st.level === 'y5' || st.level === 'y6');
function dictOf(h) {
  if (!SHORT_DICT()) return h.dict;
  const w = TL.words().find(x => same(x.head, h.lat) && x.en === h.en) || TL.words().find(x => same(x.head, h.lat));
  return w ? w.dict : h.dict;
}
/* a form that can only be one thing (one word, one parse, no "or") */
function unique(form) {
  const hs = parses(form);
  return hs.length === 1 && hs[0].parses.length === 1 && !/ or /.test(hs[0].parses[0].p);
}
const countParses = hs => hs.reduce((n, h) => n + h.parses.reduce((m, p) => m + String(p.p).split(/ or |, or /).length, 0), 0);

/* ---------------- tables of forms ---------------- */
/* only tables of the grammar points chosen: if no noun grammar point is chosen there are no noun
   tables (the core's fallback would give every case, even in Year 5) */
const NOUN_TOPICS = GREEK ? ['n1f', 'n1m', 'n2', 'n3'] : ['n1_na', 'n2_na', 'n1_all', 'n2_all', 'n3', 'n4', 'n5'];
const VERB_TOPICS = GREEK ? ['v_pres', 'v_impf', 'v_fut', 'v_aor'] : ['v_pres12', 'v_pres345', 'v_impf', 'v_perf', 'v_fut', 'v_plup', 'v_pass'];
function kindsNow() {
  const t = topicsNow(), k = [];
  if (t.some(x => VERB_TOPICS.includes(x))) k.push('verb');
  if (t.some(x => NOUN_TOPICS.includes(x))) k.push('noun');
  return k;
}
/* Year 5 (Latin): only the nominative and accusative, unless "all cases" is chosen */
const Y5_CASES_ONLY = () => !GREEK && st.level === 'y5' && !['n1_all', 'n2_all'].some(t => topicsNow().includes(t));
const caseOK = name => !Y5_CASES_ONLY() || /^(nominative|accusative)$/.test(String(name).trim());
function tables(kind, n) {
  const out = [], seen = new Set(), can = kindsNow();
  if (kind ? !can.includes(kind) : !can.length) return out;
  for (let i = 0; i < n * 3 && out.length < n; i++) {
    let p; try { p = LC.paradigm(cfg(), { kind: kind || pick(can) }); } catch (e) { continue; }
    if (!p || !p.cells || !can.includes(p.kind)) continue;
    if (p.kind === 'noun') {   /* drop any case the class has not learnt */
      const keep = p.rows.map((r, i) => caseOK(r) ? i : -1).filter(i => i >= 0);
      if (!keep.length) continue;
      p = Object.assign({}, p, { rows: keep.map(i => p.rows[i]), cells: keep.map(i => p.cells[i]) });
    }
    const k = p.title + p.cols.join(); if (seen.has(k)) continue; seen.add(k); out.push(p);
  }
  return out;
}
/* every cell of some tables, with what it is: lemma, row (case / person) and column (number / tense) */
function cellsOf(ts) {
  const out = [];
  ts.forEach(p => p.cells.forEach((row, r) => row.forEach((c, k) => { if (c && c.f && c.faces) out.push({ f: c.f, en: c.en, desc: c.desc, lemma: c.faces[0], row: c.faces[1], col: c.faces[2], kind: p.kind, r, k }); })));
  const key = c => c.lemma + '|' + c.row + '|' + c.col;
  const seen = new Set();
  return out.filter(c => !seen.has(key(c)) && seen.add(key(c)));
}
const lemmaWord = l => String(l).split(/[ ,(]/)[0];

/* ---------------- sentences ---------------- */
const sentTopics = () => topicsNow().filter(t => t.startsWith('s_'));
function sentences(n, opts) {
  opts = opts || {};
  const out = [], seen = new Set();
  const c = cfg({ topics: topicsNow().filter(t => !t.startsWith('s_')).concat(opts.svo ? ['s_svo'] : (sentTopics().length ? sentTopics() : ['s_svo'])) });
  for (let i = 0; i < n * 6 && out.length < n; i++) {
    let s; try { s = LC.sentence(c); } catch (e) { continue; }
    if (!s || !s.latin || seen.has(s.latin)) continue;
    if (opts.test && !opts.test(s)) continue;
    seen.add(s.latin); out.push(s);
  }
  return out;
}
const words = s => String(s).replace(/[.;·;?!]+$/, '').split(/\s+/).filter(Boolean);
/* the dictionary words of a sentence, from the Word Lookup */
function glossary(s) {
  const en = ' ' + String(s.english).toLowerCase().replace(/[^a-z ]/g, ' ') + ' ', out = [];
  words(s.latin).forEach(w => {
    const f = w.replace(/[,.;·:]/g, ''); const hs = parses(f); if (!hs.length) return;
    const inEn = h => String(h.h.en).replace(/^I /, '').split(/[,;/]/).some(m => { const x = m.replace(/\(.*?\)/g, '').replace(/^\s*(I|to|be) /, '').trim().toLowerCase(); return x && en.includes(' ' + x.split(' ')[0].slice(0, Math.max(3, x.split(' ')[0].length - 1))); });
    const h = hs.find(inEn) || hs[0];
    const d = dictOf(h.h); if (!out.some(o => o.dict === d)) out.push({ dict: d, en: h.h.en });
  });
  return out;
}
const glossHTML = g => `<div class="sf-gloss">${g.map(x => `<span><b>${H(x.dict)}</b> ${esc(x.en)}</span>`).join('')}</div>`;
/* bold the words of the right translation that the wrong one changed */
function diffBold(right, wrong) {
  const a = right.split(' '), b = wrong.split(' ');
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const keep = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { keep.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return a.map((w, k) => keep.has(k) ? esc(w) : `<b class="sf-hi">${esc(w)}</b>`).join(' ');
}

/* ======================= THE ACTIVITIES ======================= */
/* n: how many items for short, standard and long.  when: starter, finisher or both.
   vocab: uses the vocabulary sets.  grammar: uses the grammar points. */
const ACTS = [
{ id: 'quick', name: 'Quick-fire', when: 'both', vocab: true, grammar: true, n: [4, 6, 8],
  about: 'Short questions on the grammar points and the words chosen: forms, meanings both ways and parsing.',
  instr: 'Answer each question. Be quick: you have five minutes.',
  make(n) {
    const ws = shuffle(wordsNow()), gtop = topicsNow().filter(t => !t.startsWith('s_'));
    const nv = gtop.length ? Math.round(n * 0.4) : n;
    const items = [];
    if (gtop.length) {
      let qs = []; try { qs = LC.questions(cfg({ topics: gtop }), n - nv, { noSentences: true }); } catch (e) {}
      qs.forEach(q => items.push({ q: `<div class="sf-ask">${H(q.ask)}</div><div class="sf-big${q.lat === false ? ' en' : ''}">${H(q.prompt)}</div>`, a: `<b>${H(q.answer)}</b>${q.explain ? `<div class="sf-why">${H(q.explain)}</div>` : ''}`, lines: 1 }));
    }
    ws.slice(0, nv + (n - nv - items.length > 0 ? n - nv - items.length : 0)).forEach((w, i) => {
      if (i % 2) items.push({ q: `<div class="sf-ask">Give the ${LANG} for:</div><div class="sf-big en">${esc(w.en)}</div>`, a: `<b>${H(w.dict)}</b>`, lines: 1 });
      else items.push({ q: `<div class="sf-ask">What does this mean?</div><div class="sf-big">${H(w.dict)}</div>`, a: `<b>${esc(w.en)}</b>`, lines: 1 });
    });
    return { items: shuffle(items).slice(0, n) };
  } },

{ id: 'odd', name: 'Odd one out', when: 'starter', vocab: true, grammar: true, n: [3, 4, 6],
  about: 'Four words or forms: which is the odd one out, and why? A different declension, conjugation, gender, tense or case.',
  instr: 'Which is the odd one out? Write the word and say why.',
  make(n) {
    const makers = [oddForm, oddForm, oddWord];
    const items = [], seen = new Set();
    for (let i = 0; i < n * 12 && items.length < n; i++) {
      const it = pick(makers)(); if (!it || seen.has(it.key)) continue; seen.add(it.key); items.push(it);
    }
    return { items, note: 'Accept any good reason: there can be more than one.' };
  } },

{ id: 'mistake', name: 'Spot the mistake', when: 'both', grammar: true, n: [3, 4, 5],
  about: 'A sentence and a pupil’s translation with a mistake in it. Find it and put it right.',
  instr: 'A pupil translated each sentence, but made a mistake. Find the mistake and write the translation correctly.',
  make(n) {
    const items = sentences(n, { test: s => s.wrong && s.wrong.length }).map(s => {
      const wrong = pick(s.wrong.slice(0, Math.min(4, s.wrong.length)));
      return { q: `<div class="sf-big">${H(s.latin)}</div><div class="sf-pupil">Pupil’s translation: <i>${esc(wrong)}</i></div>`,
        a: `${diffBold(s.english, wrong)}`, lines: 2 };
    });
    return { items, note: 'The words in bold are the ones the pupil got wrong.' };
  } },

{ id: 'deriv', name: 'Derivation detective', when: 'starter', vocab: true, n: [5, 6, 8],
  about: 'An English word: which ' + LANG + ' word does it come from, and what does that mean?',
  instr: 'Which ' + LANG + ' word does each English word come from? Give the ' + LANG + ' word and its meaning.',
  make(n) {
    let pool = []; try { pool = LC.derivativePool(cfg()); } catch (e) {}
    const ws = wordsNow();
    const inSet = pool.filter(d => ws.some(w => same(lemmaWord(w.head), d.lat) || same(w.head, d.lat)));
    if (inSet.length >= n) pool = inSet;
    const items = shuffle(pool).slice(0, n).map(d => {
      const e = pick(d.words);
      return { q: `<div class="sf-big en">${esc(e)}</div>`, a: `<b>${H(d.dict || d.lat)}</b>, “${esc(d.meaning)}”${d.words.length > 1 ? `<div class="sf-why">Also: ${esc(d.words.filter(x => x !== e).join(', '))}</div>` : ''}`, lines: 1 };
    });
    return { items };
  } },

{ id: 'change', name: 'Change one thing', when: 'both', grammar: true, n: [5, 6, 8],
  about: 'A form and one change to make: plural, another tense, another person or another case.',
  instr: 'Make the change and write the new form. Then translate it.',
  make(n) {
    const cells = cellsOf(tables(null, 6)).filter(c => unique(c.f));
    const all = cellsOf(tables(null, 6)).concat(cells);
    const items = [], seen = new Set();
    for (const c of shuffle(cells)) {
      if (items.length >= n) break;
      const sameLemma = all.filter(x => x.lemma === c.lemma && x.kind === c.kind);
      const byCol = sameLemma.filter(x => x.row === c.row && x.col !== c.col && x.f !== c.f);
      const byRow = sameLemma.filter(x => x.col === c.col && x.row !== c.row && x.f !== c.f);
      const choices = [];
      if (byCol.length) choices.push(['col', pick(byCol)]);
      if (byRow.length) choices.push(['row', pick(byRow)]);
      if (!choices.length || seen.has(c.f)) continue;
      const [how, t] = pick(choices);
      const ask = c.kind === 'noun'
        ? (how === 'col' ? `Make it ${t.col}` : `Put it into the ${t.row} ${t.col}`)
        : (how === 'col' ? `Put it into the ${t.col}` : `Change it to the ${t.row}`);
      seen.add(c.f);
      items.push({ q: `<div class="sf-ask">${esc(ask)}:</div><div class="sf-big">${H(c.f)}</div><div class="sf-why">${H(c.lemma)}</div>`,
        a: `<b>${H(t.f)}</b>${t.en && c.kind !== 'noun' ? ` (${esc(t.en)})` : ''}`, lines: 1 });
    }
    return { items };
  } },

{ id: 'unjumble', name: 'Unjumble', when: 'starter', grammar: true, n: [3, 4, 5],
  about: 'The words of a sentence in a muddle. Put them in order and translate.',
  instr: 'Put the words in order to make a sentence, then translate it.',
  make(n) {
    const items = sentences(n, { test: s => words(s.latin).length >= 3 }).map(s => {
      const w = words(s.latin); let m = shuffle(w);
      for (let i = 0; i < 6 && m.join(' ') === w.join(' '); i++) m = shuffle(w);
      return { q: `<div class="sf-tiles">${m.map(x => `<span>${H(x.replace(/,$/, ''))}</span>`).join('')}</div>`,
        a: `<b>${H(s.latin)}</b><div>${esc(s.english)}</div>`, lines: 2 };
    });
    return { items, note: 'The usual order is shown. Other orders can be right too.' };
  } },

{ id: 'ending', name: 'Ending detective', when: 'both', grammar: true, n: [4, 5, 6],
  about: 'A form that could be more than one thing. List everything it could be.',
  instr: 'Each word could be more than one thing. List every possible parse, and what each one means.',
  make(n) {
    const cells = shuffle(cellsOf(tables(null, 8)));
    const items = [], seen = new Set();
    const lemmas = new Set();
    const rank = cells.map(c => ({ c, hs: parses(c.f) })).filter(x => x.hs.length && countParses(x.hs) >= 2);
    /* one form from each word first, then more if there are not enough */
    const order = rank.filter(x => !lemmas.has(x.c.lemma) && lemmas.add(x.c.lemma)).concat(rank);
    for (const { c, hs } of order) {
      if (items.length >= n) break;
      if (seen.has(c.f)) continue; seen.add(c.f);
      items.push({ q: `<div class="sf-big">${H(c.f)}</div>`,
        a: hs.map(h => `<div><b>${H(dictOf(h.h))}</b> (${esc(h.h.en)}): ${h.parses.map(p => `${esc(p.p)}${p.en ? ` <i>(${esc(p.en)})</i>` : ''}`).join('; ')}</div>`).join(''), lines: 2 });
    }
    return { items: shuffle(items) };
  } },

{ id: 'builder', name: 'Sentence builder', when: 'both', vocab: false, grammar: true, n: [3, 3, 5],
  about: 'Some ' + LANG + ' words in their dictionary form. Pupils make a sentence from them and translate it.',
  instr: 'Use all the words to make a ' + LANG + ' sentence. Change the endings as you need to. Then translate your sentence.',
  make(n) {
    const items = sentences(n, { svo: true }).map(s => {
      const g = shuffle(glossary(s));
      return { q: glossHTML(g), a: `For example: <b>${H(s.latin)}</b><div>${esc(s.english)}</div>`, lines: 2 };
    });
    return { items, note: 'Pupils’ own sentences can be right too.' };
  } },

{ id: 'back', name: 'Into ' + LANG, when: 'finisher', grammar: true, n: [2, 3, 4],
  about: 'An English sentence to put into ' + LANG + ', with the words given.',
  instr: 'Translate each sentence into ' + LANG + '. The words you need are given, in their dictionary form.',
  make(n) {
    const items = sentences(n).map(s => ({ q: `<div class="sf-big en">${esc(s.english)}</div>${glossHTML(shuffle(glossary(s)))}`, a: `<b>${H(s.latin)}</b>`, lines: 2 }));
    return { items, note: 'Other word orders can be right too.' };
  } },

{ id: 'exit', name: 'Exit ticket', when: 'finisher', vocab: true, grammar: true, n: [3, 4, 4],
  about: 'Four questions to hand in at the door: a sentence to translate, an English phrase into ' + LANG + ', a word to explain, and what would trip someone up.',
  instr: 'Answer all the questions, then hand in your ticket on the way out.',
  make(n) {
    const items = [];
    const s = sentences(1)[0];
    if (s) items.push({ q: `<div class="sf-ask">1. Translate into English:</div><div class="sf-big">${H(s.latin)}</div>`, a: esc(s.english), lines: 2 });
    const gt = topicsNow().filter(t => !t.startsWith('s_'));
    let qs = []; try { qs = gt.length ? LC.questions(cfg({ topics: gt }), 12, { noSentences: true }) : []; } catch (e) {}
    const toL = qs.find(q => q.lat === false);
    if (toL) items.push({ q: `<div class="sf-ask">2. ${H(toL.ask)}</div><div class="sf-big en">${H(toL.prompt)}</div>`, a: `<b>${H(toL.answer)}</b>`, lines: 1 });
    else { const w = pick(wordsNow()); if (w) items.push({ q: `<div class="sf-ask">2. Give the ${LANG} for:</div><div class="sf-big en">${esc(w.en)}</div>`, a: `<b>${H(w.dict)}</b>`, lines: 1 }); }
    const par = qs.find(q => q.lat !== false && q !== toL && q.explain);
    if (par) items.push({ q: `<div class="sf-ask">3. ${H(par.ask)} Explain how you know.</div><div class="sf-big">${H(par.prompt)}</div>`, a: `<b>${H(par.answer)}</b><div class="sf-why">${H(par.explain)}</div>`, lines: 2 });
    if (n > 3) items.push({ q: `<div class="sf-ask">${items.length + 1}. What could trip someone up in today’s work? How would you warn them?</div>`, a: '<i>Pupils’ own answers.</i>', lines: 2 });
    return { items };
  } },

{ id: 'who', name: GREEK ? 'Who am I? (famous Greeks)' : 'Who am I? (famous Romans)', when: 'starter', n: [2, 3, 4],
  about: 'Three clues about a famous ' + (GREEK ? 'Greek' : 'Roman') + '. Who is it? (Not tied to a level.)',
  instr: 'Read the clues. Who am I? Choose from the four names.',
  make(n) {
    const P = (GREEK ? root.FAMOUS_GREEKS : root.FAMOUS_ROMANS) || [];
    const items = shuffle(P.filter(p => p.k && p.k.length >= 2)).slice(0, n).map(p => {
      const names = uniq((p.n + ' ' + String(p.l || '').normalize('NFD').replace(/[̀-ͯ]/g, '')).split(/[\s,]+/).filter(x => x.length > 2 && !/^(the|of|and)$/i.test(x)));
      const mask = s => names.reduce((t, nm) => t.replace(new RegExp('\\b' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:’s|\'s)?\\b', 'gi'), '…'), s);
      const opts = shuffle([p].concat(shuffle(P.filter(x => x !== p)).slice(0, 3)));
      return { q: `<ol class="sf-clues">${p.k.slice(0, 3).map(k => `<li>${esc(mask(k))}</li>`).join('')}</ol><div class="sf-why">${esc(p.d)}</div><div class="sf-opts">${opts.map((x, i) => `<span><b>${'abcd'[i]})</b> ${esc(x.n)}</span>`).join('')}</div>`, a: `<b>${esc(p.n)}</b>: ${esc(p.r)}`, lines: 1 };
    });
    return { items };
  } },

{ id: 'gaps', name: 'Fill the gaps', when: 'both', grammar: true, n: [1, 1, 2],
  about: 'A table of forms with some of them missing. Pupils can type the answers on the board.',
  instr: 'Fill in the missing forms.',
  make(n) {
    const items = tables(null, n).map(p => {
      const cells = p.cells.flat().filter(Boolean), blank = new Set(shuffle(cells).slice(0, Math.ceil(cells.length * 0.55)));
      /* how: 'print' (empty boxes), 'type' (boxes to type in, each with a corner button to show its answer), 'fill' (the answers) */
      const cell = (c, how) => !c ? '<td></td>' : !blank.has(c) ? `<td>${H(c.f)}</td>`
        : how === 'fill' ? `<td class="sf-fill">${H(c.f)}</td>`
        : how === 'print' ? '<td class="sf-blank"></td>'
        : `<td class="sf-gap"><input class="sf-in" data-ans="${esc(show(c.f))}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(c.desc || 'missing form')}"><button class="sf-peek" data-act="peek" title="Show this answer" aria-label="Show this answer">?</button></td>`;
      const tbl = how => `<table class="sf-table"><thead><tr><th></th>${p.cols.map(c => `<th>${H(c)}</th>`).join('')}</tr></thead><tbody>${p.rows.map((r, i) => `<tr><th>${esc(r)}</th>${p.cells[i].map(c => cell(c, how)).join('')}</tr>`).join('')}</tbody></table>`;
      return { q: `<div class="sf-ask">${H(p.title)}</div>${tbl('print')}`, screen: `<div class="sf-ask">${H(p.title)}</div>${tbl('type')}`, a: tbl('fill'), lines: 0, wide: true, inPlace: true };
    });
    return { items, note: 'Type in a box and press Enter to check it (green is right). Click ? in the corner of a box to show that answer.' };
  } }
];
const ACT = Object.fromEntries(ACTS.map(a => [a.id, a]));

/* odd one out: forms (three of one tense or case and one of another) */
function oddForm() {
  const can = kindsNow(); if (!can.length) return null;
  const verb = pick(can) === 'verb';
  const cells = cellsOf(tables(verb ? 'verb' : 'noun', 5)).filter(c => unique(c.f));
  const by = c => c.kind === 'verb' ? c.col : c.row + ' ' + c.col;   /* tense; or case and number */
  const groups = {}; cells.forEach(c => (groups[by(c)] = groups[by(c)] || []).push(c));
  const big = Object.keys(groups).filter(k => uniq(groups[k].map(c => c.f)).length >= 3);
  if (!big.length) return null;
  const g = pick(big), others = Object.keys(groups).filter(k => k !== g);
  if (!others.length) return null;
  const og = pick(others);
  const three = []; shuffle(groups[g]).forEach(c => { if (three.length < 3 && !three.some(x => x.f === c.f)) three.push(c); });
  const odd = shuffle(groups[og]).find(c => !three.some(x => x.f === c.f));
  if (!odd || three.length < 3) return null;
  const what = verb ? 'tense' : 'case and number';
  const four = shuffle(three.concat([odd]));
  return { key: four.map(c => c.f).sort().join(), q: `<div class="sf-odd">${four.map(c => `<span>${H(c.f)}</span>`).join('')}</div>`,
    a: `<b>${H(odd.f)}</b>: it is ${esc(verb ? 'in the ' + og : og)}; the others are ${esc(verb ? 'in the ' + g : g)}.<div class="sf-why">${four.map(c => `${H(c.f)}: ${H(c.desc || '')}`).join(' · ')}</div>`, lines: 1, what };
}
/* odd one out: words (declension, conjugation, gender or part of speech) */
const SUB_NAME = { decl: d => ({ '1': '1st declension', '1f': '1st declension (feminine)', '1m': '1st declension (masculine)', '2': '2nd declension', '3': '3rd declension', '4': '4th declension', '5': '5th declension' })[d] || d + ' declension',
  conj: c => ({ '1': '1st conjugation', '2': '2nd conjugation', '3': '3rd conjugation', '4': '4th conjugation', mixed: 'mixed conjugation', dep: 'deponent', irr: 'irregular' })[c] || c,
  gender: g => ({ m: 'masculine', f: 'feminine', n: 'neuter' })[g] || g };
function oddWord() {
  const ws = wordsNow(); if (ws.length < 8) return null;
  const tests = [
    ['pos', w => w.pos, v => 'a' + (/^[aeiou]/.test(v) ? 'n ' : ' ') + v],
    ['decl', w => w.pos === 'noun' && w.sub.decl ? w.sub.decl : null, v => SUB_NAME.decl(v)],
    ['gender', w => w.pos === 'noun' && w.sub.gender && /^[mfn]$/.test(w.sub.gender) ? w.sub.gender : null, v => SUB_NAME.gender(v)],
    ['conj', w => w.pos === 'verb' && w.sub.conj ? w.sub.conj : null, v => SUB_NAME.conj(v)]
  ];
  const [, f, name] = pick(tests);
  const groups = {}; ws.forEach(w => { const v = f(w); if (v != null) (groups[v] = groups[v] || []).push(w); });
  const keys = Object.keys(groups).filter(k => groups[k].length >= 3);
  if (keys.length < 1 || Object.keys(groups).length < 2) return null;
  const g = pick(keys), og = pick(Object.keys(groups).filter(k => k !== g));
  const three = []; shuffle(groups[g]).forEach(w => { if (three.length < 3 && !three.some(x => x.head === w.head)) three.push(w); });
  const odd = pick(groups[og].filter(w => !three.some(x => x.head === w.head)));
  if (!odd || three.length < 3) return null;
  const four = shuffle(three.concat([odd]));
  return { key: four.map(w => w.head).sort().join(), q: `<div class="sf-odd">${four.map(w => `<span>${H(w.dict)}</span>`).join('')}</div>`,
    a: `<b>${H(odd.head)}</b> (${esc(odd.en)}): it is ${esc(name(og))}; the others are ${esc(name(g))}.<div class="sf-why">${three.map(w => `${H(w.head)}: ${esc(w.en)}`).join(' · ')}</div>`, lines: 1 };
}

/* ======================= THE PAGE ======================= */
let cur = null;   /* { act, items, note, when } */
const SIZES = [['short', 'Short'], ['std', 'Standard'], ['long', 'Long']];
const sizeIx = () => Math.max(0, SIZES.findIndex(s => s[0] === st.size));
function actsFor() { return ACTS.filter(a => st.when === 'any' || a.when === 'both' || a.when === st.when); }

function makeActivity() {
  const pool = actsFor();
  let a = st.act !== 'any' && ACT[st.act] ? ACT[st.act] : null;
  for (let tries = 0; tries < 6; tries++) {
    const A = a || pick(pool);
    let r = { items: [] }; try { r = A.make(A.n[sizeIx()]) || r; } catch (e) { console.warn(e); }
    if (r.items.length) { cur = { act: A, items: r.items, note: r.note || '', when: st.when === 'finisher' ? 'Finisher' : 'Starter', open: new Set(), all: false }; return; }
    if (a) break;
  }
  cur = { act: a || pool[0], items: [], note: '', when: '', open: new Set(), all: false };
}

function render() {
  const app = $('app');
  if (!isTeacher()) {
    app.innerHTML = `<section class="panel"><h2>${GREEK ? 'Strategos' : 'Legatus'} only</h2><p>Starters and finishers are for teachers. Please open the teacher section and enter the teacher password first.</p>
      <p><a class="btn primary" href="../#teacher">Go to the teacher section</a></p></section>`;
    return;
  }
  const li = lvIndex(st.level), on = topicsNow();
  const groups = uniq(GRAMMAR.map(t => t.group));
  const nowT = GRAMMAR.filter(t => lvIndex(t.from) <= li), later = GRAMMAR.filter(t => lvIndex(t.from) > li);
  const box = list => `<div class="tgroups">${groups.map(gr => { const ts = list.filter(t => t.group === gr); return ts.length ? `<div class="tgroup"><h4>${esc(gr)}</h4>${ts.map(t => `<label class="trow"><input type="checkbox" data-t="${t.id}"${on.includes(t.id) ? ' checked' : ''}> ${esc(t.label)}</label>`).join('')}</div>` : ''; }).join('')}</div>`;
  const L = listsNow(), P = st.pos || [];
  const lists = TL.LISTS.filter(l => l.tier <= tierNow());
  const posSubs = TL.POS.filter(p => P.includes(p.id) && p.subs.length);
  const subs = st.subs || {};
  const nWords = wordsNow().length;
  const acts = actsFor();
  app.innerHTML = `
  <section class="panel sf-setup"><h2>1. The class <span>year group, grammar and vocabulary</span></h2>
    <div class="label">Year group</div><div class="chips">${YEARS.map(y => `<button class="chip" data-y="${y}" aria-pressed="${y === st.year && YEAR_LEVEL[y] === st.level}">Year ${y}</button>`).join('')}</div>
    <div class="label">Level</div><div class="chips">${LEVELS.map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === st.level}">${esc(l.name)}</button>`).join('')}</div>
    <p class="muted small">${esc(LC.LEVEL[st.level].about)}</p>
    <details class="more" open><summary><b>Grammar points</b> <span class="muted">(${on.length} chosen)</span></summary>
      <div class="row" style="margin:6px 0 10px"><button class="btn sm" data-act="def">Level defaults</button>${(LC.presetsFor ? LC.presetsFor(st.level) : []).map(p => `<button class="btn sm" data-preset="${p.id}" title="${esc(p.about)}">${esc(p.label)}</button>`).join('')}<button class="btn sm" data-act="all">Everything at this level</button><button class="btn sm" data-act="none">Clear</button></div>
      ${box(nowT)}
      ${later.length ? `<details class="more"${later.some(t => on.includes(t.id)) ? ' open' : ''}><summary>Grammar points from later levels</summary>${box(later)}</details>` : ''}
    </details>
    <details class="more"${Array.isArray(st.lists) || P.length ? ' open' : ''}><summary><b>Vocabulary sets</b> <span class="muted">(${nWords} words)</span></summary>
      <div class="label">Word lists</div>
      <div class="chips">${lists.map(l => `<button class="chip" data-list="${l.tier}" aria-pressed="${L.includes(l.tier)}">${esc(l.label)}</button>`).join('')}</div>
      <div class="label">Parts of speech <span class="muted">(none chosen means all)</span></div>
      <div class="chips">${TL.POS.map(p => `<button class="chip" data-pos="${p.id}" aria-pressed="${P.includes(p.id)}">${esc(p.label)}</button>`).join('')}</div>
      ${posSubs.map(p => p.subs.map(s => `<div class="label">${esc(p.label)}: ${esc(s.label.toLowerCase())} <span class="muted">(none chosen means all)</span></div><div class="chips">${s.opts.map(([v, l]) => `<button class="chip" data-sub="${p.id}|${s.key}|${v}" aria-pressed="${((subs[p.id] || {})[s.key] || []).includes(v)}">${esc(l)}</button>`).join('')}</div>`).join('')).join('')}
      <p class="muted small">The vocabulary sets are used by Quick-fire, Odd one out, Derivation detective and the Exit ticket. The sentences use the grammar points and the words of the level.</p>
    </details>
  </section>

  <section class="panel sf-setup"><h2>2. The activity <span>about five minutes</span></h2>
    <div class="chips" id="when">${[['starter', 'Starter'], ['finisher', 'Finisher'], ['any', 'Either']].map(([v, l]) => `<button class="chip" data-when="${v}" aria-pressed="${st.when === v}">${l}</button>`).join('')}</div>
    <div class="label">Activity</div>
    <div class="sf-acts">
      <button class="sf-act" data-a="any" aria-pressed="${st.act === 'any'}"><b>🎲 Surprise me</b><span>A different activity each time</span></button>
      ${acts.map(a => `<button class="sf-act" data-a="${a.id}" aria-pressed="${st.act === a.id}"><b>${esc(a.name)}</b><span>${esc(a.about)}</span></button>`).join('')}
    </div>
    <div class="label">Length</div><div class="chips">${SIZES.map(([v, l]) => `<button class="chip" data-size="${v}" aria-pressed="${st.size === v}">${l}</button>`).join('')}</div>
    <div class="row" style="margin-top:14px"><button class="btn primary big" data-act="make">Make the activity</button></div>
  </section>

  <section class="panel sf-out" id="out"></section>`;
  drawStage();
}

function timerHTML() { return `<span class="sf-timer" id="timer" title="Timer">${fmt(T.left == null ? st.mins * 60 : T.left)}</span>`; }
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function drawStage() {
  const out = $('out'); if (!out) return;
  if (!cur) { out.innerHTML = '<p class="muted">Choose the class and an activity, then press <b>Make the activity</b>.</p>'; drawSheet(); return; }
  const A = cur.act;
  out.innerHTML = `
    <div class="sf-tools">
      <button class="btn primary" data-act="full">⛶ Full screen</button>
      <button class="btn" data-act="flip" aria-pressed="${cur.all}">${cur.all ? '🙈 Hide the answers' : '👁 Show all the answers'}</button>
      <button class="btn" data-act="make">↻ New questions</button>
      <button class="btn" data-act="print">🖨 Print</button>
      <label class="trow sf-keyopt"><input type="checkbox" id="key"${st.key ? ' checked' : ''}> Print the answers on a separate page</label>
    </div>
    <div class="sf-stage${cur.all ? ' all' : ''}" id="stage">
      <div class="sf-head">
        <div><div class="sf-when">${esc(cur.when)}${cur.when ? ' · ' : ''}${esc(LC.LEVEL[st.level].name)}</div><h2 class="sf-title">${esc(A.name)}</h2></div>
        <div class="sf-clock">${timerHTML()}<span class="sf-tbtns"><button class="sf-tb" data-act="tgo" title="Start or pause the timer">${T.run ? '⏸' : '▶'}</button><button class="sf-tb" data-act="treset" title="Reset the timer">⟲</button>${[3, 4, 5].map(m => `<button class="sf-tb${st.mins === m ? ' on' : ''}" data-mins="${m}" title="${m} minutes">${m}′</button>`).join('')}</span></div>
        <div class="sf-fsbtns"><button class="sf-tb" data-act="flip" title="Show or hide all the answers (A)">${cur.all ? '🙈' : '👁'}</button><button class="sf-tb" data-act="make" title="New questions (N)">↻</button><button class="sf-tb" data-act="full" title="Leave full screen (Esc)">✕</button></div>
      </div>
      <p class="sf-instr">${esc(A.instr)}</p>
      ${cur.items.length ? `<ol class="sf-items${cur.items.some(i => i.wide) ? ' wide' : ''}">${cur.items.map((it, i) => `${it.inPlace ? `<li class="sf-item sf-inplace" data-i="${i}">` : `<li class="sf-item${cur.all || cur.open.has(i) ? ' open' : ''}" data-i="${i}" tabindex="0" role="button" aria-expanded="${cur.all || cur.open.has(i)}">`}
        ${it.inPlace ? `<div class="sf-q">${it.screen}</div>` : `<div class="sf-q">${it.q}</div><div class="sf-a">${it.a}</div><div class="sf-hint">Click to show the answer</div>`}</li>`).join('')}</ol>`
      : '<p>There is nothing to make with these choices. Try more grammar points, more words, or another activity.</p>'}
      ${cur.note ? `<p class="sf-note">${esc(cur.note)}</p>` : ''}
    </div>`;
  drawSheet();
}

/* ---------------- the timer ---------------- */
const T = { left: null, run: false, id: 0 };
function tick() {
  if (!T.run) return;
  T.left = Math.max(0, T.left - 1);
  const el = $('timer'); if (el) { el.textContent = fmt(T.left); el.classList.toggle('low', T.left <= 30); el.classList.toggle('done', T.left === 0); }
  if (T.left === 0) { T.run = false; clearInterval(T.id); const b = document.querySelector('[data-act="tgo"]'); if (b) b.textContent = '▶'; }
}
function timerGo() {
  if (T.run) { T.run = false; clearInterval(T.id); }
  else { if (T.left == null || T.left === 0) T.left = st.mins * 60; T.run = true; clearInterval(T.id); T.id = setInterval(tick, 1000); }
  const b = document.querySelector('[data-act="tgo"]'); if (b) b.textContent = T.run ? '⏸' : '▶';
}
function timerReset() { T.run = false; clearInterval(T.id); T.left = null; const el = $('timer'); if (el) { el.textContent = fmt(st.mins * 60); el.className = 'sf-timer'; } const b = document.querySelector('[data-act="tgo"]'); if (b) b.textContent = '▶'; }

/* ---------------- full screen ---------------- */
function fullOn() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || document.body.classList.contains('sf-board'); }
function toggleFull() {
  const el = $('out'); if (!el || !$('stage')) return;   /* #out stays put when the activity is redrawn */
  if (fullOn()) {
    document.body.classList.remove('sf-board');
    if (document.fullscreenElement) document.exitFullscreen(); else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
    return;
  }
  document.body.classList.add('sf-board');
  const rq = el.requestFullscreen || el.webkitRequestFullscreen;
  if (rq) { try { const p = rq.call(el); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
}
const onFsChange = () => { if (!document.fullscreenElement && !document.webkitFullscreenElement) document.body.classList.remove('sf-board'); };
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);

/* ---------------- the printed worksheet ---------------- */
function drawSheet() {
  const sh = $('sheet'); if (!sh) return;
  if (!cur || !cur.items.length) { sh.innerHTML = ''; return; }
  const A = cur.act;
  const title = `${A.name}`;
  const line = '<div class="ws-line"></div>';
  const items = cur.items.map(it => `<li class="ws-q${it.wide ? ' wide' : ''}"><div class="ws-body">${it.q}</div>${line.repeat(it.lines || 0)}</li>`).join('');
  const key = st.key ? `<section class="ws-page ws-key"><h1>${esc(title)}: answers</h1><ol>${cur.items.map(it => `<li${it.wide ? ' class="wide"' : ''}>${it.a}</li>`).join('')}</ol>${cur.note ? `<p class="ws-ex">${esc(cur.note)}</p>` : ''}</section>` : '';
  sh.innerHTML = `<section class="ws-page"><h1>${esc(title)}</h1>
      <div class="ws-name"><span>Name</span><div class="ws-fill"></div><span>Date</span><div class="ws-fill short"></div></div>
      <p class="ws-instr">${esc(A.instr)}</p><ol class="ws-list">${items}</ol></section>${key}`;
}

/* ---------------- events ---------------- */
function reveal(li) { const i = +li.dataset.i; if (cur.open.has(i)) cur.open.delete(i); else cur.open.add(i); li.classList.toggle('open', cur.open.has(i) || cur.all); li.setAttribute('aria-expanded', cur.open.has(i) || cur.all); }
/* ---------------- typed answers (Fill the gaps) ---------------- */
const norm = x => { let t = String(x).normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
  if (GREEK && GK.bare) t = GK.bare(t); else t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/j/g, 'i');
  return t.replace(/[()]/g, ''); };
function answers(a) { const s = String(a); const opt = s.match(/\((.)\)/); return opt ? [s.replace(/\(.\)/, ''), s.replace(/[()]/g, '')] : [s]; }
function check(inp) {
  if (inp.classList.contains('shown')) return;
  const v = inp.value.trim(); inp.classList.remove('right', 'wrong');
  if (!v) return;
  inp.classList.add(answers(inp.dataset.ans).some(a => norm(a) === norm(v)) ? 'right' : 'wrong');
}
function showGap(inp, on) {
  if (on && !inp.classList.contains('shown')) { inp.dataset.typed = inp.value; inp.value = inp.dataset.ans; inp.classList.remove('right', 'wrong'); inp.classList.add('shown'); inp.readOnly = true; }
  else if (!on && inp.classList.contains('shown')) { inp.value = inp.dataset.typed || ''; inp.classList.remove('shown'); inp.readOnly = false; check(inp); }
}
function flip() {
  cur.all = !cur.all; if (!cur.all) cur.open.clear();
  document.querySelectorAll('#stage .sf-item:not(.sf-inplace)').forEach(li => { const o = cur.all || cur.open.has(+li.dataset.i); li.classList.toggle('open', o); li.setAttribute('aria-expanded', o); });
  document.querySelectorAll('#stage .sf-in').forEach(inp => showGap(inp, cur.all));
  document.querySelectorAll('.sf-tools [data-act="flip"]').forEach(b => { b.textContent = cur.all ? '🙈 Hide the answers' : '👁 Show all the answers'; });
  document.querySelectorAll('.sf-fsbtns [data-act="flip"]').forEach(b => { b.textContent = cur.all ? '🙈' : '👁'; });
}
document.addEventListener('keydown', e => { if (e.target.classList && e.target.classList.contains('sf-in') && e.key === 'Enter') { e.preventDefault(); check(e.target);
  const all = [...document.querySelectorAll('#stage .sf-in')], nx = all[all.indexOf(e.target) + 1]; if (nx) nx.focus(); } });
document.addEventListener('focusout', e => { if (e.target.classList && e.target.classList.contains('sf-in')) check(e.target); });
document.addEventListener('input', e => { if (e.target.classList && e.target.classList.contains('sf-in')) e.target.classList.remove('right', 'wrong'); });
document.addEventListener('click', e => {
  const pk = e.target.closest('.sf-peek'); if (pk) { const inp = pk.parentNode.querySelector('.sf-in'); if (inp) showGap(inp, !inp.classList.contains('shown')); return; }
  const li = e.target.closest('.sf-item'); if (li && cur) { if (!li.classList.contains('sf-inplace')) reveal(li); return; }
  const t = e.target.closest('[data-y],[data-lv],[data-act],[data-list],[data-pos],[data-sub],[data-when],[data-a],[data-size],[data-mins],[data-preset]');
  if (!t || !t.closest('#app')) return;
  const d = t.dataset;
  if (d.act === 'full') { toggleFull(); return; }
  if (d.act === 'flip') { if (cur) flip(); return; }
  if (d.act === 'print') { save(); drawSheet(); window.print(); return; }
  if (d.act === 'tgo') { timerGo(); return; }
  if (d.act === 'treset') { timerReset(); return; }
  if (d.mins) { st.mins = +d.mins; save(); timerReset(); document.querySelectorAll('[data-mins]').forEach(b => b.classList.toggle('on', +b.dataset.mins === st.mins)); return; }
  if (d.act === 'make') { save(); makeActivity(); timerReset(); drawStage(); const o = $('out'); if (o && !fullOn()) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (d.y) { st.year = +d.y; st.level = YEAR_LEVEL[st.year]; st.topics = null; st.lists = null; }
  else if (d.lv) { st.level = d.lv; st.topics = null; st.lists = null; const y = Object.keys(YEAR_LEVEL).find(k => YEAR_LEVEL[k] === d.lv); if (y) st.year = +y; }
  else if (d.act === 'def') st.topics = null;
  else if (d.preset) { const P = (LC.presetsFor ? LC.presetsFor(st.level) : []).find(x => x.id === d.preset); if (P) { st.topics = LC.presetTopics(P).filter(id => GRAMMAR.some(g => g.id === id)); st.lists = [0]; st.pos = ['noun', 'verb']; st.subs = { noun: { decl: ['1'] }, verb: { conj: ['1', '2', 'irr'] } }; } }
  else if (d.act === 'all') st.topics = GRAMMAR.filter(x => lvIndex(x.from) <= lvIndex(st.level)).map(x => x.id);
  else if (d.act === 'none') st.topics = [];
  else if (d.list != null) { const v = +d.list; let l = listsNow().slice(); l = l.includes(v) ? l.filter(x => x !== v) : l.concat([v]); st.lists = l; }
  else if (d.pos) { let p = (st.pos || []).slice(); p = p.includes(d.pos) ? p.filter(x => x !== d.pos) : p.concat([d.pos]); st.pos = p; }
  else if (d.sub) { const [p, k, v] = d.sub.split('|'); st.subs = st.subs || {}; st.subs[p] = st.subs[p] || {}; let a = st.subs[p][k] || []; a = a.includes(v) ? a.filter(x => x !== v) : a.concat([v]); st.subs[p][k] = a; }
  else if (d.when) { st.when = d.when; if (st.act !== 'any' && !actsFor().some(a => a.id === st.act)) st.act = 'any'; }
  else if (d.a) st.act = d.a;
  else if (d.size) st.size = d.size;
  else return;
  save(); render();
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-t]')) {
    let list = topicsNow().slice();
    if (e.target.checked) list.push(e.target.dataset.t); else list = list.filter(x => x !== e.target.dataset.t);
    st.topics = uniq(list); save(); render();
  } else if (e.target.id === 'key') { st.key = e.target.checked; save(); drawSheet(); }
});
document.addEventListener('keydown', e => {
  if (!cur || e.target.matches('input, textarea, select')) return;
  if (e.key === 'Enter' || e.key === ' ') { const li = e.target.closest && e.target.closest('.sf-item'); if (li) { e.preventDefault(); reveal(li); } return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'a' || e.key === 'A') flip();
  else if (e.key === 'f' || e.key === 'F') toggleFull();
  else if (e.key === 'n' || e.key === 'N') { makeActivity(); timerReset(); drawStage(); }
  else if (e.key === 't' || e.key === 'T') timerGo();
  else if (e.key === 'Escape' && document.body.classList.contains('sf-board') && !document.fullscreenElement) document.body.classList.remove('sf-board');
});

render();
root.Starters = { ACTS, make: id => { st.act = id; makeActivity(); return cur; }, state: st };
})(window);
