/* ============================================================
   LUTHER'S WORLD — APP SHELL
   The Daily page calls LWShell.mount() and gets the same shared
   masthead header every other page uses (see styles.css .topbar),
   with the player pill and settings button tucked into its right
   side. Pages supply only their <main> content.
   ============================================================ */
var LWShell = (function () {

  /* The menu itself lives in site-nav.js (LW_NAV), shared by every page. */
  var NAV = (typeof LW_NAV !== "undefined") ? LW_NAV : [
    { id: "home", href: "index.html", label: "Home" },
    { id: "learn", href: "learn.html", label: "Learn" },
    { id: "play", href: "play.html", label: "Play" },
    { id: "passport", href: "passport.html", label: "Passport" },
    { id: "guides", href: "guides.html", label: "Guides" }
  ];

  var MARK = '<svg width="38" height="38" viewBox="0 0 280 280" aria-label="Luther\'s World mark" role="img" style="flex:none"><g transform="translate(140 140)"><circle r="128" fill="#5b2a54"/><circle r="119" fill="#5b2a54"/><path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#c99a2e" transform="rotate(36)"/><path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#c99a2e" transform="rotate(108)"/><path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#c99a2e" transform="rotate(180)"/><path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#c99a2e" transform="rotate(252)"/><path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#c99a2e" transform="rotate(324)"/><path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#5b2a54" stroke-width="2.5" stroke-linejoin="round" transform="rotate(0)"/><path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#5b2a54" stroke-width="2.5" stroke-linejoin="round" transform="rotate(72)"/><path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#5b2a54" stroke-width="2.5" stroke-linejoin="round" transform="rotate(144)"/><path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#5b2a54" stroke-width="2.5" stroke-linejoin="round" transform="rotate(216)"/><path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#5b2a54" stroke-width="2.5" stroke-linejoin="round" transform="rotate(288)"/><circle r="44" fill="#fffdf8"/><path d="M0,30 C-30,8 -42,-8 -42,-22 C-42,-38 -29,-47 -16,-47 C-7,-47 -2,-42 0,-37 C2,-42 7,-47 16,-47 C29,-47 42,-38 42,-22 C42,-8 30,8 0,30Z" fill="#a3262e" transform="translate(0 6) scale(1.02)"/><path d="M-5.5,-40 h11 v14 h16 v11 h-16 v34 h-11 v-34 h-16 v-11 h16Z" fill="#231b20" transform="translate(0 4)"/></g></svg>';

  var base = "", cur = "", panel = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function href(h) { return base + h; }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- text size ---------- */
  var SIZES = { small: "100%", medium: "112.5%", large: "128%" };
  function applyTextSize() {
    var s = LW.get("textSize") || "medium";
    document.documentElement.style.fontSize = SIZES[s] || SIZES.medium;
  }
  function applyTheme() {
    var t = LW.get("theme") || "light";
    if (t === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  /* ---------- player pill + panel ---------- */
  function closePanel() {
    if (panel) { panel.remove(); panel = null; }
    document.removeEventListener("keydown", onEsc);
  }
  function onEsc(e) { if (e.key === "Escape") closePanel(); }

  function openPlayerPanel(anchor) {
    if (panel) { closePanel(); return; }
    panel = el("div", "lw-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Players");
    render();
    anchor.parentNode.appendChild(panel);
    document.addEventListener("keydown", onEsc);

    function render() {
      panel.innerHTML = "";
      var head = el("div", "lw-panel-head", "<span>Who is playing?</span>");
      var x = el("button", "lw-panel-x", "\u2715");
      x.setAttribute("aria-label", "Close");
      x.onclick = closePanel;
      head.appendChild(x);
      panel.appendChild(head);

      var list = el("div", "lw-plist");
      LW.players().forEach(function (p) {
        var on = p.id === LW.activeId();
        var row = el("div", "lw-prow" + (on ? " on" : ""));
        var pick = el("button", "lw-ppick",
          '<span class="av" style="background:' + LW.AVATARS[p.avatar].c + ';color:#fff;font-size:.8rem;font-weight:700;width:28px;height:28px;min-width:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;line-height:1">' + esc((p.name||'?').charAt(0).toUpperCase()) + '</span>' +
          '<span class="nm">' + esc(p.name) + '</span>' +
          '<span class="ct">' + (LW.allStampCount ? LW.allStampCount(p.id) : LW.earnedCount(p.id)) + ' stamps</span>');
        pick.onclick = function () { LW.setActive(p.id); closePanel(); location.reload(); };
        row.appendChild(pick);

        var ed = el("button", "lw-pmini", "Rename");
        ed.onclick = function () {
          var inp = el("input", "lw-prename");
          inp.value = p.name; inp.maxLength = 18;
          row.replaceChild(inp, pick);
          inp.focus(); inp.select();
          function commit() { LW.renamePlayer(p.id, inp.value); render(); }
          inp.onblur = commit;
          inp.onkeydown = function (e) { if (e.key === "Enter") commit(); if (e.key === "Escape") render(); };
        };
        row.appendChild(ed);

        if (LW.players().length > 1) {
          var rm = el("button", "lw-pmini danger", "Remove");
          var armed = false;
          rm.onclick = function () {
            if (armed) { LW.removePlayer(p.id); render(); return; }
            armed = true; rm.textContent = "Sure?";
            setTimeout(function () { armed = false; if (rm.isConnected) rm.textContent = "Remove"; }, 2500);
          };
          row.appendChild(rm);
        }
        list.appendChild(row);
      });
      panel.appendChild(list);

      if (LW.players().length < 6) {
        var add = el("button", "lw-padd", "+ Add a player");
        add.onclick = function () { LW.addPlayer(); closePanel(); location.reload(); };
        panel.appendChild(add);
      }
      var note = el("p", "lw-pnote", "Everyone here shares this device. Progress is kept separately for each name.");
      panel.appendChild(note);
    }
  }

  function openSettingsPanel(anchor) {
    if (panel) { closePanel(); return; }
    panel = el("div", "lw-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Settings");
    var head = el("div", "lw-panel-head", "<span>Settings</span>");
    var x = el("button", "lw-panel-x", "\u2715");
    x.setAttribute("aria-label", "Close");
    x.onclick = closePanel;
    head.appendChild(x);
    panel.appendChild(head);

    /* How I learn best: three switches that follow this player everywhere */
    if (typeof LWModes !== "undefined") {
      var lh = el("div", "lw-lhead", '<b>How I learn best</b><span>Turn on any that help. You can mix them.</span>');
      panel.appendChild(lh);
      LWModes.KEYS.forEach(function (k) {
        var info = LWModes.INFO[k];
        var row = el("div", "lw-srow lw-lrow", '<span class="lw-ltext"><span class="lw-slabel">' + info.t + '</span><span class="lw-ldesc">' + info.d + '</span></span>');
        var b = el("button", "lw-toggle");
        b.type = "button";
        b.setAttribute("aria-label", info.t);
        function paint() { var on = LWModes.on(k); b.textContent = on ? "On" : "Off"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
        b.onclick = function () { LWModes.set(k, !LWModes.on(k)); paint(); };
        paint();
        row.appendChild(b);
        panel.appendChild(row);
      });
      panel.appendChild(el("div", "lw-lsep"));
    }

    var sRow = el("div", "lw-srow", '<span class="lw-slabel">Sound</span>');
    var sBtn = el("button", "lw-toggle");
    function paintSound() {
      var on = LW.get("sound");
      sBtn.textContent = on ? "On" : "Off";
      sBtn.classList.toggle("on", !!on);
      sBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    sBtn.onclick = function () { LW.set("sound", !LW.get("sound")); paintSound(); };
    paintSound();
    sRow.appendChild(sBtn);
    panel.appendChild(sRow);

    var mRow = el("div", "lw-srow", '<span class="lw-slabel">Theme</span>');
    var seg2 = el("div", "lw-seg");
    [["light", "Light"], ["dark", "Dark"]].forEach(function (pair) {
      var b = el("button", "lw-toggle", pair[1]);
      b.setAttribute("aria-pressed", (LW.get("theme") || "light") === pair[0] ? "true" : "false");
      b.classList.toggle("on", (LW.get("theme") || "light") === pair[0]);
      b.onclick = function () {
        LW.set("theme", pair[0]); applyTheme();
        seg2.querySelectorAll(".lw-toggle").forEach(function (o) { o.classList.remove("on"); o.setAttribute("aria-pressed","false"); });
        b.classList.add("on"); b.setAttribute("aria-pressed","true");
      };
      seg2.appendChild(b);
    });
    mRow.appendChild(seg2);
    panel.appendChild(mRow);

    var tRow = el("div", "lw-srow", '<span class="lw-slabel">Text size</span>');
    var seg = el("div", "lw-seg");
    [["small", "A"], ["medium", "A"], ["large", "A"]].forEach(function (pair, i) {
      var b = el("button", "lw-sz s" + (i + 1), pair[1]);
      b.setAttribute("aria-label", pair[0] + " text");
      b.classList.toggle("on", LW.get("textSize") === pair[0]);
      b.onclick = function () {
        LW.set("textSize", pair[0]); applyTextSize();
        seg.querySelectorAll(".lw-sz").forEach(function (o) { o.classList.remove("on"); });
        b.classList.add("on");
      };
      seg.appendChild(b);
    });
    tRow.appendChild(seg);
    panel.appendChild(tRow);

    var note = el("p", "lw-pnote", "These settings belong to the player who is currently picked.");
    panel.appendChild(note);

    anchor.parentNode.appendChild(panel);
    document.addEventListener("keydown", onEsc);
  }

  /* ---------- shared masthead header (same markup every page uses) ---------- */
  function buildHeader() {
    var header = el("header", "topbar lw-mounted");

    var top = el("div", "tb-top");
    var brand = el("a", "tb-brand");
    brand.href = href(document.documentElement.lang === "es" ? "es/index.html" : "index.html");
    brand.innerHTML = MARK + '<span class="tb-name"><span class="tb-nm">Luther\'s World</span><span class="tb-tag">Walk the story. Learn the faith.</span></span>';
    top.appendChild(brand);

    var side = el("div", "tb-side");
    var p = LW.active();
    var unnamed = /^Player \d+$/.test(p.name || "");
    var pill = el("button", "lw-toppill" + (unnamed ? " lw-toppill-new" : ""),
      '<span class="av" style="background:' + LW.AVATARS[p.avatar].c + ';color:#fff;font-size:.8rem;font-weight:700;width:28px;height:28px;min-width:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;line-height:1">' + (unnamed ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>' : esc((p.name||'?').charAt(0).toUpperCase())) + '</span>' + '<span>' + (unnamed ? '<span class="lw-add-long">Add your name</span><span class="lw-add-short">Add name</span>' : esc(p.name)) + '</span>');
    if (unnamed) pill.setAttribute("aria-label", "Add your name");
    pill.onclick = function (e) { e.stopPropagation(); openPlayerPanel(pill); };
    side.appendChild(pill);
    /* Language switch: always in the header, so a learner can go to
       Spanish and back from any page. It opens the same page in the other
       language when there is one (the page's hreflang link), otherwise that
       language's home page, and remembers the choice for Learn the Faith. */
    var lang = (typeof LW_LANG !== "undefined" && LW_LANG === "es") ? "es" : "en";
    var to = lang === "es" ? "en" : "es";
    var twin = document.querySelector('link[rel="alternate"][hreflang="' + to + '"]');
    var sw = el("a", "lw-toplang", '<span class="lw-lang-long">' + (to === "es" ? "Español" : "English") + '</span><span class="lw-lang-short" aria-hidden="true">' + (to === "es" ? "ES" : "EN") + '</span>');
    try { sw.href = twin ? new URL(twin.href).pathname : href(to === "es" ? "es/index.html" : "index.html"); }
    catch (e) { sw.href = href(to === "es" ? "es/index.html" : "index.html"); }
    sw.setAttribute("lang", to);
    sw.setAttribute("hreflang", to);
    sw.setAttribute("data-no-tr", "");
    sw.setAttribute("aria-label", to === "es" ? "Ver en español" : "View in English");
    sw.onclick = function () { try { localStorage.setItem("lw-lang", to); } catch (e) {} };
    side.appendChild(sw);
    var set = el("button", "lw-topset", '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>');
    set.setAttribute("aria-label", "Settings");
    set.onclick = function (e) { e.stopPropagation(); openSettingsPanel(set); };
    side.appendChild(set);
    top.appendChild(side);


    header.appendChild(top);

    var nav = el("nav", "tb-nav");
    nav.setAttribute("aria-label", "Main navigation");
    NAV.forEach(function (item) {
      var a = el("a", "tb-link" + (item.id === cur ? " active" : ""));
      a.href = href(item.href);
      a.textContent = item.label;
      if (item.id === cur) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    header.appendChild(nav);

    return header;
  }

  /* Collapsed sections open for printing, and a link to something
     inside a collapsed section opens it. */
  function openAllDetails() { document.querySelectorAll("details").forEach(function (d) { d.open = true; }); }
  function openForHash() {
    if (!location.hash) return;
    var t = null; try { t = document.querySelector(location.hash); } catch (e) {}
    if (!t) return;
    var d = t.tagName === "DETAILS" ? t : t.closest("details");
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest("details"); }
    var inner = t.querySelector && t.querySelector("details"); if (inner) inner.open = true;
  }
  window.addEventListener("beforeprint", openAllDetails);
  window.addEventListener("hashchange", openForHash);
  document.addEventListener("DOMContentLoaded", openForHash);

  /* Register the service worker so the site keeps working without a signal.
     Only on https (or localhost), only once, and never on a Vercel preview URL,
     so a preview you are checking never installs itself. */
  function offlineReady() {
    try {
      if (!("serviceWorker" in navigator)) return;
      var h = location.hostname;
      if (h.indexOf("vercel.app") > -1 && h !== "luthersworld.vercel.app") return;
      var base = (typeof LW_BASE !== "undefined" ? LW_BASE : "") || "";
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    } catch (e) {}
  }
  function leaderNote(header) {
    try {
      var note = new URLSearchParams(location.search).get("note");
      if (!note) return;
      note = String(note).slice(0, 120);
      var es = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
      var box = document.createElement("div");
      box.className = "lw-note-banner";
      box.setAttribute("role", "note");
      box.innerHTML = '<span class="lw-note-k">A note from whoever sent you this link</span><span class="lw-note-t">' + es(note) + '</span>';
      if (header && header.parentNode) header.parentNode.insertBefore(box, header.nextSibling);
    } catch (e) {}
  }
  return {
    /* ?note=... travels inside a link a leader or parent sent (see assign.html).
       It is shown once, under the header, as plain text. Nothing is saved. */
    leaderNote: function () {},
    mount: function (opts) {
      if (document.querySelector("header.lw-mounted")) return;
      opts = opts || {};
      cur = (typeof lwNavCurrent === "function" ? lwNavCurrent() : "") || opts.page || "";
      base = opts.base || "";
      applyTextSize();
      applyTheme();

      /* Runs at the very top of <body>, before the page content is
         parsed, so the header is part of the first paint and nothing
         below it moves. Pages that still call mount() at the bottom
         get the same result, just later. */
      var main = document.querySelector("main");
      var header = buildHeader();
      if (main) {
        main.classList.add("lw-main");
        main.parentNode.insertBefore(header, main);
      } else {
        document.body.insertBefore(header, document.body.firstChild);
        document.addEventListener("DOMContentLoaded", function () {
          var m = document.querySelector("main"); if (m) m.classList.add("lw-main");
        });
      }
      document.body.classList.add("lw-shelled");
      leaderNote(header);
      offlineReady();

      document.addEventListener("click", function (e) {
        if (panel && !panel.contains(e.target)) closePanel();
      });
    },
    closePanel: closePanel
  };
})();
