/* ============================================================
   STOP CELEBRATE — shown once, the moment a stamp is newly
   earned (justStamped === true from fpStamp). Not shown on
   replays of an already-earned puzzle; the quiet "done" banner
   still handles that case exactly as before.

   Uses the real Luther Rose (luther-rose.png) at full size, since
   this is the one moment worth the full four-color seal — the
   passport grid itself uses the smaller mark and stays quiet.
   ============================================================ */
var LWCelebrate = (function () {
  var built = false, overlay = null;

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function build() {
    if (built) return;
    built = true;
    overlay = document.createElement("div");
    overlay.className = "lw-cel";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "lwCelName");
    overlay.innerHTML =
      '<div class="lw-cel-card">' +
        '<p class="lw-cel-eyebrow">Stop complete</p>' +
        '<img class="lw-cel-rose" src="' + (window.LW_BASE || "") + 'luther-rose.png?v=2026100149" alt="The Luther Rose" width="150" height="150">' +
        '<p class="lw-cel-name" id="lwCelName"></p>' +
        '<p class="lw-cel-sub" id="lwCelSub"></p>' +
        '<button type="button" class="lw-cel-btn">Continue</button>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector(".lw-cel-btn").addEventListener("click", hide);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) hide(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay.classList.contains("show")) hide(); });
  }

  function hide() {
    overlay.classList.remove("show");
    document.body.classList.remove("lw-cel-lock");
  }

  /* worldKey: a key from WORLDS. Call only when justStamped is true. */
  function show(worldKey) {
    if (typeof WORLDS === "undefined" || !WORLDS[worldKey]) return;
    build();
    var w = WORLDS[worldKey];
    var earned = (typeof LW !== "undefined" && typeof LW.earnedCount === "function") ? LW.earnedCount() : null;
    var total = (typeof WORLDS !== "undefined") ? Object.keys(WORLDS).length : 11;
    overlay.querySelector("#lwCelName").textContent = w.name;
    overlay.querySelector("#lwCelSub").textContent =
      earned != null ? earned + " of " + total + " stops collected" : "Stamped in your passport";
    overlay.classList.add("show");
    document.body.classList.add("lw-cel-lock");
    overlay.querySelector(".lw-cel-btn").focus();
  }

  return { show: show };
})();
