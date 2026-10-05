/* ============================================================
   LUTHER'S WORLD · YOUR TURN
   Wires the "Your turn" choices on trail stops. Picking one shows a
   short reply written for that choice. Nothing is saved, sent, or
   remembered: the reply disappears when you leave the page.
   ============================================================ */
(function () {
  function wire(box) {
    var chips = box.querySelectorAll(".ins-chip");
    var replies = box.querySelectorAll("[data-r]");
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener("click", function () {
        var i = c.getAttribute("data-i");
        var on = c.getAttribute("aria-pressed") === "true";
        Array.prototype.forEach.call(chips, function (o) { o.setAttribute("aria-pressed", "false"); });
        Array.prototype.forEach.call(replies, function (r) { r.hidden = true; });
        if (!on) {
          c.setAttribute("aria-pressed", "true");
          var r = box.querySelector('[data-r="' + i + '"]');
          if (r) r.hidden = false;
        }
      });
    });
  }
  /* Focus: one "show more" button stands in for the extras */
  function addShowMore() {
    var anchor = document.querySelector(".wd-games") || document.querySelector(".wd-story");
    if (!anchor || document.querySelector(".lw-showmore")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "btn-secondary lw-showmore";
    b.textContent = document.documentElement.lang === "es" ? "Ver más sobre esta parada" : "Show more about this stop";
    b.onclick = function () { document.documentElement.classList.add("lw-showall"); };
    anchor.parentNode.insertBefore(b, anchor);
  }
  /* Read together: the family questions and "Your turn" start open */
  function together() {
    if (!document.documentElement.classList.contains("lw-together")) return;
    var k = document.querySelector("#kitchen details"); if (k) k.open = true;
    var t = document.querySelector(".ins-deep details"); if (t) t.open = true;
  }
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-turn]"), wire);
    addShowMore(); together();
    document.addEventListener("lw-modes", together);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
