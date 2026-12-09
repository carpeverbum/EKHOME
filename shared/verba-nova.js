/* =====================================================================
   VERBA NOVA (teacher only): add words that are not on the syllabus, so that
   pupils can find them in the Word Lookup, marked "Beyond the syllabus".
   Shared by verba-nova/ (Latin) and greek/verba-nova/ (Greek).

   This is a static website, so there is nowhere for the page to save words
   for everyone. New words are kept on the teacher's own device first (and
   show in the Word Lookup on that device straight away). To give them to
   pupils, the page makes the text of shared/extra-words.js (or
   greek/shared/extra-words.js): copy it, open that file on GitHub, paste it
   over the old text and commit.
   VerbaNova({ engine, lang, published, file, github, posList, examples, setupInput })
   ===================================================================== */
(function (root) {
'use strict';
root.VerbaNova = function (o) {
  const E = o.engine, UI = root.UI, esc = UI.esc0 || UI.esc, $ = id => document.getElementById(id), app = $('app');
  const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
  UI.topbar(o.title, o.sub);
  if (!isTeacher()) {
    app.innerHTML = `<section class="panel"><h2>${esc(o.rank)} only</h2><p>This page is for teachers. Please open the teacher section on the homepage and enter the teacher password first.</p><p><a class="btn" href="../#teacher">Go to the teacher section</a></p></section>`;
    return;
  }
  const KEY = E.EXTRA_KEY, GONE = KEY + '-removed';
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const same = (a, b) => a.pos === b.pos && E.key(a.dict) === E.key(b.dict);
  /* drafts that are now in the published file are done with */
  let drafts = load(KEY).filter(d => !o.published.some(p => same(p, d))); save(KEY, drafts);
  let gone = load(GONE).filter(g => o.published.some(p => same(p, g))); save(GONE, gone);

  app.innerHTML = `<section class="panel"><h2>Add a word beyond the syllabus</h2>
      <p>Pupils will find it in the <a href="../lookup/">Word Lookup</a>, on a different background and marked <b>Beyond the syllabus</b>. Give the word as it appears in a dictionary: its forms are worked out for you.</p>
      <form id="f" class="vn-form" autocomplete="off">
        <label>Part of speech<select id="pos">${o.posList.map(p => `<option value="${p}">${p}</option>`).join('')}</select></label>
        <label class="vn-wide">Dictionary form<input id="dict" class="typein lat" spellcheck="false" autocapitalize="off"></label>
        <div id="kbd" class="vn-wide"></div>
        <p class="muted small vn-wide" id="fmt"></p>
        <label class="vn-wide">Meaning<input id="en" spellcheck="true" placeholder="e.g. star"></label>
        <label class="vn-wide">Note for pupils (optional)<input id="note" placeholder="e.g. as in the carol ‘O come, all ye faithful’"></label>
        <div class="vn-wide row"><button class="btn primary big" id="add">Add the word</button></div>
      </form>
      <div id="msg" aria-live="polite"></div></section>
    <section class="panel"><h2>Your words</h2><div id="list"></div></section>
    <section class="panel"><h2>Give the words to pupils</h2>
      <p>New words show in the Word Lookup <b>on this device</b> straight away. To give them to every pupil, put them on the website:</p>
      <ol><li>Press <b>Copy for the website</b>.</li>
        <li>Press <b>Open the file on GitHub</b> (you need to be signed in to GitHub).</li>
        <li>Select all the text in the file, paste over it, and press <b>Commit changes</b>.</li></ol>
      <p>The words reach pupils a few minutes later. Words already on the website are kept: the copy always has the whole list.</p>
      <div class="row"><button class="btn primary" id="copy">Copy for the website</button><a class="btn" href="${o.github}" target="_blank" rel="noopener">Open the file on GitHub</a><button class="btn" id="dl">Download the file instead</button></div>
      <div id="cmsg" class="small" aria-live="polite"></div></section>`;
  if (o.setupInput) o.setupInput($('dict'), $('kbd'));
  const fmt = () => { $('fmt').innerHTML = 'For example: ' + (o.examples[$('pos').value] || o.examples.other).map(x => `<span class="lat">${esc(x)}</span>`).join(' · '); };
  $('pos').onchange = fmt; fmt();

  function fileText() {
    const list = o.published.filter(p => !gone.some(g => same(g, p))).concat(drafts).map(({ pos, dict, en, note }) => note ? { pos, dict, en, note } : { pos, dict, en });
    const head = (o.fileHead || '').trim();
    return `${head}\n${o.varName} = [\n${list.map(x => '  ' + JSON.stringify(x)).join(',\n')}\n];\n`;
  }
  function row(x, kind) {
    return `<tr><td class="lat">${esc(x.dict)}</td><td>${esc(x.pos)}</td><td>${esc(x.en)}${x.note ? `<br><small class="muted">${esc(x.note)}</small>` : ''}</td><td>${kind}</td>
      <td><a class="btn small" href="../lookup/?q=${encodeURIComponent(String(x.dict).split(',')[0].replace(/[;?]/g, '').trim())}" target="_blank" rel="noopener">Look up</a> <button class="btn small" data-rm="${esc(JSON.stringify({ pos: x.pos, dict: x.dict }))}">${kind === 'removed (not yet published)' ? 'Keep' : 'Remove'}</button></td></tr>`;
  }
  function list() {
    const rows = o.published.map(p => row(p, gone.some(g => same(g, p)) ? 'removed (not yet published)' : 'on the website')).concat(drafts.map(d => row(d, 'this device only: not yet published')));
    $('list').innerHTML = rows.length ? `<div class="lk-scroll"><table class="lk-list vn-list"><thead><tr><th>Word</th><th>Part of speech</th><th>Meaning</th><th>Where</th><th></th></tr></thead><tbody>${rows.join('')}</tbody></table></div>` : '<p class="muted">No words added yet.</p>';
  }
  $('list').addEventListener('click', e => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    const x = JSON.parse(b.dataset.rm);
    if (drafts.some(d => same(d, x))) { drafts = drafts.filter(d => !same(d, x)); save(KEY, drafts); }
    else if (gone.some(g => same(g, x))) { gone = gone.filter(g => !same(g, x)); save(GONE, gone); }
    else { gone.push(x); save(GONE, gone); }
    list();
  });
  $('f').onsubmit = e => {
    e.preventDefault();
    const x = { pos: $('pos').value, dict: $('dict').value.trim(), en: $('en').value.trim() };
    if ($('note').value.trim()) x.note = $('note').value.trim();
    let h;
    try { h = E.extraHead(x); } catch (er) { $('msg').innerHTML = `<p class="bad">${esc(er.message)}</p>`; return; }
    if (drafts.concat(o.published).some(d => same(d, x))) { $('msg').innerHTML = '<p class="bad">That word is already on your list.</p>'; return; }
    /* is it on the syllabus already? */
    const first = String(x.dict).split(',')[0].trim(), on = E.lookup(first).words[0];
    const already = on && on.hits.filter(k => !k.h.beyond);
    drafts.push(x); save(KEY, drafts); list();
    const sample = (h.forms || []).slice(0, 8).map(f => `<li><span class="lat">${esc(f.f)}</span>: ${esc(f.p)}</li>`).join('');
    $('msg').innerHTML = `<div class="vn-ok"><p><b>Added:</b> <span class="lat">${esc(h.dict)}</span>, ${esc(h.cls)}, “${esc(h.en)}”.</p>
      ${already && already.length ? `<p class="bad">Note: <span class="lat">${esc(first)}</span> is already on the syllabus lists (${esc(already.map(k => k.h.dict + ', ' + k.h.level).join('; '))}). Pupils will see both.</p>` : ''}
      ${sample ? `<p>Some of its forms (check that they look right):</p><ul>${sample}</ul>` : ''}</div>`;
    ['dict', 'en', 'note'].forEach(id => { $(id).value = ''; }); $('dict').focus();
  };
  $('copy').onclick = async () => {
    const t = fileText();
    try { await navigator.clipboard.writeText(t); $('cmsg').innerHTML = '<p class="good">Copied. Now open the file on GitHub and paste over all of its text.</p>'; }
    catch (e) { $('cmsg').innerHTML = `<p>Your browser would not copy it: select this text and copy it yourself.</p><textarea rows="10" style="width:100%">${esc(t)}</textarea>`; }
  };
  $('dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([fileText()], { type: 'text/javascript' })); a.download = 'extra-words.js'; a.click(); $('cmsg').innerHTML = `<p>Upload <b>extra-words.js</b> to the <b>${esc(o.file.replace(/\/[^/]+$/, ''))}</b> folder on GitHub, replacing the old one.</p>`; };
  list();
  if (E.EXTRA_ERRORS && E.EXTRA_ERRORS.length) $('msg').innerHTML = `<p class="bad">Some words could not be read: ${E.EXTRA_ERRORS.map(([x, m]) => esc(x.dict) + ' (' + esc(m) + ')').join('; ')}</p>`;
};
})(window);
