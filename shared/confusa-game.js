/* =====================================================================
   EASILY CONFUSED WORDS: a battle game.
   Latin: Hannibal ad portas! (hannibal/): the legions against Hannibal.
   Greek: Οἱ Πέρσαι (greek/persai/): the Greeks against the Persians.

   Each turn the pupil chooses how hard a question to take:
     easy   - a word as it is in the list: which of the pair is it?
     medium - the pair plus look-alike words from the rest of the list,
              and the false friends (amici falsi)
     hard   - a different FORM of one of the words (cepimus, libros,
              iratos...): what does it mean, or which word is it from?
   A right answer damages the enemy (more for harder questions, which also
   score more points); a wrong answer lets the enemy strike back.

   The word list is in shared/confusa.js (Latin) or greek/shared/confusa.js
   (Greek), which the teacher edits on the Verba Confusa page. The forms of
   each word come from the Word Lookup (lookup-latin.js / lookup-greek.js),
   so the games and the lookup always agree.

   ConfusaGame({ engine, sets, falsi, lang, ...theme }) - see hannibal/index.html.
   ===================================================================== */
(function (root) {
'use strict';
const UI = root.UI;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const first = en => String(en).split(';')[0].trim();
const normEn = s => String(s).toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z/ ]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set(['i', 'a', 'the', 'to', 'of', 'am', 'is', 'he', 'she', 'it', 'he/she/it', 'by', 'with', 'from', 'for', 'and', 'or', 'o', 'well', 'you', 'we', 'they', 'sg', 'pl']);
const sigWords = s => normEn(s).split(/[ /]/).filter(w => w && !STOP.has(w));
const overlap = (a, b) => { const B = sigWords(b); return sigWords(a).some(w => B.includes(w)); };
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

/* ---------------------------------------------------------------------
   THE QUESTION MAKER (no page needed: also used by the teacher's page to
   check each word, and by the tests)
   --------------------------------------------------------------------- */
function Maker(o) {
  const E = o.engine, K = E.key;
  const look = s => { try { const r = E.lookup(s).words[0]; return (r && r.hits) || []; } catch (e) { return []; } };
  /* the headword a word in the list belongs to: the one whose meaning fits best */
  function resolve(w) {
    const f = String(w.lat).split('/')[0].trim(), hits = look(f);
    if (!hits.length) return null;
    const score = x => (overlap(x.h.en, w.en) ? 10 : 0) + (K(String(x.h.dict).split(',')[0]) === K(f) ? 3 : 0) + (x.h.forms && x.h.forms.length > 1 ? 1 : 0);
    const best = hits.slice().sort((a, b) => score(b) - score(a))[0];
    return best.h;
  }
  const words = [], byLat = {};
  function wordOf(w) {
    const k = K(w.lat) + '|' + normEn(w.en);
    if (!byLat[k]) { const h = resolve(w); byLat[k] = { lat: w.lat, en: w.en, h, tier: h ? h.tier : o.unknownTier, key: K(String(w.lat).split('/')[0]) }; words.push(byLat[k]); }
    return byLat[k];
  }
  const sets = (o.sets || []).filter(s => s && s.w && s.w.length >= 2).map((s, i) => ({ i, w: s.w.filter(w => w && w.lat && w.en).map(wordOf) })).filter(s => s.w.length >= 2);
  const falsi = (o.falsi || []).filter(f => f && f.lat && f.en && f.not).map(f => Object.assign({ tier: (resolve(f) || { tier: o.unknownTier }).tier }, f));
  const setTier = s => Math.max(...s.w.map(w => w.tier));

  /* Is a word in the list within a level? Its headword must be on the level's
     list, and a word given as a FORM (erat, posui, misit/miserunt, sto/steti)
     must be a tense and case the level has met: erat is the imperfect of sum,
     so it is not a Year 5 or Year 6 word even though sum is. */
  const TENSE_WORD = { pres: 'present', impf: 'imperfect', perf: 'perfect', fut: 'future', plup: 'pluperfect', aor: 'aorist' };
  const TENSE_WORDS = Object.values(TENSE_WORD);
  function partOK(w, part, lv) {
    const h = w.h, k = K(part);
    if (!h || !h.dict) return true;
    const dict = String(h.dict).split(/,\s*/).map(x => K(x.replace(/\(.*?\)|\b(m|f|n)\.$/g, '').trim()));
    const di = dict.indexOf(k);
    const isVerb = /verb/.test(h.pos || '');
    /* the dictionary form is always fine; a verb's perfect (and supine) principal parts need the perfect tense */
    if (di === 0 || (di > 0 && !isVerb)) return true;
    if (di >= 2 && isVerb) return !lv.tenses || lv.tenses.includes('perf');
    if (di === 1) return true;
    let parses = [];
    look(part).forEach(x => { if (x.h === h) parses = parses.concat(x.parses.map(p => String(p.p || ''))); });
    if (!parses.length) return true;
    return parses.some(p => {
      const t = TENSE_WORDS.find(tw => new RegExp('\\b' + tw + '\\b').test(p) && !(tw === 'perfect' && /pluperfect/.test(p)));
      if (t && lv.tenses && !lv.tenses.some(x => TENSE_WORD[x] === t)) return false;
      if (/subjunctive|passive|participle|optative/.test(p) && (lv.tier || 0) < 4) return false;
      const cs = ['nominative', 'vocative', 'accusative', 'genitive', 'dative', 'ablative'].filter(c => p.includes(c));
      if (cs.length && lv.cases && !cs.some(c => lv.cases.includes(c))) return false;
      return true;
    });
  }
  /* a level can keep to some kinds of word: Year 5 part 1 has only 1st declension
     nouns, 1st and 2nd conjugation verbs and sum ({ only: ['1st declension noun', …] },
     matched against the start of the Word Lookup's description of the word) */
  const kindOK = (w, lv) => !lv.only || (!!w.h && lv.only.some(k => String(w.h.cls || '').startsWith(k) || (w.h.dict && String(w.h.dict).split(',')[0] === k)));
  const wordFits = (w, lv) => !lv || (w.tier <= lv.tier && kindOK(w, lv) && String(w.lat).split('/').every(p => partOK(w, p.trim(), lv)));
  const setFits = (s, lv) => s.w.every(w => wordFits(w, lv));

  /* the forms used for hard questions at this level */
  function formsOf(w, lv) {
    if (!w.h || !w.h.forms || /preposition|conjunction|adverb|particle|interjection/.test(w.h.pos)) return [];
    return w.h.forms.filter(x => {
      const g = x.group || {};
      if (g.g === 'Forms') return /native|cusative|nitive|dative|ablative/.test(x.p) && (!lv.cases || lv.cases.some(c => String(x.p).includes(c)));
      if (/^Indicative( active)?$/.test(g.g) && g.t) return lv.tenses.includes(g.t);
      return false;
    }).filter(x => K(x.f) !== w.key && !/\s/.test(x.f) && !/^vocative/.test(x.p));
  }
  const inflects = (w, lv) => formsOf(w, lv).length > 0;

  /* only the pairs the level has met (never the whole list, which would put
     CE words in front of Year 5) */
  function poolFor(lv) {
    if (lv.tier >= 99) return sets.slice();
    return sets.filter(s => setFits(s, lv));
  }
  /* look-alike words from elsewhere in the list, closest spelling first:
     only words the level has met, so the extra options never need a word
     the pupils have not learnt yet */
  function lookalikes(w, not, n, lv) {
    const fits = lv && lv.tier < 99 ? x => wordFits(x, lv) : () => true;
    return words.filter(x => fits(x) && !not.some(y => y === x || y.key === x.key || overlap(y.en, x.en)))
      .map(x => [x, lev(w.key, x.key) + Math.random() * 1.5]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  }
  const uniqOpts = a => { const seen = new Set(); return a.filter(x => { const k = String(x).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); };
  const showLat = w => w.lat;

  /* every meaning a form could have (so a wrong option is never also right) */
  function meaningsOfForm(f) {
    const out = new Set();
    look(f).forEach(x => x.parses.forEach(p => String(p.en || '').split(';').forEach(e => out.add(normEn(e)))));
    return out;
  }
  function headsOfForm(f) { return look(f).map(x => x.h); }

  function easy(s) {
    const t = pick(s.w), others = s.w.filter(w => w !== t);
    if (Math.random() < .6) {
      return { kind: 'easy', set: s, ask: o.t.whatMeans, prompt: showLat(t), lat: true, answer: t.en, options: shuffle(uniqOpts([t.en].concat(others.map(w => w.en)))),
        explain: s.w.map(w => `<b class="${o.latClass}">${esc(w.lat)}</b> = ${esc(w.en)}`).join(' · ') };
    }
    return { kind: 'easy', set: s, ask: o.t.whichWord, prompt: t.en, lat: false, optLat: true, answer: showLat(t), options: shuffle(uniqOpts([showLat(t)].concat(others.map(showLat)))),
      explain: s.w.map(w => `<b class="${o.latClass}">${esc(w.lat)}</b> = ${esc(w.en)}`).join(' · ') };
  }
  function falsoQ(f, hard, lv) {
    const decoys = hard ? lookalikes({ key: K(f.lat), en: f.en }, [], 4, lv).map(w => w.en).filter(e => !overlap(e, f.en) && !overlap(e, f.not)).slice(0, 2) : [];
    return { kind: hard ? 'medium' : 'easy', falso: f, ask: o.t.falseFriend, prompt: f.lat, lat: true, answer: f.en, options: shuffle(uniqOpts([f.en, f.not].concat(decoys))),
      explain: `<b class="${o.latClass}">${esc(f.lat)}</b> ${esc(o.t.doesNotMean)} “${esc(f.not)}”: it means “${esc(f.en)}”.` };
  }
  function medium(s, lv) {
    const t = pick(s.w), others = s.w.filter(w => w !== t);
    const extra = lookalikes(t, s.w, 4 - s.w.length, lv);
    const all = s.w.concat(extra);
    const explain = all.map(w => `<b class="${o.latClass}">${esc(w.lat)}</b> = ${esc(w.en)}`).join(' · ');
    if (Math.random() < .5) {
      return { kind: 'medium', set: s, ask: o.t.whatMeans, prompt: showLat(t), lat: true, answer: t.en, options: shuffle(uniqOpts([t.en].concat(others.concat(extra).map(w => w.en)))), explain };
    }
    return { kind: 'medium', set: s, ask: o.t.whichWord, prompt: t.en, lat: false, optLat: true, answer: showLat(t), options: shuffle(uniqOpts([showLat(t)].concat(others.concat(extra).map(showLat)))), explain };
  }
  /* hard: a form of one of the words */
  function hard(s, lv) {
    const cands = shuffle(s.w.filter(w => inflects(w, lv)));
    for (const t of cands) {
      const others = s.w.filter(w => w !== t);
      const fs = shuffle(formsOf(t, lv));
      for (const x of fs.slice(0, 12)) {
        const heads = headsOfForm(x.f);
        /* the form must not also be a form of another word in the set */
        if (others.some(w => w.h && heads.includes(w.h)) || others.some(w => w.key === K(x.f))) continue;
        const right = first(x.en), valid = meaningsOfForm(x.f);
        const translates = normEn(right) !== normEn(first(t.h.en)) && !(x.group && x.group.g === 'Forms' && t.h.pos === 'adjective');
        if (translates) {
          /* the same form of the other word(s), then other forms of the same word */
          const wrong = [];
          others.forEach(w => {
            const same = formsOf(w, lv).filter(y => y.p === x.p);
            const alt = same.length ? same : formsOf(w, lv);
            if (alt.length) wrong.push(first(pick(alt).en)); else wrong.push(w.en);
          });
          shuffle(fs).forEach(y => { if (wrong.length < 3) wrong.push(first(y.en)); });
          const opts = uniqOpts([right].concat(wrong.filter(e => !valid.has(normEn(e)) && normEn(e) !== normEn(right)))).slice(0, 4);
          if (opts.length < 3) continue;
          return { kind: 'hard', set: s, ask: o.t.whatForm, prompt: x.f, lat: true, answer: right, options: shuffle(opts),
            explain: `<b class="${o.latClass}">${esc(x.f)}</b> is ${esc(x.p)} of <b class="${o.latClass}">${esc(o.dictOf(t.h))}</b> (${esc(t.h.en)}). ${others.map(w => `Not <b class="${o.latClass}">${esc(w.lat)}</b> (${esc(w.en)}).`).join(' ')}` };
        }
        /* adjectives and the like: which word is this a form of? */
        const label = w => `${w.lat} (${w.en})`;
        const extra = lookalikes(t, s.w, Math.max(0, 3 - s.w.length), lv).filter(w => !(w.h && heads.includes(w.h)));
        const opts = uniqOpts([label(t)].concat(others.concat(extra).map(label)));
        if (opts.length < 2) continue;
        return { kind: 'hard', set: s, ask: o.t.fromWhich, prompt: x.f, lat: true, answer: label(t), options: shuffle(opts),
          explain: `<b class="${o.latClass}">${esc(x.f)}</b> is ${esc(x.p)} of <b class="${o.latClass}">${esc(o.dictOf(t.h))}</b> (${esc(t.h.en)}).` };
      }
    }
    return null;
  }
  return { sets, falsi, words, setTier, wordFits, setFits, poolFor, formsOf, inflects, easy, medium, hard, falsoQ, resolve };
}

/* ---------------------------------------------------------------------
   THE ART: drawn here, no images needed. Everything faces the middle.
   --------------------------------------------------------------------- */
const ART = {};
function person(p) {
  /* p: { skin, tunic, trim, legs, hair, beard, helm, crest, shield, sfill, semb, weapon, cloak, patch } in a 120x160 box, facing right */
  const sk = p.skin || '#e8b98c', tu = p.tunic || '#b33a2e';
  const head = `<circle cx="62" cy="38" r="14" fill="${sk}" stroke="#3a2a1a" stroke-width="2"/>
    <circle cx="68" cy="36" r="1.8" fill="#2a1d10"/>${p.patch ? '<path d="M56 30 L76 34" stroke="#1d150c" stroke-width="2"/><ellipse cx="68" cy="36" rx="4.5" ry="3.5" fill="#1d150c"/>' : ''}
    <path d="M64 45 q4 2 8 -1" stroke="#3a2a1a" stroke-width="1.6" fill="none"/>`;
  const hair = p.hair ? `<path d="M48 36 q-2 -20 16 -20 q14 0 14 14 l-6 -4 q-8 -6 -18 0 q-2 6 -4 22 z" fill="${p.hair}" stroke="#3a2a1a" stroke-width="1.5"/>${p.longHair ? `<path d="M48 34 q-6 18 2 30 l6 -6 q-4 -10 -2 -22z" fill="${p.hair}" stroke="#3a2a1a" stroke-width="1.5"/>` : ''}` : '';
  const beard = p.beard ? `<path d="M52 42 q10 20 22 4 q-2 10 -10 12 q-10 0 -12 -16z" fill="${p.beard}" stroke="#3a2a1a" stroke-width="1.4"/>` : p.moustache ? `<path d="M60 44 q6 -4 14 1 q-4 6 -6 1 q-4 4 -8 -2z" fill="${p.moustache}"/>` : '';
  const helm = {
    galea: `<path d="M47 36 q0 -22 16 -22 q16 0 16 20 l-4 0 q-1 -8 -12 -9 q-10 0 -12 12z" fill="#c9a24a" stroke="#5b4313" stroke-width="2"/><path d="M48 36 l-4 14 l8 -2z" fill="#c9a24a" stroke="#5b4313" stroke-width="1.5"/>${p.crest ? `<path d="M50 18 q12 -16 28 -2 l-4 4 q-10 -8 -22 2z" fill="${p.crest}" stroke="#5b1a12" stroke-width="1.5"/>` : ''}`,
    crested: `<path d="M47 38 q-2 -24 16 -24 q17 0 16 22 l-6 2 l0 10 l-4 0 l0 -14 q-6 -4 -14 0 l0 18 l-8 -2z" fill="#c78a2c" stroke="#5b4313" stroke-width="2"/><path d="M46 16 q16 -16 34 0 l-4 4 q-12 -10 -26 0z" fill="${p.crest || '#2a2a2a'}" stroke="#222" stroke-width="1.5"/>`,
    cap: `<path d="M48 32 q2 -18 16 -18 q14 0 14 16 q-14 -6 -30 2z" fill="${p.capCol || '#e8d9b8'}" stroke="#3a2a1a" stroke-width="1.6"/>`,
    tiara: `<path d="M49 30 q0 -22 14 -24 q14 2 14 24 q-14 -4 -28 0z" fill="${p.capCol || '#6b4a9e'}" stroke="#2a1d3a" stroke-width="1.6"/><path d="M48 30 q-4 16 4 24" stroke="${p.capCol || '#6b4a9e'}" stroke-width="6" fill="none"/>`,
    turban: `<path d="M47 34 q-2 -18 16 -18 q18 0 16 18 q-16 -8 -32 0z" fill="${p.capCol || '#f3ead2'}" stroke="#3a2a1a" stroke-width="1.6"/><path d="M50 26 q12 -6 26 0" stroke="#b8a77a" stroke-width="2" fill="none"/>`,
    crown: `<path d="M49 30 l2 -16 l6 8 l6 -10 l6 10 l6 -8 l2 16z" fill="#e6c14a" stroke="#6b4c0c" stroke-width="1.6"/>`
  }[p.helm] || '';
  const cloak = p.cloak ? `<path d="M50 56 q-22 30 -16 70 l18 -6 l4 -60z" fill="${p.cloak}" stroke="#3a1a10" stroke-width="1.5"/>` : '';
  const body = `${cloak}<path d="M48 54 h28 l6 52 h-40z" fill="${tu}" stroke="#3a1a10" stroke-width="2"/>
    ${p.armour ? `<path d="M50 56 h24 l2 30 h-28z" fill="${p.armour}" stroke="#4a3a1a" stroke-width="1.6"/><path d="M50 66 h26 M50 74 h26 M49 82 h28" stroke="#4a3a1a" stroke-width="1.2"/>` : ''}
    ${p.trim ? `<path d="M42 104 h40" stroke="${p.trim}" stroke-width="4"/>` : ''}
    <path d="M52 106 l-4 34 M72 106 l4 34" stroke="${p.legs || sk}" stroke-width="7" stroke-linecap="round"/>
    <path d="M42 142 h12 M72 142 h12" stroke="#5a3a1a" stroke-width="5" stroke-linecap="round"/>`;
  const weapon = {
    gladius: `<path d="M84 74 l26 -22" stroke="#d9dde2" stroke-width="5" stroke-linecap="round"/><path d="M82 72 l6 6" stroke="#6b4a22" stroke-width="5"/>`,
    spear: `<path d="M88 130 L100 6" stroke="#7a5228" stroke-width="3.5"/><path d="M100 2 l-5 12 l9 1z" fill="#cfd4da" stroke="#555" stroke-width="1"/>`,
    javelin: `<path d="M80 98 L112 20" stroke="#7a5228" stroke-width="3"/><path d="M113 16 l-6 9 l7 2z" fill="#cfd4da" stroke="#555" stroke-width="1"/>`,
    sling: `<path d="M82 76 q14 -40 30 -50" stroke="#8a6a3a" stroke-width="2" fill="none"/><circle cx="112" cy="26" r="4" fill="#8a8a8a" stroke="#444"/>`,
    falcata: `<path d="M84 76 q14 -6 22 -26 q2 8 -6 20 q-8 10 -14 10z" fill="#d9dde2" stroke="#555" stroke-width="1.4"/>`,
    longsword: `<path d="M84 80 l30 -46" stroke="#d9dde2" stroke-width="4.5" stroke-linecap="round"/><path d="M80 76 l8 6" stroke="#6b4a22" stroke-width="5"/>`,
    bow: `<path d="M96 30 q22 40 0 80" stroke="#7a5228" stroke-width="3.5" fill="none"/><path d="M96 30 L96 110" stroke="#ddd" stroke-width="1"/>`,
    staff: `<path d="M88 140 L96 30" stroke="#7a5228" stroke-width="3.5"/><circle cx="96" cy="28" r="5" fill="#e6c14a"/>`
  }[p.weapon] || '';
  const arm = `<path d="M74 60 q8 10 10 16" stroke="${sk}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  const shield = {
    scutum: `<rect x="22" y="52" width="34" height="62" rx="8" fill="${p.sfill || '#b33a2e'}" stroke="#5b1a12" stroke-width="2.5"/><circle cx="39" cy="83" r="6" fill="#d8b44a" stroke="#5b4313"/><path d="M39 56 v20 M39 90 v20" stroke="#d8b44a" stroke-width="2.5"/><path d="M27 62 q12 -10 24 0 M27 104 q12 10 24 0" stroke="#d8b44a" stroke-width="2" fill="none"/>`,
    oval: `<ellipse cx="38" cy="84" rx="16" ry="34" fill="${p.sfill || '#3e7a4a'}" stroke="#1d3a22" stroke-width="2.5"/><path d="M38 52 v64" stroke="#cdb67a" stroke-width="3"/><ellipse cx="38" cy="84" rx="5" ry="8" fill="#cdb67a"/>`,
    round: `<circle cx="38" cy="82" r="26" fill="${p.sfill || '#c78a2c'}" stroke="#5b3a13" stroke-width="3"/><circle cx="38" cy="82" r="20" fill="none" stroke="#f3dc9a" stroke-width="2"/>${p.semb || ''}`,
    crescent: `<path d="M16 64 q22 -12 44 0 q-4 30 -22 40 q-18 -10 -22 -40z" fill="${p.sfill || '#d8c49a'}" stroke="#5b4313" stroke-width="2.5"/><path d="M24 64 q14 -6 28 0" stroke="#5b4313" stroke-width="1.5" fill="none"/>`,
    wicker: `<path d="M20 60 h36 l-4 56 h-28z" fill="${p.sfill || '#b9945a'}" stroke="#5b4313" stroke-width="2.5"/><path d="M22 70 h32 M22 80 h32 M23 90 h30 M23 100 h30 M24 110 h28" stroke="#7a5a2a" stroke-width="1.5"/>`
  }[p.shield] || '';
  return `<g class="fig-body">${body}${head}${hair}${beard}${helm}${arm}${weapon}${shield}</g>`;
}
function wrap(inner, flip, vb) { return `<svg viewBox="${vb || '0 0 120 160'}" class="${flip ? 'flip' : ''}" aria-hidden="true">${inner}</svg>`; }
function rider(p) {
  return `<g><path d="M14 110 q-4 -30 22 -34 h44 q18 -2 24 -20 l10 -4 l4 10 q-6 8 -8 18 q-4 18 -18 24 l-2 34 h-7 l-2 -28 h-40 l-4 28 h-7 l0 -30z" fill="${p.horse || '#8a5a2b'}" stroke="#3a2210" stroke-width="2"/>
    <path d="M104 52 l-6 -10 l-4 12" fill="${p.horse || '#8a5a2b'}" stroke="#3a2210" stroke-width="1.5"/><circle cx="108" cy="62" r="1.8" fill="#1d1208"/>
    <path d="M14 82 q-10 6 -12 24" stroke="#3a2210" stroke-width="4" fill="none"/>
    <path d="M48 80 h22 l4 -30 h-26z" fill="${p.tunic}" stroke="#3a1a10" stroke-width="2"/>
    <circle cx="60" cy="38" r="11" fill="${p.skin}" stroke="#3a2a1a" stroke-width="2"/><circle cx="65" cy="36" r="1.6" fill="#1d1208"/>
    ${p.helm === 'tiara' ? `<path d="M49 34 q0 -18 11 -20 q12 2 12 20 q-12 -4 -23 0z" fill="${p.capCol}" stroke="#2a1d3a" stroke-width="1.5"/><path d="M50 34 q-3 12 3 20" stroke="${p.capCol}" stroke-width="5" fill="none"/>` : `<path d="M48 36 q-2 -16 12 -16 q12 0 12 14 q-12 -6 -24 2z" fill="${p.hair || '#1d1208'}" stroke="#1d1208" stroke-width="1"/>`}
    <path d="M60 82 l-4 22" stroke="${p.skin}" stroke-width="6" stroke-linecap="round"/>
    <path d="M66 58 L114 8" stroke="#7a5228" stroke-width="3"/><path d="M116 4 l-9 5 l4 5z" fill="#cfd4da"/>
    ${p.shield ? `<circle cx="44" cy="64" r="13" fill="${p.sfill || '#d8c49a'}" stroke="#5b4313" stroke-width="2"/>` : ''}</g>`;
}
function elephant(p) {
  return `<g><path d="M10 120 q-6 -60 50 -64 q40 -2 58 20 q12 14 8 34 q10 18 0 36 l-8 -2 q6 -14 -2 -26 l-2 46 h-14 l-2 -30 h-48 l-2 30 h-14 l-2 -30 q-12 -4 -22 -14z" fill="${p.hide || '#8f8f95'}" stroke="#3a3a40" stroke-width="2.5"/>
    <path d="M96 66 q-14 4 -12 34 q10 0 18 -14z" fill="${p.ear || '#7d7d85'}" stroke="#3a3a40" stroke-width="2"/>
    <circle cx="114" cy="80" r="2.5" fill="#1d1d22"/>
    <path d="M122 100 q14 6 10 22" stroke="#f6f1e2" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M30 56 h48 v-26 h-48z" fill="${p.tower || '#9a6a32'}" stroke="#4a2e10" stroke-width="2"/><path d="M30 38 h48 M42 30 v26 M54 30 v26 M66 30 v26" stroke="#4a2e10" stroke-width="1.4"/>
    <path d="M24 64 q30 14 66 0 l0 14 q-34 12 -66 0z" fill="${p.cloth || '#b33a2e'}" stroke="#5b1a12" stroke-width="1.6"/>
    <circle cx="48" cy="20" r="8" fill="#c58a5c" stroke="#3a2a1a" stroke-width="1.5"/><path d="M40 18 q8 -12 16 0" fill="#2a1d10"/>
    <path d="M56 22 L72 0" stroke="#7a5228" stroke-width="2.5"/></g>`;
}
function ship(p) {
  return `<g><path d="M4 104 h150 l-14 22 h-118z" fill="${p.hull || '#6b4a2a'}" stroke="#2e1d0c" stroke-width="2.5"/><path d="M150 104 l14 -8 l-4 12z" fill="#b9a56a" stroke="#2e1d0c"/>
    <circle cx="140" cy="112" r="3" fill="#fff" stroke="#222"/><circle cx="141" cy="112" r="1.5" fill="#222"/>
    <path d="M18 126 l-8 14 M34 126 l-8 14 M50 126 l-8 14 M66 126 l-8 14 M82 126 l-8 14 M98 126 l-8 14 M114 126 l-8 14" stroke="#7a5228" stroke-width="2.5"/>
    <path d="M80 104 V20" stroke="#5a3a1a" stroke-width="4"/><path d="M80 24 q40 20 0 66 q-40 -40 0 -66z" fill="${p.sail || '#e9dcc0'}" stroke="#6b5a3a" stroke-width="2"/>${p.emblem || ''}
    <path d="M0 140 q20 -8 40 0 t40 0 t40 0 t40 0" stroke="#5aa0d0" stroke-width="5" fill="none"/></g>`;
}
ART.legionary = () => wrap(person({ skin: '#e6b48a', tunic: '#b33a2e', armour: '#b9bfc6', helm: 'galea', crest: '#c0392b', shield: 'scutum', weapon: 'gladius', legs: '#e6b48a' }));
ART.hoplite = () => wrap(person({ skin: '#e2b086', tunic: '#7a2e2a', armour: '#d6a84a', helm: 'crested', crest: '#2b2b2b', shield: 'round', sfill: '#b8862c', semb: '<g fill="#3a2210">' + [0, 45, 90, 135, 180, 225, 270, 315].map(d => `<circle cx="${(38 + 12 * Math.cos(d * Math.PI / 180)).toFixed(1)}" cy="${(82 + 12 * Math.sin(d * Math.PI / 180)).toFixed(1)}" r="2.6"/>`).join('') + '<circle cx="38" cy="82" r="4.5"/></g>', weapon: 'spear', beard: '#4a2e1a' }));
ART.numidian = () => wrap(rider({ horse: '#6b4123', tunic: '#e8dcc0', skin: '#7a4e2e', hair: '#1d1208', shield: true, sfill: '#c9b48a' }), true, '0 0 130 160');
ART.gaul = () => wrap(person({ skin: '#f0c8a0', tunic: '#3a7a5a', trim: '#d8b44a', legs: '#7a5a3a', hair: '#d6a24a', longHair: true, moustache: '#c98a2a', shield: 'oval', sfill: '#3e7a4a', weapon: 'longsword' }), true);
ART.slinger = () => wrap(person({ skin: '#d9a679', tunic: '#e8dcc0', hair: '#3a2210', beard: '#3a2210', weapon: 'sling', helm: 'cap', capCol: '#a88a5a' }), true);
ART.african = () => wrap(person({ skin: '#7a4e2e', tunic: '#c9a65a', armour: '#9a9fa6', helm: 'galea', shield: 'round', sfill: '#9a6a32', weapon: 'spear' }), true);
ART.iberian = () => wrap(person({ skin: '#dba47a', tunic: '#f3ecdc', trim: '#7a2a6a', helm: 'cap', capCol: '#5a3a2a', shield: 'round', sfill: '#7a2a2a', weapon: 'falcata', hair: '#2a1d10' }), true);
ART.elephant = () => wrap(elephant({}), true, '0 0 140 160');
ART.hannibal = () => wrap(person({ skin: '#c98e62', tunic: '#5a2a6a', armour: '#d6b45a', cloak: '#7a1f3a', helm: 'crested', crest: '#e8e0d0', beard: '#2a1d10', weapon: 'longsword', shield: 'round', sfill: '#7a1f3a', semb: '<path d="M38 66 l4 10 h10 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 h10z" fill="#e6c14a"/>', patch: true }), true);
ART.archer = () => wrap(person({ skin: '#c98e62', tunic: '#6b4a9e', trim: '#e6c14a', legs: '#b8862c', helm: 'tiara', capCol: '#e8dcc0', beard: '#1d1208', weapon: 'bow', shield: 'wicker' }), true);
ART.immortal = () => wrap(person({ skin: '#c98e62', tunic: '#9e3a6a', trim: '#e6c14a', legs: '#d6b45a', helm: 'turban', capCol: '#f3ead2', beard: '#1d1208', weapon: 'spear', shield: 'crescent', sfill: '#b9945a' }), true);
ART.marine = () => wrap(person({ skin: '#c98e62', tunic: '#2a5a8a', armour: '#b9bfc6', helm: 'cap', capCol: '#8a6a3a', beard: '#2a1d10', weapon: 'javelin', shield: 'wicker', sfill: '#9a7a4a' }), true);
ART.persianship = () => wrap(ship({ sail: '#d9c27a', hull: '#5a3a2a', emblem: '<circle cx="80" cy="58" r="12" fill="#b33a2e"/><path d="M80 48 v20 M70 58 h20" stroke="#e6c14a" stroke-width="2.5"/>' }), true, '0 0 170 150');
ART.cavalry = () => wrap(rider({ horse: '#d9d2c2', tunic: '#6b4a9e', skin: '#c98e62', helm: 'tiara', capCol: '#e6c14a', shield: false }), true, '0 0 130 160');
ART.xerxes = () => wrap(person({ skin: '#c98e62', tunic: '#5a2a8a', trim: '#e6c14a', legs: '#5a2a8a', cloak: '#8a1f2a', helm: 'crown', beard: '#1d1208', weapon: 'staff' }), true);

/* ---------------------------------------------------------------------
   THE GAME
   --------------------------------------------------------------------- */
root.ConfusaGame = function (o) {
  const $ = id => document.getElementById(id), app = $('app');
  const M = Maker(o);
  const LV = o.levels;
  const BEST = o.storeKey + '-best', LVKEY = o.storeKey + '-level';
  let lvId; try { lvId = localStorage.getItem(LVKEY); } catch (e) {}
  const fromYear = (() => { try { return new URLSearchParams(location.search).get('from'); } catch (e) { return null; } })();
  if (o.levelFromYear && o.levelFromYear[fromYear]) lvId = o.levelFromYear[fromYear];
  if (!LV.some(l => l.id === lvId)) lvId = LV[LV.length - 1].id;
  const lv = () => LV.find(l => l.id === lvId);
  const best = () => { try { return +localStorage.getItem(BEST) || 0; } catch (e) { return 0; } };
  const TIERS = o.tiers; /* [{ id, name, en, dmg, pts, about }] */
  const LC = o.latClass;
  let G = null;
  /* Greek Level 1 is shown without accents, as in the syllabus */
  const SH = s => o.show && G ? o.show(String(s), G.lvl) : String(s);

  UI.topbar(o.title, o.sub);

  function start() {
    const lvl = lv();
    const pool = M.poolFor(lvl);
    const falsi = M.falsi.filter(f => f.tier <= lvl.tier || lvl.tier >= 99);
    G = { stage: 0, hp: o.player.hp, ehp: o.stages[0].hp, score: 0, streak: 0, bestStreak: 0, right: 0, asked: 0, recent: [], again: [], pool, falsi, lvl, phase: 'choose', q: null, tier: null };
    battle();
  }

  /* ---- start screen ---- */
  function intro() {
    const counts = LV.map(l => M.poolFor(l).length);
    app.innerHTML = `<section class="panel cf-intro">
      <div class="cf-introart"><div>${ART[o.player.art]()}</div><div class="cf-vs">${esc(o.t.vs)}</div><div>${ART[o.introFoe || o.stages[o.stages.length - 1].art]()}</div></div>
      <h2>${esc(o.introTitle)}</h2>
      ${o.introHTML}
      <h3>How to play</h3>
      <p>Each turn, choose your attack. The harder the question, the more damage you do and the more points you score. Get it wrong and the enemy strikes back.</p>
      <ul class="cf-tiers">${TIERS.map(t => `<li><b>${esc(t.name)}</b> <span class="muted">(${esc(t.en)})</span>: ${esc(t.about)} <span class="cf-tag">${t.dmg} damage · ${t.pts} points</span></li>`).join('')}</ul>
      <div class="label">Words up to</div>
      <div class="chips" id="lv">${LV.map((l, i) => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === lvId}">${esc(l.name)} <span class="muted small">(${counts[i]} sets)</span></button>`).join('')}</div>
      <p class="muted small">The words come from the list of easily confused words in the revision booklet${M.falsi.length ? ', with the false friends' : ''}. Your teacher can add to it.${best() ? ` Your best score: <b>${best()}</b>.` : ''}</p>
      <div class="row"><button class="btn primary big" id="go">${esc(o.t.begin)}</button></div></section>`;
    $('lv').onclick = e => { const b = e.target.closest('[data-lv]'); if (!b) return; lvId = b.dataset.lv; try { localStorage.setItem(LVKEY, lvId); } catch (er) {} intro(); };
    $('go').onclick = start;
  }

  /* ---- the battle screen ---- */
  const bar = (v, max, cls) => `<div class="cf-hp ${cls}"><div style="width:${Math.max(0, v / max * 100)}%"></div><span>${Math.max(0, v)} / ${max}</span></div>`;
  function mapHTML() {
    return `<ol class="cf-map">${o.stages.map((s, i) => `<li class="${i < G.stage ? 'done' : i === G.stage ? 'now' : ''}" title="${esc(s.place)}, ${esc(s.year)}"><span>${i < G.stage ? '✓' : i + 1}</span><small>${esc(s.short || s.place)}</small></li>`).join('')}</ol>`;
  }
  function battle() {
    const s = o.stages[G.stage];
    app.innerHTML = `${mapHTML()}
      <section class="cf-field cf-${s.scene || 'plain'}" id="field">
        <div class="cf-caption"><b>${esc(s.place)}</b>, ${esc(s.year)}</div>
        <div class="cf-side me"><div class="cf-name">${esc(o.player.name)}</div>${bar(G.hp, o.player.hp, 'me')}<div class="cf-fig" id="me">${ART[o.player.art]()}</div></div>
        <div class="cf-side foe"><div class="cf-name">${esc(s.enemy)}</div>${bar(G.ehp, s.hp, 'foe')}<div class="cf-fig" id="foe">${ART[s.art]()}</div></div>
        <div class="cf-fx" id="fx"></div>
      </section>
      <div class="cf-stats"><span>Points <b id="sc">${G.score}</b></span><span>Streak <b>${G.streak}</b></span><span>Right <b>${G.right}/${G.asked}</b></span></div>
      <section class="panel cf-turn" id="turn"></section>`;
    if (G.phase === 'intro' || G.asked === 0 && G.stage === 0 || G.newStage) { G.newStage = false; stageIntro(); } else choose();
  }
  function stageIntro() {
    const s = o.stages[G.stage];
    $('turn').innerHTML = `<h2>${esc(s.place)} <span>${esc(s.year)}</span></h2><p>${s.story}</p><div class="row"><button class="btn primary big" id="ok">${esc(o.t.fight)}</button></div>`;
    $('ok').onclick = choose; $('ok').focus();
  }
  function choose() {
    G.phase = 'choose';
    $('turn').innerHTML = `<h2>${esc(o.t.choose)} <span>the harder the question, the bigger the blow</span></h2>
      <div class="cf-choose">${TIERS.map((t, i) => `<button class="cf-tier t${i}" data-t="${t.id}"><span class="k">${i + 1}</span><b>${esc(t.name)}</b><small>${esc(t.en)}</small><em>${esc(t.short)}</em><span class="cf-tag">${t.dmg} damage · ${t.pts} pts</span></button>`).join('')}</div>`;
    $('turn').querySelectorAll('[data-t]').forEach(b => { b.onclick = () => ask(b.dataset.t); });
    $('turn').querySelector('[data-t]').focus();
  }
  function nextSet(pred) {
    /* sets got wrong come back a few turns later */
    const due = G.again.find(a => a.at <= G.asked && pred(a.s));
    if (due) { G.again.splice(G.again.indexOf(due), 1); return due.s; }
    const ok = G.pool.filter(s => pred(s) && !G.recent.includes(s.i));
    const from = ok.length ? ok : G.pool.filter(pred);
    return from.length ? pick(from) : null;
  }
  function makeQ(tierId) {
    const lvl = G.lvl;
    if (tierId === 'hard') {
      for (let k = 0; k < 8; k++) {
        const s = nextSet(x => x.w.some(w => M.inflects(w, lvl)));
        if (!s) break;
        const q = M.hard(s, lvl); if (q) return q;
      }
      tierId = 'medium';
    }
    if (G.falsi.length && Math.random() < (tierId === 'medium' ? .14 : .08)) return M.falsoQ(pick(G.falsi), tierId === 'medium', lvl);
    const s = nextSet(() => true);
    return tierId === 'easy' ? M.easy(s) : M.medium(s, lvl);
  }
  function ask(tierId) {
    const q = makeQ(tierId), t = TIERS.find(x => x.id === tierId);
    G.q = q; G.tier = t; G.phase = 'ask';
    if (q.set) { G.recent.push(q.set.i); if (G.recent.length > Math.min(6, Math.floor(G.pool.length / 2))) G.recent.shift(); }
    const optLat = q.optLat;
    $('turn').innerHTML = `<div class="qbox"><div class="qask">${esc(t.name)} · ${esc(q.ask)}${q.kind !== tierId ? ' <span class="muted small">(no forms to test here, so a medium question)</span>' : ''}</div>
      <div class="qprompt">${q.lat ? `<span class="${LC}">${esc(SH(q.prompt))}</span>` : `“${esc(q.prompt)}”`}</div>
      <div class="opts${q.options.some(x => x.length > 30) ? ' long' : ''}">${q.options.map((x, i) => `<button class="opt${optLat ? ' ' + LC : ''}" data-i="${i}"><span class="k">${i + 1}</span>${esc(SH(x))}</button>`).join('')}</div>
      <div class="feedback" id="fb" role="status"></div></div>`;
    $('turn').querySelectorAll('.opt').forEach(b => { b.onclick = () => answer(+b.dataset.i); });
  }
  function fx(html, cls, side) {
    const f = $('fx'); if (!f) return;
    const d = document.createElement('div'); d.className = 'cf-pop ' + cls + ' ' + side; d.innerHTML = html; f.appendChild(d);
    setTimeout(() => d.remove(), 1400);
  }
  function anim(id, cls) { const el = $(id); if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function answer(i) {
    if (G.phase !== 'ask') return;
    G.phase = 'shown';
    const q = G.q, t = G.tier, s = o.stages[G.stage];
    const ok = q.options[i] === q.answer;
    $('turn').querySelectorAll('.opt').forEach((b, k) => { b.disabled = true; if (q.options[k] === q.answer) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); else b.classList.add('dim'); });
    G.asked++;
    if (root.Progress) try { root.Progress.record({ ok, prompt: q.prompt, answer: q.answer, given: q.options[i], ask: q.ask, topic: 'confusa', topicLabel: 'Easily confused words', options: q.options, lat: q.lat, explain: q.explain.replace(/<[^>]+>/g, '') }); } catch (e) {}
    if (ok) {
      G.right++; G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
      const bonus = G.streak >= 3 ? 5 : 0;
      G.score += t.pts + bonus; G.ehp -= t.dmg;
      anim('me', 'cf-lunge'); setTimeout(() => { anim('foe', 'cf-hit'); fx(`−${t.dmg}`, 'dmg', 'foe'); }, 250);
      UI.say($('fb'), `<b>${esc(pick(o.t.praise))}</b> +${t.pts} points${bonus ? ` (+${bonus} streak bonus)` : ''}.<br><span class="small">${SH(q.explain)}</span>`, true);
    } else {
      G.streak = 0; G.hp -= s.atk;
      if (q.set) G.again.push({ s: q.set, at: G.asked + 3 });
      anim('foe', 'cf-lunge'); setTimeout(() => { anim('me', 'cf-hit'); fx(`−${s.atk}`, 'dmg', 'me'); }, 250);
      UI.say($('fb'), `<b>${esc(pick(o.t.ouch))}</b> The answer is <b>${esc(SH(q.answer))}</b>.<br><span class="small">${SH(q.explain)}</span>`, false);
    }
    const fb = $('fb');
    const done = G.ehp <= 0 ? 'win' : G.hp <= 0 ? 'lose' : null;
    setTimeout(() => {
      const meBar = document.querySelector('.cf-hp.me'), foeBar = document.querySelector('.cf-hp.foe');
      if (meBar) meBar.outerHTML = bar(G.hp, o.player.hp, 'me');
      if (foeBar) foeBar.outerHTML = bar(G.ehp, s.hp, 'foe');
      $('sc').textContent = G.score;
      const st = document.querySelectorAll('.cf-stats b'); if (st[1]) st[1].textContent = G.streak; if (st[2]) st[2].textContent = `${G.right}/${G.asked}`;
      if (done === 'win') $('foe').classList.add('cf-fall');
      if (done === 'lose') $('me').classList.add('cf-fall');
    }, 450);
    const btn = document.createElement('div'); btn.className = 'row'; btn.style.cssText = 'justify-content:center;margin-top:12px';
    btn.innerHTML = `<button class="btn primary" id="next">${done === 'win' ? esc(o.t.victoryBtn) : done === 'lose' ? 'Continue' : esc(o.t.nextBtn)}</button>`;
    fb.after(btn);
    $('next').onclick = () => { if (done === 'win') won(); else if (done === 'lose') lost(); else choose(); };
    setTimeout(() => { const n = $('next'); if (n) n.focus(); }, 50);
  }
  function saveBest() { if (G.score > best()) { try { localStorage.setItem(BEST, String(G.score)); } catch (e) {} return true; } return false; }
  function won() {
    const s = o.stages[G.stage];
    G.stage++;
    if (G.stage >= o.stages.length) return triumph();
    const heal = Math.min(o.player.heal, o.player.hp - G.hp);
    G.hp += heal; G.ehp = o.stages[G.stage].hp;
    $('turn').innerHTML = `<h2>${esc(o.t.victory)} <span>${esc(s.enemy)} defeated</span></h2>
      <p class="cf-history"><b>What really happened:</b> ${s.history}</p>
      ${heal ? `<p>Your ${esc(o.player.troops)} rest and recover <b>${heal}</b> strength.</p>` : ''}
      <div class="row"><button class="btn primary big" id="on">${esc(o.t.marchOn)}: ${esc(o.stages[G.stage].place)}</button></div>`;
    UI.confetti && G.stage % 2 === 0 && UI.confetti();
    $('on').onclick = () => { G.newStage = true; battle(); }; $('on').focus();
  }
  function endStats() { return `<p>Points: <b>${G.score}</b> · right answers: <b>${G.right}</b> of ${G.asked} · best streak: <b>${G.bestStreak}</b>${saveBest() ? ' · <b>a new best score!</b>' : ` · your best: ${best()}`}</p>`; }
  function lost() {
    const s = o.stages[G.stage];
    $('turn').innerHTML = `<h2>${esc(o.t.defeat)} <span>${esc(s.place)}, ${esc(s.year)}</span></h2>
      <p>${esc(o.t.defeatLine)}</p>
      <p class="cf-history"><b>What really happened:</b> ${s.history}</p>
      ${endStats()}
      <div class="row"><button class="btn primary big" id="again">Play again</button><button class="btn" id="menu">Change the level</button></div>`;
    $('again').onclick = start; $('menu').onclick = intro;
    if (root.Progress && root.Progress.gameOver) try { root.Progress.gameOver($('turn')); } catch (e) {}
  }
  function triumph() {
    app.innerHTML = `${mapHTML()}<section class="panel cf-end"><div class="cf-introart"><div>${ART[o.player.art]()}</div></div>
      <h2>${esc(o.t.triumph)}</h2>${o.triumphHTML}
      ${endStats()}
      <div class="row"><button class="btn primary big" id="again">Play again</button><button class="btn" id="menu">Change the level</button></div></section>`;
    UI.confetti && UI.confetti();
    $('again').onclick = start; $('menu').onclick = intro;
    if (root.Progress && root.Progress.gameOver) try { root.Progress.gameOver(app.querySelector('.cf-end')); } catch (e) {}
  }
  document.addEventListener('keydown', e => {
    if (!G || e.target.closest && e.target.closest('input,textarea,select')) return;
    const n = parseInt(e.key, 10);
    if (G.phase === 'choose' && n >= 1 && n <= TIERS.length) { e.preventDefault(); ask(TIERS[n - 1].id); }
    else if (G.phase === 'ask' && n >= 1 && G.q && n <= G.q.options.length) { e.preventDefault(); answer(n - 1); }
  });
  if (!M.sets.length) { app.innerHTML = '<section class="panel"><h2>No words yet</h2><p>The list of easily confused words is empty. Ask your teacher to add some on the teacher’s page.</p></section>'; return; }
  intro();
};
root.ConfusaGame.Maker = Maker;
root.ConfusaGame.ART = ART;
})(typeof window !== 'undefined' ? window : globalThis);
