/* ============================================================
   BOTTOM TAB BAR (phones, under 900px). The desktop top row takes
   over at 900px. Both read the same five items from site-nav.js,
   so the phone and desktop menus always match.
   ============================================================ */
(function () {
  var TABS = (typeof LW_NAV !== "undefined") ? LW_NAV : [];
  function currentId() { return typeof lwNavCurrent === "function" ? lwNavCurrent() : ""; }
  function icon(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  function injectTabbar() {
    if (document.querySelector(".lw-tabbar")) return;
    var root = document.documentElement.getAttribute("data-lw-root");
    var base = root !== null ? root : (/\/(worlds|es)\//.test(location.pathname) ? "../" : "");
    var cur = currentId();
    var bar = document.createElement("nav");
    bar.className = "lw-tabbar";
    bar.setAttribute("aria-label", (typeof LW_LANG !== "undefined" && LW_LANG === "es") ? "Menú principal" : "Main navigation");
    TABS.forEach(function (t) {
      var a = document.createElement("a");
      a.className = "lw-tab" + (t.id === cur ? " on" : "");
      a.href = base + t.href;
      if (t.id === cur) a.setAttribute("aria-current", "page");
      a.innerHTML = icon(t.icon) + "<span>" + t.label + "</span>";
      bar.appendChild(a);
    });
    document.body.appendChild(bar);
    document.body.classList.add("lw-has-tabbar");
    /* publish the bar's real height so anything pinned to the bottom of the
       screen (word lists, toasts) can sit above it instead of under it */
    function measure() { var h = getComputedStyle(bar).display === "none" ? 0 : bar.offsetHeight; document.documentElement.style.setProperty("--lw-tabbar-h", h + "px"); }
    measure(); window.addEventListener("resize", measure);
  }

  function init() { injectTabbar(); }

  /* Draw the tab bar as soon as <body> exists so it is part of the
     first paint. */
  if (document.body) {
    injectTabbar();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
