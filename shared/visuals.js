/* =====================================================================
   VISUALS: the drawn pictures for both sites (Latin and Greek).
   One script, no libraries, no outside services. progress.js loads it on
   every page; the homepages load it themselves before their own script.

   What is in here:
   1. EK.art(name)      small drawings (64 x 64): a sword, a horse, a temple...
   2. EK.tile(href)     the little scene at the top of each game's tile
   3. EK.pic(word)      a drawing for a concrete noun or a person (gladius, ἵππος, femina...)
                        or an action verb (porto, oppugno...), or ''
   4. EK.rank / EK.std  badge artwork: rank insignia, legion standards, city coins
   5. EK.map(...)       the "My Progress" map: the Roman Empire / the Greek world
   6. EK.avatar(id, t)  the pupil avatars, whose kit gets finer as rank rises
   7. EK.guide          the guide: Sphaerus the paedagogus (Latin), Glaux the owl (Greek)
   8. Lamplight mode    "Dies / Nox" and "Ἡμέρα / Νύξ" (the switch itself is in progress.js)
   9. Vocabulary pictures shown beside the answer once a question is answered.
   Everything respects "reduce motion" on the pupil's computer.

   To add a picture for a word: add the word to WORDPIC below, pointing at
   one of the drawings in ART (or add a new drawing to ART).
   To give a new game a tile picture: add its folder name to TILES.
   ===================================================================== */
(function (root) {
'use strict';
if (root.EK) return;
var GREEK = /\/greek\//.test(location.pathname);
var CALM = root.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var NOX_KEY = 'classicsGames-nox';

/* ---------- lamplight: applied as early as possible ---------- */
function noxOn() { try { return localStorage.getItem(NOX_KEY) === '1'; } catch (e) { return false; } }
document.documentElement.classList.toggle('ek-nox', noxOn());

/* =====================================================================
   1. DRAWINGS. Each is the inside of a 64 x 64 SVG.
   Outlines are a warm dark brown, fills are fresco colours.
   ===================================================================== */
var O = 'stroke="#4a2e14" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
var o = 'stroke="#4a2e14" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"';
var ART = {
  sword: '<path d="M30 6h4l1 34h-6z" fill="#dfe4ea" ' + O + '/><path d="M32 9v29" stroke="#fff" stroke-width="1.2" opacity=".8"/><path d="M22 40h20v4H22z" fill="#c8902e" ' + O + '/><path d="M29 44h6v10h-6z" fill="#7a4a22" ' + O + '/><circle cx="32" cy="57" r="4" fill="#c8902e" ' + O + '/>',
  spear: '<path d="M12 56 46 18" stroke="#8a5a2a" stroke-width="4" stroke-linecap="round"/><path d="M42 14 58 6 50 22z" fill="#dfe4ea" ' + O + '/><path d="M10 58l4-6" stroke="#4a2e14" stroke-width="3" stroke-linecap="round"/>',
  scutum: '<rect x="16" y="6" width="32" height="52" rx="5" fill="#b8352b" ' + O + '/><rect x="20" y="10" width="24" height="44" rx="3" fill="none" stroke="#f2c14e" stroke-width="2"/><circle cx="32" cy="32" r="6" fill="#f2c14e" ' + o + '/><path d="M32 12v14M32 38v14M22 20l6 6M42 20l-6 6M22 44l6-6M42 44l-6-6" stroke="#f2c14e" stroke-width="2" stroke-linecap="round"/>',
  aspis: '<circle cx="32" cy="32" r="25" fill="#e0a040" ' + O + '/><circle cx="32" cy="32" r="19" fill="#b8352b" ' + o + '/><path d="M23 42 32 20l9 22" fill="none" stroke="#f7d27a" stroke-width="4" stroke-linejoin="round"/>',
  helmet: '<path d="M14 38q0-24 18-24t18 24z" fill="#cfd6de" ' + O + '/><path d="M12 38h40l-3 5H15z" fill="#aab3bd" ' + O + '/><path d="M18 43v9l7 4M46 43v9l-7 4" fill="#cfd6de" ' + O + '/><path d="M22 14q10-14 20 0" fill="none" stroke="#b8352b" stroke-width="7" stroke-linecap="round"/><path d="M20 30h24" stroke="#8a939d" stroke-width="2"/>',
  greekhelm: '<path d="M16 46V28q0-16 16-16t16 16v18h-8V34h-5v14h-6V34h-5v12z" fill="#d9a441" ' + O + '/><path d="M18 14q14-16 30 2q-12-8-30-2z" fill="#2f6fb0" ' + O + '/><path d="M20 22h24" stroke="#8a6010" stroke-width="2"/>',
  horse: '<path d="M14 50q0-14 8-20l4-14q2-6 8-6l6 4 6 8-4 4-6-3-2 8q14 2 16 14l1 8h-6l-2-6H26l-2 8h-6l1-9z" fill="#b0784a" ' + O + '/><path d="M32 12q-6 4-8 12" fill="none" stroke="#4a2e14" stroke-width="4" stroke-linecap="round"/><circle cx="39" cy="15" r="1.6" fill="#2a1a0a"/>',
  house: '<path d="M8 30 32 12l24 18" fill="#c8553b" ' + O + '/><path d="M12 30h40v24H12z" fill="#f6e6c4" ' + O + '/><path d="M27 54V40h10v14" fill="#8a5a2a" ' + O + '/><rect x="16" y="35" width="7" height="7" fill="#7aaed6" ' + o + '/><rect x="41" y="35" width="7" height="7" fill="#7aaed6" ' + o + '/><path d="M8 30h48" stroke="#4a2e14" stroke-width="2"/>',
  temple: '<path d="M6 22 32 8l26 14z" fill="#f6e6c4" ' + O + '/><rect x="8" y="22" width="48" height="5" fill="#f6e6c4" ' + O + '/><g fill="#fffaf0" ' + o + '><rect x="12" y="27" width="6" height="22"/><rect x="23" y="27" width="6" height="22"/><rect x="35" y="27" width="6" height="22"/><rect x="46" y="27" width="6" height="22"/></g><rect x="6" y="49" width="52" height="5" fill="#f6e6c4" ' + O + '/><rect x="3" y="54" width="58" height="4" fill="#e8d4a8" ' + O + '/><circle cx="32" cy="17" r="2.6" fill="#e0a040"/>',
  column: '<rect x="20" y="8" width="24" height="5" fill="#f6e6c4" ' + O + '/><path d="M18 8q-4-4 2-4M46 8q4-4-2-4" fill="none" ' + O + '/><rect x="24" y="13" width="16" height="38" fill="#fffaf0" ' + O + '/><path d="M28 14v36M32 14v36M36 14v36" stroke="#d6c7a8" stroke-width="1.4"/><rect x="20" y="51" width="24" height="6" fill="#f6e6c4" ' + O + '/>',
  table: '<rect x="6" y="22" width="52" height="7" rx="2" fill="#b07a42" ' + O + '/><path d="M14 29v24M50 29v24M22 29l-4 20M42 29l4 20" stroke="#6b4422" stroke-width="4" stroke-linecap="round"/><ellipse cx="22" cy="19" rx="7" ry="3" fill="#e0a040" ' + o + '/><path d="M38 20q4-8 8 0z" fill="#d9483b" ' + o + '/>',
  water: '<path d="M32 6q16 22 16 32a16 16 0 0 1-32 0q0-10 16-32z" fill="#7ac0ee" ' + O + '/><path d="M24 38q0 8 8 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>',
  island: '<path d="M2 48q30-8 60 0v10H2z" fill="#5aa6d8" ' + o + '/><path d="M12 48q20-16 40 0z" fill="#f2d48a" ' + O + '/><path d="M32 42q2-18 4-26" fill="none" stroke="#7a4a22" stroke-width="3" stroke-linecap="round"/><path d="M36 16q-12-4-16 4q8-4 16-4zm0 0q12-6 16 2q-8-4-16-2zm0 0q-4 10-12 12q6-6 12-12zm0 0q8 6 6 14q-2-8-6-14z" fill="#4f9a3a" ' + o + '/>',
  road: '<path d="M22 58 28 6h8l6 52z" fill="#c9b48a" ' + O + '/><path d="M32 10v6M32 22v7M32 35v8M32 49v8" stroke="#fffaf0" stroke-width="2.4" stroke-linecap="round"/><path d="M48 52V30q0-4 4-4t4 4v22z" fill="#e8e0d0" ' + O + '/><path d="M50 34h4M50 38h4" stroke="#4a2e14" stroke-width="1.2"/>',
  scroll: '<path d="M14 14h34v36H14z" fill="#f6e6c4" ' + O + '/><rect x="10" y="10" width="8" height="44" rx="4" fill="#c8902e" ' + O + '/><rect x="46" y="10" width="8" height="44" rx="4" fill="#c8902e" ' + O + '/><path d="M22 22h20M22 28h20M22 34h16M22 40h18" stroke="#8a6a3a" stroke-width="2" stroke-linecap="round"/>',
  book: '<path d="M8 14q12-4 24 4q12-8 24-4v38q-12-4-24 4q-12-8-24-4z" fill="#f6e6c4" ' + O + '/><path d="M32 18v38" stroke="#4a2e14" stroke-width="2"/><path d="M13 22q8-2 14 2M13 29q8-2 14 2M13 36q8-2 14 2M37 24q6-4 14-2M37 31q6-4 14-2M37 38q6-4 14-2" stroke="#a08a60" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  letter: '<rect x="8" y="16" width="48" height="32" rx="2" fill="#f6e6c4" ' + O + '/><path d="M8 16l24 18 24-18" fill="none" ' + O + '/><circle cx="32" cy="36" r="6" fill="#b8352b" ' + o + '/>',
  tablet: '<rect x="8" y="10" width="48" height="44" rx="3" fill="#a8743e" ' + O + '/><rect x="13" y="15" width="38" height="34" fill="#3d3324" ' + o + '/><path d="M18 24h16M18 31h24M18 38h12" stroke="#e8c070" stroke-width="2" stroke-linecap="round"/><path d="M44 56 58 30" stroke="#c8902e" stroke-width="3" stroke-linecap="round"/>',
  quill: '<path d="M48 6q-30 10-32 44l4 2q6-30 28-46z" fill="#fffaf0" ' + O + '/><path d="M20 50 12 60" stroke="#4a2e14" stroke-width="2.4" stroke-linecap="round"/><path d="M42 12q-14 10-20 32" stroke="#c8b89a" stroke-width="1.4" fill="none"/>',
  ship: '<path d="M32 6v36" stroke="#5a2a14" stroke-width="2.6"/><path d="M18 10h28q4 14-2 26H20q-6-12-2-26z" fill="#fffaf0" ' + O + '/><rect x="29" y="11" width="6" height="24" fill="#b8352b"/><path d="M4 42q28 8 56 0l-6 10q-22 6-44 0z" fill="#8a3a24" ' + O + '/><circle cx="12" cy="45" r="1.8" fill="#fff"/><path d="M60 42q4-4 2-12" fill="none" stroke="#5a2a14" stroke-width="2.4"/>',
  wave: '<path d="M2 44q8-10 16 0t16 0 16 0 14 0v16H2z" fill="#3f8fc8" ' + o + '/><path d="M4 30q10-14 22-4q-8-2-10 6q6-4 12 2q-10 2-24-4z" fill="#7ac0ee" ' + O + '/><path d="M30 34q10-14 22-4q-8-2-10 6q6-4 12 2q-10 2-24-4z" fill="#7ac0ee" ' + O + '/>',
  sun: '<g stroke="#f0a830" stroke-width="4" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g><circle cx="32" cy="32" r="14" fill="#ffd23f" stroke="#f0a830" stroke-width="3"/>',
  moon: '<path d="M40 8a24 24 0 1 0 14 34A20 20 0 0 1 40 8z" fill="#f6e6a0" ' + O + '/><circle cx="26" cy="30" r="3" fill="#e0cc80"/><circle cx="32" cy="44" r="2" fill="#e0cc80"/>',
  star: '<path d="M32 6l7 17 18 1-14 11 5 18-16-10-16 10 5-18L7 24l18-1z" fill="#ffd23f" ' + O + '/>',
  tree: '<path d="M30 58V36h4v22z" fill="#7a4a22" ' + O + '/><circle cx="32" cy="24" r="16" fill="#5aa64a" ' + O + '/><circle cx="20" cy="34" r="9" fill="#4f9a3a" ' + o + '/><circle cx="44" cy="34" r="9" fill="#4f9a3a" ' + o + '/>',
  cypress: '<path d="M30 58V50h4v8z" fill="#7a4a22"/><path d="M32 4q12 20 8 46H24q-4-26 8-46z" fill="#3f7f3a" ' + O + '/>',
  field: '<path d="M2 36q30-8 60 0v24H2z" fill="#e6c25a" ' + o + '/><path d="M8 36v-14M16 35v-16M24 34v-14M40 34v-16M48 35v-14M56 36v-12" stroke="#b0861e" stroke-width="2" stroke-linecap="round"/><g fill="#f2d06a" ' + o + '><ellipse cx="8" cy="20" rx="2.6" ry="5"/><ellipse cx="16" cy="17" rx="2.6" ry="5"/><ellipse cx="24" cy="18" rx="2.6" ry="5"/><ellipse cx="40" cy="16" rx="2.6" ry="5"/><ellipse cx="48" cy="19" rx="2.6" ry="5"/><ellipse cx="56" cy="22" rx="2.6" ry="5"/></g><path d="M2 46q30-6 60 0M2 54q30-6 60 0" stroke="#b0861e" stroke-width="1.4" fill="none"/>',
  wall: '<path d="M4 22h8v-6h8v6h8v-6h8v6h8v-6h8v6h8v34H4z" fill="#d8c4a0" ' + O + '/><path d="M4 32h56M4 42h56M14 22v10M30 22v10M46 22v10M22 32v10M38 32v10M54 32v10M14 42v14M30 42v14M46 42v14" stroke="#9a8460" stroke-width="1.4"/>',
  town: '<path d="M4 56V34l8-6 8 6v22M20 56V24l10-8 10 8v32M40 56V32l10-8 10 8v24" fill="#f6e6c4" ' + O + '/><path d="M2 34l10-8 10 8M18 24l12-10 12 10M38 32l12-9 12 9" fill="#c8553b" ' + O + '/><rect x="27" y="44" width="6" height="12" fill="#8a5a2a"/><rect x="8" y="40" width="5" height="5" fill="#7aaed6"/><rect x="46" y="38" width="5" height="5" fill="#7aaed6"/>',
  gate: '<path d="M8 58V18h48v40H42V36a10 10 0 0 0-20 0v22z" fill="#d8c4a0" ' + O + '/><path d="M4 18h56v-6H4z" fill="#c8b48a" ' + O + '/><path d="M22 36a10 10 0 0 1 20 0v22H22z" fill="#7a4a22" ' + o + '/><path d="M32 26v32" stroke="#4a2e14" stroke-width="1.4"/>',
  gift: '<rect x="10" y="26" width="44" height="30" fill="#d9483b" ' + O + '/><rect x="6" y="18" width="52" height="10" fill="#e8655a" ' + O + '/><path d="M28 18h8v38h-8z" fill="#f2c14e" ' + o + '/><path d="M32 18q-14-14-16-2q2 4 16 2q14-14 16-2q-2 4-16 2z" fill="#f2c14e" ' + O + '/>',
  amphora: '<path d="M26 6h12v5q10 6 10 20 0 16-16 26Q16 47 16 31q0-14 10-20z" fill="#d9844a" ' + O + '/><path d="M26 11q-10-2-10 8M38 11q10-2 10 8" fill="none" stroke="#4a2e14" stroke-width="2.6"/><path d="M20 30h24M22 36h20" stroke="#4a2e14" stroke-width="2"/><path d="M32 57v3" stroke="#4a2e14" stroke-width="3"/>',
  bread: '<ellipse cx="32" cy="38" rx="24" ry="14" fill="#d8a050" ' + O + '/><path d="M32 24v28M14 30q18 6 36 0M14 46q18-6 36 0" stroke="#8a5a20" stroke-width="2" fill="none"/>',
  bowl: '<path d="M6 30h52q-2 22-26 22T6 30z" fill="#c8553b" ' + O + '/><path d="M12 30q4-10 10-6q4-8 10-2q6-6 10 2q6-4 10 6" fill="#e8c070" ' + o + '/><path d="M14 38h36" stroke="#f2c14e" stroke-width="2" stroke-dasharray="3 3"/>',
  coins: '<ellipse cx="24" cy="46" rx="16" ry="6" fill="#e0a040" ' + O + '/><path d="M8 40v6M40 40v6" stroke="#4a2e14" stroke-width="2"/><ellipse cx="24" cy="40" rx="16" ry="6" fill="#f2c14e" ' + O + '/><circle cx="42" cy="24" r="14" fill="#f2c14e" ' + O + '/><circle cx="42" cy="24" r="10" fill="none" stroke="#c8902e" stroke-width="1.6"/><path d="M37 26q5-10 10 0" fill="none" stroke="#8a5a10" stroke-width="2"/>',
  gold: '<path d="M8 50l6-14h20l6 14z" fill="#f2c14e" ' + O + '/><path d="M24 36l6-14h20l6 14z" fill="#f7d27a" ' + O + '/><path d="M36 22l4-6M46 20l6-4" stroke="#fff6c0" stroke-width="2" stroke-linecap="round"/>',
  arrow: '<path d="M10 54 50 14" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/><path d="M46 10l12-4-4 12z" fill="#aab3bd" ' + O + '/><path d="M10 54l-2-10 6 4zm0 0l10 2-4-6z" fill="#d9483b" ' + o + '/>',
  bow: '<path d="M18 6q30 26 0 52" fill="none" stroke="#8a5a2a" stroke-width="4" stroke-linecap="round"/><path d="M18 6v52" stroke="#4a2e14" stroke-width="1.4"/><path d="M18 32h36" stroke="#8a5a2a" stroke-width="2.4"/><path d="M52 28l8 4-8 4z" fill="#aab3bd" ' + o + '/>',
  flower: '<path d="M32 58V30" stroke="#4f9a3a" stroke-width="3"/><path d="M32 44q-12-2-14-10q10 0 14 10zM32 50q12-2 14-10q-10 0-14 10z" fill="#5aa64a" ' + o + '/><g fill="#e8655a" ' + o + '><circle cx="32" cy="14" r="7"/><circle cx="23" cy="22" r="7"/><circle cx="41" cy="22" r="7"/><circle cx="27" cy="31" r="7"/><circle cx="37" cy="31" r="7"/></g><circle cx="32" cy="23" r="5" fill="#f2c14e" ' + o + '/>',
  wind: '<path d="M6 22h34a8 8 0 1 0-8-8M6 34h44a8 8 0 1 1-8 8M6 46h24" fill="none" stroke="#7ab0d8" stroke-width="4" stroke-linecap="round"/>',
  cloud: '<path d="M14 46a10 10 0 0 1 2-20 14 14 0 0 1 26-4 10 10 0 0 1 12 14 6 6 0 0 1-2 10z" fill="#fff" ' + O + '/>',
  crown: '<path d="M8 48 12 18l12 14 8-20 8 20 12-14 4 30z" fill="#f2c14e" ' + O + '/><rect x="8" y="48" width="48" height="8" fill="#e0a040" ' + O + '/><circle cx="20" cy="52" r="2" fill="#d9483b"/><circle cx="32" cy="52" r="2" fill="#2f7fc1"/><circle cx="44" cy="52" r="2" fill="#d9483b"/>',
  wreath: '<path d="M22 54C8 48 4 30 14 14M42 54c14-6 18-24 8-40" fill="none" stroke="#5a7a2a" stroke-width="2.4"/><g fill="#7aa54a" ' + o + '><path d="M11 44q-7-1-8-8q7 1 8 8z"/><path d="M8 33q-6-4-4-11q5 4 4 11z"/><path d="M10 23q-2-7 2-12q3 6-2 12z"/><path d="M17 51q-7 1-10-5q7-1 10 5z"/><path d="M53 44q7-1 8-8q-7 1-8 8z"/><path d="M56 33q6-4 4-11q-5 4-4 11z"/><path d="M54 23q2-7-2-12q-3 6 2 12z"/><path d="M47 51q7 1 10-5q-7-1-10 5z"/></g><path d="M22 54l10 4 10-4" fill="none" stroke="#b8352b" stroke-width="3" stroke-linecap="round"/>',
  owl: '<path d="M14 36q0-26 18-26t18 26q0 22-18 22T14 36z" fill="#b08a5a" ' + O + '/><path d="M16 18l2-10 8 6zM48 18l-2-10-8 6z" fill="#8a6a42" ' + o + '/><circle cx="25" cy="28" r="8" fill="#fffaf0" ' + o + '/><circle cx="39" cy="28" r="8" fill="#fffaf0" ' + o + '/><circle cx="25" cy="28" r="4" fill="#2a1e18"/><circle cx="39" cy="28" r="4" fill="#2a1e18"/><path d="M30 36l2 5 2-5z" fill="#f2a93b"/><path d="M24 46q8 6 16 0" fill="none" stroke="#e8d2a8" stroke-width="3"/>',
  bull: '<path d="M12 18q-6-10 2-12q2 8 8 10M52 18q6-10-2-12q-2 8-8 10" fill="#f6e6c4" ' + O + '/><path d="M18 18q14-8 28 0q4 14-2 26q-4 10-12 10t-12-10q-6-12-2-26z" fill="#7a4a2a" ' + O + '/><ellipse cx="32" cy="46" rx="9" ry="7" fill="#c8906a" ' + o + '/><circle cx="29" cy="46" r="1.6" fill="#2a1a0a"/><circle cx="35" cy="46" r="1.6" fill="#2a1a0a"/><circle cx="24" cy="30" r="2.4" fill="#2a1a0a"/><circle cx="40" cy="30" r="2.4" fill="#2a1a0a"/><path d="M8 26l10 2M56 26l-10 2" stroke="#4a2e14" stroke-width="2"/>',
  lion: '<circle cx="32" cy="32" r="24" fill="#c8782a" ' + O + '/><circle cx="32" cy="34" r="15" fill="#f2c060" ' + O + '/><circle cx="26" cy="30" r="2.4" fill="#2a1a0a"/><circle cx="38" cy="30" r="2.4" fill="#2a1a0a"/><path d="M29 38h6l-3 4z" fill="#4a2e14"/><path d="M32 42q-4 5-8 2M32 42q4 5 8 2" fill="none" stroke="#4a2e14" stroke-width="1.6"/>',
  dog: '<path d="M16 22q-4-14 8-12l4 8h10l4-8q12-2 8 12q4 16-6 26q-8 6-14 0q-18-8-14-26z" fill="#c89a6a" ' + O + '/><path d="M18 12q-10 6-6 18q6-6 8-12zM46 12q10 6 6 18q-6-6-8-12z" fill="#8a5a2a" ' + o + '/><circle cx="26" cy="28" r="2.4" fill="#2a1a0a"/><circle cx="38" cy="28" r="2.4" fill="#2a1a0a"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="#2a1a0a"/><path d="M32 41v4q-4 3-6 0M32 45q4 3 6 0" fill="none" stroke="#4a2e14" stroke-width="1.4"/>',
  bird: '<path d="M10 36q8-16 26-12l10-8 4 4-6 8q4 14-10 20H18q-6-4-8-12z" fill="#7ab0d8" ' + O + '/><path d="M20 34q10-12 22 0q-12-2-22 0z" fill="#4f86b8" ' + o + '/><circle cx="44" cy="22" r="1.6" fill="#2a1a0a"/><path d="M50 20l8 2-8 2z" fill="#f2a93b" ' + o + '/><path d="M24 48l-2 8M32 48l2 8" stroke="#4a2e14" stroke-width="2"/>',
  fire: '<path d="M32 6q4 14 12 20q8 8 6 20q-2 12-18 14Q16 58 14 46q-2-10 8-18q0 8 4 10q-4-18 6-32z" fill="#f28a2a" ' + O + '/><path d="M32 30q8 8 6 16q-2 8-6 8t-6-8q0-8 6-16z" fill="#ffd23f"/>',
  lamp: '<path d="M10 40q4-12 26-12h10q8 0 12 6l-10 2q-2 10-14 10H20q-10 0-10-6z" fill="#d9844a" ' + O + '/><path d="M54 34q6-10 2-18q-6 8-2 18z" fill="#ffb13b" ' + o + '/><path d="M8 40q-4-4 0-8" fill="none" ' + O + '/><circle cx="30" cy="32" r="2" fill="#4a2e14"/>',
  mountain: '<path d="M2 56 24 14l12 18 8-10 18 34z" fill="#9a8a72" ' + O + '/><path d="M18 26l6-12 6 9-6 3zM40 26l4-4 5 9-4-2z" fill="#fffaf0" ' + o + '/>',
  volcano: '<path d="M4 58 24 22h16l20 36z" fill="#8a6a52" ' + O + '/><path d="M24 22q8 6 16 0l-3 8q-5 4-10 0z" fill="#e8552a" ' + o + '/><path d="M28 18q-8-8-2-14q4 4 8 0q8 4 2 12q6 2 4 8" fill="#b8b0a8" ' + o + ' class="ek-puff"/>',
  river: '<path d="M2 20q20 4 26 14t34 10v14q-22-2-32-12T2 34z" fill="#5aa6d8" ' + O + '/><path d="M8 26q10 2 14 6M34 44q8 6 20 6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>',
  dice: '<path d="M10 22 32 12l22 10v22L32 56 10 44z" fill="#fffaf0" ' + O + '/><path d="M10 22l22 10 22-10M32 32v24" fill="none" ' + O + '/><g fill="#b8352b"><circle cx="32" cy="21" r="2.6"/><circle cx="18" cy="32" r="2.4"/><circle cx="24" cy="44" r="2.4"/><circle cx="40" cy="36" r="2.4"/><circle cx="46" cy="44" r="2.4"/><circle cx="46" cy="30" r="2.4"/></g>',
  chariot: '<path d="M24 22h18v18H24z" fill="#b8352b" ' + O + '/><circle cx="32" cy="44" r="12" fill="none" stroke="#7a4a22" stroke-width="3"/><path d="M32 32v24M20 44h24M24 36l16 16M40 36 24 52" stroke="#7a4a22" stroke-width="1.6"/><path d="M42 30h18" stroke="#7a4a22" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="14" r="5" fill="#f1c9a0" ' + o + '/><path d="M30 19h8v6h-8z" fill="#2f7fc1"/><path d="M38 20l14 8" stroke="#4a2e14" stroke-width="1.4"/>',
  mole: '<path d="M8 58q0-10 24-10t24 10z" fill="#8a5a2a" ' + O + '/><path d="M16 50q0-28 16-28t16 28z" fill="#6a5a52" ' + O + '/><ellipse cx="32" cy="40" rx="5" ry="4" fill="#e89a9a" ' + o + '/><circle cx="26" cy="32" r="2" fill="#1a1a1a"/><circle cx="38" cy="32" r="2" fill="#1a1a1a"/><path d="M20 40l-8-2M20 43l-8 2M44 40l8-2M44 43l8 2" stroke="#4a2e14" stroke-width="1.2"/>',
  mallet: '<rect x="8" y="10" width="30" height="16" rx="3" fill="#b07a42" ' + O + '/><path d="M23 26l22 30" stroke="#7a4a22" stroke-width="5" stroke-linecap="round"/>',
  hex: '<g fill="#f2c14e" ' + O + '><path d="M20 8h12l6 10-6 10H20l-6-10z"/><path d="M38 18h12l6 10-6 10H38l-6-10z"/><path d="M20 28h12l6 10-6 10H20l-6-10z"/><path d="M38 38h12l6 10-6 10H38l-6-10z"/></g><path d="M8 52q4-8 10-4q-2 6-10 4z" fill="#ffe08a" ' + o + '/>',
  bee: '<ellipse cx="32" cy="36" rx="16" ry="12" fill="#f2c14e" ' + O + '/><path d="M26 25v22M34 24v24M42 28v16" stroke="#2a1e18" stroke-width="4"/><path d="M28 24q-10-18 2-16q6 4-2 16zM36 24q10-18-2-16q-6 4 2 16z" fill="#e3f4ff" ' + o + '/><circle cx="16" cy="34" r="5" fill="#2a1e18"/>',
  box: '<path d="M8 24 32 14l24 10v26L32 60 8 50z" fill="#c8902e" ' + O + '/><path d="M8 24l24 10 24-10M32 34v26" fill="none" ' + O + '/><path d="M20 19l24 10v8" fill="none" stroke="#b8352b" stroke-width="4"/><text x="40" y="51" font-size="16" font-weight="700" text-anchor="middle" fill="#fff6c0" font-family="Georgia,serif">?</text>',
  door: '<path d="M14 58V14q0-8 18-8t18 8v44z" fill="#9a5a2a" ' + O + '/><path d="M22 18h20v16H22zM22 38h20v16H22z" fill="none" stroke="#6a3a14" stroke-width="2"/><circle cx="43" cy="36" r="2.6" fill="#f2c14e" ' + o + '/>',
  trapdoor: '<path d="M4 34h56l-6 24H10z" fill="#2a1e18" ' + O + '/><path d="M10 34 4 12h28l-4 22z" fill="#9a5a2a" ' + O + '/><path d="M8 18h22M9 24h21M10 30h19" stroke="#6a3a14" stroke-width="1.6"/><path d="M40 34V6M40 10h14M40 18h14M40 26h14M54 6v28" stroke="#8a5a2a" stroke-width="2.4"/>',
  labyrinth: '<rect x="6" y="6" width="52" height="52" rx="4" fill="#e8d4a8" ' + O + '/><path d="M14 50V14h36v36H22V22h20v20H30v-12h6" fill="none" stroke="#8a5a2a" stroke-width="3.4" stroke-linejoin="round"/>',
  leaf: '<path d="M12 52Q10 16 52 10q2 40-40 42z" fill="#7aa54a" ' + O + '/><path d="M12 52 44 18M22 40l-2-10M30 32l-2-12M30 32l10 2M22 40l10 2" stroke="#4f7a2a" stroke-width="1.6" fill="none"/>',
  magnifier: '<circle cx="26" cy="26" r="16" fill="#cfeaff" fill-opacity=".7" ' + O + '/><path d="M38 38l16 16" stroke="#7a4a22" stroke-width="7" stroke-linecap="round"/><path d="M18 20q4-6 10-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
  rope: '<path d="M2 34q10-6 20 0t20 0 20 0" fill="none" stroke="#c8a060" stroke-width="7" stroke-linecap="round"/><path d="M6 32l4 4M16 32l4 4M26 32l4 4M36 32l4 4M46 32l4 4M56 32l4 4" stroke="#8a6a30" stroke-width="1.6"/><path d="M30 26v16" stroke="#b8352b" stroke-width="4"/>',
  jar: '<path d="M22 8h20v6q14 6 14 24 0 20-24 22Q8 58 8 38q0-18 14-24z" fill="#c8693a" ' + O + '/><path d="M18 8h28v4H18z" fill="#a8542a" ' + O + '/><path d="M12 30h40M12 40h40" stroke="#2a1a0a" stroke-width="2.4"/><path d="M14 35l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3" fill="none" stroke="#2a1a0a" stroke-width="1.4"/>',
  pyramid: '<path d="M2 56 32 8l30 48z" fill="#e8c070" ' + O + '/><path d="M32 8 44 56" stroke="#c8a050" stroke-width="2"/><path d="M14 38h24M8 47h34M20 28h16" stroke="#c8a050" stroke-width="1.4"/>',
  scarab: '<ellipse cx="32" cy="36" rx="14" ry="18" fill="#2f7a6a" ' + O + '/><path d="M32 20v34" stroke="#1f4a40" stroke-width="2"/><circle cx="32" cy="16" r="7" fill="#2f7a6a" ' + O + '/><path d="M18 28 8 22M18 38H6M18 48l-8 6M46 28l10-6M46 38h12M46 48l8 6" stroke="#4a2e14" stroke-width="2.4" stroke-linecap="round"/>',
  cards: '<rect x="10" y="12" width="26" height="38" rx="3" fill="#fffaf0" ' + O + ' transform="rotate(-12 23 31)"/><rect x="28" y="12" width="26" height="38" rx="3" fill="#f2c14e" ' + O + ' transform="rotate(10 41 31)"/><text x="41" y="38" font-size="16" text-anchor="middle" font-family="Georgia,serif" fill="#8a2a1a" transform="rotate(10 41 31)">A</text>',
  letters: '<rect x="4" y="16" width="18" height="22" rx="3" fill="#fffaf0" ' + O + '/><rect x="23" y="16" width="18" height="22" rx="3" fill="#7fc35b" ' + O + '/><rect x="42" y="16" width="18" height="22" rx="3" fill="#f2c14e" ' + O + '/><g font-family="Georgia,serif" font-size="15" font-weight="700" text-anchor="middle" fill="#4a2e14"><text x="13" y="32">L</text><text x="32" y="32">V</text><text x="51" y="32">X</text></g><rect x="4" y="42" width="18" height="6" rx="2" fill="#e8d4a8"/><rect x="23" y="42" width="18" height="6" rx="2" fill="#e8d4a8"/><rect x="42" y="42" width="18" height="6" rx="2" fill="#e8d4a8"/>',
  alpha: '<rect x="6" y="10" width="52" height="44" rx="4" fill="#fffaf0" ' + O + '/><g font-family="Georgia,serif" font-size="20" text-anchor="middle" fill="#9a3d16"><text x="20" y="32">Α</text><text x="44" y="32">β</text><text x="20" y="50">γ</text><text x="44" y="50">Ω</text></g>',
  puzzle: '<path d="M8 12h18q-2-8 6-8t6 8h18v18q8-2 8 6t-8 6v18H38q2-8-6-8t-6 8H8V42q8 2 8-6t-8-6z" fill="#7ab0d8" ' + O + '/>',
  tree2: '<path d="M30 58V34h4v24z" fill="#7a4a22" ' + O + '/><path d="M32 34 20 22M32 34l12-14M32 40l-14-4" stroke="#7a4a22" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="20" r="8" fill="#5aa64a" ' + o + '/><circle cx="46" cy="18" r="9" fill="#5aa64a" ' + o + '/><circle cx="32" cy="14" r="9" fill="#4f9a3a" ' + o + '/><circle cx="16" cy="36" r="6" fill="#4f9a3a" ' + o + '/>',
  eye: '<path d="M4 32q28-26 56 0-28 26-56 0z" fill="#fffaf0" ' + O + '/><circle cx="32" cy="32" r="10" fill="#4f86b8" ' + o + '/><circle cx="32" cy="32" r="4.5" fill="#1a1a1a"/><circle cx="35" cy="29" r="2" fill="#fff"/>',
  hourglass: '<path d="M16 6h32M16 58h32" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/><path d="M20 8q0 14 12 24q12-10 12-24zM20 56q0-14 12-24q12 10 12 24z" fill="#e3f4ff" ' + O + '/><path d="M24 54q8-10 16 0z" fill="#e8c070"/>',
  magpie: '<path d="M8 40q10-18 28-14l12-8 6 4-8 10q-2 14-18 16z" fill="#1f2530" ' + O + '/><path d="M18 40q10-12 20-4q-10 4-20 4z" fill="#fff"/><path d="M8 40 2 52l14-6" fill="#1f2530" ' + O + '/><circle cx="48" cy="22" r="1.6" fill="#fff"/><path d="M54 22l6 1-6 3z" fill="#2a2a2a"/><circle cx="24" cy="54" r="5" fill="#f2c14e" ' + o + '/>',
  lyre: '<path d="M18 54q-6-22 0-42q4 8 8 12h12q4-4 8-12q6 20 0 42z" fill="#c8902e" ' + O + '/><path d="M18 12q-4-6 2-8M46 12q4-6-2-8" fill="none" ' + O + '/><path d="M22 20h20" stroke="#4a2e14" stroke-width="2.4"/><path d="M26 20v30M30 20v30M34 20v30M38 20v30" stroke="#fffaf0" stroke-width="1.2"/>',
  trireme: '<path d="M2 36q30 10 60 0l-6 10q-24 8-48 0z" fill="#3a2a1e" ' + O + '/><path d="M58 36q6-2 4-8" fill="none" stroke="#3a2a1e" stroke-width="2.4"/><circle cx="10" cy="40" r="2.4" fill="#fff"/><circle cx="10" cy="40" r="1" fill="#2a1a0a"/><path d="M32 10v26" stroke="#5a2a14" stroke-width="2.4"/><path d="M20 12h24v18H20z" fill="#fffaf0" ' + O + '/><path d="M14 46l-4 10M22 48l-4 10M30 48l-4 10M38 48l-4 10M46 46l-4 10" stroke="#5a2a14" stroke-width="1.6"/>',
  athlete: '<circle cx="36" cy="10" r="6" fill="#c8693a" ' + O + '/><path d="M34 16 28 34l-10 6M28 34l10 10 2 14M30 22l12 6M30 22l-12 2" fill="none" stroke="#c8693a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 58h56" stroke="#4a2e14" stroke-width="2"/>',
  runner: '<circle cx="40" cy="10" r="6" fill="#c8693a" ' + O + '/><path d="M36 16 30 34 16 40M30 34l12 8-4 14M34 22l14 8M34 22 22 18" fill="none" stroke="#c8693a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 24h10M2 32h10M6 40h8" stroke="#e8c070" stroke-width="2" stroke-linecap="round"/>',
  tripod: '<ellipse cx="32" cy="22" rx="18" ry="6" fill="#d9a441" ' + O + '/><path d="M14 22q2 10 18 10t18-10" fill="#c8902e" ' + O + '/><path d="M20 30 12 58M44 30l8 28M32 32v26" stroke="#8a6010" stroke-width="3" stroke-linecap="round"/><path d="M26 16q-4-8 2-12M34 14q4-8-2-12" fill="none" stroke="#c8c0b8" stroke-width="2" stroke-linecap="round" class="ek-puff"/>',
  woodenhorse: '<path d="M12 40V24l8-12h10l4 6-4 4h-6v8h24v10z" fill="#b8844a" ' + O + '/><path d="M12 40h42v6H12z" fill="#8a5a2a" ' + O + '/><circle cx="18" cy="52" r="5" fill="#6a4a2a" ' + o + '/><circle cx="48" cy="52" r="5" fill="#6a4a2a" ' + o + '/><path d="M20 30h32M20 34h32" stroke="#8a5a2a" stroke-width="1.4"/><circle cx="24" cy="17" r="1.6" fill="#2a1a0a"/><path d="M18 12q4-6 10-6" fill="none" stroke="#4a2e14" stroke-width="3" stroke-linecap="round"/>',
  hammer: '<path d="M10 14h26l4 4v8H10z" fill="#aab3bd" ' + O + '/><path d="M24 26v32" stroke="#7a4a22" stroke-width="6" stroke-linecap="round"/><path d="M40 52l6-8 4 4-6 8zM46 40l8-10M50 44l10-4" stroke="#f2a93b" stroke-width="2.4" stroke-linecap="round"/>',
  anvil: '<path d="M8 22h40q8 0 10 6H44l-4 10h6v8H18v-8h6l-4-10h-6q-6 0-6-6z" fill="#6a7480" ' + O + '/><path d="M14 52h36" stroke="#4a2e14" stroke-width="4" stroke-linecap="round"/>',
  people: '<circle cx="22" cy="20" r="8" fill="#f1c9a0" ' + O + '/><path d="M8 58q0-24 14-24t14 24z" fill="#2f7fc1" ' + O + '/><circle cx="42" cy="20" r="8" fill="#c8906a" ' + O + '/><path d="M28 58q0-24 14-24t14 24z" fill="#b8352b" ' + O + '/>',
  scales: '<path d="M32 8v44M20 56h24" stroke="#8a6010" stroke-width="3" stroke-linecap="round"/><path d="M12 16h40" stroke="#8a6010" stroke-width="3" stroke-linecap="round"/><path d="M12 16 4 34h16zM52 16l-8 18h16z" fill="none" stroke="#8a6010" stroke-width="1.6"/><path d="M4 34q8 8 16 0zM44 34q8 8 16 0z" fill="#d9a441" ' + o + '/>',
  hammergavel: '<rect x="10" y="14" width="28" height="14" rx="3" transform="rotate(-30 24 21)" fill="#8a5a2a" ' + O + '/><path d="M28 28l20 22" stroke="#6a3a14" stroke-width="5" stroke-linecap="round"/><path d="M6 56h30" stroke="#4a2e14" stroke-width="5" stroke-linecap="round"/>',
  standard: '<path d="M32 6v54" stroke="#7a4a22" stroke-width="3"/><path d="M22 14q10-10 20 0l-10-2z" fill="#f2c14e" ' + O + '/><path d="M20 18h24" stroke="#7a4a22" stroke-width="3"/><rect x="20" y="20" width="24" height="18" fill="#b8352b" ' + O + '/><path d="M20 38l4 5 4-5 4 5 4-5 4 5 4-5" fill="none" stroke="#f2c14e" stroke-width="2"/><circle cx="32" cy="47" r="4" fill="#f2c14e" ' + o + '/>',
  eagle: '<path d="M32 18q-6 0-6 6v14h12V24q0-6-6-6z" fill="#f2c14e" ' + O + '/><path d="M26 28Q14 18 4 22q8 4 10 10q6-2 12 2zM38 28q12-10 22-6q-8 4-10 10q-6-2-12 2z" fill="#f2c14e" ' + O + '/><circle cx="32" cy="14" r="5" fill="#f2c14e" ' + O + '/><path d="M36 14l4 2-4 1z" fill="#c8902e"/><path d="M24 40h16v6H24z" fill="#c8902e" ' + o + '/><path d="M32 46v14" stroke="#7a4a22" stroke-width="3"/>',
  pegasus: '<path d="M12 50q0-12 8-18l6-14q2-6 8-4l6 6-4 4-6-2-2 10q16 2 14 18h-6l-2-6H24l-4 6z" fill="#fffaf0" ' + O + '/><path d="M34 30q8-20 26-20q-6 6-6 12q-8 0-20 8z" fill="#fffaf0" ' + O + '/>',
  turtle: '<ellipse cx="32" cy="34" rx="20" ry="15" fill="#5a8a4a" ' + O + '/><path d="M20 30h24M24 24l-4 18M40 24l4 18M32 20v28" stroke="#3a5a2a" stroke-width="1.6"/><circle cx="56" cy="34" r="5" fill="#8aa55a" ' + O + '/><path d="M16 22l-6-6M48 22l6-6M16 46l-6 6M48 46l6 6" stroke="#8aa55a" stroke-width="5" stroke-linecap="round"/>',
  dolphin: '<path d="M6 40q10-20 34-18l8-8 2 8q8 4 10 12l-8-2q-12 14-28 10l-6 8-2-8q-6-2-10-2z" fill="#4f86b8" ' + O + '/><circle cx="44" cy="28" r="1.6" fill="#1a1a1a"/><path d="M14 40q12 4 30-4" stroke="#cfe6f6" stroke-width="2" fill="none"/>',
  rose: '<circle cx="32" cy="30" r="16" fill="#e8655a" ' + O + '/><path d="M32 18q8 4 6 12q-6 8-12 2q-2-8 6-14zM20 30q6 8 12 8M44 30q-6 8-12 8" fill="none" stroke="#a8342a" stroke-width="2"/><path d="M32 46v12M32 52q-8-2-10-8M32 54q8-2 10-8" fill="none" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/>',
  grapes: '<path d="M32 6q4 4 0 8" fill="none" stroke="#4f7a2a" stroke-width="3"/><path d="M34 10q10-6 18 2q-10 2-18-2z" fill="#7aa54a" ' + o + '/><g fill="#7a3fb0" ' + o + '><circle cx="24" cy="20" r="6"/><circle cx="36" cy="20" r="6"/><circle cx="30" cy="30" r="6"/><circle cx="18" cy="30" r="6"/><circle cx="42" cy="30" r="6"/><circle cx="24" cy="40" r="6"/><circle cx="36" cy="40" r="6"/><circle cx="30" cy="50" r="6"/></g>',
  bean: '<ellipse cx="32" cy="32" rx="22" ry="16" fill="#e8d4a8" ' + O + '/><ellipse cx="32" cy="32" rx="14" ry="9" fill="#fffaf0" ' + o + '/><circle cx="32" cy="32" r="3" fill="#4a2e14"/>',
  tholos: '<path d="M8 24q24-20 48 0z" fill="#c8553b" ' + O + '/><rect x="8" y="24" width="48" height="5" fill="#f6e6c4" ' + O + '/><g fill="#fffaf0" ' + o + '><rect x="12" y="29" width="5" height="20"/><rect x="22" y="29" width="5" height="20"/><rect x="32" y="29" width="5" height="20"/><rect x="42" y="29" width="5" height="20"/><rect x="50" y="29" width="4" height="20"/></g><rect x="6" y="49" width="52" height="6" fill="#f6e6c4" ' + O + '/>',
  chair: '<path d="M10 22h44" stroke="#c8902e" stroke-width="5" stroke-linecap="round"/><path d="M14 24q18 18 36 34M50 24Q32 42 14 58" fill="none" stroke="#c8902e" stroke-width="4" stroke-linecap="round"/><path d="M10 22q-2-6 4-8M54 22q2-6-4-8" fill="none" stroke="#8a6010" stroke-width="2.4"/>',
  fasces: '<path d="M26 14h12v42H26z" fill="#c8902e" ' + O + '/><path d="M29 14v42M32 14v42M35 14v42" stroke="#8a5a20" stroke-width="1.2"/><path d="M24 22h16M24 34h16M24 46h16" stroke="#b8352b" stroke-width="3"/><path d="M36 8h14q4 6 0 12H36z" fill="#cfd6de" ' + O + '/><path d="M36 6v18" stroke="#4a2e14" stroke-width="2"/>',
  vitis: '<path d="M18 56Q30 34 44 8" stroke="#7a4a22" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M26 42l-6-4M34 28l6 2M38 18l-6-4" stroke="#7a4a22" stroke-width="3" stroke-linecap="round"/><path d="M42 12q8-4 10 4q-8 2-10-4z" fill="#7aa54a" ' + o + '/>',
  pickaxe: '<path d="M8 20q24-16 48 0q-24-8-48 0z" fill="#aab3bd" ' + O + '/><path d="M32 12v46" stroke="#7a4a22" stroke-width="5" stroke-linecap="round"/>',
  tessera: '<rect x="12" y="14" width="40" height="36" rx="2" fill="#f6e6c4" ' + O + '/><path d="M18 24h28M18 32h20M18 40h24" stroke="#8a6a3a" stroke-width="2" stroke-linecap="round"/><path d="M12 14l6-6h40l-6 6M52 14l6-6v36l-6 6" fill="#e8d4a8" ' + O + '/>',
  camp: '<path d="M4 54h56" stroke="#7a4a22" stroke-width="2"/><path d="M8 54 20 30l12 24zM32 54l12-24 12 24z" fill="#e8d4a8" ' + O + '/><path d="M20 30v24M44 30v24" stroke="#8a6a3a" stroke-width="1.4"/><path d="M4 24h56M4 24v-8h8v8M20 24v-8h8v8M36 24v-8h8v8M52 24v-8h8v8" fill="#c8a070" stroke="#7a4a22" stroke-width="2"/>',
  sling: '<path d="M10 14q20 26 22 40q2-14 22-40" fill="none" stroke="#8a5a2a" stroke-width="2.6"/><ellipse cx="32" cy="50" rx="6" ry="4" fill="#c8a070" ' + o + '/><circle cx="32" cy="48" r="3" fill="#8a8a8a"/>',
  javelin: '<path d="M8 58 52 10" stroke="#8a5a2a" stroke-width="3" stroke-linecap="round"/><path d="M48 8l10-4-4 10z" fill="#aab3bd" ' + O + '/><path d="M20 44l6 6" stroke="#b8352b" stroke-width="3"/>',
  phalanx: '<g><circle cx="16" cy="38" r="13" fill="#e0a040" ' + O + '/><circle cx="32" cy="38" r="13" fill="#b8352b" ' + O + '/><circle cx="48" cy="38" r="13" fill="#e0a040" ' + O + '/></g><path d="M12 22 18 4M28 22l6-18M44 22l6-18" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round"/>',
  laurelstar: '<path d="M32 10l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#f2c14e" ' + O + '/><path d="M14 56q-8-10-4-24M50 56q8-10 4-24" fill="none" stroke="#5a7a2a" stroke-width="2.4"/><g fill="#7aa54a"><ellipse cx="9" cy="42" rx="4" ry="2" transform="rotate(-60 9 42)"/><ellipse cx="11" cy="50" rx="4" ry="2" transform="rotate(-30 11 50)"/><ellipse cx="55" cy="42" rx="4" ry="2" transform="rotate(60 55 42)"/><ellipse cx="53" cy="50" rx="4" ry="2" transform="rotate(30 53 50)"/></g>',
  desk: '<rect x="6" y="30" width="52" height="6" fill="#b07a42" ' + O + '/><path d="M10 36v20M54 36v20" stroke="#6b4422" stroke-width="4" stroke-linecap="round"/><path d="M14 30V12h22v18" fill="#f6e6c4" ' + O + '/><path d="M18 18h14M18 23h10" stroke="#8a6a3a" stroke-width="1.6"/><path d="M42 30l4-14 6 2-4 12" fill="#c8902e" ' + o + '/>',
  question: '<circle cx="32" cy="32" r="24" fill="#f2c14e" ' + O + '/><text x="32" y="44" font-size="34" font-weight="700" text-anchor="middle" fill="#8a2a1a" font-family="Georgia,serif">?</text>',
  thunder: '<path d="M36 4 14 36h14l-6 24 26-34H34z" fill="#ffd23f" ' + O + '/>',
  key: '<circle cx="18" cy="22" r="10" fill="none" stroke="#c8902e" stroke-width="5"/><path d="M26 28l28 22M44 42l6-6M50 46l6-6" stroke="#c8902e" stroke-width="5" stroke-linecap="round"/>'
};
var GOLD = '#f2c14e', GOLDD = '#a8741a';
/* ---------------------------------------------------------------------
   1b. PEOPLE. Every person on both sites is dressed as a Roman or a Greek:
   tunics, togas, stolas, chitons, cloaks and armour (never modern clothes).
   Anyone moving faces the way they are going (they all face right; flip a
   figure with fig({ dir: -1 }) if one ever has to go left).
   fig() draws one person; the scenes below use it for the vocabulary
   pictures (intro, oppugno, paro, porto...) and the game pieces.
   --------------------------------------------------------------------- */
var SKIN = '#e8b48a', SKIN2 = '#c98e62', HAIRC = '#5a3a1e', SAND = '#7a4a22';
function fig(c) {
  /* c: pose ('stand' | 'walk' | 'run' | 'carry'), x, y (feet), s (size), dir (1 right, -1 left),
     dress ('tunic' | 'long' | 'toga' | 'cloak'), cloth, trim, belt, skin, hair ('short' | 'long' | 'bun' | 'none'), hc,
     beard, bulla, head (extra drawn over the head), back (drawn behind), front (drawn in front, e.g. what is held), drape */
  c = c || {};
  var pose = c.pose || 'stand', sk = c.skin || SKIN, hc = c.hc || HAIRC, cl = c.cloth || '#c8693a';
  var x = c.x == null ? 32 : c.x, y = c.y == null ? 60 : c.y, s = c.s || 1, d = c.dir || 1;
  var L = 'stroke="' + sk + '" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var Ls = 'stroke="' + SAND + '" stroke-width="3" stroke-linecap="round"';
  var long = c.dress === 'long' || c.dress === 'toga';
  var out = c.back || '';
  if (pose === 'stand') {
    var hem = long ? 56 : 44;
    if (!long) out += '<path d="M28.5 44v12M35.5 44v12" ' + L + '/><path d="M26.5 55l3 1.6M33.5 55l3 1.6" stroke="' + SAND + '" stroke-width="1.2"/>';
    out += '<path d="M25.5 58.5h5M33.5 58.5h5" ' + Ls + '/>';
    if (c.hold !== 'both') out += '<path d="M23.5 25.5 20.5 41" ' + L + '/>';
    if (!c.hold) out += '<path d="M40.5 25.5 43.5 41" ' + L + '/>';
    out += '<path d="M23 21.5q9-3.5 18 0l5 8.5-4 2.4-1.6-2.4 ' + (long ? '3.6 26.5H19l3.6-26.5' : '2.6 14.5H21l2.6-14.5') + '-1.6 2.4-4-2.4z" fill="' + cl + '" ' + O + '/>';
    if (c.trim) out += '<path d="M' + (long ? '20 ' + (hem - 1.5) + 'h24' : '22 ' + (hem - 1.5) + 'h20') + '" stroke="' + c.trim + '" stroke-width="2"/>';
    if (c.dress === 'toga') out += '<path d="M24 22.5q10 10 17 33" fill="none" stroke="#e2d6bc" stroke-width="5"/><path d="M24 22.5q10 10 17 33" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".5"/><path d="M27 40q4 8 5 15M22.5 46q1 5 1 9" stroke="#4a2e14" stroke-width=".8" opacity=".45" fill="none"/>';
    else if (c.drape) out += '<path d="M23 23q8 8 19 6" fill="none" stroke="' + c.drape + '" stroke-width="5" stroke-linecap="round"/>';
    else out += '<path d="M23.4 32h17.2" stroke="' + (c.belt || SAND) + '" stroke-width="2"/>';
    if (c.bulla) out += '<path d="M29 23q3 3 6 0" fill="none" stroke="' + GOLDD + '" stroke-width="1"/><circle cx="32" cy="27" r="2.4" fill="' + GOLD + '" stroke="' + GOLDD + '" stroke-width="1"/>';
    out += figHead(32, 13, sk, hc, c, 0);
  } else {
    /* side view, facing right */
    var run = pose === 'run', carry = pose === 'carry';
    var lean = run ? 14 : carry ? 4 : 3;
    var legs = run
      ? '<path d="M30 42 22 49l-7-1" ' + L + '/><path d="M33 42l9 3-1 10" ' + L + '/><path d="M12 46.5l3 3.5" ' + Ls + '/><path d="M40 56.5h5" ' + Ls + '/>'
      : '<path d="M30 42l-5 15" ' + L + '/><path d="M34 42l5 15" ' + L + '/><path d="M23 58.5h5M37.5 58.5h5" ' + Ls + '/><path d="M24.5 53l3 1.5M37 53l3 1.5" stroke="' + SAND + '" stroke-width="1.1"/>';
    if (long) legs = '<path d="M22.5 58.5h5M37.5 58.5h5" ' + Ls + '/>';
    out += legs;
    var body = '<g transform="rotate(' + lean + ' 32 42)">';
    var backArm = carry ? '<path d="M30 24l-5 4-2-9" ' + L + '/>' : run ? '<path d="M30 24l-7 6 -3 -4" ' + L + '/>' : '<path d="M30 24l-4 13" ' + L + '/>';
    var frontArm = carry ? '<path d="M33 24l7 4 1-10" ' + L + '/>' : run ? '<path d="M33 24l8 4 4-7" ' + L + '/>' : (c.hold ? '' : '<path d="M33 24l5 12" ' + L + '/>');
    body += backArm;
    body += '<path d="M27 21.5q5-2.5 10 0l1.5 4 ' + (long ? '3.5 30.5H22.5l3-30.5' : '1.5 17H25.5l1.5-17') + 'z" fill="' + cl + '" ' + O + '/>';
    if (c.trim) body += '<path d="M' + (long ? '23 54.5h19' : '26 41h13') + '" stroke="' + c.trim + '" stroke-width="2"/>';
    if (c.dress === 'toga') body += '<path d="M28 22q8 12 12 32" fill="none" stroke="#e2d6bc" stroke-width="4"/>';
    else body += '<path d="M26.6 32.5h11.4" stroke="' + (c.belt || SAND) + '" stroke-width="2"/>';
    if (c.cape) body += '<path d="M27 22q-6 10-9 20l6 1q2-12 5-19z" fill="' + c.cape + '" ' + o + '/>';
    body += frontArm + figHead(33, 13, sk, hc, c, 1) + (c.front || '') + '</g>';
    out += body;
  }
  if (pose === 'stand' && c.front) out += c.front;
  var t = '';
  if (x !== 32 || y !== 60 || s !== 1 || d !== 1) t = ' transform="translate(' + x + ' ' + y + ') scale(' + (s * d) + ' ' + s + ') translate(-32 -60)"';
  return '<g' + t + '>' + out + '</g>';
}
function figHead(cx, cy, sk, hc, c, side) {
  var h = '', st = c.hair || 'short';
  if (st === 'long') h += '<path d="M' + (cx - 8) + ' ' + (cy) + 'q-1 10 3 12h10q4-2 3-12" fill="' + hc + '"/>';
  if (st === 'bun') h += side ? '<circle cx="' + (cx - 7) + '" cy="' + (cy - 3) + '" r="3.6" fill="' + hc + '" ' + o + '/>' : '<circle cx="' + cx + '" cy="' + (cy - 8.5) + '" r="3.4" fill="' + hc + '" ' + o + '/>';
  h += '<path d="M' + (cx - 1.5) + ' ' + (cy + 6) + 'h3v3h-3z" fill="' + sk + '"/>';
  h += '<circle cx="' + cx + '" cy="' + cy + '" r="7.5" fill="' + sk + '" ' + O + '/>';
  if (side) {
    h += '<circle cx="' + (cx + 3.4) + '" cy="' + (cy - .6) + '" r="1.1" fill="#2a1a10"/><path d="M' + (cx + 7.3) + ' ' + (cy + .5) + 'l1.6 1.8-1.5.6" fill="' + sk + '" stroke="#4a2e14" stroke-width="1"/><path d="M' + (cx + 2.5) + ' ' + (cy + 4) + 'q2 1 3.5 0" fill="none" stroke="#7a3a20" stroke-width="1"/>';
    if (st !== 'none') h += '<path d="M' + (cx - 7.6) + ' ' + (cy + 1) + 'q-1-9 7.6-9t7.4 6q-5-3-8-1-1 4-4 2-1 3-3 2z" fill="' + hc + '"/>';
  } else {
    h += '<circle cx="' + (cx - 2.6) + '" cy="' + cy + '" r="1.1" fill="#2a1a10"/><circle cx="' + (cx + 2.6) + '" cy="' + cy + '" r="1.1" fill="#2a1a10"/><path d="M' + (cx - 2) + ' ' + (cy + 3.4) + 'q2 1.6 4 0" fill="none" stroke="#7a3a20" stroke-width="1"/>';
    if (st !== 'none') h += '<path d="M' + (cx - 7.6) + ' ' + (cy + 1) + 'q0-9 7.6-9t7.6 9q-2-5-7.6-5.4-5.6.4-7.6 5.4z" fill="' + hc + '"/>';
  }
  if (c.beard) h += side
    ? '<path d="M' + (cx - 3) + ' ' + (cy + 3) + 'q2 6 6 5t5-6q-3 2-6 1z" fill="' + hc + '"/>'
    : '<path d="M' + (cx - 6.5) + ' ' + (cy + 2) + 'q1 7 6.5 7.5t6.5-7.5q-2 3-4 3-1-1.4-2.5-1.4t-2.5 1.4q-2 0-4-3z" fill="' + hc + '"/>';
  return h + (c.head || '');
}
/* bits worn or held */
function hatPetasus(cx, cy) { return '<path d="M' + (cx - 12) + ' ' + (cy - 3) + 'q12-4 24 0q-2 2-6 1.6-1-7-6-7t-6 7q-4 .4-6-1.6z" fill="#d8b46a" ' + o + '/>'; }
function diadem(cx, cy) { return '<path d="M' + (cx - 7) + ' ' + (cy - 5) + 'l2-5 3 3 2-5 2 5 3-3 2 5q-7-2-14 0z" fill="' + GOLD + '" stroke="' + GOLDD + '" stroke-width="1"/>'; }
function laurel(cx, cy) { return '<path d="M' + (cx - 7.5) + ' ' + (cy - 1) + 'q7.5-7 15 0" fill="none" stroke="#5f8a2e" stroke-width="2.4" stroke-dasharray="2.4 1.2"/>'; }
function veilHead(cx, cy, col) { return '<path d="M' + (cx - 9) + ' ' + (cy + 12) + 'q-3-21 9-21t9 21l-3 0q1-15-6-15t-6 15z" fill="' + col + '" ' + o + '/>'; }
function hood(cx, cy, col) { return '<path d="M' + (cx - 9) + ' ' + (cy + 8) + 'q-2-18 9-18t9 18q-3-2-3-8-1-5-6-5t-6 5q0 6-3 8z" fill="' + col + '" ' + o + '/>'; }
function romanHelm(cx, cy) { return '<path d="M' + (cx - 8) + ' ' + (cy - 1) + 'q0-9 8-9t8 9h-2.5v6h-2v-6h-7v6h-2v-6z" fill="#cfd6de" stroke="#6c7480" stroke-width="1.2"/><path d="M' + (cx - 3.5) + ' ' + (cy - 9) + 'q3.5-6 7 0" fill="none" stroke="#c8352b" stroke-width="3" stroke-linecap="round"/>'; }
function greekHelm(cx, cy) { return '<path d="M' + (cx - 8) + ' ' + (cy + 4) + 'q-1-14 8-14t8 14h-3v-5h-10v5z" fill="#d9a441" stroke="#7a5410" stroke-width="1.2"/><path d="M' + (cx - 8) + ' ' + (cy - 9) + 'q8-7 16 0q-8-3-16 0z" fill="#b8352b" stroke="#7a1a12" stroke-width="1"/>'; }
var SCUTUM_S = '<rect x="38" y="22" width="10" height="17" rx="2" fill="#b8352b" ' + o + '/><circle cx="43" cy="30.5" r="1.8" fill="' + GOLD + '"/>';
var GLADIUS_S = '<path d="M38 26l13-9" stroke="#dfe4ea" stroke-width="2.4" stroke-linecap="round"/><path d="M37 24.5l3 3.5" stroke="' + GOLDD + '" stroke-width="2"/>';
var people = {
  /* the Year 5 people words */
  vir: fig({ cloth: '#c8693a' }),
  femina: fig({ dress: 'long', cloth: '#3f8f8a', trim: GOLD, hair: 'bun', drape: '#e8c8d8' }),
  puella: fig({ dress: 'long', cloth: '#e8d4f0', hair: 'long', hc: '#8a5a2a', y: 60, s: .82, drape: '#c86a8a' }),
  puer: fig({ cloth: '#fbf6ea', trim: '#7a3fb0', bulla: true, hc: '#3a2414', s: .82 }),
  regina: fig({ dress: 'long', cloth: '#7a3fb0', trim: GOLD, hair: 'bun', head: diadem(32, 13), drape: GOLD, hold: 1, front: '<path d="M43 20v30" stroke="' + GOLDD + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="43" cy="19" r="2.6" fill="' + GOLD + '" stroke="' + GOLDD + '"/><path d="M40.5 25.5 43 33" ' + 'stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/>' }),
  agricola: fig({ cloth: '#9a6a3a', belt: '#5a3a1e', hc: '#5a3a1e', beard: true, head: hatPetasus(32, 9), hold: 1, front: '<path d="M47 8v50" stroke="#8a5a2a" stroke-width="2.6" stroke-linecap="round"/><path d="M41 10h12M43 10v-3M47 10v-3M51 10v-3" stroke="#7a828a" stroke-width="2" stroke-linecap="round"/><path d="M40.5 25.5 46 31" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/>' }),
  magister: fig({ dress: 'toga', cloth: '#f6f0e2', hc: '#8a8a8a', beard: true, hold: 1, front: '<path d="M40.5 25.5 44 33" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><rect x="42" y="30" width="7" height="11" rx="1" fill="#f4e2b8" ' + o + '/><path d="M42 31h7M42 40h7" stroke="#a0703a" stroke-width="2"/>' }),
  filia: fig({ dress: 'toga', cloth: '#f6f0e2', x: 24, y: 60, s: .95, hc: '#3a2414', hold: 1, front: '<path d="M40.5 25.5 45 38" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/>' }) +
    fig({ dress: 'long', cloth: '#f2c4d4', hair: 'long', hc: '#5a3a1e', x: 45, y: 60, s: .62, hold: 'both', drape: '#c86a8a', back: '<path d="M23.5 25.5 17 31" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/>' }),
  nautafig: fig({ cloth: '#2f6fb0', head: '<path d="M25 8l7-10 7 10z" fill="#a8743e" ' + o + '/>' })
};
/* moving people (side view, facing right) */
people.walker = fig({ pose: 'walk', cloth: '#c8693a' });
people.runner2 = fig({ pose: 'run', cloth: '#fbf6ea', trim: '#b8352b' }) + '<path d="M2 26h9M0 33h9M3 40h7" stroke="#e8c070" stroke-width="2" stroke-linecap="round"/>';
people.stander = fig({ dress: 'toga', cloth: '#f6f0e2' });
ART.vir = people.vir; ART.femina = people.femina; ART.puella = people.puella; ART.puer = people.puer; ART.regina = people.regina;
ART.agricola = people.agricola; ART.magister = people.magister; ART.filia = people.filia;
ART.ambulo = people.walker + '<path d="M4 58.5h56" stroke="#b08a5a" stroke-width="1.6" stroke-dasharray="4 3"/>';
ART.festino = people.runner2;
ART.sto = people.stander;
/* replace the old stick figures */
ART.runner = fig({ pose: 'run', cloth: '#fbf6ea', trim: '#2f6fb0', head: '<path d="M26 9q7-4 14 0" fill="none" stroke="#2f6fb0" stroke-width="2"/>' }) + '<path d="M2 26h9M0 33h9M3 40h7" stroke="#e8c070" stroke-width="2" stroke-linecap="round"/>';
ART.athlete = fig({ pose: 'walk', cloth: '#fbf6ea', head: laurel(33, 13), hold: 1, front: '<path d="M33 24l7 2" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><path d="M28 34 58 4" stroke="#8a5a2a" stroke-width="2.2" stroke-linecap="round"/><path d="M55 3l5-2-2 5z" fill="#aab3bd"/>' }) + '<path d="M4 58.5h56" stroke="#4a2e14" stroke-width="2"/>';
/* the four verbs that needed clearer pictures */
ART.intro =
  /* a house door, open, with a person stepping in through it */
  '<path d="M34 60V18q0-12 13-12t13 12v42z" fill="#e8d4a8" ' + O + '/><path d="M38 60V20q0-9 9-9t9 9v40z" fill="#3a2a20"/>' +
  '<path d="M56 20 62 16v44l-6 -2z" fill="#a0703a" ' + o + '/><circle cx="59.5" cy="38" r="1" fill="' + GOLD + '"/>' +
  fig({ pose: 'walk', cloth: '#c8693a', x: 36, y: 60, s: .85 }) +
  '<path d="M4 50h12" stroke="#3f8f46" stroke-width="3" stroke-linecap="round"/><path d="M14 45l5 5-5 5" fill="none" stroke="#3f8f46" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
ART.oppugno =
  /* a legionary charging at a town wall with sword and shield */
  '<path d="M46 60V22h4v-5h4v5h3v-5h4v5h3v38z" fill="#d8c9a8" ' + O + '/><path d="M46 32h18M46 42h18M46 52h18M52 22v10M58 32v10M52 42v10M58 52v8" stroke="#a68a5a" stroke-width="1"/>' +
  '<path d="M57 13l-2-7 4 2 2-5 1 6" fill="#ff8a2f" stroke="#c8352b" stroke-width="1"/>' +
  fig({ pose: 'run', cloth: '#b8352b', head: romanHelm(33, 13), x: 24, y: 60, s: .92, front: SCUTUM_S + GLADIUS_S }) +
  '<path d="M2 24h7M1 31h7M3 38h6" stroke="#e8c070" stroke-width="2" stroke-linecap="round"/>';
ART.paro =
  /* getting dinner ready: a cook stirring a bowl, with bread, grapes and wine set out */
  fig({ cloth: '#3f8f46', hair: 'bun', hc: '#5a3a1e', hold: 'both', x: 32, y: 60, s: .95, drape: '#fbf6ea',
    front: '<path d="M23.5 25.5 27 35M40.5 25.5 36 35" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/>' }) + '<path d="M37 36l5-6" stroke="#8a5a2a" stroke-width="2.2" stroke-linecap="round"/>' +
  '<path d="M22 32q0 8 10 8t10-8z" fill="#c8693a" ' + O + '/><path d="M22 32h20" stroke="#4a2e14" stroke-width="2"/>' +
  '<path d="M18 30q2-4 0-7M46 30q2-4 0-7" fill="none" stroke="#b8b0a4" stroke-width="1.6" stroke-linecap="round"/>' +
  '<rect x="2" y="41" width="60" height="6" rx="1.5" fill="#b07a42" ' + O + '/><path d="M8 47v12M56 47v12" stroke="#6b4422" stroke-width="4" stroke-linecap="round"/>' +
  '<ellipse cx="11" cy="37.5" rx="7" ry="4" fill="#d9a05a" ' + o + '/><path d="M8 36l1.5 2M11 35.5l1.5 2M14 36l1 2" stroke="#8a5a2a" stroke-width="1"/>' +
  '<g fill="#7a3fb0" ' + o + '><circle cx="50" cy="38" r="2.2"/><circle cx="54" cy="38" r="2.2"/><circle cx="52" cy="35" r="2.2"/><circle cx="52" cy="41" r="2"/></g>' +
  '<path d="M58 41q-3-4-1-9l1-4h3l1 4q2 5-1 9z" fill="#c8693a" ' + o + '/>';
ART.porto =
  /* carrying a heavy amphora on the shoulder */
  fig({ pose: 'carry', cloth: '#6a8a3a', hc: '#3a2414', x: 32, y: 60,
    back: '<g transform="rotate(-28 27 17)"><path d="M10 17q0-8 15-8t17 8q-3 8-17 8t-15-8z" fill="#c8693a" ' + O + '/><path d="M42 14h5v6h-5z" fill="#c8693a" ' + o + '/><path d="M47 13v8" stroke="#4a2e14" stroke-width="2.4"/><path d="M37 11q4-4 6 2M37 23q4 4 6-2" fill="none" stroke="#4a2e14" stroke-width="1.6"/><path d="M10 17l-5-2v4z" fill="#c8693a" ' + o + '/><path d="M18 11v12" stroke="#2a1e18" stroke-width="1.6"/></g>' }) +
  '<path d="M48 30q2 3 0 4q-2-1 0-4zM52 36q2 3 0 4q-2-1 0-4z" fill="#7fc0e8"/><path d="M4 58.5h56" stroke="#b08a5a" stroke-width="1.6" stroke-dasharray="4 3"/>';
ART.vito =
  /* stepping round a snake in the road */
  '<path d="M4 58.5h56" stroke="#b08a5a" stroke-width="1.6"/><path d="M16 58q4-6 10-2t10 0q3-3 6-1" fill="none" stroke="#5f8a2e" stroke-width="3.4" stroke-linecap="round"/><circle cx="43" cy="54.5" r="2.4" fill="#5f8a2e"/><path d="M45 55l3 1" stroke="#b8352b" stroke-width="1"/>' +
  '<path d="M6 50q24-34 50-6" fill="none" stroke="#3f8f46" stroke-width="2.4" stroke-dasharray="3.5 3" stroke-linecap="round"/><path d="M52 40l5 5-6 2" fill="none" stroke="#3f8f46" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
  fig({ pose: 'walk', cloth: '#c8693a', x: 32, y: 36, s: .62 });
ART.nauta = people.nautafig;
/* people for the game pieces */
ART.thief = fig({ pose: 'walk', dress: 'tunic', cloth: '#4a4038', hc: '#2a1e18', head: hood(33, 13, '#3a3028'), front: '<path d="M36 26q8 2 10 10q-6 4-12 0z" fill="#a0703a" ' + o + '/><path d="M38 28q4 0 6 4" stroke="' + GOLD + '" stroke-width="1.4" fill="none"/>' });
ART.sneak = fig({ pose: 'walk', cloth: '#3a3e4a', hc: '#2a1e18', head: hood(33, 13, '#2a2e38') });
ART.miles = fig({ cloth: '#b8352b', head: romanHelm(32, 13), hold: 1, front: '<rect x="38" y="25" width="11" height="20" rx="2.4" fill="#b8352b" ' + O + '/><circle cx="43.5" cy="35" r="2.2" fill="' + GOLD + '" stroke="' + GOLDD + '"/><path d="M18 6v50" stroke="#8a5a2a" stroke-width="2"/><path d="M16 8l2-6 2 6z" fill="#aab3bd" ' + o + '/>' });
ART.guard = fig({ cloth: '#c8782a', trim: '#2a1e18', head: greekHelm(32, 13), hold: 1, front: '<circle cx="43" cy="34" r="8" fill="#d9a441" ' + O + '/><circle cx="43" cy="34" r="3" fill="#b8352b"/><path d="M19 4v52" stroke="#8a5a2a" stroke-width="2"/><path d="M17 7l2-6 2 6z" fill="#aab3bd" ' + o + '/>' });
ART.hero = fig({ cloth: '#fbf6ea', trim: '#2f6fb0', cape: '#b8352b', hc: '#8a5a2a', hold: 1, back: '<path d="M23 22q-6 16-4 30l8-6z" fill="#b8352b" ' + o + '/>', front: '<path d="M40.5 25.5 44 34" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><path d="M44 33l5-14" stroke="#dfe4ea" stroke-width="2.6" stroke-linecap="round"/><path d="M42 33.5l4 1.5" stroke="' + GOLDD + '" stroke-width="2"/>' });
ART.heroine = fig({ dress: 'long', cloth: '#f6efe0', trim: '#b8352b', hair: 'long', hc: '#8a5a2a', drape: '#b8352b', hold: 1, front: '<path d="M40.5 25.5 44 33" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><circle cx="46" cy="36" r="4.4" fill="#d83a3a" ' + o + '/><path d="M44 37q3 4 8 14" fill="none" stroke="#d83a3a" stroke-width="1.4"/>' });
ART.sibyl = fig({ dress: 'long', cloth: '#5a4a6a', trim: GOLD, hair: 'long', hc: '#d8d4cc', head: veilHead(32, 13, '#3a2e48'), hold: 1, front: '<path d="M40.5 25.5 45 31" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><g fill="#6f9a3a" ' + o + '><ellipse cx="48" cy="28" rx="2" ry="3.6" transform="rotate(30 48 28)"/><ellipse cx="51" cy="31" rx="2" ry="3.6" transform="rotate(70 51 31)"/></g>' });
ART.pythia = fig({ dress: 'long', cloth: '#fbf6ea', trim: '#c8902e', hair: 'long', hc: '#3a2414', head: veilHead(32, 13, '#f6efe0') + laurel(32, 13), hold: 1, front: '<path d="M40.5 25.5 45 30" stroke="' + SKIN + '" stroke-width="4.4" stroke-linecap="round"/><path d="M45 31l6-8" stroke="#5f8a2e" stroke-width="2"/><g fill="#6f9a3a"><ellipse cx="50" cy="24" rx="1.6" ry="3" transform="rotate(30 50 24)"/><ellipse cx="47" cy="27" rx="1.6" ry="3" transform="rotate(-30 47 27)"/></g>' });
ART.leaper = '<path d="M6 54q2-14 16-16h22q10 0 14 8l4-2-2 8h-4l-2 10h-4l-2-8H24l-2 8h-4l-2-8q-6 0-10 0z" fill="#8a5a3a" ' + O + '/><path d="M54 40q4-8 2-12M58 44q6-4 4-10" fill="none" stroke="#e8dcc0" stroke-width="2.4" stroke-linecap="round"/>' +
  '<g transform="rotate(180 32 22)">' + fig({ pose: 'stand', cloth: '#d9a441', trim: '#2f6fb0', x: 32, y: 36, s: .55, hair: 'long', hc: '#2a1e18' }) + '</g>';
ART.legionarywalk = fig({ pose: 'walk', cloth: '#b8352b', head: romanHelm(33, 13), front: SCUTUM_S });

function art(name, extra) {
  var a = ART[name]; if (!a) return '';
  return '<svg viewBox="0 0 64 64" class="ek-art' + (extra ? ' ' + extra : '') + '" aria-hidden="true" focusable="false">' + a + '</svg>';
}
function g(name, x, y, s, rot) {
  /* place a drawing inside a bigger picture: x, y = centre, s = size */
  var a = ART[name]; if (!a) return '';
  var k = (s || 64) / 64;
  return '<g transform="translate(' + (x - 32 * k) + ' ' + (y - 32 * k) + ') scale(' + k + ')' + (rot ? ' rotate(' + rot + ' 32 32)' : '') + '">' + a + '</g>';
}

/* =====================================================================
   2. GAME TILES: a little scene (300 x 110) at the top of each tile.
   ===================================================================== */
var uid = 0;
var BACK = {
  day: function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs><rect width="300" height="110" fill="url(#' + id + ')"/>' + g('cloud', 40, 26, 34) + g('cloud', 250, 20, 26) + '<path d="M0 86q60-22 130-6t170-8v38H0z" fill="#a8d97f"/><path d="M0 98q90-14 170 0t130-4v16H0z" fill="#7fc35b"/>'; },
  meadow: function (id) { return BACK.day(id) + '<g fill="#e8655a"><circle cx="22" cy="100" r="2.4"/><circle cx="270" cy="96" r="2.4"/><circle cx="60" cy="104" r="2"/></g><g fill="#fff6a0"><circle cx="240" cy="104" r="2"/><circle cx="110" cy="102" r="2"/></g>'; },
  sea: function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".55" stop-color="#bfe6ff"/></linearGradient></defs><rect width="300" height="110" fill="url(#' + id + ')"/><circle cx="250" cy="40" r="14" fill="#ffd23f" opacity=".9"/><path d="M0 70h300v40H0z" fill="#3f8fc8"/><g class="ek-wave"><path d="M-20 74q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#9fd2f2" stroke-width="2"/><path d="M-10 90q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#7ab8e6" stroke-width="2"/></g>'; },
  night: function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a55"/><stop offset="1" stop-color="#4a3d6e"/></linearGradient></defs><rect width="300" height="110" fill="url(#' + id + ')"/><g fill="#fff6c0"><circle cx="30" cy="18" r="1.4"/><circle cx="80" cy="34" r="1"/><circle cx="130" cy="12" r="1.4"/><circle cx="200" cy="28" r="1.2"/><circle cx="270" cy="14" r="1.4"/><circle cx="240" cy="50" r="1"/><circle cx="60" cy="56" r="1"/></g>' + g('moon', 262, 30, 26) + '<path d="M0 94q150-14 300 0v16H0z" fill="#2c2a40"/>'; },
  sand: function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#fff1d0"/></linearGradient></defs><rect width="300" height="110" fill="url(#' + id + ')"/><circle cx="40" cy="30" r="14" fill="#ffd23f"/><path d="M0 84q80-16 150-4t150-6v36H0z" fill="#efcf8a"/><path d="M0 98q100-10 300 0v12H0z" fill="#e2b96c"/>'; },
  fresco: function (id) { return '<rect width="300" height="110" fill="#f4e4c4"/><rect width="300" height="110" fill="#b8352b" opacity=".0"/><path d="M0 0h300v12H0z" fill="#a8342a"/><path d="M0 12h300v3H0z" fill="#e0a93e"/><path d="M0 98h300v12H0z" fill="#a8342a"/><path d="M0 95h300v3H0z" fill="#e0a93e"/><path d="M14 22h272v66H14z" fill="none" stroke="#c9a46a" stroke-width="1.4"/>'; },
  pottery: function (id) { return '<rect width="300" height="110" fill="#e8935c"/><path d="M0 0h300v14H0zM0 96h300v14H0z" fill="#2a1a12"/><path d="M0 7h10v-4h6v8H6v-4M16 7h10v-4h6v8H22v-4" fill="none"/><g stroke="#e8935c" stroke-width="2" fill="none">' + (function () { var s = ''; for (var x = 0; x < 300; x += 16) s += '<path d="M' + x + ' 11V4h10v5h-5"/><path d="M' + x + ' 106v-7h10v5h-5"/>'; return s; })() + '</g>'; },
  stone: function (id) { return '<rect width="300" height="110" fill="#8a7a66"/><g stroke="#6e604f" stroke-width="1.4" fill="none"><path d="M0 28h300M0 56h300M0 84h300"/><path d="M40 0v28M110 0v28M180 0v28M250 0v28M75 28v28M145 28v28M215 28v28M285 28v28M40 56v28M110 56v28M180 56v28M250 56v28"/></g><rect width="300" height="110" fill="url(#' + id + ')"/><defs><radialGradient id="' + id + '" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#1a1208" stop-opacity=".45"/></radialGradient></defs>'; },
  cave: function (id) { return '<rect width="300" height="110" fill="#3a3a2e"/><path d="M0 0h300v40q-40-20-80 6t-70-10-80 14T0 30z" fill="#2a2820"/><path d="M0 110V80q60-14 120 0t180-6v36z" fill="#4a4636"/><rect width="300" height="110" fill="url(#' + id + ')"/><defs><radialGradient id="' + id + '" cx=".5" cy=".6" r=".55"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>'; },
  volcano: function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88a5a"/><stop offset="1" stop-color="#ffe0b0"/></linearGradient></defs><rect width="300" height="110" fill="url(#' + id + ')"/><path d="M150 110 200 30h30l60 80z" fill="#7a5a48"/><path d="M200 30q15 8 30 0l-4 12q-11 6-22 0z" fill="#e8552a"/><g class="ek-puff" fill="#b8aca0" opacity=".85"><circle cx="212" cy="20" r="10"/><circle cx="226" cy="12" r="12"/><circle cx="242" cy="6" r="10"/></g><path d="M0 92q80-10 150 0v18H0z" fill="#a8b46f"/>'; },
  temple: function (id) { return BACK.day(id) + '<g opacity=".35">' + g('temple', 250, 66, 60) + '</g>'; }
};
var TILES = {
  /* Latin */
  'picture-flashcards': ['fresco', [['cards', 120, 58, 64], ['horse', 196, 60, 52]]],
  'vocab-quiz': ['day', [['tablet', 130, 60, 62], ['thunder', 196, 50, 46]]],
  'verb-endings': ['fresco', [['anvil', 130, 64, 60], ['hammer', 190, 52, 52]]],
  'noun-endings': ['temple', [['people', 140, 62, 66]]],
  'memory-pairs': ['fresco', [['cards', 110, 58, 60], ['cards', 190, 58, 60, -14]]],
  'tug-of-war': ['meadow', [['rope', 150, 66, 100]]],
  'roman-roads': ['day', [['road', 150, 62, 84]]],
  'parse-first': ['fresco', [['scroll', 140, 58, 64], ['quill', 196, 56, 44]]],
  'dice': ['fresco', [['dice', 124, 60, 56], ['dice', 184, 62, 46, 18]]],
  'nonsense-words': ['fresco', [['question', 116, 58, 56], ['puzzle', 190, 60, 48, 14]]],
  'whack-a-mole': ['meadow', [['mole', 140, 72, 58], ['mallet', 196, 42, 44]]],
  'quinque': ['fresco', [['letters', 150, 56, 96]]],
  'derivatives': ['day', [['tree2', 150, 58, 76]]],
  'unseen': ['fresco', [['puzzle', 130, 58, 56], ['puzzle', 182, 60, 44, 20]]],
  'translation': ['fresco', [['tablet', 132, 58, 62], ['quill', 192, 56, 44]]],
  'daily': ['day', [['sun', 150, 52, 70]]],
  'battleships': ['sea', [['ship', 100, 58, 60], ['ship', 210, 62, 50]]],
  'trapdoor': ['stone', [['trapdoor', 150, 60, 72]]],
  'chariot-race': ['sand', [['chariot', 120, 62, 64], ['horse', 190, 62, 56]]],
  'ludi-romani': ['sand', [['chariot', 108, 62, 60], ['wreath', 178, 54, 46], ['sword', 230, 60, 40]]],
  'olympia': ['day', [['runner', 112, 60, 62], ['wreath', 186, 54, 50]]],
  'oh-no': ['fresco', [['question', 150, 56, 64]]],
  'grave-robbers': ['sand', [['pyramid', 130, 56, 76], ['scarab', 206, 74, 36]]],
  'mystery-box': ['night', [['box', 140, 62, 68], ['star', 196, 40, 24]]],
  'lost-kit': ['day', [['helmet', 118, 60, 56], ['scutum', 168, 60, 50], ['magpie', 222, 48, 40]]],
  /* the solo versions of the class games use the same pictures */
  'oh-no-solo': ['fresco', [['question', 150, 56, 64]]],
  'mystery-box-solo': ['night', [['box', 140, 62, 68], ['star', 196, 40, 24]]],
  'lost-kit-solo': ['day', [['helmet', 118, 60, 56], ['scutum', 168, 60, 50], ['magpie', 222, 48, 40]]],
  'gladiator': ['sand', [['scutum', 112, 62, 54], ['helmet', 168, 60, 52], ['sword', 222, 58, 46]]],
  'quiz-board': ['fresco', [['tessera', 128, 58, 62], ['question', 192, 58, 42]]],
  'pinge-age': ['fresco', [['quill', 128, 58, 58], ['people', 192, 60, 52]]],
  'honeycomb': ['meadow', [['hex', 140, 58, 66], ['bee', 204, 44, 34]]],
  'auction': ['fresco', [['coins', 128, 60, 60], ['hammergavel', 190, 58, 52]]],
  'magister': ['fresco', [['desk', 150, 58, 70]]],
  'starters': ['day', [['tablet', 120, 60, 60], ['sun', 190, 50, 46]]],
  'hannibal': ['day', [['mountain', 96, 62, 66], ['helmet', 160, 62, 50], ['sword', 214, 58, 44]]],
  'verba-confusa': ['fresco', [['scroll', 130, 58, 60], ['question', 192, 58, 44]]],
  'word-ladder': ['day', [['wall', 128, 64, 66], ['helmet', 196, 52, 44]]],
  'crossword': ['fresco', [['tessera', 128, 58, 62], ['quill', 194, 56, 44]]],
  'word-search': ['fresco', [['letters', 128, 56, 78], ['magnifier', 204, 62, 44]]],
  'anseres': ['night', [['mountain', 120, 62, 66], ['bird', 196, 52, 44]]],
  'seirenes': ['sea', [['ship', 118, 60, 60], ['lyre', 200, 56, 44]]],
  'speed-sort': ['fresco', [['letters', 128, 52, 70], ['box', 204, 68, 46]]],
  'roman-market': ['day', [['merchant', 104, 62, 58], ['amphora', 168, 68, 46], ['coins', 222, 74, 38]]],
  'myth-path': ['fresco', [['scroll', 118, 58, 58], ['pegasus', 196, 56, 54]]],
  'inscriptions': ['stone', [['tablet', 130, 58, 62], ['magnifier', 198, 60, 46]]],
  'effuge-pompeii': ['volcano', [['amphora', 90, 66, 50], ['house', 140, 66, 56]]],
  'effuge-labyrinth': ['stone', [['labyrinth', 128, 56, 64], ['bull', 196, 58, 50]]],
  'effuge-colosseum': ['sand', [['gate', 122, 60, 62], ['lion', 190, 66, 48]]],
  'effuge-sibyl': ['cave', [['leaf', 120, 56, 50], ['lamp', 180, 64, 50]]],
  'effuge-saturn': ['night', [['temple', 128, 62, 66], ['coins', 196, 72, 40]]],
  'effuge-odysseus': ['sea', [['ship', 150, 56, 66]]],
  'effuge-forum': ['temple', [['magnifier', 128, 58, 58], ['column', 184, 60, 52]]],
  /* Greek (the same folder names as Latin share a picture above) */
  'alphabet': ['pottery', [['alpha', 150, 56, 66]]],
  'transliteration': ['pottery', [['alpha', 128, 56, 60], ['quill', 190, 56, 44]]],
  'pente-grammata': ['pottery', [['alpha', 150, 56, 64]]],
  'labyrinth': ['stone', [['labyrinth', 128, 56, 64], ['bull', 196, 58, 50]]],
  'pandoras-jar': ['night', [['jar', 140, 62, 70], ['star', 200, 38, 22]]],
  'pandoras-jar-solo': ['night', [['jar', 140, 62, 70], ['star', 200, 38, 22]]],
  'ekphyge-horse': ['sand', [['woodenhorse', 140, 62, 76]]],
  'persai': ['sea', [['trireme', 110, 60, 62], ['aspis', 196, 62, 50]]],
  'ekphyge-thermopylae': ['day', [['mountain', 100, 62, 66], ['aspis', 176, 64, 52]]],
  'ekphyge-delphi': ['day', [['temple', 120, 64, 60], ['tripod', 190, 62, 48]]],
  'ekphyge-knossos': ['stone', [['labyrinth', 128, 56, 64], ['bull', 196, 58, 50]]],
  'ekphyge-marathon': ['day', [['runner', 150, 60, 66]]]
};
var GREEK_SWAP = { 'lost-kit-solo': [['greekhelm', 118, 60, 56], ['aspis', 168, 62, 50], ['magpie', 222, 48, 40]], 'word-search': [['alpha', 128, 56, 70], ['magnifier', 204, 62, 44]], 'word-ladder': [['wall', 128, 64, 66], ['greekhelm', 196, 52, 44]], 'lost-kit': [['greekhelm', 118, 60, 56], ['aspis', 168, 62, 50], ['magpie', 222, 48, 40]], 'gladiator': [['aspis', 112, 62, 54], ['greekhelm', 168, 60, 52], ['spear', 222, 58, 46]], 'battleships': [['trireme', 100, 60, 64], ['trireme', 210, 62, 52]], 'auction': [['amphora', 128, 60, 56], ['coins', 190, 62, 46]], 'quinque': null, 'noun-endings': null, 'chariot-race': [['chariot', 120, 62, 64], ['horse', 190, 62, 56]], 'effuge-odysseus': [['trireme', 150, 58, 76]] };
function tileArt(href) {
  var key = String(href || '').replace(/\?.*$/, '').replace(/\/$/, '').split('/').pop();
  var t = TILES[key]; if (!t) return '';
  var items = (GREEK && GREEK_SWAP[key]) ? GREEK_SWAP[key] : t[1];
  var back = t[0];
  if (GREEK && (back === 'fresco' || back === 'temple' && key === 'noun-endings')) back = 'pottery';
  var id = 'ekt' + (++uid);
  return '<svg class="ek-tileart" viewBox="0 0 300 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + BACK[back](id) +
    items.map(function (it) { return '<g class="ek-ti">' + g(it[0], it[1], it[2], it[3] * 1.18, it[4]) + '</g>'; }).join('') + '</svg>';
}

/* =====================================================================
   3. PICTURES FOR CONCRETE NOUNS. Words are matched without macrons,
   accents or breathings, so ἵππος, ιππος and equus all work.
   ===================================================================== */
var WORDPIC = {
  /* Latin */
  gladius: 'sword', hasta: 'spear', telum: 'spear', scutum: 'scutum', galea: 'helmet', arma: 'sword', sagitta: 'arrow', arcus: 'bow',
  equus: 'horse', villa: 'house', domus: 'house', templum: 'temple', mensa: 'table', aqua: 'water', insula: 'island', via: 'road', iter: 'road',
  liber: 'book', epistula: 'letter', fabula: 'scroll', tabula: 'tablet', navis: 'ship', unda: 'wave', mare: 'wave', sol: 'sun', luna: 'moon', stella: 'star',
  silva: 'tree', arbor: 'tree', ager: 'field', murus: 'wall', oppidum: 'town', urbs: 'town', porta: 'gate', donum: 'gift', praemium: 'gift',
  vinum: 'amphora', cibus: 'bread', panis: 'bread', cena: 'bowl', pecunia: 'coins', aurum: 'gold', hortus: 'flower', flos: 'flower', ventus: 'wind',
  caelum: 'cloud', tempestas: 'thunder', rex: 'crown', regina: 'regina', corona: 'wreath', leo: 'lion', taurus: 'bull', canis: 'dog', avis: 'bird',
  ignis: 'fire', lux: 'lamp', mons: 'mountain', flumen: 'river', nox: 'moon', dies: 'sun', castra: 'camp', signum: 'standard', aquila: 'eagle',
  bestia: 'lion', animal: 'dog', hora: 'hourglass', tempus: 'hourglass', templa: 'temple', clipeus: 'aspis', terra: 'mountain', 'liber_book': 'book',
  /* people (drawn in tunics, togas and stolas) and the Year 5 action verbs */
  femina: 'femina', mulier: 'femina', matrona: 'femina', puella: 'puella', puer: 'puer', vir: 'vir', homo: 'vir', agricola: 'agricola',
  magister: 'magister', filia: 'filia', nauta: 'nauta', miles: 'miles', dominus: 'magister', domina: 'femina',
  ambulo: 'ambulo', festino: 'festino', curro: 'festino', sto: 'sto', intro: 'intro', oppugno: 'oppugno', paro: 'paro', porto: 'porto', vito: 'vito',
  /* Greek (written without accents and breathings) */
  'ιππος': 'horse', 'οικια': 'house', 'θαλασσα': 'wave', 'επιστολη': 'letter', 'αγρος': 'field', 'οδος': 'road', 'ποταμος': 'river',
  'χρυσος': 'gold', 'δενδρον': 'tree', 'δωρον': 'gift', 'αθλον': 'wreath', 'οπλα': 'aspis', 'πλοιον': 'ship', 'ναυς': 'trireme', 'ηλιος': 'sun',
  'βιβλος': 'book', 'νησος': 'island', 'στρατοπεδον': 'camp', 'νυξ': 'moon', 'ημερα': 'sun', 'υδωρ': 'water', 'χρηματα': 'coins', 'πολις': 'town',
  'ζωον': 'dog', 'βασιλευς': 'crown', 'ασπις': 'aspis', 'ξιφος': 'sword', 'δορυ': 'spear', 'τοξον': 'bow', 'λεων': 'lion', 'κυων': 'dog', 'ταυρος': 'bull',
  'ορνις': 'bird', 'πυρ': 'fire', 'ορος': 'mountain', 'τειχος': 'wall', 'πυλη': 'gate', 'ιερον': 'temple', 'στεφανος': 'wreath', 'οινος': 'amphora',
  'αρτος': 'bread', 'σιτος': 'bread', 'γη': 'mountain', 'ανεμος': 'wind', 'σεληνη': 'moon', 'αστηρ': 'star', 'γλαυξ': 'owl', 'λυρα': 'lyre',
  'γυνη': 'femina', 'κορη': 'puella', 'παις': 'puer', 'ανηρ': 'vir', 'ανθρωπος': 'vir', 'ναυτης': 'nauta', 'στρατιωτης': 'guard', 'οπλιτης': 'guard',
  'γεωργος': 'agricola', 'διδασκαλος': 'magister', 'θυγατηρ': 'filia', 'βασιλεια': 'regina'
};
function plain(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^a-zα-ω ]/g, '').trim();
}
var WP = {}; Object.keys(WORDPIC).forEach(function (k) { WP[plain(k)] = WORDPIC[k]; });
function picName(word) {
  var w = plain(word).split(/\s+/)[0];
  if (!w) return '';
  return WP[w] || '';
}
function pic(word, cls) { var n = picName(word); return n ? art(n, 'ek-wordpic' + (cls ? ' ' + cls : '')) : ''; }

/* =====================================================================
   4. BADGE ARTWORK
   Ranks: an insignia on a shield (army) or a purple roundel (civic).
   Standards (Latin): a legion's vexillum under the eagle, with its number.
   Cities (Greek): a silver coin with the city's emblem.
   ===================================================================== */
var RANK_ART = GREEK
  ? ['sling', 'aspis', 'spear', 'greekhelm', 'phalanx', 'people', 'sword', 'javelin', 'horse', 'laurelstar', 'bean', 'tholos', 'wreath', 'scroll']
  : ['sword', 'scutum', 'pickaxe', 'tessera', 'standard', 'spear', 'vitis', 'eagle', 'camp', 'helmet', 'laurelstar', 'coins', 'temple', 'chair', 'fasces', 'scroll'];
function rankArt(i, kind, earned) {
  var civic = kind === 'civic';
  var m = RANK_ART[i] || 'star';
  var pips = civic ? 0 : Math.min(4, Math.floor(i / 3) + 1);
  var frame = civic
    ? '<circle cx="32" cy="32" r="29" fill="#6a2f9a" stroke="#f2c14e" stroke-width="3"/><circle cx="32" cy="32" r="24" fill="#f7ecd8"/>'
    : (GREEK ? '<circle cx="32" cy="32" r="29" fill="#b8352b" stroke="#f2c14e" stroke-width="3"/><circle cx="32" cy="32" r="24" fill="#f7ecd8"/>'
             : '<path d="M8 6h48v26q0 18-24 29Q8 50 8 32z" fill="#b8352b" stroke="#f2c14e" stroke-width="3"/><path d="M13 11h38v21q0 14-19 23-19-9-19-23z" fill="#f7ecd8"/>');
  var p = '';
  for (var k = 0; k < pips; k++) p += '<circle cx="' + (32 - (pips - 1) * 4 + k * 8) + '" cy="' + (GREEK ? 58 : 54) + '" r="2.6" fill="#f2c14e" stroke="#7a4a10" stroke-width="1"/>';
  return '<svg viewBox="0 0 64 64" class="ek-badge' + (earned ? '' : ' ek-unearned') + '" aria-hidden="true" focusable="false">' + frame + g(m, 32, GREEK || civic ? 32 : 30, 36) + p + '</svg>';
}
var CITY_ART = { 'Ἀθῆναι': 'owl', 'Σπάρτη': 'aspis', 'Κόρινθος': 'pegasus', 'Θῆβαι': 'aspis', 'Ἄργος': 'dog', 'Δελφοί': 'tripod', 'Ὀλυμπία': 'wreath', 'Μυκῆναι': 'lion',
  'Κνωσός': 'labyrinth', 'Μίλητος': 'lion', 'Ἔφεσος': 'bee', 'Σάμος': 'bull', 'Χίος': 'amphora', 'Λέσβος': 'lyre', 'Ῥόδος': 'rose', 'Συρακοῦσαι': 'dolphin', 'Μέγαρα': 'column',
  'Αἴγινα': 'turtle', 'Ἐρέτρια': 'bull', 'Χαλκίς': 'eagle', 'Πλαταιαί': 'aspis', 'Μαραθών': 'runner', 'Σαλαμίς': 'trireme', 'Ἐλευσίς': 'field', 'Δῆλος': 'lyre', 'Νάξος': 'grapes',
  'Ἰθάκη': 'ship', 'Τροία': 'woodenhorse', 'Βυζάντιον': 'bull', 'Πέλλα': 'horse', 'Ἐπίδαυρος': 'tree', 'Πύλος': 'ship', 'Κυρήνη': 'flower', 'Μασσαλία': 'lion', 'Τάρας': 'dolphin',
  'Ἀκράγας': 'eagle', 'Ἀλεξάνδρεια': 'pyramid' };
var CLOTH = ['#b8352b', '#2f6fb0', '#3f8f46', '#8a3fa0', '#c8782a', '#1f6f6a'];
function stdArt(b, earned, idx) {
  var name = (b && (b.short || b.name)) || '';
  if (GREEK) {
    var m = CITY_ART[name] || 'owl';
    return '<svg viewBox="0 0 64 64" class="ek-badge' + (earned ? '' : ' ek-unearned') + '" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="29" fill="#d8dde2" stroke="#8a939d" stroke-width="2.5"/><circle cx="32" cy="32" r="24" fill="#eef1f4" stroke="#b5bcc4" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      g(m, 32, 30, 34) + '<text x="32" y="57" font-size="8" text-anchor="middle" fill="#4a5560" font-family="Georgia,serif">' + esc(name.slice(0, 3).toUpperCase()) + '</text></svg>';
  }
  var num = name.replace(/^Legio\s+/, '').split(' ')[0];
  var c = CLOTH[(idx || 0) % CLOTH.length];
  return '<svg viewBox="0 0 64 64" class="ek-badge' + (earned ? '' : ' ek-unearned') + '" aria-hidden="true" focusable="false"><path d="M32 18v44" stroke="#7a4a22" stroke-width="3"/>' + g('eagle', 32, 12, 26) +
    '<path d="M16 24h32" stroke="#7a4a22" stroke-width="2.4"/><rect x="17" y="25" width="30" height="22" fill="' + c + '" stroke="#f2c14e" stroke-width="1.6"/><path d="M17 47l3.75 5 3.75-5 3.75 5 3.75-5 3.75 5 3.75-5 3.75 5 3.75-5" fill="' + c + '" stroke="#f2c14e" stroke-width="1.4"/>' +
    '<text x="32" y="41" font-size="' + (num.length > 4 ? 8 : 11) + '" font-weight="700" text-anchor="middle" fill="#fff6c0" font-family="Georgia,serif">' + esc(num) + '</text></svg>';
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

/* =====================================================================
   5. THE MAP. Latin: the Roman Empire, with a light at each legion's
   fortress. Greek: the Aegean, with a light at each city.
   Coastlines are simplified by hand from longitude and latitude.
   ===================================================================== */
var SEAS = {
  atlantic: [[-14, 20], [-14, 60], [8, 60], [8.2, 57], [8.6, 55.5], [8.5, 53.6], [5, 53.3], [4, 51.9], [2.5, 51.1], [1.6, 50.1], [0, 49.4], [-1.5, 48.7], [-4.7, 48.4], [-4.5, 47.8], [-2, 47], [-1.2, 46], [-1.8, 43.4], [-8, 43.7], [-9.3, 43], [-8.8, 41], [-9.5, 38.8], [-8.9, 37], [-7.4, 37.2], [-6.3, 36.5], [-5.6, 36], [-5.9, 35.8], [-6.9, 34], [-9.6, 30.4], [-13, 27], [-16, 20]],
  baltic: [[10.5, 60], [10.6, 57.7], [10.5, 55], [12, 54.3], [14, 54], [18, 54.8], [21, 55], [21, 57], [24, 59], [30, 60]],
  med: [[-5.4, 36.1], [-4.4, 36.7], [-2, 36.8], [-0.5, 38.2], [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 41.9], [3.1, 43], [4.5, 43.4], [6, 43.1], [7.5, 43.8], [8.8, 44.4], [10.2, 43.9], [10.5, 42.9], [11.1, 42.4], [12.3, 41.7], [13.6, 41.2], [15.7, 40], [15.6, 38.3], [16.1, 37.9], [16.6, 38.4], [17.1, 39], [16.5, 39.7], [17.2, 40.5], [18.5, 40.1], [17, 41.1], [16, 41.9], [14.2, 42.5], [13.6, 43.6], [12.3, 44.5], [12.3, 45.4], [13.7, 45.7], [13.6, 45], [14.5, 45.2], [15.9, 43.6], [17.6, 42.9], [19.4, 41.8], [19.5, 40.5], [20, 39.6], [20.7, 39.0], [21.1, 38.4], [21.5, 38.35], [22.0, 38.38], [22.5, 38.3], [22.95, 38.12], [22.9, 38.02], [22.5, 38.08], [22.1, 38.22], [21.75, 38.3], [21.35, 38.15], [21.1, 37.85], [21.65, 37.4], [21.7, 36.85], [22.0, 37.0], [22.15, 36.9], [22.4, 36.42], [22.55, 36.8], [22.8, 36.6], [23.15, 36.45], [22.95, 36.95], [22.75, 37.45], [22.85, 37.58], [23.2, 37.42], [23.48, 37.38], [23.15, 37.62], [23.05, 37.92], [23.4, 38.02], [23.7, 37.93], [24.0, 37.65], [24.08, 38.1], [23.65, 38.42], [23.1, 38.75], [22.85, 38.9], [22.95, 39.3], [23.3, 39.15], [23.25, 39.45], [22.75, 39.95], [22.6, 40.5], [23.0, 40.35], [23.4, 39.95], [23.7, 40.2], [24.4, 40.9], [26, 40.8], [26.2, 40.3], [26.4, 40.0], [26.8, 39.4], [26.8, 38.4], [27.2, 37.9], [27.3, 37], [28.2, 36.7], [29.6, 36.2], [30.6, 36.8], [32.6, 36.1], [34.1, 36.3], [35.9, 36.8], [36.2, 36.6], [35.8, 35.8], [35.9, 35], [35.5, 34], [35, 33], [34.5, 31.6], [33.6, 31.1], [32.3, 31.3], [30.3, 31.5], [29, 30.9], [25.2, 31.6], [23.1, 32.6], [21.5, 32.9], [20.1, 32.2], [19.9, 31], [19, 30.3], [17.5, 30.9], [15.4, 31.8], [15.2, 32.4], [13.1, 32.9], [11.1, 33.3], [10.1, 34.2], [11.1, 35.2], [10.5, 36.7], [11.1, 37.1], [10.1, 37.2], [8.6, 36.9], [5.3, 36.7], [3, 36.8], [0, 35.9], [-2.2, 35.1], [-5, 35.2], [-5.4, 35.9]],
  black: [[29.1, 41.2], [28, 41.6], [28, 43], [28.6, 44.3], [29.7, 45.2], [30.6, 46.5], [31.8, 46.6], [33.5, 46], [32.5, 45.4], [33.5, 44.5], [35, 44.8], [36.5, 45.2], [38, 46.8], [39, 47.2], [37.5, 44.7], [39, 44], [41.6, 41.6], [41.4, 41.3], [40, 41], [38.4, 40.9], [36, 41.7], [35, 42], [33.3, 42], [31.3, 41.2]],
  red: [[32.3, 29.9], [32.6, 29.9], [33.5, 28.2], [35.5, 24], [37, 21], [39.5, 21], [36.5, 25.5], [34.8, 28.2], [34.9, 29.5], [34.4, 28.1], [33.4, 28.6]]
};
var ISLES = [
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.3, 53.4], [-0.2, 54.1], [-1.6, 55.6], [-2, 56], [-2, 57.6], [-3.5, 58.6], [-5, 58.6], [-6.2, 57.5], [-5.6, 56.4], [-6.2, 55.7], [-4.9, 55], [-3.6, 54.8], [-3.2, 54.1], [-3, 53.4], [-4.6, 53.3], [-4.2, 52.2], [-5.2, 51.7], [-3.2, 51.4], [-4.5, 51.1]],
  [[-6, 52], [-6.1, 53.5], [-5.6, 54.6], [-6.2, 55.3], [-8.2, 55.2], [-10, 54.2], [-9.9, 53.4], [-10.4, 51.9], [-9.5, 51.5], [-8.2, 51.8]],
  [[12.4, 37.9], [13.4, 38.2], [15.6, 38.3], [15.1, 37.3], [15.1, 36.7], [14.4, 36.8], [12.4, 37.6]],
  [[8.4, 39], [9.6, 39.1], [9.8, 40.5], [9.3, 41.2], [8.2, 40.9], [8.4, 39.9]],
  [[8.6, 41.4], [9.2, 41.4], [9.5, 42.8], [9.3, 43], [8.6, 42.3]],
  [[23.5, 35.3], [24.3, 35.6], [26.3, 35.3], [26.1, 35], [24.7, 34.9], [23.6, 35.2]],
  [[32.3, 34.7], [33, 34.6], [34, 35], [34.6, 35.7], [33.5, 35.3], [32.9, 35.4], [32.3, 35.1]],
  [[23.0, 38.9], [23.6, 38.8], [24.6, 38.0], [24.3, 38.1], [23.2, 38.6]],
  [[27.7, 36.1], [28.2, 36.4], [27.9, 35.9]], [[26.0, 38.2], [26.2, 38.6], [25.9, 38.5]], [[26.2, 39.0], [26.6, 39.3], [26.1, 39.4], [25.9, 39.2]],
  [[26.6, 37.7], [27.1, 37.7], [26.8, 37.8]], [[25.3, 37.0], [25.6, 37.1], [25.5, 37.2]], [[20.6, 38.3], [20.8, 38.5], [20.6, 38.5]], [[23.4, 37.7], [23.5, 37.8], [23.4, 37.8]]
];
var PLACES = GREEK ? {
  'Ἀθῆναι': [23.73, 37.98], 'Σπάρτη': [22.43, 37.07], 'Κόρινθος': [22.88, 37.9], 'Θῆβαι': [23.32, 38.32], 'Ἄργος': [22.72, 37.63], 'Δελφοί': [22.5, 38.48], 'Ὀλυμπία': [21.63, 37.64], 'Μυκῆναι': [22.76, 37.73],
  'Κνωσός': [25.16, 35.3], 'Μίλητος': [27.28, 37.53], 'Ἔφεσος': [27.34, 37.94], 'Σάμος': [26.94, 37.69], 'Χίος': [26.13, 38.37], 'Λέσβος': [26.3, 39.2], 'Ῥόδος': [28.22, 36.43], 'Συρακοῦσαι': [15.29, 37.07],
  'Μέγαρα': [23.35, 38.0], 'Αἴγινα': [23.43, 37.75], 'Ἐρέτρια': [23.79, 38.4], 'Χαλκίς': [23.6, 38.46], 'Πλαταιαί': [23.27, 38.22], 'Μαραθών': [23.97, 38.15], 'Σαλαμίς': [23.48, 37.96], 'Ἐλευσίς': [23.54, 38.04],
  'Δῆλος': [25.27, 37.4], 'Νάξος': [25.38, 37.1], 'Ἰθάκη': [20.7, 38.4], 'Τροία': [26.24, 39.96], 'Βυζάντιον': [28.98, 41.01], 'Πέλλα': [22.52, 40.75], 'Ἐπίδαυρος': [23.08, 37.6], 'Πύλος': [21.67, 36.91],
  'Κυρήνη': [21.86, 32.82], 'Μασσαλία': [5.37, 43.3], 'Τάρας': [17.24, 40.47], 'Ἀκράγας': [13.58, 37.29], 'Ἀλεξάνδρεια': [29.92, 31.2]
} : {
  'II Augusta': [-2.97, 51.6], 'IX Hispana': [-1.08, 53.96], 'XX Valeria Victrix': [-2.89, 53.19], 'XIV Gemina': [16.9, 48.1], 'VI Victrix': [6.7, 51.2], 'I Germanica': [7.1, 50.7], 'I Italica': [25.4, 43.6], 'I Minervia': [7.3, 50.5],
  'I Adiutrix': [18.2, 47.75], 'I Parthica': [41.9, 36.3], 'II Adiutrix': [19.05, 47.55], 'II Italica': [14.47, 48.2], 'II Parthica': [12.65, 41.73], 'II Traiana Fortis': [29.9, 31.2], 'III Augusta': [6.26, 35.49], 'III Cyrenaica': [36.48, 32.52],
  'III Gallica': [36.4, 34.9], 'III Italica': [12.1, 49.0], 'III Parthica': [40.0, 36.85], 'IV Flavia Felix': [20.46, 44.82], 'IV Macedonica': [8.27, 50.0], 'IV Scythica': [37.88, 37.06], 'V Alaudae': [6.0, 51.9], 'V Macedonica': [28.2, 45.1],
  'VI Ferrata': [35.2, 32.58], 'VII Claudia': [21.2, 44.73], 'VII Gemina': [-5.57, 42.6], 'VIII Augusta': [7.75, 48.58], 'X Equestris': [2.3, 46.5], 'X Fretensis': [35.2, 31.78], 'X Gemina': [16.37, 48.2], 'XI Claudia': [27.27, 44.12],
  'XII Fulminata': [38.36, 38.35], 'XIII Gemina': [23.57, 46.07], 'XV Apollinaris': [39.65, 40.0], 'XV Primigenia': [6.9, 52.0], 'XVI Flavia Firma': [38.5, 37.5], 'XVI Gallica': [6.5, 50.9], 'XXI Rapax': [8.22, 47.48], 'XXII Deiotariana': [30.4, 31.0],
  'XXII Primigenia': [8.6, 49.8], 'XXX Ulpia Victrix': [6.45, 51.66], 'IV Italica': [33.0, 39.5], 'VI Hispana': [18.0, 46.0], 'I Macriana': [10.3, 36.85], 'XVII': [8.1, 52.4], 'XVIII': [8.4, 52.6], 'XIX': [7.8, 52.2]
};
var VIEW = GREEK ? { lon0: 19.2, lon1: 30.6, lat0: 41.7, lat1: 34.6 } : { lon0: -11, lon1: 43, lat0: 58.5, lat1: 28.5 };
var K = GREEK ? 50 : 12;
function px(p) { return [((p[0] - VIEW.lon0) * K * Math.cos((GREEK ? 38 : 44) * Math.PI / 180)).toFixed(1), ((VIEW.lat0 - p[1]) * K).toFixed(1)]; }
function path(pts) { return 'M' + pts.map(function (p) { return px(p).join(' '); }).join('L') + 'Z'; }
function mapSVG(won, labels) {
  /* won: { placeName: 'grammar point label' } */
  var W = +px([VIEW.lon1, 0])[0], H = +px([0, VIEW.lat1])[1];
  var s = '<svg class="ek-map" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (GREEK ? 'Map of the Greek world: a city lights up for each language point you master' : 'Map of the Roman Empire: a legion’s fortress lights up for each language point you master') + '">' +
    '<defs><radialGradient id="ek-glow"><stop offset="0" stop-color="#ffe27a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb13b" stop-opacity="0"/></radialGradient><pattern id="ek-waves" width="24" height="10" patternUnits="userSpaceOnUse"><path d="M0 6q6-5 12 0t12 0" fill="none" stroke="#9cc8e4" stroke-width="1"/></pattern></defs>' +
    '<rect width="' + W + '" height="' + H + '" fill="#e9d7ab"/>';
  Object.keys(SEAS).forEach(function (k) { s += '<path d="' + path(SEAS[k]) + '" fill="#a9d3ee"/><path d="' + path(SEAS[k]) + '" fill="url(#ek-waves)" stroke="#7aa9c8" stroke-width="' + (GREEK ? 1.2 : 1) + '"/>'; });
  ISLES.forEach(function (i) { s += '<path d="' + path(i) + '" fill="#e9d7ab" stroke="#7aa9c8" stroke-width="' + (GREEK ? 1.2 : 1) + '"/>'; });
  /* home: Rome or Athens */
  var home = GREEK ? [23.73, 37.98] : [12.48, 41.9];
  var hp = px(home);
  s += '<g transform="translate(' + hp[0] + ' ' + hp[1] + ')"><path d="M-7 3h14l-7-11z" fill="#b8352b" stroke="#4a2e14" stroke-width="1"/><text y="14" font-size="' + (GREEK ? 11 : 10) + '" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="700" fill="#5a2a10">' + (GREEK ? '' : 'ROMA') + '</text></g>';
  var r = GREEK ? 5 : 4;
  Object.keys(PLACES).forEach(function (name) {
    var p = PLACES[name], off = false;
    var q = [Math.min(VIEW.lon1 - .25, Math.max(VIEW.lon0 + .25, p[0])), Math.min(VIEW.lat0 - .25, Math.max(VIEW.lat1 + .25, p[1]))];
    if (q[0] !== p[0] || q[1] !== p[1]) off = true;
    var xy = px(q), isWon = Object.prototype.hasOwnProperty.call(won, name);
    var title = (GREEK ? name : 'Legio ' + name) + (isWon ? ': won for ' + won[name] : ': not yet won') + (off ? ' (further away, off the edge of this map)' : '');
    s += '<g class="ek-place' + (isWon ? ' won' : '') + '" data-ff="' + esc(name) + '"' + (isWon ? ' data-ff-for="' + esc(won[name]) + '"' : '') + ' role="img" aria-label="' + esc(title) + '" transform="translate(' + xy[0] + ' ' + xy[1] + ')">' + (root.FactFiles || root.document.querySelector('script[src*="fact-files.js"]') ? '' : '<title>' + esc(title) + '</title>') +
      (isWon ? '<circle r="' + (r * 3.2) + '" fill="url(#ek-glow)" class="ek-lit"/><circle r="' + r + '" fill="#ffd23f" stroke="#8a5212" stroke-width="1.4"/>' : '<circle r="' + (r * .7) + '" fill="#fffaf0" stroke="#8a7a62" stroke-width="1"/>') +
      (off ? '<path d="' + (p[0] < VIEW.lon0 ? 'M-9 0l5-4v8z' : p[1] < VIEW.lat1 ? 'M0 9l-4-5h8z' : 'M9 0l-5-4v8z') + '" fill="#8a5212"/>' : '') +
      (isWon && labels !== false ? '<text y="' + (-r - 3) + '" font-size="' + (GREEK ? 11 : 9) + '" text-anchor="middle" font-family="Georgia,serif" fill="#4a2e14" stroke="#fffaf0" stroke-width="3" paint-order="stroke">' + esc(GREEK ? name : name.split(' ')[0]) + '</text>' : '') + '</g>';
  });
  return s + '</svg>';
}

/* =====================================================================
   6. PUPIL AVATARS. Pupils choose any avatar and a skin tone in
   "My Progress". The kit gets finer as their rank rises (5 stages):
   0 plain · 1 coloured trim · 2 cloak or jewellery · 3 crest, wreath or
   finer headdress · 4 gold, with a laurel frame.
   To add an avatar: add an entry to AVATARS and its parts to AV_PARTS.
   ===================================================================== */
var SKINS = ['#f6d2b0', '#e2ae84', '#b97c52', '#7a4a2e'];
var HAIR = ['#5a3418', '#3a2414', '#2a1a10', '#1e140c'];
var AVATARS = GREEK ? [
  { id: 'hoplite', name: 'Ὁπλίτης', en: 'hoplite', f: 0 },
  { id: 'spartan', name: 'Σπαρτιάτης', en: 'Spartan warrior', f: 0 },
  { id: 'athlete', name: 'Ὀλυμπιονίκης', en: 'Olympic athlete', f: 0 },
  { id: 'philosopher', name: 'Φιλόσοφος', en: 'philosopher', f: 0 },
  { id: 'sailor', name: 'Ναύτης', en: 'trireme sailor', f: 0 },
  { id: 'archer', name: 'Τοξότης', en: 'archer', f: 0 },
  { id: 'priestess-athena', name: 'Ἱέρεια', en: 'priestess of Athena', f: 1 },
  { id: 'spartan-girl', name: 'Σπαρτιᾶτις', en: 'Spartan athlete', f: 1 },
  { id: 'runner', name: 'Δρομάς', en: 'runner at the Heraia', f: 1 },
  { id: 'poet', name: 'Ποιήτρια', en: 'poet, like Sappho', f: 1 },
  { id: 'amazon', name: 'Ἀμαζών', en: 'Amazon', f: 1 }
] : [
  { id: 'legionary', name: 'Legionarius', en: 'legionary', f: 0 },
  { id: 'centurion', name: 'Centurio', en: 'centurion', f: 0 },
  { id: 'senator', name: 'Senator', en: 'senator', f: 0 },
  { id: 'gladiator', name: 'Gladiator', en: 'gladiator', f: 0 },
  { id: 'charioteer', name: 'Auriga', en: 'charioteer', f: 0 },
  { id: 'merchant', name: 'Mercator', en: 'merchant', f: 0 },
  { id: 'vestal', name: 'Virgo Vestalis', en: 'Vestal Virgin', f: 1 },
  { id: 'matrona', name: 'Domina', en: 'lady of the house', f: 1 },
  { id: 'priestess', name: 'Sacerdos', en: 'priestess', f: 1 },
  { id: 'mercatrix', name: 'Mercatrix', en: 'shopkeeper', f: 1 },
  { id: 'gladiatrix', name: 'Gladiatrix', en: 'gladiatrix', f: 1 },
  { id: 'amazon', name: 'Amazon', en: 'Amazon warrior', f: 1 }
];
GOLD = '#f2c14e'; GOLDD = '#a8741a';
function hairSVG(style, c) {
  switch (style) {
    case 'long': return { back: '<path d="M27 52q-2-32 23-32t23 32v24q-6 5-11 1V56H38v21q-5 4-11-1z" fill="' + c + '"/>', front: '<path d="M28 48q0-24 22-24t22 24q-8-12-22-14-14 2-22 14z" fill="' + c + '"/>' };
    case 'bun': return { back: '<circle cx="50" cy="24" r="9" fill="' + c + '"/>', front: '<path d="M28 50q-2-26 22-26t22 26q-4-10-11-12-5 6-11 0-6 6-11 0-7 2-11 12z" fill="' + c + '"/>' };
    case 'braid': return { back: '<path d="M68 46q10 14 4 34" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="5 2"/>', front: '<path d="M28 48q0-24 22-24t22 24q-6-10-22-12-16 2-22 12z" fill="' + c + '"/>' };
    case 'curly': return { back: '', front: '<g fill="' + c + '"><circle cx="32" cy="40" r="7"/><circle cx="38" cy="31" r="7"/><circle cx="47" cy="27" r="7"/><circle cx="56" cy="28" r="7"/><circle cx="64" cy="33" r="7"/><circle cx="69" cy="41" r="6"/></g>' };
    case 'none': return { back: '', front: '' };
    default: return { back: '', front: '<path d="M28 48q0-24 22-24t22 24q-4-10-10-12-6 4-12 2-6 2-12 0-6 2-10 10z" fill="' + c + '"/>' };
  }
}
function face(beard, hc) {
  return '<circle cx="42" cy="52" r="2.8" fill="#2a1a10"/><circle cx="58" cy="52" r="2.8" fill="#2a1a10"/><circle cx="43" cy="51" r=".9" fill="#fff"/><circle cx="59" cy="51" r=".9" fill="#fff"/>' +
    '<path d="M44 62q6 5 12 0" fill="none" stroke="#7a3a20" stroke-width="2" stroke-linecap="round"/><circle cx="37" cy="59" r="3.2" fill="#f08a7a" opacity=".35"/><circle cx="63" cy="59" r="3.2" fill="#f08a7a" opacity=".35"/>' +
    (beard ? '<path d="M30 56q2 20 20 22t20-22q-4 8-10 8-4-4-10-4t-10 4q-6 0-10-8z" fill="' + hc + '"/><path d="M45 64q5 3 10 0" fill="none" stroke="#7a3a20" stroke-width="2" stroke-linecap="round"/>' : '');
}
/* helmets and headdresses (drawn over the hair) */
function helmetRoman(t, crest) {
  var metal = t >= 4 ? GOLD : '#cfd6de', edge = t >= 4 ? GOLDD : '#6c7480';
  var s = '<path d="M27 50q0-28 23-28t23 28h-7q-2-17-16-17T34 50z" fill="' + metal + '" stroke="' + edge + '" stroke-width="1.6"/><path d="M28 50h8v18q-8-4-8-12zM72 50h-8v18q8-4 8-12z" fill="' + metal + '" stroke="' + edge + '" stroke-width="1.4"/>' +
    (t >= 1 ? '<path d="M30 40q20-10 40 0" fill="none" stroke="#c8902e" stroke-width="2.4"/>' : '');
  if (crest === 'side') s = '<path d="M20 28q30-16 60 0q-4 4-6 3-24-10-48 0-2 1-6-3z" fill="#c8352b" stroke="#7a1a12" stroke-width="1.4"/>' + s;
  else if (t >= 3) s = '<path d="M38 24q12-18 24 0" fill="none" stroke="#c8352b" stroke-width="8" stroke-linecap="round"/>' + s;
  return s;
}
function helmetGreek(t, crestColour) {
  var metal = t >= 4 ? GOLD : '#d9a441', edge = '#7a5410';
  return (t >= 2 ? '<path d="M28 22q22-20 44 0q-22-8-44 0z" fill="' + (crestColour || '#2f6fb0') + '" stroke="#1f3f70" stroke-width="1.2"/>' : '') +
    '<path d="M28 42q0-22 22-22t22 22v4H28z" fill="' + metal + '" stroke="' + edge + '" stroke-width="1.6"/><path d="M30 38h40" stroke="' + edge + '" stroke-width="1.4"/>' +
    (t >= 1 ? '<path d="M44 26l6-4 6 4" fill="none" stroke="#fff6c0" stroke-width="1.6"/>' : '');
}
function veil(colour, band) {
  return { back: '<path d="M22 84q-4-62 28-62t28 62z" fill="' + colour + '" stroke="#d6cdbc" stroke-width="1.2"/>', front: '<path d="M28 44q0-20 22-20t22 20q-8-8-22-8t-22 8z" fill="' + colour + '"/>' + (band ? '<path d="M29 40q21-9 42 0" fill="none" stroke="' + band + '" stroke-width="3"/>' : '') };
}
function wreathHead(gold) {
  var c = gold ? GOLD : '#6f9a3a', d = gold ? GOLDD : '#3f6a1a';
  var s = '<g fill="' + c + '" stroke="' + d + '" stroke-width=".8">';
  [[30, 42, -50], [33, 35, -35], [38, 30, -20], [44, 27, -8], [56, 27, 8], [62, 30, 20], [67, 35, 35], [70, 42, 50]].forEach(function (l) { s += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="4.5" ry="2.2" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>'; });
  return s + '</g>';
}
function capPhrygian(c) { return '<path d="M28 46q-2-24 20-26 16-2 22 10l4 10q-6-6-10-4 6 6 6 10z" fill="' + c + '" stroke="#4a2e14" stroke-width="1.4"/>'; }
function capPilos(c) { return '<path d="M30 42 50 14l20 28z" fill="' + c + '" stroke="#4a2e14" stroke-width="1.4"/><path d="M30 42h40" stroke="#4a2e14" stroke-width="2"/>'; }
function capRound(c) { return '<path d="M29 44q0-22 21-22t21 22z" fill="' + c + '" stroke="#4a2e14" stroke-width="1.4"/><path d="M29 44h42" stroke="#4a2e14" stroke-width="2.4"/>'; }
function headband(c) { return '<path d="M29 40q21-8 42 0" fill="none" stroke="' + c + '" stroke-width="3.4"/>'; }
function necklace(t) { return t >= 2 ? '<path d="M38 80q12 8 24 0" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-dasharray="1 3.2" stroke-linecap="round"/>' + (t >= 3 ? '<circle cx="50" cy="85" r="3" fill="#b8352b" stroke="' + GOLDD + '"/>' : '') : ''; }
function earrings(t) { return t >= 3 ? '<circle cx="28" cy="60" r="2.2" fill="' + GOLD + '"/><circle cx="72" cy="60" r="2.2" fill="' + GOLD + '"/>' : ''; }
var AV_PARTS = {
  /* each returns { cloth, trim, hair, beard, back, head, item, extra } for tier t */
  legionary: function (t) { return { cloth: '#b8352b', hair: 'short', cape: t >= 2 ? '#8a1c1c' : '', head: helmetRoman(t), item: t >= 2 ? 'scutum' : 'sword', armour: true }; },
  centurion: function (t) { return { cloth: '#b8352b', hair: 'short', cape: t >= 1 ? '#8a1c1c' : '', head: helmetRoman(t, 'side'), item: 'vitis', armour: true, phalerae: t >= 3 }; },
  senator: function (t) { return { cloth: '#fbf6ea', stripe: t >= 3 ? 9 : t >= 1 ? 4 : 0, hair: 'short', head: t >= 4 ? wreathHead(true) : t >= 3 ? wreathHead(false) : '', item: 'scroll', toga: true }; },
  gladiator: function (t) { return { cloth: '#c8902e', hair: 'curly', head: t >= 3 ? helmetRoman(t) : headband('#b8352b'), item: t >= 2 ? 'scutum' : 'sword', manica: true }; },
  charioteer: function (t) { return { cloth: ['#3f8f46', '#3f8f46', '#2f6fb0', '#b8352b', '#3f8f46'][t], hair: 'short', head: capRound('#8a5a2a'), item: t >= 3 ? 'chariot' : 'horse', straps: true, extra: t >= 4 ? wreathHead(true) : '' }; },
  merchant: function (t) { return { cloth: '#6a8a3a', hair: 'curly', beard: true, head: '', item: t >= 2 ? 'coins' : 'amphora', cape: t >= 3 ? '#7a3fb0' : '' }; },
  vestal: function (t) { var v = veil('#fffdf7', t >= 1 ? '#b8352b' : ''); return { cloth: '#fbf6ea', hair: 'none', back: v.back, head: v.front + (t >= 3 ? '<path d="M30 46q20 6 40 0" fill="none" stroke="#b8352b" stroke-width="2" stroke-dasharray="3 2"/>' : '') + (t >= 4 ? wreathHead(true) : ''), item: 'fire' }; },
  matrona: function (t) { return { cloth: ['#c86a8a', '#c86a8a', '#7a3fb0', '#2f6fb0', '#7a3fb0'][t], hair: 'bun', head: t >= 4 ? '<path d="M34 32q16-10 32 0l-4 4q-12-6-24 0z" fill="' + GOLD + '" stroke="' + GOLDD + '"/>' : '', item: t >= 2 ? 'key' : 'lamp', jewels: true, palla: t >= 1 ? '#e8d4f0' : '' }; },
  priestess: function (t) { var v = veil('#f6efe0', ''); return { cloth: '#fbf6ea', hair: 'long', back: v.back, head: v.front + (t >= 2 ? wreathHead(t >= 4) : ''), item: 'tripod', jewels: true }; },
  mercatrix: function (t) { return { cloth: '#c8782a', hair: 'bun', head: headband('#2f6fb0'), item: t >= 2 ? 'coins' : 'bread', jewels: true, palla: t >= 3 ? '#f2c14e' : '' }; },
  gladiatrix: function (t) { return { cloth: '#8a3fa0', hair: 'braid', head: headband(t >= 4 ? GOLD : '#b8352b') + (t >= 3 ? wreathHead(t >= 4) : ''), item: t >= 2 ? 'scutum' : 'sword', manica: true }; },
  amazon: function (t) { return { cloth: '#2f8a8a', zigzag: true, hair: 'long', head: capPhrygian(t >= 4 ? GOLD : '#c8352b'), item: t >= 2 ? 'bow' : 'arrow', cape: t >= 3 ? '#e0a040' : '' }; },
  /* Greek */
  hoplite: function (t) { return { cloth: '#b8352b', hair: 'short', head: helmetGreek(t, '#2f6fb0'), item: t >= 1 ? 'aspis' : 'spear', armour: 'linen', cape: t >= 3 ? '#2f6fb0' : '' }; },
  spartan: function (t) { return { cloth: '#b8352b', hair: 'long', beard: t >= 2, head: helmetGreek(t, '#b8352b'), item: 'aspis', cape: t >= 1 ? '#8a1c1c' : '', armour: 'bronze' }; },
  athlete: function (t) { return { cloth: '#fbf6ea', bare: true, hair: 'curly', head: t >= 2 ? wreathHead(t >= 4) : headband('#b8352b'), item: t >= 3 ? 'wreath' : 'javelin' }; },
  philosopher: function (t) { return { cloth: '#e8dcc0', hair: 'curly', beard: true, head: t >= 4 ? wreathHead(true) : '', item: t >= 2 ? 'book' : 'scroll', cape: t >= 1 ? '#7a6a52' : '' }; },
  sailor: function (t) { return { cloth: '#2f6fb0', hair: 'short', head: capPilos(t >= 4 ? GOLD : '#a8743e'), item: t >= 2 ? 'trireme' : 'wave' }; },
  archer: function (t) { return { cloth: '#c8782a', zigzag: true, hair: 'short', head: capPhrygian(t >= 4 ? GOLD : '#3f8f46'), item: t >= 1 ? 'bow' : 'arrow', cape: t >= 3 ? '#3f8f46' : '' }; },
  'priestess-athena': function (t) { var v = veil('#f6efe0', t >= 1 ? '#2f6fb0' : ''); return { cloth: '#fbf6ea', hair: 'long', back: v.back, head: v.front + (t >= 3 ? wreathHead(t >= 4) : ''), item: 'owl', jewels: true }; },
  'spartan-girl': function (t) { return { cloth: '#b8352b', hair: 'braid', head: t >= 3 ? wreathHead(t >= 4) : headband('#fbf6ea'), item: 'javelin', oneShoulder: true }; },
  runner: function (t) { return { cloth: '#fbf6ea', hair: 'long', head: t >= 3 ? wreathHead(t >= 4) : headband('#2f6fb0'), item: t >= 2 ? 'leaf' : 'runner', oneShoulder: true }; },
  poet: function (t) { return { cloth: ['#c86a8a', '#c86a8a', '#7a3fb0', '#2f6fb0', '#7a3fb0'][t], hair: 'long', head: headband(t >= 4 ? GOLD : '#f2c14e') + (t >= 2 ? '<g fill="#e8655a"><circle cx="34" cy="36" r="2.6"/><circle cx="40" cy="31" r="2.6"/></g>' : ''), item: 'lyre', jewels: true, palla: t >= 3 ? '#f2c14e' : '' }; }
};
function tierOf(i, n) { return Math.max(0, Math.min(4, Math.floor(i * 5 / (n || 14)))); }
function avatar(id, t, skin) {
  var fn = AV_PARTS[id] || AV_PARTS[AVATARS[0].id];
  t = Math.max(0, Math.min(4, t || 0)); skin = Math.max(0, Math.min(3, skin || 0));
  var p = fn(t), sk = SKINS[skin], hc = HAIR[skin];
  var h = hairSVG(p.hair, hc);
  var ring = ['#e8d4a8', '#d9944a', '#b9c2cc', GOLD, GOLD][t];
  var s = '<svg viewBox="0 0 100 110" class="ek-avatar" aria-hidden="true" focusable="false">' +
    '<circle cx="50" cy="55" r="48" fill="' + ['#f7ecd8', '#f7e4cc', '#eef3f8', '#fff3cc', '#fff0b8'][t] + '" stroke="' + ring + '" stroke-width="' + (t >= 3 ? 4 : 3) + '"/>' +
    (t >= 4 ? '<g opacity=".9">' + g('wreath', 50, 58, 104) + '</g>' : '') +
    '<clipPath id="ekav' + (++uid) + '"><circle cx="50" cy="55" r="46"/></clipPath><g clip-path="url(#ekav' + uid + ')">' +
    (p.cape ? '<path d="M10 110q2-34 40-34t40 34z" fill="' + p.cape + '"/>' : '') + (p.back || '') + h.back +
    /* body */
    '<path d="M16 112q0-32 34-32t34 32z" fill="' + (p.bare ? sk : p.cloth) + '" stroke="#4a2e14" stroke-width="1.4"/>' +
    (p.bare ? '<path d="M30 112q4-18 20-20t20 20" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".3"/>' : '') +
    (p.oneShoulder ? '<path d="M16 112q2-24 18-30l18 0q-20 10-20 30z" fill="' + sk + '" stroke="#4a2e14" stroke-width="1"/>' : '') +
    (p.armour === true ? '<path d="M24 96q26-10 52 0M22 104q28-10 56 0" fill="none" stroke="#9aa4ae" stroke-width="5"/><path d="M24 96q26-10 52 0M22 104q28-10 56 0" fill="none" stroke="#e0e5ea" stroke-width="2"/>' : '') +
    (p.armour === 'linen' ? '<path d="M26 112V92q24-8 48 0v20" fill="#f3ead2" stroke="#4a2e14" stroke-width="1.2"/>' : '') +
    (p.armour === 'bronze' ? '<path d="M26 112V92q24-8 48 0v20" fill="#d9a441" stroke="#7a5410" stroke-width="1.2"/><path d="M36 98q14 6 28 0" fill="none" stroke="#7a5410" stroke-width="1.4"/>' : '') +
    (p.toga ? '<path d="M24 86q30 6 46 26" fill="none" stroke="#e8dcc0" stroke-width="9"/>' + (p.stripe ? '<path d="M44 82v30" stroke="#7a3fb0" stroke-width="' + p.stripe + '"/>' : '') : '') +
    (p.palla ? '<path d="M18 104q20-24 64-6" fill="none" stroke="' + p.palla + '" stroke-width="8" stroke-linecap="round"/>' : '') +
    (p.zigzag ? '<path d="M24 100l6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5" fill="none" stroke="#f2c14e" stroke-width="2"/>' : '') +
    (p.manica ? '<path d="M16 112q2-20 12-26" fill="none" stroke="#cfd6de" stroke-width="9"/><path d="M14 108l10-4M18 100l10-4M22 93l8-4" stroke="#6c7480" stroke-width="1.4"/>' : '') +
    (p.straps ? '<path d="M30 90l40 18M70 90l-40 18" stroke="#6a3a14" stroke-width="3"/>' : '') +
    (p.phalerae ? '<g fill="' + GOLD + '" stroke="' + GOLDD + '"><circle cx="40" cy="100" r="4"/><circle cx="50" cy="102" r="4"/><circle cx="60" cy="100" r="4"/></g>' : '') +
    (t >= 1 && !p.toga && !p.bare ? '<path d="M38 81q12 6 24 0" fill="none" stroke="' + (t >= 3 ? GOLD : '#f7ecd8') + '" stroke-width="2.4"/>' : '') +
    /* neck and head */
    '<path d="M43 70h14v12q-7 4-14 0z" fill="' + sk + '"/>' +
    '<circle cx="50" cy="52" r="22" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.4"/>' +
    '<ellipse cx="28" cy="54" rx="3" ry="4.5" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.2"/><ellipse cx="72" cy="54" rx="3" ry="4.5" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.2"/>' +
    face(p.beard, hc) + h.front + (p.head || '') + (p.extra || '') +
    (p.jewels ? necklace(t) + earrings(t) : '') +
    '</g>' + g(p.item, 82, 86, 34) +
    (t >= 4 ? g('star', 18, 18, 18) : '') + '</svg>';
  return s;
}

/* =====================================================================
   6b. PORTRAITS of famous Romans and Greeks (used by famous.js).
   EK.bust(look) draws a head and shoulders, 100 x 110, in the same style
   as the avatars. look = {
     skin 0-3, hc (hair colour), hair 'short' | 'curly' | 'long' | 'bun' |
       'none' | 'bald' (a fringe round the sides) | 'wavy',
     beard 0 | 1 (short) | 2 (long, for philosophers and poets),
     old (lines on the face), f (a woman: earrings and necklace),
     dress 'toga' | 'senator' (toga with a broad purple stripe) |
       'triumph' (purple toga with gold) | 'armour' (Roman, with a
       general's red cloak) | 'hoplite' (Greek bronze cuirass) |
       'chiton' (Greek, with a himation over one shoulder) |
       'himation' (a philosopher's cloak only) | 'stola' (with a palla) |
       'peplos' | 'tunic' | 'royal' (purple, for kings and queens),
     cloth (main colour), drape (colour of the cloak or palla),
     head 'laurel' | 'gold' (gold wreath) | 'diadem' (the white ribbon
       of a Hellenistic king or queen) | 'helmR' | 'helmG' | 'veil' |
       'band' | 'pilos',
     item: a drawing from ART held in the corner (scroll, lyre, owl...)
   } */
var BUST_BG = { R: ['#fff3d6', '#e3c88e'], G: ['#e6f0fb', '#9fbfe3'] };
function bust(L, opts) {
  L = L || {}; opts = opts || {};
  var sk = SKINS[Math.max(0, Math.min(3, L.skin == null ? 1 : L.skin))];
  var hc = L.hc || HAIR[1];
  var hairStyle = L.hair === 'bald' || L.hair === 'wavy' ? 'none' : (L.hair || 'short');
  var h = hairSVG(hairStyle, hc);
  var bg = BUST_BG[GREEK ? 'G' : 'R'];
  var id = 'ekb' + (++uid);
  var cloth = L.cloth || '#fbf6ea', drape = L.drape || '', s = '';
  var veilP = L.head === 'veil' ? veil(L.drape || '#f6efe0', '') : null;
  s += '<svg viewBox="0 0 100 110" class="ek-bust" aria-hidden="true" focusable="false">' +
    '<circle cx="50" cy="55" r="48" fill="' + (opts.locked ? '#ece4d2' : bg[0]) + '" stroke="' + bg[1] + '" stroke-width="3"/>' +
    '<clipPath id="' + id + '"><circle cx="50" cy="55" r="46"/></clipPath><g clip-path="url(#' + id + ')">';
  if (opts.locked) {
    /* someone not yet collected: a shadow with a question mark */
    return s + '<path d="M16 112q0-32 34-32t34 32z" fill="#cfc4ac"/><path d="M43 70h14v12q-7 4-14 0z" fill="#cfc4ac"/><circle cx="50" cy="50" r="22" fill="#cfc4ac"/>' +
      '<text x="50" y="60" font-size="28" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#fffaf0">?</text></g></svg>';
  }
  if (L.dress === 'armour' || L.dress === 'hoplite' || L.dress === 'royal') s += '<path d="M10 112q2-34 40-34t40 34z" fill="' + (drape || '#b8352b') + '"/>';
  if (veilP) s += veilP.back;
  s += h.back;
  /* the body */
  var bodyFill = L.dress === 'himation' ? (L.drape || '#e8dcc0') : L.dress === 'triumph' ? '#6a2a7a' : cloth;
  s += '<path d="M16 112q0-32 34-32t34 32z" fill="' + bodyFill + '" stroke="#4a2e14" stroke-width="1.4"/>';
  switch (L.dress) {
    case 'toga': s += '<path d="M24 86q30 6 46 26" fill="none" stroke="#e8dcc0" stroke-width="9"/><path d="M22 92q28 4 44 20" fill="none" stroke="#e8dcc0" stroke-width="2"/>'; break;
    case 'senator': s += '<path d="M44 82v30" stroke="#7a3fb0" stroke-width="8"/><path d="M24 86q30 6 46 26" fill="none" stroke="#e8dcc0" stroke-width="9"/><path d="M24 86q30 6 46 26" fill="none" stroke="#7a3fb0" stroke-width="2" transform="translate(0 5)"/>'; break;
    case 'triumph': s += '<path d="M24 86q30 6 46 26" fill="none" stroke="#7a3a8a" stroke-width="10"/><g fill="' + GOLD + '"><circle cx="34" cy="98" r="1.8"/><circle cx="44" cy="104" r="1.8"/><circle cx="60" cy="96" r="1.8"/><circle cx="70" cy="104" r="1.8"/><circle cx="52" cy="90" r="1.8"/></g><path d="M24 86q30 6 46 26" fill="none" stroke="' + GOLD + '" stroke-width="1.6" stroke-dasharray="3 3"/>'; break;
    case 'armour': s += '<path d="M26 112V90q24-8 48 0v22" fill="#cfd6de" stroke="#6c7480" stroke-width="1.4"/><path d="M28 96q22-6 44 0M28 103q22-6 44 0" fill="none" stroke="#9aa4ae" stroke-width="2"/><path d="M50 84v28" stroke="#9aa4ae" stroke-width="1.4"/>' +
      '<path d="M16 100q8-18 22-20" fill="none" stroke="' + (drape || '#b8352b') + '" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="84" r="3.2" fill="' + GOLD + '" stroke="' + GOLDD + '"/>'; break;
    case 'hoplite': s += '<path d="M26 112V90q24-8 48 0v22" fill="#d9a441" stroke="#7a5410" stroke-width="1.4"/><path d="M34 96q16 8 32 0" fill="none" stroke="#7a5410" stroke-width="1.6"/><path d="M38 104q12 5 24 0" fill="none" stroke="#7a5410" stroke-width="1.2"/>'; break;
    case 'chiton': s += '<path d="M40 82q-2 14 10 18" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".4"/><path d="M18 110q8-26 22-30l34 32" fill="' + (drape || '#2f6fb0') + '" stroke="#4a2e14" stroke-width="1.2"/>'; break;
    case 'himation': s += '<path d="M60 82q10 4 20 28H64q-4-16-14-24z" fill="' + sk + '" stroke="#4a2e14" stroke-width="1"/><path d="M30 92q10 10 24 12" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".35"/>'; break;
    case 'stola': s += '<path d="M40 81q10 6 20 0" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".4"/><path d="M18 104q20-24 64-6" fill="none" stroke="' + (drape || '#e8d4f0') + '" stroke-width="9" stroke-linecap="round"/>'; break;
    case 'peplos': s += '<path d="M22 96h56" stroke="' + (drape || GOLD) + '" stroke-width="3"/><path d="M30 96v16M50 96v16M70 96v16" stroke="#4a2e14" stroke-width=".8" opacity=".3"/>'; break;
    case 'royal': s += '<path d="M30 86q20 10 40 0" fill="none" stroke="' + GOLD + '" stroke-width="3"/><path d="M26 100q24 8 48 0" fill="none" stroke="' + GOLD + '" stroke-width="2" stroke-dasharray="4 3"/>'; break;
    case 'tunic': s += '<path d="M40 81q10 6 20 0" fill="none" stroke="#4a2e14" stroke-width="1" opacity=".5"/>' + (drape ? '<path d="M16 100q8-18 22-20" fill="none" stroke="' + drape + '" stroke-width="8" stroke-linecap="round"/>' : ''); break;
  }
  /* neck and head */
  s += '<path d="M43 70h14v12q-7 4-14 0z" fill="' + sk + '"/>' +
    '<circle cx="50" cy="52" r="22" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.4"/>' +
    '<ellipse cx="28" cy="54" rx="3" ry="4.5" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.2"/><ellipse cx="72" cy="54" rx="3" ry="4.5" fill="' + sk + '" stroke="#4a2e14" stroke-width="1.2"/>';
  if (L.beard === 2) s += '<path d="M29 54q0 34 21 36t21-36q-4 10-10 10-4-4-11-4t-11 4q-6 0-10-10z" fill="' + hc + '"/><path d="M40 72q4 8 0 14M50 74v14M60 72q-4 8 0 14" fill="none" stroke="#4a2e14" stroke-width=".8" opacity=".35"/>';
  s += face(L.beard === 1, hc);
  if (L.beard === 2) s += '<path d="M45 64q5 3 10 0" fill="none" stroke="#7a3a20" stroke-width="2" stroke-linecap="round"/>';
  if (L.old) s += '<path d="M37 45q5-3 10 0M53 45q5-3 10 0M40 36q10-3 20 0" fill="none" stroke="#9a6a4a" stroke-width="1.1" opacity=".6"/>';
  if (L.hair === 'bald') s += '<path d="M28 56q-2-12 4-18M72 56q2-12-4-18" fill="none" stroke="' + hc + '" stroke-width="6" stroke-linecap="round"/>';
  if (L.hair === 'wavy') s += '<path d="M28 50q0-26 22-26t22 26q-3-8-8-10l-3 5-4-7-4 6-4-7-4 6-4-6-4 7q-5 2-9 12z" fill="' + hc + '"/><path d="M26 50q-2 10 2 16M74 50q2 10-2 16" fill="none" stroke="' + hc + '" stroke-width="5" stroke-linecap="round"/>';
  s += h.front;
  if (L.f) s += necklace(3) + earrings(3);
  switch (L.head) {
    case 'laurel': s += wreathHead(false); break;
    case 'gold': s += wreathHead(true); break;
    case 'diadem': s += '<path d="M29 40q21-8 42 0" fill="none" stroke="#fffdf7" stroke-width="3.6"/><path d="M29 40q21-8 42 0" fill="none" stroke="#c9bfa8" stroke-width=".8"/><path d="M71 40q6 6 4 16M71 40q8 4 10 12" fill="none" stroke="#fffdf7" stroke-width="2.4" stroke-linecap="round"/>'; break;
    case 'helmR': s += helmetRoman(3); break;
    case 'helmG': s += helmetGreek(3, L.crest || '#b8352b'); break;
    case 'veil': s += veilP.front; break;
    case 'band': s += headband(L.band || '#b8352b'); break;
    case 'pilos': s += capPilos('#a8743e'); break;
  }
  s += '</g>' + (L.item ? g(L.item, 84, 88, 30) : '') + '</svg>';
  return s;
}

/* =====================================================================
   7. THE GUIDE. Latin: Sphaerus (Σφαῖρος), the real paedagogus of the young Augustus. Cassius Dio
   (48.33) says that when he died in 40 BC, Augustus gave him a public funeral. He was a Greek paedagogus (the slave who walked
   Roman children to school and helped with their lessons).
   Greek: Glaux (γλαύξ), Athena's little owl.
   The faces are in groups so that flair.js can change the expression.
   ===================================================================== */
var SPHAERUS = '<svg viewBox="0 0 100 110" aria-hidden="true" focusable="false">' +
  '<path d="M16 112q0-32 34-32t34 32z" fill="#9a6a3a" stroke="#4a2e14" stroke-width="2"/><path d="M38 82q12 8 24 0" fill="none" stroke="#e0c08a" stroke-width="3"/><path d="M22 100q18-12 30-6" fill="none" stroke="#7a4f22" stroke-width="5" stroke-linecap="round"/>' +
  '<path d="M43 70h14v12q-7 4-14 0z" fill="#e8b48a"/><circle cx="50" cy="50" r="24" fill="#e8b48a" stroke="#4a2e14" stroke-width="2"/>' +
  '<path d="M26 50q-2-14 6-18M74 50q2-14-6-18" fill="none" stroke="#d8d4cc" stroke-width="7" stroke-linecap="round"/><path d="M30 60q2 18 20 20t20-20q-4 6-10 6-4-3-10-3t-10 3q-6 0-10-6z" fill="#d8d4cc" stroke="#9a948c" stroke-width="1"/>' +
  '<path d="M36 34q14-6 28 0" fill="none" stroke="#c89a70" stroke-width="1.4" opacity=".6"/>' +
  '<circle cx="36" cy="58" r="4" fill="#f08a7a" opacity=".35"/><circle cx="64" cy="58" r="4" fill="#f08a7a" opacity=".35"/>' +
  '<path d="M36 44l8-1M56 43l8 1" stroke="#9a948c" stroke-width="2.4" stroke-linecap="round"/>' +
  '<g class="face">' +
    '<g class="f-idle"><g class="blink"><circle cx="41" cy="51" r="3.2" fill="#2a1e18"/><circle cx="59" cy="51" r="3.2" fill="#2a1e18"/></g><path d="M44 66q6 3 12 0" fill="none" stroke="#6a3a20" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<g class="f-happy"><path d="M37 52q4-5 8 0M55 52q4-5 8 0" fill="none" stroke="#2a1e18" stroke-width="2.6" stroke-linecap="round"/><path d="M42 64q8 8 16 0z" fill="#7a2a20"/></g>' +
    '<g class="f-sad"><circle cx="41" cy="52" r="3" fill="#2a1e18"/><circle cx="59" cy="52" r="3" fill="#2a1e18"/><path d="M44 68q6-4 12 0" fill="none" stroke="#6a3a20" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<g class="f-cheer"><path d="M37 52q4-5 8 0M55 52q4-5 8 0" fill="none" stroke="#2a1e18" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="50" cy="66" rx="7" ry="5" fill="#7a2a20"/><path d="M8 40l6 4M10 28l7 6M92 40l-6 4M90 28l-7 6" stroke="#f2b53b" stroke-width="3" stroke-linecap="round"/></g>' +
  '</g>' +
  '<g transform="translate(62 78) rotate(-12)"><rect width="30" height="24" rx="2" fill="#a8743e" stroke="#4a2e14" stroke-width="1.6"/><rect x="3" y="3" width="24" height="18" fill="#3d3324"/><path d="M7 9h12M7 14h16" stroke="#e8c070" stroke-width="1.6" stroke-linecap="round"/></g>' +
  '</svg>';
var GLAUX = '<svg viewBox="0 0 100 110" aria-hidden="true" focusable="false">' +
  '<path d="M14 100h72" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/><path d="M70 96q14-4 20-14" fill="none" stroke="#6f8f3a" stroke-width="3"/><ellipse cx="84" cy="86" rx="6" ry="3" fill="#8aa55a" transform="rotate(-30 84 86)"/>' +
  '<path d="M22 60q0-40 28-40t28 40q0 36-28 38t-28-38z" fill="#b08a5a" stroke="#6a4a2a" stroke-width="2"/>' +
  '<path d="M36 74q14 10 28 0q-2 18-14 20q-12-2-14-20z" fill="#e8d2a8"/><path d="M40 80l4 3 4-3 4 3 4-3 4 3" fill="none" stroke="#b08a5a" stroke-width="1.4"/>' +
  '<path d="M24 34l4-18 12 10zM76 34l-4-18-12 10z" fill="#8a6a42" stroke="#6a4a2a" stroke-width="1.6"/>' +
  '<circle cx="38" cy="48" r="13" fill="#fffaf0" stroke="#6a4a2a" stroke-width="2"/><circle cx="62" cy="48" r="13" fill="#fffaf0" stroke="#6a4a2a" stroke-width="2"/>' +
  '<path d="M46 58l4 8 4-8z" fill="#f2a93b" stroke="#a0601a" stroke-width="1.2"/>' +
  '<g class="face">' +
    '<g class="f-idle"><g class="blink"><circle cx="38" cy="48" r="6" fill="#2a1e18"/><circle cx="62" cy="48" r="6" fill="#2a1e18"/><circle cx="40" cy="46" r="1.8" fill="#fff"/><circle cx="64" cy="46" r="1.8" fill="#fff"/></g></g>' +
    '<g class="f-happy"><path d="M31 50q7-8 14 0M55 50q7-8 14 0" fill="none" stroke="#2a1e18" stroke-width="3" stroke-linecap="round"/></g>' +
    '<g class="f-sad"><circle cx="38" cy="50" r="5" fill="#2a1e18"/><circle cx="62" cy="50" r="5" fill="#2a1e18"/><path d="M28 36l14 6M72 36l-14 6" stroke="#6a4a2a" stroke-width="3" stroke-linecap="round"/></g>' +
    '<g class="f-cheer"><path d="M31 50q7-8 14 0M55 50q7-8 14 0" fill="none" stroke="#2a1e18" stroke-width="3" stroke-linecap="round"/><path d="M12 56q-8-10-2-20M88 56q8-10 2-20" fill="none" stroke="#8a6a42" stroke-width="6" stroke-linecap="round"/></g>' +
  '</g></svg>';
var GUIDE = GREEK
  ? { name: 'Γλαύξ', en: 'Glaux, Athena’s owl', hello: 'Χαῖρε! I am Glaux, Athena’s owl.', svg: GLAUX }
  : { name: 'Sphaerus', en: 'Sphaerus the paedagogus', hello: 'Salvē! I am Sphaerus, your paedagogus.', svg: SPHAERUS };
/* hints the guide gives when tapped, or after two wrong answers in a row */
var TIPS = GREEK ? [
  'Look at the article first: ὁ, ἡ, τό tell you the gender, case and number.',
  'An augment (ἐ- at the front) usually means a past tense.',
  'Breathings matter: ἡ is “the”, but ἤ is “or” or “than”.',
  'Find the verb, then its subject. In Greek the subject can be hidden in the verb ending.',
  '-ουσι(ν) can be a 3rd person plural verb or a dative plural participle. Check the context.',
  'Middle verbs often look passive but mean something active.',
  'Say the word aloud in your head: transliteration helps you spot derivatives.',
  'μέν … δέ shows two balanced ideas: “on the one hand … on the other”.',
  'Learn the principal parts: the aorist stem is often quite different.',
  'The genitive often means “of”, the dative “to” or “for”.'
] : [
  'Find the verb first: it is often at the end of the sentence.',
  'Look at the ending, not the word order: -m usually marks the object.',
  'Ask yourself: who is doing the action? That word is in the nominative.',
  '-bā- in the middle of a verb means the imperfect: “was …ing”.',
  'The perfect stem often changes: porto, portāvī; video, vīdī.',
  '-ae could be genitive singular, dative singular or nominative plural. Check the verb.',
  'Prepositions with the ablative: a, ab, cum, dē, ē, ex, in, prō, sine, sub.',
  'Macrons matter: puellă (nominative) but puellā (ablative).',
  'Spot English words from the Latin: “aqua” gives aquarium and aqueduct.',
  'Read the whole sentence before you start translating.'
];
var tipAt = Math.floor(Math.random() * TIPS.length);
function nextTip() { tipAt = (tipAt + 1) % TIPS.length; return TIPS[tipAt]; }

/* =====================================================================
   8. LAMPLIGHT (dark) MODE and the styles for everything above.
   ===================================================================== */
var CSS = [
  /* tiles and word pictures */
  '.ek-art{width:1em;height:1em;vertical-align:-.15em}',
  '.tile .art.ek-has{padding:0;font-size:0;display:block;overflow:hidden;position:relative}',
  '.tile .art .ek-tileart{width:100%;height:100%;display:block;transition:transform .35s ease}',
  '.tile:hover .art .ek-tileart,.tile:focus-visible .art .ek-tileart{transform:scale(1.05)}',
  '.ek-fbpic{display:inline-block;vertical-align:middle;margin-left:10px}',
  '.ek-fbpic .ek-wordpic{width:46px;height:46px;vertical-align:middle;filter:drop-shadow(0 2px 2px rgba(60,40,10,.2))}',
  '.pic .ek-wordpic{width:1.1em;height:1.1em;vertical-align:-.1em}',
  /* badges and map */
  '.ek-badge.ek-unearned{filter:grayscale(1);opacity:.45}',
  '.ek-mapwrap{max-width:680px;margin:12px auto 4px;border:2px solid #e5cf9f;border-radius:14px;overflow:hidden;background:#a9d3ee;position:relative}',
  '.ek-map{display:block;width:100%;height:auto}',
  '.ek-map .ek-place{cursor:help}',
  '.ek-map .ek-lit{animation:ekLit 3.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}',
  '@keyframes ekLit{from{opacity:.65;transform:scale(.9)}to{opacity:1;transform:scale(1.08)}}',
  '.ek-mapcap{position:absolute;left:10px;bottom:8px;background:rgba(255,253,247,.92);border-radius:999px;padding:2px 12px;font-size:.85rem;color:#5a3a14}',
  /* avatars */
  '.ek-avatar{display:block;width:100%;height:auto}',
  /* the pupil's avatar used as a game token: a little bigger than a drawing, as it is a round portrait */
  '.ek-art.ek-meav{width:1.4em;height:1.4em;vertical-align:-.35em}',
  '.ek-avchoose{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:8px 0}',
  '.ek-avchoose button{border:2px solid #ead9b4;background:#fff;border-radius:14px;padding:6px 4px 4px;cursor:pointer;font:inherit;font-size:.8rem;line-height:1.2;color:#2b2418}',
  '.ek-avchoose button[aria-pressed="true"]{border-color:#f2a93b;background:#fff1d2;box-shadow:0 0 0 2px #f2a93b}',
  '.ek-avchoose button b{display:block;font-size:.85rem}',
  '.ek-skins{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
  '.ek-skins button{width:30px;height:30px;border-radius:50%;border:2px solid #ead9b4;cursor:pointer}',
  '.ek-skins button[aria-pressed="true"]{box-shadow:0 0 0 3px #f2a93b}',
  '.ek-stages{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}',
  '.ek-stages figure{margin:0;width:74px;text-align:center;font-size:.72rem;color:#6b604c}',
  '.ek-stages figure.now{color:#2b2418;font-weight:700}',
  '.ek-stages figure.later .ek-avatar{filter:grayscale(.85);opacity:.55}',
  '.pg-rank .ek-me{width:76px;flex:none}',
  /* the guide on the homepages */
  '.ek-guide{display:flex;align-items:flex-end;gap:10px;max-width:760px;margin:0 auto 18px}',
  '.ek-guide .ek-gfig{width:72px;flex:none;cursor:pointer;background:none;border:0;padding:0}',
  '.ek-guide .ek-gfig svg{width:72px;height:auto;display:block;filter:drop-shadow(0 4px 6px rgba(60,40,10,.25))}',
  '.ek-guide .face>g{display:none}.ek-guide .f-idle{display:inline!important}',
  '.ek-bubble{position:relative;flex:1;background:#fffdf7;border:2px solid #c07a22;border-radius:16px;padding:8px 14px;color:#4a2e14;font-size:1rem;line-height:1.4;box-shadow:0 3px 0 rgba(138,82,18,.3);margin-bottom:22px}',
  '.ek-bubble::after{content:"";position:absolute;left:-10px;bottom:14px;border:9px solid transparent;border-right-color:#c07a22;border-left:0}',
  '.ek-bubble b{font-family:var(--f-display,Georgia,serif);color:#8e2f20}',
  '.ek-bubble .ek-gtip{display:block;font-size:.9rem;color:#6b604c;margin-top:2px}',
  '@media print{html.ek-nox body{background:#fff!important;color:#000}.ek-guide,.pg-nox{display:none!important}}',
  '@media (prefers-reduced-motion: reduce){.ek-map .ek-lit{animation:none}.tile .art .ek-tileart{transition:none}.tile:hover .art .ek-tileart{transform:none}}'
].join('\n');
function addCSS() {
  if (document.getElementById('ek-visuals-css')) return;
  var st = document.createElement('style'); st.id = 'ek-visuals-css'; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
}
addCSS();
function setNox(on) {
  try { localStorage.setItem(NOX_KEY, on ? '1' : '0'); } catch (e) {}
  document.documentElement.classList.toggle('ek-nox', on);
  document.querySelectorAll('.pg-nox').forEach(function (b) { b.setAttribute('aria-pressed', String(on)); });
}
function lampLayer() { if (document.body && !document.querySelector('body > .ek-lamp')) { var d = document.createElement('div'); d.className = 'ek-lamp'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d); } }

/* ---------- the pupil's avatar choice (kept in this browser only) ---------- */
var AV_KEY = GREEK ? 'greekGames-avatar' : 'latinGames-avatar';
function myAvatar() { try { var v = JSON.parse(localStorage.getItem(AV_KEY) || 'null'); if (v && AV_PARTS[v.id]) return v; } catch (e) {} return null; }
function saveAvatar(v) { try { localStorage.setItem(AV_KEY, JSON.stringify(v)); } catch (e) {} }
/* the pupil's own avatar as the player's figure in games (blank if none chosen,
   so the game keeps its usual figure). The kit matches their rank, which is
   read from progress.js once it has loaded. */
function myTier() {
  var P = root.Progress; if (!P || !P.load || !P.BADGES) return 0;
  var xp = 0; try { xp = P.load().xp || 0; } catch (e) {}
  var R = P.BADGES.RANKS, i = 0; R.forEach(function (r, k) { if (xp >= r[0]) i = k; });
  return tierOf(i, R.length);
}
function meSVG(attrs) {
  var v = myAvatar(); if (!v) return '';
  return avatar(v.id, myTier(), v.skin).replace('class="ek-avatar"', attrs);
}
/* inline, sized like EK.art(): for tokens in HTML */
function meArt(extra) { return meSVG('class="ek-art ek-meav' + (extra ? ' ' + extra : '') + '"'); }
/* inside a bigger SVG picture: x, y = centre, s = width */
function placeMe(x, y, s) { var h = s * 1.1; return meSVG('class="ek-meav" x="' + (x - s / 2).toFixed(1) + '" y="' + (y - h / 2).toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + h.toFixed(1) + '"'); }
var STAGE_NAMES = ['first rank', 'trim', 'cloak or jewels', 'crest or wreath', 'gold'];
function avatarPanelHTML(rankI, nRanks, rankNames) {
  var me = myAvatar(), t = tierOf(rankI, nRanks);
  var cur = me || { id: AVATARS[0].id, skin: 0 };
  var info = AVATARS.filter(function (a) { return a.id === cur.id; })[0] || AVATARS[0];
  /* the rank at which each stage begins */
  var at = [0, 1, 2, 3, 4].map(function (k) { for (var i = 0; i < nRanks; i++) if (tierOf(i, nRanks) >= k) return i; return nRanks - 1; });
  var stages = at.map(function (ri, k) {
    return '<figure class="' + (k === t ? 'now' : k > t ? 'later' : '') + '">' + avatar(cur.id, k, cur.skin) + '<figcaption>' + esc(rankNames && rankNames[ri] ? rankNames[ri] : STAGE_NAMES[k]) + '</figcaption></figure>';
  }).join('');
  var choose = AVATARS.map(function (a) {
    return '<button type="button" data-ek-av="' + a.id + '" aria-pressed="' + (me && me.id === a.id) + '" title="' + esc(a.en) + '">' + avatar(a.id, t, cur.skin) + '<b>' + esc(a.name) + '</b>' + esc(a.en) + '</button>';
  }).join('');
  var skins = SKINS.map(function (c, k) { return '<button type="button" data-ek-skin="' + k + '" aria-pressed="' + (cur.skin === k) + '" style="background:' + c + '" aria-label="Skin tone ' + (k + 1) + '"></button>'; }).join('');
  return '<div class="ek-avpanel" data-rank="' + rankI + '" data-n="' + nRanks + '">' +
    (me ? '<p class="pg-note">You are <b>' + esc(info.name) + '</b>, ' + esc(info.en) + '. Your kit gets finer as your rank rises:</p><div class="ek-stages">' + stages + '</div>'
        : '<p class="pg-note"><b>Choose your avatar.</b> Pick anyone you like: their kit gets finer as your rank rises.</p>') +
    '<details' + (me ? '' : ' open') + '><summary class="pg-note" style="cursor:pointer">' + (me ? 'Change your avatar' : 'Avatars') + '</summary>' +
    '<div class="ek-skins"><span class="pg-note">Skin tone:</span> ' + skins + '</div><div class="ek-avchoose">' + choose + '</div></details></div>';
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-ek-av],[data-ek-skin]');
  if (!b) return;
  var panel = b.closest('.ek-avpanel'); if (!panel) return;
  var cur = myAvatar() || { id: AVATARS[0].id, skin: 0 };
  if (b.hasAttribute('data-ek-av')) cur.id = b.getAttribute('data-ek-av'); else cur.skin = +b.getAttribute('data-ek-skin');
  saveAvatar(cur);
  var ri = +panel.getAttribute('data-rank'), n = +panel.getAttribute('data-n');
  var names = root.Progress && root.Progress.rankNames ? root.Progress.rankNames() : null;
  var wasOpen = !!panel.querySelector('details[open]');
  panel.outerHTML = avatarPanelHTML(ri, n, names);
  var np = document.querySelector('.ek-avpanel details'); if (np && wasOpen) np.open = true;
  document.querySelectorAll('.ek-me').forEach(function (m) { m.innerHTML = avatar(cur.id, tierOf(ri, n), cur.skin); });
});

/* =====================================================================
   9. WORD PICTURES beside the answer, once a question has been answered
   (so the picture never gives the answer away).
   ===================================================================== */
function decorateFeedback(fb) {
  if (!fb || fb.querySelector('.ek-fbpic') || !fb.textContent.trim()) return;
  var box = fb.closest('.qbox, .panel, .card') || document;
  var cands = [];
  var p = box.querySelector('.qprompt .lat, .qprompt'); if (p) cands.push(p.textContent);
  var r = box.querySelector('.opt.right'); if (r) cands.push(r.textContent.replace(/^\s*\d\s*/, ''));
  for (var i = 0; i < cands.length; i++) {
    var words = String(cands[i]).trim().split(/\s+/);
    if (words.length > 3) continue; /* single words only, not sentences */
    var n = picName(words[0]);
    if (n) { var s = document.createElement('span'); s.className = 'ek-fbpic'; s.innerHTML = art(n, 'ek-wordpic'); fb.appendChild(s); return; }
  }
}
var fbMo = null;
function watchFeedback() {
  if (fbMo || !document.body) return;
  fbMo = new MutationObserver(function (list) {
    list.forEach(function (m) {
      var t = m.target;
      if (t.nodeType !== 1) return;
      if (t.closest && t.closest('.ek-fbpic')) return;
      var fb = t.classList && t.classList.contains('feedback') ? t : (t.closest && t.closest('.feedback'));
      if (fb && (fb.classList.contains('good') || fb.classList.contains('bad'))) decorateFeedback(fb);
      m.addedNodes && m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.querySelectorAll) n.querySelectorAll('.feedback.good,.feedback.bad').forEach(decorateFeedback); });
    });
  });
  fbMo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
}

/* =====================================================================
   10. THE GUIDE ON THE HOMEPAGES
   ===================================================================== */
var SAY = GREEK ? {
  '': 'Choose your year group to find your games, or try today’s Daily Challenge.',
  effuge: 'Every escape has a story, a timer and hint tokens. The clues are in the Greek!',
  teacher: 'Χαῖρε, διδάσκαλε! The Teacher’s Desk makes links and worksheets for your class.',
  year: 'Start with the alphabet and the Vocab Quiz, then try the grammar games.'
} : {
  '': 'Choose your year group to find your games, or try today’s Daily Challenge.',
  effuge: 'Every escape has a story, a timer and hint tokens. The clues are in the Latin!',
  teacher: 'Avē, magister! The Teacher’s Desk makes links and worksheets for your class.',
  year5: 'Tīrō, start with Picture Flashcards to learn your words, then test yourself in the Vocab Quiz.',
  year6: 'Mīles, Roman Roads lets you play with friends, each at your own level.',
  year7: 'Optiō, Parse First is good practice for your exam papers.',
  year8: 'Centuriō, try Translation Practice and mark yourself like an examiner.'
};
function homeGuide() {
  var app = document.getElementById('app');
  if (!app || !document.querySelector('header .scene')) return;
  var h = location.hash.slice(1);
  var text = SAY[h] || (/^year/.test(h) ? SAY.year || SAY[''] : SAY['']);
  var box = document.querySelector('.ek-guide');
  if (!box) {
    box = document.createElement('div'); box.className = 'ek-guide';
    box.innerHTML = '<button type="button" class="ek-gfig" title="Tap for a tip from ' + esc(GUIDE.en) + '" aria-label="A tip from ' + esc(GUIDE.en) + '">' + GUIDE.svg + '</button><div class="ek-bubble" aria-live="polite"></div>';
    app.parentNode.insertBefore(box, app);
    box.querySelector('.ek-gfig').addEventListener('click', function () {
      box.querySelector('.ek-gtip').textContent = (box.classList.contains('ek-short') ? '' : GUIDE.name + ' says: ') + nextTip();
    });
  }
  /* on the homepage itself the guide says one line: a greeting and a tip */
  box.classList.toggle('ek-short', !h);
  box.querySelector('.ek-bubble').innerHTML = h ? esc(text) + '<span class="ek-gtip">' + esc(GUIDE.name) + ' says: ' + esc(TIPS[tipAt]) + '</span>'
    : '<b>' + esc(GUIDE.hello.split(' ')[0]) + '</b> <span class="ek-gtip">' + esc(TIPS[tipAt]) + '</span>';
}


/* =====================================================================
   LAMPLIGHT CONTRAST. Each game has its own light "parchment" boxes.
   At night, any text that would end up light on light (or dark on dark)
   is given a readable colour. Day mode takes these colours away again.
   ===================================================================== */
function lumOf(rgb) {
  var m = String(rgb).match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/);
  if (!m) return null;
  var a = m[4] == null ? 1 : +m[4];
  var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  return { l: .2126 * f(+m[1]) + .7152 * f(+m[2]) + .0722 * f(+m[3]), a: a };
}
function ownBg(cs) {
  var c = lumOf(cs.backgroundColor);
  if (cs.backgroundImage && cs.backgroundImage !== 'none' && /gradient/.test(cs.backgroundImage)) {
    var cols = cs.backgroundImage.match(/rgba?\([^)]*\)/g) || [], t = 0, n = 0;
    cols.forEach(function (x) { var v = lumOf(x); if (v && v.a > .5) { t += v.l; n++; } });
    if (n) return t / n;
  }
  return c && c.a > .5 ? c.l : null;
}
var bgCache = new WeakMap();
function effBg(el) {
  if (!el || el.nodeType !== 1 || el === document.documentElement) return lumOf(getComputedStyle(document.body).backgroundColor).l;
  if (bgCache.has(el)) return bgCache.get(el);
  var v = ownBg(getComputedStyle(el));
  if (v == null) v = effBg(el.parentElement);
  bgCache.set(el, v); return v;
}
function hasText(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true; return false; }
function fixContrast(rootEl) {
  if (!document.documentElement.classList.contains('ek-nox') || !document.body) return;
  bgCache = new WeakMap();
  var list = [rootEl || document.body].concat([].slice.call((rootEl || document.body).querySelectorAll('*')));
  list.forEach(function (el) {
    if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml' || /^(SCRIPT|STYLE|SVG|IMG|BR|OPTION)$/.test(el.tagName) || !hasText(el)) return;
    if (el.hasAttribute('data-ek-fix')) { el.style.removeProperty('color'); el.removeAttribute('data-ek-fix'); }
    var cs = getComputedStyle(el), c = lumOf(cs.color), b = effBg(el);
    if (!c || b == null) return;
    var hi = Math.max(c.l, b) + .05, lo = Math.min(c.l, b) + .05;
    if (hi / lo >= 3.2) return;
    el.style.setProperty('color', b > .35 ? '#2b2418' : '#f1e4c8', 'important'); el.setAttribute('data-ek-fix', '');
  });
}
function clearContrast() { document.querySelectorAll('[data-ek-fix]').forEach(function (el) { el.style.removeProperty('color'); el.removeAttribute('data-ek-fix'); }); }
var fixQ = [], fixRaf = 0;
function queueFix(el) {
  if (!document.documentElement.classList.contains('ek-nox')) return;
  fixQ.push(el);
  if (!fixRaf) fixRaf = requestAnimationFrame(function () {
    fixRaf = 0; var q = fixQ; fixQ = [];
    q.forEach(function (n) { if (n.isConnected) fixContrast(n); });
  });
}
function watchNox() {
  new MutationObserver(function () {
    if (document.documentElement.classList.contains('ek-nox')) setTimeout(function () { fixContrast(document.body); }, 30); else clearContrast();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(function (list) {
    if (!document.documentElement.classList.contains('ek-nox')) return;
    list.forEach(function (m) {
      if (m.type === 'attributes') { if (m.attributeName === 'style' && m.target.hasAttribute('data-ek-fix')) return; queueFix(m.target); }
      else { var added = false; m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { queueFix(n); added = true; } else if (n.nodeType === 3) added = true; }); if (added && m.target.nodeType === 1 && m.target !== document.body) queueFix(m.target); }
    });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  if (document.documentElement.classList.contains('ek-nox')) setTimeout(function () { fixContrast(document.body); }, 60);
}

/* =====================================================================
   Start up
   ===================================================================== */
function start() {
  lampLayer(); watchFeedback(); homeGuide(); watchNox();
  root.addEventListener('hashchange', homeGuide);
  try { root.dispatchEvent(new Event('ek-ready')); } catch (e) {}
}
root.EK = {
  GREEK: GREEK, ART: ART, art: art, place: g, fig: fig, tile: tileArt, pic: pic, picName: picName,
  rank: rankArt, std: stdArt, map: mapSVG, PLACES: PLACES,
  AVATARS: AVATARS, avatar: avatar, bust: bust, tierOf: tierOf, myAvatar: myAvatar, meArt: meArt, placeMe: placeMe, avatarPanelHTML: avatarPanelHTML,
  guide: GUIDE, nextTip: nextTip, tips: TIPS,
  nox: noxOn, setNox: setNox, fixContrast: fixContrast
};
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})(window);
