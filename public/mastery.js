/* ============================================================
   LUTHER'S WORLD · MASTERY VIEW
   Makes the review schedule visible. Every passage, catechism card,
   key term, and lesson word that has entered spaced review shows up
   here in its set, with a three-part bar:
     learning   seen once, coming back tomorrow or soon
     familiar   recalled once or twice
     by heart   recalled three times or more, now spaced out
   and when the set comes back around. No percentages, no grades.
   Needs review.js (LWReview). Uses MEM_PASSAGES and WORLDS for names
   when they are on the page.

   LWMastery.render(el, { practiceHref: "..." })
   ============================================================ */
var LWMastery = (function () {
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function today() { return Math.floor(Date.now() / 86400000); }
  function stage(it) { return it.step >= 3 ? 2 : it.step >= 1 ? 1 : 0; }
  function groupOf(it) {
    var id = String(it.id || "");
    if (it.kind === "passage") {
      var set = null;
      if (typeof MEM_PASSAGES !== "undefined") { var p = MEM_PASSAGES.filter(function (x) { return x.key === id; })[0]; if (p && typeof MEM_SETS !== "undefined") { var s = MEM_SETS.filter(function (x) { return x.key === p.set; })[0]; set = s && s.name; } }
      return { key: "passage:" + (set || "all"), name: set ? "Memorize: " + set : "Memorize", href: "verse-fade.html", order: 1 };
    }
    if (it.kind === "catechism") return { key: "cat:" + (it.part || ""), name: "Catechism: " + (it.part || "cards"), href: "study.html?exercise=match", order: 2 };
    if (it.kind === "term" || id.indexOf("term:") === 0) {
      var w = id.split(":")[1], name = (typeof WORLDS !== "undefined" && WORLDS[w]) ? WORLDS[w].name : w;
      return { key: "term:" + w, name: "Key terms: " + name, href: "study.html?exercise=terms", order: 3 };
    }
    return { key: "faith:" + (it.part || ""), name: it.part ? "Lesson words: " + it.part : "Lesson words", href: "confirmation.html#/practice", order: 4 };
  }
  function label(d) {
    if (d <= 0) return "Ready now";
    if (d === 1) return "Back tomorrow";
    if (d < 7) return "Back in " + d + " days";
    if (d < 14) return "Back in a week";
    if (d < 60) return "Back in " + Math.round(d / 7) + " weeks";
    return "Back in " + Math.round(d / 30) + " months";
  }
  function build() {
    if (typeof LWReview === "undefined") return null;
    var all = LWReview.all(), groups = {}, t = today();
    all.forEach(function (it) {
      var g = groupOf(it), G = groups[g.key] = groups[g.key] || { name: g.name, href: g.href, order: g.order, n: [0, 0, 0], due: 0, next: Infinity, total: 0 };
      G.n[stage(it)]++; G.total++;
      if (it.due <= t) G.due++;
      G.next = Math.min(G.next, it.due - t);
    });
    var list = Object.keys(groups).map(function (k) { return groups[k]; });
    list.sort(function (a, b) { return a.order - b.order || a.name.localeCompare(b.name); });
    var tot = [0, 0, 0], due = 0; list.forEach(function (G) { tot[0] += G.n[0]; tot[1] += G.n[1]; tot[2] += G.n[2]; due += G.due; });
    return { groups: list, total: all.length, tot: tot, due: due };
  }
  var css = ".lw-mast{display:grid;gap:10px}" +
    ".lw-mast-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 4px}" +
    ".lw-mast-head p{margin:0;color:var(--ink2);font-size:.92rem}" +
    ".lw-mast-g{background:var(--paper);border-radius:var(--radius-md,18px);box-shadow:var(--shadow-sm);padding:14px 16px;text-decoration:none;color:var(--ink);display:block}" +
    ".lw-mast-g b{display:flex;justify-content:space-between;gap:10px;font-size:1rem}" +
    ".lw-mast-g b span{font-weight:700;font-size:.82rem;color:var(--ink3);white-space:nowrap}" +
    ".lw-mast-g b span.due{color:var(--site-acc)}" +
    ".lw-mast-bar{display:flex;height:12px;border-radius:6px;overflow:hidden;background:var(--paper2);margin:10px 0 8px}" +
    ".lw-mast-bar i{display:block;height:100%}" +
    ".lw-mast-bar .s0{background:var(--rule)}.lw-mast-bar .s1{background:var(--gold)}.lw-mast-bar .s2{background:var(--site-acc)}" +
    ".lw-mast-key{display:flex;gap:12px;flex-wrap:wrap;font-size:.8rem;color:var(--ink3);font-weight:700}" +
    ".lw-mast-key i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px}" +
    ".lw-mast-empty{background:var(--paper);border-radius:var(--radius-md,18px);box-shadow:var(--shadow-sm);padding:16px;color:var(--ink2);line-height:1.55}" +
    ".lw-mast-empty a{color:var(--site-acc);font-weight:700}";
  function style() { if (document.getElementById("lwMastCss")) return; var s = document.createElement("style"); s.id = "lwMastCss"; s.textContent = css; document.head.appendChild(s); }
  function render(el, opts) {
    if (!el) return;
    opts = opts || {};
    style();
    var d = build();
    if (!d) { el.innerHTML = ""; return; }
    if (!d.total) {
      el.innerHTML = '<div class="lw-mast-empty">Nothing is in review yet. Finish a passage in <a href="' + (opts.base || "") + 'verse-fade.html">Memorize</a>, a part in <a href="' + (opts.base || "") + 'study.html">Study</a>, or the Play step of any lesson, and it starts coming back on a schedule: tomorrow, then in three days, then a week, until it stays.</div>';
      return;
    }
    var html = '<div class="lw-mast-head"><p><b>' + d.total + '</b> ' + (d.total === 1 ? "thing" : "things") + ' in review · <b>' + d.tot[2] + '</b> by heart</p>' + (d.due ? '<a href="' + (opts.base || "") + (opts.practiceHref || "confirmation.html#/practice") + '" style="font-weight:700;color:var(--site-acc);text-decoration:none">' + d.due + ' ready now &rsaquo;</a>' : '<span style="font-size:.9rem;color:var(--ink3);font-weight:700">Nothing due today</span>') + '</div>';
    html += '<div class="lw-mast-key"><span><i style="background:var(--rule)"></i>Learning</span><span><i style="background:var(--gold)"></i>Familiar</span><span><i style="background:var(--site-acc)"></i>By heart</span></div><div class="lw-mast">';
    d.groups.forEach(function (G) {
      var pct = G.n.map(function (n) { return Math.round(n / G.total * 100); });
      html += '<a class="lw-mast-g" href="' + (opts.base || "") + esc(G.href) + '"><b>' + esc(G.name) + '<span class="' + (G.due ? "due" : "") + '">' + (G.due ? G.due + " ready" : label(G.next)) + '</span></b>' +
        '<div class="lw-mast-bar" role="img" aria-label="' + G.n[0] + ' learning, ' + G.n[1] + ' familiar, ' + G.n[2] + ' by heart"><i class="s0" style="width:' + pct[0] + '%"></i><i class="s1" style="width:' + pct[1] + '%"></i><i class="s2" style="width:' + pct[2] + '%"></i></div>' +
        '<div class="lw-mast-key" style="font-weight:400">' + G.n[0] + ' learning · ' + G.n[1] + ' familiar · ' + G.n[2] + ' by heart</div></a>';
    });
    el.innerHTML = html + '</div>';
  }
  return { render: render, build: build };
})();
