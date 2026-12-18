/* =====================================================================
   PROGRESS, REVIEW ERRORS, CLEAR LETTERS and the TEACHER'S TIMER.
   One script for the Latin and the Greek pages (it knows which it is on
   from the address). Load it near the end of every page, before redi.js:
     <script src="../shared/progress.js"></script>          (Latin pages)
     <script src="../../shared/progress.js"></script>       (Greek pages)

   What it adds:
   1. "Litterae clarae" / "Γράμματα σαφῆ": a small stilus button in the top
      banner that switches to larger, clearer letters (a plain sans-serif,
      more space between letters and lines, no italics or capitals-only
      headings). The choice is remembered on this computer.
   2. "Progressus meus" / "Ἡ προκοπή μου": a button in the top banner that
      opens the pupil's progress: the words and forms to revise, how each
      grammar point and grammar term (cases, tenses...) is going, and
      answers day by day. Everything stays in this browser (localStorage):
      nothing is sent anywhere.
   3. "Errata recognosce" / "Τὰ ἁμαρτήματα": at the end of a game, an
      optional button beside "Play again" that lists the mistakes from that
      game and lets the pupil try them again.
   4. ?tempus=10 on a game's address (from the teacher's desk) shows a
      10-minute countdown in the banner.

   How answers are recorded:
   - Games that mark answers with UI.markOptions or UI.tryOption are recorded
     automatically.
   - Other games call Progress.record({...}) or Progress.recordQ(q, ok, given).
   - The end of a game is spotted when a "Play again" (or similar) button
     appears; a game can also call Progress.gameOver(element).
   ===================================================================== */
(function (root) {
'use strict';
if (root.Progress) return;
const GREEK = /\/greek\//.test(location.pathname);
const KEY = GREEK ? 'greekGames-progress-v1' : 'latinGames-progress-v1';
const FONT_KEY = 'classicsGames-clearLetters';
const NOX_KEY = 'classicsGames-nox';
const ME = document.currentScript;
/* the drawn pictures, guide, avatars and map live in visuals.js (same folder as this script) */
if (!root.EK && ME && ME.src && !document.querySelector('script[src*="visuals.js"]')) {
  const vs = document.createElement('script'); vs.src = new URL('visuals.js', ME.src).href; vs.async = true;
  (document.head || document.documentElement).appendChild(vs);
}
/* the notes and fact files for legion standards and cities live in fact-files.js */
if (!root.FactFiles && ME && ME.src && !document.querySelector('script[src*="fact-files.js"]')) {
  const fs = document.createElement('script'); fs.src = new URL('fact-files.js', ME.src).href; fs.async = true;
  (document.head || document.documentElement).appendChild(fs);
}
const MAX_ITEMS = 800;

const T = GREEK ? {
  day: 'Ἡμέρα', night: 'Νύξ', dnTitle: 'Ἡμέρα / Νύξ: day or night. Night is a darker, lamplit look that is easier on the eyes in a dim room.',
  font: 'Γράμματα σαφῆ', fontTitle: 'Reading options: clearer letters, larger text, more space, a coloured tint and more',
  prog: 'Ἡ προκοπή μου', progTitle: 'My progress: words, forms and grammar to revise',
  review: 'Τὰ ἁμαρτήματα', reviewTitle: 'Review errors: look again at the questions you got wrong in this game',
  noErr: 'Οὐδὲν ἁμάρτημα!', noErrEn: 'No errors in this game',
  timer: 'Ὁ χρόνος', timeUp: 'Ὁ χρόνος παρῆλθεν!', timeUpEn: 'Time is up.',
  revise: 'Ἀναθεώρησον', practise: 'Γύμναζε', skills: 'Ἡ γραμματική', overTime: 'Κατὰ ἡμέραν',
  close: 'Χαῖρε', well: 'Εὖ γε!', again: 'Πάλιν', patterns: 'Ἁμαρτήματα συχνά'
} : {
  day: 'Dies', night: 'Nox', dnTitle: 'Dies / Nox: day or night. Night is a darker, lamplit look that is easier on the eyes in a dim room.',
  font: 'Litterae clarae', fontTitle: 'Reading options: clearer letters, larger text, more space, a coloured tint and more',
  prog: 'Progressus meus', progTitle: 'My progress: words, forms and grammar to revise',
  review: 'Errata recognosce', reviewTitle: 'Review errors: look again at the questions you got wrong in this game',
  noErr: 'Nullum erratum!', noErrEn: 'No errors in this game',
  timer: 'Tempus', timeUp: 'Tempus fugit!', timeUpEn: 'Time is up.',
  revise: 'Recognosce', practise: 'Exerce', skills: 'Ars grammatica', overTime: 'Per dies',
  close: 'Vale', well: 'Optime!', again: 'Iterum', patterns: 'Errata crebra'
};

/* ---------------- helpers ---------------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const strip = s => String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
/* Greek Level 1 is shown without accents: follow the page's own setting */
const gk = s => (GREEK && root.UI && root.UI.gk) ? root.UI.gk(s) : String(s);
const showText = s => esc(gk(s));
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dayKey(new Date());
function mondayKey(k) { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d); }
function pageGame() {
  const h = document.querySelector('.topbar .brand, header.top h1');
  if (h) { const c = h.cloneNode(true); c.querySelectorAll('small, .gicon').forEach(x => x.remove()); const t = strip(c.textContent); if (t) return t.slice(0, 60); }
  return document.title;
}

/* ---------------- storage ---------------- */
function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!s || typeof s !== 'object') s = {};
  s.items = s.items || {}; s.topics = s.topics || {}; s.terms = s.terms || {}; s.days = s.days || {};
  if (s.xp == null) { /* progress saved before badges existed still counts */ s.xp = sumDays(s.days, '0')[0] * XP_RIGHT; s.secured = 0; Object.values(s.items).forEach(it => { if (isSecure(it)) { it.sec = 1; s.secured++; s.xp += XP_SECURE; } }); }
  return s;
}
function save(s) {
  const keys = Object.keys(s.items);
  if (keys.length > MAX_ITEMS) {
    /* forget the oldest secure words first, then the oldest of all */
    keys.sort((a, b) => (isSecure(s.items[b]) - isSecure(s.items[a])) || (s.items[a].ts - s.items[b].ts));
    keys.slice(0, keys.length - MAX_ITEMS).forEach(k => delete s.items[k]);
  }
  const cut = dayKey(new Date(Date.now() - 200 * 864e5));
  const prune = o => Object.keys(o).forEach(k => { if (k < cut) delete o[k]; });
  if (s.pat) { const old = Date.now() - 150 * 864e5; const pk = Object.keys(s.pat).filter(k => (s.pat[k].ts || 0) > old).sort((a, b) => s.pat[b].ts - s.pat[a].ts); Object.keys(s.pat).forEach(k => { if (!pk.slice(0, 80).includes(k)) delete s.pat[k]; }); }
  prune(s.days); Object.values(s.topics).forEach(t => prune(t.d)); Object.values(s.terms).forEach(t => prune(t.d));
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
}

/* grammar terms looked for in the right answer of parsing questions */
const TERMS = [
  ['nominative', 'Nominative'], ['vocative', 'Vocative'], ['accusative', 'Accusative'], ['genitive', 'Genitive'], ['dative', 'Dative'], ['ablative', 'Ablative'],
  ['present', 'Present tense'], ['imperfect', 'Imperfect tense'], ['pluperfect', 'Pluperfect tense'], ['perfect', 'Perfect tense'], ['future', 'Future tense'], ['aorist', 'Aorist tense'],
  ['subjunctive', 'Subjunctive'], ['imperative', 'Imperative'], ['infinitive', 'Infinitive'], ['participle', 'Participle'], ['passive', 'Passive'], ['middle', 'Middle'],
  ['1st person', '1st person'], ['2nd person', '2nd person'], ['3rd person', '3rd person']
];
const ABBR = { nom: 'nominative', voc: 'vocative', acc: 'accusative', gen: 'genitive', dat: 'dative', abl: 'ablative', pres: 'present', impf: 'imperfect', perf: 'perfect', fut: 'future', plup: 'pluperfect', subj: 'subjunctive', imp: 'imperative', inf: 'infinitive', pass: 'passive' };
function termsIn(text) {
  const t = ' ' + String(text).toLowerCase().replace(/\b(nom|voc|acc|gen|dat|abl|pres|impf|perf|fut|plup|subj|imp|inf|pass)\b\.?/g, m => ABBR[m.replace('.', '')]) + ' ', out = [];
  TERMS.forEach(([w, label]) => {
    if (w === 'perfect' && !/(^|[^a-z])perfect/.test(t.replace(/pluperfect|imperfect/g, ''))) return;
    if (w !== 'perfect' && t.indexOf(w) < 0) return;
    out.push(label);
  });
  return out;
}

const isSecure = it => !!it && it.h.slice(-4) === '1111'; /* secure: right four times in a row */
const needsReview = it => !!it && it.w > 0 && it.h.slice(-3) !== '111'; /* leaves the list after three right in a row */


/* =====================================================================
   BADGES, kept in Progressus meus. A ladder of ranks a pupil climbs from
   Year 5 to Year 8 and beyond, earned with points:
     1 point for every right answer, 8 more when a word or form becomes
     secure (right four times in a row), 25 more for every standard won.
   Latin: Roman army ranks from tiro to legatus legionis, then the cursus
   honorum (quaestor to censor) for pupils working at Scholarship level.
   Greek: from psilos (light-armed soldier) to strategos, then the offices
   of Athens.
   Standards: one for each grammar point mastered (80% right in the most
   recent 20 answers on it, with no one word giving more than a quarter of
   those 20: see mastered() below). Latin: a legion's
   standard; Greek: a city's coin.
   To change the theme, change the lists below.
   ===================================================================== */
const XP_RIGHT = 1, XP_SECURE = 8, XP_STANDARD = 25;
const RANKS = GREEK ? [
  [0, 'Ψιλός', 'light-armed soldier', 'army'], [60, 'Ὁπλίτης', 'hoplite', 'army'], [150, 'Ἐπιστάτης', 'file-closer', 'army'], [300, 'Πρωτοστάτης', 'front-rank fighter', 'army'],
  [500, 'Ἐνωμοτάρχης', 'leader of a platoon', 'army'], [750, 'Πεντηκοντήρ', 'leader of fifty', 'army'], [1050, 'Λοχαγός', 'captain', 'army'], [1400, 'Ταξίαρχος', 'commander of a regiment', 'army'],
  [1850, 'Ἵππαρχος', 'cavalry commander', 'army'], [2400, 'Στρατηγός', 'general', 'army'],
  [3000, 'Βουλευτής', 'member of the Council', 'civic'], [3800, 'Πρύτανις', 'president of the Council', 'civic'], [4700, 'Ἄρχων', 'archon, chief magistrate', 'civic'], [5700, 'Ἄρχων ἐπώνυμος', 'archon who gives his name to the year', 'civic']
] : [
  [0, 'Tiro', 'recruit', 'army'], [60, 'Miles', 'soldier', 'army'], [150, 'Immunis', 'specialist soldier', 'army'], [300, 'Tesserarius', 'keeper of the watchword', 'army'],
  [500, 'Signifer', 'standard-bearer', 'army'], [750, 'Optio', 'second-in-command', 'army'], [1050, 'Centurio', 'centurion', 'army'], [1400, 'Primus Pilus', 'senior centurion', 'army'],
  [1850, 'Praefectus Castrorum', 'camp prefect', 'army'], [2400, 'Tribunus Militum', 'military tribune', 'army'], [3000, 'Legatus Legionis', 'commander of a legion', 'army'],
  [3800, 'Quaestor', 'magistrate for the treasury', 'civic'], [4700, 'Aedilis', 'magistrate for games and buildings', 'civic'], [5700, 'Praetor', 'judge and governor', 'civic'],
  [7000, 'Consul', 'head of the Republic', 'civic'], [8500, 'Censor', 'keeper of the roll of citizens', 'civic']
];
/* Britain's legions come first, for the Year 5 grammar points */
const STANDARDS = GREEK ? ['Ἀθῆναι', 'Σπάρτη', 'Κόρινθος', 'Θῆβαι', 'Ἄργος', 'Δελφοί', 'Ὀλυμπία', 'Μυκῆναι', 'Κνωσός', 'Μίλητος', 'Ἔφεσος', 'Σάμος', 'Χίος', 'Λέσβος', 'Ῥόδος', 'Συρακοῦσαι', 'Μέγαρα', 'Αἴγινα', 'Ἐρέτρια', 'Χαλκίς', 'Πλαταιαί', 'Μαραθών', 'Σαλαμίς', 'Ἐλευσίς', 'Δῆλος', 'Νάξος', 'Ἰθάκη', 'Τροία', 'Βυζάντιον', 'Πέλλα', 'Ἐπίδαυρος', 'Πύλος', 'Κυρήνη', 'Μασσαλία', 'Τάρας', 'Ἀκράγας', 'Ἀλεξάνδρεια']
  : ['II Augusta', 'IX Hispana', 'XX Valeria Victrix', 'XIV Gemina', 'VI Victrix', 'I Germanica', 'I Italica', 'I Minervia', 'I Adiutrix', 'I Parthica', 'II Adiutrix', 'II Italica', 'II Parthica', 'II Traiana Fortis', 'III Augusta', 'III Cyrenaica',
    'III Gallica', 'III Italica', 'III Parthica', 'IV Flavia Felix', 'IV Macedonica', 'IV Scythica', 'V Alaudae', 'V Macedonica', 'VI Ferrata', 'VII Claudia', 'VII Gemina', 'VIII Augusta', 'X Equestris', 'X Fretensis', 'X Gemina', 'XI Claudia',
    'XII Fulminata', 'XIII Gemina', 'XV Apollinaris', 'XV Primigenia', 'XVI Flavia Firma', 'XVI Gallica', 'XXI Rapax', 'XXII Deiotariana', 'XXII Primigenia', 'XXX Ulpia Victrix', 'IV Italica', 'VI Hispana', 'I Macriana', 'XVII', 'XVIII', 'XIX'];
function rankOf(xp) { let i = 0; RANKS.forEach((r, k) => { if (xp >= r[0]) i = k; }); const r = RANKS[i], nx = RANKS[i + 1]; return { i, name: r[1], en: r[2], kind: r[3], at: r[0], next: nx ? { name: nx[1], en: nx[2], at: nx[0] } : null }; }
/* grammar points that can win a standard: every grammar point of the site's question maker */
/* (the teacher-only GCSE grammar points, and the extra ones from grammar-kinds.js, win no standards for now) */
const standardTopics = () => (root.LC && root.LC.TOPICS) ? root.LC.TOPICS.filter(t => t.from !== 'gcse' && !t.extra) : [];
function standardFor(topicId) {
  const i = Math.max(0, standardTopics().findIndex(t => t.id === topicId));
  const name = STANDARDS[i % STANDARDS.length];
  return { name: GREEK ? name : 'Legio ' + name, short: name, kind: 'std' };
}
/* Mastery is judged on the most recent answers that count. So that a pupil
   cannot win a standard by drilling one, two or three words, no single word
   may supply more than a quarter of them (5 of the 20): once a word has
   supplied its share, its other answers are passed over and older answers
   on other words are used instead. In practice that means at least 4
   different words, with 80% right. */
const MASTER_N = 20, MASTER_SHARE = 1 / 4, MASTER_RIGHT = .8, RECENT_KEEP = 100;
const MASTER_PER_WORD = Math.floor(MASTER_N * MASTER_SHARE);
function masteryCount(recent) {
  const per = {}; let r = 0, n = 0;
  for (let i = (recent || []).length - 1; i >= 0 && n < MASTER_N; i--) {
    const [w, ok] = recent[i];
    if ((per[w] = (per[w] || 0) + 1) > MASTER_PER_WORD) continue;
    n++; if (ok) r++;
  }
  return { r, n, words: Object.keys(per).length };
}
function mastered(recent) {
  const m = masteryCount(recent);
  return m.n >= MASTER_N && m.r / m.n >= MASTER_RIGHT;
}
/* which word an answer is about: the dictionary word if the game says so,
   otherwise the word the question names ("... of puella (girl)", "(amo, love)",
   "(from regit)", "(κώμη, κώμης, ἡ)"), otherwise the word or form asked about */
/* grammar points that are about only one, two or three words (sum; eo and possum; volo,
   nolo and fero; is, ea, id; εἰμί): there the different forms count as different words */
const FEW_WORD_TOPICS = ['v_sum', 'v_sumpast', 'v_irreg2', 'v_irreg3', 'pron2', 'v_eimi'];
const ARTICLES = /^(ὁ|ἡ|τό|τὸ|οἱ|αἱ|τά|τὰ)\s+/;
function wordOf(o, prompt) {
  const clean = x => strip(x).toLowerCase().replace(/[“”"‘’'!?.,:;()]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (FEW_WORD_TOPICS.includes(o.topic)) return clean(prompt);
  const lem = o.lemma || (o.word && (o.word.lat || o.word.gk || o.word.head || o.word.lemma));
  if (lem && typeof lem === 'string') return clean(lem);
  const ask = strip(o.ask || '');
  let m = ask.match(/\(from ([^\s(),]+)\)/) || ask.match(/\bof ([^\s(),?.:“”"]+)\s*[?(.:,]/);
  if (m) return clean(m[1]);
  m = ask.match(/\(([^()]*)\)/);
  if (m) { const first = m[1].split(',')[0].trim().replace(ARTICLES, ''); if (first && !/\s/.test(first) && !/^\d+$/.test(first)) return clean(first); }
  return clean(prompt);
}
/* small pictures */
function rankSVG(i, kind, earned) {
  if (root.EK && root.EK.rank) return root.EK.rank(i, kind, earned);
  const c = earned ? (kind === 'civic' ? '#7a3fb0' : '#b3261e') : '#c9bfa8', g = earned ? '#f2a93b' : '#ddd3bd';
  if (kind === 'civic') return GREEK
    ? `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="${g}" stroke="${c}" stroke-width="2"/><path d="M11 29h18M13 26V15M18 26V15M22 26V15M27 26V15M10 15l10-6 10 6z" stroke="${c}" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>`
    : `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="${g}" stroke="${c}" stroke-width="2"/><path d="M15 31V12M25 31V12M14 12h12M17 12v19M23 12v19" stroke="${c}" stroke-width="2"/><path d="M25 10l5-4v8z" fill="${c}"/></svg>`;
  const stripes = Math.min(4, Math.floor(i / 3) + 1);
  return GREEK
    ? `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="${g}" stroke="${c}" stroke-width="2.5"/><circle cx="20" cy="20" r="11" fill="none" stroke="${c}" stroke-width="1.5"/><text x="20" y="25" font-size="13" text-anchor="middle" fill="${c}" font-family="serif">${'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞ'[i] || 'Ω'}</text></svg>`
    : `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 10q12-6 24 0v12q0 10-12 15q-12-5-12-15z" fill="${g}" stroke="${c}" stroke-width="2.2"/>${Array.from({ length: stripes }, (_, k) => `<path d="M13 ${15 + k * 5}l7 3 7-3" fill="none" stroke="${c}" stroke-width="2"/>`).join('')}</svg>`;
}
function stdSVG(b, earned, idx) {
  if (root.EK && root.EK.std) return root.EK.std(b, earned, idx);
  const c = earned ? '#8a1c1c' : '#c9bfa8', g = earned ? '#f2a93b' : '#e4dccb';
  if (GREEK) return `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="${g}" stroke="${earned ? '#9a7a20' : '#c9bfa8'}" stroke-width="2.5"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="${earned ? '#9a7a20' : '#c9bfa8'}" stroke-width="1" stroke-dasharray="2 2"/><text x="20" y="25" font-size="13" text-anchor="middle" fill="${earned ? '#5a4410' : '#b0a68f'}" font-family="serif">${esc(b.short.charAt(0))}</text></svg>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4v34" stroke="#6b4a26" stroke-width="2"/><path d="M12 8h16" stroke="#6b4a26" stroke-width="2"/><rect x="11" y="9" width="18" height="15" fill="${earned ? '#b3261e' : '#e4dccb'}" stroke="${g}" stroke-width="1.5"/><path d="M11 24l3 4 3-4 3 4 3-4 3 4 3-4" fill="none" stroke="${g}" stroke-width="1.5"/><path d="M15 4l5-3 5 3" fill="none" stroke="${g}" stroke-width="2"/></svg>`;
}
/* a small notice at the top of the screen when a badge is won (no sound) */
function toast(b, what) {
  try {
    document.querySelectorAll('.pg-toast').forEach(x => x.remove());
    const el = document.createElement('div'); el.className = 'pg-toast'; el.setAttribute('role', 'status');
    el.innerHTML = what === 'rank'
      ? `${rankSVG(b.i, b.kind, true)}<div><b>${esc(GREEK ? 'Εὖ γε! Νῦν εἶ ' + b.name : 'Promotus es! Nunc es ' + b.name)}</b><span>New rank: ${esc(b.name)}, ${esc(b.en)}</span></div>`
      : `${stdSVG(b, true)}<div><b>${esc(GREEK ? 'Νέα πόλις: ' + b.name : 'Signum novum: ' + b.name)}</b><span>${GREEK ? 'A new city for mastering a language point' : 'A new legion standard for mastering a language point'}</span></div>`;
    el.addEventListener('click', () => {
      el.remove();
      const FF = root.FactFiles;
      if (what !== 'rank' && FF) FF.needFamous(() => { if (!FF.openWon(b.short, b.label)) openProgress('badges'); });
      else openProgress('badges');
    });
    document.body.appendChild(el); setTimeout(() => el.classList.add('out'), 5200); setTimeout(() => el.remove(), 6000);
  } catch (e) {}
}
function badgesHTML(s) {
  const xp = s.xp || 0, r = rankOf(xp), std = s.std || {};
  const pct = r.next ? Math.round((xp - r.at) / (r.next.at - r.at) * 100) : 100;
  const ladder = RANKS.map((x, k) => `<li class="${k === r.i ? 'now' : k < r.i ? 'won' : ''}" title="${x[0]} points">${rankSVG(k, x[3], k <= r.i)}<span><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span></li>`).join('');
  const all = standardTopics();
  const won = Object.entries(std);
  const grid = (all.length ? all.map((t, ti) => { const b = standardFor(t.id), e = std[t.id]; return `<li class="${e ? 'won' : ''}" data-ff="${esc(b.short)}" data-ff-for="${esc(t.label)}" aria-label="${esc(b.name)}, ${esc(t.label)}${e ? ': won ' + e.d : ': not yet won'}">${stdSVG(b, !!e, ti)}<span><b>${esc(b.name)}</b><small>${esc(t.label)}</small></span></li>`; })
    : won.map(([, e]) => { const b = { name: e.name, short: e.name.replace(/^Legio /, '') }; return `<li class="won">${stdSVG(b, true)}<span><b>${esc(e.name)}</b><small>${esc(e.label)}</small></span></li>`; })).join('');
  const EK = root.EK, av = EK && EK.myAvatar ? EK.myAvatar() : null;
  const me = EK && EK.avatar ? `<span class="ek-me" title="${av ? 'Your avatar' : 'Your rank'}">${av ? EK.avatar(av.id, EK.tierOf(r.i, RANKS.length), av.skin) : rankSVG(r.i, r.kind, true)}</span>` : '';
  /* places won on the map: { place: grammar point } */
  const lit = {};
  if (all.length) all.forEach(t => { if (std[t.id]) lit[standardFor(t.id).short] = t.label; });
  else won.forEach(([, e]) => { lit[String(e.name).replace(/^Legio /, '')] = e.label; });
  const mapHTML = EK && EK.map ? `<h3>${GREEK ? 'Ὁ χάρτης' : 'Tabula orbis'} <small>${GREEK ? 'a city of the Greek world lights up for each language point you master' : 'a legion’s fortress lights up for each language point you master'}</small></h3>
    <div class="ek-mapwrap">${EK.map(lit)}<span class="ek-mapcap">${Object.keys(lit).length} of ${GREEK ? (all.length || STANDARDS.length) + ' cities' : (all.length || STANDARDS.length) + ' fortresses'} lit</span></div>` : '';
  const avHTML = EK && EK.avatarPanelHTML ? `<h3>${GREEK ? 'Ἡ εἰκών μου' : 'Imago mea'} <small>your avatar</small></h3>${EK.avatarPanelHTML(r.i, RANKS.length, RANKS.map(x => x[1]))}` : '';
  return `<div class="pg-rank">${me || rankSVG(r.i, r.kind, true)}<div style="flex:1"><div class="pg-note">${GREEK ? 'Your rank' : 'Your rank'}</div><b class="pg-rname">${esc(r.name)}</b> <span class="pg-note">${esc(r.en)}</span>
      <div class="pg-bar" style="margin-top:6px" title="${xp} points"><div style="width:${pct}%;background:#f2a93b"></div></div>
      <div class="pg-note">${xp} points${r.next ? ` · ${r.next.at - xp} more to become <b>${esc(r.next.name)}</b> (${esc(r.next.en)})` : ' · the highest rank!'}</div></div></div>
    ${avHTML}${mapHTML}
    <p class="pg-note">Points: 1 for each right answer, 8 more when a word or form becomes secure, 25 more for each ${GREEK ? 'city' : 'standard'} won.</p>
    <h3>${GREEK ? 'Τάξεις' : 'Gradus'} <small>${GREEK ? 'the ranks, from light-armed soldier to general, then the offices of Athens' : 'the ranks, from recruit to legate, then the cursus honorum'}</small></h3><ol class="pg-ladder">${ladder}</ol>
    <h3>${GREEK ? 'Πόλεις' : 'Signa'} <small>${won.length} won · ${GREEK ? 'win a city' : 'win a legion’s standard'} for each language point you master: 80% right in your most recent 20 answers on it, from at least 4 different words (no one word counts for more than 5 of the 20)</small></h3>
    ${grid ? `<ul class="pg-stds">${grid}</ul>` : '<p class="pg-empty">None yet.</p>'}`;
}

/* ---------------- this game's run (for "review errors") ---------------- */
let run = [], ended = false;

function record(o) {
  if (!o || o.prompt == null || o.answer == null) return;
  /* the first answer of a new game (practice in the dialog does not count) */
  if (ended && !o.practice) { run = []; ended = false; hideReviewButtons(); }
  const ok = !!o.ok;
  const html = !!o.html;
  const prompt = html ? String(o.prompt) : strip(o.prompt);
  const answer = html ? String(o.answer) : strip(o.answer);
  const topic = o.topic || ('game:' + pageGame());
  const topicLabel = o.topicLabel || (o.topic && root.LC && root.LC.TOPIC && root.LC.TOPIC[o.topic] ? root.LC.TOPIC[o.topic].label : pageGame());
  const entry = { ok, prompt, answer, given: o.given == null ? '' : String(o.given), ask: o.ask ? String(o.ask) : '', explain: o.explain ? String(o.explain) : '', html, lat: o.lat,
    options: Array.isArray(o.options) && !html ? o.options.map(String).slice(0, 6) : null, topic, topicLabel };
  run.push(entry);

  const s = load(), d = today();
  const key = topic + '|' + strip(prompt).slice(0, 120) + '|' + strip(answer).slice(0, 120);
  const it = s.items[key] || { p: prompt, a: answer, k: entry.ask, t: topic, tl: topicLabel, r: 0, w: 0, h: '', ts: 0, g: pageGame() };
  it.p = prompt; it.a = answer; it.k = entry.ask; it.tl = topicLabel; it.html = html || undefined; it.lat = o.lat;
  if (entry.options) it.o = entry.options; if (entry.explain) it.x = entry.explain.slice(0, 240);
  if (ok) it.r++; else { it.w++; it.lw = Date.now(); }
  it.h = (it.h + (ok ? '1' : '0')).slice(-8); it.ts = Date.now();
  s.items[key] = it;
  try { entry.keys = notePatterns(s, entry); } catch (e) { entry.keys = []; }
  const rankBefore = rankOf(s.xp || 0);
  s.xp = (s.xp || 0) + (ok ? XP_RIGHT : 0);
  if (isSecure(it) && !it.sec) { it.sec = 1; s.secured = (s.secured || 0) + 1; s.xp += XP_SECURE; }
  const bump = (o2, k) => { o2[k] = o2[k] || [0, 0]; o2[k][1]++; if (ok) o2[k][0]++; };
  bump(s.days, d);
  const tp = s.topics[topic] = s.topics[topic] || { l: topicLabel, d: {} }; tp.l = topicLabel; bump(tp.d, d);
  /* the most recent answers on this grammar point, each with the word it was about, for the standards */
  if (standardTopics().some(t => t.id === topic)) { tp.r = (tp.r || []).concat([[wordOf(o, prompt), ok ? 1 : 0]]).slice(-RECENT_KEEP); }
  termsIn(o.termText != null ? strip(o.termText) : strip(answer)).forEach(term => { const tm = s.terms[term] = s.terms[term] || { d: {} }; bump(tm.d, d); });
  /* a standard (Latin) or a city (Greek) for each grammar point mastered */
  s.std = s.std || {};
  let newStd = null;
  if (ok && !s.std[topic] && standardTopics().some(t => t.id === topic) && mastered(tp.r)) {
    const b = standardFor(topic); s.std[topic] = { d, name: b.name, label: topicLabel }; s.xp += XP_STANDARD; newStd = Object.assign({ label: topicLabel }, b);
    /* its fact file unrolls on a scroll when the game is over */
    try { if (root.FactFiles) root.FactFiles.queue(b.short, topicLabel); else localStorage.setItem(KEY.replace('progress', 'scrolls'), JSON.stringify([{ s: b.short, l: topicLabel }])); } catch (e) {}
  }
  const rankAfter = rankOf(s.xp);
  save(s);
  if (rankAfter.i > rankBefore.i) toast(rankAfter, 'rank');
  else if (newStd) toast(newStd, 'std');
}
/* a question object from the shared question makers: { topic, topicLabel, ask, prompt, lat, answer, options, explain } */
function recordQ(q, ok, given) {
  if (!q) return;
  record({ ok, prompt: q.prompt, answer: q.answer, given, ask: q.ask, topic: q.topic, topicLabel: q.topicLabel, explain: q.explain, options: q.options, lat: q.lat, lemma: q.lemma, word: q.word });
}


/* =====================================================================
   MISTAKE PATTERNS (Errata crebra / Ἁμαρτήματα συχνά).
   Every wrong answer is compared with the right one to find WHAT was
   confused: two cases, two tenses, singular and plural, the person,
   active and passive, subject and object, a construction (ut, cum...),
   or two words. A pattern shows in Progressus meus once the same kind of
   slip has happened 3 times in its last 10 chances (2 for two words).
   A "chance" is a question where the trap was there: a right answer
   while the confusing option was on offer counts as one put right.
   Four right in a row and the pattern is "sorted".
   Saved in s.pat: { key: { h: '0101', n, lw, ts, t: {topic: n}, ex: [...] } }.
   ===================================================================== */
const CASE_LIST = ['nominative', 'vocative', 'accusative', 'genitive', 'dative', 'ablative'];
const TENSE_LIST = ['present', 'imperfect', 'future', 'perfect', 'pluperfect', 'aorist'];
const MOOD_LIST = ['indicative', 'subjunctive', 'imperative', 'infinitive', 'participle'];
const KIT_TENSE = { pres: 'present', impf: 'imperfect', fut: 'future', perf: 'perfect', plup: 'pluperfect', aor: 'aorist' };
const DIMS = ['case', 'num', 'person', 'tense', 'mood', 'voice'];
const norm = s => strip(s).toLowerCase().replace(/[!?.]+$/, '').trim();
const addF = (f, k, v) => { f[k] = f[k] || []; if (!f[k].includes(v)) f[k].push(v); };
const isEmpty = f => !f || !Object.keys(f).length;

/* a grammar label: "3rd person plural, imperfect indicative passive", "dative or ablative plural" */
function labelFeatures(t) {
  t = ' ' + t.replace(/\b(nom|voc|acc|gen|dat|abl|pres|impf|perf|fut|plup|subj|imp|inf|pass)\b\.?/g, m => ABBR[m.replace('.', '')]) + ' ';
  const f = {};
  CASE_LIST.forEach(c => { if (t.includes(c)) addF(f, 'case', c); });
  if (/\bsingular\b/.test(t)) addF(f, 'num', 'sg');
  if (/\bplural\b/.test(t)) addF(f, 'num', 'pl');
  (t.match(/\b[123](st|nd|rd) person\b/g) || []).forEach(m => addF(f, 'person', m.slice(0, 3)));
  ['present', 'imperfect', 'future', 'pluperfect', 'aorist'].forEach(x => { if (t.includes(x)) addF(f, 'tense', x); });
  if (/(^|[^a-z])perfect/.test(t.replace(/pluperfect|imperfect/g, ' '))) addF(f, 'tense', 'perfect');
  MOOD_LIST.forEach(m => { if (t.includes(m)) addF(f, 'mood', m); });
  if (/\bpassive\b/.test(t)) addF(f, 'voice', 'passive');
  if (/\bactive\b/.test(t)) addF(f, 'voice', 'active');
  if (f.person && !f.voice) addF(f, 'voice', 'active');
  if (f.person && !f.mood) addF(f, 'mood', 'indicative');
  return f;
}
/* what a noun form means in English: "the farmer (subject)", "of the farmers", "to / for me" */
function nounMeaningFeatures(t) {
  const f = {};
  t.split(/,\s*or\s+/).forEach(part => {
    if (/subject\)/.test(part)) addF(f, 'case', 'nominative');
    else if (/object\)/.test(part)) addF(f, 'case', 'accusative');
    else if (/^of the\b/.test(part)) addF(f, 'case', 'genitive');
    else if (/^to \/ for\b/.test(part)) addF(f, 'case', 'dative');
    else if (/^by \/ with \/ from\b/.test(part)) addF(f, 'case', 'ablative');
    else if (/^o [^!]*!$/.test(part)) addF(f, 'case', 'vocative');
  });
  return f;
}
/* an English verb, when the verb itself could not be found: "they were carrying", "Call!", "having been sent" */
const PRONS = [[/^i\b/, '1st', 'sg'], [/^you \(sg\.\)/, '2nd', 'sg'], [/^he\/she\/it\b/, '3rd', 'sg'], [/^we\b/, '1st', 'pl'], [/^you \(pl\.\)/, '2nd', 'pl'], [/^they\b/, '3rd', 'pl']];
function englishVerbFeatures(t) {
  if (/^to be about to\b/.test(t)) return { mood: ['infinitive'], tense: ['future'], voice: ['active'] };
  if (/^to have been\b/.test(t)) return { mood: ['infinitive'], tense: ['perfect'], voice: ['passive'] };
  if (/^to have\b/.test(t)) return { mood: ['infinitive'], tense: ['perfect'], voice: ['active'] };
  if (/^to be [a-z]+(ed|en|wn|t|ne|ght)$/.test(t)) return { mood: ['infinitive'], tense: ['present'], voice: ['passive'] };
  if (/^to [a-z]/.test(t)) return { mood: ['infinitive'], tense: ['present'], voice: ['active'] };
  if (/^about to\b/.test(t)) return { mood: ['participle'], tense: ['future'] };
  if (/^having been\b/.test(t)) return { mood: ['participle'], tense: ['perfect'], voice: ['passive'] };
  if (/^having\b/.test(t)) return { mood: ['participle'], tense: ['perfect'], voice: ['active'] };
  if (/^[a-z]+ing$/.test(t)) return { mood: ['participle'], tense: ['present'], voice: ['active'] };
  if (/!\s*\(/.test(t) || /\((singular|plural), to\b/.test(t)) {
    const f = { mood: ['imperative'] }; if (/\(singular/.test(t)) f.num = ['sg']; if (/\(plural/.test(t)) f.num = ['pl']; return f;
  }
  for (const [re, p, n] of PRONS) {
    const m = t.match(re); if (!m) continue;
    const r = t.slice(m[0].length).trim(), f = { person: [p], num: [n], mood: ['indicative'] };
    const tense = /\bwill\b/.test(r) ? 'future' : /\bhad\b/.test(r) ? 'pluperfect' : (/^(was|were)\b.*ing\b/.test(r) || /^used to\b/.test(r) || /^(was|were)$/.test(r)) ? 'imperfect'
      : /^(have|has)\b/.test(r) ? 'perfect' : /^(am|is|are|can)\b/.test(r) ? 'present' : null;
    if (tense) f.tense = [tense];
    f.voice = [/^(am|is|are|was|were|will be|had been|have been|has been)( being)? [a-z]+(ed|en|wn|t|ne|ght)$/.test(r) && !/ing$/.test(r) ? 'passive' : 'active'];
    return f;
  }
  return {};
}

/* the verb or noun a question is about, so its forms (and their English) can be named exactly */
let cellCache = {};
function verbOf(ask) {
  const LC = root.LC; if (!LC || !LC.D) return null;
  const m = String(ask || '').match(/form of (\S+?)\?/) || String(ask || '').match(/\(([^\s(),]+)/);
  if (!m) return null;
  const D = LC.D, lem = m[1];
  const pool = [].concat(D.VERBS || [], D.DEPONENTS || [], LC.IRR ? Object.values(LC.IRR) : []);
  return pool.find(v => v && v.lemma === lem) || null;
}
function verbCellsOf(v) {
  if (cellCache[v.lemma]) return cellCache[v.lemma];
  let cells = [];
  try { cells = GREEK ? root.LC.verbCells(v, ['pres', 'impf', 'fut', 'aor']) : root.LC.verbCells(v, { tenses: ['pres', 'impf', 'fut', 'perf', 'plup'], pass: true }); } catch (e) {}
  return (cellCache[v.lemma] = cells || []);
}
function nounCellsOf(prompt) {
  const LC = root.LC; if (GREEK || !LC || !LC.D || !LC.decline || !LC.kit) return null;
  const m = norm(prompt).match(/ of (\S+)$/); if (!m) return null;
  const n = (LC.D.NOUNS || []).find(x => x.nom === m[1]); if (!n) return null;
  const k = 'n:' + n.nom; if (cellCache[k]) return cellCache[k];
  const t = LC.decline(n), out = [];
  [['sg', t.sg], ['pl', t.pl]].forEach(([num, arr]) => (arr || []).forEach((f, i) => { const c = LC.kit.CASES[i]; if (c) out.push({ f, c: LC.kit.CASE_NAME[c], num }); }));
  return (cellCache[k] = out);
}
function ctxOf(e) { return { cells: (() => { const v = verbOf(e.ask); return v ? verbCellsOf(v) : null; })(), ncells: nounCellsOf(e.prompt) }; }
function featuresOf(text, ctx) {
  const s = norm(text); if (!s) return {};
  let f = {};
  if (ctx.cells) ctx.cells.forEach(c => { if (norm(c.f) === s || norm(c.en) === s) {
    addF(f, 'person', ['1st', '2nd', '3rd'][c.p % 3]); addF(f, 'num', c.p < 3 ? 'sg' : 'pl'); addF(f, 'tense', KIT_TENSE[c.tense]);
    addF(f, 'mood', c.mood === 'subj' ? 'subjunctive' : 'indicative'); addF(f, 'voice', c.voice === 'pass' ? 'passive' : 'active'); } });
  if (!isEmpty(f)) return f;
  if (ctx.ncells) ctx.ncells.forEach(c => { if (norm(c.f) === s) { addF(f, 'case', c.c); addF(f, 'num', c.num); } });
  if (!isEmpty(f)) return f;
  if (/!\s*\(/.test(s)) return englishVerbFeatures(s);
  f = labelFeatures(s); if (!isEmpty(f)) return f;
  f = nounMeaningFeatures(s); if (!isEmpty(f)) { if (/\(sg\b/.test(s)) addF(f, 'num', 'sg'); if (/\(pl\b/.test(s)) addF(f, 'num', 'pl'); return f; }
  return englishVerbFeatures(s);
}
const listOrder = d => d === 'case' ? CASE_LIST : d === 'tense' ? TENSE_LIST : MOOD_LIST;
/* what differs between two forms: at most two things, or it was a guess rather than a slip */
function diffKeys(A, G) {
  const diff = DIMS.filter(d => A[d] && G[d] && !A[d].some(x => G[d].includes(x)));
  if (!diff.length || diff.length > 2) return [];
  /* a verb ending gives the person and the number together: one slip, not two */
  if (diff.includes('person') && diff.includes('num')) diff.splice(diff.indexOf('num'), 1);
  const out = [];
  diff.forEach(d => {
    if (d === 'case' || d === 'tense' || d === 'mood') {
      if (A[d].length > 2 || G[d].length > 2) return;
      const L = listOrder(d);
      A[d].forEach(a => G[d].forEach(g => { const k = d + ':' + [a, g].sort((x, y) => L.indexOf(x) - L.indexOf(y)).join('~'); if (!out.includes(k)) out.push(k); }));
    } else out.push(d);
  });
  return out;
}

/* sentences: subject and object swapped, singular and plural, or a construction misread */
const SENT_STEM = w => ({ men: 'man', women: 'woman', children: 'child', are: 'is', were: 'was', have: 'has' }[w] || w.replace(/s$/, ''));
const SENT_TOPICS = GREEK ? { s_dpos: 1, s_comp: 1, s_time: 1, s_inf: 1, s_imp: 1 } : {};
function sentenceKeys(topic, a, g) {
  const A = norm(a), G = norm(g), keys = [];
  if (topic === 's_cum' && /^with\b/.test(G)) keys.push('cons:cum');
  if ((topic === 's_purp' || topic === 's_indcom') && ['because', 'and', 'so that'].some(w => new RegExp('\\b' + w + '\\b').test(G) && !new RegExp('\\b' + w + '\\b').test(A))) keys.push('cons:ut');
  else if (topic === 's_indcom' && /\bnot\b/.test(A) !== /\bnot\b/.test(G)) keys.push('cons:ne');
  if (topic === 's_indst' && /\bthat\b/.test(A) && !/\bthat\b/.test(G)) keys.push('cons:indst');
  if (topic === 's_ablabs') keys.push('cons:ablabs');
  if (keys.length) return keys;
  const wa = A.replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean), wg = G.replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
  if (wa.join(' ') === wg.join(' ')) return [];
  if (wa.length === wg.length && wa.slice().sort().join(' ') === wg.slice().sort().join(' ')) return ['swap'];
  if (wa.map(SENT_STEM).join(' ') === wg.map(SENT_STEM).join(' ')) return ['num'];
  const has = (re, x) => re.test(x);
  if ([/\bhad\b/, /\b(was|were) [a-z]+ing\b/, /\bwill\b/].some(re => has(re, A) !== has(re, G))) return ['sent:tense'];
  if (SENT_TOPICS[topic]) return ['topic:' + topic];
  return [];
}
const TOPIC_KEY = { voc_pp: 'pp', comp: 'comp', adj12: 'agree', adj3: 'agree', adj: 'agree', art: 'agree', prep: 'prep' };
const isWordTopic = t => /^(voc_|wl_)/.test(t || '') && t !== 'voc_pp';
const isGameTopic = t => /^game:/.test(t || '');
/* the kinds of slip between the right answer and another one (the pupil's, or a trap on offer) */
function keysBetween(e, other, ctx, AF) {
  const tp = e.topic || '';
  if (/^s_/.test(tp) || /best translation/i.test(e.ask || '')) return sentenceKeys(tp, e.answer, other);
  if (TOPIC_KEY[tp]) return [TOPIC_KEY[tp]];
  if (isWordTopic(tp)) return [];
  return diffKeys(AF, featuresOf(other, ctx));
}
const wordKey = (e, given) => 'w:' + norm(e.prompt).slice(0, 50) + '|' + norm(given).slice(0, 50);
function slipKeys(e, ctx, AF) {
  if (!e.given || e.html) return [];
  const keys = keysBetween(e, e.given, ctx, AF);
  if (!keys.length && (isWordTopic(e.topic) || (isGameTopic(e.topic) && e.options && e.answer.length <= 40 && e.given.length <= 40))) keys.push(wordKey(e, e.given));
  return keys;
}
function trapKeys(e, ctx, AF) {
  const out = new Set();
  (e.options || []).forEach(op => { if (norm(op) !== norm(e.answer)) keysBetween(e, op, ctx, AF).forEach(k => out.add(k)); });
  if (!e.options && TOPIC_KEY[e.topic]) out.add(TOPIC_KEY[e.topic]);
  return [...out];
}
/* called by record(): updates s.pat and returns the slips in this answer */
function notePatterns(s, e) {
  if (e.html) return [];
  s.pat = s.pat || {};
  const ctx = ctxOf(e), AF = featuresOf(e.answer, ctx);
  if (!e.ok) {
    const keys = slipKeys(e, ctx, AF);
    keys.forEach(k => {
      const p = s.pat[k] = s.pat[k] || { h: '', n: 0, t: {}, ex: [] };
      p.h = (p.h + '0').slice(-10); p.n++; p.lw = p.ts = Date.now();
      p.t[e.topic] = (p.t[e.topic] || 0) + 1;
      const ex = { p: e.prompt.slice(0, 200), a: e.answer.slice(0, 200), g: e.given.slice(0, 200), k: e.ask.slice(0, 160), t: e.topic, tl: e.topicLabel, o: e.options, x: e.explain.slice(0, 240), lat: e.lat };
      p.ex = [ex].concat(p.ex.filter(x => !(x.p === ex.p && x.a === ex.a))).slice(0, 4);
    });
    return keys;
  }
  const hit = new Set(trapKeys(e, ctx, AF));
  const wk = 'w:' + norm(e.prompt).slice(0, 50) + '|';
  Object.keys(s.pat).forEach(k => { if (k.startsWith(wk)) hit.add(k); });
  hit.forEach(k => { const p = s.pat[k]; if (p) { p.h = (p.h + '1').slice(-10); p.ts = Date.now(); } });
  return [];
}
const zeros = h => (String(h).match(/0/g) || []).length;
const patNeed = k => k.startsWith('w:') ? 2 : 3;
const patActive = (k, p) => zeros(p.h) >= patNeed(k) && !/1111$/.test(p.h) && Date.now() - (p.lw || 0) < 60 * 864e5;
const patSorted = (k, p) => p.n >= patNeed(k) && /1111$/.test(p.h);
function activePatterns(s) {
  return Object.entries(s.pat || {}).filter(([k, p]) => patActive(k, p))
    .sort((a, b) => (zeros(b[1].h) - zeros(a[1].h)) || ((b[1].lw || 0) - (a[1].lw || 0))).map(([k, p]) => Object.assign({ key: k, p }, describe(k, p)));
}
function sortedPatterns(s) { return Object.entries(s.pat || {}).filter(([k, p]) => patSorted(k, p)).sort((a, b) => b[1].ts - a[1].ts).map(([k, p]) => Object.assign({ key: k, p }, describe(k, p))); }

/* ---------------- what each pattern is called, and a tip to put it right ---------------- */
const CASE_JOB = GREEK ? { nominative: 'the subject, the person or thing doing the action', vocative: 'the person being spoken to', accusative: 'the object, the person or thing the action is done to', genitive: '“of” (and “from” after some prepositions)', dative: '“to”, “for”, “with” or “by”' }
  : { nominative: 'the subject, the person or thing doing the action', vocative: 'the person being spoken to', accusative: 'the object, the person or thing the action is done to', genitive: '“of”', dative: '“to” or “for”', ablative: '“by”, “with” or “from”' };
const PAIR_TIPS = GREEK ? {
  'case:nominative~accusative': 'Neuter nouns look the same in both, so use the verb and the meaning to work out who is doing the action.',
  'case:genitive~dative': 'Look closely at the endings: genitive -ου, -ης, -ας, -ων; dative -ῳ, -ῃ, -ᾳ, -οις, -αις. The little iota under the vowel is a sign of the dative singular.',
  'tense:imperfect~aorist': 'Both have the augment (ἐ- at the front). The aorist is a single action (ἐπαίδευσα, “I trained”); the imperfect means “was …ing” (ἐπαίδευον, “I was training”).',
  'tense:future~aorist': 'Both often have -σ-, but only the aorist has the augment (ἐ-) at the front: παιδεύσω “I will train”, ἐπαίδευσα “I trained”.',
  'tense:present~future': 'The future usually adds -σ- to the stem: παιδεύω “I train”, παιδεύσω “I will train”.',
  'tense:present~imperfect': 'The imperfect has the augment (ἐ- at the front) and its own endings: παιδεύει “he trains”, ἐπαίδευε “he was training”.',
  'tense:present~aorist': 'The aorist has the augment (ἐ- at the front) and usually -σα: παιδεύω “I train”, ἐπαίδευσα “I trained”.',
  'mood:indicative~imperative': 'An order: παίδευε (to one person), παιδεύετε (to more than one). Careful: παιδεύετε can also mean “you (pl.) train”, so let the sentence decide.',
  'mood:indicative~infinitive': 'The present infinitive ends -ειν and means “to …”: παιδεύειν, “to train”.'
} : {
  'case:dative~ablative': 'In the plural they always look the same (-is or -ibus), so let the sentence decide. In the 2nd declension singular they are the same too (-o).',
  'case:nominative~accusative': 'Neuter nouns look the same in both, so use the verb and the meaning to work out who is doing the action.',
  'case:genitive~dative': 'In the 1st declension, -ae can be genitive singular, dative singular or nominative plural: see how it fits the sentence.',
  'case:nominative~genitive': '-ae (1st declension) and -i (2nd declension) can be genitive singular or nominative plural: see how it fits the sentence.',
  'case:nominative~vocative': 'They are usually the same, except for 2nd declension words in -us: Marce! domine!',
  'case:accusative~ablative': 'After in and sub, the accusative means moving (“into”, “to under”); the ablative means staying put (“in”, “under”).',
  'tense:imperfect~future': '-ba- (portabat) means “was …ing”. The future has -bo, -bi-, -bu- in the 1st and 2nd conjugations (portabit), but -am, -e- in the 3rd and 4th (reget, audiet).',
  'tense:present~future': 'The future has -bo, -bi-, -bunt in the 1st and 2nd conjugations (portabit, “he will carry”), but -am, -e- in the 3rd and 4th: regit “he rules”, reget “he will rule”; audit “he hears”, audiet “he will hear”.',
  'tense:imperfect~perfect': 'The imperfect (-ba-) means “was …ing” or “used to …”; the perfect is one finished action, “did” or “has done”. Look for the perfect stem (portav-, monu-, rex-).',
  'tense:perfect~pluperfect': 'The pluperfect adds -era- to the perfect stem (portaverat) and means “had …”.',
  'tense:present~perfect': 'The perfect uses the perfect stem from the principal parts, with the endings -i, -isti, -it, -imus, -istis, -erunt.',
  'tense:imperfect~pluperfect': 'The pluperfect is built on the perfect stem with -era-: portabat “was carrying”, portaverat “had carried”.',
  'tense:present~imperfect': 'The imperfect has -ba- before the ending: portat “he carries”, portabat “he was carrying”.',
  'tense:future~perfect': 'The future is built on the present stem (portabit), the perfect on the perfect stem (portavit).',
  'mood:indicative~subjunctive': 'The imperfect subjunctive has -re- just before its ending (portaret). The pluperfect subjunctive has -isse- after the perfect stem (portavisset).',
  'mood:indicative~imperative': 'An order has no person ending: porta! (to one person), portate! (to more than one). portat means “he carries”.',
  'mood:indicative~infinitive': 'The present infinitive ends -re (portare, monere, regere, audire) and means “to …”.'
};
const MOOD_NAME = { indicative: 'ordinary verbs', subjunctive: 'the subjunctive', imperative: 'orders (imperatives)', infinitive: 'infinitives (“to …”)', participle: 'participles' };
const TIPS = GREEK ? {
  num: 'Check the ending before you choose: one (singular) or more than one (plural)? Verbs ending -μεν or -τε are always plural.',
  person: 'Use the ending. Present: -ω I, -εις you, -ει he/she/it, -ομεν we, -ετε you (pl.), -ουσι(ν) they. Aorist: -α, -ας, -ε(ν), -αμεν, -ατε, -αν.',
  voice: 'Active: the subject does the action. Passive: the action is done to the subject.',
  swap: 'Find the nominative first: that is the subject, who does the action. The accusative is the object. Word order does not tell you who does what.',
  'sent:tense': 'Check the tense of each verb: the imperfect “was …ing”, the aorist “did”, the future (usually with -σ-) “will …”.',
  pp: 'Learn the future and aorist of each verb: many change their stem (λείπω, ἔλιπον; φεύγω, ἔφυγον).',
  comp: 'Comparatives usually end -τερος and superlatives -τατος (σοφώτερος, σοφώτατος). Learn the irregular ones: ἀγαθός, ἀμείνων, ἄριστος; μέγας, μείζων, μέγιστος.',
  agree: 'The adjective and the article must match the noun in case, number and gender. The article shows you the noun’s case and gender.',
  prep: 'Learn each preposition with its case: εἰς + accusative “into”, ἐν + dative “in”, ἐκ and ἀπό + genitive “out of”, “from”. Some, like παρά and ἐπί, change meaning with the case.',
  'topic:s_dpos': 'A dative with ἐστί or εἰσί shows who has something: τῷ παιδὶ ἵππος ἐστίν, “the boy has a horse”.',
  'topic:s_comp': 'With ἤ (“than”) both things are in the same case. Without ἤ, the thing compared goes in the genitive: σοφώτερος τοῦ πατρός, “wiser than his father”.',
  'topic:s_time': 'How long: accusative. When: dative. Within what time: genitive.',
  'topic:s_inf': 'ἐθέλω, κελεύω and οἷός τ’ εἰμί are followed by an infinitive (-ειν), which means “to …”.',
  'topic:s_imp': 'ὦ with the vocative shows who is spoken to, and the verb is an order (-ε to one person, -ετε to more than one).'
} : {
  num: 'Check the ending before you choose: one (singular) or more than one (plural)? Verbs ending -mus, -tis or -nt are always plural.',
  person: 'Use the ending: -o or -m I, -s you, -t he/she/it, -mus we, -tis you (pl.), -nt they. Perfect: -i, -isti, -it, -imus, -istis, -erunt. Passive: -r, -ris, -tur, -mur, -mini, -ntur.',
  voice: 'Passive endings: -r, -ris, -tur, -mur, -mini, -ntur (and perfect forms like portatus est). Active: the subject does it. Passive: it is done to the subject. A perfect participle means “having been …”.',
  swap: 'Find the nominative first: that is the subject, who does the action. The accusative is the object. Latin word order does not tell you who does what.',
  'sent:tense': 'Check the tense of each verb: -ba- “was …ing”, the perfect “did” or “has done”, -era- and -isse- “had …”, the future “will …”.',
  pp: 'Learn the principal parts by heart. Many verbs do not follow the pattern (curro, cucurri; rego, rexi; venio, veni).',
  comp: 'Comparatives end -ior and superlatives -issimus (or -errimus, -illimus). Learn the irregular ones: bonus, melior, optimus; malus, peior, pessimus; magnus, maior, maximus; parvus, minor, minimus; multus, plus, plurimus.',
  agree: 'An adjective matches its noun in case, number and gender, but the endings do not always look alike (agricola bonus, nauta magnus).',
  prep: 'ad, per, trans, contra, prope, circum, inter, post and ante take the accusative. a/ab, e/ex, cum, sine, de and pro take the ablative. in and sub take the accusative for moving (“into”) and the ablative for staying (“in”).',
  'cons:ut': 'After a verb of ordering or persuading, ut means “to” and ne means “not to”. In a purpose clause, ut means “to” or “in order to”. It is not “and” or “because”.',
  'cons:ne': 'ne means “not to” in an indirect command, and “so that … not” in a purpose clause. Don’t lose the “not”!',
  'cons:cum': 'When cum comes with a verb in the subjunctive, it means “when”, “since” or “although”, not “with”.',
  'cons:indst': 'After verbs of saying, thinking and knowing, an accusative and an infinitive is translated with “that”: dixit puerum currere, “he said that the boy was running”.',
  'cons:ablabs': 'A noun and a participle in the ablative, on their own: translate with “when …” or “after …”. A perfect participle means “had been …”; a present participle means “while … was …ing”.'
};
const TITLES = {
  num: 'Mixing up singular and plural', person: GREEK ? 'Mixing up the person (I, you, he, we, they)' : 'Mixing up the person (I, you, he, we, they)', voice: 'Mixing up active and passive',
  swap: 'Mixing up the subject and the object', pp: GREEK ? 'Future and aorist stems' : 'Perfect stems (principal parts)', comp: 'Comparatives and superlatives',
  agree: GREEK ? 'Making adjectives and the article agree' : 'Making adjectives agree', prep: 'The case after a preposition',
  'sent:tense': 'Tenses in sentences', 'cons:ut': 'Translating ut clauses', 'cons:ne': 'Missing the “not” in ne', 'cons:cum': 'Taking cum as “with”', 'cons:indst': 'Indirect statement: “that …”', 'cons:ablabs': 'Ablative absolutes'
};
function describe(k, p) {
  const [kind, rest] = [k.slice(0, k.indexOf(':') < 0 ? k.length : k.indexOf(':')), k.slice(k.indexOf(':') + 1)];
  if (kind === 'case' || kind === 'tense' || kind === 'mood') {
    const [a, b] = rest.split('~');
    const title = kind === 'case' ? `Mixing up the ${a} and the ${b}` : kind === 'tense' ? `Mixing up the ${a} and the ${b} tenses` : `Mixing up ${MOOD_NAME[a]} and ${MOOD_NAME[b]}`;
    let tip = PAIR_TIPS[k] || '';
    if (kind === 'case') tip = `The ${a} is ${CASE_JOB[a] || a}; the ${b} is ${CASE_JOB[b] || b}.` + (tip ? ' ' + tip : '');
    if (!tip) tip = kind === 'tense' ? 'Look at the tense sign, the letters between the stem and the ending, before you choose.' : 'Look at the ending carefully before you choose.';
    return { title, tip };
  }
  if (kind === 'w') {
    const ex = (p && p.ex && p.ex[0]) || {};
    const P = showText(ex.p || ''), A = showText(ex.a || ''), G = showText(ex.g || '');
    return { title: `${P}: “${A}”, not “${G}”`, tip: `${P} means “${A}”. You chose “${G}” instead more than once. Say them together a few times: ${P}, ${A}.`, word: true, plain: `${strip(ex.p)}: “${strip(ex.a)}”, not “${strip(ex.g)}”` };
  }
  if (kind === 'topic') {
    const t = root.LC && root.LC.TOPIC && root.LC.TOPIC[rest];
    return { title: t ? t.label : 'Sentences', tip: TIPS[k] || 'Look again at how this kind of sentence works, then practise.' };
  }
  return { title: TITLES[k] || k, tip: TIPS[k] || '' };
}

/* ---------------- practice for one pattern: fresh questions with the same trap ---------------- */
function needLC(cb) {
  if (root.LC && root.LC.question) return cb();
  if (!ME || !ME.src) return cb();
  const files = GREEK ? ['../greek/shared/greek-data.js', '../greek/shared/greek-core.js'] : ['latin-data.js', 'latin-core.js'];
  let i = 0;
  const next = () => {
    if (root.LC && root.LC.question) return cb();
    if (i >= files.length) return cb();
    const sc = document.createElement('script'); sc.src = new URL(files[i++], ME.src).href;
    sc.onload = next; sc.onerror = () => cb();
    document.head.appendChild(sc);
  };
  next();
}
function freshFor(key, p, n) {
  const LC = root.LC; if (!LC || !LC.question || !LC.TOPIC) return [];
  const tops = Object.keys(p.t || {}).filter(t => LC.TOPIC[t]);
  if (!tops.length) return [];
  let mine = null, sense;
  try { if (root.UI && root.UI.loadSettings) { const st = root.UI.loadSettings(); mine = st.level; sense = root.UI.senseNow ? root.UI.senseNow(st) : undefined; } } catch (e) {}
  const lvl = t => { const from = LC.TOPIC[t].from; return mine && LC.lvIndex && LC.LEVEL[mine] && LC.lvIndex(mine) > LC.lvIndex(from) ? mine : from; };
  const out = [], seen = new Set((p.ex || []).map(x => x.p));
  const dirs = ['parse', 'toEn', 'toLat', undefined];
  for (let i = 0; i < 320 && out.length < n; i++) {
    const t = tops[i % tops.length], dir = dirs[Math.floor(i / tops.length) % dirs.length];
    let q; try { q = LC.question({ level: lvl(t), topics: [t], sense }, { topic: t, dir }); } catch (e) { continue; }
    if (!q || seen.has(q.prompt)) continue;
    const e = { topic: q.topic || t, ask: q.ask || '', prompt: strip(q.prompt), answer: strip(q.answer), options: (q.options || []).map(String) };
    const ctx = ctxOf(e);
    if (!trapKeys(e, ctx, featuresOf(e.answer, ctx)).includes(key)) continue;
    seen.add(q.prompt);
    out.push({ p: q.prompt, a: q.answer, k: q.ask, o: q.options, t: q.topic || t, tl: q.topicLabel, x: q.explain, lat: q.lat });
  }
  return out;
}
function practisePattern(key) {
  const s = load(), p = s.pat && s.pat[key]; if (!p) return;
  const stored = (p.ex || []).map(e => ({ p: e.p, a: e.a, k: e.k, o: e.o, t: e.t, tl: e.tl, x: e.x, lat: e.lat }));
  needLC(() => {
    let fresh = [];
    try { fresh = key.startsWith('w:') ? [] : freshFor(key, p, 8); } catch (e) {}
    const items = fresh.concat(stored).slice(0, 10);
    if (items.length) startPractise(items, 'pattern');
  });
}
function patternCard(x, extra) {
  const ex = (x.p.ex || []).slice(0, 2);
  return `<div class="pg-pat"><div class="pg-pat-h"><b>${x.word ? x.title : esc(x.title)}</b>${extra || `<span class="pg-note">${x.p.n} time${x.p.n === 1 ? '' : 's'} so far · your last tries ${dots(x.p)}</span>`}</div>
    <p class="pg-pat-tip"><span aria-hidden="true">💡</span> ${x.word ? x.tip : esc(x.tip)}</p>
    ${ex.length && !x.word ? `<ul class="pg-list">${ex.map(e => itemHTML(e.p, e.a, e.k, e.g, '', false, e.tl)).join('')}</ul>` : ''}
    <div class="pg-row" style="margin-top:6px"><button type="button" class="pg-go" data-act="pat-practise" data-key="${esc(x.key)}">${esc(T.practise)}: practise this</button></div></div>`;
}
function patternsHTML(s) {
  const act0 = activePatterns(s), done = sortedPatterns(s);
  return `<h3>${esc(T.patterns)} <small>mistakes you have made more than once, with a tip and some practice for each</small></h3>
    ${act0.length ? act0.slice(0, 8).map(x => patternCard(x)).join('') : `<p class="pg-empty">No patterns at the moment. If you make the same kind of mistake three times (for example, mixing up two cases or two tenses), it will appear here with a tip and some practice to put it right.</p>`}
    ${done.length ? `<h3>Sorted ✓ <small>patterns you have put right: four right in a row</small></h3><ul class="pg-sorted">${done.slice(0, 12).map(x => `<li>✓ ${x.word ? x.title : esc(x.title)}</li>`).join('')}</ul>` : ''}`;
}

/* ---------------- hook the shared answer markers ---------------- */
function hookUI() {
  const UI = root.UI;
  if (!UI || UI.__progress) return;
  UI.__progress = true;
  if (typeof UI.markOptions === 'function') {
    const m = UI.markOptions;
    UI.markOptions = function (container, q, i) { const ok = m.apply(this, arguments); try { recordQ(q, ok, q && q.options ? q.options[i] : ''); } catch (e) {} return ok; };
  }
  if (typeof UI.tryOption === 'function') {
    const t = UI.tryOption;
    UI.tryOption = function (container, q, i) { const ok = t.apply(this, arguments); try { recordQ(q, ok, q && q.options ? q.options[i] : ''); } catch (e) {} return ok; };
  }
}
hookUI();

/* ---------------- styles ---------------- */
const CSS = `
.pg-tools { display: inline-flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.pg-btn { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px 4px 8px; border: 1px solid var(--brass, #d8a84a); border-radius: 999px; background: #fff; color: var(--brass-2, #b35a00);
  font: 700 .8rem/1.2 var(--f-body, system-ui, sans-serif); letter-spacing: .02em; cursor: pointer; text-decoration: none; white-space: nowrap; }
.pg-btn:hover, .pg-btn:focus-visible { background: var(--brass, #d8a84a); color: #1b1408; outline: none; }
.pg-btn[aria-pressed="true"] { background: var(--brass, #d8a84a); color: #1b1408; }
.pg-btn svg { width: 18px; height: 18px; flex: none; }
.pg-timer { font-variant-numeric: tabular-nums; cursor: default; }
.pg-timer.low { border-color: #d9483b; color: #d9483b; }
@media (max-width: 700px) { .pg-btn .pg-lbl { display: none; } .pg-btn { padding: 5px 7px; } .pg-timer .pg-lbl { display: inline; } }
.pg-review { margin: 0 4px; }
.pg-noerr { display: inline-flex; align-items: center; padding: 6px 12px; color: var(--good, #2f9e44); font-weight: 700; }

.pg-ov { position: fixed; inset: 0; z-index: 1000; background: rgba(30, 24, 12, .55); display: flex; align-items: flex-start; justify-content: center; padding: 3vh 12px; overflow: auto; }
.pg-dlg { background: #fffdf7; color: #2b2418; width: min(860px, 100%); border-radius: 16px; border: 2px solid #e5cf9f; box-shadow: 0 20px 50px rgba(0,0,0,.35); font: 17px/1.5 var(--f-body, system-ui, sans-serif); text-align: left; }
.pg-dlg header { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 2px solid #ead9b4; background: linear-gradient(180deg, #fff6e0, #fffdf7); border-radius: 14px 14px 0 0; position: static; }
.pg-dlg h2 { margin: 0; font: 700 1.35rem/1.2 var(--f-display, Georgia, serif); color: #b35a00; letter-spacing: .03em; flex: 1; }
.pg-dlg h2 small { display: block; font: 400 .85rem var(--f-body, system-ui, sans-serif); color: #6b604c; letter-spacing: 0; }
.pg-dlg h3 { font: 700 1.05rem var(--f-display, Georgia, serif); color: #b35a00; margin: 18px 0 8px; letter-spacing: .03em; }
.pg-dlg h3 small { font: 400 .85rem var(--f-body, system-ui, sans-serif); color: #6b604c; letter-spacing: 0; margin-left: 6px; }
.pg-body { padding: 6px 18px 18px; }
.pg-x { border: 1px solid #ead9b4; background: #fff; border-radius: 999px; padding: 4px 12px; cursor: pointer; font: inherit; font-size: .9rem; color: #2b2418; }
.pg-x:hover, .pg-x:focus-visible { border-color: #f2a93b; outline: none; }
.pg-tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 4px; }
.pg-tab { border: 1px solid #ead9b4; background: #fff; border-radius: 999px; padding: 5px 14px; cursor: pointer; font: inherit; font-size: .95rem; color: #2b2418; }
.pg-tab[aria-selected="true"] { background: #f2a93b; border-color: #e0952a; font-weight: 700; color: #2a1800; }
.pg-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin: 12px 0; }
.pg-stat { background: #fff6e0; border: 1px solid #ead9b4; border-radius: 12px; padding: 8px 12px; }
.pg-stat b { display: block; font-size: 1.5rem; color: #b35a00; }
.pg-stat span { font-size: .85rem; color: #6b604c; }
.pg-list { list-style: none; margin: 0; padding: 0; }
.pg-list li { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.4fr) auto; gap: 4px 14px; align-items: center; padding: 8px 4px; border-bottom: 1px solid #f0e4c8; }
.pg-list .pg-p { font-family: var(--f-latin, var(--f-greek, Georgia, serif)); font-size: 1.15rem; color: #2b2418; }
.pg-list .pg-p svg { width: 2em; height: 2em; vertical-align: middle; }
.pg-list .pg-ask { display: block; font-family: var(--f-body, system-ui, sans-serif); font-size: .8rem; color: #6b604c; }
.pg-list .pg-a { font-size: .98rem; }
.pg-list .pg-a .pg-given { display: block; color: #d9483b; font-size: .88rem; text-decoration: line-through; }
.pg-list .pg-a .pg-ex { display: block; color: #6b604c; font-size: .85rem; }
.pg-list .pg-tl { display: block; font-size: .78rem; color: #6b604c; }
.pg-dots { display: inline-flex; gap: 3px; }
.pg-dots i { width: 10px; height: 10px; border-radius: 50%; background: #d9483b; display: inline-block; }
.pg-dots i.ok { background: #2f9e44; }
.pg-skill { display: grid; grid-template-columns: minmax(0, 2fr) minmax(90px, 1.3fr) 56px 90px; gap: 10px; align-items: center; padding: 6px 2px; border-bottom: 1px solid #f0e4c8; font-size: .95rem; }
.pg-bar { height: 12px; background: #f3e6c8; border-radius: 99px; overflow: hidden; }
.pg-bar > div { height: 100%; border-radius: 99px; }
.pg-pct { text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
.pg-trend { font-size: .8rem; color: #6b604c; display: flex; align-items: center; gap: 6px; }
.pg-trend svg { width: 56px; height: 18px; }
.pg-up { color: #2f9e44; font-weight: 700; } .pg-down { color: #d9483b; font-weight: 700; }
.pg-days { display: flex; align-items: flex-end; gap: 4px; height: 130px; padding: 6px 0 0; border-bottom: 2px solid #ead9b4; }
.pg-day { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: stretch; height: 100%; position: relative; }
.pg-day .r { background: #2f9e44; border-radius: 3px 3px 0 0; } .pg-day .w { background: #f0a39b; }
.pg-day .r:only-child, .pg-day .w:first-child { border-radius: 3px 3px 0 0; }
.pg-dlab { display: flex; gap: 4px; font-size: .7rem; color: #6b604c; } .pg-dlab span { flex: 1; text-align: center; }
.pg-empty { color: #6b604c; font-style: italic; padding: 10px 0; }
.pg-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 12px; }
.pg-go { border: 1px solid #e0952a; background: #f2a93b; color: #2a1800; font: inherit; font-weight: 700; padding: 8px 16px; border-radius: 10px; cursor: pointer; box-shadow: 0 3px 0 #d0851e; }
.pg-go:hover, .pg-go:focus-visible { background: #ffbf55; outline: none; }
.pg-plain { border: 1px solid #ead9b4; background: #fff; font: inherit; padding: 7px 14px; border-radius: 10px; cursor: pointer; color: #2b2418; }
.pg-plain:hover, .pg-plain:focus-visible { border-color: #f2a93b; outline: none; }
.pg-plain.pg-danger { color: #b3261e; }
.pg-note { font-size: .85rem; color: #6b604c; }
.pg-card { text-align: center; padding: 10px 0; }
.pg-card .pg-ask { color: #6b604c; }
.pg-card .pg-big { font-family: var(--f-latin, var(--f-greek, Georgia, serif)); font-size: 2rem; margin: 8px 0 14px; color: #2b2418; }
.pg-card .pg-big svg { width: 3em; height: 3em; }
.pg-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
.pg-opt { border: 2px solid #e2cc9c; background: #fff; border-radius: 12px; padding: 12px; font: inherit; font-size: 1.05rem; cursor: pointer; color: #2b2418; box-shadow: 0 3px 0 #d9bf87; }
.pg-opt:hover:not(:disabled), .pg-opt:focus-visible { border-color: #f2a93b; outline: none; }
.pg-opt.ok { background: #2f9e44; color: #fff; border-color: #2f9e44; } .pg-opt.no { background: #d9483b; color: #fff; border-color: #d9483b; }
.pg-fb { min-height: 1.6em; margin-top: 12px; font-weight: 700; }
.pg-fb.ok { color: #2f9e44; } .pg-fb.no { color: #d9483b; }
.pg-timeup { text-align: center; padding: 26px 18px; }
.pg-timeup b { display: block; font: 700 2.2rem var(--f-display, Georgia, serif); color: #b35a00; }
.pg-stat-rank { cursor: pointer; position: relative; padding-left: 54px; grid-column: span 2; } .pg-stat-rank svg { position: absolute; left: 8px; top: 12px; width: 38px; height: 38px; }
.pg-rank { display: flex; gap: 14px; align-items: center; background: #fff6e0; border: 1px solid #ead9b4; border-radius: 14px; padding: 12px 16px; margin: 12px 0 6px; }
.pg-rank > svg { width: 64px; height: 64px; flex: none; }
.pg-rname { font: 700 1.5rem var(--f-display, Georgia, serif); color: #b35a00; }
.pg-ladder, .pg-stds { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; }
.pg-ladder li, .pg-stds li { display: flex; gap: 8px; align-items: center; padding: 6px 8px; border: 1px solid #f0e4c8; border-radius: 10px; color: #8c8270; background: #fbf8f0; }
.pg-ladder li svg, .pg-stds li svg { width: 34px; height: 34px; flex: none; }
.pg-ladder li b, .pg-stds li b { display: block; font-size: .92rem; } .pg-ladder small, .pg-stds small { display: block; font-size: .75rem; line-height: 1.25; }
.pg-ladder li.won, .pg-stds li.won { color: #2b2418; background: #fff; border-color: #ead9b4; }
.pg-ladder li.now { color: #2b2418; background: #fff1d2; border: 2px solid #f2a93b; }
.pg-toast { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 1001; display: flex; gap: 12px; align-items: center; background: #fffdf7; color: #2b2418; border: 2px solid #f2a93b; border-radius: 14px; padding: 10px 16px; box-shadow: 0 10px 30px rgba(0,0,0,.25); cursor: pointer; transition: opacity .6s, transform .6s; font-family: var(--f-body, system-ui, sans-serif); max-width: calc(100vw - 24px); }
.pg-toast svg { width: 44px; height: 44px; flex: none; } .pg-toast b { display: block; color: #b35a00; } .pg-toast span { font-size: .85rem; color: #6b604c; }
.pg-toast.out { opacity: 0; transform: translate(-50%, -20px); }
@media (prefers-reduced-motion: reduce) { .pg-toast { transition: none; } }
.pg-pat { border: 1px solid #ead9b4; border-left: 5px solid #f2a93b; border-radius: 12px; padding: 10px 14px; margin: 10px 0; background: #fffaf0; }
.pg-pat-h { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; justify-content: space-between; }
.pg-pat-h b { font-size: 1.05rem; color: #2b2418; }
.pg-pat-tip { margin: 6px 0; font-size: .95rem; }
.pg-pat .pg-list li { padding: 5px 2px; }
.pg-sorted { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 6px; }
.pg-sorted li { color: #2f9e44; font-weight: 700; padding: 4px 8px; border: 1px solid #cfe8d2; border-radius: 10px; background: #f4fbf4; }
.pg-patnote { background: #fff1d2; border: 1px solid #f2a93b; border-radius: 12px; padding: 8px 12px; margin: 12px 0 4px; }
html.ek-nox .pg-pat, html.ek-nox .pg-patnote, html.ek-nox .pg-sorted li { background: #2f251b !important; border-color: #6c5236 !important; color: #f1e4c8 !important; }
html.ek-nox .pg-pat-h b { color: #ffc766 !important; }
@media (max-width: 620px) { .pg-list li { grid-template-columns: 1fr; } .pg-skill { grid-template-columns: 1fr 70px 48px; } .pg-skill .pg-trend { display: none; } }

/* clearer letters: a plain sans-serif, larger, with more space; no italics or capitals-only headings */
html.pg-clear { font-size: 112.5%; }
html.pg-clear body { font-size: 20px; line-height: 1.6; }
html.pg-clear body, html.pg-clear body *:not(svg):not(svg *) {
  font-family: ${GREEK ? "Arial, 'Segoe UI', 'Noto Sans', 'DejaVu Sans', Verdana, sans-serif" : "Verdana, Tahoma, 'Segoe UI', Arial, 'Noto Sans', sans-serif"} !important;
  font-style: normal !important; text-transform: none !important; font-variant: normal !important; letter-spacing: .03em !important; word-spacing: .12em;
}
html.pg-clear p, html.pg-clear li, html.pg-clear .qask, html.pg-clear .feedback { line-height: 1.65; }
@media print { .pg-tools, .pg-review, .pg-noerr, .pg-ov { display: none !important; } }


/* ---------- tidier layouts on phones and iPads (every page) ---------- */
select { max-width: 100%; }
img, canvas, video { max-width: 100%; }
.pg-tools { display: inline-flex; flex-wrap: wrap; gap: 6px; }
@media (pointer: coarse) { .btn, .chip, .pg-btn, .domum { min-height: 40px; } .opt { min-height: 52px; } }
@media (min-width: 601px) and (max-width: 1100px) {
  main { padding-left: max(18px, env(safe-area-inset-left, 0px)); padding-right: max(18px, env(safe-area-inset-right, 0px)); }
  /* four answers: two by two on an iPad, not three and one */
  .opts:has(> :nth-child(4):last-child) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .topbar { gap: 8px 10px; padding: 8px max(12px, env(safe-area-inset-left, 0px)); }
  .topbar .brand { font-size: 1.15rem; }
  main { padding: 14px max(10px, env(safe-area-inset-left, 0px)) 48px; }
  .panel { padding: 14px; border-radius: 12px; }
  .qprompt { font-size: 1.6rem; margin-bottom: 16px; }
  .teams .team { min-width: 0; flex: 1 1 130px; }
  .row { gap: 8px; }
  .overlay .card { padding: 16px; }
  .pg-dlg { font-size: 16px; }
  .pg-stats { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
}
/* ---------- DIES / NOX: the day and night switch, and lamplight (dark) mode ---------- */
/* ---------- lamplight ---------- */
html.ek-nox{--ink:#1c1610;--ink-2:#2a2018;--ink-3:#382a1e;--line:#5c4630;--text:#f1e4c8;--muted:#cbb895;--brass:#f2a93b;--brass-2:#ffc766;--tablet:#3a2c1e;--tablet-ink:#f5e6c8;--bg:#1c1610;--panel:#2a2018;--raised:#382a1e;--good:#7fd08a;--bad:#ff8a7a;--blue:#8ec2f0;--red:#f0a070;--solo:#7fd08a;--multi:#8ec2f0;--teacher:#f0a070;--ek-plaster:rgba(42,32,24,.93);--ek-head:#ffc766;--ek-marble-edge:#5c4630;color-scheme:dark}
html.ek-nox body{background-color:#17120d!important;background-image:radial-gradient(ellipse at 50% -10%,rgba(255,170,60,.16),rgba(0,0,0,0) 60%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cg fill='%23fff3c4'%3E%3Ccircle cx='165' cy='77' r='1.4' opacity='0.9'/%3E%3Ccircle cx='24' cy='37' r='0.7' opacity='0.7'/%3E%3Ccircle cx='298' cy='29' r='0.9' opacity='0.5'/%3E%3Ccircle cx='44' cy='222' r='1.4' opacity='0.5'/%3E%3Ccircle cx='123' cy='46' r='1.4' opacity='0.5'/%3E%3Ccircle cx='289' cy='63' r='0.9' opacity='0.9'/%3E%3Ccircle cx='321' cy='298' r='0.7' opacity='0.9'/%3E%3Ccircle cx='299' cy='203' r='0.7' opacity='0.5'/%3E%3Ccircle cx='23' cy='285' r='0.9' opacity='0.7'/%3E%3Ccircle cx='214' cy='73' r='0.7' opacity='0.9'/%3E%3Ccircle cx='157' cy='286' r='0.9' opacity='0.5'/%3E%3Ccircle cx='297' cy='292' r='0.9' opacity='0.7'/%3E%3Ccircle cx='49' cy='280' r='0.7' opacity='0.9'/%3E%3Ccircle cx='30' cy='316' r='0.9' opacity='0.7'/%3E%3Ccircle cx='348' cy='272' r='1.4' opacity='0.7'/%3E%3Ccircle cx='238' cy='299' r='1.4' opacity='0.7'/%3E%3Ccircle cx='153' cy='127' r='0.9' opacity='0.9'/%3E%3Ccircle cx='399' cy='124' r='0.7' opacity='0.9'/%3E%3Ccircle cx='153' cy='268' r='1.4' opacity='0.7'/%3E%3Ccircle cx='373' cy='229' r='1.1' opacity='0.9'/%3E%3Ccircle cx='37' cy='60' r='1.4' opacity='0.5'/%3E%3Ccircle cx='387' cy='175' r='0.9' opacity='0.7'/%3E%3Ccircle cx='215' cy='20' r='0.7' opacity='0.9'/%3E%3Ccircle cx='293' cy='160' r='1.1' opacity='0.9'/%3E%3Ccircle cx='179' cy='304' r='1.4' opacity='0.9'/%3E%3Ccircle cx='233' cy='35' r='0.7' opacity='0.7'/%3E%3Ccircle cx='242' cy='356' r='0.7' opacity='0.5'/%3E%3Ccircle cx='374' cy='359' r='1.1' opacity='0.9'/%3E%3Ccircle cx='295' cy='348' r='1.4' opacity='0.7'/%3E%3Ccircle cx='366' cy='197' r='1.1' opacity='0.5'/%3E%3Ccircle cx='236' cy='181' r='0.9' opacity='0.9'/%3E%3Ccircle cx='59' cy='252' r='0.7' opacity='0.5'/%3E%3Ccircle cx='393' cy='147' r='0.9' opacity='0.9'/%3E%3Ccircle cx='126' cy='203' r='1.4' opacity='0.7'/%3E%3Ccircle cx='41' cy='85' r='1.4' opacity='0.7'/%3E%3Ccircle cx='281' cy='142' r='0.9' opacity='0.7'/%3E%3Ccircle cx='281' cy='142' r='1.4' opacity='0.7'/%3E%3Ccircle cx='349' cy='194' r='0.9' opacity='0.5'/%3E%3Ccircle cx='42' cy='90' r='0.9' opacity='0.5'/%3E%3Ccircle cx='337' cy='119' r='0.7' opacity='0.7'/%3E%3Ccircle cx='301' cy='93' r='1.1' opacity='0.7'/%3E%3Ccircle cx='2' cy='74' r='1.4' opacity='0.9'/%3E%3Ccircle cx='189' cy='312' r='1.1' opacity='0.5'/%3E%3Ccircle cx='353' cy='263' r='0.7' opacity='0.7'/%3E%3Ccircle cx='399' cy='348' r='1.4' opacity='0.7'/%3E%3Ccircle cx='204' cy='201' r='0.7' opacity='0.7'/%3E%3C/g%3E%3C/svg%3E")!important;background-repeat:no-repeat,repeat!important;background-size:auto,400px 400px!important;background-attachment:fixed!important;color:var(--text)}
html.ek-nox body::before{filter:brightness(.42) saturate(.85) sepia(.2)}
html.ek-nox .ek-walk,html.ek-nox .ek-amb.ek-waves{filter:brightness(.55)}
html.ek-nox body::after{filter:brightness(.38) saturate(.7)}
html.ek-nox .topbar,html.ek-nox header.topbar,html.ek-nox header.top{background:#221a12!important;border-bottom-color:#8a5a20!important;color:var(--text)}
html.ek-nox header .scene{filter:brightness(.6) saturate(.8)}
html.ek-nox h1,html.ek-nox h2,html.ek-nox h3,html.ek-nox .brand,html.ek-nox .panel h2,html.ek-nox .tile h3{color:var(--brass-2)!important;text-shadow:none!important}
html.ek-nox .panel,html.ek-nox .tile,html.ek-nox .doors .door,html.ek-nox .door,html.ek-nox .lock,html.ek-nox .team,html.ek-nox .board,html.ek-nox .console,html.ek-nox .overlay .card,html.ek-nox .quick a,html.ek-nox .card,html.ek-nox .box,html.ek-nox .cell{background-color:#2a2018!important;background-image:none!important;color:var(--text)!important;border-color:#5c4630!important;box-shadow:0 4px 14px rgba(0,0,0,.35)!important}
html.ek-nox .panel:not(.eff-cert){box-shadow:inset 0 6px 0 #6a2a20,inset 0 9px 0 #8a6a2a,0 4px 14px rgba(0,0,0,.35)!important}
html.ek-nox .btn,html.ek-nox .chip,html.ek-nox .opt,html.ek-nox .domum,html.ek-nox .back,html.ek-nox .pg-btn{background-color:#3a2c1e!important;background-image:none!important;color:#f5e6c8!important;border-color:#6c5236!important}
html.ek-nox .btn.primary,html.ek-nox .lock button{background-image:linear-gradient(180deg,#f7cf7d,#e0a040 52%,#c07a22)!important;color:#241200!important;border-color:#8a5212!important}
html.ek-nox .chip[aria-pressed="true"]{background-image:linear-gradient(180deg,#d98a5a,#b8653a)!important;color:#1a0a00!important}
html.ek-nox .opt.right{background:#2f7a3a!important;color:#fff!important}html.ek-nox .opt.wrong{background:#a83a30!important;color:#fff!important}
html.ek-nox input,html.ek-nox select,html.ek-nox textarea,html.ek-nox .typein{background:#1c1610!important;color:var(--text)!important;border-color:#6c5236!important}
html.ek-nox .qask,html.ek-nox .muted,html.ek-nox .latin,html.ek-nox .tile .latin,html.ek-nox .door .latin,html.ek-nox header p,html.ek-nox footer,html.ek-nox .tag{color:var(--muted)!important}
html.ek-nox .qprompt,html.ek-nox .qprompt .lat,html.ek-nox p,html.ek-nox li,html.ek-nox label,html.ek-nox td,html.ek-nox th{color:inherit}
html.ek-nox .feedback.good{color:#8fe09a!important}html.ek-nox .feedback.bad{color:#ff9a8a!important}
html.ek-nox .tile .art .ek-tileart{filter:brightness(.82) saturate(.9)}
html.ek-nox .ek-bubble{background:#2a2018;color:var(--text);border-color:#c07a22}html.ek-nox .ek-bubble b{color:#ffc766}html.ek-nox .ek-bubble .ek-gtip{color:var(--muted)}
html.ek-nox .pg-dlg,html.ek-nox .pg-toast{background:#241c14!important;color:#f1e4c8!important;border-color:#6c5236!important}
html.ek-nox .pg-dlg h2,html.ek-nox .pg-dlg h3,html.ek-nox .pg-rname,html.ek-nox .pg-stat b,html.ek-nox .pg-toast b,html.ek-nox .pg-timeup b{color:#ffc766!important}
html.ek-nox .pg-dlg small,html.ek-nox .pg-note,html.ek-nox .pg-stat span,html.ek-nox .pg-list .pg-ask,html.ek-nox .pg-list .pg-tl,html.ek-nox .pg-list .pg-ex,html.ek-nox .pg-trend,html.ek-nox .pg-dlab,html.ek-nox .pg-empty,html.ek-nox .pg-toast span{color:#cbb895!important}
html.ek-nox .pg-list .pg-p,html.ek-nox .pg-card .pg-big,html.ek-nox .pg-x,html.ek-nox .pg-tab,html.ek-nox .pg-plain,html.ek-nox .pg-opt{color:#f1e4c8!important}
html.ek-nox .pg-x,html.ek-nox .pg-tab,html.ek-nox .pg-plain,html.ek-nox .pg-opt,html.ek-nox .pg-stat,html.ek-nox .pg-rank,html.ek-nox .pg-ladder li,html.ek-nox .pg-stds li,html.ek-nox .pg-list li,html.ek-nox .ek-avchoose button{background:#2f251b!important;border-color:#5c4630!important;color:#f1e4c8!important;box-shadow:none!important}
html.ek-nox .pg-tab[aria-selected="true"],html.ek-nox .ek-avchoose button[aria-pressed="true"],html.ek-nox .pg-ladder li.now{background:#5a3e1a!important;border-color:#f2a93b!important}
html.ek-nox .pg-ladder li:not(.won):not(.now),html.ek-nox .pg-stds li:not(.won){color:#9a8a6c!important}
html.ek-nox .ek-stages figure{color:#cbb895}html.ek-nox .ek-stages figure.now{color:#ffc766}
html.ek-nox .ek-mapwrap{border-color:#6c5236}html.ek-nox .ek-map{filter:brightness(.78) saturate(.85)}html.ek-nox .ek-mapcap{background:rgba(36,28,20,.92);color:#f1e4c8}
html.ek-nox a{color:#ffc766}html.ek-nox .tile,html.ek-nox .door,html.ek-nox .quick a{color:var(--text)!important}
html.ek-nox .overlay{background:rgba(8,6,4,.78)!important}
/* lamplight: a soft warm pool of light at the top, as from an oil lamp */
html.ek-nox body > .ek-lamp{position:fixed;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(ellipse 60% 45% at 50% 0%,rgba(255,180,80,.13),rgba(255,180,80,0) 70%)}
.pg-nox .ek-dn{display:inline-flex;gap:0;align-items:center}
.pg-nox .ek-dn i{font-style:normal;padding:0 2px;opacity:.55}
html:not(.ek-nox) .pg-nox .ek-d,html.ek-nox .pg-nox .ek-n{opacity:1;text-decoration:underline;text-underline-offset:3px}
.pg-nox svg .ek-sunpart{display:inline}.pg-nox svg .ek-moonpart{display:none}
html.ek-nox .pg-nox svg .ek-sunpart{display:none}html.ek-nox .pg-nox svg .ek-moonpart{display:inline}
`;
function addStyle() {
  if (document.getElementById('pg-style')) return;
  const st = document.createElement('style'); st.id = 'pg-style'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
}
addStyle();

/* ---------------- clearer letters ---------------- */
const clearOn = () => { try { return localStorage.getItem(FONT_KEY) === '1'; } catch (e) { return false; } };
function applyFont() { document.documentElement.classList.toggle('pg-clear', clearOn()); document.querySelectorAll('.pg-font').forEach(b => b.setAttribute('aria-pressed', String(clearOn()))); if (typeof applyAcc === 'function') try { applyAcc(); } catch (e) {} }
applyFont();
function toggleFont() { try { localStorage.setItem(FONT_KEY, clearOn() ? '0' : '1'); } catch (e) {} applyFont(); }

/* ---------------- reading options (behind the Litterae clarae button) ----------------
   The button opens a small panel: clearer letters (as before), larger text, more space
   between lines and letters, a coloured tint over the page (some pupils with dyslexia or
   visual stress read more easily on a tint), stronger contrast and less movement.
   Kept in this browser, like Dies/Nox, and applied on every page. */
const ACC_KEY = 'classicsGames-reading';
const TINTS = { none: 'None', cream: 'Cream', yellow: 'Yellow', blue: 'Blue', green: 'Green', pink: 'Pink' };
function accLoad() { try { return JSON.parse(localStorage.getItem(ACC_KEY) || '{}') || {}; } catch (e) { return {}; } }
function accSave(a) { try { localStorage.setItem(ACC_KEY, JSON.stringify(a)); } catch (e) {} }
const accAny = a => clearOn() || a.big || a.space || a.contrast || a.still || (a.tint && a.tint !== 'none');
function applyAcc() {
  const a = accLoad(), h = document.documentElement;
  h.classList.toggle('pg-big', !!a.big); h.classList.toggle('pg-space', !!a.space);
  h.classList.toggle('pg-contrast', !!a.contrast); h.classList.toggle('pg-still', !!a.still);
  Object.keys(TINTS).forEach(t => h.classList.toggle('pg-tint-' + t, a.tint === t && t !== 'none'));
  document.querySelectorAll('.pg-font').forEach(b => b.setAttribute('aria-pressed', String(!!accAny(a))));
  /* the tint is a see-through layer over the whole page */
  const layer = () => { if (document.body && !document.querySelector('body > .pg-tintlayer')) { const d = document.createElement('div'); d.className = 'pg-tintlayer'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); } };
  if (a.tint && a.tint !== 'none') { if (document.body) layer(); else document.addEventListener('DOMContentLoaded', layer); }
}
(function () {
  const st = document.createElement('style'); st.id = 'pg-acc-style';
  st.textContent = `
html.pg-big { font-size: 125%; } html.pg-big body { font-size: 1.15em; }
html.pg-space body p, html.pg-space body li, html.pg-space body label, html.pg-space body td, html.pg-space body .qask { line-height: 1.95 !important; letter-spacing: .05em !important; word-spacing: .22em !important; }
html.pg-space .pg-acc * { letter-spacing: normal !important; word-spacing: normal !important; line-height: 1.4 !important; }
html.pg-contrast { --muted: #2b2418; --line: #8a6a3a; }
html.pg-contrast body { color: #000; }
html.pg-contrast .muted, html.pg-contrast small, html.pg-contrast .latin, html.pg-contrast .tag, html.pg-contrast .count { color: #2b2418 !important; opacity: 1 !important; }
html.pg-contrast.ek-nox { --muted: #f6ecd8; --line: #b08850; }
html.pg-contrast.ek-nox body, html.pg-contrast.ek-nox .muted, html.pg-contrast.ek-nox small, html.pg-contrast.ek-nox .latin, html.pg-contrast.ek-nox .tag, html.pg-contrast.ek-nox .count { color: #fff8ea !important; }
html.pg-still *, html.pg-still *::before, html.pg-still *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
.pg-tintlayer { display: none; } html[class*="pg-tint-"] .pg-tintlayer { display: block; position: fixed; inset: 0; pointer-events: none; z-index: 2147483000; mix-blend-mode: multiply; }
html.pg-tint-cream .pg-tintlayer { background: rgba(255, 236, 190, .45); }
html.pg-tint-yellow .pg-tintlayer { background: rgba(255, 240, 110, .35); }
html.pg-tint-blue .pg-tintlayer { background: rgba(150, 200, 255, .35); }
html.pg-tint-green .pg-tintlayer { background: rgba(170, 230, 170, .35); }
html.pg-tint-pink .pg-tintlayer { background: rgba(255, 190, 215, .35); }
@media print { html[class*="pg-tint-"] .pg-tintlayer { display: none; } .pg-acc { display: none !important; } }
.pg-acc { position: fixed; z-index: 2147483100; width: min(340px, calc(100vw - 20px)); background: #fffdf7; color: #2b2418; border: 2px solid #e5cf9f; border-radius: 14px; box-shadow: 0 14px 40px rgba(0,0,0,.28); padding: 12px 14px 14px; font: 16px/1.4 var(--f-body, system-ui, sans-serif); text-align: left; }
.pg-acc h2 { margin: 0 0 8px; font: 700 1.05rem/1.2 var(--f-display, Georgia, serif); color: #b35a00; letter-spacing: .03em; display: flex; align-items: center; gap: 8px; }
.pg-acc h2 span { flex: 1; }
.pg-acc label.pg-row { display: flex; align-items: center; gap: 10px; padding: 6px 4px; border-radius: 8px; cursor: pointer; }
.pg-acc label.pg-row:hover { background: #fbf1d4; }
.pg-acc input[type=checkbox] { width: 20px; height: 20px; accent-color: #d0851e; flex: none; }
.pg-acc .pg-row small { display: block; color: #6b604c; font-size: .82rem; }
.pg-acc .pg-tints { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 8px 4px; }
.pg-acc .pg-tints button { border: 2px solid #e2cc9c; border-radius: 999px; padding: 3px 11px; font: inherit; font-size: .88rem; cursor: pointer; color: #2b2418; }
.pg-acc .pg-tints button[aria-pressed="true"] { border-color: #b35a00; box-shadow: 0 0 0 2px #f2c46b; font-weight: 700; }
.pg-acc .pg-acc-foot { display: flex; justify-content: space-between; gap: 8px; margin-top: 8px; }
.pg-acc .pg-acc-foot button, .pg-acc h2 button { border: 1px solid #ead9b4; background: #fff; border-radius: 999px; padding: 4px 12px; cursor: pointer; font: inherit; font-size: .9rem; color: #2b2418; }
html.ek-nox .pg-acc { background: #2a2018; color: #f1e4c8; border-color: #6c5236; }
html.ek-nox .pg-acc h2 { color: #ffc766; } html.ek-nox .pg-acc .pg-row small { color: #cbb895; }
html.ek-nox .pg-acc label.pg-row:hover { background: #382a1e; }
html.ek-nox .pg-acc .pg-acc-foot button, html.ek-nox .pg-acc h2 button { background: #382a1e; color: #f1e4c8; border-color: #6c5236; }
html.ek-nox .pg-acc .pg-tints button { color: #2b2418; }`;
  (document.head || document.documentElement).appendChild(st);
})();
applyAcc();
const TINT_BG = { none: '#fff', cream: '#fff1cf', yellow: '#fff59a', blue: '#cfe6ff', green: '#d7f3d2', pink: '#ffd9e6' };
function closeAcc() { const p = document.querySelector('.pg-acc'); if (p) { p.remove(); document.querySelectorAll('.pg-font').forEach(b => b.setAttribute('aria-expanded', 'false')); } }
function openAcc(btn) {
  if (document.querySelector('.pg-acc')) { closeAcc(); return; }
  const a = accLoad(), row = (k, on, label, help) => `<label class="pg-row"><input type="checkbox" data-acc="${k}"${on ? ' checked' : ''}><span>${label}<small>${help}</small></span></label>`;
  const p = document.createElement('div'); p.className = 'pg-acc'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Reading options');
  p.innerHTML = `<h2><span>${esc(T.font)} <small style="font:400 .8rem var(--f-body,sans-serif);color:inherit;opacity:.75">reading options</small></span><button type="button" data-acc-x aria-label="Close">✕</button></h2>
    ${row('clear', clearOn(), 'Clearer letters', 'a plain, larger font, with no italics')}
    ${row('big', a.big, 'Larger text', 'everything a size bigger')}
    ${row('space', a.space, 'More space', 'between lines, words and letters')}
    ${row('contrast', a.contrast, 'Stronger contrast', 'darker writing (lighter at night)')}
    ${row('still', a.still, 'Less movement', 'no animations')}
    <div class="pg-row" style="padding:6px 4px 0"><span>Coloured tint<small>a colour over the page, which some readers find easier</small></span></div>
    <div class="pg-tints">${Object.keys(TINTS).map(t => `<button type="button" data-tint="${t}" style="background:${TINT_BG[t]}" aria-pressed="${(a.tint || 'none') === t}">${TINTS[t]}</button>`).join('')}</div>
    <div class="pg-acc-foot"><button type="button" data-acc-reset>Back to normal</button><button type="button" data-acc-x>Done</button></div>`;
  document.body.appendChild(p);
  const r = btn.getBoundingClientRect(), w = p.offsetWidth;
  p.style.top = Math.min(r.bottom + 8, window.innerHeight - p.offsetHeight - 10) + 'px';
  p.style.left = Math.max(10, Math.min(r.left, window.innerWidth - w - 10)) + 'px';
  btn.setAttribute('aria-expanded', 'true');
  const first = p.querySelector('input'); if (first) first.focus();
}
document.addEventListener('change', e => {
  const k = e.target.closest && e.target.closest('.pg-acc [data-acc]') && e.target.dataset.acc; if (!k) return;
  if (k === 'clear') { try { localStorage.setItem(FONT_KEY, e.target.checked ? '1' : '0'); } catch (er) {} applyFont(); }
  else { const a = accLoad(); a[k] = e.target.checked; accSave(a); }
  applyAcc();
});
document.addEventListener('click', e => {
  const p = document.querySelector('.pg-acc'); if (!p) return;
  const t = e.target;
  if (t.closest('[data-tint]')) { const a = accLoad(); a.tint = t.closest('[data-tint]').dataset.tint; accSave(a); applyAcc(); p.querySelectorAll('[data-tint]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tint === a.tint))); return; }
  if (t.closest('[data-acc-reset]')) { accSave({}); try { localStorage.setItem(FONT_KEY, '0'); } catch (er) {} applyFont(); applyAcc(); p.querySelectorAll('input[data-acc]').forEach(i => { i.checked = false; }); p.querySelectorAll('[data-tint]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tint === 'none'))); return; }
  if (t.closest('[data-acc-x]')) { const b = document.querySelector('.pg-font'); closeAcc(); if (b) b.focus(); return; }
  if (!p.contains(t) && !t.closest('.pg-font')) closeAcc();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.querySelector('.pg-acc')) { closeAcc(); const b = document.querySelector('.pg-font'); if (b) b.focus(); } });

/* ---------------- dies / nox (lamplight mode) ---------------- */
const noxOn = () => { try { return localStorage.getItem(NOX_KEY) === '1'; } catch (e) { return false; } };
function applyNox() { document.documentElement.classList.toggle('ek-nox', noxOn()); document.querySelectorAll('.pg-nox').forEach(b => b.setAttribute('aria-pressed', String(noxOn()))); }
applyNox();
function toggleNox() { try { localStorage.setItem(NOX_KEY, noxOn() ? '0' : '1'); } catch (e) {} applyNox(); }
/* the lamplight glow behind the page */
function lamp() { if (document.body && !document.querySelector('body > .ek-lamp')) { const d = document.createElement('div'); d.className = 'ek-lamp'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); } }

/* ---------------- banner buttons ---------------- */
const ICON_DN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="ek-sunpart"><circle cx="12" cy="12" r="4.2" fill="currentColor" fill-opacity=".25"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g><g class="ek-moonpart"><path d="M15 3.5a8.5 8.5 0 1 0 5.5 13A7 7 0 0 1 15 3.5z" fill="currentColor" fill-opacity=".25"/></g></svg>';
const ICON_STILUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20 15.5 8.5"/><path d="M14 6.5l3.5 3.5 2.3-2.3a1.6 1.6 0 0 0 0-2.3l-1.2-1.2a1.6 1.6 0 0 0-2.3 0z" fill="currentColor" fill-opacity=".25"/><path d="M4 20l1-3.6L7.6 19z" fill="currentColor"/><path d="M3 21.5h8" opacity=".6"/></svg>';
const ICON_SCROLL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M6 20v-5M10.5 20v-9M15 20v-6M19.5 20V6" stroke-width="2.6"/><path d="M4 11l5-4 4 3 6-6" opacity=".7"/><path d="M16 4h3v3" opacity=".7"/></svg>';
const ICON_GLASS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/><path d="M10 19h4l-2-2z" fill="currentColor"/></svg>';

function toolsHTML() {
  const L = GREEK ? 'grc' : 'la';
  return `<button type="button" class="pg-btn pg-nox" aria-pressed="${noxOn()}" title="${esc(T.dnTitle)}">${ICON_DN}<span class="pg-lbl ek-dn"><i class="ek-d" lang="${L}">${esc(T.day)}</i>/<i class="ek-n" lang="${L}">${esc(T.night)}</i></span></button>` +
    `<button type="button" class="pg-btn pg-font" aria-haspopup="dialog" aria-expanded="false" aria-pressed="${!!accAny(accLoad())}" title="${esc(T.fontTitle)}">${ICON_STILUS}<span class="pg-lbl">${esc(T.font)}</span></button>` +
    `<button type="button" class="pg-btn pg-prog" title="${esc(T.progTitle)}">${ICON_SCROLL}<span class="pg-lbl">${esc(T.prog)}</span></button>` +
    (timer.end ? `<span class="pg-btn pg-timer" role="timer" aria-live="off" title="Time left">${ICON_GLASS}<span class="pg-lbl">${timerText()}</span></span>` : '');
}
function placeTools() {
  const slot = document.querySelector('.pg-slot');
  if (slot) { if (!slot.querySelector('.pg-tools')) { const s = document.createElement('span'); s.className = 'pg-tools'; s.innerHTML = toolsHTML(); slot.appendChild(s); } return; }
  const bars = document.querySelectorAll('header.topbar, header.top, #top.topbar');
  bars.forEach(bar => {
    if (bar.querySelector('.pg-tools')) return;
    const s = document.createElement('span'); s.className = 'pg-tools'; s.innerHTML = toolsHTML();
    const date = bar.querySelector(':scope > .ldate');
    if (date) bar.insertBefore(s, date); else bar.appendChild(s);
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pg-nox, .pg-font, .pg-prog, .pg-review');
  if (!b) return;
  if (b.classList.contains('pg-nox')) toggleNox();
  else if (b.classList.contains('pg-font')) openAcc(b);
  else if (b.classList.contains('pg-prog')) openProgress();
  else openReview();
});

/* ---------------- teacher's timer (?tempus=minutes) ---------------- */
const timer = { end: 0, done: false };
(function () {
  try {
    const m = parseFloat(new URLSearchParams(location.search).get('tempus'));
    if (m > 0 && m <= 180) {
      const k = 'pg-timer|' + location.pathname + location.search;
      let end = +sessionStorage.getItem(k);
      if (!end || end < Date.now() - 60 * 60e3) { end = Date.now() + m * 60e3; sessionStorage.setItem(k, String(end)); }
      timer.end = end;
    }
  } catch (e) {}
})();
function timerText() { const left = Math.max(0, Math.round((timer.end - Date.now()) / 1000)); return `${Math.floor(left / 60)}:${pad(left % 60)}`; }
if (timer.end) setInterval(() => {
  document.querySelectorAll('.pg-timer').forEach(el => { el.querySelector('.pg-lbl').textContent = timerText(); el.classList.toggle('low', timer.end - Date.now() < 60e3); });
  if (!timer.done && Date.now() >= timer.end) { timer.done = true; timeUp(); }
}, 500);
function timeUp() {
  const errs = run.filter(r => !r.ok).length;
  showDialog(`<header><h2>${esc(T.timeUp)}<small>${esc(T.timeUpEn)}</small></h2><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body pg-timeup"><b>⌛</b><p>Stop and put your hands up.</p>
    <div class="pg-row" style="justify-content:center">${errs ? `<button type="button" class="pg-go" data-act="review">${esc(T.review)} (${errs})</button>` : ''}<button type="button" class="pg-plain" data-close>${esc(T.close)}</button></div></div>`);
}

/* ---------------- dialogs ---------------- */
let ov = null, lastFocus = null;
function showDialog(html, label) {
  closeDialog();
  lastFocus = document.activeElement;
  ov = document.createElement('div'); ov.className = 'pg-ov';
  ov.innerHTML = `<div class="pg-dlg" role="dialog" aria-modal="true" aria-label="${esc(label || '')}" tabindex="-1">${html}</div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => {
    if (e.target === ov || e.target.closest('[data-close]')) return closeDialog();
    const a = e.target.closest('[data-act]'); if (a) act(a.dataset.act, a);
  });
  const f = ov.querySelector('.pg-x') || ov.querySelector('.pg-dlg'); f.focus();
  return ov.querySelector('.pg-dlg');
}
function closeDialog() { if (ov) { ov.remove(); ov = null; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} } }
/* keep game keyboard shortcuts from firing while a dialog is open */
['keydown', 'keyup', 'keypress'].forEach(t => window.addEventListener(t, e => {
  if (!ov) return;
  if (e.type === 'keydown' && e.key === 'Escape') closeDialog();
  e.stopImmediatePropagation(); /* buttons still work with Enter and Space; Tab still moves */
}, true));
let practiseState = null;
function act(what, el) {
  if (what === 'review') openReview();
  else if (what === 'tab') openProgress(el.dataset.tab);
  else if (what === 'practise-run') startPractise(run.filter(r => !r.ok).map(r => ({ p: r.prompt, a: r.answer, k: r.ask, o: r.options, html: r.html, lat: r.lat, x: r.explain, t: r.topic, tl: r.topicLabel })), 'run');
  else if (what === 'practise-store') { const s = load(); startPractise(reviewList(s).slice(0, 12), 'store'); }
  else if (what === 'clear1') { el.outerHTML = `<span class="pg-note">This deletes all of your progress on this computer.</span> <button type="button" class="pg-plain pg-danger" data-act="clear2">Yes, clear it</button> <button type="button" class="pg-plain" data-act="tab" data-tab="revise">No, keep it</button>`; }
  else if (what === 'clear2') { try { localStorage.removeItem(KEY); } catch (e) {} openProgress('revise'); }
  else if (what === 'print') printList();
  else if (what === 'pick') practisePick(+el.dataset.i);
  else if (what === 'show') practiseShow();
  else if (what === 'self') practiseSelf(el.dataset.ok === '1');
  else if (what === 'pnext') practiseNext();
  else if (what === 'pat-practise') practisePattern(el.dataset.key);
}

/* ---------------- review errors (this game) ---------------- */
function itemHTML(p, a, ask, given, ex, html, tl, dots) {
  const P = html ? p : showText(p), A = html ? a : showText(a), G = html ? given : showText(given);
  return `<li><div><span class="pg-p">${P}</span>${ask ? `<span class="pg-ask">${showText(ask)}</span>` : ''}</div>
    <div class="pg-a">${given ? `<span class="pg-given" title="Your answer">${G}</span>` : ''}<b>${A}</b>${ex ? `<span class="pg-ex">${showText(ex)}</span>` : ''}${tl ? `<span class="pg-tl">${esc(tl)}</span>` : ''}</div>
    <div>${dots || ''}</div></li>`;
}
function openReview() {
  const errs = run.filter(r => !r.ok);
  const seen = new Set(), list = errs.filter(r => { const k = strip(r.prompt) + '|' + strip(r.answer); if (seen.has(k)) return false; seen.add(k); return true; });
  const right = run.filter(r => r.ok).length;
  const inRun = {}; errs.forEach(r => (r.keys || []).forEach(k => { inRun[k] = (inRun[k] || 0) + 1; }));
  const sNow = load(), pats = Object.keys(inRun).filter(k => sNow.pat && sNow.pat[k] && (inRun[k] >= 2 || patActive(k, sNow.pat[k])))
    .sort((a, b) => inRun[b] - inRun[a]).slice(0, 3).map(k => Object.assign({ key: k, p: sNow.pat[k] }, describe(k, sNow.pat[k])));
  const patBlock = pats.length ? `<h3>${esc(T.patterns)} <small>the same kind of mistake more than once</small></h3>${pats.map(x => patternCard(x, `<span class="pg-note">${inRun[x.key]} time${inRun[x.key] === 1 ? '' : 's'} in this game</span>`)).join('')}<h3>Every mistake in this game</h3>` : '';
  showDialog(`<header><h2>${esc(T.review)}<small>Review errors: the questions to look at again from this game</small></h2><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body">
    <p class="pg-note">${right} right and ${errs.length} wrong in this game. The crossed-out answer is the one you gave; the bold one is right.</p>
    ${patBlock}${list.length ? `<ul class="pg-list">${list.map(r => itemHTML(r.prompt, r.answer, r.ask, r.given, r.explain, r.html, r.topicLabel)).join('')}</ul>
    <div class="pg-row"><button type="button" class="pg-go" data-act="practise-run">${esc(T.again)}: try these again</button><button type="button" class="pg-plain" data-act="tab" data-tab="revise">${esc(T.prog)}</button><button type="button" class="pg-plain" data-close>${esc(T.close)}</button></div>`
      : `<p class="pg-empty">${esc(T.noErr)} ${esc(T.noErrEn)}.</p><div class="pg-row"><button type="button" class="pg-plain" data-close>${esc(T.close)}</button></div>`}
    </div>`, T.review);
}

/* ---------------- practise (in the dialog) ---------------- */
function startPractise(items, from) {
  if (!items.length) return;
  practiseState = { items: items.slice().sort(() => Math.random() - .5), i: 0, right: 0, from };
  drawPractise();
}
function drawPractise() {
  const st = practiseState, it = st.items[st.i];
  const P = it.html ? it.p : showText(it.p);
  const opts = it.o && it.o.length >= 2 ? it.o.slice().sort(() => Math.random() - .5) : null;
  st.opts = opts;
  showDialog(`<header><h2>${esc(T.practise)}<small>Practise: question ${st.i + 1} of ${st.items.length}</small></h2><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body pg-card"><div class="pg-ask">${showText(it.k || '')}</div><div class="pg-big">${P}</div>
    ${opts ? `<div class="pg-opts">${opts.map((o, i) => `<button type="button" class="pg-opt" data-act="pick" data-i="${i}">${showText(o)}</button>`).join('')}</div>`
      : `<div id="pg-reveal"><button type="button" class="pg-go" data-act="show">Show the answer</button></div>`}
    <div class="pg-fb" id="pg-fb" role="status"></div><div class="pg-row" style="justify-content:center" id="pg-after"></div></div>`, T.practise);
}
function practiseDone(ok, given) {
  const st = practiseState, it = st.items[st.i];
  if (ok) st.right++;
  record({ ok, prompt: it.p, answer: it.a, ask: it.k, topic: it.t, topicLabel: it.tl, options: it.o, html: it.html, lat: it.lat, explain: it.x, given: given || '', practice: true });
  /* practice answers should not appear as errors of the game that has just ended */
  run.pop();
  const fb = ov.querySelector('#pg-fb');
  fb.className = 'pg-fb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = ok ? esc(T.well) + ' ✓' : `✗ ${it.html ? it.a : showText(it.a)}${it.x ? `<div class="pg-note">${showText(it.x)}</div>` : ''}`;
  const last = st.i >= st.items.length - 1;
  ov.querySelector('#pg-after').innerHTML = `<button type="button" class="pg-go" data-act="pnext">${last ? 'Finish' : 'Next ➜'}</button>`;
  ov.querySelector('#pg-after .pg-go').focus();
}
function practisePick(i) {
  const st = practiseState, it = st.items[st.i], pick = st.opts[i], ok = strip(pick) === strip(it.a);
  ov.querySelectorAll('.pg-opt').forEach((b, k) => { b.disabled = true; if (strip(st.opts[k]) === strip(it.a)) b.classList.add('ok'); else if (k === i) b.classList.add('no'); });
  practiseDone(ok, ok ? '' : pick);
}
function practiseShow() {
  const it = practiseState.items[practiseState.i];
  ov.querySelector('#pg-reveal').innerHTML = `<div class="pg-big" style="font-size:1.4rem">${it.html ? it.a : showText(it.a)}</div><p class="pg-note">Were you right?</p>
    <div class="pg-row" style="justify-content:center"><button type="button" class="pg-go" data-act="self" data-ok="1">✓ I knew it</button><button type="button" class="pg-plain" data-act="self" data-ok="0">✗ Not yet</button></div>`;
}
function practiseSelf(ok) { ov.querySelector('#pg-reveal').querySelectorAll('button').forEach(b => b.disabled = true); practiseDone(ok); ov.querySelector('#pg-fb').innerHTML = ok ? esc(T.well) + ' ✓' : 'Keep practising this one.'; }
function practiseNext() {
  const st = practiseState;
  if (st.i < st.items.length - 1) { st.i++; return drawPractise(); }
  showDialog(`<header><h2>${esc(T.well)}<small>Practice finished</small></h2><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body pg-card"><div class="pg-big">${st.right} / ${st.items.length}</div>
    <div class="pg-row" style="justify-content:center"><button type="button" class="pg-plain" data-act="tab" data-tab="${st.from === 'pattern' ? 'patterns' : 'revise'}">${esc(T.prog)}</button><button type="button" class="pg-plain" data-close>${esc(T.close)}</button></div></div>`);
}

/* ---------------- progress dialog ---------------- */
function reviewList(s) {
  return Object.values(s.items).filter(needsReview)
    .sort((a, b) => ((b.h.slice(-3).split('0').length - a.h.slice(-3).split('0').length)) || (b.w - a.w) || ((b.lw || 0) - (a.lw || 0)));
}
const dots = it => `<span class="pg-dots" title="Your last answers, oldest first">${it.h.split('').map(c => `<i class="${c === '1' ? 'ok' : ''}"></i>`).join('')}</span>`;
function sumDays(d, from, to) { let r = 0, n = 0; Object.keys(d || {}).forEach(k => { if (k >= from && (!to || k < to)) { r += d[k][0]; n += d[k][1]; } }); return [r, n]; }
function colour(p) { return p >= .8 ? '#2f9e44' : p >= .6 ? '#f2a93b' : '#d9483b'; }
function spark(d) {
  /* accuracy week by week for the last 8 weeks */
  const weeks = [], now = new Date();
  for (let i = 7; i >= 0; i--) { const s0 = new Date(now); s0.setDate(s0.getDate() - i * 7); weeks.push(mondayKey(dayKey(s0))); }
  const pts = weeks.map((w, i) => { const nx = i < 7 ? weeks[i + 1] : '9999'; const [r, n] = sumDays(d, w, nx); return n ? r / n : null; });
  const xy = pts.map((p, i) => p == null ? null : [i * 8, 16 - p * 14]).filter(Boolean);
  if (xy.length < 2) return '';
  return `<svg viewBox="-2 0 60 18" aria-hidden="true"><polyline points="${xy.map(p => p.join(',')).join(' ')}" fill="none" stroke="#b35a00" stroke-width="1.6" stroke-linejoin="round"/>${xy.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#b35a00"/>`).join('')}</svg>`;
}
function skillRow(label, d) {
  const [r, n] = sumDays(d, '0'); if (!n) return '';
  const p = r / n;
  const wk = dayKey(new Date(Date.now() - 7 * 864e5));
  const [r1, n1] = sumDays(d, wk), [r0, n0] = sumDays(d, '0', wk);
  let tr = '';
  if (n1 >= 3 && n0 >= 3) { const diff = r1 / n1 - r0 / n0; tr = diff > .05 ? '<span class="pg-up" title="Better this week">▲</span>' : diff < -.05 ? '<span class="pg-down" title="Worse this week">▼</span>' : '<span title="About the same this week">■</span>'; }
  return `<div class="pg-skill"><div>${esc(label)} <span class="pg-note">(${n})</span></div><div class="pg-bar" title="${r} right out of ${n}"><div style="width:${Math.round(p * 100)}%;background:${colour(p)}"></div></div><div class="pg-pct">${Math.round(p * 100)}%</div><div class="pg-trend">${spark(d)}${tr}</div></div>`;
}
function openProgress(tab) {
  tab = tab || 'revise';
  const s = load(), items = Object.values(s.items);
  const rev = reviewList(s), secure = items.filter(isSecure).length;
  const [rAll, nAll] = sumDays(s.days, '0');
  const wk = dayKey(new Date(Date.now() - 6 * 864e5));
  const [, nWeek] = sumDays(s.days, wk);
  let streak = 0; for (let i = 0; i < 400; i++) { const k = dayKey(new Date(Date.now() - i * 864e5)); if (s.days[k]) streak++; else if (i > 0) break; }
  const tabs = [['badges', GREEK ? 'Τιμαί' : 'Insignia', 'Badges'], ['revise', T.revise, 'Words and forms to revise'], ['patterns', T.patterns, 'Mistakes I keep making'], ['skills', T.skills, 'Grammar points and terms'], ['time', T.overTime, 'Day by day']];
  let body = '';
  if (tab === 'badges') body = badgesHTML(s);
  else if (!nAll) body = `<p class="pg-empty">Nothing yet. Play any game and your answers will be kept here, on this computer only.</p>`;
  else if (tab === 'patterns') body = patternsHTML(s);
  else if (tab === 'revise') {
    const ap = activePatterns(s);
    body = (ap.length ? `<div class="pg-patnote"><b>${esc(T.patterns)}:</b> you keep ${ap.slice(0, 2).map(x => x.word ? 'mixing up two words' : esc(x.title.charAt(0).toLowerCase() + x.title.slice(1))).join(', and ')}. <button type="button" class="pg-plain" data-act="tab" data-tab="patterns">See tips and practise</button></div>` : '') + (rev.length ? `<h3>${esc(T.revise)} <small>${rev.length} word${rev.length === 1 ? '' : 's'} and form${rev.length === 1 ? '' : 's'} to revise. Each one leaves the list when you get it right three times in a row.</small></h3>
      <ul class="pg-list">${rev.slice(0, 60).map(it => itemHTML(it.p, it.a, it.k, '', it.x, it.html, it.tl, dots(it))).join('')}</ul>
      <div class="pg-row"><button type="button" class="pg-go" data-act="practise-store">${esc(T.practise)}: practise ${Math.min(12, rev.length)} now</button><button type="button" class="pg-plain" data-act="print">Print this list</button></div>`
      : `<p class="pg-empty">${esc(T.well)} Nothing to revise at the moment.</p>`);
  } else if (tab === 'skills') {
    const tps = Object.entries(s.topics).map(([k, v]) => ({ k, v, n: sumDays(v.d, '0')[1] })).filter(x => x.n).sort((a, b) => sumDays(a.v.d, '0')[0] / a.n - sumDays(b.v.d, '0')[0] / b.n);
    const tms = TERMS.map(([, l]) => l).filter(l => s.terms[l]).map(l => ({ l, d: s.terms[l].d }));
    body = `<h3>Grammar points and word lists <small>weakest first; the line shows week by week</small></h3>${tps.map(x => skillRow(x.v.l, x.v.d)).join('') || '<p class="pg-empty">None yet.</p>'}
      ${tms.length ? `<h3>Grammar terms <small>cases, tenses and other terms in questions that ask what a form is</small></h3>${tms.map(x => skillRow(x.l, x.d)).join('')}` : ''}`;
  } else {
    const days = []; for (let i = 13; i >= 0; i--) days.push(dayKey(new Date(Date.now() - i * 864e5)));
    const max = Math.max(1, ...days.map(k => (s.days[k] || [0, 0])[1]));
    body = `<h3>The last 14 days <small>green: right · pink: wrong</small></h3>
      <div class="pg-days">${days.map(k => { const [r, n] = s.days[k] || [0, 0]; return `<div class="pg-day" title="${k}: ${r} right out of ${n}">${n ? `<div class="w" style="height:${(n - r) / max * 100}%"></div><div class="r" style="height:${r / max * 100}%"></div>` : ''}</div>`; }).join('')}</div>
      <div class="pg-dlab">${days.map(k => `<span>${+k.slice(8)}</span>`).join('')}</div>
      <h3>Week by week</h3>${(() => { const out = []; for (let i = 7; i >= 0; i--) { const a = mondayKey(dayKey(new Date(Date.now() - i * 7 * 864e5))), b = mondayKey(dayKey(new Date(Date.now() - (i - 1) * 7 * 864e5))); const [r, n] = sumDays(s.days, a, i ? b : '9999'); if (n) out.push(`<div class="pg-skill"><div>Week of ${new Date(a + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} <span class="pg-note">(${n})</span></div><div class="pg-bar"><div style="width:${Math.round(r / n * 100)}%;background:${colour(r / n)}"></div></div><div class="pg-pct">${Math.round(r / n * 100)}%</div><div></div></div>`); } return out.join('') || '<p class="pg-empty">None yet.</p>'; })()}`;
  }
  showDialog(`<header><h2>${esc(T.prog)}<small>My progress, kept on this computer only</small></h2><button type="button" class="pg-plain pg-showt" data-scope="week">👁 Show my teacher</button><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body">
    <div class="pg-stats"><div class="pg-stat pg-stat-rank" data-act="tab" data-tab="badges" title="Badges">${rankSVG(rankOf(s.xp || 0).i, rankOf(s.xp || 0).kind, true)}<b>${esc(rankOf(s.xp || 0).name)}</b><span>${s.xp || 0} points</span></div><div class="pg-stat"><b>${nAll ? Math.round(rAll / nAll * 100) + '%' : '–'}</b><span>right overall (${nAll} answers)</span></div>
      <div class="pg-stat"><b>${nWeek}</b><span>answers in the last 7 days</span></div>
      <div class="pg-stat"><b>${rev.length}</b><span>to revise</span></div>
      <div class="pg-stat"><b>${secure}</b><span>words and forms secure</span></div>
      <div class="pg-stat"><b>${streak}</b><span>day${streak === 1 ? '' : 's'} in a row</span></div></div>
    <div class="pg-tabs" role="tablist">${tabs.map(([id, l, en]) => `<button type="button" class="pg-tab" role="tab" aria-selected="${id === tab}" data-act="tab" data-tab="${id}" title="${esc(en)}">${esc(l)} <span class="pg-note">${esc(en)}</span></button>`).join('')}</div>
    ${body}
    <div class="pg-row" style="margin-top:22px;border-top:1px solid #f0e4c8;padding-top:12px"><span class="pg-note" style="flex:1">Saved in this browser only. Nothing is sent anywhere.</span>${nAll ? '<button type="button" class="pg-plain pg-danger" data-act="clear1">Clear my progress</button>' : ''}</div>
    </div>`, T.prog);
}
function printList() {
  const s = load(), rev = reviewList(s), ap = activePatterns(s);
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(T.prog)}</title><style>
    body { font: 13pt/1.5 ${GREEK ? 'Arial, sans-serif' : 'Georgia, serif'}; margin: 18mm; color: #000; } h1 { font-size: 18pt; margin: 0 0 4mm; }
    table { width: 100%; border-collapse: collapse; } td, th { border-bottom: 1px solid #999; padding: 5px 6px; text-align: left; vertical-align: top; } th { font-size: 10pt; text-transform: uppercase; }
    .s { font-size: 10pt; color: #444; } svg { width: 1.6em; height: 1.6em; vertical-align: middle; }</style></head><body>
    <h1>${esc(T.prog)}: words and forms to revise</h1><p class="s">Name: ______________________ &nbsp; Date: ${new Date().toLocaleDateString('en-GB')}</p>
    <table><tr><th>Word or form</th><th>Answer</th><th>Grammar point</th></tr>${rev.map(it => `<tr><td>${it.html ? it.p : showText(it.p)}<div class="s">${showText(it.k || '')}</div></td><td>${it.html ? it.a : showText(it.a)}</td><td class="s">${esc(it.tl || '')}</td></tr>`).join('')}</table>
    ${ap.length ? `<h1 style="margin-top:8mm">Mistakes I keep making</h1><table>${ap.map(x => `<tr><td><b>${x.word ? x.title : esc(x.title)}</b><div class="s">${x.word ? x.tip : esc(x.tip)}</div></td></tr>`).join('')}</table>` : ''}
    <script>print()<\/script></body></html>`);
  w.document.close();
}


/* ---------------- "Show my teacher" ----------------
   A clear screen a pupil can turn round to show the teacher: their name, the game just
   played (score, grammar points, mistakes), today and this week, their rank, and the
   mistakes they keep making. On screen only: nothing is printed or sent. */
const NAME_KEY = 'classicsGames-pupilName';
const getName = () => { try { return localStorage.getItem(NAME_KEY) || ''; } catch (e) { return ''; } };
function openShow(scope) {
  const s = load(), name = getName(), now = new Date();
  const [rT, nT] = sumDays(s.days, today());
  const [rW, nW] = sumDays(s.days, dayKey(new Date(Date.now() - 6 * 864e5)));
  const pct = (r, n) => n ? Math.round(100 * r / n) + '%' : '–';
  const rk = rankOf(s.xp || 0), ap = activePatterns(s).slice(0, 3);
  const game = scope === 'game' && run.length ? run : null;
  let gameHTML = '';
  if (game) {
    const right = game.filter(r => r.ok).length, tps = [...new Set(game.map(r => r.topicLabel).filter(Boolean))].slice(0, 6);
    const seen = new Set(), errs = game.filter(r => !r.ok).filter(r => { const k = strip(r.prompt) + '|' + strip(r.answer); if (seen.has(k)) return false; seen.add(k); return true; });
    gameHTML = `<div class="pg-show-game"><h3>${esc(pageGame())} <small>this game</small></h3>
      <div class="pg-show-big"><b>${right}</b> right out of <b>${game.length}</b> <span>(${pct(right, game.length)})</span></div>
      ${tps.length ? `<p class="pg-show-tp">${tps.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
      ${errs.length ? `<h3>Mistakes <small>${errs.length}</small></h3><ul class="pg-list pg-show-errs">${errs.slice(0, 8).map(r => itemHTML(r.prompt, r.answer, r.ask, r.given, '', r.html, '', '')).join('')}</ul>${errs.length > 8 ? `<p class="pg-note">and ${errs.length - 8} more</p>` : ''}` : '<p class="pg-show-ok">✓ No mistakes in this game.</p>'}</div>`;
  }
  showDialog(`<header><h2>Show my teacher<small>${esc(now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))}, ${esc(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))}</small></h2><button type="button" class="pg-x" data-close>✕ ${esc(T.close)}</button></header>
    <div class="pg-body pg-show">
      <label class="pg-show-name">Name <input type="text" id="pgShowName" value="${esc(name)}" placeholder="Type your name" autocomplete="off" maxlength="40"></label>
      ${gameHTML}
      <div class="pg-stats">
        <div class="pg-stat pg-stat-rank">${rankSVG(rk.i, rk.kind, true)}<b>${esc(rk.name)}</b><span>${s.xp || 0} points</span></div>
        <div class="pg-stat"><b>${nT}</b><span>answers today · ${pct(rT, nT)} right</span></div>
        <div class="pg-stat"><b>${nW}</b><span>answers this week · ${pct(rW, nW)} right</span></div>
        <div class="pg-stat"><b>${Object.values(s.items).filter(isSecure).length}</b><span>words and forms secure</span></div>
      </div>
      ${ap.length ? `<h3>${esc(T.patterns)} <small>mistakes I keep making</small></h3><ul class="pg-show-pat">${ap.map(x => `<li><b>${x.word ? x.title : esc(x.title)}</b></li>`).join('')}</ul>` : ''}
    </div>`, 'Show my teacher');
  const inp = document.getElementById('pgShowName');
  if (inp) inp.addEventListener('input', () => { try { localStorage.setItem(NAME_KEY, inp.value.trim()); } catch (e) {} });
}
document.addEventListener('click', e => { const c = e.target.closest && e.target.closest('.pg-camp'); if (c) location.href = c.dataset.href; });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.pg-showt'); if (b) openShow(b.dataset.scope || 'game'); });
(function () {
  const st = document.createElement('style'); st.textContent = `
.pg-show { font-size: 1.08rem; }
.pg-show-name { display: flex; align-items: center; gap: 10px; font-weight: 700; margin-bottom: 12px; }
.pg-show-name input { font: inherit; font-size: 1.25rem; font-weight: 700; padding: 6px 12px; border-radius: 10px; border: 2px solid #e2cc9c; flex: 1; max-width: 420px; background: #fff; color: inherit; }
.pg-show-game { border: 2px solid #f2c46b; border-radius: 14px; padding: 6px 16px 12px; margin-bottom: 14px; background: #fffaf0; }
.pg-show-big { font-size: 1.5rem; } .pg-show-big b { font-size: 2.2rem; color: #b35a00; } .pg-show-big span { color: #6b604c; }
.pg-show-tp { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; } .pg-show-tp span { border: 1px solid #e2cc9c; border-radius: 999px; padding: 1px 10px; font-size: .9rem; }
.pg-show-ok { font-weight: 700; color: #2e7d32; }
.pg-show-pat { margin: 4px 0 0; padding-left: 20px; }
.pg-showt, .pg-camp { margin-left: 8px; }
html.ek-nox .pg-show-game { background: #2a2018; border-color: #6c5236; } html.ek-nox .pg-show-name input { background: #1c1610; border-color: #6c5236; }
html.ek-nox .pg-show-big b { color: #ffc766; } html.ek-nox .pg-show-big span { color: #cbb895; }`;
  (document.head || document.documentElement).appendChild(st);
})();

/* ---------------- end of a game: the "review errors" button ---------------- */
const END_RE = /^\s*(play again|race again|start again|try again|play another|new game|another game|sail again|let.s try level)/i;
/* most games call their last button id="again": New board, New tower, More sentences, Another word... */
const AGAIN_RE = /^\s*(new|more|another|rob another|practise with)\b/i;
const isEndButton = b => (b.id !== 'clear' && b.id !== 'menu' && END_RE.test(b.textContent || '')) || (b.id === 'again' && AGAIN_RE.test(b.textContent || ''));
/* "Return to camp": back to the year-group (or Teacher) page the pupil chose the game from.
   Same rules as the Redi button (shared/redi.js, greek/shared/redi.js): ?from= on the address,
   then the last year page opened in this session, then the redi.js script's data-default. */
const CAMP_NAMES = GREEK
  ? { year7: 'Hoplites (Year 7)', year8: 'Lochagos (Year 8)', teacher: 'Strategos (Teacher)', ekphyge: 'the escape rooms', heortai: 'the festival games' }
  : { year5: 'Tiro (Year 5)', year6: 'Miles (Year 6)', year7: 'Optio (Year 7)', year8: 'Centurio (Year 8)', teacher: 'Legatus (Teacher)', effuge: 'the escape rooms', feriae: 'the seasonal games' };
function campPlace() {
  const ok = v => Object.prototype.hasOwnProperty.call(CAMP_NAMES, v) ? v : '';
  let from = '';
  try { from = ok(new URLSearchParams(location.search).get('from') || ''); } catch (e) {}
  if (!from) { try { from = ok(sessionStorage.getItem(GREEK ? 'greekGames-from' : 'latinGames-from') || ''); } catch (e) {} }
  if (!from) { const rs = document.querySelector('script[src*="redi.js"][data-default]'); from = ok(rs ? rs.getAttribute('data-default') : ''); }
  return from;
}
function campButtonHTML() {
  const from = campPlace();
  const href = from ? '../#' + from : '../';
  const title = from ? 'Return to ' + CAMP_NAMES[from] + ' to choose another game' : 'Return to the activities homepage to choose another game';
  return `<button type="button" class="btn pg-camp" data-href="${esc(href)}" title="${esc(title)}">⛺ Return to camp</button>`;
}
function reviewButtonHTML() {
  const n = run.filter(r => !r.ok).length;
  const show = `<button type="button" class="btn pg-showt" data-scope="game" title="A screen to show your teacher: your score, mistakes and progress">👁 Show my teacher</button>`;
  return (n ? `<button type="button" class="btn pg-review" title="${esc(T.reviewTitle)}">✎ ${esc(T.review)} (${n})</button>`
    : `<span class="pg-noerr pg-review-none" title="${esc(T.noErrEn)}">✓ ${esc(T.noErr)}</span>`) + show + campButtonHTML();
}
/* one review button per game: a game may announce its own end (gameOver) and also show a "Play again" button */
const shownReview = () => [...document.querySelectorAll('.pg-review, .pg-review-none')].some(x => !x.closest('.pg-ov') && x.isConnected && (x.offsetParent !== null || x.getClientRects().length));
function addReviewNear(btn) {
  if (!run.length) return;
  const box = btn.parentElement;
  if (!box || box.querySelector('.pg-review, .pg-review-none') || shownReview()) return;
  const tmp = document.createElement('span'); tmp.innerHTML = reviewButtonHTML();
  [...tmp.children].reverse().forEach(el => btn.insertAdjacentElement('afterend', el));
  ended = true; scrollsAfterGame();
}
/* a game has ended: unroll the scroll of any standard or city just won */
function scrollsAfterGame() { const FF = root.FactFiles; if (FF && FF.pending().length) setTimeout(() => FF.needFamous(() => FF.showPending()), 900); }
function hideReviewButtons() { /* a new game has started: take away any review button left from the last one */
  document.querySelectorAll('.pg-review, .pg-review-none, .pg-showt[data-scope="game"], .pg-camp').forEach(x => { if (!x.closest('.pg-ov')) { const row = x.parentElement; x.remove(); if (row && row.classList.contains('pg-review-row') && !row.children.length) row.remove(); } });
}
function scanForEnd(root0) {
  if (!run.length) return;
  const scope = root0 && root0.querySelectorAll ? root0 : document;
  const btns = scope.matches && scope.matches('button, a.btn') ? [scope] : scope.querySelectorAll('button, a.btn');
  btns.forEach(b => { if (!b.closest('.pg-ov') && isEndButton(b)) addReviewNear(b); });
}
function gameOver(el) {
  if (!run.length) return;
  const host = el || document.querySelector('.result, .panel.result') || document.getElementById('app');
  if (!host || host.querySelector('.pg-review, .pg-review-none') || shownReview()) { ended = true; scrollsAfterGame(); return; }
  const d = document.createElement('div'); d.className = 'row pg-review-row'; d.style.cssText = 'justify-content:center;margin-top:12px';
  d.innerHTML = reviewButtonHTML(); host.appendChild(d); ended = true; scrollsAfterGame();
}

/* ---------------- start ---------------- */
function start() {
  addStyle(); lamp(); placeTools(); scanForEnd(document);
  new MutationObserver(muts => {
    placeTools();
    muts.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && !(ov && ov.contains(n))) scanForEnd(n); }));
  }).observe(document.body, { childList: true, subtree: true });
}
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

root.Progress = { BADGES: { RANKS, STANDARDS, standardFor, standardTopics, rankSVG, stdSVG, XP_RIGHT, XP_SECURE, XP_STANDARD }, record, recordQ, gameOver, open: openProgress, review: openReview, load, GREEK, reviewList: () => reviewList(load()), clearOn, noxOn, rankNames: () => RANKS.map(r => r[1]),
  patterns: () => activePatterns(load()).map(x => ({ key: x.key, title: x.word ? x.plain : x.title, tip: x.word ? strip(x.tip) : x.tip, n: x.p.n })), practisePattern, _diag: { featuresOf, ctxOf, slipKeys, trapKeys, describe, wordOf, masteryCount, mastered } };
})(window);
