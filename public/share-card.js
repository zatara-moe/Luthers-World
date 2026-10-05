/* ============================================================
   LUTHER'S WORLD · SHARE CARD
   One small card, the same on every game: a spoiler-free grid of
   squares, a title, and two buttons (Share, Copy). It never shows
   a score, a rank, or a time. It shows that someone did today's
   puzzle, the way the popular daily games do, and nothing more.

   LWShare.render(container, {
     title:  "Today's Four #12",
     sub:    "Luther's World",            optional
     grid:   "🟪🟪🟪🟪\n🟨🟨🟨🟨",         optional, emoji rows
     text:   "the exact text to share",   built from the above if missing
     url:    "https://luthersworld.com/today",
     note:   "small line under the buttons", optional
     before: element to insert the card before (defaults to append)
   });
   ============================================================ */
var LWShare = (function () {
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function isEs() { return document.documentElement.lang === "es"; }
  function buildText(o) {
    var lines = [];
    lines.push((o.sub ? o.sub + " · " : "Luther's World · ") + o.title);
    if (o.grid) lines.push(o.grid);
    if (o.url) lines.push(o.url);
    return lines.join("\n");
  }
  function render(container, o) {
    if (!container || !o) return null;
    var es = isEs();
    var old = container.querySelector(":scope > .lw-share");
    if (old) old.remove();
    var card = document.createElement("div");
    card.className = "lw-share";
    var text = o.text || buildText(o);
    card.innerHTML =
      '<p class="lw-share-title">' + esc(o.title) + '</p>' +
      (o.sub ? '<p class="lw-share-sub">' + esc(o.sub) + '</p>' : '') +
      (o.grid ? '<div class="lw-share-grid" aria-hidden="true">' + esc(o.grid) + '</div>' : '') +
      '<div class="lw-share-acts">' +
        '<button type="button" class="btn-primary lw-share-btn">' + (es ? "Compartir" : "Share") + '</button>' +
        '<button type="button" class="btn-secondary lw-share-copy">' + (es ? "Copiar" : "Copy") + '</button>' +
      '</div>' +
      (o.note ? '<p class="lw-share-note">' + esc(o.note) + '</p>' : '');
    var shareBtn = card.querySelector(".lw-share-btn"), copyBtn = card.querySelector(".lw-share-copy");
    function flash(b, msg) { var t = b.textContent; b.textContent = msg; setTimeout(function () { b.textContent = t; }, 1800); }
    function copy(b) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { flash(b, es ? "Copiado" : "Copied"); }, function () { fallbackCopy(b); });
      } else fallbackCopy(b);
    }
    function fallbackCopy(b) {
      try {
        var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
        flash(b, es ? "Copiado" : "Copied");
      } catch (e) { flash(b, es ? "No se pudo copiar" : "Could not copy"); }
    }
    shareBtn.onclick = function () {
      if (navigator.share) navigator.share({ text: text }).catch(function () {});
      else copy(shareBtn);
    };
    copyBtn.onclick = function () { copy(copyBtn); };
    if (!navigator.share) shareBtn.textContent = es ? "Copiar para compartir" : "Copy to share";
    if (!navigator.share) copyBtn.style.display = "none";
    if (o.before && o.before.parentNode === container) container.insertBefore(card, o.before);
    else container.appendChild(card);
    return card;
  }
  /* handy square sets. One palette, used everywhere, so a share looks like Luther's World. */
  var SQ = { yes: "🟪", no: "⬜", gold: "🟨", green: "🟩", star: "⭐" };
  function row(arr, map) { return arr.map(function (v) { return map[v] || v; }).join(""); }
  return { render: render, SQ: SQ, row: row, text: buildText };
})();
