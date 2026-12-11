/* =====================================================================
   APP INSTALL. Lets the site be installed on a phone, iPad or computer
   and keeps working without Wi-Fi.
   Every page loads this from its <head>:
     <script src="shared/app.js" defer></script>         (homepage)
     <script src="../shared/app.js" defer></script>      (Latin pages)
     <script src="../../shared/app.js" defer></script>   (Greek pages)
   It registers sw.js (at the top of the site), which does the offline
   caching. See the notes at the top of sw.js.
   ===================================================================== */
(function () {
  if (!('serviceWorker' in navigator)) return;
  var me = document.currentScript && document.currentScript.src;
  if (!me) return;
  var swUrl = new URL('../sw.js', me);
  window.addEventListener('load', function () {
    navigator.serviceWorker.register(swUrl.href).catch(function () {});
  });
})();
