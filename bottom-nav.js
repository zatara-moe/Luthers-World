/* ============================================================
   BOTTOM TAB BAR — phone only (hidden ≥900px via CSS in styles.css,
   where the existing top .tb-nav takes back over). Injected on
   every page that includes this script, so no page markup needs
   to change. Mirrors the same 5 destinations as shell.js's NAV.
   ============================================================ */
(function () {
  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7a3 3 0 013 3v13a3 3 0 00-3-3H4z"/><path d="M20 4h-7a3 3 0 00-3 3v13a3 3 0 013-3h7z"/></svg>',
    ribbon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/></svg>'
  };

  var TABS = [
    { id: "home", href: "index.html", label: "Home", icon: "home" },
    { id: "wordsearch", href: "word-search.html", label: "Words", icon: "search" },
    { id: "crossword", href: "crossword.html", label: "Cross", icon: "grid" },
    { id: "study", href: "study.html", label: "Study", icon: "book" },
    { id: "passport", href: "passport.html", label: "Passport", icon: "ribbon" }
  ];

  function currentId() {
    var p = location.pathname;
    if (/word-search\.html/.test(p)) return "wordsearch";
    if (/crossword\.html/.test(p)) return "crossword";
    if (/study\.html/.test(p) || /verse-fade\.html/.test(p)) return "study";
    if (/passport\.html/.test(p)) return "passport";
    if (/index\.html/.test(p) || /\/$/.test(p)) return "home";
    return "";
  }

  function inject() {
    var base = /\/worlds\//.test(location.pathname) ? "../" : "";
    var cur = currentId();
    var bar = document.createElement("nav");
    bar.className = "lw-tabbar";
    bar.setAttribute("aria-label", "Main navigation");
    TABS.forEach(function (t) {
      var a = document.createElement("a");
      a.className = "lw-tab" + (t.id === cur ? " on" : "");
      a.href = base + t.href;
      if (t.id === cur) a.setAttribute("aria-current", "page");
      a.innerHTML = ICONS[t.icon] + "<span>" + t.label + "</span>";
      bar.appendChild(a);
    });
    document.body.appendChild(bar);
    document.body.classList.add("lw-has-tabbar");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject);
  } else {
    inject();
  }
})();
