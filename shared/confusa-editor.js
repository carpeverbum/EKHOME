/* =====================================================================
   VERBA CONFUSA (teacher only): edit the list of easily confused words
   that the battle game uses (Hannibal ad portas! / Οἱ Πέρσαι).
   Shared by verba-confusa/ (Latin) and greek/verba-confusa/ (Greek).

   Like Verba Nova, this is a static website, so the page publishes the
   list by writing shared/confusa.js (or greek/shared/confusa.js) in the
   GitHub repository through the GitHub API. It uses the SAME GitHub key as
   Verba Nova (kept in this browser's localStorage only), so a teacher who
   has connected Verba Nova on this device is already connected here.
   Without a key: copy the file and paste it over the old one on GitHub.
   Changes not yet published are kept on this device (localStorage).

   ConfusaEditor({ engine, lang, sets, falsi, varSets, varFalsi, file, github, fileHead, latClass, rank, game, verbaNova })
   ===================================================================== */
(function (root) {
'use strict';
const TOKEN_KEY = 'latinGames-githubKey';
root.ConfusaEditor = function (o) {
  const UI = root.UI, esc = UI.esc0 || UI.esc, $ = id => document.getElementById(id), app = $('app');
  const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
  UI.topbar(o.title, o.sub);
  if (!isTeacher()) {
    app.innerHTML = `<section class="panel"><h2>${esc(o.rank)} only</h2><p>This page is for teachers. Please open the teacher section on the homepage and enter the teacher password first.</p>
      <p><a class="btn" href="../#teacher">Go to the teacher section</a></p></section>`;
    return;
  }
  const [, REPO, BRANCH, PATH] = o.github.match(/github\.com\/([^/]+\/[^/]+)\/edit\/([^/]+)\/(.+)$/);
  const API = `https://api.github.com/repos/${REPO}/contents/${PATH}`;
  const OWNER = REPO.split('/')[0];
  const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } };
  const setToken = t => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (e) {} };
  const DRAFT = o.storeKey + '-draft';
  const clean = l => JSON.parse(JSON.stringify(l));
  let published = { sets: clean(o.sets || []), falsi: clean(o.falsi || []) };
  let draft = null; try { draft = JSON.parse(localStorage.getItem(DRAFT) || 'null'); } catch (e) {}
  const now = () => draft || published;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const saveDraft = () => { try { if (draft && !same(draft, published)) localStorage.setItem(DRAFT, JSON.stringify(draft)); else { draft = null; localStorage.removeItem(DRAFT); } } catch (e) {} };
  saveDraft();
  const L = s => `<span class="${o.latClass}">${esc(s)}</span>`;
  let editing = -1, busy = false;

  /* does the game find the word's other forms? */
  let maker = null;
  const mk = () => maker || (maker = root.ConfusaGame.Maker({ engine: o.engine, sets: [], falsi: [], unknownTier: 3, latClass: o.latClass, dictOf: h => h.dict, t: {} }));
  function formsNote(w) {
    try {
      const h = mk().resolve(w);
      if (!h) return '<span class="cfe-no" title="Not on the site’s word lists: the game uses it only as it is written here">only this form</span>';
      const n = (h.forms || []).length;
      return n > 1 ? `<span class="cfe-ok" title="The hard questions use other forms of ${esc(h.dict)}">✓ forms of ${L(h.dict)}</span>` : `<span class="cfe-ok" title="${esc(h.dict)}">✓ ${L(h.dict)}</span>`;
    } catch (e) { return ''; }
  }

  app.innerHTML = `<section class="panel"><h2>Easily confused words <span>for ${esc(o.gameName)}</span></h2>
      <p>Pupils practise these in <a href="${esc(o.game)}" target="_blank" rel="noopener">${esc(o.gameName)}</a>. Put two or three words that pupils mix up in each set, with the meaning you want them to learn. Give verbs as in your list (for example ${L(o.example)}).</p>
      <p class="muted small">For the hard questions the game finds the other forms of each word in the Word Lookup. Words marked <b>only this form</b> are not on the site’s word lists, so pupils see them only as you have written them. Words with a slash (${L(o.slashExample)}) are fine: the first part is used to find the word.</p></section>
    <section class="panel"><h2 id="fh">Add a set</h2>
      <form id="f" class="cfe-form" autocomplete="off">
        ${[0, 1, 2].map(i => `<div class="cfe-wrow"><label>${o.lang} word ${i + 1}${i === 2 ? ' (optional)' : ''}<input id="l${i}" class="typein ${o.latClass}" spellcheck="false" autocapitalize="off"></label>
          <label>Meaning<input id="e${i}" spellcheck="true"></label></div>`).join('')}
        <div id="kbd"></div>
        <div class="row"><button class="btn primary" id="save">Add the set</button><button type="button" class="btn" id="cancel" hidden>Cancel</button></div>
      </form><div id="msg" aria-live="polite"></div></section>
    <section class="panel"><h2>The list <span id="count"></span></h2><div id="pub" aria-live="polite"></div><div id="list"></div></section>
    <section class="panel"><h2>False friends <span>words that look like an English word but do not mean it</span></h2>
      <div id="flist"></div>
      <form id="ff" class="cfe-form cfe-frow" autocomplete="off">
        <label>${o.lang} word<input id="fl" class="typein ${o.latClass}" spellcheck="false" autocapitalize="off"></label>
        <label>It means<input id="fe" placeholder="e.g. I seize"></label>
        <label>It does NOT mean<input id="fn" placeholder="e.g. I occupy"></label>
        <div class="row"><button class="btn">Add the false friend</button></div>
      </form><div id="fmsg" aria-live="polite"></div></section>
    <section class="panel" id="conn"></section>`;
  if (o.setupInput) { o.setupInput($('l0'), $('kbd')); [1, 2].forEach(i => o.setupInput($('l' + i), null)); o.setupInput($('fl'), null); }

  function change(fn) { draft = clean(now()); fn(draft); saveDraft(); render(); }
  function render() {
    const d = now();
    $('count').textContent = `${d.sets.length} sets`;
    $('list').innerHTML = d.sets.length ? `<div class="lk-scroll"><table class="lk-list cfe-list"><thead><tr><th>Words</th><th></th></tr></thead><tbody>${d.sets.map((s, i) => `<tr${i === editing ? ' class="cfe-editing"' : ''}>
      <td>${s.w.map(w => `<div class="cfe-w">${L(w.lat)} <span class="muted">(${esc(w.en)})</span> ${formsNote(w)}</div>`).join('')}</td>
      <td class="cfe-act"><button class="btn sm" data-ed="${i}">Edit</button> <button class="btn sm" data-rm="${i}">Remove</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No sets yet.</p>';
    $('flist').innerHTML = d.falsi.length ? `<table class="lk-list cfe-list"><tbody>${d.falsi.map((f, i) => `<tr><td>${L(f.lat)} does not mean <i>${esc(f.not)}</i>: it means <b>${esc(f.en)}</b>.</td><td class="cfe-act"><button class="btn sm" data-frm="${i}">Remove</button></td></tr>`).join('')}</tbody></table>` : '<p class="muted">None yet.</p>';
    showPub();
  }
  function fill(i) {
    editing = i;
    const s = i >= 0 ? now().sets[i] : { w: [] };
    [0, 1, 2].forEach(k => { $('l' + k).value = s.w[k] ? s.w[k].lat : ''; $('e' + k).value = s.w[k] ? s.w[k].en : ''; });
    $('fh').textContent = i >= 0 ? 'Change a set' : 'Add a set';
    $('save').textContent = i >= 0 ? 'Save the changes' : 'Add the set';
    $('cancel').hidden = i < 0;
    render();
  }
  $('cancel').onclick = () => { fill(-1); $('msg').innerHTML = ''; };
  $('f').onsubmit = e => {
    e.preventDefault();
    const w = [0, 1, 2].map(k => ({ lat: $('l' + k).value.trim(), en: $('e' + k).value.trim() })).filter(x => x.lat || x.en);
    if (w.some(x => !x.lat || !x.en)) { $('msg').innerHTML = `<p class="bad">Each word needs its ${o.lang} and its meaning.</p>`; return; }
    if (w.length < 2) { $('msg').innerHTML = '<p class="bad">A set needs at least two words.</p>'; return; }
    const at = editing;
    change(d => { if (at >= 0) d.sets[at] = { w }; else d.sets.push({ w }); });
    $('msg').innerHTML = `<p class="good">${at >= 0 ? 'Changed' : 'Added'}: ${w.map(x => L(x.lat)).join(' · ')}.</p>`;
    fill(-1); $('l0').focus();
  };
  $('list').addEventListener('click', e => {
    const ed = e.target.closest('[data-ed]'), rm = e.target.closest('[data-rm]');
    if (ed) { fill(+ed.dataset.ed); $('fh').scrollIntoView({ behavior: 'smooth' }); $('l0').focus(); }
    if (rm && !busy) { const i = +rm.dataset.rm; change(d => d.sets.splice(i, 1)); if (editing === i) fill(-1); else if (editing > i) editing--; }
  });
  $('flist').addEventListener('click', e => { const rm = e.target.closest('[data-frm]'); if (rm && !busy) change(d => d.falsi.splice(+rm.dataset.frm, 1)); });
  $('ff').onsubmit = e => {
    e.preventDefault();
    const f = { lat: $('fl').value.trim(), en: $('fe').value.trim(), not: $('fn').value.trim() };
    if (!f.lat || !f.en || !f.not) { $('fmsg').innerHTML = '<p class="bad">Fill in all three boxes.</p>'; return; }
    change(d => d.falsi.push(f)); ['fl', 'fe', 'fn'].forEach(id => { $(id).value = ''; }); $('fmsg').innerHTML = '';
  };

  /* ---------------- the file ---------------- */
  function fileText(d) {
    d = d || now();
    const sets = d.sets.map(s => '  ' + JSON.stringify({ w: s.w.map(w => ({ lat: w.lat, en: w.en })) })).join(',\n');
    const falsi = d.falsi.map(f => '  ' + JSON.stringify({ lat: f.lat, en: f.en, not: f.not })).join(',\n');
    return `${(o.fileHead || '').trim()}\n${o.varSets} = [\n${sets ? sets + '\n' : ''}];\n${o.varFalsi} = [\n${falsi ? falsi + '\n' : ''}];\n`;
  }
  const b64enc = s => { const b = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(t); };
  const b64dec = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0)));
  async function gh(method, body) {
    const r = await fetch(API + (method === 'GET' ? `?ref=${BRANCH}&t=${Date.now()}` : ''), {
      method, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + getToken(), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: body ? JSON.stringify(body) : undefined });
    let j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) { const er = new Error(j.message || r.statusText); er.status = r.status; throw er; }
    return j;
  }
  const grab = (text, v) => { const m = text.match(new RegExp(v.replace(/\./g, '\\.') + '\\s*=\\s*(\\[[\\s\\S]*?\\]);')); return m ? JSON.parse(m[1]) : null; };
  async function remote() {
    const j = await gh('GET'), text = b64dec(j.content);
    let sets, falsi;
    try { sets = grab(text, o.varSets); falsi = grab(text, o.varFalsi) || []; if (!sets) throw new Error(); }
    catch (e) { throw new Error('The words file on GitHub is not in the form this page expects, so it has not been changed. Ask Claude to look at ' + PATH + '.'); }
    return { sha: j.sha, list: { sets, falsi } };
  }
  function explain(er) {
    if (er.status === 401) return 'GitHub did not accept the key: it may have expired or been deleted. Make a new one (see below).';
    if (er.status === 403) return 'The key can read the website but not change it. When you make the key, set <b>Contents</b> to <b>Read and write</b>.';
    if (er.status === 404) return `The key cannot see the <b>${esc(REPO)}</b> repository. When you make the key, choose <b>${esc(OWNER)}</b> as the owner and pick the <b>${esc(REPO.split('/')[1])}</b> repository.`;
    if (er.status === 409) return 'Someone else changed the file at the same moment. Press <b>Publish now</b> to try again.';
    if (!er.status) return 'Could not reach GitHub: check the internet connection, then press <b>Publish now</b>.';
    return esc(er.message);
  }
  async function publish() {
    if (!getToken() || !draft || busy) { showPub(); return; }
    busy = true; $('pub').innerHTML = '<p class="muted">Publishing to the website…</p>';
    try {
      for (let tries = 0; ; tries++) {
        const r = await remote(), d = clean(draft);
        try { await gh('PUT', { message: `${o.lang} Verba Confusa: ${d.sets.length} sets, ${d.falsi.length} false friends`, content: b64enc(fileText(d)), sha: r.sha, branch: BRANCH }); published = d; break; }
        catch (er) { if (er.status === 409 && tries < 2) continue; throw er; }
      }
      busy = false; saveDraft(); render();
      $('pub').innerHTML = '<p class="good"><b>Published.</b> Every pupil will have the new list within a few minutes.</p>';
    } catch (er) {
      busy = false;
      $('pub').innerHTML = `<p class="bad"><b>Not published yet.</b> ${explain(er)}</p><p>Your changes are safe on this device. <button class="btn small" id="again">Publish now</button></p>`;
      $('again').onclick = publish;
    }
  }
  function showPub() {
    if (busy) return;
    if (!draft) { $('pub').innerHTML = '<p class="muted small">This is the list pupils have now.</p>'; return; }
    $('pub').innerHTML = `<p class="cfe-pending"><b>You have changes that pupils cannot see yet.</b> ${getToken() ? '<button class="btn small primary" id="again">Publish now</button>' : 'See <b>Publish to the website</b> below.'} <button class="btn small" id="undo">Undo all my changes</button></p>`;
    if ($('again')) $('again').onclick = publish;
    $('undo').onclick = () => { draft = null; saveDraft(); fill(-1); };
  }

  /* ---------------- connecting to GitHub ---------------- */
  const newKeyURL = 'https://github.com/settings/personal-access-tokens/new?' + new URLSearchParams({
    name: 'Verba Nova', description: 'Lets the teacher pages publish word lists to the website', target_name: OWNER, expires_in: '366', contents: 'write' });
  const manual = `<details class="more"><summary>Publish without a key (copy and paste)</summary>
      <ol><li>Press <b>Copy for the website</b>.</li><li>Press <b>Open the file on GitHub</b> (you need to be signed in to GitHub).</li><li>Select all the text in the file, paste over it, and press <b>Commit changes</b>.</li></ol>
      <div class="row"><button class="btn" id="copy">Copy for the website</button><a class="btn" href="${o.github}" target="_blank" rel="noopener">Open the file on GitHub</a><button class="btn" id="dl">Download the file instead</button></div>
      <div id="cmsg" class="small" aria-live="polite"></div></details>`;
  function conn(note) {
    if (getToken()) {
      $('conn').innerHTML = `<h2>Publish to the website</h2>${note || ''}
        <p class="good">✓ This device is connected to GitHub (with the same key as <a href="${esc(o.verbaNova)}">${esc(o.verbaNovaName)}</a>). Press <b>Publish now</b> above when your changes are ready, and every pupil will have them within a few minutes.</p>
        <p class="muted small">To move the key to another device or change it, use the <a href="${esc(o.verbaNova)}">${esc(o.verbaNovaName)}</a> page.</p>${manual}`;
    } else {
      $('conn').innerHTML = `<h2>Publish to the website</h2>${note || ''}
        <p>Your changes are kept on this device until you publish them. To send them to every pupil, connect this device to GitHub once. If you have already done this on the <a href="${esc(o.verbaNova)}">${esc(o.verbaNovaName)}</a> page on this device, you will not see this message; that page also explains each step and can move the key to another device.</p>
        <ol class="vn-steps"><li>Press <b>Make a key on GitHub</b> (it opens in a new tab). Under <b>Repository access</b>, choose <b>Only select repositories</b> and pick <b>${esc(REPO.split('/')[1])}</b>. Check that it says <b>Contents: Read and write</b>.</li>
          <li>Press <b>Generate token</b>, copy the code beginning <span class="lat">github_pat_</span>, paste it below and press <b>Save the key</b>.</li></ol>
        <p><a class="btn primary" href="${newKeyURL}" target="_blank" rel="noopener">Make a key on GitHub</a></p>
        <form id="kf" class="vn-form" autocomplete="off"><label>Your key<input id="tok" type="password" placeholder="github_pat_…" spellcheck="false" autocapitalize="off"></label>
        <div class="row"><button class="btn primary">Save the key</button></div></form><div id="kmsg" aria-live="polite"></div>${manual}`;
      $('kf').onsubmit = async e => {
        e.preventDefault();
        const t = $('tok').value.trim();
        if (!/^(github_pat_|ghp_)\w+$/.test(t)) { $('kmsg').innerHTML = '<p class="bad">That does not look like a GitHub key: it should begin <span class="lat">github_pat_</span>.</p>'; return; }
        setToken(t); $('kmsg').innerHTML = '<p class="muted">Checking the key with GitHub…</p>';
        try { const r = await remote(); published = r.list; saveDraft(); render(); conn('<p class="good"><b>Key saved.</b></p>'); }
        catch (er) { setToken(''); $('kmsg').innerHTML = `<p class="bad">${er.status === 401 ? 'GitHub did not accept that key. Check that you copied all of it, and paste it again.' : explain(er)}</p>`; }
      };
    }
    $('copy').onclick = async () => {
      const t = fileText();
      try { await navigator.clipboard.writeText(t); $('cmsg').innerHTML = '<p class="good">Copied. Now open the file on GitHub and paste over all of its text.</p>'; }
      catch (e) { $('cmsg').innerHTML = `<p>Your browser would not copy it: select this text and copy it yourself.</p><textarea rows="10" style="width:100%">${esc(t)}</textarea>`; }
    };
    $('dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([fileText()], { type: 'text/javascript' })); a.download = 'confusa.js'; a.click(); $('cmsg').innerHTML = `<p>Upload <b>confusa.js</b> to the <b>${esc(o.file.replace(/\/[^/]+$/, ''))}</b> folder on GitHub, replacing the old one.</p>`; };
  }
  conn(); render();
  /* with a key, start from the list as it is on GitHub now (the copy this page loaded may be a few minutes old) */
  if (getToken()) remote().then(r => { if (!busy) { published = r.list; saveDraft(); render(); } }).catch(er => { $('pub').innerHTML = `<p class="bad">${explain(er)}</p>`; });
};
})(window);
