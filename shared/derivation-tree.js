/* =====================================================================
   DERIVATION TREE: type a Latin (or Greek) word, in any form, and see the
   English words that grow from it, drawn as a tree. The root word is at
   the bottom of the trunk; each branch holds the English words made with
   one prefix (trans-, ex-, in- ...). Tap a leaf to see the word split into
   prefix + root + suffix, with what each part means.
   Typing an English word finds the root it comes from.

   The English words are the ones the Derivatives page marks as right
   (shared/derivations.js), and the Latin or Greek comes from the Word
   Lookup, so the tree, the lookup and the quiz always agree.

   Used by derivation-tree/ (Latin) and greek/derivation-tree/ (Greek).
   DerivTree({ engine, lang, langCode, title, sub, start, examples, setupInput })
   ===================================================================== */
(function (root) {
'use strict';
root.DerivTree = function (o) {
  const E = o.engine, UI = root.UI, LC = root.LC, DV = root.Deriv, GREEK = o.lang === 'el';
  const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const escF = UI.esc || esc0, esc = UI.esc0 || UI.esc || esc0;
  UI.topbar(o.title, o.sub);

  /* ---------------- prefixes and suffixes (the English spellings) ----------------
     prefix | spellings (the first is the name of the branch) | meaning */
  const PRE = (GREEK ? `
    anti|anti ant|against; amphi|amphi|on both sides, around; ana|ana|up, again; apo|apo aph|away from; auto|auto|self;
    cata|cata cat kata|down; dia|dia|through, across; dys|dys|bad, difficult; ex|ex ec ek|out of; en|en em|in;
    epi|epi ep|upon, on; eu|eu ev|good, well; hyper|hyper|over, too much; hypo|hypo hyp|under; meta|meta met|change, after;
    para|para par|beside; peri|peri|around; pro|pro|before; syn|syn sym syl sy|together, with; tele|tele|far;
    mono|mono mon|one, alone; poly|poly|many; pan|pan panto|all; a|an a|not, without; micro|micro|small; mega|mega megalo|great; neo|neo|new;
    tri|tri|three; di|di|two; hemi|hemi|half; philo|philo phil|loving; tetra|tetra|four; penta|penta|five; deca|deca|ten`
    : `
    trans|trans tra|across; circum|circum|around; contra|contra contro counter|against; inter|inter intel|between; intro|intro intra|inside;
    super|super sur|over, above; ultra|ultra|beyond; extra|extra|outside, beyond; retro|retro|backwards; semi|semi|half; bene|bene|well;
    male|male mal|badly; multi|multi|many; omni|omni|all; ante|ante anti|before; post|post|after; prae|pre prae|before; pro|pro pur|forward, for;
    per|per pel|through, thoroughly; sub|sub suc suf sug sup sus su|under; con|con com col cor co|with, together; ad|ad ac af ag al an ap ar as at a|to, towards;
    ab|abs ab a|away from; de|de|down, from; dis|dis dif di|apart; ex|ex ef e|out of; in|in im il ir|in, into (or not); ob|ob oc of op o|against, in the way;
    re|re red|back, again; se|se sed|apart; non|non|not; un|un|not; mis|mis|wrongly`)
    .split(';').map(x => x.trim()).filter(Boolean).map(x => { const [k, sp, m] = x.split('|'); return { k, sp: sp.split(' '), m }; });
  const SUF = `ability|the ability to be …ed; ibility|the ability to be …ed; ation|the act or result of …ing; ition|the act or result of …ing; ution|the act or result of …ing;
    ction|the act or result of …ing; ssion|the act or result of …ing; sion|the act or result of …ing; tion|the act or result of …ing; ions|(more than one); ion|the act or result of …ing;
    ators|people or things that …; ator|someone or something that …; itor|someone or something that …; ers|people or things that …; ors|people or things that …; er|someone or something that …; or|someone or something that …;
    able|able to be …ed; ible|able to be …ed; ively|in a … way; ive|tending to …, doing …; ity|the quality of being …; ousness|the quality of being …; ously|in a … way; ious|full of …, having …; ous|full of …, having …;
    ically|in a … way; ical|to do with …; ally|in a … way; al|to do with …; ary|to do with …, a place for …; ory|to do with …, a place for …; ist|a person who …; ism|a belief or way of doing things;
    ments|(more than one); ment|the act or result of …; ance|the state of …ing; ence|the state of …ing; ancy|the state of …ing; ency|the state of …ing; ant|…ing, someone who …s; ent|…ing, someone who …s;
    ure|the act or result of …; ly|in a … way; ic|to do with …; ics|the study or skill of …; ology|the study of …; logy|the study of …; ise|to make …; ize|to make …; ify|to make …; ed|(past or passive); ing|(…ing); es|(more than one); s|(more than one); y|(a quality or state); e|; ate|to make …, having …`
    .split(';').map(x => x.trim()).filter(Boolean).map(x => { const [s, m] = x.split('|'); return { s, m }; }).sort((a, b) => b.s.length - a.s.length);
  const PRE_SP = PRE.flatMap(p => p.sp.map(s => ({ s, p }))).sort((a, b) => b.s.length - a.s.length);

  /* ---------------- the roots ---------------- */
  const ALL = DV.allEntries();
  const GK0 = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  const low = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/j/g, 'i');
  const headOf = key => E.headwords.find(h => h.lat === key && h.words && h.words.length) || E.headwords.find(h => h.lat === key);
  /* the English spellings of a root: the list's stems, then the lookup's stems in Roman letters */
  function stemsOf(e, h) {
    const out = new Set((e.stems || []).map(low));
    const roman = s => GREEK && root.GK ? low(root.GK.transliterate(s)).replace(/[^a-z]/g, '') : low(s).replace(/v/g, 'v');
    /* augmented Greek stems (ἐλυσ-, ἐγραψ-) are not how the root is spelt in English */
    if (h) (h.stems || []).concat([h.lat]).filter(s => !(GREEK && /^[ἐἠεη]/.test(GK0(s)) && !/^[ἐἠεη]/.test(GK0(h.lat)))).forEach(s => { const r = roman(s); if (r.length >= 3) out.add(r); if (!GREEK && /u/.test(r)) out.add(r.replace(/u(?=[aeiou])/g, 'v')); });
    if (GREEK) [...out].forEach(s => { out.add(s.replace(/k/g, 'c').replace(/^h/, '')); out.add(s.replace(/ou/g, 'u')); out.add(s.replace(/ai/g, 'ae').replace(/oi/g, 'oe')); });
    return [...out].filter(s => s.length >= 2).sort((a, b) => b.length - a.length);
  }
  /* split an English word: prefix + stem + suffix */
  function split(word, stems) {
    const w = low(word);
    let at = -1, st = '';
    for (const s of stems) { const i = w.indexOf(s); if (i >= 0 && (at < 0 || s.length > st.length)) { at = i; st = s; } }
    if (at < 0) {   /* the root changes its spelling in English (e.g. cap- in capture from capio): try the first three letters of each stem */
      for (const s of stems) { if (s.length < 4) continue; const i = w.indexOf(s.slice(0, 3)); if (i >= 0 && i <= 4) { at = i; st = s.slice(0, 3); break; } }
    }
    if (at < 0) return { pre: null, preText: '', stem: word, suf: null, sufText: '' };
    let preText = word.slice(0, at), rest = word.slice(at + st.length);
    const pre = preText ? PRE_SP.find(x => low(preText) === x.s) || PRE_SP.find(x => low(preText).startsWith(x.s)) : null;
    const suf = rest ? SUF.find(x => low(rest) === x.s) || SUF.find(x => low(rest).endsWith(x.s) && x.s.length >= 2) : null;
    let stemText = word.slice(at, at + st.length);
    if (suf && low(rest) !== suf.s) { const k = rest.length - suf.s.length; stemText += rest.slice(0, k); rest = rest.slice(k); }
    return { pre: pre && pre.p, preText, stem: stemText, suf: rest ? suf : null, sufText: rest };
  }

  /* ---------------- the level (for "Another root" and the list) ---------------- */
  const saved = (UI.getCfg && UI.getCfg().level) || '';
  const levels = LC.levelsFor(saved);
  let level = levels.some(l => l.id === saved) ? saved : levels[levels.length - 1].id;
  const pool = () => { let p = []; try { p = DV.entries({ level, topics: LC.defaultTopics(level) }); } catch (e) {} return p.length ? p : ALL; };

  /* ---------------- the page ---------------- */
  const app = document.getElementById('app');
  app.innerHTML = `<section class="panel dt">
      <form class="hx-find" autocomplete="off">
        <input class="typein hx-q" type="search" enterkeyhint="go" spellcheck="false" autocapitalize="off" aria-label="Type a ${GREEK ? 'Greek' : 'Latin'} or English word">
        <button class="btn primary">Grow</button>
      </form>
      <div class="hx-kbd"></div>
      <p class="hx-msg" aria-live="polite"></p>
      <div class="dt-tree" hidden></div>
      <div class="dt-info" aria-live="polite"></div>
      <div class="row" style="justify-content:center;margin-top:12px"><button type="button" class="btn" data-a="next">Another root</button></div>
      <div class="hx-foot">
        <span class="hx-try"></span>
        <label class="hx-lv">Level <select>${levels.map(l => `<option value="${l.id}"${l.id === level ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      </div>
    </section>
    <section class="panel"><details class="more"><summary>All the roots for this level</summary><ul class="dt-list"></ul></details></section>`;
  const $ = s => app.querySelector(s);
  const q = $('.hx-q'), msg = $('.hx-msg'), tree = $('.dt-tree'), info = $('.dt-info'), lvSel = $('.hx-lv select');
  q.placeholder = o.placeholder || 'Type a word and press Enter';
  q.lang = o.langCode || ''; q.classList.add('lat');
  if (o.setupInput) o.setupInput(q, $('.hx-kbd'));
  $('.hx-try').innerHTML = `Try: ${(o.examples || []).map(x => `<button type="button" class="hx-ex lat" data-q="${esc(x)}">${escF(x)}</button>`).join(' ')}${(o.enExamples || []).length ? ` · or English: ${o.enExamples.map(x => `<button type="button" class="hx-ex" data-q="${esc(x)}">${esc(x)}</button>`).join(' ')}` : ''}`;
  $('.hx-try').addEventListener('click', e => { const b = e.target.closest('.hx-ex'); if (b) { q.value = b.dataset.q; go(b.dataset.q); } });

  function list() {
    const P = pool().slice().sort((a, b) => low(a.key).localeCompare(low(b.key)));
    $('.dt-list').innerHTML = P.map(e => `<li><button type="button" class="lat" data-k="${esc(e.key)}">${escF(e.key)}</button> <span class="muted">${esc(e.meaning || '')}</span></li>`).join('');
  }
  lvSel.addEventListener('change', () => { level = lvSel.value; list(); });
  $('.dt-list').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { open(ALL.find(x => x.key === b.dataset.k)); window.scrollTo({ top: 0, behavior: 'smooth' }); } });

  let cur = null;
  function go(text) {
    text = String(text || '').trim(); if (!text) return;
    msg.innerHTML = '';
    /* a Latin or Greek word, in any form */
    const w = E.lookup(text).words[0];
    const hits = w ? w.hits.concat(w.enclitic ? w.enclitic.hits : []) : [];
    const roots = [...new Set(hits.map(x => x.h.lat))].map(k => ALL.find(e => e.key === k)).filter(Boolean);
    if (roots.length) { open(roots[0]); if (roots.length > 1) others(roots.slice(1), 'Or did you mean'); return; }
    /* an English word: the roots whose lists have it */
    if (/^[a-z\- ]+$/i.test(text)) {
      const en = ALL.filter(e => e.words.some(x => DV.sameWord(x, text)));
      const comp = (DV.COMPOUNDS[text.toLowerCase()] || []).map(k => ALL.find(e => e.key === k)).filter(Boolean);
      const found = [...new Set(en.concat(comp))];
      if (found.length) {
        open(found[0], text);
        if (found.length > 1) others(found.slice(1), `“${esc(text)}” also comes from`);
        return;
      }
    }
    if (hits.length) { msg.innerHTML = `<span class="lat">${escF(hits[0].h.dict)}</span> is on the word lists, but I do not have any English words from it yet.`; return; }
    msg.innerHTML = `I could not find “${esc(text)}”. Type a ${GREEK ? 'Greek' : 'Latin'} word (any form), or an English word that comes from one.`;
  }
  function others(list, lead) {
    msg.innerHTML = `${lead} ${list.map(e => `<button type="button" class="hx-alt lat" data-k="${esc(e.key)}">${escF(e.key)}</button>`).join(', ')}?`;
    msg.querySelectorAll('.hx-alt').forEach(b => b.addEventListener('click', () => { msg.innerHTML = ''; open(ALL.find(e => e.key === b.dataset.k)); }));
  }
  /* a root made from another root (iratus from ira): point to the other tree */
  function family(e) {
    const F = DV.FAMILY || {}, up = F[e.key] && ALL.find(x => x.key === F[e.key]), down = ALL.filter(x => F[x.key] === e.key);
    const btn = x => `<button type="button" class="hx-alt lat" data-k="${esc(x.key)}">${escF(x.key)}</button>`;
    const bits = [];
    if (up) bits.push(`<span class="lat">${escF(e.key)}</span> itself comes from ${btn(up)}, so its English words are linked to ${escF(up.key)} too.`);
    if (down.length) bits.push(`See also ${down.map(btn).join(', ')}, which ${down.length > 1 ? 'come' : 'comes'} from <span class="lat">${escF(e.key)}</span> and ${down.length > 1 ? 'have' : 'has'} English words of ${down.length > 1 ? 'their' : 'its'} own.`);
    if (!bits.length) return;
    msg.innerHTML = bits.join(' ');
    msg.querySelectorAll('.hx-alt').forEach(b => b.addEventListener('click', () => { msg.innerHTML = ''; open(ALL.find(x => x.key === b.dataset.k)); }));
  }
  function open(e, pickWord) {
    if (!e) return;
    const h = headOf(e.key), stems = stemsOf(e, h);
    cur = { e, h, stems, parts: {} };
    try { const u = new URL(location.href); u.searchParams.set('q', e.key); history.replaceState(null, '', u); } catch (x) {}
    /* the branches: one for each prefix, biggest first; words with no prefix together */
    const groups = new Map();
    e.words.forEach(w => {
      const s = split(w, stems); cur.parts[w] = s;
      const k = s.pre ? s.pre.k : s.preText ? '+' : '';
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(w);
    });
    const order = [...groups.keys()].sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a === '+' ? 1 : b === '+' ? -1 : groups.get(b).length - groups.get(a).length));
    /* put the biggest branch in the middle of the tree */
    const mid = [];
    order.forEach((k, i) => { if (i % 2) mid.push(k); else mid.unshift(k); });
    const leaf = w => { const s = cur.parts[w]; return `<button type="button" class="dt-leaf" data-w="${esc(w)}">${esc(s.preText)}<span class="dt-root">${esc(s.stem)}</span>${esc(s.sufText)}</button>`; };
    const meaning = h ? h.en : (e.meaning || '');
    /* the spellings of the root that turn up most in its English words */
    function lookFor() {
      const n = {};
      Object.values(cur.parts).forEach(s => { const k = low(s.stem); n[k] = (n[k] || 0) + 1; });
      const ks = Object.keys(n).sort((a, b) => n[b] - n[a]);
      return ks.filter((k, i) => !i || n[k] > 1).slice(0, 3).map(k => k + '-').join(', ');
    }
    tree.hidden = false;
    tree.innerHTML = `<div class="dt-crown">${mid.map(k => {
        const p = k && PRE.find(x => x.k === k);
        return `<div class="dt-branch"><span class="dt-bh">${p ? `${esc(k)}- <small>(${esc(p.m)})</small>` : k === '+' ? 'joined to another word' : 'the root on its own'}</span><div class="dt-leaves">${groups.get(k).map(leaf).join('')}</div></div>`;
      }).join('')}</div>
      <div class="dt-trunk" aria-hidden="true"></div>
      <div class="dt-base"><div class="dt-rootword"><span class="lat">${escF(h ? h.dict : e.key)}</span><span class="dt-m">${esc(meaning)}</span><span class="dt-s">${e.words.length} English words${lookFor() ? ` · look for <b>${esc(lookFor())}</b>` : ''}</span></div></div>`;
    info.innerHTML = '';
    msg.innerHTML = ''; family(e);
    if (pickWord) { const b = [...tree.querySelectorAll('.dt-leaf')].find(x => DV.sameWord(x.dataset.w, pickWord)); if (b) explain(b); }
  }
  function explain(b) {
    tree.querySelectorAll('.dt-leaf').forEach(x => x.setAttribute('aria-pressed', x === b));
    const w = b.dataset.w, s = cur.parts[w], h = cur.h;
    const also = DV.otherRoots(cur.e, w).map(k => ALL.find(x => x.key === k)).filter(Boolean);
    /* a word made from two roots (aqueduct, telephone): find the other root in what is left */
    const other = (txt) => {
      for (const x of also) {
        const hx = headOf(x.key), st = stemsOf(x, hx).find(t => t.length >= 3 && low(txt).includes(t));
        if (st) return { x, hx };
      }
      return null;
    };
    const mean = (hh, key) => hh ? hh.en.replace(/^I /, '').replace(/, I /g, ', ') : key;
    const preO = s.preText && !s.pre ? other(s.preText) : null, sufO = s.sufText && !(s.suf && s.suf.m) ? other(s.sufText) : null;
    const bits = [];
    if (s.preText) bits.push(`<span class="dt-part pre">${esc(s.preText)}</span>` + (s.pre ? ` = ${esc(s.pre.m)}` : preO ? ` = ${esc(mean(preO.hx, preO.x.key))} (<span class="lat">${escF(preO.x.key)}</span>)` : ''));
    bits.push(`<span class="dt-part st">${esc(s.stem)}</span> = ${esc(mean(h, cur.e.key))} (<span class="lat">${escF(cur.e.key)}</span>)`);
    if (s.sufText) bits.push(`<span class="dt-part suf">${esc(s.sufText)}</span>` + (s.suf && s.suf.m ? ` = ${esc(s.suf.m)}` : sufO ? ` = ${esc(mean(sufO.hx, sufO.x.key))} (<span class="lat">${escF(sufO.x.key)}</span>)` : ''));
    info.innerHTML = `<div class="dt-note"><b>${esc(w)}</b>: ${s.preText ? `<span class="dt-part pre">${esc(s.preText)}</span> + ` : ''}<span class="dt-part st">${esc(s.stem)}</span>${s.sufText ? ` + <span class="dt-part suf">${esc(s.sufText)}</span>` : ''}
      <p class="dt-sum">${bits.join(' · ')}</p>
      ${also.length ? `<p class="dt-alsofrom">Made from two roots: see the tree for ${also.map(x => `<button type="button" data-k="${esc(x.key)}" class="lat">${escF(x.key)}</button>`).join(' and ')} too.</p>` : ''}
      <p class="muted small">Can you work out what it means from its parts? Check in an English dictionary.</p></div>`;
    info.querySelectorAll('[data-k]').forEach(x => x.addEventListener('click', () => open(ALL.find(e => e.key === x.dataset.k))));
  }
  tree.addEventListener('click', ev => { const b = ev.target.closest('.dt-leaf'); if (b) explain(b); });
  $('[data-a=next]').addEventListener('click', () => { const p = pool().filter(e => !cur || e.key !== cur.e.key); const e = LC.pick(p); msg.innerHTML = ''; q.value = ''; open(ALL.find(x => x.key === e.key) || e); });
  $('.hx-find').addEventListener('submit', ev => { ev.preventDefault(); go(q.value); if (matchMedia('(pointer: coarse)').matches) q.blur(); });

  list();
  const P = new URLSearchParams(location.search);
  go(P.get('q') || o.start);
};
})(window);
