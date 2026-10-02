/* ============================================================
   LUTHER'S WORLD · READING PATHS
   Short, themed routes through stops that already exist, across
   books and the trail. A path is finished when every stop on it is
   stamped, so there's nothing extra to save: progress comes from
   the same stamps the Passport already shows.
   To add a path, add one entry here and rebuild paths.html.
   Steps: {b:"book id", n:stop number} or {w:"trail stop key"}.
   ============================================================ */
var LW_PATHS = [
  { id: "who-is-jesus", seal: "Who Is Jesus", title: "Who is Jesus?", line: "Five stops on the person at the center of everything: who he said he was, what people hoped for, the cross, and the empty tomb.",
    acc: "#664e12", soft: "#fbf6ea", icon: "M12 3v18M7 8h10",
    steps: [{ b: "creed", n: 3 }, { b: "church", n: 5 }, { b: "story", n: 5 }, { b: "risen", n: 3 }, { b: "risen", n: 5 }] },
  { id: "confirmation", seal: "Confirmation", title: "Getting ready for confirmation", line: "The big pieces in six stops: the creed, the commandments, prayer, Baptism, what confirmation is, and your own statement of faith.",
    acc: "#8a4f14", soft: "#fff1dc", icon: "M12 3l2.5 5.5L20 9l-4.5 4 1.2 6L12 16l-4.7 3 1.2-6L4 9l5.5-.5z",
    steps: [{ b: "creed", n: 1 }, { b: "ten", n: 1 }, { b: "prayer", n: 1 }, { b: "washed", n: 1 }, { b: "church", n: 7 }, { b: "creed", n: 5 }] },
  { id: "communion", seal: "Communion", title: "Getting ready for communion", line: "Five stops on the Lord's Supper: forgiveness, what Jesus gives, who is welcome, and what happens in worship.",
    acc: "#8b2f3c", soft: "#f6e0e3", icon: "M7 3h10v4a5 5 0 0 1-10 0zM12 12v6M8 21h8",
    steps: [{ b: "washed", n: 3 }, { b: "washed", n: 4 }, { b: "washed", n: 5 }, { b: "worship", n: 1 }, { b: "worship", n: 4 }] },
  { id: "grace", seal: "Grace", title: "Luther's big discovery", line: "Five stops from a terrified monk to the good news he found: God makes us right by grace, through faith, as a gift.",
    acc: "#B3202B", soft: "#F5D9D9", icon: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
    steps: [{ w: "erfurt" }, { b: "story", n: 2 }, { w: "wittenberg" }, { w: "worms" }, { b: "washed", n: 2 }] },
  { id: "hard-times", seal: "Hard Times", title: "When life is hard", line: "Five stops for heavy days: asking for help, waiting in the dark, daily bread, and the hope that holds.",
    acc: "#44505c", soft: "#e2e6ea", icon: "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z",
    steps: [{ w: "erfurt" }, { b: "prayer", n: 6 }, { b: "risen", n: 4 }, { b: "prayer", n: 4 }, { b: "sent", n: 6 }] },
  { id: "christmas", seal: "Christmas", title: "Christmas", line: "Four stops on the waiting, the promise, the birth of Jesus, and how the church keeps the seasons.",
    acc: "#2e4c74", soft: "#eef3fa", icon: "M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5z",
    steps: [{ b: "church", n: 5 }, { b: "story", n: 5 }, { b: "church", n: 9 }, { b: "worship", n: 6 }] }
];

var LWPaths = (function () {
  var STORE = { creed: "stops" }, ROUTE = { creed: "stop" };
  function prog() {
    try {
      var d = JSON.parse(localStorage.getItem("lw-creedpath-v1") || "{}") || {};
      var id = (typeof LW !== "undefined" && LW.activeId) ? LW.activeId() : null;
      var me = (d.people || {})[id] || {};
      return me.prog || {};
    } catch (e) { return {}; }
  }
  function done(step, pg) {
    if (step.w) return typeof LW !== "undefined" && LW.earned(step.w);
    var s = (pg[STORE[step.b] || step.b] || {})[step.n];
    return !!(s && s.stamped);
  }
  function href(step, base) {
    base = base || "";
    return step.w ? base + "worlds/" + step.w + ".html" : base + "confirmation.html#/" + (ROUTE[step.b] || step.b) + "/" + step.n;
  }
  function status(path) {
    var pg = prog(), d = path.steps.map(function (s) { return done(s, pg); });
    var count = d.filter(Boolean).length, next = -1;
    for (var i = 0; i < d.length; i++) if (!d[i]) { next = i; break; }
    return { done: d, count: count, total: d.length, finished: count === d.length, next: next };
  }
  return { status: status, href: href };
})();
