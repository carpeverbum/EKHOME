/* =====================================================================
   REFERENCE PAGE: everything for one level in one place. Shared by the
   Latin page (reference/) and the Greek page (greek/reference/).

   Three tabs:
     Words    every word on the level's list (and the lists before it),
              by part of speech, with the words new at this level marked
     Tables   the noun, adjective, pronoun and verb tables for the level
     Grammar  every grammar point of the level, each explained in a
              sentence or two, with a link to its table

   Everything comes from the site's own data, so it always matches the
   games: the words from the Word Lookup's headwords (LL or GL), the
   forms from the Word Lookup's tables, and the grammar points and levels
   from the core (LC.TOPICS, LC.LEVELS). Only the choice of tables and
   the explanations are written here, in shared/reference-latin.js and
   greek/shared/reference-greek.js.

   RefPage({ engine, lang, title, sub, spec, show })
     engine: LL or GL
     spec:   { tables: [...], notes: { topicId: 'explanation' }, see: { topicId: [table ids] }, skipGroups: [...] }
     show(form): how to write a form on screen (optional)

   A table in spec.tables: { id, from, to, title, kind, note, ... }
     from / to: the first (and last) level that shows it
     kind 'nouns'   words: [lat], cases: [case names] (optional subset)
     kind 'adj'     word: lat (Singular and Plural tables, m / f / n)
     kind 'verbs'   words: [lat], sec: section title, tense: column name
     kind 'tenses'  word: lat, sec: section title, cols: [[column, from]]
     kind 'items'   words: [lat], sec: section title, rows: [[label, regex, from]]
     kind 'compare' words: [lat], from each: [[lat, from]] allowed
     kind 'pron'    cols: [[label, [lat, ...]]]  (cases and numbers read from the Word Lookup)
     kind 'preps'   every preposition on the level's list, by case
   Links: ?lv=ce2&tab=tables (from=year7 also picks the level).
   ===================================================================== */
(function (root) {
'use strict';
root.RefPage = function (o) {
  const E = o.engine, LC = root.LC, UI = root.UI, S = o.spec;
  const esc0 = UI.esc0 || (t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]));
  /* Greek: the CE syllabus prints Level 1 words without accents and Level 2 words with them, so (unless a
     pupil has switched accents on or off for the whole site) the accents follow the level chosen here */
  const accents = () => { let a; try { a = UI.loadSettings().accents; } catch (e) {} return a === 'on' || (a !== 'off' && level !== LC.LEVELS[0].id); };
  const esc = o.lang === 'Greek' && root.GK && root.GK.noAccents ? (t => esc0(accents() ? t : root.GK.noAccents(String(t)))) : esc0;
  /* the same for the notes, which are HTML already */
  const html = o.lang === 'Greek' && root.GK && root.GK.noAccents ? (t => accents() ? t : root.GK.noAccents(String(t))) : (t => t);
  const show = o.show || (x => x);
  const $ = id => document.getElementById(id);
  const app = $('app');
  const GREEK = o.lang === 'Greek';
  const bare = GREEK && root.GK ? (s => root.GK.bare(String(s))) : (s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''));
  const lvI = id => LC.lvIndex(id);

  /* ---------- the level, tab and filter ---------- */
  const P = new URLSearchParams(location.search);
  const FROM = o.fromLevels || {};
  let level = P.get('lv');
  if (!LC.LEVEL[level]) level = FROM[P.get('from')];
  if (!LC.LEVEL[level]) { try { level = UI.loadSettings().level; } catch (e) {} }
  if (!LC.LEVEL[level]) level = LC.LEVELS[0].id;
  let tab = ['words', 'tables', 'grammar'].includes(P.get('tab')) ? P.get('tab') : 'words';
  let onlyNew = P.get('new') === '1';
  let query = '';

  UI.topbar(o.title, o.sub);
  app.innerHTML = `<section class="panel rf-head">
      <div class="rf-row"><span class="rf-lab">Level</span><div class="chips rf-levels" id="lv" role="group" aria-label="Level"></div></div>
      <p class="muted small rf-about" id="about"></p>
      <div class="rf-tabs" role="tablist" id="tabs">
        <button role="tab" data-t="words"><span aria-hidden="true">📖</span> Words <small>${GREEK ? 'λέξεις' : 'verba'}</small></button>
        <button role="tab" data-t="tables"><span aria-hidden="true">🗂️</span> Tables <small>${GREEK ? 'πίνακες' : 'tabulae'}</small></button>
        <button role="tab" data-t="grammar"><span aria-hidden="true">💡</span> Grammar <small>${GREEK ? 'γραμματική' : 'grammatica'}</small></button>
      </div>
      <div class="rf-row rf-tools">
        <div class="chips rf-scope" id="scope" role="group" aria-label="Show">
          <button class="chip" data-v="0">Everything up to this level</button>
          <button class="chip" data-v="1">Only what is new at this level</button>
        </div>
        <button class="btn sm rf-print" id="print" type="button">🖨️ Print</button>
      </div>
    </section>
    <div id="out"></div>`;

  function syncUrl() {
    try {
      const u = new URL(location.href);
      u.searchParams.set('lv', level); u.searchParams.set('tab', tab);
      if (onlyNew) u.searchParams.set('new', '1'); else u.searchParams.delete('new');
      u.searchParams.delete('from');
      history.replaceState(null, '', u);
    } catch (e) {}
  }
  function renderHead() {
    const lvs = LC.levelsFor(level);
    $('lv').innerHTML = lvs.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === level}">${esc(l.name)}${l.teacher ? ' 🔒' : ''}</button>`).join('');
    $('about').textContent = LC.LEVEL[level].about || '';
    $('tabs').querySelectorAll('[role=tab]').forEach(b => { b.setAttribute('aria-selected', b.dataset.t === tab); b.tabIndex = b.dataset.t === tab ? 0 : -1; });
    $('scope').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', (b.dataset.v === '1') === onlyNew));
  }
  $('lv').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b && b.dataset.v !== level) { level = b.dataset.v; render(); } });
  $('tabs').addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b && b.dataset.t !== tab) { tab = b.dataset.t; render(); } });
  $('scope').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { onlyNew = b.dataset.v === '1'; render(); } });
  $('print').onclick = () => root.print();

  /* ---------- levels ---------- */
  const tierOfLevel = id => LC.LEVEL[id].tier;
  /* the first level whose list has a word of this tier */
  const firstLevelOfTier = t => (LC.ALL_LEVELS.find(l => l.tier >= t) || {}).id;
  const upTo = (from, to) => lvI(from) <= lvI(level) && (!to || lvI(level) <= lvI(to));
  /* nothing is marked new at the first level: everything is */
  const isNew = from => from === level && lvI(level) > 0;
  const NEW = '<span class="rf-new">New</span>';

  /* ---------- WORDS ---------- */
  const POS_ORDER = [['noun', 'Nouns'], ['verb', 'Verbs'], ['adjective', 'Adjectives'], ['pronoun', 'Pronouns'], ['article', 'The article'], ['preposition', 'Prepositions'],
    ['adverb', 'Adverbs'], ['conjunction', 'Conjunctions'], ['particle', 'Particles'], ['question word', 'Question words'], ['number', 'Numbers'], ['phrase', 'Phrases'],
    ['enclitic', 'Endings added to words'], ['interjection', 'Exclamations'], ['other', 'Other words']];
  const collate = (a, b) => bare(a.lat).replace(/^[^a-zα-ω]+/, '').localeCompare(bare(b.lat).replace(/^[^a-zα-ω]+/, ''), GREEK ? 'el' : 'en');
  function wordsHTML() {
    const t = tierOfLevel(level);
    let list = E.headwords.filter(h => !h.beyond && h.tier <= t);
    list.forEach(h => { h._from = firstLevelOfTier(h.tier); h._new = isNew(h._from); });
    if (onlyNew) list = list.filter(h => h._from === level);
    /* Greek can be typed in Greek letters or in English letters (logos finds λόγος) */
    const qq = query.trim().toLowerCase(), latin = /[a-z]/.test(qq);
    const q = latin ? qq.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : bare(qq);
    const translit = h => (GREEK && root.GK && root.GK.transliterate ? root.GK.transliterate(h.lat).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') : '');
    if (q) list = list.filter(h => (latin && GREEK ? translit(h).includes(q) : bare(h.dict).includes(q) || bare(h.lat).includes(q)) || String(h.en).toLowerCase().includes(qq));
    const total = list.length, fresh = list.filter(h => h._new).length;
    const known = new Set(POS_ORDER.map(p => p[0]));
    const groups = POS_ORDER.map(([pos, name]) => [name, list.filter(h => (known.has(h.pos) ? h.pos : 'other') === pos).sort(collate)]).filter(g => g[1].length);
    const lvName = LC.LEVEL[level].name;
    const emptyNew = onlyNew && !q && !total
      ? `<p>There are no new words at ${esc(lvName)}: it uses the same word list as ${esc(LC.LEVEL[LC.ALL_LEVELS[lvI(level) - 1].id].name)}. Choose <b>Everything up to this level</b> to see them all.</p>` : '';
    return `<section class="panel rf-words">
      <div class="rf-wtop">
        <h2>${onlyNew ? 'New words at ' : 'Words for '}${esc(lvName)}</h2>
        <input id="wq" class="rf-search" type="search" placeholder="Find a word (${esc(o.lang)} or English)" value="${esc(query)}" aria-label="Find a word" spellcheck="false" autocapitalize="off">
      </div>
      <p class="muted small rf-count"${emptyNew ? ' hidden' : ''}>${total} word${total === 1 ? '' : 's'}${!onlyNew && fresh ? `, of which ${fresh} ${fresh === 1 ? 'is' : 'are'} new at this level (marked ${NEW})` : ''}. ${S.wordsTip ? esc(S.wordsTip(level)) : ''} Tap a word to see all its forms in the Word Lookup.</p>
      ${emptyNew}${!total && !emptyNew ? `<p>No words match “${esc(query)}”.</p>` : ''}
      <nav class="rf-jump">${groups.map(([name, l]) => `<a href="#w-${name.replace(/\W+/g, '')}">${esc(name)} <small>${l.length}</small></a>`).join('')}</nav>
      ${groups.map(([name, l]) => `<h3 class="rf-pos" id="w-${name.replace(/\W+/g, '')}">${esc(name)} <small>${l.length}</small></h3>
        <table class="rf-vocab"><thead><tr><th>${esc(o.lang)}</th><th>English</th><th class="rf-cls">Type</th><th class="rf-lvl">First met</th></tr></thead><tbody>
        ${l.map(h => `<tr${h._new && !onlyNew ? ' class="rf-isnew"' : ''}><td class="lat"><a href="../lookup/?q=${encodeURIComponent(h.lat.replace(/[?;]/g, ''))}">${esc(show(S.dictFor ? S.dictFor(h, level) : h.dict))}</a>${h._new && !onlyNew ? ' ' + NEW : ''}</td><td>${esc(h.en)}</td><td class="rf-cls">${esc(h.cls)}</td><td class="rf-lvl">${esc(h.level || '')}</td></tr>`).join('')}
        </tbody></table>`).join('')}
    </section>`;
  }

  /* ---------- TABLES ---------- */
  const HW = new Map();
  E.headwords.forEach(h => { if (!h.beyond && !HW.has(h.lat)) HW.set(h.lat, h); });
  const hw = lat => HW.get(lat);
  const tableOf = (h, re) => (h ? E.table(h) : []).find(s => (re instanceof RegExp ? re.test(s.title) : s.title === re));
  /* stem: 'first' cuts the stem from the "I" form (amo → am-, moneo → mon-, audio → aud-), the way pupils
     learn it before they meet principal parts; otherwise the Word Lookup's stems are used */
  const firstStem = h => h && h.pos === 'verb' && /conjugation/.test(h.cls) ? h.lat.slice(0, /^(2nd|4th|mixed)/.test(h.cls) ? -2 : -1) : '';
  function coloured(h, f, how) {
    if (!f) return '<span class="rf-none">–</span>';
    return String(f).split(' / ').map(x => {
      const fs = how === 'first' && firstStem(h);
      const s = fs && x.startsWith(fs) && x.length > fs.length ? [fs, x.slice(fs.length), ''] : h && E.split && E.split(h, x);
      return s ? `<span class="lk-st">${esc(show(s[0]))}</span><span class="lk-end">${esc(show(s[1]))}</span>${s[2] ? `<span class="lk-aux">${esc(show(s[2]))}</span>` : ''}` : esc(show(x));
    }).join(' / ');
  }
  /* cols: [{ head, sub, isNew }]; groups: [{ label, rows: [[rowLabel, [html cells]]] }] */
  function grid(cols, groups) {
    const head = `<thead><tr><th></th>${cols.map(c => `<th class="${c.isNew ? 'rf-newcol' : ''}"><span class="lat">${c.head}</span>${c.sub ? `<small>${c.sub}</small>` : ''}${c.isNew ? ' ' + NEW : ''}</th>`).join('')}</tr></thead>`;
    const body = groups.map(g => (g.label ? `<tr class="rf-grp"><th colspan="${cols.length + 1}">${esc(g.label)}</th></tr>` : '') +
      g.rows.map(([lab, cells]) => `<tr><th>${esc(lab)}</th>${cells.map((c, i) => `<td class="lat${cols[i] && cols[i].isNew ? ' rf-newcol' : ''}">${c}</td>`).join('')}</tr>`).join('')).join('');
    return `<div class="lk-scroll"><table class="rf-grid">${head}<tbody>${body}</tbody></table></div>`;
  }
  const PERSON = GREEK ? { '1st sg.': '1st sg. (I)', '2nd sg.': '2nd sg. (you)', '3rd sg.': '3rd sg. (he, she, it)', '1st pl.': '1st pl. (we)', '2nd pl.': '2nd pl. (you)', '3rd pl.': '3rd pl. (they)' }
    : { '1st sg.': '1st sg. (I)', '2nd sg.': '2nd sg. (you)', '3rd sg.': '3rd sg. (he, she, it)', '1st pl.': '1st pl. (we)', '2nd pl.': '2nd pl. (you)', '3rd pl.': '3rd pl. (they)' };
  const subOf = h => {
    if (!h) return '';
    const parts = String(h.dict).split(/,\s*/);
    return esc(show(parts.slice(1).join(', ')));
  };
  const BUILD = {
    nouns(t) {
      const ws = t.words.filter(w => typeof w === 'string' || upTo(w[1])).map(w => typeof w === 'string' ? w : w[0]).map(hw).filter(Boolean);
      const tabs = ws.map(h => tableOf(h, 'All the forms'));
      const base = tabs.find(Boolean); if (!base) return '';
      const keep = (t.cases || base.rows).filter(r => base.rows.includes(r));
      const groups = base.cols.map((num, j) => ({ label: num, rows: keep.map(r => [r, ws.map((h, k) => { const s = tabs[k]; const i = s ? s.rows.indexOf(r) : -1; return i < 0 ? '–' : coloured(h, s.cells[i][j]); })]) }));
      const fromOf = lat => { const w = t.words.find(x => (typeof x === 'string' ? x : x[0]) === lat); return typeof w === 'string' ? t.from : w[1]; };
      return grid(ws.map(h => ({ head: esc(show(h.lat)), sub: esc(show(h.en.split(/[,;]/)[0])) + (h.dict.match(/\b([mfn])\.?$/) ? ' · ' + h.dict.match(/\b([mfn])\.?$/)[1] + '.' : ''), isNew: fromOf(h.lat) !== t.from && isNew(fromOf(h.lat)) })), groups);
    },
    adj(t) {
      const h = hw(t.word); if (!h) return '';
      const secs = E.table(h).filter(s => s.cols && /^(Singular|Plural)$/.test(s.title));
      if (!secs.length) return '';
      const keep = t.cases ? secs[0].rows.filter(r => t.cases.includes(r)) : secs[0].rows;
      return grid(secs[0].cols.map(c => ({ head: esc(c) })), secs.map(s => ({ label: s.title, rows: keep.map(r => { const i = s.rows.indexOf(r); return [r, s.cols.map((c, j) => i < 0 ? '–' : coloured(h, s.cells[i][j]))]; }) })));
    },
    verbs(t) {
      const ws = t.words.map(hw).filter(Boolean), tabs = ws.map(h => tableOf(h, t.sec instanceof RegExp ? t.sec : new RegExp('^' + t.sec + '$')));
      const base = tabs.find(Boolean); if (!base) return '';
      const j0 = tabs.map(s => s ? s.cols.indexOf(t.tense) : -1);
      return grid(ws.map(h => ({ head: esc(show(h.lat)), sub: esc(show(h.en.replace(/^I /, '').split(/[,;]/)[0])) })), [{ rows: base.rows.map((r, i) => [PERSON[r] || r, ws.map((h, k) => tabs[k] && j0[k] >= 0 ? coloured(h, tabs[k].cells[i][j0[k]], t.stem) : '–')]) }]);
    },
    tenses(t) {
      const h = hw(t.word), s = tableOf(h, new RegExp('^' + t.sec + '$')); if (!s) return '';
      const cols = t.cols.filter(c => upTo(c[1]) && s.cols.includes(c[0]));
      return grid(cols.map(c => ({ head: esc(c[0]), isNew: c[1] !== t.from && isNew(c[1]) })), [{ rows: s.rows.map((r, i) => [PERSON[r] || r, cols.map(c => coloured(h, s.cells[i][s.cols.indexOf(c[0])]))]) }]);
    },
    items(t) {
      const ws = t.words.map(hw).filter(Boolean);
      const rows = t.rows.filter(r => upTo(r[2] || t.from));
      return grid(ws.map(h => ({ head: esc(show(h.lat)), sub: esc(show(h.en.replace(/^I /, '').split(/[,;]/)[0])) })), [{ rows: rows.map(([lab, re, from]) => [lab + (from && from !== t.from && isNew(from) ? ' ★' : ''), ws.map(h => {
        const s = tableOf(h, t.sec); const f = s && s.items ? s.items.filter(it => re.test(it[1])).map(it => it[0]) : [];
        return f.length ? coloured(h, f.join(' / '), t.stem) : '–';
      })]) }]);
    },
    compare(t) {
      const ws = t.words.filter(w => typeof w === 'string' || upTo(w[1])).map(w => typeof w === 'string' ? w : w[0]).map(hw).filter(Boolean);
      return grid([{ head: 'Comparative', sub: 'more …, …er' }, { head: 'Superlative', sub: 'most …, very …, …est' }], [{ rows: ws.map(h => {
        const s = tableOf(h, 'Comparison'), get = re => { const it = s && s.items && s.items.find(x => re.test(x[1])); return it ? coloured(null, it[0]) : '–'; };
        return [`${show(h.lat)} (${h.en.split(/[,;]/)[0]})`, [get(/^comparative/), get(/^superlative/)]];
      }) }]).replace('<th></th>', '<th>Adjective</th>');
    },
    pron(t) {
      const CASES = ['nominative', 'accusative', 'genitive', 'dative', 'ablative'];
      const cols = t.cols.map(([label, lats]) => {
        const cell = {};
        lats.map(hw).filter(Boolean).forEach(h => (tableOf(h, 'All the forms') || { items: [] }).items.forEach(([f, lab]) => {
          if (/cum$/.test(f)) return;
          const m = lab.match(/^([a-z]+(?:(?:, | or )[a-z]+)*) (singular|plural)/); if (!m) return;
          m[1].split(/, | or /).forEach(c => { const k = c + '|' + m[2]; (cell[k] = cell[k] || { h, f: [] }).f.push(f); });
        }));
        return { label, cell };
      });
      const groups = ['singular', 'plural'].map(n => ({ label: n === 'singular' ? 'Singular' : 'Plural', rows: CASES.filter(c => cols.some(x => x.cell[c + '|' + n])).map(c => [c.charAt(0).toUpperCase() + c.slice(1), cols.map(x => { const v = x.cell[c + '|' + n]; return v ? coloured(null, v.f.join(' / ')) : '–'; })]) }));
      return grid(cols.map(c => ({ head: esc(c.label) })), groups);
    },
    preps() {
      const t = tierOfLevel(level);
      const ps = E.headwords.filter(h => !h.beyond && h.pos === 'preposition' && h.tier <= t);
      const CASES = GREEK ? ['accusative', 'genitive', 'dative'] : ['accusative', 'ablative'];
      return `<div class="rf-preps">${CASES.map(c => {
        const l = ps.filter(h => new RegExp(c).test(h.cls)).sort(collate);
        if (!l.length) return '';
        return `<div class="rf-prepcol"><h4>+ ${c}</h4><table class="rf-vocab"><tbody>${l.map(h => `<tr${isNew(firstLevelOfTier(h.tier)) ? ' class="rf-isnew"' : ''}><td class="lat">${esc(show(h.lat))}</td><td>${esc(h.en)}</td></tr>`).join('')}</tbody></table></div>`;
      }).join('')}</div>`;
    }
  };
  function tablesHTML() {
    let list = S.tables.filter(t => upTo(t.from, t.to));
    const hasNew = t => isNew(t.from) || (t.cols || t.rows || t.words || []).some(c => Array.isArray(c) && isNew(c[c.length - 1]));
    if (onlyNew) list = list.filter(hasNew);
    const groups = [...new Set(list.map(t => t.group))];
    const lvName = LC.LEVEL[level].name;
    return `<section class="panel rf-tables">
      <h2>${onlyNew ? 'New tables at ' : 'Tables for '}${esc(lvName)}</h2>
      <p class="muted small rf-key"><span class="lk-st">stem</span> + <span class="lk-end">ending</span>. A form with no colours is irregular. ${NEW} marks what is new at this level${list.some(t => t.kind === 'items') ? '; ★ marks a new row' : ''}.</p>
      ${!list.length ? `<p>Nothing new to learn in the tables at ${esc(lvName)}. Choose <b>Everything up to this level</b> to see them all.</p>` : ''}
      <nav class="rf-jump">${list.map(t => `<a href="#t-${t.id}">${esc(t.short || t.title)}</a>`).join('')}</nav>
      ${groups.map(g => `<h3 class="rf-pos">${esc(g)}</h3>` + list.filter(t => t.group === g).map(t => `<div class="rf-table${isNew(t.from) ? ' rf-tnew' : ''}" id="t-${t.id}">
          <h4>${esc(t.title)}${isNew(t.from) ? ' ' + NEW : ''}</h4>${t.note ? `<p class="rf-note">${html(t.note)}</p>` : ''}${BUILD[t.kind](t)}</div>`).join('')).join('')}
    </section>`;
  }

  /* ---------- GRAMMAR ---------- */
  function grammarHTML() {
    const skip = S.skipGroups || [];
    let list = LC.TOPICS.filter(t => !t.extra && !skip.includes(t.id) && S.notes[t.id] && upTo(t.from) && (t.from !== 'gcse' || level === 'gcse'));
    if (onlyNew) list = list.filter(t => isNew(t.from));
    const groupOf = t => (S.groupOf && S.groupOf[t.id]) || t.group;
    const groups = [...new Set(list.map(groupOf))];
    const lvName = LC.LEVEL[level].name;
    const tableFor = id => (S.see[id] || []).map(x => S.tables.find(t => t.id === x)).filter(t => t && upTo(t.from, t.to));
    return `<section class="panel rf-grammar">
      <h2>${onlyNew ? 'New grammar at ' : 'Grammar for '}${esc(lvName)}</h2>
      <p class="muted small">Every grammar point at this level, in a sentence or two. These are the same grammar points you can choose in the games.</p>
      ${!list.length ? `<p>No new grammar points at ${esc(lvName)}.</p>` : ''}
      ${groups.map(g => `<h3 class="rf-pos">${esc(g)}</h3><div class="rf-points">` + list.filter(t => groupOf(t) === g).map(t => {
        const tb = tableFor(t.id);
        return `<article class="rf-point${isNew(t.from) ? ' rf-tnew' : ''}">
          <h4>${esc(t.label)}${isNew(t.from) ? ' ' + NEW : t.from !== level ? ` <span class="rf-from">from ${esc(LC.LEVEL[t.from].name)}</span>` : ''}</h4>
          <p>${html(S.notes[t.id])}</p>
          ${tb.length ? `<p class="rf-see">${tb.map(x => `<a href="#t-${x.id}" data-table="${x.id}">See the table: ${esc(x.short || x.title)} →</a>`).join(' ')}</p>` : ''}
        </article>`;
      }).join('') + '</div>').join('')}
    </section>`;
  }

  /* ---------- render ---------- */
  function render(keepFocus) {
    renderHead(); syncUrl();
    const out = $('out');
    out.innerHTML = tab === 'words' ? wordsHTML() : tab === 'tables' ? tablesHTML() : grammarHTML();
    document.body.dataset.rfTab = tab;
    const wq = $('wq');
    if (wq) {
      wq.addEventListener('input', () => { query = wq.value; const pos = wq.selectionStart; render(true); const n = $('wq'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} });
    }
  }
  /* a "See the table" link on the Grammar tab opens the Tables tab at that table */
  $('out').addEventListener('click', e => {
    const a = e.target.closest('[data-table]'); if (!a) return;
    e.preventDefault(); tab = 'tables'; onlyNew = false; render();
    const el = document.getElementById('t-' + a.dataset.table); if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('rf-flash'); setTimeout(() => el.classList.remove('rf-flash'), 1600); }
  });
  render();
};
})(window);
