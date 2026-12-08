/* =====================================================================
   ODYSSEUS'S RETURN (Reditus Ulixis / ὁ τοῦ Ὀδυσσέως νόστος): an Effuge!
   escape room shared by the Latin site and the Greek site. Each island on
   the way home to Ithaca is one grammar point; answer two questions on it to
   sail on before Poseidon's storm catches the ship.
   Load after effuge.js. Works with either LC (Latin or Greek).
   ===================================================================== */
(function () {
'use strict';
const { SVG, pick, shuffle, esc, GREEK } = Effuge;
const PER_ISLAND = 2;
const ISLANDS = [
  ['Ismarus', 'the Cicones’ city', 'Ἴσμαρος'],
  ['The Lotus-Eaters', 'who forget their homes', 'Λωτοφάγοι'],
  ['The Cyclops’ Island', 'Polyphemus’ cave', 'Κύκλωπες'],
  ['Aeolus’ Island', 'the bag of winds', 'Αἰολίη'],
  ['Aeaea', 'Circe’s palace', 'Αἰαίη'],
  ['The Sirens’ Rocks', 'the deadly song', 'Σειρῆνες'],
  ['Scylla and Charybdis', 'the monster and the whirlpool', 'Σκύλλα'],
  ['Ogygia', 'Calypso’s island', 'Ὠγυγίη']
];
/* the islands' places on the map, from Troy (left) to Ithaca (right) */
const SPOTS = [[118, 70], [190, 186], [262, 96], [336, 196], [410, 84], [486, 186], [560, 92], [636, 178]];

function islandCount(G) {
  if (GREEK) return [6, 7][G.li] || 6;
  return [5, 6, 6, 7, 7, 7][G.li] || 6;
}
function scene(G) {
  const I = G.state.islands || [], n = I.length, t = G.frac || 0;
  const spots = n ? I.map((_, i) => SPOTS[Math.round(i * (SPOTS.length - 1) / Math.max(1, n - 1))]) : [];
  const done = Math.floor(G.done / PER_ISLAND);
  const isle = (isl, i) => {
    const [x, y] = spots[i], past = i < done, cur = i === done && !G.over;
    return `<g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="6" rx="40" ry="16" fill="#f3dca0"/><ellipse cx="0" cy="0" rx="32" ry="14" fill="${past ? '#7fc35b' : '#a8d97f'}"/>
      <path d="M-10-4q4-14 10-8q6-6 10 8z" fill="#5c9b3a"/>
      ${cur ? '<ellipse cx="0" cy="3" rx="46" ry="21" fill="none" stroke="#ffcf4a" stroke-width="3" class="pulse"/>' : ''}
      ${SVG.label(0, y < 140 ? -24 : 34, 11, esc(GREEK ? isl.name[2] : isl.name[0]), '#0f3a5c')}
      ${past ? SVG.emo(22, -10, 14, '✅') : ''}
    </g>`;
  };
  /* where the ship is: at the island being worked on, or home */
  let sx = 46, sy = 130;
  if (G.escaped) { sx = 730; sy = 130; }
  else if (n && done < n) { [sx, sy] = spots[done]; sx -= 44; sy += 4; }
  const route = n ? `M46 130 ${spots.map(([x, y]) => `L${x} ${y}`).join(' ')} L736 132` : '';
  const stormX = SVG.mix(-80, sx - 40, Math.pow(t, 1.3));
  return `<svg viewBox="0 0 800 260" role="img" aria-label="A map of Odysseus’s voyage. ${done} of ${n} islands passed.">
    <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc6ee"/><stop offset="1" stop-color="#3f97cf"/></linearGradient></defs>
    <rect width="800" height="260" fill="url(#sea)"/>
    <g stroke="#fff" stroke-width="2" fill="none" opacity=".45">${Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 131) % 760 + 10} ${(i * 67) % 230 + 15} q8-5 16 0 t16 0"/>`).join('')}</g>
    <path d="${route}" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" fill="none" stroke-linecap="round" opacity=".9"/>
    <g transform="translate(24 130)"><ellipse cx="0" cy="6" rx="34" ry="40" fill="#e3c98a"/>${SVG.emo(4, -4, 22, '🏛️')}${SVG.label(4, 40, 10, GREEK ? 'Τροίη' : 'Troy', '#5a3a10')}</g>
    ${I.map(isle).join('')}
    <g transform="translate(748 130)"><ellipse cx="0" cy="6" rx="40" ry="52" fill="#f3dca0"/><ellipse cx="0" cy="0" rx="32" ry="44" fill="#7fc35b"/>${SVG.emo(0, -6, 24, '🏡')}${SVG.label(0, 58, 12, GREEK ? 'Ἰθάκη' : 'Ithaca', '#1f5a12')}</g>
    <g transform="translate(${stormX.toFixed(1)} 40)" opacity="${(0.35 + t * 0.65).toFixed(2)}">
      <g fill="#5a6474"><ellipse cx="0" cy="0" rx="70" ry="24"/><ellipse cx="-34" cy="-12" rx="34" ry="20"/><ellipse cx="30" cy="-16" rx="40" ry="22"/></g>
      <path d="M-10 18l-10 26h12l-8 24" stroke="#ffd56f" stroke-width="4" fill="none" stroke-linejoin="round"/>
      <g stroke="#cfe6ff" stroke-width="2" opacity=".8">${Array.from({ length: 8 }, (_, i) => `<path d="M${-56 + i * 15} 26l-5 ${30 + t * 80}"/>`).join('')}</g>
    </g>
    ${SVG.emo(sx, sy, 34, G.caught ? '🌊' : '⛵', G.over ? '' : 'class="bob"')}
    ${G.caught ? '<rect width="800" height="260" fill="#0d1f33" opacity=".45"/>' + SVG.label(400, 130, 28, 'Poseidon’s storm!', '#cfe6ff') : ''}
  </svg>`;
}

Effuge.run({
  id: 'odysseus', title: 'Odysseus’s Return', sub: GREEK ? 'ὁ νόστος · every island is a grammar point' : 'Reditus Ulixis · every island is a grammar point', icon: '⛵',
  hintIcon: '🦉', hintName: 'owl', lockIcon: '🏝️', clockIcon: '⛈️',
  story: `<h2>Odysseus’s Return</h2><p>Troy has fallen, and Odysseus${GREEK ? '' : ' (the Romans called him Ulixes)'} sets sail for home. But Poseidon is angry, and his storm is chasing your ship across the sea.</p>
    <p>Every island on the way to <b>Ithaca</b> tests one <b>grammar point</b>. Answer two questions on each island to sail on, and reach home before the storm catches you.</p>`,
  howto: `<p>The islands are the grammar points switched on below, so you can choose which ones to face. If you switch on only a few, some will come round again. Athena’s owl 🦉 tells you which answers are wrong.</p>`,
  filter: () => true,
  locks: G => islandCount(G) * PER_ISLAND,
  secs: G => GREEK ? 50 : [40, 40, 45, 45, 50, 50][G.li] || 45,
  init(G) {
    const n = islandCount(G);
    let topics = G.preview ? G.cfg.topics.slice() : Effuge.workingTopics(G.cfg);
    if (!topics.length) topics = G.cfg.topics.slice();
    topics = G.preview ? topics : shuffle(topics);
    /* sentences are the hardest, so keep them for the last islands */
    topics.sort((a, b) => (/^s_|^sent|^unseen/.test(a) ? 1 : 0) - (/^s_|^sent|^unseen/.test(b) ? 1 : 0));
    const pickN = [];
    for (let i = 0; i < n; i++) pickN.push(topics[i % Math.max(1, topics.length)]);
    G.state.islands = ISLANDS.slice(0, n).map((name, i) => ({ name, topic: pickN[i] }));
  },
  makeLock(G) {
    const isl = G.state.islands[Math.floor(G.done / PER_ISLAND)];
    return Effuge.lcq(G, isl.topic ? { topic: isl.topic } : {});
  },
  lockTitle(G) {
    const i = Math.floor(G.done / PER_ISLAND), isl = G.state.islands[i];
    const lab = LC.TOPIC[isl.topic] ? LC.TOPIC[isl.topic].label : 'Mixed grammar';
    return `Island ${i + 1} of ${G.state.islands.length}: ${esc(isl.name[0])} (${esc(isl.name[1])}) · ${esc(lab)} · question ${G.done % PER_ISLAND + 1} of ${PER_ISLAND}`;
  },
  scene,
  tick(G, el) { const k = Math.floor(Date.now() / 3000); if (k !== G.state.tk && !G.over) { G.state.tk = k; el.innerHTML = scene(G); } },
  caption: G => G.frac > .7 ? 'The waves are huge, and the sail is tearing!' : G.frac > .35 ? 'Thunder rumbles behind you. Poseidon has not forgotten.' : 'A fair wind fills the sail. Ithaca is far away.',
  openLine: G => G.done >= G.total ? 'Ithaca! Home at last!' : G.done % PER_ISLAND ? 'Well done: one more question on this island.' : 'The crew push off for the next island!',
  wrongLine: () => 'Eheu! The crew lose their way, and the storm comes closer.',
  win: G => 'Twenty years after he left, Odysseus steps onto the beach of Ithaca. You beat the storm home, and Penelope is waiting.',
  lose: G => G.gaveUp ? 'You decide to stay with the Lotus-Eaters and forget all about home. Try again!' : 'Poseidon’s storm smashes the ship, and you are washed up on a strange shore. Try again!',
  loseTitle: 'Shipwrecked!', winTitle: GREEK ? 'Ἐξέφυγες! Home to Ithaca' : 'Evasisti! Home to Ithaca'
});
})();
