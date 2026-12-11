/* =====================================================================
   FAMOUS ROMANS AND GREEKS, and a FUN FACT, for each day.
   On each homepage: "Did you know?" (a fact about Rome or Greece that
   changes every day) and "Famous Roman / Greek of the day" (a portrait
   with quick facts). Clicking the famous person opens their card; reading
   it and pressing "Collect" adds them to the pupil's collection, which is
   shown in the Forum (Latin) or the Agora (Greek).
   The collection is kept in this browser only, like the rest of the
   pupil's progress.

   The facts and people are in famous-romans.js (Latin site) and
   famous-greeks.js (Greek site); load the right one before this file.
   TO ADD A FACT OR A PERSON: see those files. "look" describes the
   portrait (see EK.bust in visuals.js for the choices). Give each person a
   new id; never change an id, or pupils who collected them will lose them.
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
const KEY = GREEK ? 'greekGames-famous-v1' : 'latinGames-famous-v1';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------------- Did you know? ---------------- */
/* the facts and people are in famous-romans.js and famous-greeks.js: each site loads only its own */
const ROMAN_FACTS = root.FAMOUS_ROMAN_FACTS || [];

const GREEK_FACTS = root.FAMOUS_GREEK_FACTS || [];

/* ---------------- Famous people ----------------
   n: name in English · l: name in Latin or Greek · d: dates · from: where from
   r: what they were · k: two or three things they are famous for
   look: the portrait (see EK.bust in visuals.js) */
const ROMANS = root.FAMOUS_ROMANS || [];

const GREEKS = root.FAMOUS_GREEKS || [];

const FACTS = GREEK ? GREEK_FACTS : ROMAN_FACTS;
const PEOPLE = GREEK ? GREEKS : ROMANS;
const BY_ID = {}; PEOPLE.forEach(p => { BY_ID[p.id] = p; });

/* ---------------- today ---------------- */
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function dayNumber(d) { d = d || new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
/* a fixed shuffle, so the order is not alphabetical but is the same for everyone */
function order(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i); let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const FACT_ORDER = order(FACTS.length, GREEK ? 4242 : 1717);
const PERSON_ORDER = order(PEOPLE.length, GREEK ? 908 : 753);
function factOfDay(d) { return FACTS[FACT_ORDER[dayNumber(d) % FACTS.length]]; }
function personOfDay(d) { return PEOPLE[PERSON_ORDER[dayNumber(d) % PEOPLE.length]]; }

/* ---------------- the collection ---------------- */
function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
function save(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
const has = id => !!load()[id];
function collect(id) { const c = load(); if (!c[id] && BY_ID[id]) { c[id] = dayKey(new Date()); save(c); return true; } return false; }

const WORD = GREEK ? { one: 'Greek', many: 'Greeks', place: 'the Agora', placeHref: 'agora/', where: 'the Monument of the Heroes in your Agora' }
  : { one: 'Roman', many: 'Romans', place: 'the Forum', placeHref: 'forum/', where: 'the Hall of Statues in your Forum' };
const portrait = (p, locked) => (root.EK && root.EK.bust) ? root.EK.bust(p.look, { locked }) : '';
const isF = p => !!(p.look && p.look.f);

/* ---------------- styles ---------------- */
const CSS = `
.fx-today { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 16px; margin: 22px 0 6px; }
@media (max-width: 760px) { .fx-today { grid-template-columns: 1fr; } }
.fx-card { position: relative; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 16px; padding: 14px 16px 14px; box-shadow: 0 3px 0 #f0dcae; }
.fx-card h3 { margin: 0 0 6px; font-family: var(--f-display, Georgia, serif); color: var(--brass-2, #b35a00); font-size: 1.05rem; letter-spacing: .04em; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.fx-card h3 small { font-family: var(--f-latin, Georgia, serif); font-style: italic; font-weight: 400; color: #6b604c; letter-spacing: 0; font-size: .95rem; }
.fx-fact p { margin: 0; font-size: 1.02rem; line-height: 1.45; color: #3a3020; }
.fx-fact .fx-bulb { position: absolute; right: 12px; top: 8px; font-size: 1.6rem; opacity: .85; }
.fx-person { display: flex; gap: 14px; align-items: center; text-align: left; width: 100%; font: inherit; color: inherit; cursor: pointer; }
.fx-person:hover, .fx-person:focus-visible { border-color: var(--brass, #d8a84a); outline: none; transform: translateY(-1px); }
.fx-person .ek-bust { width: 96px; height: 106px; flex: none; }
.fx-person .fx-who { flex: 1; min-width: 0; }
.fx-person .fx-name { font-family: var(--f-display, Georgia, serif); font-size: 1.25rem; color: #7a2a10; font-weight: 700; letter-spacing: .02em; line-height: 1.15; }
.fx-person .fx-l { font-family: var(--f-latin, Georgia, serif); font-style: italic; color: #6b604c; font-size: .95rem; }
.fx-person .fx-d { font-size: .92rem; color: #3a3020; margin-top: 3px; }
.fx-person .fx-cta { display: inline-block; margin-top: 7px; font-weight: 700; font-size: .88rem; color: #fff; background: #b8352b; border-radius: 999px; padding: 4px 12px; }
.fx-person .fx-cta.got { background: #2f9e44; }
.fx-person .fx-count { font-size: .8rem; color: #6b604c; margin-top: 4px; }
html.ek-nox .fx-card { background: #2a2418; border-color: #5a4a2a; box-shadow: 0 3px 0 #5a4a2a; }
html.ek-nox .fx-fact p, html.ek-nox .fx-person .fx-d { color: #ece6d6; }
html.ek-nox .fx-person .fx-name { color: #ffb48a; }
html.ek-nox .fx-card h3 small, html.ek-nox .fx-person .fx-l, html.ek-nox .fx-person .fx-count { color: #c8bca4; }

/* the scroll: used for famous people here and for the fact files of legions and cities */
.fx-ov { position: fixed; inset: 0; z-index: 1200; background: rgba(30, 24, 12, .55); display: flex; align-items: flex-start; justify-content: center; padding: 4vh 12px; overflow: auto; }
.fx-scroll { position: relative; width: min(620px, 100%); margin: 14px 0; color: #2b2418; }
.fx-scroll .fx-paper { background: linear-gradient(90deg, #ecd9aa, #f8ecc8 12%, #fbf1d4 50%, #f8ecc8 88%, #ecd9aa); padding: 22px 30px 20px; border-left: 1px solid #c9a96a; border-right: 1px solid #c9a96a; }
.fx-scroll .fx-rod { height: 26px; border-radius: 13px; background: linear-gradient(180deg, #c99a5a, #8a5a2a 55%, #6a4220); position: relative; box-shadow: 0 3px 8px rgba(0, 0, 0, .25); margin: 0 -14px; }
.fx-scroll .fx-rod::before, .fx-scroll .fx-rod::after { content: ''; position: absolute; top: -5px; width: 22px; height: 36px; border-radius: 8px; background: radial-gradient(circle at 40% 35%, #f2c14e, #a8741a); }
.fx-scroll .fx-rod::before { left: -14px; } .fx-scroll .fx-rod::after { right: -14px; }
@media (prefers-reduced-motion: no-preference) {
  .fx-scroll .fx-paper { animation: fx-unroll .55s ease-out both; transform-origin: 50% 0; }
  @keyframes fx-unroll { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
}
.fx-scroll h2 { margin: 0; font-family: var(--f-display, Georgia, serif); color: #7a2a10 !important; font-size: 1.6rem; letter-spacing: .04em; line-height: 1.15; }
.fx-scroll .fx-sub { font-family: var(--f-latin, Georgia, serif); font-style: italic; color: #6b4a26; margin: 2px 0 0; }
.fx-scroll .fx-head { display: flex; gap: 16px; align-items: center; margin-bottom: 12px; }
.fx-scroll .fx-head .ek-bust, .fx-scroll .fx-head .fx-badge svg { width: 120px; height: 132px; flex: none; }
.fx-scroll .fx-head .fx-badge svg { width: 92px; height: 92px; }
.fx-scroll dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 0 0 10px; }
.fx-scroll dt { font-weight: 700; color: #7a4a1a; }
.fx-scroll dd { margin: 0; }
.fx-scroll h3 { font-family: var(--f-display, Georgia, serif); color: #8a3a10; font-size: 1rem; letter-spacing: .05em; margin: 12px 0 6px; }
.fx-scroll ul { margin: 0; padding-left: 20px; } .fx-scroll li { margin: 0 0 6px; line-height: 1.45; }
.fx-scroll p.fx-file { margin: 0 0 8px; line-height: 1.5; }
.fx-scroll .fx-btns { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 16px; }
.fx-btn { font: 700 1rem var(--f-body, system-ui, sans-serif); border: 0; border-radius: 10px; padding: 10px 18px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
.fx-btn.go { background: #b8352b; color: #fff6c0; box-shadow: 0 3px 0 #7a1a12; }
.fx-btn.go:hover, .fx-btn.go:focus-visible { background: #d0453a; outline: none; }
.fx-btn.plain { background: #fff6dc; color: #5a3a10; border: 2px solid #e3c88e; }
.fx-btn.plain:hover, .fx-btn.plain:focus-visible { background: #ffe9a8; outline: none; }
.fx-btn[disabled] { opacity: .6; cursor: default; }
.fx-got { text-align: center; font-weight: 700; color: #2f7a3a; margin: 12px 0 0; }
.fx-won { text-align: center; font-family: var(--f-display, Georgia, serif); color: #b35a00; letter-spacing: .06em; margin: 0 0 8px; font-size: .95rem; }

/* the collection (in the Forum and the Agora) */
.fx-coll { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.fx-coll li { margin: 0; }
.fx-coll button { width: 100%; font: inherit; color: inherit; background: #fff; border: 2px solid #f0e0b8; border-radius: 12px; padding: 8px 6px 10px; text-align: center; cursor: pointer; }
.fx-coll button:hover, .fx-coll button:focus-visible { border-color: #f2a93b; outline: none; }
.fx-coll button[disabled] { cursor: default; border-style: dashed; opacity: .7; }
.fx-coll .ek-bust { width: 84px; height: 92px; display: block; margin: 0 auto 4px; }
.fx-coll b { display: block; font-family: var(--f-display, Georgia, serif); font-size: .9rem; color: #7a2a10; line-height: 1.15; }
.fx-coll small { display: block; color: #6b604c; font-size: .78rem; }
html.ek-nox .fx-coll button { background: #2d271c; border-color: #5a4a2a; }
html.ek-nox .fx-coll b { color: #ffb48a; } html.ek-nox .fx-coll small { color: #c8bca4; }

/* small hover notes (legions and cities) */
.fx-tip { position: fixed; z-index: 1300; max-width: 280px; background: #fffaf0; color: #2b2418; border: 2px solid #e3c88e; border-radius: 10px; padding: 8px 11px; font: .9rem/1.4 var(--f-body, system-ui, sans-serif); box-shadow: 0 6px 18px rgba(0, 0, 0, .2); pointer-events: none; }
.fx-tip b { display: block; font-family: var(--f-display, Georgia, serif); color: #7a2a10; font-size: .92rem; margin-bottom: 2px; }
.fx-tip i { display: block; color: #8a6a3a; font-size: .8rem; margin-top: 4px; font-style: normal; }
[data-ff] { cursor: help; }
[data-ff].won, .won [data-ff], [data-ff][data-won] { cursor: pointer; }

/* in the homepage header: the famous person beside Progressus meus, and "res diei" on the right */
header .pm-home.fx-famous { left: calc(max(16px, env(safe-area-inset-left, 0px)) + 162px); background: none; border: 0; font: inherit; cursor: pointer; }
.pm-home.fx-famous .ek-bust { width: 112px; height: 124px; display: block; }
.pm-home.fx-famous .fx-star { position: absolute; top: 6px; right: 14px; font-size: 1.1rem; line-height: 1; color: #f2a93b; text-shadow: 0 1px 0 #fff; }
.pm-home.fx-famous.got .fx-star { color: #2f9e44; }
.fx-diei { position: absolute; top: 62px; right: max(16px, env(safe-area-inset-right, 0px)); width: var(--side-w, min(300px, calc(50vw - 330px))); z-index: 2; text-align: left; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 14px; padding: 9px 13px 10px; box-shadow: 0 3px 0 #f0dcae; }
.fx-diei h3 { margin: 0 0 3px; font-family: var(--f-display, Georgia, serif); color: var(--brass-2, #b35a00); font-size: .95rem; letter-spacing: .05em; display: flex; align-items: baseline; gap: 7px; flex-wrap: wrap; }
.fx-diei h3 small { font-family: var(--f-body, system-ui, sans-serif); font-weight: 400; color: #6b604c; letter-spacing: 0; font-size: .8rem; }
.fx-diei p { margin: 0; font-size: .9rem; line-height: 1.4; color: #3a3020; font-style: normal; font-family: var(--f-body, system-ui, sans-serif); }
html.ek-nox .fx-diei { background: #2a2418; border-color: #5a4a2a; box-shadow: 0 3px 0 #5a4a2a; }
html.ek-nox .fx-diei p { color: #ece6d6; } html.ek-nox .fx-diei h3 small { color: #c8bca4; }

.fx-look { top: 104px; }
.fx-look h3 a { color: inherit; text-decoration: none; } .fx-look h3 a:hover { text-decoration: underline; }
.fx-lrow { display: flex; gap: 6px; margin: 4px 0 5px; }
.fx-lrow input { flex: 1; min-width: 0; font: 1rem var(--f-latin, Georgia, serif); padding: 6px 10px; border: 2px solid #e3c88e; border-radius: 10px; background: #fff; color: #2b2418; }
.fx-lrow input:focus { outline: none; border-color: var(--brass, #d8a84a); }
.fx-lrow button { font-size: 1rem; border: 0; border-radius: 10px; background: #f2a93b; padding: 0 12px; cursor: pointer; box-shadow: 0 2px 0 #d0851e; }
.fx-lrow button:hover, .fx-lrow button:focus-visible { background: #ffbf55; outline: none; }
.fx-look p { font-size: .8rem; color: #6b604c; }
.fx-look .fx-ref { display: block; margin-top: 6px; font-size: .82rem; font-weight: 700; color: #b35a00; text-decoration: none; } .fx-look .fx-ref:hover { text-decoration: underline; }
html.ek-nox .fx-lrow input { background: #1e1a12; color: #ece6d6; border-color: #5a4a2a; } html.ek-nox .fx-look p { color: #c8bca4; } html.ek-nox .fx-look .fx-ref { color: #f2a93b; }
/* the Greek site: a pop-up Greek keyboard under the lookup box */
.fx-gkb { position: absolute; top: calc(100% + 6px); right: 0; width: 300px; z-index: 5; background: #fffdf7; border: 2px solid #f0dcae; border-radius: 12px; padding: 7px; box-shadow: 0 6px 18px rgba(120, 90, 30, .2); display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; user-select: none; }
.fx-gkb[hidden] { display: none; }
.fx-gkb button { font: 1.1rem 'Gentium Book Plus', var(--f-latin, Georgia, serif); line-height: 1.05; padding: 3px 0 1px; border: 1px solid #e3c88e; border-radius: 7px; background: #fff; color: #2b2418; cursor: pointer; box-shadow: 0 2px 0 #e3c88e; }
.fx-gkb button small { display: block; font: .58rem var(--f-body, system-ui, sans-serif); color: #8a7b5c; }
.fx-gkb button:hover { border-color: #f2a93b; } .fx-gkb button:active { transform: translateY(2px); box-shadow: none; }
.fx-gkb .w2 { grid-column: span 2; font-size: .85rem; }
.fx-gkb .fx-gnote { grid-column: 1 / -1; font-size: .72rem; color: #6b604c; margin: 2px 0 0; }
html.ek-nox .fx-gkb { background: #2a2418; border-color: #5a4a2a; } html.ek-nox .fx-gkb button { background: #1e1a12; color: #ece6d6; border-color: #5a4a2a; }


/* the Seasonal tile: translucent until its festival is in season */
.door.fx-season { background: linear-gradient(180deg, #fff, #e8f6e4); border-style: dashed; cursor: pointer; }
.door.fx-season.live { border: 2px solid #2f9e44; box-shadow: 0 0 0 4px rgba(47,158,68,.15); }
.door.fx-season.off { opacity: .55; filter: saturate(.55); }
.door.fx-season.off:hover { opacity: .8; }
.door.fx-season .count { font-size: .85rem; color: var(--muted, #6b604c); }
html.ek-nox .door.fx-season { background: #24301f; }
/* Res diei: a marble stone that turns over */
.fx-stone { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; perspective: 900px; min-height: 250px; display: block; width: 100%; text-align: center; border-radius: 16px; }
.fx-stone:focus-visible { outline: 3px solid var(--brass, #d8a84a); outline-offset: 3px; }
.fx-sin { position: relative; display: block; width: 100%; height: 100%; min-height: 250px; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.3, .7, .3, 1); }
.fx-stone.on .fx-sin { transform: rotateY(180deg); }
.fx-stone:hover .fx-sin { transform: rotateY(-6deg); } .fx-stone.on:hover .fx-sin { transform: rotateY(174deg); }
@media (prefers-reduced-motion: reduce) { .fx-sin { transition: none; } .fx-stone:hover .fx-sin { transform: none; } .fx-stone.on:hover .fx-sin { transform: rotateY(180deg); } }
.fx-face { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 20px 18px; border-radius: 10px; backface-visibility: hidden; -webkit-backface-visibility: hidden;
  border: 1px solid #b9b2a4; box-shadow: inset 0 0 0 6px rgba(255, 255, 255, .35), inset 0 0 0 7px rgba(120, 110, 95, .35), 0 6px 14px rgba(60, 50, 30, .22);
  background:
    linear-gradient(115deg, transparent 38%, rgba(140, 130, 115, .35) 39%, transparent 41%),
    linear-gradient(160deg, transparent 62%, rgba(150, 140, 125, .28) 63%, transparent 64.5%),
    linear-gradient(35deg, transparent 18%, rgba(160, 150, 135, .22) 19%, transparent 20.5%),
    radial-gradient(ellipse at 25% 20%, #ffffff 0%, transparent 55%),
    radial-gradient(ellipse at 80% 85%, #ddd6c8 0%, transparent 60%),
    linear-gradient(180deg, #f4f1ea, #e6e0d4); }
.fx-back { transform: rotateY(180deg); background:
    radial-gradient(ellipse at 70% 15%, #ffffff 0%, transparent 55%),
    linear-gradient(140deg, transparent 70%, rgba(150, 140, 125, .25) 71%, transparent 72.5%),
    linear-gradient(180deg, #f3efe6, #e4ddcf); }
.fx-carve { font-family: 'Cinzel', Georgia, serif; font-weight: 700; font-size: 1.9rem; letter-spacing: .14em; color: #8f8778; text-shadow: 0 1px 0 #ffffff, 0 -1px 0 rgba(70, 60, 45, .55); line-height: 1.2; padding: 10px 6px; border-top: 2px solid rgba(143, 135, 120, .55); border-bottom: 2px solid rgba(143, 135, 120, .55); }
.fx-hint { font-size: .78rem; color: #7a7262; font-family: var(--f-body, system-ui, sans-serif); }
.fx-bh { font-family: 'Cinzel', Georgia, serif; font-weight: 700; letter-spacing: .1em; color: #7a6a52; font-size: .95rem; }
.fx-bt { font-size: .98rem; line-height: 1.45; color: #2b2418; font-family: var(--f-body, system-ui, sans-serif); }
html.ek-nox .fx-face { filter: brightness(.82); }

@media (max-width: 1180px) {
  header { padding-top: 64px; }
  header .pm-home { position: static; display: inline-flex; vertical-align: top; margin: 0 6px 4px; }
  header .pm-home.fx-famous { position: relative; left: auto; }
  .pm-home.fx-famous .ek-bust { width: 92px; height: 100px; }
  .fx-diei { position: static; width: auto; max-width: 560px; margin: 4px auto 14px; }
}
@media print { .fx-ov { position: static; background: none; } }
`;
function addCSS() {
  if (document.getElementById('fx-css')) return;
  const st = document.createElement('style'); st.id = 'fx-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
}

/* ---------------- the homepage panel ---------------- */
function homeHTML() {
  addCSS();
  const f = factOfDay(), p = personOfDay(), got = has(p.id), n = Object.keys(load()).filter(id => BY_ID[id]).length;
  return `<section class="fx-today" aria-label="Today">
    <div class="fx-card fx-fact"><span class="fx-bulb" aria-hidden="true">💡</span><h3>Did you know? <small>${GREEK ? 'ἆρ’ οἶσθα;' : 'scīsne?'}</small></h3><p>${esc(f)}</p></div>
    <button type="button" class="fx-card fx-person" data-fx-person="${esc(p.id)}" aria-label="Famous ${WORD.one} of the day: ${esc(p.n)}. Open to read about ${isF(p) ? 'her' : 'him'}${got ? '' : ' and collect ' + (isF(p) ? 'her' : 'him')}.">
      ${portrait(p)}<span class="fx-who"><h3>Famous ${WORD.one} of the day <small>${esc(fixLabel(p))}</small></h3>
      <span class="fx-name">${esc(p.n)}</span> <span class="fx-l">${esc(p.l)}</span>
      <div class="fx-d">${esc(p.d)} · ${esc(p.r)}</div>
      <span class="fx-cta${got ? ' got' : ''}">${got ? '✓ In your collection: read again' : `Read about ${isF(p) ? 'her' : 'him'} and collect ${isF(p) ? 'her' : 'him'}`}</span>
      <div class="fx-count">${n} of ${PEOPLE.length} famous ${WORD.many} collected · a new one every day</div></span>
    </button>
  </section>`;
}
/* the Latin or Greek label, for a man or a woman */
function fixLabel(p) { return GREEK ? (isF(p) ? 'ἡ ἔνδοξος τῆς ἡμέρας' : 'ὁ ἔνδοξος τῆς ἡμέρας') : (isF(p) ? 'fēmina illūstris hodiē' : 'vir illūstris hodiē'); }

/* ---------------- the person's card, on a scroll ---------------- */
let ov = null, lastFocus = null;
function closeOv() { if (ov) { ov.remove(); ov = null; if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} } }
function openOv(inner, label) {
  addCSS(); closeOv(); lastFocus = document.activeElement;
  ov = document.createElement('div'); ov.className = 'fx-ov';
  ov.innerHTML = `<div class="fx-scroll" role="dialog" aria-modal="true" aria-label="${esc(label)}"><div class="fx-rod"></div><div class="fx-paper">${inner}</div><div class="fx-rod"></div></div>`;
  document.body.appendChild(ov);
  const b = ov.querySelector('[data-fx-collect]:not([disabled]), [data-fx-close]'); if (b) b.focus();
  return ov;
}
function personHTML(p, today) {
  const got = has(p.id);
  return `<div class="fx-head">${portrait(p)}<div><h2>${esc(p.n)}</h2><p class="fx-sub">${esc(p.l)}</p><p class="fx-sub" style="font-style:normal">${esc(p.r)}</p></div></div>
    <dl><dt>Dates</dt><dd>${esc(p.d)}</dd><dt>From</dt><dd>${esc(p.from)}</dd></dl>
    <h3>Famous for</h3><ul>${p.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${got ? `<p class="fx-got">✓ ${esc(p.n)} is in your collection, in ${esc(WORD.where)}.</p>` : ''}
    <div class="fx-btns">${!got && today ? `<button type="button" class="fx-btn go" data-fx-collect="${esc(p.id)}">★ Collect ${esc(p.n)}</button>` : ''}
      <button type="button" class="fx-btn plain" data-fx-close>${GREEK ? 'Χαῖρε' : 'Valē'}: close</button></div>`;
}
function openPerson(id, opts) {
  const p = BY_ID[id]; if (!p) return;
  const today = opts && opts.today != null ? opts.today : personOfDay().id === id;
  openOv(personHTML(p, today), p.n);
}
function afterCollect(p) {
  if (!ov) return;
  const btns = ov.querySelector('.fx-btns');
  const href = location.pathname.replace(/\/(index\.html)?$/, '/').match(/\/(forum|agora)\/$/) ? null : WORD.placeHref;
  btns.insertAdjacentHTML('beforebegin', `<p class="fx-got">★ ${esc(p.n)} has joined your collection! You can find ${isF(p) ? 'her' : 'him'} in ${esc(WORD.where)}.</p>`);
  const c = btns.querySelector('[data-fx-collect]'); if (c) c.remove();
  if (href && document.getElementById('pmHome')) btns.insertAdjacentHTML('afterbegin', `<a class="fx-btn go" href="${href}">See your collection</a>`);
  /* refresh the homepage panel and the Forum/Agora */
  document.querySelectorAll('[data-fx-person="' + p.id + '"]').forEach(el => { const cta = el.querySelector('.fx-cta'); if (cta) { cta.classList.add('got'); cta.textContent = '✓ In your collection: read again'; } const ct = el.querySelector('.fx-count'); if (ct) ct.textContent = `${Object.keys(load()).filter(i => BY_ID[i]).length} of ${PEOPLE.length} famous ${WORD.many} collected · a new one every day`; });
  if (document.getElementById('fxFamous')) mountHeader();
  try { document.dispatchEvent(new CustomEvent('fx-collected', { detail: p.id })); } catch (e) {}
}

/* ---------------- the collection, for the Forum and the Agora ---------------- */
function collectionHTML() {
  addCSS();
  const c = load(), today = personOfDay();
  const got = PEOPLE.filter(p => c[p.id]).sort((a, b) => c[a.id] < c[b.id] ? -1 : 1);
  const all = PEOPLE.map(p => c[p.id]
    ? `<li><button type="button" data-fx-open="${esc(p.id)}" title="${esc(p.n)}: collected ${esc(c[p.id])}">${portrait(p)}<b>${esc(p.n)}</b><small>${esc(p.d)}</small></button></li>`
    : `<li><button type="button" ${p.id === today.id ? `data-fx-open="${esc(p.id)}" title="Today’s famous ${WORD.one}: open to collect"` : 'disabled title="Not met yet: look out for them on the homepage"'}>${portrait(p, p.id !== today.id)}<b>${p.id === today.id ? esc(p.n) : '?'}</b><small>${p.id === today.id ? 'today: collect now!' : 'not met yet'}</small></button></li>`).join('');
  return `<p>${got.length ? `You have collected <b>${got.length} of ${PEOPLE.length}</b> famous ${WORD.many}.` : `No famous ${WORD.many} yet.`} A different famous ${WORD.one} appears on the homepage every day: open their card and press <b>Collect</b> to add them here. Click anyone you have collected to read their card again.</p>
    <ul class="fx-coll">${all}</ul>`;
}



/* ---------------- Seasonal tile ----------------
   Festivals and seasons of the year. Each has the dates (month-day) when its
   games unlock. The tile is bright when a festival is in season AND it has
   games; otherwise it is translucent and says what comes next.
   TO ADD A GAME: put its folder in that festival's games list, e.g. games: ['saturnalia/']. */
const SEASONS = GREEK ? [
  { name: 'Lenaia', en: 'Dionysus’ winter festival of comedy', from: '01-12', to: '01-26', games: [] },
  { name: 'Anthesteria', en: 'the festival of flowers and new wine, when ghosts walked', from: '02-20', to: '03-04', games: [] },
  { name: 'Great Dionysia', en: 'the great drama festival of Athens', from: '03-12', to: '03-28', games: [] },
  { name: 'Olympic Games', en: 'the Games at Olympia, in honour of Zeus', from: '06-20', to: '07-12', games: [] },
  { name: 'Panathenaia', en: 'Athena’s birthday festival', from: '07-13', to: '07-24', games: [] },
  { name: 'Thesmophoria', en: 'the women’s festival of Demeter', from: '10-15', to: '10-28', games: [] },
  { name: 'Christmas in Greek', en: 'carols and the Christmas story in Greek', from: '12-01', to: '12-24', games: [] }
] : [
  { name: 'Kalendae Ianuariae', en: 'the New Year, and two-faced Janus', from: '01-01', to: '01-14', games: [] },
  { name: 'Lupercalia', en: 'the festival of the she-wolf’s cave', from: '02-08', to: '02-17', games: [] },
  { name: 'Idus Martiae', en: 'the Ides of March: the murder of Caesar', from: '03-08', to: '03-17', games: [] },
  { name: 'Parilia', en: 'Rome’s birthday, 21 April', from: '04-14', to: '04-27', games: [] },
  { name: 'Floralia', en: 'the festival of flowers', from: '04-28', to: '05-05', games: [] },
  { name: 'Lemuria', en: 'when ghosts were chased out of the house', from: '05-06', to: '05-15', games: [] },
  { name: 'Carmina Natalicia', en: 'Christmas carols in Latin', from: '12-01', to: '12-24', games: [] },
  { name: 'Saturnalia', en: 'the best of days, from 17 December', from: '12-10', to: '12-23', games: [] }
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const md = d => pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const mdText = k => (+k.slice(3)) + ' ' + MONTHS[+k.slice(0, 2) - 1];
function seasonNow(d) {
  d = d || new Date(); const k = md(d);
  const now = SEASONS.filter(x => k >= x.from && k <= x.to);
  const later = SEASONS.slice().sort((a, b) => a.from < b.from ? -1 : 1);
  const next = later.find(x => x.from > k) || later[0];
  return { now, next };
}
function seasonHTML() {
  addCSS();
  if (root.Feriae) return root.Feriae.tileHTML();
  const { now, next } = seasonNow(), live = now.filter(x => x.games.length);
  const ICON = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="8" y="14" width="48" height="42" rx="5" fill="currentColor" fill-opacity=".12"/><path d="M8 26h48M20 8v12M44 8v12"/><path d="M32 33l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#f2c14e" stroke-width="1.6"/></svg>';
  const line = now.length ? `In season: ${now.map(x => x.name).join(' · ')}` : `Next: ${next.name}, from ${mdText(next.from)}`;
  const tip = SEASONS.map(x => `${x.name} (${mdText(x.from)} – ${mdText(x.to)}): ${x.en}`).join('\n');
  return `<div class="door fx-season${live.length ? '' : ' off'}" title="${esc('Seasonal games unlock at festival times:\n' + tip)}">
    <span class="icon">${ICON}</span><span class="name">${GREEK ? 'Ἑορταί' : 'Feriae'}</span><span class="latin">festivals and seasons</span>
    <span class="year">Seasonal</span><span class="count">${live.length ? '' : '<span class="lockmark" aria-hidden="true">🔒</span> '}${esc(line)}${live.length ? '' : ' · games coming soon'}</span></div>`;
}
/* ---------------- the homepage header ----------------
   The famous person of the day sits beside Progressus meus (mouse over for
   a few facts, click for the scroll), and the Word Lookup box sits on the
   right. The fact of the day ("res diei") is a stone tile among the doors. */
const HEAD = GREEK
  ? { m: 'Ἕλλην ἔνδοξος', f: 'Ἑλληνὶς ἔνδοξος', fact: 'Τὸ τῆς ἡμέρας', stone: 'ΤΟ ΤΗΣ ΗΜΕΡΑΣ', look: 'λεξικόν', ph: 'e.g. λόγους', lookHelp: 'Type a Greek word to parse it and find its meaning.' }
  : { m: 'Romanus clarus hodie', f: 'Romana clara hodie', fact: 'Res diei', stone: 'RES DIEI', look: 'Quaere verbum', ph: 'e.g. puellam', lookHelp: 'Type a Latin word to parse it and find its meaning.' };
/* "Res diei": a marble stone tile beside the year doors; click it to turn it over and read today's fact */
function stoneHTML() {
  addCSS();
  return `<button type="button" class="fx-stone" aria-pressed="false" aria-label="${esc(HEAD.fact)}: turn the stone over to read today’s fact">
    <span class="fx-sin"><span class="fx-face fx-front"><span class="fx-carve">${esc(HEAD.stone)}</span><span class="fx-hint">a new fact every day · click to turn over</span></span>
    <span class="fx-face fx-back"><span class="fx-bh">${esc(HEAD.fact)}</span><span class="fx-bt">${esc(factOfDay())}</span><span class="fx-hint">click to turn back</span></span></span></button>`;
}
document.addEventListener('click', e => { const st = e.target.closest && e.target.closest('.fx-stone'); if (st) { const on = !st.classList.contains('on'); st.classList.toggle('on', on); st.setAttribute('aria-pressed', String(on)); } });
function mountHeader() {
  addCSS();
  const pm = document.getElementById('pmHome'); if (!pm) return;
  const p = personOfDay(), got = has(p.id);
  let b = document.getElementById('fxFamous');
  if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'fxFamous'; pm.insertAdjacentElement('afterend', b); }
  b.className = 'pm-home fx-famous' + (got ? ' got' : '');
  b.setAttribute('data-fx-person', p.id);
  b.setAttribute('aria-label', `${isF(p) ? HEAD.f : HEAD.m}: ${p.n}, ${p.d}, ${p.r}. Click to read about ${isF(p) ? 'her' : 'him'}${got ? '' : ' and collect ' + (isF(p) ? 'her' : 'him')}.`);
  b.innerHTML = `${portrait(p)}<span class="fx-star" aria-hidden="true">${got ? '✓' : '★'}</span><span class="pm-cap">${esc(isF(p) ? HEAD.f : HEAD.m)}</span><span class="pm-rank">${esc(p.n)}</span>`;
  if (!document.querySelector('.fx-diei')) {
    /* the Word Lookup: type a word and go straight to lookup/ with it */
    const d = document.createElement('form'); d.className = 'fx-diei fx-look'; d.action = 'lookup/'; d.method = 'get'; d.setAttribute('role', 'search');
    d.innerHTML = `<h3><a href="lookup/">${esc(HEAD.look)}</a> <small>Word Lookup</small></h3>
      <div class="fx-lrow"><input name="q" type="search" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${esc(HEAD.ph)}" aria-label="Word to look up" required><button type="submit" aria-label="Look it up">🔍</button></div>
      <p>${esc(HEAD.lookHelp)}</p>
      <a class="fx-ref" href="reference/">📚 Words, tables and grammar for your level →</a>`;
    if (GREEK) greekKeys(d);
    const nav = pm.parentNode.querySelector('.sitenav');
    (nav || pm).insertAdjacentElement('afterend', d);
  }
}
/* The Greek lookup box: English keys type Greek letters (the same keys as the
   Greek keyboard in the activities), and a Greek keyboard pops up below it. */
const GKEYS = { a: 'α', b: 'β', g: 'γ', d: 'δ', e: 'ε', z: 'ζ', h: 'η', u: 'θ', i: 'ι', k: 'κ', l: 'λ', m: 'μ', n: 'ν', j: 'ξ', o: 'ο', p: 'π', r: 'ρ', s: 'σ', w: 'ς', t: 'τ', y: 'υ', f: 'φ', x: 'χ', c: 'ψ', v: 'ω' };
const GLAT = Object.fromEntries(Object.entries(GKEYS).map(([k, v]) => [v, k]));
function greekKeys(form) {
  const inp = form.querySelector('input'), kb = document.createElement('div');
  inp.lang = 'el'; inp.setAttribute('inputmode', 'text');
  const fin = v => v.replace(/σ(?=$|[\s,.;:!?])/g, 'ς');
  inp.addEventListener('input', () => {
    if (!/[a-zA-Z]/.test(inp.value)) return;
    const a = inp.selectionStart;
    inp.value = inp.value.replace(/[a-zA-Z]/g, k => GKEYS[k.toLowerCase()] || k);
    try { inp.setSelectionRange(a, a); } catch (e) {}
  });
  kb.className = 'fx-gkb'; kb.hidden = true;
  kb.innerHTML = 'αβγδεζηθικλμνξοπρσςτυφχψω'.split('').map(c => `<button type="button" data-c="${c}">${c}<small>${GLAT[c]}</small></button>`).join('') +
    '<button type="button" class="w2" data-c=" ">space</button><button type="button" class="w2" data-b="1" aria-label="Delete">⌫</button><button type="button" class="w2" data-x="1" aria-label="Close the keyboard">✕ close</button>' +
    '<p class="fx-gnote">Or type with English letters: u = θ, j = ξ, c = ψ, v = ω, x = χ. Accents are not needed.</p>';
  kb.addEventListener('mousedown', e => e.preventDefault());
  kb.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x) { kb.hidden = true; return; }
    const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? inp.value.length;
    let pre = inp.value.slice(0, a);
    if (b.dataset.b) pre = a === z ? [...pre].slice(0, -1).join('') : pre;
    else pre += b.dataset.c;
    if (b.dataset.c === ' ') pre = fin(pre);
    inp.value = pre + inp.value.slice(z); inp.focus(); inp.setSelectionRange(pre.length, pre.length);
  });
  form.appendChild(kb);
  inp.addEventListener('focus', () => { kb.hidden = false; });
  form.addEventListener('submit', () => { inp.value = fin(inp.value.trim()); });
  document.addEventListener('click', e => { if (!form.contains(e.target)) kb.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') kb.hidden = true; });
}
/* the small note when the mouse is over the famous person */
let tipEl = null;
function hideTip() { if (tipEl) { tipEl.remove(); tipEl = null; } }
function showTip(el) {
  const p = BY_ID[el.getAttribute('data-fx-person')]; if (!p) return;
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'fx-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
  const got = has(p.id), n = Object.keys(load()).filter(id => BY_ID[id]).length;
  tipEl.innerHTML = `<b>${esc(p.n)}</b><span style="font-style:italic">${esc(p.l)}</span><br>${esc(p.d)} · ${esc(p.r)}<br>From ${esc(p.from)}<i>${got ? '✓ In your collection: click to read again' : `Click to read about ${isF(p) ? 'her' : 'him'} and collect ${isF(p) ? 'her' : 'him'}`} · ${n} of ${PEOPLE.length} collected</i>`;
  const r = el.getBoundingClientRect();
  tipEl.style.left = Math.min(window.innerWidth - tipEl.offsetWidth - 8, Math.max(8, r.left + 10)) + 'px';
  tipEl.style.top = Math.min(window.innerHeight - tipEl.offsetHeight - 8, r.bottom + 6) + 'px';
}
document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('.fx-famous'); if (el) showTip(el); else hideTip(); });
document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.fx-famous'); if (el) showTip(el); else hideTip(); });
document.addEventListener('scroll', hideTip, true);
/* ---------------- clicks ---------------- */
document.addEventListener('click', e => {
  const t = e.target;
  if (ov && (t === ov || t.closest('[data-fx-close]'))) { closeOv(); return; }
  const col = t.closest('[data-fx-collect]');
  if (col && ov) { const id = col.getAttribute('data-fx-collect'); if (collect(id)) afterCollect(BY_ID[id]); return; }
  const per = t.closest('[data-fx-person]');
  if (per) { hideTip(); openPerson(per.getAttribute('data-fx-person'), { today: true }); return; }
  const op = t.closest('[data-fx-open]');
  if (op) { const id = op.getAttribute('data-fx-open'); openPerson(id, { today: personOfDay().id === id }); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov) { closeOv(); e.stopImmediatePropagation(); } });

root.Famous = { GREEK, FACTS, PEOPLE, ROMANS, GREEKS, ROMAN_FACTS, GREEK_FACTS, factOfDay, personOfDay, has, collect, load,
  homeHTML, mountHeader, stoneHTML, seasonHTML, SEASONS, seasonNow, collectionHTML, openPerson, openScroll: openOv, closeScroll: closeOv, addCSS, portrait, label: fixLabel, WORD };
})(typeof window !== 'undefined' ? window : this);
