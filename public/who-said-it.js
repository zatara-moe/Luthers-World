/* ============================================================
   LUTHER'S WORLD · WHO SAID IT?
   Rounds of 8 quotes. Pick who said each one from three people,
   then see the source, the year, and whether the wording is
   traditional. No score, no clock.
   - Data lives in the page (WS_PEOPLE, WS_QUOTES) so the "All the
     quotes" list stays readable without script. Shared by
     who-said-it.html and es/quien-lo-dijo.html; screen words from
     TXT (window.LW_WSI_TXT).
   - ?stop=worms puts that stop's quotes first.
   - A stop is stamped once every quote about it has been named
     right on the first pick, across any number of rounds. Same
     rule as Story or History.
   ============================================================ */
(function () {
  var P = window.WS_PEOPLE, Q = window.WS_QUOTES;
  if (!P || !Q) return;
  var es = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var EN = { trad: "Traditional wording", varies: "Wording varies", quote: "Quote ", of: " of ", ask: "Who said it?", not: "Not ", tryOthers: "Try one of the others.", yes: "Yes. ", thatsIt: "That's it: ",
    visit: "Visit ", next: "Next quote ›", finish: "Finish the round", roundDone: "Round done", stampAdded: "Stamp added!", round: "Round ", firstPick: " on the first pick",
    onePass: " is now in your Passport.", manyPass: " are now in your Passport.", fallback: "Every quote has a person, a place, and a reason behind it. Now you know a few more.",
    partial: " A stop is stamped once you've named every quote from it on the first pick. So far: ", again: "Play another round", trail: "Walk the trail", trailHref: "index.html",
    shareTitle: "Who Said It? · Round ", shareNote: "Purple on the first pick. Gold on a second try.", url: "https://luthersworld.com/who-said-it", hrefBase: "", ext: "", worldNames: null };
  var TXT = window.LW_WSI_TXT || {}; Object.keys(EN).forEach(function (k) { if (TXT[k] === undefined) TXT[k] = EN[k]; });
  var TAG = { trad: TXT.trad, varies: TXT.varies };
  function cap(t) { t = String(t); return t.charAt(0).toUpperCase() + t.slice(1); }
  function wname(k) { return (TXT.worldNames && TXT.worldNames[k]) || (typeof WORLDS !== "undefined" && WORLDS[k] ? WORLDS[k].name : k); }
  var want = new URLSearchParams(location.search).get("stop");
  var card = document.getElementById("wsCard"), fill = document.getElementById("wsFill"), pt = document.getElementById("wsPtext");
  var round = [], i = 0, seen = {}, rightSet = {}, results = [], rounds = 0, tries = [];
  function load() { try { var sv = typeof LW !== "undefined" ? LW.getSave("trail", "whosaid") : null; if (sv) { seen = sv.seen || {}; rightSet = sv.right || {}; rounds = sv.rounds || 0; } } catch (e) {} }
  function save() { try { if (typeof LW !== "undefined") LW.setSave("trail", "whosaid", { seen: seen, right: rightSet, rounds: rounds }); } catch (e) {} }
  function tally(w) { var all = 0, got = 0; Q.forEach(function (q, ix) { if (q.w === w) { all++; if (rightSet[ix]) got++; } }); return { all: all, got: got }; }
  function shuffle(a, rnd) { rnd = rnd || Math.random; for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
  load();

  /* three people: the speaker plus two others. Luther is a likely guess for
     anything, so he is always one of the three when he did not say it. */
  function optionsFor(ix) {
    var q = Q[ix], rnd = mulberry32(hashSeed("ws-" + ix + "-" + rounds));
    var others = shuffle(Object.keys(P).filter(function (k) { return k !== q.who && k !== "luther"; }), rnd);
    var pick = q.who === "luther" ? others.slice(0, 2) : ["luther", others[0]];
    return shuffle([q.who].concat(pick), rnd);
  }

  function newRound() {
    var pool = Q.map(function (q, ix) { return ix; }).filter(function (ix) { return !seen[ix]; });
    if (pool.length < 8) { seen = {}; pool = Q.map(function (q, ix) { return ix; }); }
    var first = [];
    if (want) { first = shuffle(pool.filter(function (ix) { return Q[ix].w === want; })); want = null; }
    var rest = shuffle(pool.filter(function (ix) { return first.indexOf(ix) < 0; }));
    /* keep a round from being all Luther: at least three quotes from someone else */
    var picked = first.concat(rest).slice(0, 8);
    var notL = picked.filter(function (ix) { return Q[ix].who !== "luther"; }).length;
    if (notL < 3) {
      var spare = rest.filter(function (ix) { return picked.indexOf(ix) < 0 && Q[ix].who !== "luther"; });
      for (var k = picked.length - 1; k >= first.length && notL < 3 && spare.length; k--) {
        if (Q[picked[k]].who === "luther") { picked[k] = spare.shift(); notL++; }
      }
      picked = picked.slice(0, first.length).concat(shuffle(picked.slice(first.length)));
    }
    round = picked; i = 0; results = []; show();
  }

  function show() {
    var ix = round[i], q = Q[ix]; seen[ix] = 1; tries = [];
    pt.textContent = TXT.quote + (i + 1) + TXT.of + round.length; fill.style.width = Math.round(i / round.length * 100) + "%";
    var opts = optionsFor(ix).map(function (k) { return '<button type="button" class="ws-opt" data-who="' + k + '"><b>' + es(cap(P[k].n)) + '</b><small>' + es(P[k].r) + '</small></button>'; }).join("");
    card.innerHTML = '<p class="ws-k">' + es(TXT.ask) + '</p><p class="ws-q">' + es(q.q) + '</p><div class="ws-opts" role="group" aria-label="' + es(TXT.ask) + '">' + opts + '</div><div id="wsFb"></div>';
    [].forEach.call(card.querySelectorAll(".ws-opt"), function (b) { b.onclick = function () { answer(b, ix); }; });
    var f = card.querySelector(".ws-opt"); if (f && i > 0) f.focus({ preventScroll: true });
    if (i > 0) card.scrollIntoView({ behavior: (typeof reducedMotion === "function" && reducedMotion()) ? "auto" : "smooth", block: "nearest" });
  }

  function answer(b, ix) {
    var q = Q[ix], who = b.getAttribute("data-who"), right = who === q.who;
    if (!right) {
      /* a wrong pick greys out and says who that person was; try again */
      tries.push(who); b.disabled = true; b.classList.add("picked");
      if (typeof fpSoundOops === "function") fpSoundOops();
      document.getElementById("wsFb").innerHTML = '<div class="ws-fb" style="background:var(--paper2)"><b>' + es(TXT.not + P[who].n) + '.</b>' + es(TXT.tryOthers) + '</div>';
      return;
    }
    var first = !tries.length; results.push(first); if (first) rightSet[ix] = 1; save();
    if (typeof fpSoundFound === "function") fpSoundFound();
    [].forEach.call(card.querySelectorAll(".ws-opt"), function (x) { x.disabled = true; });
    b.classList.add("right");
    var head = first ? TXT.yes + cap(P[q.who].n) + "." : TXT.thatsIt + P[q.who].n + ".";
    var stopName = wname(q.w);
    document.getElementById("wsFb").innerHTML = '<div class="ws-fb"><b>' + es(head) + '</b>' +
      (q.tag ? '<span class="ws-tag ws-' + q.tag + '">' + TAG[q.tag] + '</span>' : '') +
      '<span class="ws-src">' + es(q.src) + '</span>' + es(q.why) + ' <a href="' + TXT.hrefBase + (TXT.worldsDir || 'worlds/') + q.w + '.html">' + es(TXT.visit + stopName + TXT.ext) + ' &rsaquo;</a></div>' +
      '<button class="btn-primary ws-next" id="wsNext">' + es(i < round.length - 1 ? TXT.next : TXT.finish) + '</button>';
    var n = document.getElementById("wsNext"); n.onclick = function () { i++; if (i < round.length) show(); else done(); };
    n.focus({ preventScroll: true });
    var fb = card.querySelector(".ws-fb"); if (fb) fb.scrollIntoView({ behavior: (typeof reducedMotion === "function" && reducedMotion()) ? "auto" : "smooth", block: "nearest" });
  }

  function done() {
    fill.style.width = "100%"; pt.textContent = TXT.roundDone; rounds++; save();
    var touched = {}, fresh = [], partial = [];
    round.forEach(function (ix) { touched[Q[ix].w] = 1; });
    Object.keys(touched).forEach(function (k) {
      var t = tally(k);
      if (t.got === t.all) { if (typeof fpStamp === "function" && fpStamp(k, "whosaid")) fresh.push(k); }
      else partial.push(wname(k) + " " + t.got + TXT.of + t.all);
    });
    if (typeof LWPractice !== "undefined") LWPractice.mark();
    if (typeof fpSoundDone === "function") fpSoundDone();
    var firstN = results.filter(Boolean).length;
    var line = fresh.length ? (fresh.length === 1 ? wname(fresh[0]) + TXT.onePass : fresh.map(wname).join(", ") + TXT.manyPass) : TXT.fallback;
    if (partial.length) line += TXT.partial + partial.join(", ") + ".";
    card.innerHTML = '<div class="ws-done" id="done"><p class="lw-eyebrow" style="margin:0 0 4px">' + es(fresh.length ? TXT.stampAdded : TXT.round + rounds) + '</p><h2>' + firstN + es(TXT.of) + results.length + es(TXT.firstPick) + '</h2><p>' + es(line) + '</p><div class="done-actions row"><button class="btn-primary" id="wsAgain">' + es(TXT.again) + '</button><a class="btn-secondary" href="' + TXT.trailHref + '">' + es(TXT.trail) + '</a></div></div>';
    if (fresh.length && window.LWStampMoment) LWStampMoment(fresh[0]);
    var sq = results.map(function (r) { return r ? LWShare.SQ.yes : LWShare.SQ.gold; });
    if (window.LWShare) LWShare.render(document.getElementById("done"), { title: TXT.shareTitle + rounds, grid: sq.slice(0, 4).join("") + "\n" + sq.slice(4).join(""), url: TXT.url, note: TXT.shareNote, before: document.querySelector("#done .done-actions") });
    document.getElementById("wsAgain").onclick = newRound;
    document.getElementById("wsAgain").focus({ preventScroll: true });
    card.scrollIntoView({ behavior: "auto", block: "start" });
  }
  newRound();
})();
