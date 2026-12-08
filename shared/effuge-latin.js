/* =====================================================================
   EFFUGE! Latin helpers shared by the Latin escape rooms (load after
   latin-core.js). Cases are always listed in the UK teaching order
   (nominative, vocative, accusative, genitive, dative, ablative), and only
   the cases being practised are ever offered or listed: with only subject
   and object switched on, a form is described as nominative or accusative,
   never as a dative or ablative.
   ===================================================================== */
(function (root) {
'use strict';
const LC = root.LC, D = LC.D;
const CASE_ORDER = ['nom', 'voc', 'acc', 'gen', 'dat', 'abl'];
const CASE_NAME = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative' };
const STORE = ['nom', 'acc', 'gen', 'dat', 'abl', 'voc'];   /* how LC.decline stores its forms */
const NUM_NAME = { sg: 'singular', pl: 'plural' };
const orList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
const tierOf = cfg => LC.LEVEL[cfg.level].tier;
const on = (cfg, id) => cfg.topics.includes(id);

/* vocative singular: the same as the nominative except 2nd-declension -us nouns */
function vocSg(n) {
  const nom = n.nom;
  if (n.decl !== 2 || n.g === 'n' || !nom.endsWith('us') || nom === 'deus') return nom;
  return nom.endsWith('ius') ? nom.slice(0, -2) : nom.slice(0, -2) + 'e';
}
/* every form of a noun: [{ c, num, f }] */
function cells(n, cases) {
  const t = LC.decline(n), out = [];
  ['sg', 'pl'].forEach(num => {
    const arr = t[num]; if (!arr) return;
    (cases || CASE_ORDER).forEach(c => {
      let f = arr[STORE.indexOf(c)];
      if (c === 'voc' && !f) f = num === 'sg' ? vocSg(n) : arr[0];
      if (f) out.push({ c, num, f });
    });
  });
  return out;
}
/* "nominative, vocative or accusative singular, or nominative or vocative plural" */
function caseDesc(list) {
  return ['sg', 'pl'].map(num => {
    const cs = CASE_ORDER.filter(c => list.some(x => x.num === num && x.c === c));
    return cs.length ? `${orList(cs.map(c => CASE_NAME[c]))} ${NUM_NAME[num]}` : '';
  }).filter(Boolean).join(', or ');
}
const label = (c, num) => `${CASE_NAME[c]} ${NUM_NAME[num]}`;

/* which declensions are being practised, and with which cases */
const NOUN_TOPICS = { n1_na: [1, ['nom', 'acc']], n2_na: [2, ['nom', 'acc']], n1_all: [1, CASE_ORDER], n2_all: [2, CASE_ORDER], n3: [3, CASE_ORDER], n4: [4, CASE_ORDER], n5: [5, CASE_ORDER] };
function declensions(cfg) {
  let ts = cfg.topics.filter(t => NOUN_TOPICS[t]);
  if (!ts.length) ts = LC.defaultTopics(cfg.level).filter(t => NOUN_TOPICS[t]);
  const m = new Map();
  ts.forEach(t => { const [d, cs] = NOUN_TOPICS[t]; m.set(d, CASE_ORDER.filter(c => cs.includes(c) || (m.get(d) || []).includes(c))); });
  return [...m].map(([decl, cases]) => ({ decl, cases }));
}
function nounPool(cfg, decl) {
  const tier = tierOf(cfg);
  let p = D.NOUNS.filter(n => n.decl === decl && n.tier <= tier);
  if (!p.length) p = D.NOUNS.filter(n => n.decl === decl);
  return p;
}
/* the stem a pupil would see in a table: the genitive minus its ending */
function stemOf(n) {
  const g = n.gen;
  const m = g.match(/^(.*?)(arum|orum|ium|um|ae|ei|is|us|i)$/);
  return m ? m[1] : g;
}

root.EL = { CASE_ORDER, CASE_NAME, orList, cells, caseDesc, label, declensions, nounPool, stemOf, tierOf, on, vocSg };
})(window);
