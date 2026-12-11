/* =====================================================================
   SENTENCE COLOURER: a translation scaffold. Type or paste a sentence (or
   ask for one), pick a colour and tap each word to colour it by its job
   (subject, verb, object) or by its case. "Check" says whether each colour
   could be right; "Show me" colours the words that can only be one thing
   and marks the ones that could be more than one. "Look up" shows every
   way a word could be parsed. Then write the translation underneath, with
   the colours to guide you.

   The checking uses the Word Lookup (shared/lookup-latin.js or
   greek/shared/lookup-greek.js), so it knows every word on the site's
   lists. It can only say whether a colour is POSSIBLE for a word: a word
   such as puellae could be genitive, dative or nominative plural, and only
   the rest of the sentence decides. For a sentence the site made up, it
   also knows each word's job, so "Show me" can colour everything.
   Names and words that are not on the lists are shown with a "?".

   Used by sentence-colourer/ (Latin) and greek/sentence-colourer/ (Greek).
   SentenceColourer({ engine, lang, langCode, title, sub, examples, setupInput })
   ===================================================================== */
(function (root) {
'use strict';
root.SentenceColourer = function (o) {
  const E = o.engine, UI = root.UI, LC = root.LC, GREEK = o.lang === 'el';
  const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const escF = UI.esc || esc0, esc = UI.esc0 || UI.esc || esc0;
  const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
  UI.topbar(o.title, o.sub);

  /* ---------------- the colours ---------------- */
  const CASES = GREEK ? ['nom', 'voc', 'acc', 'gen', 'dat'] : ['nom', 'voc', 'acc', 'gen', 'dat', 'abl'];
  const CASE_NAME = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
  const COL = {
    subj: { name: 'Subject', tag: 'subject' }, verb: { name: 'Verb', tag: 'verb' }, obj: { name: 'Object', tag: 'object' }, other: { name: 'Something else', tag: '' },
    nom: { name: 'Nominative', tag: 'nom.' }, voc: { name: 'Vocative', tag: 'voc.' }, acc: { name: 'Accusative', tag: 'acc.' }, gen: { name: 'Genitive', tag: 'gen.' },
    dat: { name: 'Dative', tag: 'dat.' }, abl: { name: 'Ablative', tag: 'abl.' }, prep: { name: 'Preposition', tag: 'prep.' }
  };
  const MODES = {
    job: { name: 'Subject, verb, object', cols: ['subj', 'verb', 'obj', 'other'],
      order: 'In English, put the subject first, then the verb, then the object: “The girl (subject) loves (verb) the boy (object).”' },
    case: { name: 'Cases', cols: CASES.concat(['verb', 'prep', 'other']),
      order: `Translate the nominative as the subject and the accusative as the object. The genitive is “of …”, the dative “to …” or “for …”${GREEK ? '' : ' and the ablative “by …”, “with …” or “from …”'}.` }
  };
  const MEANS = { subj: 'the subject (nominative)', obj: 'the object (accusative)', verb: 'a verb', prep: 'a preposition', nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };

  /* ---------------- what a word could be ---------------- */
  const PUNCT = /^([“‘"(\[]*)(.*?)([.,;:!?·;’”")\]]*)$/;
  function analyse(text) {
    const w = E.lookup(text).words[0];
    /* set phrases (οἱ μέν …, οἱ δέ …) are left out: they are not one word's job */
    const hits = (w ? w.hits.concat(w.enclitic ? w.enclitic.hits : []) : []).filter(x => !/…/.test(x.h.dict));
    const a = { cases: new Set(), verb: false, prep: false, other: false, known: hits.length > 0, hits };
    hits.forEach(hit => {
      const pos = hit.h.pos;
      if (pos === 'preposition') { a.prep = true; return; }
      if (!hit.parses.length || /^(adverb|conjunction|interjection|particle|question word|enclitic|other|phrase)$/.test(pos)) { a.other = true; }
      hit.parses.forEach(p => {
        const cs = CASES.filter(c => new RegExp('\\b' + CASE_NAME[c] + '\\b').test(p.p));
        cs.forEach(c => a.cases.add(c));
        if (!cs.length && /person|infinitive|imperative/.test(p.p)) a.verb = true;
        if (!cs.length && !/person|infinitive|imperative/.test(p.p) && pos !== 'pronoun' && pos !== 'article') a.other = true;
      });
    });
    return a;
  }
  /* the colours a word could take, in a mode */
  function possible(x, mode, narrow) {
    const a = narrow && x.n ? Object.assign({}, x.a, { cases: x.n }) : x.a, out = [];
    if (mode === 'job') {
      if (a.cases.has('nom')) out.push('subj');
      if (a.verb) out.push('verb');
      if (a.cases.has('acc') && !x.afterPrep) out.push('obj');
      return out;
    }
    CASES.forEach(c => { if (a.cases.has(c)) out.push(c); });
    if (a.verb) out.push('verb');
    if (a.prep) out.push('prep');
    if (a.other) out.push('other');
    return out;
  }
  function fits(x, c, mode) {
    if (c === 'other') return mode === 'job' || x.a.other || (!x.a.cases.size && !x.a.verb && !x.a.prep);
    return possible(x, mode).includes(c);
  }
  /* how the lookup parses a word, for the notes */
  function parsesOf(x) {
    return x.a.hits.map(hit => `<b class="lat">${escF(hit.h.dict)}</b> (${esc(hit.h.en)})${hit.parses.length ? ': ' + esc(orList([...new Set(hit.parses.map(p => p.p))])) : ''}`);
  }

  /* ---------------- the page ---------------- */
  const S = { mode: 'job', tool: 'subj', words: [], sentence: null };
  try { const m = localStorage.getItem('sc-mode'); if (MODES[m]) S.mode = m; } catch (e) {}
  S.tool = MODES[S.mode].cols[0];
  const saved = (UI.getCfg && UI.getCfg().level) || '';
  const levels = LC.levelsFor(saved);
  let level = levels.some(l => l.id === saved) ? saved : levels[0].id;

  const app = document.getElementById('app');
  app.innerHTML = `<section class="panel sc">
      <form class="sc-form" autocomplete="off">
        <input type="text" class="typein sc-q" enterkeyhint="go" spellcheck="false" autocapitalize="off" aria-label="Type or paste a sentence">
        <button class="btn primary">Colour it</button>
        <button type="button" class="btn" data-a="new">Give me a sentence</button>
      </form>
      <div class="hx-kbd"></div>
      <p class="hx-msg" aria-live="polite"></p>
      <div class="chips sc-mode" role="group" aria-label="Colour by">${Object.entries(MODES).map(([k, m]) => `<button type="button" class="chip" data-m="${k}" aria-pressed="${k === S.mode}">Colour by: ${m.name}</button>`).join('')}</div>
      <div class="sc-pal" role="toolbar" aria-label="Colours"></div>
      <div class="sc-sent" aria-live="polite"></div>
      <div class="sc-tools row">
        <button type="button" class="btn primary" data-a="check">Check</button>
        <button type="button" class="btn" data-a="show">Show me</button>
        <button type="button" class="btn" data-a="clear">Clear the colours</button>
      </div>
      <div class="sc-info" aria-live="polite"></div>
      <div class="sc-tr">
        <div class="label">Your translation</div>
        <p class="sc-order"></p>
        <textarea class="sc-en" rows="2" lang="en-GB" placeholder="Write your English here"></textarea>
        <div class="row"><button type="button" class="btn sm" data-a="ans" hidden>Show the translation</button></div>
        <p class="sc-ans" hidden></p>
      </div>
      <div class="hx-foot">
        <span class="hx-try"></span>
        <label class="hx-lv">Level for “Give me a sentence” <select>${levels.map(l => `<option value="${l.id}"${l.id === level ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      </div>
    </section>
    <section class="panel"><h2>How to use it</h2>
      <p>Pick a colour, then tap every word that has that job. Tap a word again to take its colour off. Then press <b>Check</b>.</p>
      <p>A tick means the colour <i>could</i> be right: some endings can be more than one thing (such as <span class="lat">${GREEK ? escF('τὰ δῶρα') : 'puellae'}</span>), and only the rest of the sentence can tell you which. Use <b>🔍 Look up</b> to see every possibility for a word.</p>
      <p class="muted small">It knows every word on the site's word lists. Names and other words it does not know get a “?”.</p>
    </section>`;
  const $ = s => app.querySelector(s);
  const q = $('.sc-q'), msg = $('.hx-msg'), pal = $('.sc-pal'), sent = $('.sc-sent'), info = $('.sc-info'), lvSel = $('.hx-lv select');
  q.placeholder = o.placeholder || 'Type or paste a sentence';
  q.lang = o.langCode || ''; q.classList.add('lat');
  if (o.setupInput) o.setupInput(q, $('.hx-kbd'));
  $('.hx-try').innerHTML = (o.examples || []).length ? `Try: ${o.examples.map((x, i) => `<button type="button" class="hx-ex lat" data-i="${i}">${escF(x.split(' ').slice(0, 2).join(' '))}…</button>`).join(' ')}` : '';
  $('.hx-try').addEventListener('click', e => { const b = e.target.closest('.hx-ex'); if (b) { q.value = o.examples[+b.dataset.i]; load(q.value); } });
  lvSel.addEventListener('change', () => { level = lvSel.value; });

  function drawPalette() {
    pal.innerHTML = MODES[S.mode].cols.map(c => `<button type="button" class="k-${c}" data-c="${c}" aria-pressed="${S.tool === c}">${esc(COL[c].name)}</button>`).join('') +
      `<button type="button" class="sc-rub" data-c="rub" aria-pressed="${S.tool === 'rub'}">Rub out</button><button type="button" class="sc-look" data-c="look" aria-pressed="${S.tool === 'look'}">🔍 Look up</button>`;
    $('.sc-order').textContent = MODES[S.mode].order;
  }
  function drawWords() {
    if (!S.words.length) { sent.innerHTML = '<p class="muted" style="color:#7d6a4a">Type a sentence above, or press “Give me a sentence”.</p>'; return; }
    sent.innerHTML = S.words.map((x, i) => `${x.pre ? `<span class="sc-punct">${esc(x.pre)}</span>` : ''}<button type="button" class="sc-w${x.c ? ' on k-' + x.c : ''}${x.res ? ' ' + x.res : ''}" data-i="${i}" lang="${o.langCode}">${escF(x.t)}<span class="sc-tag">${x.c ? esc(COL[x.c].tag) : x.res === 'maybe' ? '?' : ''}</span></button>${x.post ? `<span class="sc-punct">${esc(x.post)}</span>` : ''}`).join('');
  }
  /* a sentence: from the box, or one the site made (with each chunk's job) */
  function load(text, made) {
    text = String(text || '').trim();
    info.innerHTML = ''; msg.innerHTML = '';
    $('.sc-en').value = '';
    $('.sc-ans').hidden = true; $('[data-a=ans]').hidden = !made;
    S.sentence = made || null;
    S.words = [];
    if (!text) { drawWords(); return; }
    const roles = [];
    if (made && made.chunks) made.chunks.forEach(ch => String(ch.lat).split(/\s+/).filter(Boolean).forEach(() => roles.push(ch.role)));
    text.split(/\s+/).forEach((tok, i) => {
      const m = PUNCT.exec(tok); const t = m[2]; if (!t) return;
      S.words.push({ t, pre: m[1], post: m[3], c: null, res: '', role: roles.length === text.split(/\s+/).length ? roles[i] : null, a: analyse(t) });
    });
    S.words.forEach((x, i) => { const p = S.words[i - 1]; x.afterPrep = !!(p && p.a.prep && !p.a.cases.size && !p.a.verb); });
    const unknown = S.words.filter(x => !x.a.known).map(x => x.t);
    if (unknown.length) msg.innerHTML = `I do not know ${orList(unknown.map(t => `<span class="lat">${escF(t)}</span>`))}: ${unknown.length > 1 ? 'they are' : 'it is'} not on the word lists (perhaps a name). Colour ${unknown.length > 1 ? 'them' : 'it'} yourself.`;
    drawWords();
  }
  function setMode(m) {
    S.mode = m; S.tool = MODES[m].cols[0];
    try { localStorage.setItem('sc-mode', m); } catch (e) {}
    $('.sc-mode').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.m === m));
    S.words.forEach(x => { x.c = null; x.res = ''; });
    info.innerHTML = '';
    drawPalette(); drawWords();
  }
  function lookUp(x) {
    info.innerHTML = `<div class="sc-note"><b class="lat">${escF(x.t)}</b>${x.a.known ? `<ul>${parsesOf(x).map(l => `<li>${l}</li>`).join('')}</ul>` : ': not on the word lists. It may be a name.'}</div>`;
  }
  function check() {
    const done = S.words.filter(x => x.c);
    if (!done.length) { info.innerHTML = '<div class="sc-note">Colour some words first: pick a colour, then tap the words.</div>'; return; }
    const notes = [];
    S.words.forEach(x => {
      if (!x.c) { x.res = ''; return; }
      if (!x.a.known) { x.res = 'unk'; return; }
      if (fits(x, x.c, S.mode)) { x.res = 'ok'; return; }
      x.res = 'no';
      const why = x.afterPrep && x.c === 'obj' && x.a.cases.has('acc') ? `it comes straight after a preposition, so it goes with that, not with the verb` : `it ${x.a.hits.length > 1 ? 'could be' : 'is'} ${esc(orList(possibleNames(x)))}`;
      notes.push(`<li><b class="lat">${escF(x.t)}</b> cannot be ${esc(MEANS[x.c] || COL[x.c].name.toLowerCase())}: ${why}.</li>`);
    });
    const missing = S.mode === 'job' && !S.words.some(x => x.c === 'verb') && S.words.some(x => x.a.verb) ? '<p>Every sentence needs a verb: have you found it?</p>' : '';
    const good = S.words.filter(x => x.res === 'ok').length, judged = done.filter(x => x.a.known).length;
    info.innerHTML = `<div class="sc-note">${notes.length ? `<p>${good} of ${judged} coloured words could be right. Have another look at:</p><ul>${notes.join('')}</ul>` : `<p>All ${done.length} coloured word${done.length > 1 ? 's' : ''} could be right.${S.words.some(x => !x.c) ? ' Some words have no colour yet.' : ''}</p>`}${missing}</div>`;
    drawWords();
  }
  function possibleNames(x) {
    const out = [];
    const a = x.a;
    CASES.forEach(c => { if (a.cases.has(c)) out.push(CASE_NAME[c]); });
    if (a.verb) out.push('a verb');
    if (a.prep) out.push('a preposition');
    if (!out.length) out.push(x.a.hits[0] ? 'a' + (/^[aeiou]/.test(x.a.hits[0].h.pos) ? 'n ' : ' ') + x.a.hits[0].h.pos : 'something else');
    return [...new Set(out)];
  }
  function showMe() {
    const amb = [];
    /* the article and the word after it share a case: τὰ δῶρα, οἱ ναῦται */
    S.words.forEach(x => { x.n = null; });
    if (GREEK) S.words.forEach((x, i) => {
      const nx = S.words[i + 1];
      if (!nx || !x.a.hits.length || !x.a.hits.every(h => h.h.pos === 'article')) return;
      const both = new Set([...x.a.cases].filter(c => nx.a.cases.has(c)));
      if (both.size) { x.n = both; nx.n = both; }
    });
    S.words.forEach(x => {
      x.res = '';
      if (!x.a.known) { x.c = null; x.res = 'unk'; return; }
      const fromRole = { subject: S.mode === 'job' ? 'subj' : 'nom', object: S.mode === 'job' ? 'obj' : 'acc', verb: 'verb', vocative: S.mode === 'job' ? 'other' : 'voc' }[x.role];
      let p = possible(x, S.mode, true);
      if (fromRole && (fromRole === 'other' || p.includes(fromRole))) { x.c = fromRole; return; }
      if (S.mode === 'job' && !p.length) p = ['other'];
      if (p.length === 1) { x.c = p[0]; return; }
      x.c = null; x.res = 'maybe';
      amb.push(`<li><b class="lat">${escF(x.t)}</b> could be ${esc(orList(p.map(c => MEANS[c] || COL[c].name.toLowerCase())))}. Which fits the rest of the sentence?</li>`);
    });
    info.innerHTML = amb.length ? `<div class="sc-note"><p>The words with a dotted outline could be more than one thing:</p><ul>${amb.join('')}</ul><p class="muted small">Use the other words to decide: does a verb need a subject? Is there an adjective that agrees?</p></div>` : '<div class="sc-note">Every word I know is coloured.</div>';
    drawWords();
  }

  pal.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; S.tool = b.dataset.c; drawPalette(); });
  $('.sc-mode').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c && c.dataset.m !== S.mode) setMode(c.dataset.m); });
  sent.addEventListener('click', e => {
    const b = e.target.closest('.sc-w'); if (!b) return;
    const x = S.words[+b.dataset.i];
    if (S.tool === 'look') { lookUp(x); return; }
    x.c = S.tool === 'rub' || x.c === S.tool ? null : S.tool;
    x.res = '';
    drawWords();
    const nb = sent.querySelector(`.sc-w[data-i="${b.dataset.i}"]`); if (nb) nb.focus();
  });
  $('.sc-form').addEventListener('submit', e => { e.preventDefault(); load(q.value); if (matchMedia('(pointer: coarse)').matches) q.blur(); });
  $('.sc-tools').addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'check') check();
    if (b.dataset.a === 'show') showMe();
    if (b.dataset.a === 'clear') { S.words.forEach(x => { x.c = null; x.res = ''; }); info.innerHTML = ''; drawWords(); }
  });
  $('[data-a=new]').addEventListener('click', () => {
    let s = null;
    try { s = LC.sentence({ level, topics: LC.defaultTopics(level), sense: 'serious' }); } catch (e) { s = null; }
    if (!s || !s.latin) { msg.textContent = 'Sorry, I could not make a sentence for this level.'; return; }
    const text = s.greek || s.latin;
    q.value = text; load(text, s);
  });
  $('[data-a=ans]').addEventListener('click', () => { if (!S.sentence) return; const p = $('.sc-ans'); p.hidden = false; p.innerHTML = `<b>Translation:</b> ${esc(S.sentence.english)}`; });

  drawPalette();
  const P = new URLSearchParams(location.search);
  if (P.get('q')) { q.value = P.get('q'); load(q.value); } else $('[data-a=new]').click();
};
})(window);
