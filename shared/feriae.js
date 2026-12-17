/* =====================================================================
   FERIAE / ἙΟΡΤΑΙ: the seasonal festival games, for both sites.

   Every festival has the days when its games are open to pupils. A game
   outside its festival shows a locked page instead. Teachers (the Legatus /
   Στρατηγός password entered in this tab) can open any seasonal game at any
   time to try it out, and from a week before the festival they can copy an
   "early" link that opens it for their pupils straight away.

   TO CHANGE A DATE: edit start / end below. md(12, 1) is 1 December;
   md(1, 6, 1) is 6 January of the NEXT year (for a festival that runs over
   New Year). advent(y) is Advent Sunday (the Sunday from 27 Nov to 3 Dec).
   TO ADD A GAME: add it to that festival's games list.

   Used by: the homepages (the Seasonal tile and the #feriae / #heortai page,
   plus the seasonal list in the teacher area), and every seasonal game page
   (Feriae.gate). Load it before famous.js on the homepages.
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const DAY = 864e5;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const md = (m, d, plusYears) => y => new Date(y + (plusYears || 0), m - 1, d);
/* Advent Sunday: the fourth Sunday before Christmas, between 27 November and 3 December */
const advent = y => { const d = new Date(y, 10, 27); d.setDate(27 + (7 - d.getDay()) % 7); return d; };

const LATIN = [
  { id: 'adventus', name: 'Adventus', en: 'Advent: counting down to Christmas', start: advent, end: md(12, 24), when: 'Advent Sunday to 24 December',
    games: [{ href: 'feriae-adventus/', emoji: '🗓️', title: 'Advent Calendar', latin: 'Calendarium Adventus', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'A door a day'],
      about: 'A door for every day from Advent Sunday to Christmas Eve. Answer the day’s question to open it and find a Christmassy Latin word, with the English words that come from it.' }] },
  { id: 'duodecim', name: 'Duodecim Dies Natalicii', en: 'the Twelve Days of Christmas', start: md(12, 25), end: md(1, 5, 1), when: '25 December to 5 January',
    games: [{ href: 'feriae-duodecim/', emoji: '🐦', title: 'The Twelve Days of Christmas', latin: 'Duodecim Dies Natalicii', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'Numbers and endings'],
      about: 'The song in Latin, a new verse each day. Choose the right number and the right endings for each gift, then sing the whole verse, from twelve drummers down to the partridge.' }] },
  { id: 'natalis', name: 'Carmina Natalicia', en: 'Christmas carols in Latin', start: advent, end: md(1, 6, 1), when: 'Advent Sunday to 6 January',
    games: [{ href: 'feriae-carmina/', emoji: '🎄', title: 'Carol Builder', latin: 'Carmina Natalicia', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'Carols'],
      about: 'Build Adeste Fideles, Gaudete, Personent hodie or Puer natus line by line: fill each gap and the verse joins the carol. Then sing it through with the words lit up.' },
      { href: 'feriae-quod-carmen/', emoji: '🎅', title: 'Name That Carol', latin: 'Quod Carmen Est?', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'Against the clock'],
      about: 'Christmas songs and carols in Latin, from Tinnite, Tintinnabula! to Adeste Fideles. Type the English titles in any order before the time runs out, then learn the words behind them.' }] },
  { id: 'saturnalia', name: 'Saturnalia', en: 'the best of days, from 17 December', start: advent, end: md(1, 6, 1), when: 'Advent Sunday to 6 January',
    games: [{ href: 'feriae-saturnalia/', emoji: '🎁', title: 'Io Saturnalia!', latin: 'Rex Saturnalicius', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'Imperatives'],
      about: 'The bean in the cake makes someone King of the Saturnalia, who gives the class orders in Latin. Alone, unwrap the sigillaria presents: each right answer opens one.' },
      { href: 'feriae-officina/', emoji: '🎁', title: 'Saturnalia Workshop', latin: 'Officina Saturnalicia', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'Make the presents'],
      about: 'Answer questions to win crates of wood, wax, clay and wool, then make Saturnalia presents, from wax tapers to toy horses. Rival workshops can pinch each other’s presents on mischief days!' }] },
  { id: 'bruma', name: 'Bruma', en: 'midwinter: snow, frost and the longest night', start: md(12, 1), end: md(2, 28, 1), when: '1 December to 28 February',
    games: [{ href: 'feriae-nix/', emoji: '☃️', title: 'Snowball Fort', latin: 'Castra Nivalia', players: '1 player or 2 teams', tags: ['Year 5 to Scholarship', 'Build or throw'],
      about: 'Two snow forts face each other. A right answer lets you build your wall higher or throw a snowball at the other fort. Three hits and you win! Play against the Snowmen or another team.' },
    { href: 'feriae-mercatus/', emoji: '🏮', title: 'Winter Market', latin: 'Mercatus Hibernus', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'Serve the customers'],
      about: 'Run a stall in the lamp-lit winter market. Each right answer serves the customers queuing in the cold, and when the market bell rings they pay double. A wrong answer and they walk off!' },
    { href: 'feriae-flumen/', emoji: '🧊', title: 'The Frozen River', latin: 'Flumen Gelatum', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'Cross the ice'],
      about: 'Carry a letter across the frozen Danube to the poet Ovid. Each right answer takes you onto the next ice floe; a wrong one cracks it and you slide back. Answer quickly on the thin ice!' },
    { href: 'feriae-focus/', emoji: '🔥', title: 'Keep the Hearth', latin: 'Custos Foci', players: '1 player, the whole class or teams', tags: ['Year 5 to Scholarship', 'The longest night'],
      about: 'Keep the household fire burning through the longest night of the year. Every right answer adds a log and a quick one adds a big one, but cold winds blow down the chimney. Can you last until dawn?' },
    { href: 'feriae-via-appia/', emoji: '🫏', title: 'Winter Deliveries', latin: 'Cursus Plaustrorum', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'Race down the Via Appia'],
      about: 'Race mule carts full of parcels down the Via Appia from Rome to Brundisium. Every stop is a question, and the snowy mountain passes need two right answers to get through.' },
    { href: 'feriae-templum/', emoji: '🍪', title: 'Gingerbread Temple', latin: 'Templum Crustulorum', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'Parts of a temple'],
      about: 'Build a Roman temple out of gingerbread, from the podium to the roof tiles. Every right answer wins the next biscuit piece, with its Latin name. A wrong answer and the biscuit crumbles!' }] },
  { id: 'nativitas', name: 'Nativitas', en: 'Christmas: the Nativity story, the Magi and the crackers', start: advent, end: md(1, 6, 1), when: 'Advent Sunday to 6 January',
    games: [{ href: 'feriae-nativitas/', emoji: '⭐', title: 'The Christmas Story in Latin', latin: 'Nativitas', players: '1 player or the whole class', tags: ['Year 5 to Scholarship', 'Luke 2'],
      about: 'Read the Christmas story from Luke’s Gospel, in simple Latin or in the Vulgate, and set up the crib scene figure by figure. End with the angels’ song, Gloria in altissimis Deo.' },
    { href: 'feriae-magi/', emoji: '🐪', title: 'Follow the Star', latin: 'Stella Magorum', players: '1–3 players or teams', tags: ['Year 5 to Scholarship', 'Matthew 2'],
      about: 'Lead the wise men’s caravan from the East to Bethlehem. Right answers move you on; on the gold stages you read their story in Latin. Race up to three caravans, then offer gold, frankincense and myrrh.' },
    { href: 'feriae-crepitacula/', emoji: '🎉', title: 'Christmas Crackers', latin: 'Crepitacula', players: '1–2 players', tags: ['Year 5 to Scholarship', 'Derivations'],
      about: 'Pull a cracker with a friend! Spot the Christmas word that comes from the Latin to win what is inside: a paper crown, a little gift and a terrible joke.' }] },
  { id: 'kalendae', name: 'Kalendae Ianuariae', en: 'the New Year, and two-faced Janus', start: md(1, 1), end: md(1, 24), when: '1 to 24 January',
    games: [{ href: 'feriae-ianus/', emoji: '🚪', title: 'Janus Looks Both Ways', latin: 'Ianus Bifrons', players: '1–2 players', tags: ['Year 5 to Scholarship', 'Two-way translation'],
      about: 'Every question has two faces. Translate it from Latin into English, then Janus turns his head and you translate it back. Fill the twelve months of the year and collect New Year strenae.' }] },
  { id: 'lupercalia', name: 'Lupercalia', en: 'the festival of the she-wolf’s cave', start: md(2, 8), end: md(2, 17), when: '8 to 17 February', games: [] },
  { id: 'idus', name: 'Idus Martiae', en: 'the Ides of March: the murder of Caesar', start: md(3, 1), end: md(3, 17), when: '1 to 17 March',
    games: [{ href: 'feriae-idus/', emoji: '🗡️', title: 'Beware the Ides', latin: 'Cave Idus Martias', players: '1 player', tags: ['Year 5 to Scholarship', 'Reading Latin'],
      about: 'Someone snatched the warning from Caesar’s hand. Win the witnesses’ evidence, read it in Latin, cross off the senators it rules out and accuse the right conspirator. A new case every game.' }] },
  { id: 'parilia', name: 'Parilia', en: 'Rome’s birthday, 21 April', start: md(4, 14), end: md(5, 1), when: '14 April to 1 May',
    games: [{ href: 'feriae-parilia/', emoji: '🏛️', title: 'Build Rome', latin: 'Roma Condita', players: '1 player or 2–4 teams', tags: ['Year 5 to Scholarship', 'City builder'],
      about: 'Rome was not built in a day. Earn stones with right answers and spend them on buildings, from Romulus’ hut to the Colosseum, on the seven hills. Teams can build one Rome together.' }] },
  { id: 'floralia', name: 'Floralia', en: 'the festival of flowers', start: md(4, 28), end: md(5, 5), when: '28 April to 5 May', games: [] },
  { id: 'lemuria', name: 'Lemuria', en: 'when ghosts were chased out of the house', start: md(5, 5), end: md(5, 16), when: '5 to 16 May',
    games: [{ href: 'feriae-lemuria/', emoji: '👻', title: 'Chase the Ghosts', latin: 'Lemuria', players: '1 player', tags: ['Year 5 to Scholarship', 'Spot the mistake'],
      about: 'At midnight the lemures drift through the house, each one carrying a wrong answer. Throw your nine black beans at the ghosts, but leave the friendly household spirits alone.' }] }
];
const GREEKS = [
  { id: 'adventus_gk', name: 'Advent', en: 'counting down to Christmas', start: advent, end: md(12, 24), when: 'Advent Sunday to 24 December',
    games: [{ href: 'heortai-adventus/', emoji: '🗓️', title: 'Advent Calendar', latin: 'Ἡμερολόγιον', players: '1 player or the whole class', tags: ['Level 1 and 2', 'A door a day'],
      about: 'A door for every day from Advent Sunday to Christmas Eve. Answer the day’s question to open it and find a Christmassy Greek word, with the English words that come from it.' }] },
  { id: 'dodekaemeron', name: 'Δωδεκαήμερον', en: 'the Twelve Days of Christmas', start: md(12, 25), end: md(1, 5, 1), when: '25 December to 5 January',
    games: [{ href: 'heortai-dodekaemeron/', emoji: '🐦', title: 'The Twelve Days of Christmas', latin: 'Τὸ Δωδεκαήμερον', players: '1 player or the whole class', tags: ['Level 1 and 2', 'Numbers and endings'],
      about: 'The song in Greek, a new verse each day. Choose the right number and the right ending for each gift, then sing the whole verse, from twelve drummers down to the partridge.' }] },
  { id: 'christougenna', name: 'Christmas in Greek', en: 'the Christmas story and carols in Greek', start: advent, end: md(1, 6, 1), when: 'Advent Sunday to 6 January',
    games: [{ href: 'heortai-christougenna/', emoji: '⭐', title: 'The Christmas Story in Greek', latin: 'Τὰ Χριστούγεννα', players: '1 player or the whole class', tags: ['Level 1 and 2', 'Luke 2'],
      about: 'Read the Christmas story from Luke’s Gospel, simplified or as Luke wrote it, and set up the crib scene figure by figure. End with the angels’ song, Δόξα ἐν ὑψίστοις θεῷ.' },
    { href: 'heortai-magoi/', emoji: '🐪', title: 'Follow the Star', latin: 'Οἱ Μάγοι', players: '1–3 players or teams', tags: ['Level 1 and 2', 'Matthew 2'],
      about: 'Lead the wise men’s caravan from the East to Bethlehem. Right answers move you on; on the gold stages you read their story in Matthew’s Greek. Race up to three caravans, then offer gold, frankincense and myrrh.' },
    { href: 'heortai-grammata/', emoji: '💌', title: 'Christmas Card Codebreaker', latin: 'Γράμματα', players: '1 player or the whole class', tags: ['Alphabet and Level 1', 'Reading Greek letters'],
      about: 'The Christmas cards have arrived, written in Greek letters! Read each word into English, or spell it in Greek, to finish the card and put it on the mantelpiece.' },
    { href: 'heortai-crackers/', emoji: '🎉', title: 'Christmas Crackers', latin: 'Τὰ κρόταλα', players: '1–2 players', tags: ['Level 1 and 2', 'Derivations'],
      about: 'Pull a cracker with a friend! Spot the English word that comes from the Greek to win what is inside: a paper crown, a little gift and a terrible joke.' }] },
  { id: 'cheimon', name: 'Χειμών', en: 'winter: snow, frost and the longest night', start: md(12, 1), end: md(2, 28, 1), when: '1 December to 28 February',
    games: [{ href: 'heortai-hephaistos/', emoji: '🎁', title: 'Hephaestus’ Workshop', latin: 'Ἡφαίστου ἐργαστήριον', players: '1 player or 2–4 teams', tags: ['Level 1 and 2', 'Make the presents'],
      about: 'Answer questions to win crates of wood, wax, clay and wool, then make presents in the smith god’s workshop, from lamps to toy horses. Rival workshops can pinch each other’s presents on mischief days!' },
    { href: 'heortai-chionomachia/', emoji: '☃️', title: 'Snowball Fort', latin: 'Χιονομαχία', players: '1 player or 2 teams', tags: ['Level 1 and 2', 'Build or throw'],
      about: 'Two snow forts face each other. A right answer lets you build your wall higher or throw a snowball at the other fort. Three hits and you win! Play against the Snowmen or another team.' },
    { href: 'heortai-agora/', emoji: '🏮', title: 'Winter Market', latin: 'Ἡ χειμερινὴ ἀγορά', players: '1 player or 2–4 teams', tags: ['Level 1 and 2', 'Serve the customers'],
      about: 'Run a stall in the lamp-lit winter agora. Each right answer serves the customers queuing in the cold, and when the market bell rings they pay double. A wrong answer and they walk off!' },
    { href: 'heortai-potamos/', emoji: '🧊', title: 'The Frozen River', latin: 'Ὁ ποταμὸς πεπηγώς', players: '1 player or 2–4 teams', tags: ['Level 1 and 2', 'Cross the ice'],
      about: 'Cross the Scythians’ frozen river, just as Herodotus described it. Each right answer takes you onto the next ice floe; a wrong one cracks it and you slide back. Answer quickly on the thin ice!' },
    { href: 'heortai-hestia/', emoji: '🔥', title: 'Keep the Hearth', latin: 'Φύλαξ τῆς ἑστίας', players: '1 player, the whole class or teams', tags: ['Level 1 and 2', 'The longest night'],
      about: 'Keep Hestia’s fire burning through the longest night of the year. Every right answer adds a log and a quick one adds a big one, but cold winds blow down the chimney. Can you last until dawn?' },
    { href: 'heortai-periplous/', emoji: '⛵', title: 'Winter Deliveries', latin: 'Ὁ περίπλους', players: '1 player or 2–4 teams', tags: ['Level 1 and 2', 'Race round the islands'],
      about: 'Race ships full of parcels from Piraeus round the islands to Crete. Every stop is a question, and the stormy stretches of sea need two right answers to get through.' },
    { href: 'heortai-naos/', emoji: '🍪', title: 'Gingerbread Temple', latin: 'Ναὸς ἐκ πλακοῦντος', players: '1 player or 2–4 teams', tags: ['Level 1 and 2', 'Parts of a temple'],
      about: 'Build a Greek temple out of gingerbread, from the steps to the roof statues. Every right answer wins the next biscuit piece, with its Greek name. A wrong answer and the biscuit crumbles!' }] },
  { id: 'lenaia', name: 'Lenaia', en: 'Dionysus’ winter festival of comedy', start: md(1, 12), end: md(1, 26), when: '12 to 26 January', games: [] },
  { id: 'anthesteria', name: 'Anthesteria', en: 'the festival of flowers and new wine, when spirits walked', start: md(2, 20), end: md(3, 6), when: '20 February to 6 March',
    games: [{ href: 'heortai-anthesteria/', emoji: '🏺', title: 'Open the Jars', latin: 'Ἀνθεστήρια', players: '1 player', tags: ['Level 1 and 2', 'Three days'],
      about: 'Three days of the festival. Open the new-wine jars, but a wrong answer lets a spirit out. Win the jug-drinking race, then chase every spirit out of the house: θύραζε, Κῆρες!' }] },
  { id: 'dionysia', name: 'Great Dionysia', en: 'the great drama festival of Athens', start: md(3, 12), end: md(3, 28), when: '12 to 28 March',
    games: [{ href: 'heortai-dionysia/', emoji: '🎭', title: 'Win the Drama Prize', latin: 'Διονύσια', players: '1 player or 2–3 teams', tags: ['Level 1 and 2', 'Class competition'],
      about: 'Three poets compete for the tripod. Write your play speech by speech by choosing the right translation, while the audience cheers or throws olives. Then the ten judges vote.' }] },
  { id: 'olympia', name: 'Olympic Games', en: 'the Games at Olympia, in honour of Zeus', start: md(6, 15), end: md(7, 7), when: '15 June to 7 July',
    games: [{ href: 'heortai-olympia/', emoji: '🏅', title: 'Pentathlon', latin: 'Πένταθλον', players: '1–2 players', tags: ['Alphabet to Level 2', 'Five events'],
      about: 'Five events, each a different challenge: the stadion sprint, the long jump, the discus, the javelin and the wrestling. Beat the other athletes and win the olive crown.' }] },
  { id: 'panathenaia', name: 'Panathenaia', en: 'Athena’s birthday festival', start: md(7, 1), end: md(8, 31), when: '1 July to 31 August',
    games: [{ href: 'heortai-panathenaia/', emoji: '🧵', title: 'Weave Athena’s Robe', latin: 'Ὁ πέπλος', players: '1 player', tags: ['Level 1 and 2', 'Picture reveal'],
      about: 'Every right answer weaves a row of the peplos for Athena’s statue, and the picture on it appears row by row. A wrong answer tangles the thread. Finish to win a Panathenaic amphora.' }] },
  { id: 'thesmophoria', name: 'Thesmophoria', en: 'the women’s festival of Demeter', start: md(10, 15), end: md(10, 28), when: '15 to 28 October', games: [] }
];
const FESTIVALS = GREEK ? GREEKS : LATIN;
const BY_ID = Object.fromEntries(LATIN.concat(GREEKS).map(f => [f.id, f]));

/* ---------------- dates ---------------- */
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
/* the window that is open now, or the next one to come */
function windowOf(f, d) {
  d = d || new Date(); const y = d.getFullYear();
  const list = [y - 1, y, y + 1].map(yy => ({ start: f.start(yy), end: new Date(f.end(yy).getTime() + DAY - 1) }));
  return list.find(w => w.end >= d) || list[2];
}
function stateOf(f, d) {
  d = d || new Date(); const w = windowOf(f, d);
  const open = d >= w.start && d <= w.end;
  const early = !open && d >= new Date(w.start.getTime() - 7 * DAY);
  const days = Math.ceil((midnight(w.start) - midnight(d)) / DAY);
  return { open, early, start: w.start, end: w.end, days, live: open && f.games.length > 0 };
}
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dayText = d => `${d.getDate()} ${MONTHS[d.getMonth()]}`;
const dayTextY = d => `${dayText(d)} ${d.getFullYear()}`;

/* ---------------- who may play ---------------- */
const TKEY = 'latinGames-teacher';
const isTeacher = () => { try { return sessionStorage.getItem(TKEY) === '1'; } catch (e) { return false; } };
/* Two passwords, checked by shared/pw.js (load it first), which holds only a scrambled
   fingerprint of each, so they cannot be read in the page's code:
   - the early password, which a teacher types on a locked game in the week before its
     festival, to open it early on that computer;
   - the site owner's password, which opens every seasonal game at any time, on that
     computer, until "Lock the seasonal games again" is pressed. Teachers can also type it
     in the teacher area. */
const OWNER_KEY = 'feriae-omnia';
const pwIs = (kind, v) => !!(root.EKPW && root.EKPW.ok(kind, v));
function ownerTry(v) { if (!pwIs('owner', v)) return false; try { localStorage.setItem(OWNER_KEY, '1'); } catch (er) {} return true; }
function relock() { try { localStorage.removeItem(OWNER_KEY); } catch (er) {} }
/* In the teacher area (already unlocked): a box for the owner's password, to open every seasonal game */
function ownerPanelHTML() {
  /* discreet: a small link at the foot of the teacher page, which opens to show the box */
  return `<details class="fe-own" id="feOwnBox"${isOwner() ? ' open' : ''}><summary>Unlock more</summary>${isOwner()
    ? '<p>Every seasonal game is open on this computer. <button type="button" class="fe-btn" id="feRelock">Lock them again</button></p>'
    : `<form id="feOwn" autocomplete="off"><label for="feOwnIn">Owner’s password: opens every seasonal game on this computer.</label>
        <span class="fe-own-row"><input id="feOwnIn" type="password" aria-label="Owner’s password"><button type="submit">Unlock</button></span>
        <span class="fe-own-err" id="feOwnErr" role="alert"></span></form>`}</details>`;
}
document.addEventListener('submit', e => {
  if (!e.target || e.target.id !== 'feOwn') return;
  e.preventDefault();
  if (ownerTry(document.getElementById('feOwnIn').value)) { const b = document.getElementById('feOwnBox'); if (b) b.outerHTML = ownerPanelHTML(); }
  else document.getElementById('feOwnErr').textContent = 'That is not the owner’s password.';
});
const isOwner = () => { try { return localStorage.getItem(OWNER_KEY) === '1'; } catch (e) { return false; } };
/* the early-access code a teacher's link carries: it changes every year */
function code(f, w) { let h = 7; const s = f.id + '|' + w.start.getFullYear() + '|ante'; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36).slice(0, 5); }
function earlyOK(f, st) {
  if (!st.early && !st.open) return false;
  const c = code(f, st), K = 'feriae-ante-' + f.id;
  let got = ''; try { got = new URLSearchParams(location.search).get('ante') || sessionStorage.getItem(K) || localStorage.getItem(K) || ''; } catch (e) {}
  if (got !== c) return false;
  try { localStorage.setItem(K, c); } catch (e) {}
  return true;
}
/* how a game is open now: 'open', 'early', 'owner', 'teacher' or 'locked' */
const modeOf = id => access(id).mode;
function access(id, d) {
  const f = BY_ID[id], st = stateOf(f, d);
  if (st.open) return { ok: true, f, st, mode: 'open' };
  if (earlyOK(f, st)) return { ok: true, f, st, mode: 'early' };
  if (isOwner()) return { ok: true, f, st, mode: 'owner' };
  if (isTeacher()) return { ok: true, f, st, mode: 'teacher' };
  return { ok: false, f, st, mode: 'locked' };
}
/* the address of a game, from a homepage */
const gameHref = (g, from) => `${g.href}?from=${from || (GREEK ? 'heortai' : 'feriae')}`;
function earlyLink(f, g) {
  const st = stateOf(f), base = location.href.replace(/[?#].*$/, '').replace(/index\.html$/, '');
  return `${base}${g.href}?ante=${code(f, st)}`;
}

/* ---------------- styles (homepage and game pages) ---------------- */
function addCSS() {
  if (document.getElementById('feriaeCSS')) return;
  const s = document.createElement('style'); s.id = 'feriaeCSS';
  s.textContent = `
.fe-intro { max-width: 820px; }
.fe-fest { margin: 26px 0 10px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; }
.fe-fest h3 { font-family: var(--f-display); margin: 0; font-size: 1.3rem; color: var(--brass-2); letter-spacing: .03em; }
.fe-fest .fe-en { font-style: italic; color: var(--muted); }
.fe-chip { font-size: .8rem; border-radius: 999px; padding: 2px 10px; border: 1px solid var(--line); color: var(--muted); background: var(--panel, #fff); }
.fe-chip.on { background: #2f9e44; border-color: #2f9e44; color: #fff; font-weight: 700; }
.fe-chip.soon { border-color: #cf5f25; color: #cf5f25; }
.tile.fe-locked { opacity: .5; filter: saturate(.4); pointer-events: none; position: relative; }
.tile.fe-locked .art::after { content: '🔒'; position: absolute; top: 10px; right: 12px; font-size: 1.4rem; }
.tile.fe-pre { border: 2px dashed var(--teacher, #cf5f25); }
.fe-none { color: var(--muted); font-style: italic; margin: 4px 0 0; }
.fe-art { height: 110px; display: grid; place-items: center; font-size: 3.4rem; position: relative; border-bottom: 1px solid var(--line); background: radial-gradient(circle at 30% 30%, #fff7d6, transparent 60%), linear-gradient(135deg, #ffe3a3, #f7b267 60%, #e07a5f); }
.fe-art.gk { background: radial-gradient(circle at 30% 30%, #f3fbff, transparent 60%), linear-gradient(135deg, #bfe3ff, #6fa8dc 60%, #3d6fb0); }
.fe-cal { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; margin: 10px 0 6px; padding: 0; list-style: none; }
.fe-cal li { background: var(--panel, #fff); border: 1px solid var(--line); border-radius: 10px; padding: 8px 12px; font-size: .92rem; }
.fe-cal li b { display: block; font-family: var(--f-display); color: var(--brass-2); }
.fe-cal li.on { border: 2px solid #2f9e44; }
.fe-tlist { width: 100%; border-collapse: collapse; background: var(--panel, #fff); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; font-size: .95rem; }
.fe-tlist th, .fe-tlist td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--line); vertical-align: top; }
.fe-tlist th { font-family: var(--f-display); font-size: .85rem; color: var(--muted); letter-spacing: .05em; }
.fe-tlist a.fe-btn, .fe-tlist button.fe-btn, .fe-btn { display: inline-block; font: inherit; font-size: .85rem; padding: 3px 10px; margin: 2px 4px 2px 0; border-radius: 999px; border: 1px solid var(--brass); background: #fff7e6; color: #6b3d00; text-decoration: none; cursor: pointer; }
.fe-btn:hover { background: var(--brass); color: #1b1408; }
.fe-copied { color: #2f9e44; font-size: .85rem; }
/* game pages */
.fe-lock { max-width: 620px; margin: 30px auto; text-align: center; }
.fe-lock .big { font-size: 4rem; line-height: 1; }
.fe-pw { margin: 14px auto; padding: 12px; border: 2px dashed var(--teacher, #cf5f25); border-radius: 12px; max-width: 460px; }
.fe-pw input { font: inherit; padding: 6px 10px; border-radius: 8px; border: 1px solid var(--line); }
.fe-err { color: #d9483b; min-height: 1.2em; margin: 6px 0 0; }
.fe-banner { background: #fff1e6; border: 2px dashed #cf5f25; color: #7a3410; border-radius: 12px; padding: 8px 14px; margin: 0 0 16px; font-size: .95rem; }
html.ek-nox .fe-banner { background: #3a2414; color: #f3c9a8; }
`;
  document.head.appendChild(s);
}

/* ---------------- homepage: the tile ---------------- */
function tileHTML() {
  addCSS();
  const d = new Date(), withSt = FESTIVALS.map(f => Object.assign({ f }, stateOf(f, d)));
  const now = withSt.filter(x => x.open), live = now.filter(x => x.f.games.length);
  const next = withSt.filter(x => !x.open && x.f.games.length).sort((a, b) => a.start - b.start)[0];
  const ICON = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="8" y="14" width="48" height="42" rx="5" fill="currentColor" fill-opacity=".12"/><path d="M8 26h48M20 8v12M44 8v12"/><path d="M32 33l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#f2c14e" stroke-width="1.6"/></svg>';
  const line = live.length ? `In season: ${live.map(x => x.f.name).join(' · ')}` : next ? `Next: ${next.f.name}, from ${dayText(next.start)}` : 'Coming soon';
  const tip = FESTIVALS.map(f => { const s = stateOf(f, d); return `${f.name} (${dayText(s.start)} – ${dayText(s.end)}): ${f.en}${f.games.length ? '' : ' (no game yet)'}`; }).join('\n');
  return `<a class="door fx-season${live.length ? ' live' : ' off'}" href="#${GREEK ? 'heortai' : 'feriae'}" title="${esc('Seasonal games unlock at festival times:\n' + tip)}">
    <span class="icon">${ICON}</span><span class="name">${GREEK ? 'Ἑορταί' : 'Feriae'}</span><span class="latin">festivals and seasons</span>
    <span class="year">Seasonal</span><span class="count">${live.length ? '🎉 ' : '<span class="lockmark" aria-hidden="true">🔒</span> '}${esc(line)}</span></a>`;
}

/* ---------------- homepage: the festivals page ---------------- */
function gameTile(f, g, st, from) {
  const teacher = isTeacher() || isOwner(), canGo = st.open || st.early || teacher;
  const tags = [`<span class="tag solo">${esc(g.players)}</span>`].concat(g.tags.map(t => `<span class="tag">${esc(t)}</span>`));
  const note = st.open ? '' : st.early && !teacher ? `<span class="tag teacher">Opens ${dayText(st.start)}: teachers can open it early</span>` : teacher ? `<span class="tag teacher">Teacher preview: pupils from ${dayText(st.start)}</span>` : `<span class="tag">🔒 Opens ${dayText(st.start)}</span>`;
  const inner = `<div class="fe-art${GREEK ? ' gk' : ''}" aria-hidden="true">${g.emoji}</div>
    <div class="body"><h3>${esc(g.title)}</h3><div class="latin">${esc(g.latin)}</div><p>${esc(g.about)}</p><div class="tags">${note}${tags.join('')}</div></div>`;
  return canGo ? `<a class="tile${st.open ? '' : ' fe-pre'}" href="${gameHref(g, from)}">${inner}</a>` : `<div class="tile fe-locked" aria-disabled="true">${inner}</div>`;
}
function hubHTML(backIcon) {
  addCSS();
  const d = new Date();
  const list = FESTIVALS.map(f => Object.assign({ f }, stateOf(f, d))).sort((a, b) => (b.open - a.open) || (a.start - b.start));
  const teacher = isTeacher() || isOwner();
  const word = GREEK ? 'Ἑορταί' : 'Feriae';
  const sections = list.map(x => {
    const chip = x.open ? `<span class="fe-chip on">In season until ${dayText(x.end)}</span>` : x.early ? `<span class="fe-chip soon">Opens in ${x.days} day${x.days === 1 ? '' : 's'}, on ${dayText(x.start)}</span>` : `<span class="fe-chip">${dayText(x.start)} – ${dayText(x.end)}</span>`;
    return `<div class="fe-fest"><h3>${esc(x.f.name)}</h3><span class="fe-en">${esc(x.f.en)}</span>${chip}</div>
      ${x.f.games.length ? `<div class="grid">${x.f.games.map(g => gameTile(x.f, g, x, GREEK ? 'heortai' : 'feriae')).join('')}</div>` : '<p class="fe-none">No game for this festival yet.</p>'}`;
  }).join('');
  return `<div class="crumbs"><a class="back" href="#">← All years</a><span class="icon">${backIcon || ''}</span><h2>${word}<small>festivals and seasons</small></h2></div>
    <p class="fe-intro">Each festival has its own game, and it can only be played while the festival is in season. Out of season the game is locked: look out for it on the dates below.${teacher ? ' <b>You are signed in as a teacher, so you can try every game now.</b> Pupils can only play in season. From a week before, you can open a game early: type the early password on the game’s page, or send pupils the early link from the teacher area.' : ''}</p>
    ${sections}`;
}
/* ---------------- homepage: the teacher area list ---------------- */
function teacherHTML() {
  addCSS();
  const d = new Date();
  const rows = FESTIVALS.filter(f => f.games.length).map(f => Object.assign({ f }, stateOf(f, d))).sort((a, b) => a.start - b.start).map(x => x.f.games.map(g => {
    const status = x.open ? '<span class="fe-chip on">Open to pupils now</span>' : x.early ? `<span class="fe-chip soon">Early week: pupils from ${dayText(x.start)}</span>` : `<span class="fe-chip">Pupils from ${dayTextY(x.start)}</span>`;
    const early = x.early ? `<button type="button" class="fe-btn" data-fe-copy="${esc(earlyLink(x.f, g))}">Copy the early link for pupils</button>` : x.open ? '' : `<span class="muted small">The early link appears on ${dayText(new Date(x.start.getTime() - 7 * DAY))}.</span>`;
    return `<tr><td><b>${g.emoji} ${esc(g.title)}</b><br><span class="muted small">${esc(x.f.name)} · ${esc(x.f.when)}</span></td><td>${status}</td>
      <td><a class="fe-btn" href="${gameHref(g, 'teacher')}">${x.open ? 'Open' : 'Preview'}</a>${early}</td></tr>`;
  }).join('')).join('');
  return `<p class="muted">Seasonal games open to pupils only while their festival is in season. You can preview any of them now. From a week before a festival you can open it early: type the early password on the game’s locked page (for the board), or copy the early link and send it to pupils.</p>
    <table class="fe-tlist"><thead><tr><th>Game</th><th>Pupils</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-fe-copy]'); if (!b) return;
  const t = b.getAttribute('data-fe-copy');
  const done = () => { b.insertAdjacentHTML('afterend', ' <span class="fe-copied">Copied!</span>'); setTimeout(() => { const c = b.parentNode.querySelector('.fe-copied'); if (c) c.remove(); }, 2500); };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => prompt('Copy this link:', t)); else prompt('Copy this link:', t);
});

/* ---------------- game pages: the lock ---------------- */
/* Call before drawing the game: gate('saturnalia', 'Io Saturnalia!', 'subtitle').
   Returns true if the game may be played. Otherwise draws the locked page. */
function gate(id, title, sub) {
  addCSS();
  const a = access(id), f = a.f;
  const app = document.getElementById('app');
  if (!a.ok) {
    if (root.UI) root.UI.topbar(title, sub);
    app.innerHTML = `<section class="panel fe-lock"><div class="big" aria-hidden="true">🔒</div><h2>${esc(f.name)} is not in season</h2>
      <p>This game is part of ${esc(f.name)}, ${esc(f.en)}. It opens on <b>${dayTextY(a.st.start)}</b> and stays open until ${dayText(a.st.end)}.</p>
      <p class="muted">${a.st.days > 0 ? `That is ${a.st.days} day${a.st.days === 1 ? '' : 's'} away. ` : ''}Come back then! In the meantime, there are plenty of other games on the homepage.</p>
      <form class="fe-pw" id="fePw"><label for="fePwIn"><b>Teacher?</b> ${a.st.early ? 'Type the seasonal password to open this game early, on this computer.' : `Teachers can open this game early from ${dayText(new Date(a.st.start.getTime() - 7 * DAY))}. Type a password to open it on this computer.`}</label><div class="row" style="justify-content:center;margin-top:8px"><input id="fePwIn" type="password" autocomplete="off" placeholder="Password" aria-label="Password"><button class="btn" type="submit">Open</button></div><p class="fe-err" id="fePwErr" role="alert"></p></form>
      <p><a class="btn primary" href="../#${GREEK ? 'heortai' : 'feriae'}">See all the festivals</a></p></section>`;
    const fm = document.getElementById('fePw');
    if (fm) fm.onsubmit = e => { e.preventDefault();
      const v = document.getElementById('fePwIn').value;
      if (ownerTry(v)) location.reload();
      else if (pwIs('early', v) && a.st.early) { try { localStorage.setItem('feriae-ante-' + f.id, code(f, a.st)); } catch (er) {} location.reload(); }
      else document.getElementById('fePwErr').textContent = pwIs('early', v) ? `That password works from ${dayText(new Date(a.st.start.getTime() - 7 * DAY))}.` : 'That is not the password.'; };
    return false;
  }
  if (a.mode !== 'open') {
    const msg = a.mode === 'owner' ? `All seasonal games are open on this computer (with the owner’s password). Pupils can play this from ${dayTextY(a.st.start)} to ${dayText(a.st.end)}. <button type="button" class="fe-btn" id="feRelock">Lock the seasonal games again</button>`
      : a.mode === 'early' ? `Opened early by your teacher: ${esc(f.name)} begins on ${dayText(a.st.start)}.`
      : `Teacher preview. Pupils can play this from ${dayTextY(a.st.start)} to ${dayText(a.st.end)}${a.st.early ? ', or now with the early link in the teacher area' : ''}.`;
    const add = () => { const m = document.querySelector('main'); if (m && !m.querySelector('.fe-banner')) m.insertAdjacentHTML('beforebegin', `<div style="max-width:1060px;margin:12px auto 0;padding:0 18px"><div class="fe-banner" role="note">${msg}</div></div>`); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
  }
  return true;
}
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#feRelock')) { relock(); location.reload(); } });
/* ---------------- shared game helpers ---------------- */
/* a seeded random number generator, so that the same question can be made twice (Janus) */
function seeded(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function withSeed(seed, fn) { const r = Math.random; Math.random = seeded(seed); try { return fn(); } finally { Math.random = r; } }
/* Ask one multiple-choice question in el. done(ok, q) runs after the pupil presses Next
   (or straight away with opts.auto). Keys 1 to 4 choose; Enter goes on. */
let keyHandler = null;
function ask(el, q, done, opts) {
  opts = opts || {};
  const UI = root.UI;
  el.innerHTML = UI.questionHTML(q) + `<div class="row" style="justify-content:center;margin-top:10px"><button class="btn primary" id="feNext" hidden>${esc(opts.next || 'Next')}</button></div>`;
  let answered = false, ok = false;
  const choose = i => {
    if (answered) return; answered = true;
    ok = UI.markOptions(el, q, i);
    const fb = el.querySelector('#fb');
    UI.say(fb, (ok ? (opts.good || 'Recte!') : (opts.bad || 'Not quite.') + ` The answer is <b>${esc(q.answer)}</b>.`) + (q.explain ? `<br><span class="small muted">${esc(q.explain)}</span>` : ''), ok);
    if (opts.onAnswer) opts.onAnswer(ok, q);
    if (opts.auto) { setTimeout(() => done(ok, q), ok ? (opts.autoMs || 900) : (opts.autoBad || 2200)); return; }
    const n = el.querySelector('#feNext'); n.hidden = false; n.focus();
    n.onclick = () => { keyHandler = null; done(ok, q); };
  };
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => choose(+b.dataset.i));
  keyHandler = e => {
    if (!el.isConnected) { keyHandler = null; return; }
    if (!answered && /^[1-4]$/.test(e.key) && q.options[+e.key - 1] != null) { e.preventDefault(); choose(+e.key - 1); }
  };
}
document.addEventListener('keydown', e => { if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) keyHandler(e); });
/* a simple level chooser (for games that use the level but not the grammar points) */
function levelChips(el, onChange) {
  const UI = root.UI, LC = root.LC;
  const draw = () => {
    const cur = UI.loadSettings().level;
    el.innerHTML = `<h2>Level</h2><div class="chips" role="group" aria-label="Level">${LC.levelsFor(cur).map(l => `<button class="chip" data-lv="${l.id}" aria-pressed="${l.id === cur}">${esc(l.name)}</button>`).join('')}</div><p class="lv-about">${esc(LC.LEVEL[cur].about)}</p>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (!b) return; const s = UI.loadSettings(); s.level = b.dataset.lv; UI.saveSettings(s); draw(); if (onChange) onChange(s.level); });
  draw();
}
/* a level's place from 0 (Year 5 / Greek Level 1) upwards */
const tier = lv => { const LC = root.LC; return Math.max(0, LC.ALL_LEVELS.findIndex(l => l.id === lv)); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

root.Feriae = { ownerTry, relock, isOwner, ownerPanelHTML, GREEK, FESTIVALS, LATIN, GREEKS, BY_ID, advent, windowOf, stateOf, access, isTeacher, tileHTML, hubHTML, teacherHTML, gate, addCSS, dayText, dayTextY, ask, modeOf, levelChips, tier, withSeed, seeded, shuffle, pick, esc };
})(window);
