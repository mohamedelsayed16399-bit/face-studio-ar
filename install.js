// تثبيت PWA + تسجيل Service Worker — حزمة محلية (مسودة، لم تُختبر في متصفح)
// الاستخدام: <script src="./install.js" defer></script> + زر #pwa-install-btn في الصفحة
(function () {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function (err) {
        console.warn('SW register failed:', err);
      });
    });
  }
  var deferred = null;
  var btn = document.getElementById('pwa-install-btn');
  var help = document.getElementById('pwa-install-help');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (btn) btn.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    if (btn) btn.hidden = true;
    if (help) help.hidden = true;
  });
  if (btn) {
    btn.addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
      } else if (help) {
        help.hidden = false; // تعليمات يدوية عند غياب حدث التثبيت
      }
    });
  }
})();

/* أيقونات SVG بدل الإيموجي — نفس الشكل على كل الأجهزة */
(function () {
  'use strict';
  var ICONS = {"📚":"<path d=\"M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z\"/><path d=\"M8 4v16\"/>","🏆":"<path d=\"M8 21h8\"/><path d=\"M12 17v4\"/><path d=\"M7 4h10v5a5 5 0 0 1-10 0z\"/><path d=\"M7 5H4v2a3 3 0 0 0 3 3\"/><path d=\"M17 5h3v2a3 3 0 0 1-3 3\"/>","🏠":"<path d=\"M4 11 12 4l8 7\"/><path d=\"M6 10v10h12V10\"/><path d=\"M10 20v-5h4v5\"/>","📋":"<rect x=\"6\" y=\"4\" width=\"12\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"M9 10h6M9 14h6M9 18h4\"/>","🎖":"<circle cx=\"12\" cy=\"15\" r=\"4\"/><path d=\"M8.5 11 6 3h12l-2.5 8\"/>","✖":"<path d=\"M6 6l12 12M18 6 6 18\"/>","🧭":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5 13 13l-4.5 2.5L11 11z\"/>","📜":"<path d=\"M6 4h10a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2z\"/><path d=\"M6 4a2 2 0 0 0-2 2v2h2\"/>","🎯":"<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>","✍":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","🖋":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","❓":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.1 1-1.1 1.7\"/><path d=\"M12 17h.01\"/>","💾":"<path d=\"M5 3h11l3 3v15H5z\"/><path d=\"M8 3v5h7V3\"/><path d=\"M8 13h8v8H8z\"/>","🔒":"<rect x=\"5\" y=\"11\" width=\"14\" height=\"9\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>","⬇":"<path d=\"M12 5v14\"/><path d=\"M6 13l6 6 6-6\"/>","🧩":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M10 4v4M14 16v4M4 10h4M16 14h4\"/>","🗑":"<path d=\"M4 7h16\"/><path d=\"M9 7V5h6v2\"/><path d=\"M6 7l1 13h10l1-13\"/><path d=\"M10 11v6M14 11v6\"/>","🔊":"<path d=\"M4 10v4h4l5 4V6L8 10z\"/><path d=\"M17 9a4 4 0 0 1 0 6\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 11\"/>","🎵":"<circle cx=\"7\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"15\" r=\"2.5\"/><path d=\"M9.5 18V7l11-2v10\"/>","🌅":"<path d=\"M12 3v4\"/><path d=\"M4 17h16\"/><path d=\"M7 17a5 5 0 0 1 10 0\"/><path d=\"M3 21h18\"/><path d=\"M5.5 9.5 7 11M18.5 9.5 17 11\"/>","📱":"<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>","📤":"<path d=\"M12 19V5\"/><path d=\"M6 11l6-6 6 6\"/><path d=\"M4 21h16\"/>","📣":"<path d=\"M4 10v4l12 5V5z\"/><path d=\"M16 8a3 3 0 0 1 0 8\"/><path d=\"M7 14v4\"/>","🏁":"<path d=\"M5 21V4\"/><path d=\"M5 4h6v3H5zM11 4h6v3h-6zM5 7h6v3H5zM11 7h6v3h-6z\"/>","🎲":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"9\" r=\"1\"/><circle cx=\"15\" cy=\"9\" r=\"1\"/><circle cx=\"9\" cy=\"15\" r=\"1\"/><circle cx=\"15\" cy=\"15\" r=\"1\"/>","📅":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M8 3v4M16 3v4M3 11h18\"/>","🔍":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M16.5 16.5 21 21\"/>","⚙":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1\"/>","✕":"<path d=\"M6 6l12 12M18 6 6 18\"/>","🖼":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"8.5\" cy=\"10\" r=\"1.5\"/><path d=\"M21 17l-5-5-6 6\"/>","💬":"<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 9h8M8 12h5\"/>","📷":"<path d=\"M3 8h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>","🎬":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 9h18M8 5v4M15 5v4\"/>","✅":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l3 3 5-6\"/>","⚠":"<path d=\"M12 3 2 20h20z\"/><path d=\"M12 9v5M12 17h.01\"/>","⭐":"<path d=\"M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z\"/>","★":"<path d=\"M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z\"/>","🔔":"<path d=\"M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>","➕":"<path d=\"M12 5v14M5 12h14\"/>","✏":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","🔗":"<path d=\"M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1\"/><path d=\"M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1\"/>","🗂":"<path d=\"M3 7h6l2 2h10v10H3z\"/><path d=\"M3 7V5h6l2 2\"/>","📦":"<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9z\"/><path d=\"M4 7.5 12 12l8-4.5M12 12v9\"/>","🌙":"<path d=\"M20 14a8 8 0 1 1-9.5-9.5A7 7 0 0 0 20 14z\"/>","🎨":"<path d=\"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8z\"/><circle cx=\"8\" cy=\"9\" r=\"1\"/><circle cx=\"8\" cy=\"14\" r=\"1\"/>","🗞":"<path d=\"M4 5h13v14H4z\"/><path d=\"M17 9h3v8a2 2 0 0 1-2 2H6\"/><path d=\"M7 8h7M7 11h7M7 14h4\"/>","📰":"<path d=\"M4 5h13v14H4z\"/><path d=\"M17 9h3v8a2 2 0 0 1-2 2H6\"/><path d=\"M7 8h7M7 11h7M7 14h4\"/>","🏺":"<path d=\"M8 3h8l-1 4a5 5 0 0 1 2 4c0 3-2 6-5 6s-5-3-5-6a5 5 0 0 1 2-4z\"/><path d=\"M9 3v3M15 3v3\"/>","💊":"<rect x=\"3\" y=\"9\" width=\"18\" height=\"6\" rx=\"3\" transform=\"rotate(-45 12 12)\"/><path d=\"M9 9l6 6\"/>","🛵":"<circle cx=\"6\" cy=\"17\" r=\"3\"/><circle cx=\"18\" cy=\"17\" r=\"3\"/><path d=\"M9 17h6l-2-6h3l2 6\"/><path d=\"M6 14V9h4\"/>","🏛":"<path d=\"M3 21h18\"/><path d=\"M4 10h16\"/><path d=\"M6 10v11M10 10v11M14 10v11M18 10v11\"/><path d=\"M12 3l9 6H3z\"/>","📂":"<path d=\"M3 7h6l2 2h10v10H3z\"/><path d=\"M3 7V5h6l2 2\"/>","🔧":"<path d=\"M14 4a4 4 0 0 1 5 5l-9 9-3 1 1-3z\"/><path d=\"M6 15l3 3\"/>","📊":"<path d=\"M4 20V6M10 20v-8M16 20V9M22 20H2\"/>","💞":"<path d=\"M12 20s-7-4.5-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.5-7 9-7 9z\"/><path d=\"M8.5 12h2l1-2 1 4 1-2h2\"/>","🎙":"<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>","🖨":"<path d=\"M7 8V3h10v5\"/><rect x=\"4\" y=\"8\" width=\"16\" height=\"7\" rx=\"1\"/><path d=\"M7 15h10v6H7z\"/>","📥":"<path d=\"M4 5h16v6H4z\"/><path d=\"M4 11v9h16v-9\"/><path d=\"M12 14v4M9 16l3 3 3-3\"/>","🎭":"<path d=\"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8z\"/><circle cx=\"8\" cy=\"9\" r=\"1\"/><circle cx=\"8\" cy=\"14\" r=\"1\"/>","🔄":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 9h18M8 5v4M15 5v4\"/>","🎞":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"8.5\" cy=\"10\" r=\"1.5\"/><path d=\"M21 17l-5-5-6 6\"/>","🌀":"<path d=\"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8z\"/><circle cx=\"8\" cy=\"9\" r=\"1\"/><circle cx=\"8\" cy=\"14\" r=\"1\"/>","👀":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M16.5 16.5 21 21\"/>","⚡":"<rect x=\"3\" y=\"9\" width=\"18\" height=\"6\" rx=\"3\" transform=\"rotate(-45 12 12)\"/><path d=\"M9 9l6 6\"/>","🎙️":"<path d=\"M4 10v4l12 5V5z\"/><path d=\"M16 8a3 3 0 0 1 0 8\"/><path d=\"M7 14v4\"/>","📿":"<path d=\"M6 4h10a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2z\"/><path d=\"M6 4a2 2 0 0 0-2 2v2h2\"/>","🕌":"<path d=\"M3 21h18\"/><path d=\"M4 10h16\"/><path d=\"M6 10v11M10 10v11M14 10v11M18 10v11\"/><path d=\"M12 3l9 6H3z\"/>","📍":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5 13 13l-4.5 2.5L11 11z\"/>","🎁":"<path d=\"M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z\"/>","🔘":"<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>","🌊":"<path d=\"M4 20V6M10 20v-8M16 20V9M22 20H2\"/>","🌇":"<path d=\"M12 3v4\"/><path d=\"M4 17h16\"/><path d=\"M7 17a5 5 0 0 1 10 0\"/><path d=\"M3 21h18\"/><path d=\"M5.5 9.5 7 11M18.5 9.5 17 11\"/>","🌲":"<path d=\"M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z\"/><path d=\"M8 4v16\"/>","🔠":"<rect x=\"6\" y=\"4\" width=\"12\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"M9 10h6M9 14h6M9 18h4\"/>","🖱":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","📓":"<path d=\"M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z\"/><path d=\"M8 4v16\"/>","☁":"<path d=\"M4 20V6M10 20v-8M16 20V9M22 20H2\"/>","📳":"<path d=\"M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>","🤳":"<path d=\"M3 8h4l2-3h6l2 3h4v12H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>","🔋":"<path d=\"M5 3h11l3 3v15H5z\"/><path d=\"M8 3v5h7V3\"/><path d=\"M8 13h8v8H8z\"/>","🏅":"<path d=\"M8 21h8\"/><path d=\"M12 17v4\"/><path d=\"M7 4h10v5a5 5 0 0 1-10 0z\"/><path d=\"M7 5H4v2a3 3 0 0 0 3 3\"/><path d=\"M17 5h3v2a3 3 0 0 1-3 3\"/>","🔥":"<path d=\"M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z\"/>","🎚":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1\"/>","⏹":"<path d=\"M6 6l12 12M18 6 6 18\"/>","🚫":"<path d=\"M6 6l12 12M18 6 6 18\"/>","📩":"<path d=\"M12 19V5\"/><path d=\"M6 11l6-6 6 6\"/><path d=\"M4 21h16\"/>","📝":"<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>","❤":"<path d=\"M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z\"/>","⇄":"<path d=\"M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1\"/><path d=\"M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1\"/>","🤖":"M6 9h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 5v4M9 3h6M9 14h.01M15 14h.01","🔁":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 9h18M8 5v4M15 5v4\"/>","🧬":"<path d=\"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 0-8z\"/><circle cx=\"8\" cy=\"9\" r=\"1\"/><circle cx=\"8\" cy=\"14\" r=\"1\"/>","↔":"M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"};
  var RX = /[\u2190-\u21FF\u2300-\u23FF\u25A0-\u27BF\u2B00-\u2BFF\uFE0F]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g;
  var CSS = 'svg.ic{width:1.05em;height:1.05em;vertical-align:-.15em;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:inline-block}';
  var SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, OPTION:1, TITLE:1, svg:1, SVG:1};
  function svgHtml(d) {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
  }
  function fixNode(node) {
    var t = node.nodeValue;
    if (!t) return;
    RX.lastIndex = 0;
    if (!RX.test(t)) { RX.lastIndex = 0; return; }
    RX.lastIndex = 0;
    var p = node.parentNode;
    if (!p || SKIP[p.nodeName]) {
      /* خيارات القوائم ما بتقبلش SVG: نشيل الإيموجي من النص بس */
      if (p && p.nodeName === 'OPTION') {
        var clean = t.replace(RX, '').replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
        if (clean !== t) node.nodeValue = clean;
      }
      return;
    }
    var out = '', last = 0, m, changed = false;
    while ((m = RX.exec(t))) {
      var d = ICONS[m[0]] || ICONS[m[0].replace(/\uFE0F/g, '')];
      if (!d) continue;
      out += t.slice(last, m.index) + svgHtml(d);
      last = m.index + m[0].length;
      changed = true;
    }
    if (!changed) return;
    out += t.slice(last);
    var span = document.createElement('span');
    span.innerHTML = out;
    p.replaceChild(span, node);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixNode(root); return; }
    if (root.nodeType !== 1) return;
    if (SKIP[root.nodeName]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(fixNode);
  }
  function boot() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    walk(document.body);
    new MutationObserver(function (muts) {
      muts.forEach(function (mu) {
        if (mu.type === 'characterData') { fixNode(mu.target); return; }
        mu.target ? null : null;
        mu.addedNodes.forEach(function (nd) { walk(nd); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    var runs = 0;
    var t = setInterval(function () { walk(document.body); if (++runs > 8) clearInterval(t); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
