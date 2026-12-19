/* =====================================================================
   "Ὀπίσω" (back) button for the Greek activities: the Greek Redi.
   Adds an Ὀπίσω button straight after every Οἴκαδε (home) button on the page.
   Domum goes to the homepage; Redi goes one step back, to the year-group
   (or Teacher) page the pupil came from.

   How it knows where to go back to, in order:
     1. ?from=year5 (etc.) or ?from=teacher on the activity's address.
        The homepage adds this to every activity link.
     2. The last year-group page opened on this computer in this session.
     3. data-default on this script tag, for activities with one obvious
        home, e.g. <script src="../shared/redi.js" data-default="year5">.
     4. Otherwise, the homepage.

   To use on a new activity: load this script anywhere on the page.
   ===================================================================== */
(function () {
  var KEY = 'greekGames-from';
  var NAMES = { year7: 'Hoplites (Year 7)', year8: 'Lochagos (Year 8)', teacher: 'Strategos (Teacher)', ekphyge: 'ἔκφυγε! (escape rooms)', heortai: 'Ἑορταί (festivals)', grammata: 'Τὰ γράμματα (the alphabet)' };
  var ok = function (v) { return Object.prototype.hasOwnProperty.call(NAMES, v) ? v : ''; };
  var me = document.currentScript;

  var fromUrl = '';
  try { fromUrl = ok(new URLSearchParams(location.search).get('from') || ''); } catch (e) {}
  var stored = '';
  try { stored = ok(sessionStorage.getItem(KEY) || ''); } catch (e) {}
  var from = fromUrl || stored || ok((me && me.getAttribute('data-default')) || '');
  if (fromUrl) { try { sessionStorage.setItem(KEY, fromUrl); } catch (e) {} }

  var href = from ? '../#' + from : '../';
  var title = from ? 'Back to ' + NAMES[from] : 'Back to the Greek activities homepage';
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';

  function addRedi() {
    var homes = document.querySelectorAll('a.domum:not(.redi)');
    for (var i = 0; i < homes.length; i++) {
      var d = homes[i];
      var next = d.nextElementSibling;
      if (next && next.classList.contains('redi')) continue;
      var a = document.createElement('a');
      a.className = 'domum redi';
      a.href = href;
      a.title = title;
      a.innerHTML = ICON + 'Ὀπίσω';
      d.insertAdjacentElement('afterend', a);
    }
  }

  function start() {
    addRedi();
    /* activities redraw their screens, so watch for new Domum buttons */
    new MutationObserver(addRedi).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* the living scenery (character, walkers, celebrations): see shared/flair.js */
(function () {
  if (window.__ekFlairAsked) return; window.__ekFlairAsked = true;
  var me = document.currentScript; if (!me || !me.src) return;
  var s = document.createElement('script');
  s.src = new URL('../../shared/flair.js', me.src).href; s.defer = true;
  document.head.appendChild(s);
})();
