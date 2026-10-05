/* ============================================================
   LUTHER'S WORLD · TIMELINE SORT
   A before-or-after game. One event starts on the line; each new
   card goes in the gap where it belongs. A wrong gap is not a
   penalty: the card slides into its real place, marked gold, and
   the next card comes up. Rounds of 8 cards (7 to place).
   No score, no clock, no stamp. A finished round counts as a
   practice day. Cards: timeline-sort-data.js (from timeline.html).
   ?deck=luther|church|bible|mixed opens a deck. Shared by
   timeline-sort.html and es/linea-del-tiempo.html; screen words from
   TXT (window.LW_TLS_TXT), cards from LW_TL_DECKS.
   ============================================================ */
(function () {
  if (typeof LW_TL_DECKS === "undefined") return;
  var es = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var EN = { mixedT: "Everything mixed", mixedD: "Luther's life and the church through time, shuffled together.", before: "Place it before ", after: "Place it after ", between: "Place it between ", and: " and ",
    earlier: "Earlier ↑ here", later: "Later ↓ here", here: "Here", where: "Where does this go?", toGo: " to go", yes: "Yes.", notQuite: "Not quite.", goesHere: " It goes here: ", goldShows: ". The gold card shows where.",
    complete: "Timeline complete", of: " of ", placedRight: " placed right", allRight: "Every card in the right gap.", someGold: "Gold cards slid into place for you. Read down the line once to help it stick.",
    tapAny: " Tap any card to read more on the Timeline.", again: "Another round", whole: "See the whole Timeline", timelineHref: "timeline.html", shareTitle: "Timeline Sort · ",
    shareNote: "Purple in the right gap. Gold slid into place.", url: "https://luthersworld.com/timeline-sort" };
  var TXT = window.LW_TLS_TXT || {}; Object.keys(EN).forEach(function (k) { if (TXT[k] === undefined) TXT[k] = EN[k]; });
  var ROUND = 8;
  var DECKS = LW_TL_DECKS.slice();
  var byId = {}; DECKS.forEach(function (d) { byId[d.id] = d; });
  DECKS.push({ id: "mixed", t: TXT.mixedT, d: TXT.mixedD, anchor: "luther",
    cards: byId.luther.cards.concat(byId.church.cards) });
  byId.mixed = DECKS[DECKS.length - 1];

  var el = function (id) { return document.getElementById(id); };
  var deck, placed, queue, marks, last, done;
  function smooth() { return (typeof reducedMotion === "function" && reducedMotion()) ? "auto" : "smooth"; }
  function shuffle(a) { for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; }

  function prefs() { return typeof fpPrefs === "function" ? fpPrefs("timeline-sort", {}) : {}; }
  function startDeck() {
    var q = new URLSearchParams(location.search).get("deck");
    if (q && byId[q]) return q;
    var p = prefs(); return p.deck && byId[p.deck] ? p.deck : "luther";
  }

  /* 8 cards with no shared date or sort key, so every card has exactly one right gap */
  function deal() {
    var pool = shuffle(deck.cards.slice()), out = [], ys = {}, ks = {};
    for (var i = 0; i < pool.length && out.length < ROUND; i++) {
      var c = pool[i]; if (ys[c.y] || ks[c.k]) continue;
      ys[c.y] = ks[c.k] = 1; delete c._miss; out.push(c);
    }
    return out;
  }

  function newRound() {
    var cards = deal();
    placed = [cards[0]]; queue = cards.slice(1); marks = []; last = null; done = false;
    el("tsDone").innerHTML = ""; el("tsMsg").textContent = "";
    draw();
  }

  function setDeck(id) {
    deck = byId[id];
    if (typeof fpSetPrefs === "function") { var p = prefs(); p.deck = id; fpSetPrefs("timeline-sort", p); }
    try { history.replaceState(null, "", "?deck=" + id); } catch (e) {}
    [].forEach.call(el("tsDecks").querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.dataset.deck === id ? "true" : "false"); });
    el("tsDeckD").textContent = deck.d;
    newRound();
  }

  function evHTML(c, i) {
    var cls = "ts-ev" + (last && last.c === c ? " new" + (last.ok ? "" : " miss") : "") + (c._miss ? " miss" : "");
    var inner = '<b>' + es(c.y) + '</b>' + es(c.t);
    if (done) return '<li class="' + cls + '"><a class="ts-evlink" href="' + TXT.timelineHref + '#' + c.a + '">' + inner + ' <span style="color:var(--site-acc);font-weight:700">&rsaquo;</span></a></li>';
    return '<li class="' + cls + '">' + inner + '</li>';
  }
  function gapHTML(p) {
    if (done) return '<li class="ts-gap idle" aria-hidden="true"></li>';
    var lab = p === 0 ? TXT.before + placed[0].y : p === placed.length ? TXT.after + placed[p - 1].y : TXT.between + placed[p - 1].y + TXT.and + placed[p].y;
    return '<li class="ts-gap"><button type="button" data-p="' + p + '" aria-label="' + es(lab) + '">' + es(p === 0 ? TXT.earlier : p === placed.length ? TXT.later : TXT.here) + '</button></li>';
  }

  function draw() {
    var cur = queue[0];
    if (!done && cur) {
      el("tsNow").style.display = "";
      el("tsNow").innerHTML = '<p class="k"><span>' + es(TXT.where) + '</span><span>' + queue.length + es(TXT.toGo) + '</span></p><p class="t">' + es(cur.t) + '</p>';
    } else el("tsNow").style.display = "none";
    var html = "";
    for (var p = 0; p <= placed.length; p++) { html += gapHTML(p); if (p < placed.length) html += evHTML(placed[p], p); }
    el("tsLine").innerHTML = html;
  }

  function place(p) {
    var c = queue.shift(), right = 0;
    while (right < placed.length && placed[right].k < c.k) right++;
    var ok = p === right;
    if (!ok) c._miss = true; else delete c._miss;
    placed.splice(right, 0, c); marks.push(ok); last = { c: c, ok: ok };
    if (ok) { if (typeof fpSoundFound === "function") fpSoundFound(); el("tsMsg").innerHTML = "<b>" + es(TXT.yes) + "</b> " + es(c.y) + "."; }
    else { if (typeof fpSoundOops === "function") fpSoundOops(); el("tsMsg").innerHTML = "<b>" + es(TXT.notQuite) + "</b>" + es(TXT.goesHere + c.y + TXT.goldShows); }
    if (!queue.length) return finish();
    draw();
    var n = el("tsLine").querySelector(".ts-ev.new"); if (n && !ok) n.scrollIntoView({ behavior: smooth(), block: "nearest" });
  }

  function finish() {
    done = true; draw();
    var right = marks.filter(Boolean).length;
    if (typeof LWPractice !== "undefined") LWPractice.mark();
    if (typeof fpSoundDone === "function") fpSoundDone();
    el("tsMsg").textContent = "";
    var box = el("tsDone");
    box.innerHTML = '<div class="ts-done" id="done"><p class="lw-eyebrow" style="margin:0 0 4px">' + es(TXT.complete) + '</p><h2>' + right + es(TXT.of) + marks.length + es(TXT.placedRight) + '</h2><p>' +
      es((right === marks.length ? TXT.allRight : TXT.someGold) + TXT.tapAny) +
      '</p><div class="done-actions row"><button class="btn-primary" id="tsAgain">' + es(TXT.again) + '</button><a class="btn-secondary" href="' + TXT.timelineHref + '#' + deck.anchor + '">' + es(TXT.whole) + '</a></div></div>';
    if (window.LWShare) LWShare.render(el("done"), { title: TXT.shareTitle + deck.t, grid: marks.map(function (m) { return m ? LWShare.SQ.yes : LWShare.SQ.gold; }).join(""), url: TXT.url + "?deck=" + deck.id, note: TXT.shareNote, before: box.querySelector(".done-actions") });
    el("tsAgain").onclick = function () { newRound(); el("tsNow").scrollIntoView({ behavior: smooth(), block: "start" }); };
    box.scrollIntoView({ behavior: smooth(), block: "start" });
  }

  el("tsDecks").innerHTML = DECKS.map(function (d) { return '<button type="button" data-deck="' + d.id + '" aria-pressed="false">' + es(d.t) + '</button>'; }).join("");
  el("tsDecks").addEventListener("click", function (e) { var b = e.target.closest("[data-deck]"); if (b) setDeck(b.dataset.deck); });
  el("tsLine").addEventListener("click", function (e) { var b = e.target.closest("[data-p]"); if (b) place(+b.dataset.p); });
  setDeck(startDeck());
})();
