/* =====================================================================
   PASSWORDS (both sites). The passwords are not written in the pages:
   only a scrambled fingerprint (a hash) of each, so a pupil who looks at
   the page's code cannot read them. What is typed is tidied (capitals,
   accents, extra spaces and punctuation do not matter) and scrambled
   the same way, and the two fingerprints are compared.
   NB: this is a static website, so this keeps the teacher pages out of
   pupils' way; it is not bank-level security.

   EKPW.ok('teacher', typed)  - the teacher area (Latin: Legatus; Greek: Στρατηγός)
   EKPW.ok('owner', typed)    - opens every seasonal game on this computer
   EKPW.ok('early', typed)    - opens a seasonal game early, in the week before it
   EKPW.ok('history', typed)  - the History pages (history/), for pupils

   TO CHANGE A PASSWORD: open any page of the site, open the browser's
   console, type  EKPW.hash('new password')  and put the number it gives
   in HASHES below, in place of the old one.
   ===================================================================== */
(function (root) {
'use strict';
const GREEK = /\/greek\//.test(location.pathname);
function cyrb53(str, seed) { seed = seed || 0; let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed; for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return 4294967296 * (2097151 & h2) + (h1 >>> 0); }
const norm = v => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[^a-zα-ω ]/g, '').replace(/\s+/g, ' ').trim();
const hash = v => cyrb53('ekhome:' + norm(v));
const HASHES = {
  teacher: GREEK ? [7686426536572605, 1201973401168630, 4819782305483915] : [4607232819653364],
  owner: GREEK ? [4178206843203614, 3712757356488320] : [8952546302509335],
  early: [7747016082057096],
  history: [2440309635705409],
};
root.EKPW = { hash, ok: (kind, typed) => (HASHES[kind] || []).includes(hash(typed)) };
})(window);
