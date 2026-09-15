/* ============================================================
   LUTHER'S WORLD — APP SHELL
   The frame that never changes. Every page calls LWShell.mount()
   and gets the same rail, the same player pill, the same settings.
   Pages supply only their content column.

   On wide screens the rail sits on the left and stays put. On a
   phone it becomes a bottom bar, because thumbs live down there.
   ============================================================ */
var LWShell = (function () {

  var NAV = [
    { id: "home", href: "index.html", label: "The Trail", icon: "\uD83D\uDDFA\uFE0F", primary: true },
    { id: "passport", href: "passport.html", label: "Passport", icon: "\uD83D\uDCD6", primary: true },
    { id: "wordsearch", href: "word-search.html", label: "Word Search", icon: "\uD83D\uDD0D" },
    { id: "crossword", href: "crossword.html", label: "Crossword", icon: "\u270F\uFE0F" },
    { id: "study", href: "study.html", label: "Study", icon: "\uD83D\uDCDA" },
    { id: "about", href: "about.html", label: "About", icon: "\u2139\uFE0F" }
  ];

  var MARK = '<svg viewBox="0 0 280 280" aria-hidden="true" focusable="false"><circle cx="140" cy="140" r="111" fill="#faf6ec"/><circle cx="140" cy="140" r="111" fill="none" stroke="#c99a2e" stroke-width="3.5"/><path d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z" fill="#fff" stroke="#c99a2e" stroke-width="2" stroke-linejoin="round"/><path d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z" fill="#fff" stroke="#c99a2e" stroke-width="2" stroke-linejoin="round" transform="rotate(72,140,140)"/><path d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z" fill="#fff" stroke="#c99a2e" stroke-width="2" stroke-linejoin="round" transform="rotate(144,140,140)"/><path d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z" fill="#fff" stroke="#c99a2e" stroke-width="2" stroke-linejoin="round" transform="rotate(216,140,140)"/><path d="M140,114 C112,96,98,72,101,56 C104,45,124,42,140,42 C156,42,176,45,179,56 C182,72,168,96,140,114Z" fill="#fff" stroke="#c99a2e" stroke-width="2" stroke-linejoin="round" transform="rotate(288,140,140)"/><path d="M140,110 C140,98,121,93,110,107 C99,121,103,142,124,160 C129,165,140,175,140,180 C140,175,151,165,156,160 C177,142,181,121,170,107 C159,93,140,98,140,110Z" fill="#5b2a54"/></svg>';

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
          '<span class="av">' + LW.AVATARS[p.avatar].e + '</span>' +
          '<span class="nm">' + esc(p.name) + '</span>' +
          '<span class="ct">' + LW.earnedCount(p.id) + ' stamps</span>');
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

  /* ---------- rail ---------- */
  function buildRail() {
    var rail = el("aside", "lw-rail");
    rail.setAttribute("aria-label", "Main navigation");

    var brand = el("a", "lw-brand");
    brand.href = href("index.html");
    brand.innerHTML = '<span class="lw-mark">' + MARK + '</span><span class="lw-bname">Luther\'s World</span>';
    rail.appendChild(brand);

    var nav = el("nav", "lw-nav");
    NAV.forEach(function (item, i) {
      if (i === 2) nav.appendChild(el("div", "lw-navsep", "Ways to play"));
      var a = el("a", "lw-link" + (item.id === cur ? " on" : ""));
      a.href = href(item.href);
      a.innerHTML = '<span class="lw-ico" aria-hidden="true">' + item.icon + '</span><span>' + item.label + '</span>';
      if (item.id === cur) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    rail.appendChild(nav);

    var foot = el("div", "lw-railfoot");
    var p = LW.active();
    var pill = el("button", "lw-pill",
      '<span class="av">' + LW.AVATARS[p.avatar].e + '</span>' +
      '<span class="pt"><span class="nm">' + esc(p.name) + '</span>' +
      '<span class="ct">' + LW.earnedCount() + ' of 11 stamps</span></span>');
    pill.onclick = function (e) { e.stopPropagation(); openPlayerPanel(pill); };
    foot.appendChild(pill);

    var set = el("button", "lw-setbtn", '<span aria-hidden="true">\u2699\uFE0F</span> Settings');
    set.onclick = function (e) { e.stopPropagation(); openSettingsPanel(set); };
    foot.appendChild(set);
    rail.appendChild(foot);

    return rail;
  }

  /* ---------- mobile bottom bar ---------- */
  function buildBar() {
    var bar = el("nav", "lw-bar");
    bar.setAttribute("aria-label", "Main navigation");
    NAV.filter(function (n) { return n.id !== "about"; }).slice(0, 5).forEach(function (item) {
      var a = el("a", "lw-barlink" + (item.id === cur ? " on" : ""));
      a.href = href(item.href);
      a.innerHTML = '<span class="lw-ico" aria-hidden="true">' + item.icon + '</span><span>' + item.label + '</span>';
      if (item.id === cur) a.setAttribute("aria-current", "page");
      bar.appendChild(a);
    });
    return bar;
  }

  /* ---------- mobile top strip: brand + player ---------- */
  function buildTop() {
    var top = el("header", "lw-top");
    var brand = el("a", "lw-topbrand");
    brand.href = href("index.html");
    brand.innerHTML = '<span class="lw-mark">' + MARK + '</span><span>Luther\'s World</span>';
    top.appendChild(brand);

    var wrap = el("div", "lw-topright");
    var p = LW.active();
    var pill = el("button", "lw-toppill",
      '<span class="av">' + LW.AVATARS[p.avatar].e + '</span><span>' + esc(p.name) + '</span>');
    pill.onclick = function (e) { e.stopPropagation(); openPlayerPanel(pill); };
    wrap.appendChild(pill);
    var set = el("button", "lw-topset", "\u2699\uFE0F");
    set.setAttribute("aria-label", "Settings");
    set.onclick = function (e) { e.stopPropagation(); openSettingsPanel(set); };
    wrap.appendChild(set);
    top.appendChild(wrap);
    return top;
  }

  return {
    mount: function (opts) {
      opts = opts || {};
      cur = opts.page || "";
      base = opts.base || "";
      applyTextSize();

      var main = document.querySelector("main");
      if (!main) return;
      main.classList.add("lw-main");

      var app = el("div", "lw-app");
      var content = el("div", "lw-content");
      main.parentNode.insertBefore(app, main);
      content.appendChild(buildTop());
      content.appendChild(main);
      app.appendChild(buildRail());
      app.appendChild(content);
      document.body.appendChild(buildBar());
      document.body.classList.add("lw-shelled");

      document.addEventListener("click", function (e) {
        if (panel && !panel.contains(e.target)) closePanel();
      });
    },
    closePanel: closePanel
  };
})();
