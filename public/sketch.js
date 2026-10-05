/* ============================================================
   LUTHER'S WORLD · SKETCH THE WORD (game logic)
   Shared by sketch.html (English) and es/dibuja.html (Spanish). All
   screen words come from TXT; a page can replace them by defining
   window.LW_SKETCH_TXT first. Decks come from LW_SKETCH_DECKS
   (sketch-data.js or es/sketch-es.js).
   ============================================================ */
(function () {
  var EN={team:"Team ",nameFor:"Name for team ",spin:"Spin the wheel",spinLine:"A different topic for each word. Good for a mixed group.",everyTopic:"Every topic",words:" words",
    pickDrawer:", pick your drawer.",pickNext:"Pick the next drawer.",handOver:"Hand them the phone. Only the drawer should see the next screen.",imDrawer:"I'm the drawer",
    yourWord:"Your word",showWord:"Show me the word",keepScreen:"Keep the screen to yourself.",drawIt:"Draw it. No letters, no numbers, no talking. Your team guesses out loud.",swap:"Give me a different word",
    isDrawing:" is drawing",guessLoud:"Guess out loud",paper:"Draw on your paper or whiteboard. When the team says it, tap \"They got it.\"",pad:"Drawing space",penSize:"Pen size",thin:"Thin pen",medium:"Medium pen",thick:"Thick pen",undo:"Undo",clear:"Clear",
    got:"They got it",hint:"Give a hint",giveUp:"We give up",wordWas:"The word was",gotIt:" got it",youGot:"You got it",visit:"Visit ",readOut:"Read it out so everyone hears it.",next:"Next word",finish:"Finish the round",ready:"Ready to draw",
    spinFor:", spin for a topic",spinTopic:"Spin for a topic",word:"Word ",of:" of ",roundDone:"Round done",
    drawnGuessed:" words drawn and guessed. ",soloLine:" words drawn and guessed. Every one came with its meaning, which is the point.",nowIn:" now in your Passport. ",isNow:" is",areNow:" are",
    stampRule:" A stop is stamped once your group has guessed every one of its words. So far: ",completeStamp:"Round complete. Stamp added!",complete:"Round complete",shareTitle:"Sketch the Word · ",teams:" teams",shareNote:"Purple is guessed. White is one we learned the hard way.",
    url:"https://luthersworld.com/sketch",worldsBase:"worlds/",pickTopic:"Pick a topic",pickSub:"Or spin, and the wheel picks a topic for every word.",sound:" Sound",worldNames:{}};
  var TXT=window.LW_SKETCH_TXT||{};Object.keys(EN).forEach(function(k){if(TXT[k]===undefined)TXT[k]=EN[k];});

  var DECKS = LW_SKETCH_DECKS, hasLW = typeof LW !== "undefined";
  var TEAM_COLORS = ["#7a1e24", "#2e4c74", "#3e6b3f", "#6e4d9e"];
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function deck(id) { return DECKS.filter(function (d) { return d.id === id; })[0]; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- setup (remembered per player) ---------- */
  var setup = (hasLW && LW.get("sketch_setup")) || { n: 2, names: [], paper: 0, len: 8 };
  function saveSetup() { if (hasLW) LW.set("sketch_setup", setup); }
  function paintSetup() {
    document.querySelectorAll("#modeSeg button").forEach(function (b) { var on = +b.dataset.n === setup.n; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    document.querySelectorAll("#paperSeg button").forEach(function (b) { var on = +b.dataset.paper === setup.paper; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    document.querySelectorAll("#lenSeg button").forEach(function (b) { var on = +b.dataset.len === setup.len; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $("teamBox").style.display = setup.n > 1 ? "" : "none";
    var html = ""; for (var i = 0; i < setup.n; i++) html += '<input type="text" maxlength="18" data-i="' + i + '" aria-label="' + TXT.nameFor + (i + 1) + '" placeholder="' + TXT.team + (i + 1) + '" value="' + esc(setup.names[i] || "") + '">';
    $("teamNames").innerHTML = html;
    $("teamNames").querySelectorAll("input").forEach(function (inp) { inp.addEventListener("input", function () { setup.names[+inp.dataset.i] = inp.value; saveSetup(); }); });
  }
  $("modeSeg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; setup.n = +b.dataset.n; saveSetup(); paintSetup(); });
  $("paperSeg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; setup.paper = +b.dataset.paper; saveSetup(); paintSetup(); });
  $("lenSeg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; setup.len = +b.dataset.len; saveSetup(); paintSetup(); });

  var PEN_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>';
  function renderDecks() {
    var html = '<div class="lw-sec"><div><h2>' + TXT.pickTopic + '</h2><span class="lw-secsub">' + TXT.pickSub + '</span></div></div><div class="lw-trail">';
    html += card({ id: "spin", name: TXT.spin, line: TXT.spinLine, color: "#6e5412", soft: "#faf3e2", items: [] });
    DECKS.forEach(function (d) { html += card(d); });
    $("decks").innerHTML = html + "</div>";
    $("decks").querySelectorAll("[data-deck]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); startRound(a.dataset.deck); }); });
  }
  function card(d) {
    var count = d.id === "spin" ? TXT.everyTopic : d.items.length + TXT.words;
    return '<a class="lw-stop" href="#" data-deck="' + d.id + '" style="--s-ico:' + d.soft + '"><div class="lw-stoptop"><span class="lw-stopmotif" style="color:' + d.color + '">' + PEN_ICO + '</span><span class="lw-stoparch">' + esc(count) + '</span></div><span class="lw-stopname">' + esc(d.name) + '</span><span class="lw-stopline">' + esc(d.line) + '</span><div class="lw-stopfoot"><span class="lw-stopchev">&#8250;</span></div></a>';
  }

  /* ---------- the round ---------- */
  var st = null;
  function persist() { if (hasLW) LW.setSave("sketch", "round", st); }
  function loadRound() { return hasLW ? LW.getSave("sketch", "round") : null; }
  function names() { var out = []; for (var i = 0; i < st.n; i++) out.push((st.names[i] || "").trim() || TXT.team + (i + 1)); return out; }
  function startRound(deckId) {
    st = { deck: deckId, n: setup.n, names: setup.names.slice(), paper: setup.paper, len: setup.len, i: 0, turn: 0, list: [], stage: "pass", wins: [], used: [], hint: false, at: Date.now() };
    for (var i = 0; i < st.n; i++) st.wins.push(0);
    if (deckId !== "spin") { var d = deck(deckId); for (var k = 0; k < st.len; k++) st.list.push(draw(d)); }
    persist(); show();
  }
  function draw(d) {
    var pool = d.items.filter(function (x) { return st.used.indexOf(d.id + ":" + x.w) < 0; });
    if (!pool.length) pool = d.items;
    var x = rnd(pool); st.used.push(d.id + ":" + x.w);
    return { d: d.id, w: x.w, m: x.m, s: x.s || null, got: null };
  }
  function cur() { return st.list[st.i]; }
  function show() {
    $("pick").classList.add("hide"); $("play").classList.remove("hide");
    paintBar(); paintScore();
    $("done").classList.remove("show");
    if (st.i >= st.len) { finish(); return; }
    if (!cur()) { showWheel(); return; }
    $("wheelBox").classList.remove("show"); $("card").classList.remove("hide");
    var c = cur(), d = deck(c.d), who = names()[st.turn];
    var tag = '<span class="sk-tag" style="--cs:' + d.soft + ';--cd:' + d.color + '">' + esc(d.name) + '</span>';
    if (st.stage === "pass") {
      $("card").innerHTML = tag + '<p class="sk-h">' + (st.n > 1 ? esc(who) + TXT.pickDrawer : TXT.pickNext) + '</p><p class="sk-p">' + TXT.handOver + '</p><div class="sk-acts"><button class="btn-primary" data-act="peek">' + TXT.imDrawer + '</button></div>';
    } else if (st.stage === "peek") {
      $("card").innerHTML = tag + '<p class="sk-h">' + TXT.yourWord + '</p><div class="sk-secret"><div id="secret"><button class="btn-primary" data-act="reveal">' + TXT.showWord + '</button><p class="sk-p" style="margin:10px 0 0">' + TXT.keepScreen + '</p></div></div><p class="sk-p">' + TXT.drawIt + '</p><div class="sk-acts"><button class="btn-secondary" data-act="swap">' + TXT.swap + '</button></div>';
    } else if (st.stage === "draw") {
      var hint = st.hint ? c.w.split(" ").map(function (p) { return p.charAt(0).toUpperCase() + " _".repeat(p.length - 1); }).join("   ") : "";
      $("card").innerHTML = tag + '<p class="sk-hintlbl">' + (st.n > 1 ? esc(who) + TXT.isDrawing : TXT.guessLoud) + '</p>' +
        (st.hint ? '<p class="sk-hintline" aria-label="Hint">' + esc(hint) + '</p>' : '') +
        (st.paper ? '<div class="sk-paper">' + TXT.paper + '</div>' :
          '<div class="sk-canvaswrap"><canvas id="pad" aria-label="' + TXT.pad + '"></canvas></div><div class="sk-tools"><span class="sk-pens" role="group" aria-label="' + TXT.penSize + '"><button class="sk-pen" data-pen="3" aria-label="' + TXT.thin + '"><i style="width:6px;height:6px"></i></button><button class="sk-pen on" data-pen="6" aria-label="' + TXT.medium + '"><i style="width:11px;height:11px"></i></button><button class="sk-pen" data-pen="12" aria-label="' + TXT.thick + '"><i style="width:17px;height:17px"></i></button></span><button class="btn-secondary" data-act="undo">' + TXT.undo + '</button><button class="btn-secondary" data-act="clear">' + TXT.clear + '</button></div>') +
        '<div class="sk-acts"><button class="btn-primary" data-act="got">' + TXT.got + '</button>' + (st.hint ? '' : '<button class="btn-secondary" data-act="hint">' + TXT.hint + '</button>') + '<button class="btn-secondary" data-act="giveup">' + TXT.giveUp + '</button></div>';
      if (!st.paper) initPad();
    } else if (st.stage === "reveal") {
      var link = c.s && typeof WORLDS !== "undefined" && WORLDS[c.s] ? ' <a href="' + TXT.worldsBase + c.s + '.html">' + TXT.visit + esc(TXT.worldNames[c.s] || WORLDS[c.s].name) + ' &rsaquo;</a>' : '';
      $("card").innerHTML = tag + '<div class="sk-reveal"><span class="who">' + (c.got === false ? TXT.wordWas : (st.n > 1 ? esc(names()[c.got]) + TXT.gotIt : TXT.youGot)) + '</span><span class="ans">' + esc(c.w) + '</span><p class="why">' + esc(c.m) + link + '</p></div><p class="sk-p" style="margin-top:12px">' + TXT.readOut + '</p><div class="sk-acts"><button class="btn-primary" data-act="next">' + (st.i + 1 < st.len ? TXT.next : TXT.finish) + '</button></div>';
    }
    var f = $("card").querySelector("button"); if (f) f.focus();
  }
  $("card").addEventListener("click", function (e) {
    var b = e.target.closest("[data-act],[data-pen]"); if (!b) return;
    if (b.dataset.pen) { pen = +b.dataset.pen; $("card").querySelectorAll(".sk-pen").forEach(function (x) { x.classList.toggle("on", x === b); }); return; }
    var a = b.dataset.act, c = cur();
    if (a === "peek") { st.stage = "peek"; persist(); show(); }
    else if (a === "reveal") { $("secret").innerHTML = '<p class="sk-word">' + esc(c.w) + '</p><div class="sk-acts"><button class="btn-primary" data-act="ready">' + TXT.ready + '</button></div>'; $("secret").querySelector("button").focus(); }
    else if (a === "swap") { st.list[st.i] = draw(deck(c.d)); persist(); show(); }
    else if (a === "ready") { st.stage = "draw"; st.hint = false; persist(); show(); }
    else if (a === "undo") { strokes.pop(); repaint(); }
    else if (a === "clear") { strokes = []; repaint(); }
    else if (a === "hint") {
      /* add the hint in place, so the drawing on the pad is not lost */
      st.hint = true; persist();
      var hintText = c.w.split(" ").map(function (p) { return p.charAt(0).toUpperCase() + " _".repeat(p.length - 1); }).join("   ");
      var lbl = $("card").querySelector(".sk-hintlbl"), line = document.createElement("p"); line.className = "sk-hintline"; line.setAttribute("aria-label", "Hint"); line.textContent = hintText;
      if (lbl) lbl.insertAdjacentElement("afterend", line);
      b.remove();
    }
    else if (a === "got") { c.got = st.turn; st.wins[st.turn]++; st.stage = "reveal"; if (typeof fpSoundFound === "function") fpSoundFound(); persist(); show(); }
    else if (a === "giveup") { c.got = false; st.stage = "reveal"; persist(); show(); }
    else if (a === "next") { st.i++; st.turn = (st.turn + 1) % st.n; st.stage = "pass"; st.hint = false; persist(); show(); }
  });

  /* ---------- the pad ---------- */
  var strokes = [], pen = 6, ctx = null, padEl = null, drawing = null;
  function initPad() {
    padEl = $("pad"); strokes = [];
    var wrap = padEl.parentElement, r = wrap.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    padEl.width = r.width * dpr; padEl.height = r.height * dpr;
    ctx = padEl.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#241a22";
    function pt(e) { var b = padEl.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    padEl.onpointerdown = function (e) { e.preventDefault(); padEl.setPointerCapture(e.pointerId); drawing = { w: pen, p: [pt(e)] }; strokes.push(drawing); repaint(); };
    padEl.onpointermove = function (e) { if (!drawing) return; drawing.p.push(pt(e)); segment(drawing); };
    padEl.onpointerup = padEl.onpointercancel = function () { drawing = null; };
  }
  function segment(s) { var n = s.p.length; if (n < 2) { ctx.beginPath(); ctx.lineWidth = s.w; ctx.arc(s.p[0].x, s.p[0].y, s.w / 2, 0, 7); ctx.fillStyle = "#241a22"; ctx.fill(); return; } ctx.beginPath(); ctx.lineWidth = s.w; ctx.moveTo(s.p[n - 2].x, s.p[n - 2].y); ctx.lineTo(s.p[n - 1].x, s.p[n - 1].y); ctx.stroke(); }
  function repaint() { if (!ctx) return; ctx.clearRect(0, 0, padEl.width, padEl.height); strokes.forEach(function (s) { if (s.p.length < 2) { segment(s); return; } ctx.beginPath(); ctx.lineWidth = s.w; ctx.moveTo(s.p[0].x, s.p[0].y); for (var i = 1; i < s.p.length; i++) ctx.lineTo(s.p[i].x, s.p[i].y); ctx.stroke(); }); }

  /* ---------- wheel ---------- */
  var wheelTurn = 0;
  function drawWheel() {
    var n = DECKS.length, html = "", R = 96;
    DECKS.forEach(function (d, i) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      html += '<path d="M0 0 L' + (R * Math.cos(a0)).toFixed(2) + " " + (R * Math.sin(a0)).toFixed(2) + " A" + R + " " + R + " 0 0 1 " + (R * Math.cos(a1)).toFixed(2) + " " + (R * Math.sin(a1)).toFixed(2) + ' Z" fill="' + d.color + '" stroke="#fff" stroke-width="2"/>';
      var mid = (i + 0.5) / n * 360 - 90, words = d.name.split(" "), lines = [];
      words.forEach(function (w) { var last = lines[lines.length - 1]; if (last && (last + " " + w).length <= 11) lines[lines.length - 1] = last + " " + w; else lines.push(w); });
      var flip = mid > 0 && mid < 180;
      html += '<g transform="rotate(' + mid + ') translate(60 0) rotate(' + (flip ? -90 : 90) + ')">';
      lines.forEach(function (l, j) { html += '<text x="0" y="' + ((j - (lines.length - 1) / 2) * 11 + 3.5) + '" text-anchor="middle" font-family="Atkinson Hyperlegible,sans-serif" font-size="9.5" font-weight="700" fill="#fff">' + esc(l) + "</text>"; });
      html += "</g>";
    });
    html += '<circle r="16" fill="#fff" stroke="#5b2a54" stroke-width="3"/><circle r="5" fill="#c99a2e"/>';
    $("wheel").innerHTML = html;
  }
  function showWheel() {
    $("card").classList.add("hide"); $("wheelBox").classList.add("show");
    $("landed").textContent = ""; $("spinBtn").disabled = false; $("spinBtn").classList.remove("hide");
    $("wheelTitle").textContent = st.n > 1 ? names()[st.turn] + TXT.spinFor : TXT.spinTopic;
    $("wheelSub").textContent = TXT.word + (st.i + 1) + TXT.of + st.len + ".";
    drawWheel();
  }
  $("spinBtn").addEventListener("click", function () {
    var btn = this; btn.disabled = true;
    var n = DECKS.length, k = Math.floor(Math.random() * n), wedge = 360 / n, jitter = (Math.random() - 0.5) * wedge * 0.6;
    var target = 360 - ((k + 0.5) * wedge + jitter);
    wheelTurn += 360 * 4 + ((target - (wheelTurn % 360)) + 360) % 360;
    $("wheel").style.transform = "rotate(" + wheelTurn + "deg)";
    setTimeout(function () {
      $("landed").textContent = DECKS[k].name + "!";
      if (typeof fpSoundFound === "function") fpSoundFound();
      st.list[st.i] = draw(DECKS[k]); st.stage = "pass"; persist();
      btn.classList.add("hide");
      setTimeout(show, reducedMotion() ? 300 : 900);
    }, reducedMotion() ? 50 : 2900);
  });

  /* ---------- bar, score, finish ---------- */
  function paintBar() { $("barFill").style.width = Math.round(Math.min(st.i, st.len) / st.len * 100) + "%"; $("barText").textContent = st.i >= st.len ? TXT.roundDone : TXT.word + (st.i + 1) + TXT.of + st.len; }
  function paintScore() {
    if (st.n < 2) { $("score").innerHTML = ""; return; }
    var html = "", nm = names();
    for (var i = 0; i < st.n; i++) html += '<div class="sk-team' + (i === st.turn && st.i < st.len ? " turn" : "") + '"><span class="dot" style="background:' + TEAM_COLORS[i] + '"></span>' + esc(nm[i]) + ' <span class="n">' + st.wins[i] + "</span></div>";
    $("score").innerHTML = html;
  }
  function finish() {
    $("card").classList.add("hide"); $("wheelBox").classList.remove("show");
    /* stamps: a stop is stamped once every one of its words in the deck has been guessed, across rounds */
    var solved = (hasLW && LW.getSave("sketch", "solved")) || {};
    st.list.forEach(function (c) { if (c.got !== false && c.got !== null) solved[c.d + ":" + c.w] = 1; });
    if (hasLW && !st.done) LW.setSave("sketch", "solved", solved);
    var touched = {}; st.list.forEach(function (c) { if (c.s) touched[c.s] = 1; });
    var fresh = [], partial = [];
    Object.keys(touched).forEach(function (k) {
      var all = 0, got = 0;
      DECKS.forEach(function (d) { d.items.forEach(function (x) { if (x.s === k) { all++; if (solved[d.id + ":" + x.w]) got++; } }); });
      var need = Math.min(all, 8); /* big decks (Bible stories, the church year) stamp at eight */
      if (got >= need) { if (typeof fpStamp === "function" && fpStamp(k, "sketch")) fresh.push(k); }
      else partial.push((TXT.worldNames[k] || WORLDS[k].name) + " " + got + TXT.of + need);
    });
    if (typeof LWPractice !== "undefined") LWPractice.mark();
    var got = st.list.filter(function (c) { return c.got !== false && c.got !== null; }).length, line;
    if (st.n > 1) { line = got + TXT.of + st.len + TXT.drawnGuessed.replace(/\s+$/, ""); }
    else line = got + TXT.of + st.len + TXT.soloLine;
    if (fresh.length) line = fresh.map(function (k) { return TXT.worldNames[k] || WORLDS[k].name; }).join(", ") + (fresh.length > 1 ? TXT.areNow : TXT.isNow) + TXT.nowIn + line;
    if (partial.length) line += TXT.stampRule + partial.join(", ") + ".";
    $("doneEyebrow").textContent = fresh.length ? TXT.completeStamp : TXT.complete;
    $("dline").textContent = line;
    var oldW = $("done").querySelector(".fp-winner"); if (oldW) oldW.remove();
    var win = st.n > 1 && typeof fpWinner === "function" ? fpWinner(names(), st.wins, TEAM_COLORS, document.documentElement.lang === "es") : null;
    if (win) $("doneEyebrow").insertAdjacentHTML("afterend", win.html);
    $("done").classList.add("show");
    $("done").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    if (fresh.length && window.LWStampMoment) LWStampMoment(fresh[0]);
    if (window.LWShare) LWShare.render($("done"), { title: TXT.shareTitle + st.len + TXT.words + (st.n > 1 ? ", " + st.n + TXT.teams : ""), grid: st.list.map(function (c) { return c.got !== false && c.got !== null ? LWShare.SQ.yes : LWShare.SQ.no; }).join(""), url: TXT.url, note: TXT.shareNote, before: $("done").querySelector(".done-actions") });
    if (typeof fpSoundDone === "function") fpSoundDone();
    st.done = true; persist();
  }
  $("againBtn").addEventListener("click", function () { startRound(st.deck); window.scrollTo({ top: 0, behavior: "smooth" }); });
  $("backBtn").addEventListener("click", function () { $("play").classList.add("hide"); $("pick").classList.remove("hide"); paintResume(); window.scrollTo({ top: 0 }); });
  function paintResume() { var r = loadRound(); $("resume").classList.toggle("show", !!(r && !r.done && r.i < r.len)); }
  $("resumeBtn").addEventListener("click", function () { st = loadRound(); if (st) show(); });
  (function sound() { var sb = $("soundBtn"); function paint() { var on = typeof fpSoundOn === "function" ? fpSoundOn() : true; sb.innerHTML = (on ? "&#128266;" : "&#128263;") + TXT.sound; sb.setAttribute("aria-pressed", on); } sb.addEventListener("click", function () { if (typeof fpSoundToggle === "function") fpSoundToggle(); paint(); }); paint(); })();

  paintSetup(); renderDecks(); paintResume();
  var want = new URLSearchParams(location.search).get("deck"); if (want && (want === "spin" || deck(want))) startRound(want);
})();
