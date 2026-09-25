/* ============================================================
   LUTHER'S WORLD · LANGUAGE
   Decides which language a page shows, and translates screen
   labels that are built in code (buttons, headings, notes).

   Which language:
   - Pages inside /es/ are Spanish.
   - The app (confirmation.html) follows ?lang=es or ?lang=en in the
     address, then the learner's saved choice. Other pages are English.
   Lesson text itself is not translated here: Spanish lessons live in
   es/books-es.js and replace the English ones before the app starts.

   Screen labels: es/ui-es.js holds an exact list ("Home": "Inicio")
   and patterns for labels with numbers in them. This file applies
   them to every screen as it appears, so the app code stays one
   copy for both languages.
   ============================================================ */
var LW_LANG = (function () {
  var d = document.documentElement, l = "en";
  try {
    var forced = d.getAttribute("data-lw-lang");
    var q = /[?&]lang=(es|en)\b/.exec(location.search);
    if (forced) l = forced;
    else if (/\/es\//.test(location.pathname)) l = "es";
    else if (d.hasAttribute("data-lw-multilang")) {
      if (q) { l = q[1]; localStorage.setItem("lw-lang", l); }
      else l = localStorage.getItem("lw-lang") === "es" ? "es" : "en";
    }
  } catch (e) {}
  d.setAttribute("lang", l);
  return l;
})();

/* Base path to the site root, for pages inside /es/. */
/* A page can name its own way back to the site root with data-lw-root. */
var LW_ROOT = document.documentElement.getAttribute("data-lw-root") || (/\/es\//.test(location.pathname) ? "../" : "");

function lwSetLang(l) {
  try { localStorage.setItem("lw-lang", l); } catch (e) {}
}

/* Load Spanish helpers before the page goes on, so nothing flashes in English. */
if (LW_LANG === "es" && !window.LW_ES_UI) {
  var _v = (document.currentScript && /[?&]v=(\w+)/.exec(document.currentScript.src) || [])[1] || "1";
  document.write('<script src="' + LW_ROOT + 'es/ui-es.js?v=' + _v + '"><\/script>');
}

/* ---------- translating labels ---------- */
var LWI18N = (function () {
  var missing = window.__lwMissing = [];
  var seenMissing = {}, produced = {};
  var ATTRS = ["aria-label", "placeholder", "title", "alt"];

  function dict() { return window.LW_ES_UI || null; }

  /* Translate one string. Returns null when there is nothing to change. */
  function tr(s) {
    var D = dict();
    if (!D || s == null) return null;
    var raw = String(s), t = raw.trim();
    if (!t) return null;
    var lead = raw.slice(0, raw.indexOf(t)), tail = raw.slice(raw.indexOf(t) + t.length);
    if (Object.prototype.hasOwnProperty.call(D.exact, t)) { produced[D.exact[t]] = 1; return lead + D.exact[t] + tail; }
    for (var i = 0; i < D.rules.length; i++) {
      var r = D.rules[i];
      if (r[0].test(t)) {
        r[0].lastIndex = 0;
        var out = t.replace(r[0], r[1]);
        produced[out] = 1;
        return lead + out + tail;
      }
    }
    return null;
  }

  function note(s) {
    var t = String(s).trim();
    if (!t || seenMissing[t] || t.length < 2) return;
    /* record every label left untranslated (tests filter out Spanish lesson text) */
    if (!/[A-Za-z]/.test(t) || produced[t] || /[áéíóúñü¿¡]/i.test(t)) return;
    seenMissing[t] = 1;
    missing.push(t);
  }

  function node(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode;
      if (!p || /^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(p.nodeName) || (p.closest && p.closest("[data-no-tr]"))) return;
      var r = tr(n.nodeValue);
      if (r !== null && r !== n.nodeValue) n.nodeValue = r;
      else if (r === null) note(n.nodeValue);
      return;
    }
    if (n.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(n.nodeName) || n.hasAttribute("data-no-tr")) return;
    for (var a = 0; a < ATTRS.length; a++) {
      var v = n.getAttribute(ATTRS[a]);
      if (v) { var rv = tr(v); if (rv !== null) n.setAttribute(ATTRS[a], rv); else note(v); }
    }
    if (n.nodeName === "INPUT" && (n.type === "button" || n.type === "submit") && n.value) {
      var bv = tr(n.value); if (bv !== null) n.value = bv;
    }
    for (var c = n.firstChild; c; c = c.nextSibling) node(c);
  }

  function title() {
    var t = tr(document.title);
    if (t !== null && t !== document.title) document.title = t;
  }

  function start() {
    if (LW_LANG !== "es" || !dict()) return;
    node(document.body);
    title();
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "characterData") { node(m.target); continue; }
        for (var j = 0; j < m.addedNodes.length; j++) node(m.addedNodes[j]);
      }
      title();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (LW_LANG === "es") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  return { tr: function (s) { var r = tr(s); return r === null ? s : r; }, translate: node, missing: missing };
})();

/* Short helper for code: t("Home") gives "Inicio" in Spanish. */
function lwT(s) { return LW_LANG === "es" ? LWI18N.tr(s) : s; }

/* Letters with accents become plain letters, for #links like words.html#tentacion. */
function lwSlug(t) {
  return String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/* Voice for Listen buttons. */
function lwVoiceLang() { return LW_LANG === "es" ? "es-US" : "en-US"; }
