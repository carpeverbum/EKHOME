/* =====================================================================
   FLAIR: the living parts of each game's scene. Loaded by redi.js on
   every game page (never on the homepages). No sound, no libraries.

   - A small character in the corner reacts to right and wrong answers
     (a Roman legionary on Latin pages, Athena's owl on Greek pages).
   - Someone (or something) walks across the scenery: a legionary, a
     hoplite, a ship on the sea scenes, a chariot at the races, a camel
     by the pyramids.
   - The scene glows when you get an answer right.
   - Escape rooms: the sky darkens as the clock runs down and warms up
     as you find letters (Odysseus: the storm clears).
   - Finishing a game sets off a celebration.
   - Scores bounce when they change.
   It only watches the page; it never changes how a game works.
   Everything is skipped when the computer asks for reduced motion,
   except the character's face, which changes without moving.
   ===================================================================== */
(function () {
  if (window.__ekFlair) return; window.__ekFlair = true;
  var link = document.querySelector('link[href*="shared/scenes/"]');
  if (!link) return;
  var SCENE = (link.getAttribute('href').match(/scenes\/([a-z-]+)\.css/) || [])[1] || '';
  var GREEK = /\/greek\//.test(location.pathname);
  var CALM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- styles ---------------- */
  var css = [
    '.ek-layer{position:fixed;inset:0;z-index:-1;pointer-events:none}',
    '.ek-mood{transition:opacity 1.2s ease,background 1.2s ease;opacity:0}',
    '.ek-glow{opacity:0;background:radial-gradient(ellipse at 50% 0%,rgba(255,214,110,.55),rgba(255,214,110,0) 70%)}',
    '.ek-glow.on{animation:ekGlow 1.1s ease-out}',
    '.ek-glow.bad{background:radial-gradient(ellipse at 50% 0%,rgba(120,110,130,.35),rgba(120,110,130,0) 70%)}',
    '@keyframes ekGlow{0%{opacity:0}25%{opacity:1}100%{opacity:0}}',
    '.ek-dawn{opacity:0;transition:opacity 1.6s ease;background:linear-gradient(180deg,rgba(255,200,90,.45),rgba(255,236,170,.25) 45%,rgba(255,255,255,0) 80%)}',
    '.ek-dawn.on{opacity:1}',
    /* walker */
    '.ek-walk{position:fixed;left:0;bottom:calc(min(58vh,460px)*.055);z-index:-1;pointer-events:none;height:56px;animation:ekWalk var(--dur,60s) linear infinite;will-change:transform}',
    '.ek-walk.sea{bottom:calc(min(58vh,460px)*.045);height:64px}',
    '.ek-walk svg{height:100%;width:auto;display:block}',
    '.ek-walk.rev svg{transform:scaleX(-1)}',
    '.ek-walk .legs path:nth-child(odd){animation:ekStep .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:top center}',
    '.ek-walk .legs path:nth-child(even){animation:ekStep .5s ease-in-out infinite alternate-reverse;transform-box:fill-box;transform-origin:top center}',
    '.ek-walk .bob{animation:ekBob .5s ease-in-out infinite alternate}',
    '.ek-walk .rock{animation:ekRock 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}',
    '.ek-walk .oars path{animation:ekStep .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:top center}',
    '@keyframes ekWalk{from{transform:translateX(-160px)}to{transform:translateX(calc(100vw + 40px))}}',
    '.ek-walk.rev{animation-name:ekWalkRev}',
    '@keyframes ekWalkRev{from{transform:translateX(calc(100vw + 40px))}to{transform:translateX(-160px)}}',
    '@keyframes ekStep{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}',
    '@keyframes ekBob{from{transform:translateY(0)}to{transform:translateY(-2px)}}',
    '@keyframes ekRock{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}',
    /* the character in the corner */
    '.ek-pal{position:fixed;left:14px;bottom:12px;width:86px;z-index:40;pointer-events:none;display:none}',
    '.ek-pal.show{display:block}',
    '.ek-pal svg{width:86px;height:auto;display:block;filter:drop-shadow(0 4px 6px rgba(60,40,10,.25))}',
    '.ek-pal .face>g{display:none}.ek-pal[data-f="idle"] .f-idle,.ek-pal[data-f="happy"] .f-happy,.ek-pal[data-f="sad"] .f-sad,.ek-pal[data-f="cheer"] .f-cheer{display:inline}',
    '.ek-pal[data-f="happy"] svg{animation:ekHop .5s ease-out}',
    '.ek-pal[data-f="cheer"] svg{animation:ekHop .55s ease-out 3}',
    '.ek-pal[data-f="sad"] svg{animation:ekShake .45s ease-in-out}',
    '.ek-pal .blink{animation:ekBlink 5s infinite;transform-box:fill-box;transform-origin:center}',
    '@keyframes ekBlink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}',
    '@keyframes ekHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-14px)}}',
    '@keyframes ekShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    '.ek-say{position:absolute;left:70px;bottom:78px;white-space:nowrap;background:#fffdf7;border:2px solid #c07a22;border-radius:14px;padding:4px 12px;font:700 1rem/1.3 var(--f-latin,Georgia,serif);color:#5a2a10;box-shadow:0 3px 0 rgba(138,82,18,.35);opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s}',
    '.ek-say::after{content:"";position:absolute;left:14px;bottom:-9px;border:8px solid transparent;border-top-color:#c07a22;border-bottom:0}',
    '.ek-say.on{opacity:1;transform:none}',
    '.ek-confetti{position:fixed;inset:0;pointer-events:none;z-index:99;overflow:hidden}',
    /* the guide can be tapped for a tip; long sayings wrap */
    '.ek-pal svg{pointer-events:auto;cursor:pointer}',
    '.ek-say.long{white-space:normal;width:min(260px,40vw);font:600 .95rem/1.35 var(--f-body,system-ui,sans-serif)}',
    /* ambient motion: smoke from Vesuvius, waves on the sea, torchlight, drifting clouds */
    '.ek-amb{position:fixed;pointer-events:none;z-index:-1}',
    '.ek-plume{--sh:min(58vh,460px);left:calc(var(--sh)*240/460*560/560 - 30px);bottom:calc(var(--sh)*.5);width:60px;height:calc(var(--sh)*.5)}',
    '.ek-plume i{position:absolute;left:18px;bottom:0;width:26px;height:26px;border-radius:50%;background:rgba(150,140,150,.55);animation:ekSmoke 9s linear infinite;opacity:0}',
    '.ek-plume i:nth-child(2){animation-delay:-3s}.ek-plume i:nth-child(3){animation-delay:-6s}',
    '@keyframes ekSmoke{0%{transform:translate(0,0) scale(.6);opacity:0}15%{opacity:.8}100%{transform:translate(30px,calc(var(--sh)*-.42)) scale(2.6);opacity:0}}',
    '.ek-waves{left:0;right:0;bottom:0;height:calc(min(58vh,460px)*.13);background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%2730%27%3E%3Cpath d=%27M0 12q15-8 30 0t30 0 30 0 30 0%27 fill=%27none%27 stroke=%27white%27 stroke-opacity=%27.55%27 stroke-width=%272%27/%3E%3Cpath d=%27M-15 24q15-8 30 0t30 0 30 0 30 0 30 0%27 fill=%27none%27 stroke=%27white%27 stroke-opacity=%27.35%27 stroke-width=%272%27/%3E%3C/svg%3E") repeat-x 0 0/120px 30px;animation:ekWaves 14s linear infinite}',
    '@keyframes ekWaves{from{background-position:0 0}to{background-position:-240px 0}}',
    '.ek-torch{bottom:0;width:38vw;height:70vh;background:radial-gradient(ellipse at 50% 80%,rgba(255,170,60,.28),rgba(255,170,60,0) 65%);animation:ekFlicker 2.6s ease-in-out infinite alternate}',
    '.ek-torch.l{left:-8vw}.ek-torch.r{right:-8vw;animation-delay:-1.3s}',
    '@keyframes ekFlicker{0%{opacity:.55}30%{opacity:.85}55%{opacity:.6}80%{opacity:.95}100%{opacity:.7}}',
    '.ek-cloud{top:3vh;left:0;width:150px;height:56px;opacity:.75;animation:ekCloud var(--dur,150s) linear infinite}',
    '.ek-cloud svg{width:100%;height:100%}',
    '@keyframes ekCloud{from{transform:translateX(-200px)}to{transform:translateX(calc(100vw + 40px))}}',
    '@media (max-width:760px){.ek-plume{--sh:min(38vh,300px)}.ek-waves{height:calc(min(38vh,300px)*.13)}.ek-cloud{width:100px;height:38px}}',
    'html.ek-nox .ek-cloud{display:none}html.ek-nox .ek-torch{opacity:.9}',
    '@media (max-width:760px){.ek-walk{height:40px}}',
    '@media print{.ek-layer,.ek-walk,.ek-pal,.ek-amb{display:none!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(cls, html) { var d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; document.body.appendChild(d); return d; }

  /* ---------------- layers over the scenery (behind the page) ---------------- */
  var mood = el('ek-layer ek-mood');
  var dawn = el('ek-layer ek-dawn');
  var glow = el('ek-layer ek-glow');

  /* ---------------- walkers ---------------- */
  var SEA = { odysseus: 1, 'naval-roman': 1, 'naval-greek': 1, harbour: 1, 'greek-harbour': 1 };
  var NONE = { 'storm-rome': 1, 'storm-olympus': 1, 'olympus-gold': 1, 'labyrinth-roman': 1, knossos: 1 };
  var W = {
    soldier: function (greek) {
      var shield = greek
        ? '<circle cx="15" cy="34" r="12" fill="#f2b53b" stroke="#7a4a10" stroke-width="1.6"/><circle cx="15" cy="34" r="9.5" fill="#c8352b"/><path d="M10 39 15 28 20 39" fill="none" stroke="#f2b53b" stroke-width="2"/>'
        : '<rect x="5" y="22" width="15" height="25" rx="3" fill="#c8352b" stroke="#7a1a12" stroke-width="1.5"/><circle cx="12.5" cy="34.5" r="3" fill="#f2b53b"/>';
      var helmet = greek
        ? '<path d="M22 10q0-9 9-9t9 9v6h-4v-5h-10v5h-4z" fill="#d9a441" stroke="#8a6010" stroke-width="1.2"/><path d="M20 4q11-10 22 0q-11-4-22 0z" fill="#2f7fc1"/>'
        : '<path d="M22 10q0-9 9-9t9 9v4h-18z" fill="#cfd4dc" stroke="#6c7480" stroke-width="1.2"/><path d="M25 2q6-8 12 0" fill="none" stroke="#c8352b" stroke-width="4" stroke-linecap="round"/>';
      return '<svg viewBox="0 0 56 72"><g class="legs"><path d="M27 50v18h5" stroke="#e8b98a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 50v18h5" stroke="#d9a070" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="bob">' +
        '<path d="M50 4v60" stroke="#7a4f22" stroke-width="2.4"/><path d="M47 6l3-8 3 8z" fill="#cfd4dc"/>' +
        '<rect x="23" y="22" width="18" height="30" rx="4" fill="' + (greek ? '#f3e6c8' : '#b8352b') + '" stroke="#5a2414" stroke-width="1.2"/><path d="M23 46h18l2 8H21z" fill="' + (greek ? '#f3e6c8' : '#b8352b') + '" stroke="#5a2414" stroke-width="1.2"/>' + '<rect x="23" y="34" width="18" height="4" fill="#8a5a2a"/>' +
        '<circle cx="31" cy="12" r="8" fill="#f1c9a0"/><circle cx="35" cy="12" r="1.3" fill="#2a1e18"/>' + helmet + '<path d="M41 30l9 0" stroke="#f1c9a0" stroke-width="4" stroke-linecap="round"/>' + shield + '</g></svg>';
    },
    ship: function () {
      return '<svg viewBox="0 0 120 72"><g class="rock"><path d="M60 6v46" stroke="#5a2414" stroke-width="2.4"/><path d="M38 8h44q4 18-2 34H40q-6-16-2-34z" fill="#fffaf0" stroke="#b08a4a" stroke-width="1.6"/><rect x="56" y="9" width="8" height="32" fill="#c8352b"/>' +
        '<path d="M6 50q54 14 108 0l-8 12q-46 10-92 0z" fill="#8a3a24" stroke="#5a2414" stroke-width="1.6"/><path d="M114 50q8-4 6-16" fill="none" stroke="#5a2414" stroke-width="2.4"/><circle cx="18" cy="55" r="2" fill="#fff"/>' +
        '<g class="oars"><path d="M30 60l-6 10" stroke="#5a2414" stroke-width="1.6"/><path d="M44 62l-6 10" stroke="#5a2414" stroke-width="1.6"/><path d="M58 62l-6 10" stroke="#5a2414" stroke-width="1.6"/><path d="M72 62l-6 10" stroke="#5a2414" stroke-width="1.6"/><path d="M86 60l-6 10" stroke="#5a2414" stroke-width="1.6"/></g></g></svg>';
    },
    chariot: function () {
      return '<svg viewBox="0 0 120 72"><g transform="translate(120 0) scale(-1 1)"><g class="bob"><path d="M8 34q14-16 34-12l10 8q2 10-6 12H22q-8 0-14-8z" fill="#f4efe6" stroke="#8a7a62" stroke-width="1.4"/><path d="M10 34q-6-10 0-18l6 6" fill="#f4efe6" stroke="#8a7a62" stroke-width="1.4"/><circle cx="12" cy="22" r="1.4" fill="#2a1e18"/><path d="M18 18q8-6 14 2" fill="none" stroke="#c8352b" stroke-width="3"/>' +
        '<path d="M50 40h26" stroke="#7a4f22" stroke-width="2.4"/><path d="M74 26h22v20H74z" fill="#c8352b" stroke="#7a1a12" stroke-width="1.4"/><circle cx="86" cy="12" r="6" fill="#f1c9a0"/><path d="M82 18h8v10h-8z" fill="#2f7fc1"/><path d="M80 22l-30 14" stroke="#7a4f22" stroke-width="1.2"/></g>' +
        '<g class="legs"><path d="M20 42l-4 18" stroke="#8a7a62" stroke-width="3" stroke-linecap="round"/><path d="M28 42l4 18" stroke="#8a7a62" stroke-width="3" stroke-linecap="round"/><path d="M38 42l-4 18" stroke="#8a7a62" stroke-width="3" stroke-linecap="round"/><path d="M44 42l4 18" stroke="#8a7a62" stroke-width="3" stroke-linecap="round"/></g>' +
        '<circle cx="86" cy="54" r="12" fill="none" stroke="#7a4f22" stroke-width="3"/><path d="M86 42v24M74 54h24" stroke="#7a4f22" stroke-width="1.6"/></g></svg>';
    },
    camel: function () {
      return '<svg viewBox="0 0 110 72"><g transform="translate(110 0) scale(-1 1)"><g class="bob"><path d="M14 22q-4-10 6-12l6 4q0 8 6 12q8-20 20-10q10-14 22 0q8 6 10 18q2 8-6 8H30q-10 0-14-10z" fill="#d8a85e" stroke="#8a6230" stroke-width="1.6"/><circle cx="17" cy="15" r="1.4" fill="#2a1e18"/><path d="M84 30q10 0 12 8" fill="none" stroke="#8a6230" stroke-width="2"/></g>' +
        '<g class="legs"><path d="M34 44v24" stroke="#8a6230" stroke-width="4" stroke-linecap="round"/><path d="M42 44v24" stroke="#a07a40" stroke-width="4" stroke-linecap="round"/><path d="M70 44v24" stroke="#8a6230" stroke-width="4" stroke-linecap="round"/><path d="M78 44v24" stroke="#a07a40" stroke-width="4" stroke-linecap="round"/></g></g></svg>';
    }
  };
  var walker = null;
  if (!CALM && !NONE[SCENE]) {
    var kind = SEA[SCENE] ? 'ship' : (SCENE === 'circus' || SCENE === 'hippodrome') ? 'chariot' : SCENE === 'pyramid' ? 'camel' : 'soldier';
    walker = el('ek-walk' + (kind === 'ship' ? ' sea' : '') + (Math.random() < .5 ? ' rev' : ''), W[kind](GREEK));
    walker.style.setProperty('--dur', (kind === 'chariot' ? 16 : kind === 'ship' ? 70 : 55) + 's');
    walker.style.animationDelay = (-Math.random() * 30).toFixed(1) + 's';
  }

  /* ---------------- ambient motion (never when reduced motion is asked for) ---------------- */
  var TORCH = { 'labyrinth-roman': 1, knossos: 1, sibyl: 1, saturn: 1, colosseum: 1, pyramid: 0 };
  var INDOOR = { atrium: 1, 'library-roman': 1, ludus: 1, taberna: 1, fabrica: 1, academy: 1, 'greek-school': 1, 'labyrinth-roman': 1, knossos: 1, sibyl: 1, 'storm-rome': 1, 'storm-olympus': 1, pompeii: 1, saturn: 1, odysseus: 1 };
  if (!CALM) {
    if (SCENE === 'pompeii') el('ek-amb ek-plume', '<i></i><i></i><i></i>');
    if (SEA[SCENE]) el('ek-amb ek-waves');
    if (TORCH[SCENE]) { el('ek-amb ek-torch l'); el('ek-amb ek-torch r'); }
    if (!INDOOR[SCENE] && !TORCH[SCENE]) {
      var CLOUD = '<svg viewBox="0 0 150 56"><path d="M20 50a16 16 0 0 1 4-31 24 24 0 0 1 44-8 18 18 0 0 1 32 4 16 16 0 0 1 30 14 12 12 0 0 1-6 21z" fill="#fff"/></svg>';
      [[150, -20, '3vh'], [210, -120, '11vh']].forEach(function (c) {
        var d = el('ek-amb ek-cloud', CLOUD); d.style.setProperty('--dur', c[0] + 's'); d.style.animationDelay = c[1] + 's'; d.style.top = c[2];
      });
    }
  }

  /* ---------------- the character in the corner ---------------- */
  var LEGIONARY = '<svg viewBox="0 0 100 110" aria-hidden="true">' +
    '<path d="M18 110q0-30 32-30t32 30z" fill="#b8352b" stroke="#6a1a12" stroke-width="2"/><path d="M34 84h32v10H34z" fill="#cfd4dc" stroke="#6c7480" stroke-width="1.5"/>' +
    '<circle cx="50" cy="52" r="28" fill="#f1c9a0" stroke="#b5835a" stroke-width="2"/>' +
    '<path d="M20 48q0-34 30-34t30 34h-8q0-22-22-22t-22 22z" fill="#cfd4dc" stroke="#6c7480" stroke-width="2"/><path d="M22 48h8v22q-8-4-8-12z M78 48h-8v22q8-4 8-12z" fill="#cfd4dc" stroke="#6c7480" stroke-width="1.6"/>' +
    '<path d="M30 16q20-22 40 0" fill="none" stroke="#c8352b" stroke-width="10" stroke-linecap="round"/><path d="M33 14q17-16 34 0" fill="none" stroke="#e05040" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="36" cy="62" r="5" fill="#f4a0a0" opacity=".6"/><circle cx="64" cy="62" r="5" fill="#f4a0a0" opacity=".6"/>' +
    '<g class="face">' +
      '<g class="f-idle"><g class="blink"><circle cx="41" cy="52" r="3.4" fill="#2a1e18"/><circle cx="59" cy="52" r="3.4" fill="#2a1e18"/></g><path d="M43 66q7 4 14 0" fill="none" stroke="#6a3a20" stroke-width="2.4" stroke-linecap="round"/></g>' +
      '<g class="f-happy"><path d="M37 53q4-5 8 0M55 53q4-5 8 0" fill="none" stroke="#2a1e18" stroke-width="2.6" stroke-linecap="round"/><path d="M41 63q9 10 18 0z" fill="#7a2a20"/></g>' +
      '<g class="f-sad"><circle cx="41" cy="53" r="3.2" fill="#2a1e18"/><circle cx="59" cy="53" r="3.2" fill="#2a1e18"/><path d="M36 46l8 3M64 46l-8 3" stroke="#2a1e18" stroke-width="2" stroke-linecap="round"/><path d="M43 69q7-6 14 0" fill="none" stroke="#6a3a20" stroke-width="2.4" stroke-linecap="round"/><path d="M70 40q4 6 0 8q-4-2 0-8z" fill="#7cc0ea"/></g>' +
      '<g class="f-cheer"><path d="M37 53q4-5 8 0M55 53q4-5 8 0" fill="none" stroke="#2a1e18" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="50" cy="66" rx="8" ry="6" fill="#7a2a20"/><path d="M8 40l6 4M10 28l7 6M92 40l-6 4M90 28l-7 6" stroke="#f2b53b" stroke-width="3" stroke-linecap="round"/></g>' +
    '</g></svg>';
  var OWL = '<svg viewBox="0 0 100 110" aria-hidden="true">' +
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
      '<g class="f-cheer"><path d="M31 50q7-8 14 0M55 50q7-8 14 0" fill="none" stroke="#2a1e18" stroke-width="3" stroke-linecap="round"/><path d="M12 56q-8-10-2-20M88 56q8-10 2-20" fill="none" stroke="#8a6a42" stroke-width="6" stroke-linecap="round"/><path d="M6 24l5 4M94 24l-5 4M50 6v7" stroke="#f2b53b" stroke-width="3" stroke-linecap="round"/></g>' +
    '</g></svg>';
  var WORDS = GREEK
    ? { happy: ['εὖ γε!', 'καλῶς!', 'ὀρθῶς!', 'εὖ!'], sad: ['οἴμοι!', 'αὖθις πειρῶ.', 'φεῦ!'], cheer: ['νενίκηκας!', 'ἀλαλαί!', 'ἄριστα!'] }
    : { happy: ['Optime!', 'Euge!', 'Bene!', 'Recte!'], sad: ['Eheu!', 'Iterum tempta!', 'Vae!'], cheer: ['Io triumphe!', 'Vicisti!', 'Optime!'] };
  function guideSVG() { return window.EK && EK.guide ? EK.guide.svg : (GREEK ? OWL : LEGIONARY); }
  var pal = el('ek-pal', guideSVG() + '<div class="ek-say" aria-hidden="true"></div>');
  var palFromEK = !!(window.EK && EK.guide);
  window.addEventListener('ek-ready', function () {
    if (palFromEK || !window.EK || !EK.guide) return; palFromEK = true;
    var old = pal.querySelector('svg'); var tmp = document.createElement('div'); tmp.innerHTML = EK.guide.svg;
    if (old && tmp.firstChild) pal.replaceChild(tmp.firstChild, old);
  });
  pal.setAttribute('data-f', 'idle');
  var say = pal.querySelector('.ek-say'), palTimer = 0;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function feel(f, ms, text) {
    pal.setAttribute('data-f', 'idle'); void pal.offsetWidth; /* restart the hop */
    pal.setAttribute('data-f', f);
    say.textContent = text || pick(WORDS[f]); say.classList.toggle('long', !!text); say.classList.add('on');
    clearTimeout(palTimer);
    palTimer = setTimeout(function () { pal.setAttribute('data-f', 'idle'); say.classList.remove('on'); }, ms || 1600);
  }
  /* only show the character where it has room beside the page */
  var asked = false;
  function placePal() {
    var m = document.querySelector('main') || document.body.firstElementChild;
    var left = m ? m.getBoundingClientRect().left : 0;
    var room = left > 108 || window.innerWidth - (m ? m.getBoundingClientRect().right : innerWidth) > 108;
    /* panels inside main can sit closer to the edge than main itself */
    var p = document.querySelector('main .panel, .panel');
    if (p) room = room && p.getBoundingClientRect().left > 108;
    pal.classList.toggle('show', asked && room && window.innerWidth >= 1000);
  }
  window.addEventListener('resize', placePal);
  /* tap the guide for a tip */
  pal.addEventListener('click', function () { if (window.EK && EK.nextTip) feel('happy', 6500, EK.guide.name + ': ' + EK.nextTip()); });
  /* the guide says hello when a game opens (on screens wide enough to show it) */
  function hello() {
    if (!window.EK || !EK.guide) { window.addEventListener('ek-ready', function h() { window.removeEventListener('ek-ready', h); hello(); }); return; }
    var t = document.querySelector('.topbar .brand, header.top h1');
    var name = '';
    if (t) { var c = t.cloneNode(true); [].forEach.call(c.querySelectorAll('small, .lvbadge, svg'), function (x) { x.remove(); }); name = c.textContent.replace(/[^A-Za-z\u00C0-\u024F\u0370-\u03FF\u1F00-\u1FFF\s’',!?-]/g, '').replace(/\s+/g, ' ').trim(); }
    asked = true; placePal();
    if (pal.classList.contains('show')) feel('happy', 4200, EK.guide.hello + (name ? ' Let’s play ' + name + '.' : '') + ' Tap me for a tip.');
  }
  var wrongRun = 0;

  /* ---------------- glow and mood ---------------- */
  function pulse(good) {
    if (CALM) return;
    glow.classList.remove('on', 'bad'); void glow.offsetWidth;
    if (!good) glow.classList.add('bad');
    glow.classList.add('on');
  }
  /* escape rooms: what deepens as the clock runs down */
  var TIME = {
    pompeii: '80,60,60', saturn: '25,30,80', 'labyrinth-roman': '40,30,20', sibyl: '30,50,40', colosseum: '120,60,20', forum: '70,40,80',
    odysseus: '60,70,90', 'troy-horse': '30,30,70', thermopylae: '110,50,20', delphi: '60,60,80', knossos: '60,30,20', marathon: '110,60,20'
  };
  function readEscape() {
    var bar = document.querySelector('.eff-clock .bar i');
    var left = bar ? parseFloat(bar.style.width) / 100 : null;
    /* the tray of letters found so far, along the top of the escape room */
    var tray = document.querySelector('.eff-tray:not(.big)');
    var tiles = tray ? tray.querySelectorAll('.tile') : [];
    var got = tray ? tray.querySelectorAll('.tile.got').length : 0;
    var prog = tiles.length ? got / tiles.length : 0;
    var rgb = TIME[SCENE];
    if (!rgb) return;
    var a = 0;
    if (SCENE === 'odysseus') a = .26 * (1 - prog);            /* the storm clears as you find letters */
    else if (left !== null && !isNaN(left)) a = .24 * (1 - left);  /* night, ash or heat closes in */
    mood.style.background = 'linear-gradient(180deg, rgba(' + rgb + ',' + a.toFixed(3) + '), rgba(' + rgb + ',' + (a * .5).toFixed(3) + ') 60%, rgba(' + rgb + ',0))';
    mood.style.opacity = a > .01 ? '1' : '0';
    dawn.classList.toggle('on', prog >= .999 && tiles.length > 0);
  }

  /* ---------------- celebration ---------------- */
  var lastParty = 0;
  function confetti() {
    if (CALM) return;
    var c = el('ek-confetti');
    var bits = GREEK ? ['🏺', '🦉', '⭐', '🌿', '🏆'] : ['🏛️', '🦅', '⭐', '🌿', '🏆'];
    for (var i = 0; i < 60; i++) {
      var s = document.createElement('span');
      s.textContent = bits[i % bits.length];
      s.style.cssText = 'position:absolute;left:' + (Math.random() * 100) + 'vw;top:-40px;font-size:' + (18 + Math.random() * 18) + 'px;transition:transform ' + (1.8 + Math.random() * 1.6) + 's cubic-bezier(.2,.6,.4,1),opacity 3s;';
      c.appendChild(s);
    }
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      [].forEach.call(c.children, function (s) { s.style.transform = 'translate(' + ((Math.random() - .5) * 30) + 'vw,' + (105 + Math.random() * 10) + 'vh) rotate(' + (Math.random() * 720) + 'deg)'; s.style.opacity = '.2'; });
    }); });
    setTimeout(function () { c.remove(); }, 3800);
  }
  function celebrate(withConfetti) {
    var now = Date.now(); if (now - lastParty < 2500) return; lastParty = now;
    asked = true; placePal();
    feel('cheer', 3200);
    dawn.classList.add('on'); setTimeout(function () { if (!document.querySelector('.eff-cert')) dawn.classList.remove('on'); }, 6000);
    if (withConfetti) confetti();
  }
  /* games that already throw confetti: add the rest of the celebration */
  function hookUI() {
    if (!window.UI || !UI.confetti || UI.confetti.__ek) return;
    var orig = UI.confetti;
    UI.confetti = function () { var r = orig.apply(this, arguments); celebrate(false); return r; };
    UI.confetti.__ek = true;
  }

  /* ---------------- watching the page ---------------- */
  var seen = new WeakSet();
  function scan(nodes) {
    var good = false, bad = false, party = false;
    nodes.forEach(function (n) {
      if (n.nodeType !== 1 || seen.has(n)) return;
      var c = n.classList;
      if (c.contains('wrong') || (c.contains('feedback') && c.contains('bad'))) { bad = true; seen.add(n); }
      else if ((c.contains('right') && (c.contains('opt') || n.tagName === 'BUTTON')) || (c.contains('feedback') && c.contains('good'))) { good = true; seen.add(n); }
      if (c.contains('eff-cert') || n.querySelector && n.querySelector('.eff-cert')) party = 'big';
      if (!party && (c.contains('result') || (n.querySelector && n.querySelector('.result')))) party = 'small';
      if (c.contains('qbox') || c.contains('opt') || (n.querySelector && n.querySelector('.qbox,.opts,.opt'))) asked = true;
    });
    if (party) { celebrate(party === 'big'); return; }
    if (bad) { asked = true; placePal(); wrongRun++; if (wrongRun >= 2 && window.EK && EK.nextTip) { feel('sad', 6500, EK.guide.name + ': ' + EK.nextTip()); wrongRun = 0; } else feel('sad'); pulse(false); }
    else if (good) { asked = true; placePal(); wrongRun = 0; feel('happy'); pulse(true); }
  }
  var bumpSeen = new WeakMap();
  function bumpScores() {
    document.querySelectorAll('.team .sc').forEach(function (s) {
      var t = s.textContent;
      if (bumpSeen.has(s) && bumpSeen.get(s) !== t && !CALM) { s.classList.remove('ek-bump'); void s.offsetWidth; s.classList.add('ek-bump'); }
      bumpSeen.set(s, t);
    });
  }
  var queued = [], raf = 0;
  function ours(n) { return n.nodeType === 1 && n.closest && n.closest('.ek-layer,.ek-walk,.ek-pal,.ek-confetti'); }
  var mo = new MutationObserver(function (list) {
    var real = false;
    list.forEach(function (m) {
      if (ours(m.target)) return;
      real = true;
      if (m.type === 'attributes') queued.push(m.target);
      else m.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1 || ours(n)) return;
        queued.push(n);
        if (n.querySelectorAll) n.querySelectorAll('.wrong,.right,.feedback,.eff-cert,.result').forEach(function (k) { queued.push(k); });
      });
    });
    if (real && !raf) raf = requestAnimationFrame(function () {
      raf = 0; var q = queued; queued = [];
      hookUI(); scan(q); bumpScores(); readEscape(); placePal();
    });
  });
  function start() {
    hookUI();
    /* answers already on screen when we arrive are not news */
    document.querySelectorAll('.wrong,.right,.feedback.good,.feedback.bad,.eff-cert,.result').forEach(function (n) { seen.add(n); });
    asked = !!document.querySelector('.qbox,.opts');
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    bumpScores(); readEscape(); placePal();
    setTimeout(hello, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
