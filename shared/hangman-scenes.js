/* =====================================================================
   THE PICTURES FOR SAVE ROME FROM THE GAULS (Latin) AND SAIL PAST THE
   SIRENS (Greek): the hangman game in crossword.js.

   HangmanScene.html(greek)  the drawing, as SVG markup
   HangmanScene.update(el, { t, outcome })
       t        how far the danger has come, 0 (none) to 1 (the last guess)
       outcome  null while guessing, 'won' or 'lost'

   Latin: the Gauls climb the Capitoline cliff at night towards Juno's
   temple, where the sacred geese are asleep. Won: the geese wake and cackle,
   and the Gauls tumble back down. Lost: the Gauls plant their boar standard
   at the top.
   Greek: Odysseus' ship, Odysseus tied to the mast, drifts towards the
   Sirens on their rocks. Won: the crew row the ship away. Lost: the ship
   runs onto the rocks.
   ===================================================================== */
(function () {
'use strict';
/* points along the cliff path, bottom to top */
const PATH = [[84, 178], [112, 178], [138, 168], [158, 146], [150, 126], [172, 106], [166, 86], [192, 66], [208, 54]];
function along(t) {
  t = Math.max(0, Math.min(1, t));
  const seg = [], total = PATH.slice(1).reduce((s, p, i) => { const d = Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]); seg.push(d); return s + d; }, 0);
  let d = t * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 0; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * f, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * f]; }
    d -= seg[i];
  }
  return PATH[PATH.length - 1];
}
/* a Gaul, feet at 0,0: helmet, moustache, checked tunic, long oval shield and a spear */
function gaul(shield) {
  return `<g class="hs-gaul-in">
    <line x1="7" y1="-22" x2="9" y2="2" stroke="#6b4a2a" stroke-width="1.3"/><path d="M8 -25 l2 4 h-4z" fill="#b9c2c9"/>
    <path d="M-3 0 l1.5 -7 M3 0 l-1.5 -7" stroke="#3d2b1c" stroke-width="2" stroke-linecap="round"/>
    <path d="M-4.5 -7 h9 l-1.2 -9 h-6.6z" fill="#3f7a4a"/><path d="M-3.5 -14 l7 5 M-4 -10 l6 -5" stroke="#c9a227" stroke-width=".8"/>
    <circle cx="0" cy="-19" r="3.4" fill="#f0c9a0"/><path d="M-2.6 -17.6 q2.6 1.6 5.2 0" stroke="#c98a3a" stroke-width="1.1" fill="none"/>
    <path d="M-3.8 -20 a3.8 3.8 0 0 1 7.6 0z" fill="#9aa5ad"/><path d="M0 -23.8 v-2.4" stroke="#9aa5ad" stroke-width="1.2"/>
    <ellipse cx="-5" cy="-10" rx="3.6" ry="7.5" fill="${shield}" stroke="#3d2b1c" stroke-width=".8"/><circle cx="-5" cy="-10" r="1.2" fill="#c9a227"/>
  </g>`;
}
/* a goose, standing at 0,0, facing left. Asleep: head tucked in; awake: neck up, beak open */
function goose(awake) {
  const body = '<ellipse cx="0" cy="-5" rx="7" ry="4.4" fill="#fbfaf5" stroke="#8a8a80" stroke-width=".6"/><path d="M5 -7 q4 -1 4 2 q-2 1 -4 0z" fill="#e7e4da"/><path d="M-2 -1 v2 M1 -1 v2" stroke="#e08a2a" stroke-width="1"/>';
  return awake
    ? `<g class="hs-goose awake">${body}<path d="M-4 -7 q-3 -6 -1 -12" stroke="#fbfaf5" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-19.5" r="2.2" fill="#fbfaf5"/><path d="M-7 -20 l-4 .2 l3.6 1.8z" fill="#e08a2a"/><circle cx="-5.4" cy="-20.2" r=".5" fill="#222"/></g>`
    : `<g class="hs-goose asleep">${body}<circle cx="-5.5" cy="-7.5" r="2.4" fill="#fbfaf5" stroke="#8a8a80" stroke-width=".5"/><path d="M-7.6 -7 l-2 .6 l2 .7z" fill="#e08a2a"/></g>`;
}
function latin() {
  const stars = [[20, 20], [52, 38], [80, 14], [112, 30], [140, 12], [176, 26], [230, 14], [270, 30], [300, 12], [60, 64], [120, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#fff" opacity=".8"/>`).join('');
  const columns = [252, 262, 272, 282, 292, 302].map(x => `<rect x="${x}" y="30" width="4" height="20" fill="#e9e1cf"/>`).join('');
  return `<svg class="hs hs-latin" viewBox="0 0 320 190" role="img" aria-label="The Gauls climbing the Capitoline Hill">
    <defs><linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a33"/><stop offset="1" stop-color="#2b3d63"/></linearGradient></defs>
    <rect width="320" height="190" fill="url(#hsSky)"/>${stars}<circle cx="44" cy="30" r="10" fill="#f4ecc8"/><circle cx="48" cy="27" r="9" fill="#13203d" opacity=".9"/>
    <rect y="180" width="320" height="10" fill="#2e3a2a"/><path d="M0 182 q30 -4 60 0 t60 0" stroke="#3b4d6e" stroke-width="3" fill="none" opacity=".7"/>
    <path d="M124 190 L140 170 L160 148 L152 126 L176 106 L170 86 L196 64 L212 52 L320 52 L320 190Z" fill="#7a6a55"/>
    <path d="M140 170 L160 148 L152 126 L176 106 L170 86 L196 64 L212 52" stroke="#5c4e3d" stroke-width="2.5" fill="none"/>
    <path d="M200 92 l20 6 M190 124 l24 4 M176 154 l30 2 M232 76 l18 8 M250 120 l22 -4" stroke="#66584a" stroke-width="1.4"/>
    <rect x="212" y="49" width="108" height="4" fill="#5c4e3d"/>
    <g class="hs-temple"><rect x="246" y="48" width="64" height="3" fill="#d8cdb4"/><rect x="248" y="50" width="60" height="2" fill="#c8bca2"/>${columns}<rect x="248" y="27" width="62" height="4" fill="#e9e1cf"/><path d="M246 27 L279 14 L312 27Z" fill="#e9e1cf" stroke="#c8bca2"/></g>
    <g class="hs-geese-asleep"><g transform="translate(222,50)">${goose(false)}</g><g transform="translate(234,50) scale(-1,1)">${goose(false)}</g><g transform="translate(240,50)">${goose(false)}</g>
      <text x="226" y="34" class="hs-z" font-size="7" fill="#cfd8ff">z</text><text x="232" y="28" class="hs-z" font-size="9" fill="#cfd8ff">z</text></g>
    <g class="hs-geese-awake"><g transform="translate(222,50)">${goose(true)}</g><g transform="translate(232,50)">${goose(true)}</g><g transform="translate(242,50)">${goose(true)}</g>
      <text x="186" y="30" class="hs-honk" font-size="10" font-weight="700" fill="#ffe27a">GA! GA!</text></g>
    <g class="hs-standard"><line x1="218" y1="50" x2="218" y2="22" stroke="#6b4a2a" stroke-width="1.5"/><path d="M211 24 q7 -6 14 0 q-2 5 -7 4 q-5 1 -7 -4z" fill="#9aa5ad" stroke="#555" stroke-width=".5"/></g>
    <g class="hs-foes">
      <g class="hs-gaul" data-k="2">${gaul('#a33a2a')}</g><g class="hs-gaul" data-k="1">${gaul('#2f5f9a')}</g><g class="hs-gaul" data-k="0">${gaul('#c9a227')}</g>
    </g>
  </svg>`;
}
function siren(x, y, flip) {
  return `<g transform="translate(${x},${y})${flip ? ' scale(-1,1)' : ''}">
    <path d="M-7 -6 q7 -9 14 0 q-7 6 -14 0z" fill="#c98a3a"/><path d="M-6 -6 q-8 -8 -2 -14 q2 6 6 8z" fill="#b06e2a"/>
    <path d="M2 -6 l5 6 M-2 -6 l-2 6" stroke="#8a5a20" stroke-width="1"/>
    <circle cx="5" cy="-14" r="3.4" fill="#f0c9a0"/><path d="M2 -16 q3 -5 7 -1 q-1 4 -2 7 q-3 -3 -5 -6z" fill="#3d2b1c"/>
    <path d="M3 -6 q2 -5 4 -5" stroke="#f0c9a0" stroke-width="2" fill="none"/></g>`;
}
function greek() {
  return `<svg class="hs hs-greek" viewBox="0 0 320 190" role="img" aria-label="Odysseus' ship and the Sirens">
    <defs><linearGradient id="hsSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c58a"/><stop offset="1" stop-color="#f9e7c5"/></linearGradient>
      <linearGradient id="hsSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7fa8"/><stop offset="1" stop-color="#1c4f72"/></linearGradient></defs>
    <rect width="320" height="190" fill="url(#hsSkyG)"/><circle cx="60" cy="54" r="16" fill="#fff1c2"/>
    <rect y="120" width="320" height="70" fill="url(#hsSea)"/>
    <path d="M0 132 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#9fd0ea" stroke-width="1.2" fill="none" opacity=".6"/>
    <path d="M0 160 q12 -4 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#9fd0ea" stroke-width="1" fill="none" opacity=".4"/>
    <path d="M236 190 L244 128 L258 104 L274 96 L292 106 L306 92 L320 98 L320 190Z" fill="#6c5a48"/><path d="M226 190 L232 150 L246 140 L254 190Z" fill="#5a4a3b"/>
    <path d="M250 150 l10 4 M270 130 l14 6 M290 150 l12 -2" stroke="#4f4134" stroke-width="1.2"/>
    ${siren(266, 98)}${siren(300, 96, true)}
    <g class="hs-notes"><text x="246" y="80" font-size="11" fill="#7a3b8a">♪</text><text x="282" y="70" font-size="13" fill="#7a3b8a">♫</text><text x="232" y="96" font-size="9" fill="#7a3b8a">♪</text></g>
    <g class="hs-ship"><g class="hs-hull">
      <path d="M-34 -4 L34 -4 Q30 8 18 10 L-20 10 Q-32 8 -38 -10 Z" fill="#7a4a24" stroke="#4a2c14" stroke-width="1"/>
      <path d="M-30 2 h56" stroke="#c9a227" stroke-width="1.4"/><circle cx="26" cy="1" r="1.6" fill="#fff"/><circle cx="26" cy="1" r=".7" fill="#222"/>
      ${[-24, -14, -4, 6, 16].map(x => `<line class="hs-oar" x1="${x}" y1="4" x2="${x - 6}" y2="20" stroke="#caa36a" stroke-width="1.3"/><circle cx="${x + 1}" cy="-6" r="2.2" fill="#f0c9a0"/>`).join('')}
      <line x1="0" y1="-4" x2="0" y2="-52" stroke="#5a3a1c" stroke-width="2"/><line x1="-18" y1="-46" x2="18" y2="-46" stroke="#5a3a1c" stroke-width="1.5"/>
      <path d="M-17 -45 h34 l-2 22 h-30z" fill="#f4ecd8" stroke="#c8bca2"/><path d="M-6 -40 h12 M-8 -32 h16" stroke="#a33a2a" stroke-width="1.5"/>
      <g transform="translate(0,-8)"><circle cx="0" cy="-12" r="2.8" fill="#f0c9a0"/><path d="M-2.5 -9 h5 v9 h-5z" fill="#2f5f9a"/><path d="M-3 -6 h6 M-3 -2 h6" stroke="#c9a227" stroke-width="1"/></g>
    </g></g>
  </svg>`;
}
function update(el, s) {
  const svg = el.querySelector('svg.hs'); if (!svg) return;
  const t = Math.max(0, Math.min(1, s.t || 0));
  svg.classList.toggle('won', s.outcome === 'won');
  svg.classList.toggle('lost', s.outcome === 'lost');
  if (svg.classList.contains('hs-latin')) {
    const top = s.outcome === 'lost' ? 1 : t;
    svg.querySelectorAll('.hs-gaul').forEach(g => {
      const k = +g.dataset.k, [x, y] = along(top - k * .07 * (top > 0 ? 1 : 0) - (top === 0 ? k * .06 : 0));
      g.style.transform = `translate(${x}px, ${y}px) scale(1.3)`;
    });
  } else {
    const ship = svg.querySelector('.hs-ship');
    let x = 40 + t * 170, y = 140, extra = '';
    if (s.outcome === 'lost') { x = 222; y = 146; extra = ' rotate(16deg)'; }
    if (s.outcome === 'won') { x = -60; }
    ship.style.transform = `translate(${x}px, ${y}px)${extra}`;
  }
}

/* ---------- the close-up when a word is solved: it pops up over the scene for a few seconds ----------
   Latin: three geese, beaks wide open, honking at a Gaul who tumbles backwards off the cliff edge.
   Greek: the crew pull hard at the oars, ears full of wax, as the Sirens sulk on their rock. */
function bigGoose(x, y, s, d) {
  return `<g class="hv-goose" style="animation-delay:${d}s" transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="14" cy="0" rx="22" ry="13" fill="#fdfcf7" stroke="#6f6f66" stroke-width="1.4"/>
    <path d="M24 -8 q16 -10 22 -2 q-8 8 -20 6z" fill="#ecebe2" stroke="#6f6f66" stroke-width="1.2"/>
    <path d="M30 -4 q8 -2 12 2 M28 0 q8 0 12 4" stroke="#b9b8ae" stroke-width="1.2" fill="none"/>
    <path d="M0 -6 q-10 -14 -4 -34" stroke="#6f6f66" stroke-width="12.6" fill="none" stroke-linecap="round"/>
    <path d="M0 -6 q-10 -14 -4 -34" stroke="#fdfcf7" stroke-width="10" fill="none" stroke-linecap="round"/>
    <circle cx="-4" cy="-40" r="8" fill="#fdfcf7" stroke="#6f6f66" stroke-width="1.2"/>
    <path d="M-10 -43 l-14 -5 l2 5z" fill="#f0902a" stroke="#b5601a" stroke-width=".8"/>
    <path d="M-10 -39 l-13 5 l2 -5z" fill="#f0902a" stroke="#b5601a" stroke-width=".8"/>
    <circle cx="-5" cy="-43" r="1.7" fill="#222"/><path d="M-8 -47 l5 2" stroke="#222" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M6 12 v10 l-5 3 M18 12 v10 l-5 3" stroke="#f0902a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  </g>`;
}
function vignetteLatin() {
  const lines = (x, y) => `<g class="hv-honkl" transform="translate(${x},${y})"><path d="M0 0 q-6 -6 -12 -2 M0 6 h-16 M0 12 q-6 6 -12 2" stroke="#ffe27a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  return `<svg class="hv hv-latin" viewBox="0 0 320 190" aria-hidden="true">
    <rect width="320" height="190" fill="#16213f"/>
    <path d="M150 190 L176 120 L320 120 L320 190Z" fill="#7a6a55"/><rect x="176" y="116" width="144" height="6" fill="#5c4e3d"/>
    ${bigGoose(214, 90, .95, 0)}${bigGoose(258, 96, .85, .12)}${bigGoose(296, 100, .75, .24)}
    ${lines(186, 44)}${lines(232, 54)}
    <g class="hv-word" ><text x="96" y="34" font-size="20" font-weight="700" fill="#ffe27a" font-family="Georgia,serif" transform="rotate(-8 96 34)">GA! GA! GA!</text></g>
    <g class="hv-gaul"><g transform="translate(110,112) rotate(-38) scale(2.1)">
      <path d="M-3 0 l1.5 -7 M3 0 l-1.5 -7" stroke="#3d2b1c" stroke-width="2" stroke-linecap="round"/>
      <path d="M-4.5 -7 h9 l-1.2 -9 h-6.6z" fill="#3f7a4a"/><path d="M-3.5 -14 l7 5 M-4 -10 l6 -5" stroke="#c9a227" stroke-width=".8"/>
      <path d="M-4 -14 l-7 -5 M4 -14 l7 -6" stroke="#f0c9a0" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="0" cy="-19" r="3.6" fill="#f0c9a0"/><ellipse cx="0" cy="-17.6" rx="1.2" ry="1.4" fill="#5a2a1a"/><circle cx="-1.3" cy="-20" r=".6" fill="#222"/><circle cx="1.3" cy="-20" r=".6" fill="#222"/>
      <path d="M-2.8 -18.4 q-1.4 1.8 -3 1.4 M2.8 -18.4 q1.4 1.8 3 1.4" stroke="#c98a3a" stroke-width="1.1" fill="none"/>
      <path d="M-3.8 -20.4 a3.8 3.8 0 0 1 7.6 0z" fill="#9aa5ad"/>
    </g></g>
    <g class="hv-shield"><ellipse cx="62" cy="150" rx="8" ry="15" fill="#a33a2a" stroke="#3d2b1c" stroke-width="1.2" transform="rotate(30 62 150)"/></g>
    <text x="160" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Georgia,serif" class="hv-cap">The sacred geese save Rome!</text>
  </svg>`;
}
function vignetteGreek() {
  const rower = (x, d) => `<g class="hv-rower" style="animation-delay:${d}s" transform="translate(${x},104)">
    <circle cx="0" cy="-20" r="7" fill="#f0c9a0"/><path d="M-7 -24 q7 -9 14 0z" fill="#3d2b1c"/><circle cx="6.4" cy="-19" r="2.2" fill="#f4e6a8" stroke="#c9a227" stroke-width=".6"/>
    <path d="M-7 -12 h14 v14 h-14z" fill="#2f5f9a"/><g class="hv-oar"><line x1="4" y1="-6" x2="-26" y2="40" stroke="#caa36a" stroke-width="3" stroke-linecap="round"/><path d="M-26 40 l-6 10 l8 -2z" fill="#caa36a"/></g></g>`;
  return `<svg class="hv hv-greek" viewBox="0 0 320 190" aria-hidden="true">
    <rect width="320" height="190" fill="#f6d3a0"/><rect y="128" width="320" height="62" fill="#2f7fa8"/>
    <path d="M0 140 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="#bfe3f5" stroke-width="2" fill="none" class="hv-waves"/>
    <path d="M10 106 L230 106 Q222 132 196 136 L40 136 Q20 132 6 96 Z" fill="#7a4a24" stroke="#4a2c14" stroke-width="1.5"/><path d="M18 118 h200" stroke="#c9a227" stroke-width="3"/>
    <circle cx="214" cy="114" r="4" fill="#fff"/><circle cx="214" cy="114" r="1.8" fill="#222"/>
    ${rower(50, 0)}${rower(100, .12)}${rower(150, .24)}
    <g transform="translate(196,40)"><line x1="0" y1="0" x2="0" y2="66" stroke="#5a3a1c" stroke-width="4"/><circle cx="0" cy="18" r="7" fill="#f0c9a0"/><path d="M-6 26 h12 v22 h-12z" fill="#a33a2a"/><path d="M-8 32 h16 M-8 42 h16" stroke="#c9a227" stroke-width="2.4"/><path d="M-3 16 q3 3 6 0" stroke="#5a2a1a" stroke-width="1.2" fill="none"/></g>
    <text x="250" y="34" font-size="18" font-weight="700" fill="#7a3b8a" class="hv-sad">♪?</text>
    <text x="150" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#4a2c14" font-family="Georgia,serif" class="hv-word">ῥυππαπαῖ! Row!</text>
    <text x="160" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Georgia,serif" class="hv-cap">Wax in their ears, the crew row past the Sirens!</text>
  </svg>`;
}
/* show the close-up over the scene; it fades away by itself (tap to close it sooner) */
function celebrate(el) {
  const svg = el.querySelector('svg.hs'); if (!svg || el.querySelector('.hv-wrap')) return;
  const box = document.createElement('div'); box.className = 'hv-wrap';
  box.innerHTML = svg.classList.contains('hs-latin') ? vignetteLatin() : vignetteGreek();
  el.style.position = 'relative'; el.appendChild(box);
  const go = () => { box.classList.add('out'); setTimeout(() => box.remove(), 500); };
  box.onclick = go;
  setTimeout(go, 3200);
}
window.HangmanScene = { html: isGreek => isGreek ? greek() : latin(), update, celebrate };
})();
