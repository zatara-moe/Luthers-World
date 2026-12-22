/* Luther's Trail as an illustrated map.
   Reads the stop cards already on the page (name, link, icon), so the map
   and the cards can never disagree. If this file fails, the cards remain. */
(function () {
  "use strict";
  /* Places on the road, in percent of the painting, in the order of the stops.
     side = where the name sits. */
  var SPOTS = [
    [50, 4, "under"], [84.5, 16, "left"], [50, 22, "under"], [9.6, 33.2, "right"],
    [50, 39, "under"], [85.8, 49.9, "left"], [49, 55.8, "under"], [8.6, 66.3, "right"],
    [50, 72.8, "under"], [85.4, 83.3, "left"], [50, 90.6, "under"]
  ];
  var ES = document.documentElement.lang === "es";
  var T = ES ? { map: "Mapa del Camino de Lutero", next: "siguiente", done: "sello ganado", open: "Leer sobre cada parada", close: "Ocultar las descripciones" }
             : { map: "Map of Luther's Trail", next: "next", done: "stamp earned", open: "Read about each stop", close: "Hide the descriptions" };

  function key(a) { return a.getAttribute("href").split("/").pop().replace(".html", ""); }

  function mount() {
    if (document.querySelector(".tm-map")) return;
    var trail = [].slice.call(document.querySelectorAll("section > .lw-trail")).filter(function (t) {
      return t.querySelector('a.lw-stop[href$="/eisleben.html"]');
    })[0];
    if (!trail) return;
    var cards = [].slice.call(trail.querySelectorAll("a.lw-stop"));
    if (cards.length !== SPOTS.length) return;

    var map = document.createElement("ol");
    map.className = "tm-map";
    map.setAttribute("aria-label", T.map);
    var nextGiven = false;
    cards.forEach(function (card, i) {
      var spot = SPOTS[i], name = card.querySelector(".lw-stopname"), icon = card.querySelector(".lw-stopmotif svg");
      var got = card.classList.contains("earned");
      if (!got && typeof LW !== "undefined" && LW.earned) { try { got = !!LW.earned(key(card)); } catch (e) {} }
      var next = !got && !nextGiven;
      if (next) nextGiven = true;

      var a = document.createElement("a");
      a.className = "tm-stop tm-" + spot[2] + (got ? " is-earned" : "") + (next ? " is-next" : "");
      a.href = card.getAttribute("href");
      a.style.left = spot[0] + "%";
      a.style.top = spot[1] + "%";
      var dot = document.createElement("span");
      dot.className = "tm-dot";
      dot.setAttribute("aria-hidden", "true");
      if (icon) {
        var copy = icon.cloneNode(true);
        dot.appendChild(copy);
        dot.style.borderColor = icon.getAttribute("stroke") || "";
      }
      if (got) dot.insertAdjacentHTML("beforeend", '<span class="tm-tick">\u2713</span>');
      var label = document.createElement("span");
      label.className = "tm-name";
      label.textContent = name ? name.textContent : "";
      if (got || next) {
        var sr = document.createElement("span");
        sr.className = "tm-sr";
        sr.textContent = ", " + (got ? T.done : T.next);
        label.appendChild(sr);
      }
      a.appendChild(dot);
      a.appendChild(label);
      var li = document.createElement("li");
      li.appendChild(a);
      map.appendChild(li);
    });

    var wrap = document.createElement("div");
    wrap.className = "tm-wrap is-folded";
    trail.parentNode.insertBefore(wrap, trail);
    var more = document.createElement("button");
    more.type = "button";
    more.className = "tm-more";
    more.textContent = T.open;
    more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", function () {
      var folded = wrap.classList.toggle("is-folded");
      more.textContent = folded ? T.open : T.close;
      more.setAttribute("aria-expanded", String(!folded));
    });
    var first = document.createElement("div");
    first.appendChild(map);
    first.appendChild(more);
    wrap.appendChild(first);
    wrap.appendChild(trail);
  }
  mount();
})();
