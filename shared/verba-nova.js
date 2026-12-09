/* =====================================================================
   VERBA NOVA (teacher only): add words that are not on the syllabus, so that
   pupils can find them in the Word Lookup, marked "Beyond the syllabus".
   Shared by verba-nova/ (Latin) and greek/verba-nova/ (Greek).

   This is a static website (GitHub Pages), so the page publishes words by
   writing shared/extra-words.js (or greek/shared/extra-words.js) in the
   GitHub repository itself, through the GitHub API. That needs a GitHub key
   (a fine-grained personal access token that can change only this
   repository's files), which the teacher pastes in once on her own device.
   It is kept in that browser's localStorage only, never in the repository.
   The key can be moved to another device with a "moving link": the key,
   locked with a password the teacher chooses (AES-GCM, PBKDF2), carried in
   the part of the link after # (which browsers never send to any server).
   Without a key, the old route still works: copy the file and paste it over
   the old one on GitHub.
   VerbaNova({ engine, lang, published, file, github, posList, examples, setupInput })
   ===================================================================== */
(function (root) {
'use strict';
const TOKEN_KEY = 'latinGames-githubKey', MOVE_KEY = 'latinGames-moveLink';
root.VerbaNova = function (o) {
  const E = o.engine, UI = root.UI, esc = UI.esc0 || UI.esc, $ = id => document.getElementById(id), app = $('app');
  const isTeacher = () => { try { return sessionStorage.getItem('latinGames-teacher') === '1'; } catch (e) { return false; } };
  /* a moving link opened before signing in: keep it for after */
  const moveHash = (location.hash.match(/move=([A-Za-z0-9_-]+)/) || [])[1];
  if (moveHash) { try { sessionStorage.setItem(MOVE_KEY, moveHash); } catch (e) {} history.replaceState(null, '', location.pathname + location.search); }
  UI.topbar(o.title, o.sub);
  if (!isTeacher()) {
    app.innerHTML = `<section class="panel"><h2>${esc(o.rank)} only</h2><p>This page is for teachers. Please open the teacher section on the homepage and enter the teacher password first.</p>
      ${moveHash ? '<p><b>You opened a moving link.</b> Sign in as a teacher in this same tab, then come back to this page and it will ask for your password.</p>' : ''}
      <p><a class="btn" href="../#teacher">Go to the teacher section</a></p></section>`;
    return;
  }
  const [, REPO, BRANCH, PATH] = o.github.match(/github\.com\/([^/]+\/[^/]+)\/edit\/([^/]+)\/(.+)$/);
  const API = `https://api.github.com/repos/${REPO}/contents/${PATH}`;
  const OWNER = REPO.split('/')[0];
  const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } };
  const setToken = t => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (e) {} };

  const KEY = E.EXTRA_KEY, GONE = KEY + '-removed';
  const load = k => { try { return JSON.parse(localStorage.getItem(k) || '[]') || []; } catch (e) { return []; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const same = (a, b) => a.pos === b.pos && E.key(a.dict) === E.key(b.dict);
  let published = o.published.slice(), drafts, gone;
  /* drafts that are now in the published file are done with */
  function prune() {
    drafts = load(KEY).filter(d => !published.some(p => same(p, d))); save(KEY, drafts);
    gone = load(GONE).filter(g => published.some(p => same(p, g))); save(GONE, gone);
  }
  prune();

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
    <section class="panel"><h2>Your words</h2><div id="pub" aria-live="polite"></div><div id="list"></div></section>
    <section class="panel" id="conn"></section>`;
  if (o.setupInput) o.setupInput($('dict'), $('kbd'));
  const fmt = () => { $('fmt').innerHTML = 'For example: ' + (o.examples[$('pos').value] || o.examples.other).map(x => `<span class="lat">${esc(x)}</span>`).join(' · '); };
  $('pos').onchange = fmt; fmt();

  const wanted = () => published.filter(p => !gone.some(g => same(g, p))).concat(drafts.filter(d => !published.some(p => same(p, d))));
  function fileText(list) {
    list = (list || wanted()).map(({ pos, dict, en, note }) => note ? { pos, dict, en, note } : { pos, dict, en });
    const head = (o.fileHead || '').trim();
    return `${head}\n${o.varName} = [\n${list.map(x => '  ' + JSON.stringify(x)).join(',\n')}\n];\n`;
  }
  const busy = { on: false };
  function row(x, kind) {
    return `<tr><td class="lat">${esc(x.dict)}</td><td>${esc(x.pos)}</td><td>${esc(x.en)}${x.note ? `<br><small class="muted">${esc(x.note)}</small>` : ''}</td><td>${kind}</td>
      <td><a class="btn small" href="../lookup/?q=${encodeURIComponent(String(x.dict).split(',')[0].replace(/[;?]/g, '').trim())}" target="_blank" rel="noopener">Look up</a> <button class="btn small" data-rm="${esc(JSON.stringify({ pos: x.pos, dict: x.dict }))}">${gone.some(g => same(g, x)) ? 'Keep' : 'Remove'}</button></td></tr>`;
  }
  function list() {
    const wait = busy.on ? 'publishing…' : null;
    const rows = published.map(p => row(p, gone.some(g => same(g, p)) ? (wait || 'removed on this device: not yet taken off the website') : 'on the website')).concat(drafts.map(d => row(d, wait || 'this device only: not yet published')));
    $('list').innerHTML = rows.length ? `<div class="lk-scroll"><table class="lk-list vn-list"><thead><tr><th>Word</th><th>Part of speech</th><th>Meaning</th><th>Where</th><th></th></tr></thead><tbody>${rows.join('')}</tbody></table></div>` : '<p class="muted">No words added yet.</p>';
  }
  const pending = () => drafts.length + gone.length;

  /* ---------------- GitHub ---------------- */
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
  /* the list as it is on GitHub right now (the copy this page loaded may be a few minutes old) */
  async function remote() {
    const j = await gh('GET'), text = b64dec(j.content);
    const m = text.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
    let arr; try { arr = JSON.parse(m[1]); } catch (e) { throw new Error('The words file on GitHub is not in the form this page expects, so it has not been changed. Ask Claude to look at ' + PATH + '.'); }
    return { sha: j.sha, list: arr };
  }
  function explain(er) {
    if (er.status === 401) return 'GitHub did not accept the key: it may have expired or been deleted. Make a new one (see “Change the key” below).';
    if (er.status === 403) return 'The key can read the website but not change it. When you make the key, set <b>Contents</b> to <b>Read and write</b>.';
    if (er.status === 404) return `The key cannot see the <b>${esc(REPO)}</b> repository. When you make the key, choose <b>${esc(OWNER)}</b> as the owner and pick the <b>${esc(REPO.split('/')[1])}</b> repository.`;
    if (er.status === 409) return 'Someone else changed the file at the same moment. Press <b>Publish now</b> to try again.';
    if (!er.status) return 'Could not reach GitHub: check the internet connection, then press <b>Publish now</b>.';
    return esc(er.message);
  }
  let chain = Promise.resolve();
  function publish() { chain = chain.then(doPublish, doPublish); return chain; }
  async function doPublish() {
    if (!getToken() || !pending()) { showPub(); return; }
    busy.on = true; list(); $('pub').innerHTML = '<p class="muted">Publishing to the website…</p>';
    try {
      for (let tries = 0; ; tries++) {
        const r = await remote();
        const next = r.list.filter(p => !gone.some(g => same(g, p))).concat(drafts.filter(d => !r.list.some(p => same(p, d))));
        const words = drafts.map(d => d.dict).concat(gone.map(g => '−' + g.dict)).join(', ');
        try {
          await gh('PUT', { message: `${o.lang} Verba Nova: ${words}`.slice(0, 200), content: b64enc(fileText(next)), sha: r.sha, branch: BRANCH });
          published = next; break;
        } catch (er) { if (er.status === 409 && tries < 2) continue; throw er; }
      }
      prune(); busy.on = false; list();
      $('pub').innerHTML = '<p class="good"><b>Published.</b> Pupils will see the change in the Word Lookup within a few minutes.</p>';
    } catch (er) {
      busy.on = false; list();
      $('pub').innerHTML = `<p class="bad"><b>Not published yet.</b> ${explain(er)}</p><p>Your words are safe on this device. <button class="btn small" id="again">Publish now</button></p>`;
      $('again').onclick = publish;
    }
  }
  function showPub() {
    if (busy.on) return;
    if (!pending()) { $('pub').innerHTML = ''; return; }
    $('pub').innerHTML = getToken()
      ? `<p>${pending()} change${pending() === 1 ? '' : 's'} not yet on the website. <button class="btn small primary" id="again">Publish now</button></p>`
      : '<p class="muted">Changes stay on this device until you publish them: see <b>Publish to the website</b> below.</p>';
    if ($('again')) $('again').onclick = publish;
  }
  const changed = () => { list(); if (getToken()) publish(); else showPub(); };

  $('list').addEventListener('click', e => {
    const b = e.target.closest('[data-rm]'); if (!b || busy.on) return;
    const x = JSON.parse(b.dataset.rm);
    if (drafts.some(d => same(d, x))) { drafts = drafts.filter(d => !same(d, x)); save(KEY, drafts); }
    else if (gone.some(g => same(g, x))) { gone = gone.filter(g => !same(g, x)); save(GONE, gone); }
    else { gone.push(x); save(GONE, gone); }
    changed();
  });
  $('f').onsubmit = e => {
    e.preventDefault();
    const x = { pos: $('pos').value, dict: $('dict').value.trim(), en: $('en').value.trim() };
    if ($('note').value.trim()) x.note = $('note').value.trim();
    let h;
    try { h = E.extraHead(x); } catch (er) { $('msg').innerHTML = `<p class="bad">${esc(er.message)}</p>`; return; }
    if (drafts.concat(published).some(d => same(d, x))) { $('msg').innerHTML = '<p class="bad">That word is already on your list.</p>'; return; }
    /* is it on the syllabus already? */
    const first = String(x.dict).split(',')[0].trim(), on = E.lookup(first).words[0];
    const already = on && on.hits.filter(k => !k.h.beyond);
    drafts.push(x); save(KEY, drafts);
    const sample = (h.forms || []).slice(0, 8).map(f => `<li><span class="lat">${esc(f.f)}</span>: ${esc(f.p)}</li>`).join('');
    $('msg').innerHTML = `<div class="vn-ok"><p><b>Added:</b> <span class="lat">${esc(h.dict)}</span>, ${esc(h.cls)}, “${esc(h.en)}”.</p>
      ${already && already.length ? `<p class="bad">Note: <span class="lat">${esc(first)}</span> is already on the syllabus lists (${esc(already.map(k => k.h.dict + ', ' + k.h.level).join('; '))}). Pupils will see both.</p>` : ''}
      ${sample ? `<p>Some of its forms (check that they look right):</p><ul>${sample}</ul>` : ''}</div>`;
    ['dict', 'en', 'note'].forEach(id => { $(id).value = ''; }); $('dict').focus();
    changed();
  };

  /* ---------------- moving the key to another device ---------------- */
  const b64u = a => btoa(String.fromCharCode.apply(null, a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  async function lockKey(pw, salt) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function makeMoveLink(pw) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await lockKey(pw, salt), new TextEncoder().encode(getToken())));
    const all = new Uint8Array(28 + ct.length); all.set(salt); all.set(iv, 16); all.set(ct, 28);
    return location.origin + location.pathname + '#move=' + b64u(all);
  }
  async function openMoveLink(code, pw) {
    const all = unb64u(code);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(16, 28) }, await lockKey(pw, all.slice(0, 16)), all.slice(28));
    return new TextDecoder().decode(pt);
  }

  /* ---------------- the publishing panel ---------------- */
  const newKeyURL = 'https://github.com/settings/personal-access-tokens/new?' + new URLSearchParams({
    name: 'Verba Nova', description: 'Lets the Verba Nova page publish new words to the Word Lookup', target_name: OWNER, expires_in: '366', contents: 'write' });
  const steps = `<ol class="vn-steps">
      <li>Press <b>Make a key on GitHub</b> (it opens in a new tab; sign in to GitHub if asked). The name, owner (<b>${esc(OWNER)}</b>), expiry (a year) and permission are filled in for you.</li>
      <li>Under <b>Repository access</b>, choose <b>Only select repositories</b> and pick <b>${esc(REPO.split('/')[1])}</b>.</li>
      <li>Check that under <b>Permissions</b> it says <b>Contents: Read and write</b> (add it with <b>Add permissions</b> if not). Leave everything else alone.</li>
      <li>Press <b>Generate token</b> at the bottom, then press the copy button next to the long code beginning <span class="lat">github_pat_</span>.</li>
      <li>Come back to this tab, paste the code in the box below and press <b>Save the key</b>.</li></ol>`;
  const manual = `<details class="more"><summary>Publish without a key (copy and paste)</summary>
      <ol><li>Press <b>Copy for the website</b>.</li>
        <li>Press <b>Open the file on GitHub</b> (you need to be signed in to GitHub).</li>
        <li>Select all the text in the file, paste over it, and press <b>Commit changes</b>.</li></ol>
      <div class="row"><button class="btn" id="copy">Copy for the website</button><a class="btn" href="${o.github}" target="_blank" rel="noopener">Open the file on GitHub</a><button class="btn" id="dl">Download the file instead</button></div>
      <div id="cmsg" class="small" aria-live="polite"></div></details>`;
  function conn(note) {
    let mv; try { mv = sessionStorage.getItem(MOVE_KEY); } catch (e) {}
    if (mv) {
      $('conn').innerHTML = `<h2>Bring your GitHub key to this device</h2>
        <p>You opened a moving link. Type the password you chose when you made it.</p>
        <form id="mvf" class="vn-form" autocomplete="off"><label>Password<input id="mvpw" type="password"></label>
        <div class="row"><button class="btn primary">Use the key on this device</button> <button type="button" class="btn" id="mvno">Cancel</button></div></form><div id="kmsg" aria-live="polite"></div>`;
      $('mvpw').focus();
      $('mvno').onclick = () => { try { sessionStorage.removeItem(MOVE_KEY); } catch (e) {} conn(); };
      $('mvf').onsubmit = async e => {
        e.preventDefault();
        try { setToken(await openMoveLink(mv, $('mvpw').value)); try { sessionStorage.removeItem(MOVE_KEY); } catch (e) {} conn('<p class="good"><b>Done.</b> This device can now publish words straight to the website.</p>'); changed(); }
        catch (er) { $('kmsg').innerHTML = '<p class="bad">That password does not open this link. Try again, or make a new moving link on your other device.</p>'; }
      };
      return;
    }
    if (getToken()) {
      $('conn').innerHTML = `<h2>Publish to the website</h2>${note || ''}
        <p class="good">✓ This device is connected to GitHub. Words you add or remove go straight onto the website, and reach pupils within a few minutes.</p>
        <p class="muted small">Only do this on your own computer, not one that pupils use. The key lasts a year: when it runs out, this page will say so and you can make a new one.</p>
        <div class="row"><button class="btn" id="move">Move to another device</button><button class="btn" id="change">Change the key</button><button class="btn" id="off">Disconnect this device</button></div>
        <div id="kmsg" aria-live="polite"></div>${manual}`;
      $('move').onclick = () => {
        $('kmsg').innerHTML = `<div class="vn-ok"><p>This makes a link that carries your key, locked with a password. Choose a password you will remember (it is not your GitHub password, and you only need it once).</p>
          <form id="mkf" class="vn-form" autocomplete="off"><label>Password for the link<input id="mkpw" type="password" minlength="6"></label>
          <div class="row"><button class="btn primary">Make the moving link</button></div></form><div id="mkout"></div></div>`;
        $('mkpw').focus();
        $('mkf').onsubmit = async e => {
          e.preventDefault();
          const pw = $('mkpw').value;
          if (pw.length < 6) { $('mkout').innerHTML = '<p class="bad">Please use at least 6 characters.</p>'; return; }
          const link = await makeMoveLink(pw);
          $('mkout').innerHTML = `<ol><li>Copy this link and send it to yourself (for example, email it to yourself).</li>
            <li>On the other device, sign in to the teacher section of this website, then open the link.</li>
            <li>Type the password. The key is then saved on that device too.</li></ol>
            <textarea rows="3" style="width:100%" readonly>${esc(link)}</textarea>
            <div class="row"><button class="btn" id="mkcopy">Copy the link</button></div>
            <p class="muted small">Do not send the password with the link. If the link goes astray, press <b>Change the key</b> and delete the old key on GitHub.</p>`;
          $('mkcopy').onclick = async () => { try { await navigator.clipboard.writeText(link); $('mkcopy').textContent = 'Copied'; } catch (er) { $('mkout').querySelector('textarea').select(); } };
        };
      };
      $('change').onclick = () => { setToken(''); conn(); };
      $('off').onclick = () => { setToken(''); conn('<p>This device is disconnected: the key has been removed from it. (It still works on any other device you moved it to. To stop it everywhere, delete it on GitHub under Settings › Developer settings › Personal access tokens.)</p>'); showPub(); };
    } else {
      $('conn').innerHTML = `<h2>Publish to the website</h2>${note || ''}
        <p>New words show in the Word Lookup <b>on this device</b> straight away. To send them straight to every pupil as well, connect this page to GitHub once. Do this on your own computer, not one that pupils use. It takes about two minutes.</p>
        ${steps}
        <p><a class="btn primary" href="${newKeyURL}" target="_blank" rel="noopener">Make a key on GitHub</a></p>
        <form id="kf" class="vn-form" autocomplete="off"><label>Your key<input id="tok" type="password" placeholder="github_pat_…" spellcheck="false" autocapitalize="off"></label>
        <div class="row"><button class="btn primary">Save the key</button></div></form>
        <div id="kmsg" aria-live="polite"></div>
        <p class="muted small">Already set up on another device? There, press <b>Move to another device</b> to make a moving link.</p>${manual}`;
      $('kf').onsubmit = async e => {
        e.preventDefault();
        const t = $('tok').value.trim();
        if (!/^(github_pat_|ghp_)\w+$/.test(t)) { $('kmsg').innerHTML = '<p class="bad">That does not look like a GitHub key: it should begin <span class="lat">github_pat_</span>.</p>'; return; }
        setToken(t); $('kmsg').innerHTML = '<p class="muted">Checking the key with GitHub…</p>';
        try { const r = await remote(); published = r.list; prune(); conn('<p class="good"><b>Key saved.</b></p>'); changed(); }
        catch (er) { setToken(''); $('kmsg').innerHTML = `<p class="bad">${er.status === 401 ? 'GitHub did not accept that key. Check that you copied all of it (it is long), and paste it again.' : explain(er)}</p>`; }
      };
    }
    if ($('copy')) {
      $('copy').onclick = async () => {
        const t = fileText();
        try { await navigator.clipboard.writeText(t); $('cmsg').innerHTML = '<p class="good">Copied. Now open the file on GitHub and paste over all of its text.</p>'; }
        catch (e) { $('cmsg').innerHTML = `<p>Your browser would not copy it: select this text and copy it yourself.</p><textarea rows="10" style="width:100%">${esc(t)}</textarea>`; }
      };
      $('dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([fileText()], { type: 'text/javascript' })); a.download = 'extra-words.js'; a.click(); $('cmsg').innerHTML = `<p>Upload <b>extra-words.js</b> to the <b>${esc(o.file.replace(/\/[^/]+$/, ''))}</b> folder on GitHub, replacing the old one.</p>`; };
    }
  }
  conn(); list(); showPub();
  if (E.EXTRA_ERRORS && E.EXTRA_ERRORS.length) $('msg').innerHTML = `<p class="bad">Some words could not be read: ${E.EXTRA_ERRORS.map(([x, m]) => esc(x.dict) + ' (' + esc(m) + ')').join('; ')}</p>`;
  /* with a key, check GitHub for the latest list, then send anything left over from last time */
  if (getToken()) remote().then(r => { if (!busy.on) { published = r.list; prune(); list(); } if (pending()) publish(); else showPub(); }).catch(er => { $('pub').innerHTML = `<p class="bad">${explain(er)}</p>`; });
};
})(window);
