/* ============================================================
   LUTHER'S WORLD · LUTHER'S CHOICE (trail stops)
   A short "you are Martin" scene with three choices. Each one shows
   what would likely have followed, then what Luther actually did and
   what it cost him. Nothing is saved. The data lives in choice-data.js.
   ============================================================ */
(function () {
  if (typeof LW_CHOICES === "undefined") return;
  var css = ".wd-choice{margin:26px 0 6px}.wd-choice-top{margin-top:14px}" +
    ".lc-card{background:var(--paper);border-radius:var(--radius-md,18px);box-shadow:var(--shadow-sm);padding:20px 18px}" +
    ".lc-kick{font-size:.85rem;font-weight:700;color:var(--site-acc);margin:0 0 6px}" +
    ".lc-scene{font-family:var(--display);font-size:1.18rem;line-height:1.5;color:var(--ink);margin:0 0 14px}" +
    ".lc-opts{display:grid;gap:8px}" +
    ".lc-opt{text-align:left;justify-content:flex-start;min-height:52px;white-space:normal;line-height:1.3;width:100%}" +
    ".lc-note{border-radius:14px;padding:14px 16px;line-height:1.55;margin-top:12px}" +
    ".lc-note.pick{background:var(--gold-soft);border:1.5px solid var(--gold)}" +
    ".lc-note.did{background:var(--site-acc-soft,#f3ecf2);color:var(--site-acc-deep,#3f2247)}" +
    ".lc-note b{display:block;margin-bottom:4px}" +
    ".lc-note p{margin:0}" +
    ".lc-cost{font-size:.92rem;color:var(--ink2);margin-top:8px}" +
    ".lc-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}" +
    ".lc-small{font-size:.82rem;color:var(--ink3);margin:10px 0 0}" +
    "html[data-theme=\"dark\"] .lc-note.did{color:var(--site-acc-text,#e3bddb)}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var box = document.getElementById("choice"); if (!box) return;
  var key = box.getAttribute("data-stop"), C = LW_CHOICES[key]; if (!C) return;
  var ES = document.documentElement.lang === "es";
  var L = ES ? { kick: "La decisión de Lutero · Empieza aquí", ask: "¿Qué haces?", note: "Nada de lo que elijas se guarda ni se comparte. Cada camino enseña algo.", chose: "Elegiste: ", did: "Eso fue lo que hizo Lutero.", what: "Lo que hizo Lutero", cost: "Lo que le costó:", again: "Probar otro camino", story: "Leer toda la historia ›" }
             : { kick: "Luther's choice · Start here", ask: "What do you do?", note: "Nothing you pick is saved or shared. Every path teaches something.", chose: "You chose: ", did: "That is what Luther did.", what: "What Luther did", cost: "What it cost him:", again: "Try another path", story: "Read the whole story ›" };
  var pick = null;
  function draw() {
    var html = '<div class="lc-card"><p class="lc-kick">' + L.kick + '</p><p class="lc-scene">' + esc(C.scene) + '</p>';
    if (pick === null) {
      html += '<div class="lc-opts" role="group" aria-label="' + L.ask + '">' + C.opts.map(function (o, i) { return '<button type="button" class="btn-secondary lc-opt" data-i="' + i + '">' + esc(o.t) + '</button>'; }).join("") + '</div><p class="lc-small">' + L.note + '</p>';
    } else {
      var o = C.opts[pick];
      html += '<div class="lc-note pick"><b>' + L.chose + esc(o.t) + '</b><p>' + esc(o.r) + '</p></div>' +
        '<div class="lc-note did"><b>' + (o.did ? L.did : L.what) + '</b><p>' + esc(C.did) + '</p><p class="lc-cost"><b style="display:inline">' + L.cost + '</b> ' + esc(C.cost) + '</p></div>' +
        '<div class="lc-row"><button type="button" class="btn-secondary" data-i="-1">' + L.again + '</button><a class="btn-secondary" href="#story">' + L.story.replace(" ›", "") + ' &rsaquo;</a>' + (C.link ? '<a class="btn-secondary" href="' + esc(C.link.h) + '">' + esc(C.link.t) + ' &rsaquo;</a>' : '') + '</div>';
    }
    box.innerHTML = html + '</div>';
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-i]"); if (!b) return;
    var i = +b.dataset.i; pick = i < 0 ? null : i;
    if (pick !== null && typeof LWPractice !== "undefined") LWPractice.mark();
    draw();
    if (pick !== null) { var n = box.querySelector(".lc-note"); if (n) n.scrollIntoView({ behavior: (typeof reducedMotion === "function" && reducedMotion()) ? "auto" : "smooth", block: "nearest" }); }
  });
  draw();
})();
