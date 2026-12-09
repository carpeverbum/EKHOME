/* =====================================================================
   MEDAL: the pupil's rank badge, drawn large inside a golden laurel
   wreath, like the sun in the homepage picture. Used by the
   "Progressus meus" button on the homepage and by the Forum page.

   Needs visuals.js (EK.rank) and progress.js (Progress.BADGES) first.
     Medal.rank()      { i, name, en, kind, at, next, xp } for this pupil
     Medal.html(r)     the medal as HTML (scales to its box)
   ===================================================================== */
(function (root) {
'use strict';
function rank() {
  var P = root.Progress, s = P && P.load ? P.load() : {}, xp = s.xp || 0;
  var R = P && P.BADGES ? P.BADGES.RANKS : [[0, 'Tiro', 'recruit', 'army']], i = 0;
  R.forEach(function (r, k) { if (xp >= r[0]) i = k; });
  var nx = R[i + 1];
  return { i: i, name: R[i][1], en: R[i][2], kind: R[i][3], at: R[i][0], xp: xp, n: R.length,
    next: nx ? { name: nx[1], en: nx[2], at: nx[0] } : null };
}
/* laurel leaves round both sides of a circle, tied with a red ribbon */
var WREATH = (function () {
  var s = '';
  for (var side = -1; side <= 1; side += 2) {
    for (var k = 0; k < 9; k++) {
      var t = (24 + k * 16) * Math.PI / 180;            /* 0 = the bottom of the circle, going up the side */
      var x = 60 + side * 47 * Math.sin(t), y = 60 + 47 * Math.cos(t);
      var rot = side * (k * 16 + 24 + 90 + 20);        /* along the circle, tipped outwards */
      var fill = k % 2 ? '#7fae3e' : '#5f9230';
      s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="4.6" ry="10" fill="' + fill + '" stroke="#3f6a1c" stroke-width="1.2" transform="rotate(' + rot + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
      if (k % 2) s += '<circle cx="' + (60 + side * 40 * Math.sin(t)).toFixed(1) + '" cy="' + (60 + 40 * Math.cos(t)).toFixed(1) + '" r="2.2" fill="#2f5a14" opacity=".6"/>';
    }
  }
  return s;
})();
function html(r) {
  r = r || rank();
  var EK = root.EK, badge = EK && EK.rank ? EK.rank(r.i, r.kind, true) : '';
  return '<span class="medal">' +
    '<svg class="medal-back" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs><radialGradient id="medalGlow" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".65" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffc93a"/></radialGradient></defs>' +
    '<g stroke="#f7b733" stroke-width="4" stroke-linecap="round" class="medal-rays"><path d="M60 2v8M60 110v8M2 60h8M110 60h8M19 19l6 6M95 95l6 6M19 101l6-6M95 25l6-6"/></g>' +
    '<circle cx="60" cy="60" r="47" fill="url(#medalGlow)" stroke="#f0a830" stroke-width="3"/>' + WREATH +
    '<path d="M50 104l-8 13 9-3 3 6 6-15zM70 104l8 13-9-3-3 6-6-15z" fill="#c8352b" stroke="#7a1c14" stroke-width="1.2"/><circle cx="60" cy="104" r="5" fill="#d84a3b" stroke="#7a1c14" stroke-width="1.2"/></svg>' +
    '<span class="medal-badge">' + badge + '</span></span>';
}
var CSS = '.medal{position:relative;display:inline-block;flex:none}.medal-back{position:absolute;inset:0;width:100%;height:100%;overflow:visible}' +
  '.medal-badge{position:absolute;left:27%;top:25%;width:46%;height:46%;filter:drop-shadow(0 2px 2px rgba(90,50,0,.3))}.medal-badge svg{width:100%;height:100%;display:block}';
if (!document.getElementById('medal-css')) { var st = document.createElement('style'); st.id = 'medal-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
root.Medal = { rank: rank, html: html };
})(window);
