/* =====================================================================
   SERIOUS OR SILLY SENTENCES for the stand-alone Year 5 pages (Nouns and
   Sentences, Tug of War). The levelled activities do the same in ui.js;
   both keep the choice in the same place, so it is shared across the site.
     serious  grammatically correct and sensible: "the girl carries the water"
     silly    grammatically correct but nonsense: "the girl carries the island"
     both     a mixture
   A link can set it: ?sense=silly (the teacher's desk adds it).
   ===================================================================== */
(function (root) {
'use strict';
const KEY = 'latinActivities-settings-v1';
const LIST = [['serious', 'Serious sentences'], ['silly', 'Silly sentences'], ['both', 'Both']];
const ok = v => LIST.some(x => x[0] === v);
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function get() { const v = load().sense; return ok(v) ? v : 'serious'; }
function set(v) { if (!ok(v)) return; const s = load(); s.sense = v; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
(function () {
  try {
    const v = new URLSearchParams(location.search).get('sense');
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (ok(v) && !(nav && (nav.type === 'reload' || nav.type === 'back_forward'))) set(v);
  } catch (e) {}
})();
/* should the next sentence be a silly one? */
function silly() { const v = get(); return v === 'silly' || (v === 'both' && Math.random() < 0.5); }
root.Sense = { LIST, get, set, silly };
})(window);
