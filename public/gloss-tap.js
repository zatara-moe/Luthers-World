/* ============================================================
   LUTHER'S WORLD · TAP-TO-EXPLAIN (for pages outside the app)
   Makes church words tappable in any text. Tapping one opens a
   short meaning right below, with Listen, Close, and a link to
   the full Words to Know list.

   Uses the same word list as Learn the Faith (glossary-data.js,
   old words and picture words), so a word means the same thing
   everywhere on the site.

   How a page uses it:
     LWGloss.mark(text)        text as safe HTML, church words tappable
     LWGloss.chips([texts])    a "Words to know" row, for places where
                               the text sits inside a button
     LWGloss.wire(root)        turn on tapping inside root (once)
     LWGloss.close()           close any open meaning (call on re-render)
   ============================================================ */
var LWGloss = (function () {
  var forms = null, byTerm = {}, open = null, uid = 0, wired = [];
  /* Spanish pages (html lang="es") get Spanish labels and link to the Spanish word list. */
  var ES = (document.documentElement.getAttribute("lang") || "").indexOf("es") === 0;
  var TXT = ES
    ? { know: "Palabras para conocer", good: "Bueno saber:", close: "Cerrar", all: "Todas las palabras para conocer", page: (location.pathname.indexOf("/es/") > -1 ? "palabras.html" : "es/palabras.html") }
    : { know: "Words to know", good: "Good to know:", close: "Close", all: "All words to know", page: "words.html" };
  function termSlug(t) { return (ES && typeof lwSlug === "function") ? lwSlug(t) : slug(t); }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function load() {
    if (forms) return forms;
    forms = [];
    if (typeof lwGlossAuto !== "function") return forms;
    lwGlossAuto().forEach(function (f) { forms.push(f); byTerm[f[1].t] = f[1]; });
    return forms;
  }

  var re = null;
  function regex() {
    if (re) return re;
    var list = load();
    if (!list.length) return null;
    var pats = list.map(function (f) {
      return f[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+").replace(/'/g, "['\u2019]");
    });
    re = new RegExp("\\b(" + pats.join("|") + ")\\b", "gi");
    return re;
  }
  function entryFor(m) {
    var k = m.toLowerCase().replace(/\s+/g, " ").replace(/\u2019/g, "'");
    var list = load();
    for (var i = 0; i < list.length; i++) if (list[i][0] === k) return list[i][1];
    return null;
  }

  /* Where church words sit in a text: [{s, e, entry}], first use of each only. */
  function find(text, opts) {
    opts = opts || {};
    var r = regex(), out = [], seen = opts.seen || {};
    if (!r || !text) return out;
    r.lastIndex = 0;
    var m;
    while ((m = r.exec(text))) {
      var e = entryFor(m[0]);
      if (!e || seen[e.t]) continue;
      if (opts.skip && opts.skip(e, m.index, m.index + m[0].length)) continue;
      seen[e.t] = 1;
      out.push({ s: m.index, e: m.index + m[0].length, entry: e });
    }
    return out;
  }

  function button(label, e) {
    return '<button type="button" class="lwg" data-lwg="' + esc(e.t) + '" aria-expanded="false">' + label + '</button>';
  }

  function mark(text, opts) {
    text = String(text || "");
    var hits = find(text, opts), html = "", at = 0;
    hits.forEach(function (h) {
      html += esc(text.slice(at, h.s)) + button(esc(text.slice(h.s, h.e)), h.entry);
      at = h.e;
    });
    return html + esc(text.slice(at));
  }

  function chips(texts, opts) {
    var seen = {}, found = [];
    (texts || []).forEach(function (t) {
      find(t, { seen: seen, skip: opts && opts.skip }).forEach(function (h) { found.push(h.entry); });
    });
    if (!found.length) return "";
    return '<div class="lwg-chips" data-lwg-host><span class="lwg-chips-label">' + TXT.know + '</span>' +
      found.map(function (e) {
        return '<button type="button" class="lwg-chip" data-lwg="' + esc(e.t) + '" aria-expanded="false">' + esc(e.t) + '</button>';
      }).join("") + '</div>';
  }

  /* ---------- the meaning box ---------- */
  function stopSpeaking() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (x) {} }

  function close(returnFocus) {
    if (!open) return;
    stopSpeaking();
    var o = open; open = null;
    if (o.note.parentNode) o.note.parentNode.removeChild(o.note);
    if (o.btn) {
      o.btn.setAttribute("aria-expanded", "false");
      o.btn.removeAttribute("aria-controls");
      if (returnFocus && document.contains(o.btn)) o.btn.focus();
    }
  }

  function show(btn) {
    var e = byTerm[btn.getAttribute("data-lwg")] || (typeof lwGlossFind === "function" && lwGlossFind(btn.getAttribute("data-lwg")));
    if (!e) return;
    var same = open && open.btn === btn;
    close(false);
    if (same) return;

    var host = btn.closest("[data-lwg-host]") || btn.closest("p,li") || btn.parentNode;
    var id = "lwg-note-" + (++uid);
    var note = document.createElement("div");
    note.className = "lwg-note";
    note.id = id;
    note.setAttribute("role", "status");
    var canSpeak = false; /* Read-aloud removed in part 49: device voices sound robotic. */
    note.innerHTML =
      '<b class="lwg-t">' + esc(e.t) + '</b>' +
      '<span>' + esc(e.m) + '</span>' +
      (e.n ? '<span><b>' + TXT.good + '</b> ' + esc(e.n) + '</span>' : '') +
      '<div class="lwg-row">' +
        (canSpeak ? '<button type="button" class="lwg-btn" data-lwg-act="listen" aria-pressed="false">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>Listen</button>' : '') +
        '<button type="button" class="lwg-btn" data-lwg-act="close">' + TXT.close + '</button>' +
        '<a class="lwg-btn" href="' + TXT.page + '#' + termSlug(e.t) + '">' + TXT.all + '</a>' +
      '</div>';
    host.insertAdjacentElement("afterend", note);
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-controls", id);
    open = { btn: btn, note: note, entry: e };
    /* in long text the meaning can land below the screen: bring it into view */
    try {
      var r = note.getBoundingClientRect(), vh = window.innerHeight || 0, bar = 90;
      if (r.bottom > vh - bar) {
        var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollBy({ top: Math.min(r.bottom - vh + bar + 12, r.top - 80), behavior: calm ? "auto" : "smooth" });
      }
    } catch (x) {}

    var listen = note.querySelector('[data-lwg-act="listen"]');
    if (listen) listen.onclick = function () {
      if (listen.getAttribute("aria-pressed") === "true") { stopSpeaking(); listen.setAttribute("aria-pressed", "false"); return; }
      stopSpeaking();
      var u = new SpeechSynthesisUtterance(e.t + ". " + e.m + (e.n ? " " + e.n : ""));
      u.rate = 0.95;
      u.onend = u.onerror = function () { listen.setAttribute("aria-pressed", "false"); };
      listen.setAttribute("aria-pressed", "true");
      speechSynthesis.speak(u);
    };
    note.querySelector('[data-lwg-act="close"]').onclick = function () { close(true); };
  }

  function wire(root) {
    root = root || document;
    if (wired.indexOf(root) > -1) return;
    wired.push(root);
    root.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-lwg]");
      if (!b || !root.contains(b)) return;
      ev.preventDefault();
      ev.stopPropagation();
      show(b);
    });
    if (wired.length === 1) document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && open) close(true);
    });
  }

  /* styles live here so every page gets the same look */
  (function css() {
    if (document.getElementById("lwg-css")) return;
    var s = document.createElement("style");
    s.id = "lwg-css";
    s.textContent =
      ".lwg{font:inherit;color:var(--site-acc,#5b2a54);background:none;border:0;padding:0;margin:0;display:inline;line-height:inherit;letter-spacing:inherit;text-align:inherit;cursor:pointer;" +
        "text-decoration:underline dotted;text-decoration-thickness:1.5px;text-underline-offset:.22em}" +
      ".lwg[aria-expanded=true]{background:var(--gold-soft,#faf3e2);border-radius:4px;text-decoration-style:solid}" +
      ".lwg:focus-visible,.lwg-chip:focus-visible,.lwg-btn:focus-visible{outline:2px solid var(--site-acc,#5b2a54);outline-offset:2px;border-radius:4px}" +
      ".lwg-note{display:grid;gap:6px;margin:12px 0 6px;padding:14px 16px;border-radius:var(--radius-md,14px);background:var(--gold-soft,#faf3e2);border:1.5px solid var(--gold,#c99a2e);" +
        "color:var(--ink,#241a22);font-family:var(--body,inherit);font-size:1rem;font-weight:400;line-height:1.55;text-align:left;letter-spacing:normal;animation:lwgIn .18s ease}" +
      ".lwg-t{font-size:1.05rem}" +
      ".lwg-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:4px}" +
      ".lwg-btn{font:inherit;font-size:.92rem;font-weight:700;min-height:40px;padding:6px 14px;border-radius:999px;border:1.5px solid var(--rule,#e4e0da);background:var(--paper,#fff);color:var(--ink,#241a22);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}" +
      ".lwg-btn[aria-pressed=true]{border-color:var(--site-acc,#5b2a54)}" +
      ".lwg-chips{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px}" +
      ".lwg-chips-label{flex-basis:100%;font-size:.85rem;font-weight:700;letter-spacing:0;text-transform:none;color:var(--ink3,#5f515a)}" +
      ".lwg-chip{font:inherit;font-size:.95rem;min-height:40px;padding:6px 14px;border-radius:999px;border:1.5px dashed var(--gold,#c99a2e);background:var(--paper,#fff);color:var(--ink,#241a22);cursor:pointer}" +
      ".lwg-chip[aria-expanded=true]{background:var(--gold-soft,#faf3e2);border-style:solid}" +
      ".lwg-hint{margin:10px 0 0;font-size:.9rem;color:var(--ink3,#5f515a)}" +
      "html[data-theme=dark] .lwg{color:var(--site-acc-text,#e3bddb)}" +
      "html[data-theme=dark] .lwg[aria-expanded=true]{color:var(--ink,#f3edf1)}" +
      "html[data-theme=dark] .lwg:focus-visible,html[data-theme=dark] .lwg-chip:focus-visible,html[data-theme=dark] .lwg-btn:focus-visible{outline-color:var(--site-acc-text,#e3bddb)}" +
      "html[data-theme=dark] .lwg-btn[aria-pressed=true]{border-color:var(--site-acc-text,#e3bddb)}" +
      "@keyframes lwgIn{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}" +
      "@media (prefers-reduced-motion:reduce){.lwg-note{animation:none}}" +
      "@media print{.lwg{color:inherit;text-decoration:none}.lwg-note,.lwg-chips{display:none}}";
    document.head.appendChild(s);
  })();

  return { find: find, mark: mark, chips: chips, wire: wire, close: close, button: button, esc: esc };
})();
