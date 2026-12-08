/* =====================================================================
   ODYSSEUS'S RETURN (Reditus Ulixis / ὁ τοῦ Ὀδυσσέως νόστος): an Effuge!
   escape shared by the Latin site and the Greek site. Athena sends you from
   her hall to the islands of Odysseus' voyage; each island is one grammar
   point and hides a letter of the word that will calm Poseidon's storm.
   Load after effuge.js. Works with either LC (Latin or Greek).
   ===================================================================== */
(function () {
'use strict';
const { SVG, pick, shuffle, esc, GREEK } = Effuge;
/* [Latin-site name, Greek-site name, icon, a line of story] */
const ISLANDS = [
  ['Ismarus', 'Ἴσμαρος', '🏘️', 'The city of the Cicones. Your crew are feasting on the beach when they should be rowing.'],
  ['The Lotus-Eaters', 'οἱ Λωτοφάγοι', '🌸', 'Eat the lotus and you forget your home for ever. Do not eat the lotus!'],
  ['The Cyclops’ cave', 'ὁ Κύκλωψ', '👁️', 'Polyphemus is asleep, and the boulder is across the door. Tell him your name is Nobody.'],
  ['Aeolus’ island', 'Αἰολίη', '🌬️', 'The king of the winds gives you a bag. Whatever you do, do not open it.'],
  ['The Laestrygonians', 'οἱ Λαιστρυγόνες', '🪨', 'Giants on the cliffs are throwing rocks at the ships!'],
  ['Circe’s palace', 'Κίρκη', '🐖', 'Circe has turned half your crew into pigs. Hermes has given you a herb to protect you.'],
  ['The Sirens’ rocks', 'αἱ Σειρῆνες', '🎶', 'Wax in the crew’s ears; tie yourself to the mast, and listen.'],
  ['Scylla and Charybdis', 'Σκύλλα καὶ Χάρυβδις', '🐙', 'A six-headed monster on one side, a whirlpool on the other. Steer!'],
  ['The cattle of the Sun', 'Θρινακίη', '🐄', 'The Sun god’s cattle graze here. Your crew are very hungry…'],
  ['Calypso’s island', 'Ὠγυγίη', '🏝️', 'The nymph Calypso wants you to stay for ever. Build a raft!']
];
const PLACES = ISLANDS.map(i => [GREEK ? i[1] : i[0], i[2], i[3]]);
/* the islands' places on the map, from Troy (left) to Ithaca (right) */
const SPOTS = [[110, 70], [172, 186], [234, 96], [296, 200], [358, 76], [420, 186], [482, 92], [544, 200], [606, 80], [664, 180]];

function scene(G) {
  const I = G.rooms || [], n = I.length, t = G.frac || 0;
  const spots = n ? I.map((_, i) => SPOTS[Math.round(i * (SPOTS.length - 1) / Math.max(1, n - 1))]) : [];
  const done = G.done;
  const isle = (isl, i) => {
    const [x, y] = spots[i], past = isl.solved, cur = G.room === isl && !G.over;
    return `<g transform="translate(${x} ${y})">
      <ellipse cx="0" cy="6" rx="40" ry="16" fill="#f3dca0"/><ellipse cx="0" cy="0" rx="32" ry="14" fill="${past ? '#7fc35b' : '#a8d97f'}"/>
      <path d="M-10-4q4-14 10-8q6-6 10 8z" fill="#5c9b3a"/>
      ${cur ? '<ellipse cx="0" cy="3" rx="46" ry="21" fill="none" stroke="#ffcf4a" stroke-width="3" class="pulse"/>' : ''}
      ${SVG.label(0, y < 140 ? -24 : 34, 10, esc(isl.name), '#0f3a5c')}
      ${past ? SVG.emo(22, -10, 14, '✅') : ''}
    </g>`;
  };
  /* where the ship is: at the island being worked on, or home */
  let sx = 46, sy = 130;
  if (G.escaped) { sx = 730; sy = 130; }
  else if (G.room && n) { [sx, sy] = spots[G.room.n]; sx -= 44; sy += 4; }
  else if (n && done) { sx = SVG.mix(46, 700, done / n); sy = 236; }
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
  id: 'odysseus', title: 'Odysseus’s Return', sub: GREEK ? 'ὁ νόστος · sail home to Ithaca before the storm' : 'Reditus Ulixis · sail home to Ithaca before the storm', icon: '⛵',
  hintIcon: '🦉', hintName: 'owl', lockIcon: '🏝️', clockIcon: '⛈️',
  story: `<h2>Odysseus’s Return</h2><p>Troy has fallen, and Odysseus${GREEK ? '' : ' (the Romans called him Ulixes)'} sets sail for home. But Poseidon is angry, and his storm is chasing your ship across the sea.</p>
    <p>Athena will help you. Visit the islands of the voyage, find a letter on each, and put together the word that will calm the storm and bring you home to <b>Ithaca</b>.</p>`,
  intro: [
    `Troy has fallen at last, after ten long years of war. You are ${GREEK ? 'Odysseus' : 'Ulixes (the Greeks call him Odysseus)'}, the cleverest of the Greeks, and all you want is to go home to Ithaca, to your wife Penelope and your son Telemachus.`,
    'But you blinded Poseidon’s son, the Cyclops, and the god of the sea is furious. Black clouds are gathering behind your ship. <b>Poseidon’s storm</b> is coming.',
    `Grey-eyed Athena, your friend among the gods, calls you to her shining hall. <i>“There is one word that will calm my uncle’s anger,”</i> she says. <i>“I have hidden its letters on the islands of your voyage. Find them all, and you will reach home.”</i>`,
    `You stand in Athena’s <b>${GREEK ? 'αὐλή' : 'aula'}</b>, her great hall, and look down at the wine-dark sea, dotted with islands.`
  ],
  mission: G => `visit all ${G.total} islands, find a letter on each, then put the letters together to calm Poseidon’s storm and sail home to Ithaca.`,
  howto: `<p>The islands are the grammar points switched on below, so you can choose which ones to face. If you switch on only a few, some come round again. Athena’s owl 🦉 tells you which answers are wrong.</p>`,
  places: PLACES,
  words: GREEK ? [['θάλαττα', 'sea'], ['ναῦται', 'sailors'], ['νῆσος', 'island'], ['οἰκία', 'house'], ['ἄνεμος', 'wind'], ['πατρίς', 'fatherland'], ['εἰρήνη', 'peace'], ['Ποσειδῶν', 'Poseidon']]
    : [['patria', 'homeland'], ['navis', 'ship'], ['insula', 'island'], ['domus', 'home'], ['ventus', 'wind'], ['tempestas', 'storm'], ['Penelope', 'Penelope'], ['Neptunus', 'Neptune']],
  secs: G => GREEK ? 50 : [40, 40, 45, 45, 50, 50][G.li] || 45,
  scene,
  tick(G, el) { const k = Math.floor(Date.now() / 3000); if (k !== G.state.tk && !G.over) { G.state.tk = k; el.innerHTML = scene(G); } },
  caption: G => G.frac > .7 ? 'The waves are huge, and the sail is tearing!' : G.frac > .35 ? 'Thunder rumbles behind you. Poseidon has not forgotten.' : 'A fair wind fills the sail. Ithaca is far away.',
  openLine: () => 'The crew cheer. On to the next lock!',
  wrongLine: () => GREEK ? 'Οἴμοι! The crew lose their way, and the storm comes closer.' : 'Eheu! The crew lose their way, and the storm comes closer.',
  finalName: 'Calm the storm',
  win: G => 'You speak the word, and Poseidon’s storm melts away. Twenty years after you left, you step onto the beach of Ithaca. Penelope is waiting, and your old dog Argos wags his tail.',
  lose: G => G.gaveUp ? 'You decide to stay with the Lotus-Eaters and forget all about home. Try again!' : `Poseidon’s storm smashes the ship after ${G.done} of ${G.total} islands, and you are washed up on a strange shore. Try again!`,
  loseTitle: 'Shipwrecked!', winTitle: GREEK ? 'Ἐξέφυγες! Home to Ithaca' : 'Evasisti! Home to Ithaca'
});
})();
