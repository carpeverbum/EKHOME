/* =====================================================================
   INSCRIPTION DETECTIVE (Lapides Loquuntur): real Roman inscriptions, most
   of them tombstones and building stones from Roman Britain. Pupils crack
   each abbreviation and Roman numeral on the stone, one clue at a time,
   then answer the detective's questions about who is remembered and who
   set the stone up. Latin only.

   THE CASE FILES are in CASES below. Each has:
     id, title, place, ref (RIB = The Roman Inscriptions of Britain number),
     lv: 1 (Year 5 and 6), 2 (CE Level 1 and 2) or 3 (CE Level 3 and Scholarship),
     lines: the stone line by line, as carved (V for U), with every clue in [ ].
     clues: one for each [ ], in order:
       { f: the Latin in full, en: what it means }   a choose-the-meaning clue
       { n: the number }                              a Roman numeral to type
     full: the whole inscription in full, and en: its translation
     qs: the detective's questions: [question, right answer, wrong, wrong]
   The texts are lightly simplified (line breaks and broken letters).
   ===================================================================== */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const app = $('app');
const esc = UI.esc;
const TITLE = 'Inscription Detective', SUB = 'Lapides Loquuntur · the stones speak';
const KEY = 'inscriptions-solved';

/* the detective's notebook: the common abbreviations */
const NOTEBOOK = [
  ['D M', 'Dis Manibus', 'to the spirits of the dead'], ['H S E', 'hic situs est / hic sita est', 'he / she lies here'],
  ['S T T L', 'sit tibi terra levis', 'may the earth lie light on you'], ['VIX AN', 'vixit annos', 'he / she lived … years'],
  ['AN', 'annorum', 'aged … years'], ['STIP', 'stipendiorum', 'of … years’ service in the army'], ['F', 'filius', 'son (of)'],
  ['LIB', 'libertus', 'freedman (a freed slave)'], ['HER', 'heres', 'heir'], ['F C', 'faciendum curavit', 'had this made'],
  ['EX TEST', 'ex testamento', 'as his will said'], ['LEG', 'legio, legionis', 'legion, of the legion'], ['>', 'centurio', 'centurion'],
  ['EQ', 'eques', 'cavalryman'], ['COH', 'cohors, cohortis', 'cohort (a unit of soldiers)'], ['COS', 'consul', 'consul'],
  ['IMP', 'imperator', 'emperor, general'], ['AVG', 'Augustus', 'Augustus (a title of every emperor)'], ['S P Q R', 'Senatus Populusque Romanus', 'the Senate and the Roman People'],
  ['M · L · C · Q · T · A', 'Marcus · Lucius · Gaius · Quintus · Titus · Aulus', 'first names']
];

const CASES = [
{ id: 'spqr', title: 'The drain cover', place: 'Rome (today)', ref: 'on drain covers and buildings all over Rome', lv: 1, emoji: '🏛️',
  intro: 'Walk round Rome today and you will see these four letters on drain covers, lamp posts and buildings. What do they stand for?',
  lines: ['[S·P·Q·R]'], clues: [{ f: 'Senatus Populusque Romanus', en: 'the Senate and the Roman People' }],
  full: 'Senatus Populusque Romanus', en: 'The Senate and the Roman People.',
  qs: [['Who did the Romans say ruled Rome?', 'The Senate and the people together', 'The emperor alone', 'The army']] },
{ id: 'pantheon', title: 'The Pantheon', place: 'Rome', ref: 'over the porch of the Pantheon', lv: 1, emoji: '⛪',
  intro: 'These huge bronze letters run across the front of the Pantheon, the temple of all the gods. (The building you see today was rebuilt by the emperor Hadrian, but he kept Agrippa’s name.)',
  lines: ['[M]·AGRIPPA·[L·F]·[COS]·TERTIVM·FECIT'], clues: [{ f: 'Marcus', en: 'Marcus (a first name)' }, { f: 'Lucii filius', en: 'son of Lucius' }, { f: 'consul', en: 'consul' }],
  full: 'Marcus Agrippa, Lucii filius, consul tertium fecit.', en: 'Marcus Agrippa, son of Lucius, consul for the third time, made (this).',
  qs: [['What does FECIT mean?', 'made', 'makes', 'will make'], ['How many times had Agrippa been consul?', 'Three', 'Two', 'Four']] },
{ id: 'titus', title: 'The Arch of Titus', place: 'Rome', ref: 'on the Arch of Titus in the Forum', lv: 1, emoji: '🏟️',
  intro: 'This arch was put up after the emperor Titus died, to remember his capture of Jerusalem. To call an emperor DIVVS meant that he had become a god.',
  lines: ['SENATVS', 'POPVLVSQVE·ROMANVS', 'DIVO·TITO·DIVI·VESPASIANI·[F]', 'VESPASIANO·AVGVSTO'], clues: [{ f: 'filio', en: 'son (of)' }],
  full: 'Senatus Populusque Romanus divo Tito, divi Vespasiani filio, Vespasiano Augusto.', en: 'The Senate and the Roman People, to the deified Titus Vespasian Augustus, son of the deified Vespasian.',
  qs: [['Who was Titus’ father?', 'Vespasian', 'Augustus', 'Romanus'], ['Who put up the arch?', 'The Senate and the Roman People', 'Titus', 'Vespasian']] },
{ id: 'regina', title: 'Regina’s tombstone', place: 'South Shields (Arbeia), near Hadrian’s Wall', ref: 'RIB 1065', lv: 1, emoji: '👩🏽',
  intro: 'Regina was a British woman from the Catuvellauni tribe (near St Albans). She had been a slave, but Barates, a merchant from Palmyra in Syria, freed her and married her. The carving shows her sitting in a chair with her jewellery box and wool basket.',
  lines: ['[D·M]·REGINA·LIBERTA·ET·CONIVGE', 'BARATES·PALMYRENVS·NATIONE', 'CATVALLAVNA·[AN]·[XXX]'],
  clues: [{ f: 'Dis Manibus', en: 'to the spirits of the dead' }, { f: 'annorum', en: 'aged … years' }, { n: 30 }],
  full: 'Dis Manibus. Regina, liberta et coniuge, Barates Palmyrenus, natione Catuallauna, annorum XXX.', en: 'To the spirits of the dead. Regina, his freedwoman and wife, a Catuvellaunian by tribe, aged 30. Barates of Palmyra (set this up).',
  qs: [['How old was Regina when she died?', '30', '20', '50'], ['What was Barates to Regina?', 'Her husband, who had freed her', 'Her father', 'Her son'], ['Where did Barates come from?', 'Palmyra, in Syria', 'Rome', 'Britain']] },
{ id: 'favonius', title: 'The centurion of Colchester', place: 'Colchester (Camulodunum)', ref: 'RIB 200', lv: 2, emoji: '🪖',
  intro: 'This tombstone shows a centurion standing proudly with his vine stick. It was found face down, which may be why it survived when Boudica’s army burnt the town in AD 60.',
  lines: ['[M]·FAVON·[M·F]·POL·FACI', 'LIS·[>]·[LEG]·[XX]·VERECVND', 'VS·ET·NOVICIVS·[LIB]·POSV', 'ERVNT·[H·S·E]'],
  clues: [{ f: 'Marcus', en: 'Marcus (a first name)' }, { f: 'Marci filius', en: 'son of Marcus' }, { f: 'centurio', en: 'centurion' }, { f: 'legionis', en: 'of the legion' }, { n: 20 }, { f: 'liberti', en: 'freedmen (freed slaves)' }, { f: 'hic situs est', en: 'he lies here' }],
  full: 'Marcus Favonius, Marci filius, Pollia (tribu), Facilis, centurio legionis XX. Verecundus et Novicius liberti posuerunt. Hic situs est.', en: 'Marcus Favonius Facilis, son of Marcus, of the Pollian voting tribe, centurion of the Twentieth Legion. Verecundus and Novicius, his freedmen, set (this) up. He lies here.',
  qs: [['What was Favonius’ job?', 'A centurion in the Twentieth Legion', 'A cavalryman in the Twentieth Cohort', 'A freedman of Marcus'], ['Who set up the stone?', 'Two of his freedmen, Verecundus and Novicius', 'His son Marcus', 'His wife'], ['What tense is POSVERVNT, “they set up”?', 'Perfect', 'Present', 'Imperfect']] },
{ id: 'velva', title: 'Julia Velva’s tombstone', place: 'York (Eboracum)', ref: 'RIB 688', lv: 2, emoji: '🍷',
  intro: 'The carving above this inscription shows a family dinner: Julia Velva lies on a couch with a cup, while her family sit round her.',
  lines: ['[D·M]', 'IVLIAE·VELVAE·PIENTISSIMAE', '[VIXIT·AN]·[L]', 'AVRELIVS·MERCVRIALIS·[HER]', '[FACIEND·CVRAVIT]', 'VIVVS·SIBI·ET·SVIS·FECIT'],
  clues: [{ f: 'Dis Manibus', en: 'to the spirits of the dead' }, { f: 'vixit annos', en: 'she lived … years' }, { n: 50 }, { f: 'heres', en: 'heir' }, { f: 'faciendum curavit', en: 'had this made' }],
  full: 'Dis Manibus. Iuliae Velvae pientissimae. Vixit annos L. Aurelius Mercurialis heres faciendum curavit. Vivus sibi et suis fecit.', en: 'To the spirits of the dead, and to Julia Velva, a most dutiful woman. She lived 50 years. Aurelius Mercurialis, her heir, had this made. While still alive, he made it for himself and his family.',
  qs: [['How long did Julia Velva live?', '50 years', '15 years', '5 years'], ['What case is IVLIAE VELVAE?', 'Dative: “to Julia Velva”', 'Nominative: “Julia Velva”', 'Accusative: “Julia Velva”'], ['What does PIENTISSIMAE mean?', 'most dutiful (a superlative)', 'more dutiful (a comparative)', 'dutiful']] },
{ id: 'rufus', title: 'The Thracian cavalryman', place: 'Gloucester (Glevum)', ref: 'RIB 121', lv: 2, emoji: '🐎',
  intro: 'Rufus Sita came from Thrace (modern Bulgaria) to serve in the Roman cavalry in Britain. His tombstone shows him on horseback, riding down a fallen enemy.',
  lines: ['RVFVS·SITA·[EQVES]·CHO·[VI]', 'TRACVM·[ANN]·[XL]·[STIP]·[XXII]', 'HEREDES·[EXS·TEST]·[F·CVRAVE]', '[H·S·E]'],
  clues: [{ f: 'eques', en: 'cavalryman' }, { n: 6 }, { f: 'annorum', en: 'aged … years' }, { n: 40 }, { f: 'stipendiorum', en: 'of … years’ service in the army' }, { n: 22 }, { f: 'ex testamento', en: 'as his will said' }, { f: 'faciendum curaverunt', en: 'had this made' }, { f: 'hic situs est', en: 'he lies here' }],
  full: 'Rufus Sita, eques cohortis VI Thracum, annorum XL, stipendiorum XXII. Heredes ex testamento faciendum curaverunt. Hic situs est.', en: 'Rufus Sita, cavalryman of the Sixth Cohort of Thracians, aged 40, of 22 years’ service. His heirs had this made, as his will said. He lies here.',
  qs: [['How old was Rufus when he joined the army?', '18', '22', '40'], ['Who paid for the stone?', 'His heirs, as his will told them to', 'The emperor', 'His cohort']] },
{ id: 'nepos', title: 'A gate on Hadrian’s Wall', place: 'Milecastle 38, Hotbank, Hadrian’s Wall', ref: 'RIB 1638', lv: 3, emoji: '🧱',
  intro: 'Every mile along Hadrian’s Wall there was a small fort, a milecastle. Stones like this one were set over their gates to say who built them.',
  lines: ['[IMP]·[CAES]·TRAIAN', 'HADRIANI·[AVG]', '[LEG]·[II]·[AVG]', '[A]·PLATORIO·NEPOTE', '[LEG·PR·PR]'],
  clues: [{ f: 'Imperatoris', en: 'of the emperor' }, { f: 'Caesaris', en: 'of Caesar' }, { f: 'Augusti', en: 'of Augustus (a title of every emperor)' }, { f: 'legio', en: 'legion' }, { n: 2 }, { f: 'Augusta', en: 'Augusta (the legion’s name)' }, { f: 'Aulo', en: 'Aulus (a first name)' }, { f: 'legato pro praetore', en: 'governor (the emperor’s deputy)' }],
  full: '(Opus) Imperatoris Caesaris Traiani Hadriani Augusti. Legio II Augusta (fecit), Aulo Platorio Nepote legato pro praetore.', en: '(The work) of the Emperor Caesar Trajan Hadrian Augustus. The Second Legion Augusta (built this), when Aulus Platorius Nepos was governor.',
  qs: [['Who actually built the milecastle?', 'Soldiers of the Second Legion', 'The emperor Hadrian himself', 'Platorius Nepos'], ['A PLATORIO NEPOTE is an ablative absolute. What does it tell us?', 'When it was built: while Nepos was governor', 'Who it was built for', 'Where it was built']] },
{ id: 'longinus', title: 'Longinus and the fallen Briton', place: 'Colchester (Camulodunum)', ref: 'RIB 201', lv: 3, emoji: '🛡️',
  intro: 'Longinus was a Thracian cavalry officer. His tombstone shows him on horseback above a naked Briton. His face was smashed off in ancient times, perhaps in Boudica’s revolt, and was found in 1996, close to where the stone was dug up.',
  lines: ['LONGINVS·SDAPEZE', 'MATYGI·[F]·DVPLICARIVS', 'ALA·PRIMA·TRACVM·PAGO', 'SARDI·[ANNO]·[XL]·[AEROR]·[XV]', 'HEREDES·[EXS·TESTAM]·[F·C]', '[H·S·E]'],
  clues: [{ f: 'filius', en: 'son (of)' }, { f: 'annorum', en: 'aged … years' }, { n: 40 }, { f: 'aerorum', en: 'of … years’ pay (years of service)' }, { n: 15 }, { f: 'ex testamento', en: 'as his will said' }, { f: 'faciendum curaverunt', en: 'had this made' }, { f: 'hic situs est', en: 'he lies here' }],
  full: 'Longinus Sdapeze, Matygi filius, duplicarius alae primae Thracum, pago Sardica, annorum XL, aerorum XV. Heredes ex testamento faciendum curaverunt. Hic situs est.', en: 'Longinus Sdapeze, son of Matygus, duplicarius (an officer on double pay) of the First Cavalry Regiment of Thracians, from the district of Sardica, aged 40, with 15 years’ service. His heirs had this made, as his will said. He lies here.',
  qs: [['What was his father called?', 'Matygus', 'Longinus', 'Sardicus'], ['Why was he called a DVPLICARIVS?', 'He was paid double', 'He had served twice', 'He had two horses'], ['How old was he when he joined the army?', '25', '15', '40']] },
{ id: 'avitus', title: 'The optio from Spain', place: 'Chester (Deva)', ref: 'RIB 492', lv: 3, emoji: '🗡️',
  intro: 'An optio was a centurion’s second-in-command. Caecilius Avitus came all the way from Emerita Augusta (Mérida in Spain) to serve at the legionary fortress of Chester. He is carved holding a staff and a writing tablet.',
  lines: ['[D·M]', 'CAECILIVS·AVITVS', 'EMERITA·[AVG]', 'OPTIO·[LEG]·[XX]·[V·V]', '[ST]·[XV]·[VIX·AN]·[XXXIV]', '[H·F·C]'],
  clues: [{ f: 'Dis Manibus', en: 'to the spirits of the dead' }, { f: 'Augusta', en: 'Augusta (part of the town’s name)' }, { f: 'legionis', en: 'of the legion' }, { n: 20 }, { f: 'Valeriae Victricis', en: 'Valeria Victrix, “valiant and victorious” (the legion’s name)' }, { f: 'stipendiorum', en: 'of … years’ service in the army' }, { n: 15 }, { f: 'vixit annos', en: 'he lived … years' }, { n: 34 }, { f: 'heres faciendum curavit', en: 'his heir had this made' }],
  full: 'Dis Manibus. Caecilius Avitus, Emerita Augusta, optio legionis XX Valeriae Victricis, stipendiorum XV, vixit annos XXXIV. Heres faciendum curavit.', en: 'To the spirits of the dead. Caecilius Avitus, from Emerita Augusta, optio of the Twentieth Legion Valeria Victrix, of 15 years’ service, lived 34 years. His heir had this made.',
  qs: [['How old was Avitus when he joined the legion?', '19', '15', '34'], ['Which word on the stone is the verb in the perfect tense?', 'VIXIT', 'OPTIO', 'AVITVS']] }
];
/* every meaning in the files, for wrong answers */
const MEANINGS = [...new Set(CASES.flatMap(c => c.clues.filter(k => k.en).map(k => k.en)).concat(NOTEBOOK.map(n => n[2])))];
/* two meanings that are nearly the same ("he lies here", "he / she lies here") are never offered together */
const STOP = new Set(['he', 'she', 'of', 'the', 'a', 'an', 'in', 'this', 'his', 'her', 'its', 'years', 'name', 'first', 'title', 'every', 'part']);
const toks = m => m.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(w => w.slice(0, 5));
function similar(a, b) { const x = toks(a), y = toks(b); if (!x.length || !y.length) return a === b; return x.every(w => y.includes(w)) || y.every(w => x.includes(w)); }
const LV_NAME = { 1: 'Year 5 and 6', 2: 'CE Level 1 and 2', 3: 'CE Level 3 and Scholarship' };
const myLv = lv => ['y5', 'y6'].includes(lv) ? 1 : ['ce1', 'ce2'].includes(lv) ? 2 : 3;
let level = UI.getCfg().level, C = null;
const solved = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };

function setup() {
  UI.topbar(TITLE, SUB);
  const levels = LC.levelsFor ? LC.levelsFor(level) : LC.LEVELS, me = myLv(level), done = solved();
  const card = c => `<button class="case lv${c.lv}" data-id="${c.id}"><span class="em" aria-hidden="true">${c.emoji}</span><b>${esc(c.title)}</b><span class="muted small">${esc(c.place)}</span><span class="badge">${esc(LV_NAME[c.lv])}</span>${done[c.id] ? `<span class="done">✓ solved: ${done[c.id]} 🔍</span>` : ''}</button>`;
  const mine = CASES.filter(c => c.lv <= me), harder = CASES.filter(c => c.lv > me);
  app.innerHTML = `<section class="panel"><h2>Level <span>this decides which case files are open</span></h2>
      <div class="chips" id="lv">${levels.map(l => `<button class="chip" data-v="${l.id}" aria-pressed="${l.id === level}">${esc(l.name)}</button>`).join('')}</div></section>
    <section class="panel"><h2>Case files <span>real Roman inscriptions</span></h2><div class="cases">${mine.map(card).join('')}</div>
      ${harder.length ? `<details class="more"><summary>Harder case files</summary><div class="cases">${harder.map(card).join('')}</div></details>` : ''}
      <p class="muted small">Romans saved space (and the stonecutter’s time) by shortening common words, and they wrote V for U. Crack every clue on the stone, then answer the detective’s questions. Use the Detective’s notebook if you get stuck.</p></section>`;
  $('lv').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; level = c.dataset.v; const s = UI.loadSettings(); s.level = level; UI.saveSettings(s); setup(); };
  app.querySelectorAll('.cases').forEach(el => { el.onclick = e => { const b = e.target.closest('.case'); if (b) open(CASES.find(c => c.id === b.dataset.id)); }; });
}
function open(c) {
  C = { c, k: 0, q: 0, pts: 0, max: 0, tries: 0, log: [] };
  UI.topbar(TITLE, SUB, { level });
  draw();
}
function stoneHTML() {
  let i = 0;
  return `<div class="stone"><div class="frame">${C.c.lines.map(line => `<div class="sline">${line.split(/(\[[^\]]+\])/).map(part => {
    if (!/^\[/.test(part)) return esc(part).replace(/·/g, '·\u200b');
    const k = i++, txt = part.slice(1, -1), clue = C.c.clues[k];
    const cls = k < C.k ? 'clue done' : k === C.k && C.q === 0 ? 'clue now' : 'clue';
    return `<span class="${cls}">${esc(txt)}${k < C.k ? `<small>${esc(clue.n ? String(clue.n) : clue.f)}</small>` : ''}</span>`;
  }).join('')}</div>`).join('')}</div></div>`;
}
function notebook(open) {
  return `<details class="notebook"${open ? ' open' : ''}><summary>📓 Detective’s notebook</summary><table>${NOTEBOOK.map(n => `<tr><th>${esc(n[0])}</th><td class="lat">${esc(n[1])}</td><td>${esc(n[2])}</td></tr>`).join('')}
    <tr><th>I V X L C D M</th><td colspan="2">1, 5, 10, 50, 100, 500, 1000 (IV = 4, IX = 9, XL = 40)</td></tr></table></details>`;
}
function draw() {
  const c = C.c;
  const total = c.clues.length;
  let task;
  if (C.k < total) {
    const k = c.clues[C.k], tok = tokenText(C.k);
    if (k.n) task = `<div class="ask">Clue ${C.k + 1} of ${total}: what number is <b class="lat">${esc(tok)}</b>?</div>
      <form id="fm" class="row" style="justify-content:center"><input type="number" id="in" min="1" max="2000" inputmode="numeric" aria-label="The number"><button class="btn primary">Check</button></form>`;
    else {
      const wrong = LC.shuffle(MEANINGS.filter(m => !similar(m, k.en))).slice(0, 3);
      C.opts = LC.shuffle([k.en].concat(wrong));
      task = `<div class="ask">Clue ${C.k + 1} of ${total}: what does <b class="lat">${esc(tok)}</b> mean here?</div>
        <div class="opts">${C.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>`;
    }
  } else if (C.q < c.qs.length) {
    const [q, right, ...w] = c.qs[C.q];
    C.opts = LC.shuffle([right].concat(w));
    task = `<div class="solved"><b>The stone in full:</b> <span class="lat">${esc(c.full)}</span><br><b>It means:</b> ${esc(c.en)}</div>
      <div class="ask">Detective’s question ${C.q + 1} of ${c.qs.length}: ${esc(q)}</div>
      <div class="opts">${C.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>`;
  } else return finish();
  app.innerHTML = `<div class="hud"><span>${esc(c.title)}</span><span>🔍 <b>${C.pts}</b></span></div>
    <div class="dgrid"><div>${stoneHTML()}<p class="where">${esc(c.place)} · <i>${esc(c.ref)}</i></p>${C.k === 0 && C.q === 0 ? `<p class="intro">${esc(c.intro)}</p>` : ''}</div>
    <section class="panel task">${task}<div class="feedback" id="fb" role="status"></div><div class="row" id="after" style="justify-content:center"></div>${notebook(false)}</section></div>`;
  C.tries = 0;
  const fm = $('fm');
  if (fm) { $('in').focus(); fm.onsubmit = e => { e.preventDefault(); const v = $('in').value.trim(); if (v) answer(+v === c.clues[C.k].n, v); }; }
  const o = app.querySelector('.opts');
  if (o) o.onclick = e => { const b = e.target.closest('.opt'); if (b && !b.disabled) answer(C.opts[+b.dataset.i] === currentRight(), C.opts[+b.dataset.i], b); };
}
function tokenText(k) { let i = 0, out = ''; C.c.lines.forEach(l => l.replace(/\[([^\]]+)\]/g, (m, t) => { if (i++ === k) out = t; return m; })); return out; }
function currentRight() { return C.k < C.c.clues.length ? C.c.clues[C.k].en : C.c.qs[C.q][1]; }
function answer(ok, given, btn) {
  const c = C.c, isClue = C.k < c.clues.length;
  C.tries++;
  const right = isClue ? (c.clues[C.k].n ? String(c.clues[C.k].n) : c.clues[C.k].en) : c.qs[C.q][1];
  const prompt = isClue ? tokenText(C.k) : c.qs[C.q][0];
  if (ok || C.tries >= 2) {
    const pts = ok ? (C.tries === 1 ? 2 : 1) : 0; C.pts += pts; C.max += 2;
    if (!ok) C.log.push({ prompt, right });
    if (window.Progress) Progress.record({ ok, ask: isClue ? `On a Roman inscription (${c.title}), what does this mean?` : c.qs[C.q][0], prompt, answer: right, given: String(given), lat: isClue, explain: isClue && c.clues[C.k].f ? `${prompt} = ${c.clues[C.k].f}: ${c.clues[C.k].en}` : '', topic: 'insc', topicLabel: 'Inscription Detective' });
    app.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (C.opts[+b.dataset.i] === right) b.classList.add('right'); });
    if (btn && !ok) btn.classList.add('wrong');
    const inp = $('in'); if (inp) inp.disabled = true;
    const full = isClue && c.clues[C.k].f ? ` <span class="lat">${esc(prompt)} = ${esc(c.clues[C.k].f)}</span>` : '';
    UI.say($('fb'), ok ? `✓ Well detected!${full} +${pts}` : `✗ It is <b>${esc(right)}</b>.${full}`, ok);
    if (isClue) C.k++; else C.q++;
    $('after').innerHTML = `<button class="btn primary" id="nx">${C.k >= c.clues.length && C.q === 0 && isClue ? 'Read the whole stone' : 'Next'}</button>`;
    $('nx').onclick = draw; $('nx').focus();
  } else {
    if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
    UI.say($('fb'), '✗ Not quite. Have another look (the notebook may help).', false);
    const inp = $('in'); if (inp) { inp.select(); inp.focus(); }
  }
}
document.addEventListener('keydown', e => { const k = parseInt(e.key, 10); if (!C || document.activeElement && document.activeElement.tagName === 'INPUT') return; const bs = app.querySelectorAll('.opt:not(:disabled)'); if (k >= 1 && k <= 4 && bs.length) { const b = app.querySelectorAll('.opt')[k - 1]; if (b && !b.disabled) b.click(); } });
function finish() {
  const c = C.c, d = solved();
  if (C.pts > (d[c.id] || 0)) { d[c.id] = C.pts; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  const r = C.max ? C.pts / C.max : 0;
  app.innerHTML = `<section class="panel result"><h2>Case closed!</h2><div class="score">${C.pts} / ${C.max} 🔍</div>
    <p>${r === 1 ? 'A perfect investigation. Sherlock Holmes would be proud.' : r >= .7 ? 'Good detective work.' : 'Some clues got away. Try the case again!'}</p>
    ${stoneHTML()}<div class="solved"><span class="lat">${esc(c.full)}</span><br>${esc(c.en)}</div>
    ${C.log.length ? `<div class="review"><h3>Worth another look</h3><ul>${C.log.map(l => `<li><b class="lat">${esc(l.prompt)}</b>: ${esc(l.right)}</li>`).join('')}</ul></div>` : ''}
    <div class="row" style="justify-content:center"><button class="btn primary big" id="set">Another case</button><button class="btn" id="again">Try this case again</button></div></section>`;
  if (r === 1) UI.confetti();
  if (window.Progress && Progress.gameOver) try { Progress.gameOver(); } catch (e) {}
  $('set').onclick = setup; $('again').onclick = () => open(c);
}
setup();
})();
