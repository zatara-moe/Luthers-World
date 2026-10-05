/* ============================================================
   VERSE FADE
   Read a passage, then watch it fade. Five steps: the whole text,
   then a quarter hidden, then half, then most, then nothing but
   blanks. By the last step you are reciting it.

   Design notes, because they are deliberate:
   - No clock and no score. Nobody is timed out of remembering.
   - Every blank is tappable. Peeking is a feature, not cheating;
     recall with a hint still beats re-reading, and an older
     player who cannot peek simply stops playing.
   - Which words fade is stable per step, not random, so the same
     passage feels the same on a second visit.
   - Longer, rarer words fade first. Articles and prepositions go
     last, because blanking "the" teaches nothing.
   ============================================================ */
(function () {
  if (typeof MEM_PASSAGES === "undefined") { console.error("memorize-data.js did not load"); return; }

  /* level: gentle fades in seven small steps, classic in five, challenge in three */
  var STEP_SETS = { gentle: [0, 0.15, 0.3, 0.45, 0.6, 0.8, 1], classic: [0, 0.25, 0.5, 0.8, 1], challenge: [0, 0.5, 1] };
  var STEPS = STEP_SETS.classic;
  function applyLevel() { var l = typeof fpLevel === "function" ? fpLevel("memorize") : "classic"; STEPS = STEP_SETS[l] || STEP_SETS.classic; }
  applyLevel();
  function stepLabel(i) {
    var f = STEPS[i];
    if (f === 0) return "Read it through. Nothing is hidden yet.";
    if (f >= 1) return "Every word. Say it from memory.";
    if (f < 0.35) return "A few words are gone. Fill them in from memory.";
    if (f < 0.65) return "Half of it is gone now.";
    return "Almost all of it. You are nearly reciting.";
  }

  /* words that should be the last to disappear */
  var COMMON = {"the":1,"a":1,"an":1,"and":1,"or":1,"but":1,"of":1,"to":1,"in":1,"on":1,
    "at":1,"by":1,"for":1,"is":1,"be":1,"as":1,"it":1,"so":1,"we":1,"i":1,"he":1,"his":1,
    "him":1,"me":1,"my":1,"us":1,"our":1,"that":1,"this":1,"not":1,"do":1,"all":1,"from":1,
    "with":1,"what":1,"who":1,"has":1,"have":1,"are":1,"was":1,"you":1,"your":1,"they":1,"them":1,
    /* archaic forms in the 1921 translation, so they fade last like their
       modern equivalents do, rather than being treated as content words */
    "thy":1,"thee":1,"thou":1,"thine":1,"thyself":1,"ye":1,"unto":1,"hast":1,"hath":1,
    "art":1,"wilt":1,"shalt":1,"doth":1,"dost":1,"verily":1,"may":1,"would":1,"should":1};

  var el = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- per-player progress ----------
     Stored through the state core so each player on a shared
     tablet keeps their own place. Records the furthest step
     reached, never lower. ---------- */
  function progKey() { return "versefade"; }
  function loadProg() {
    if (typeof LW === "undefined") return {};
    var s = LW.getSave(progKey(), "progress");
    return (s && s.steps) ? s.steps : {};
  }
  function saveProg(steps) {
    if (typeof LW === "undefined") return;
    LW.setSave(progKey(), "progress", { steps: steps, at: Date.now() });
  }
  var progress = loadProg();
  function recordStep(key, step) {
    if (!progress[key] || step > progress[key]) {
      progress[key] = step;
      saveProg(progress);
    }
  }

  /* ---------- which words fade, and in what order ----------
     Deterministic: each word gets a score from its length and
     rarity, and words fade in that order. Same passage, same
     sequence, every time. ---------- */
  function fadeOrder(words) {
    var scored = words.map(function (w, i) {
      var bare = w.replace(/[^A-Za-z']/g, "").toLowerCase();
      var weight = bare.length;
      if (COMMON[bare]) weight -= 8;      /* common words fade last */
      if (bare.length <= 2) weight -= 4;
      return { i: i, weight: weight };
    });
    scored.sort(function (a, b) {
      if (b.weight !== a.weight) return b.weight - a.weight;
      return a.i - b.i;                   /* stable tiebreak */
    });
    return scored.map(function (s) { return s.i; });
  }

  /* ---------- state ---------- */
  var currentSet = MEM_SETS[0].key;
  var passage = null, words = [], order = [], step = 0;

  /* ---------- three ways to practice ----------
     Fade (the original), First letters, and Put in order. Each one is
     a different kind of recall, and switching keeps practice fresh.
     Finishing any of them counts the same: the passage is learned and
     joins the review schedule. Review itself always uses the full fade. */
  var mode = (typeof LWModes !== "undefined" && LWModes.on("easy")) ? "letters" : "fade", placed = 0, chunks = [], deck = [];
  var MODE_LABEL = {
    letters: "Each word shows only its first letter. Say the whole passage. Tap a word to peek.",
    order: "Tap the pieces in order, from the beginning. A wrong tap just wiggles. Take your time."
  };

  /* ---------- picker ---------- */
  function renderTabs() {
    var wrap = el("setTabs");
    wrap.innerHTML = "";
    MEM_SETS.forEach(function (s) {
      var b = document.createElement("button");
      b.className = "set-tab" + (s.key === currentSet ? " on" : "");
      b.type = "button";
      b.textContent = s.name;
      b.setAttribute("aria-pressed", s.key === currentSet ? "true" : "false");
      b.onclick = function () { currentSet = s.key; renderTabs(); renderGrid(); };
      wrap.appendChild(b);
    });
    var meta = MEM_SETS.filter(function (s) { return s.key === currentSet; })[0];
    el("setBlurb").textContent = meta ? meta.blurb : "";
  }

  function renderGrid() {
    renderDueBanner();
    var grid = el("passGrid");
    grid.innerHTML = "";
    MEM_PASSAGES.filter(function (p) { return p.set === currentSet; }).forEach(function (p) {
      var done = (progress[p.key] || 0) >= STEPS.length - 1;
      var at = progress[p.key] || 0;
      var label;
      if (done && typeof LWReview !== "undefined" && LWReview.get(p.key)) {
        label = LWReview.nextLabel(p.key);
      } else if (done) {
        label = "\u2713 By heart";
      } else {
        label = at > 0 ? "Step " + (at + 1) : "Start";
      }
      var b = document.createElement("button");
      b.className = "pass-card" + (done ? " learned" : "");
      b.type = "button";
      b.innerHTML =
        '<span class="pc-body">' +
          '<span class="pc-name">' + esc(p.name) + '</span>' +
          '<span class="pc-lead">' + esc(p.lead) + '</span>' +
        '</span>' +
        '<span class="pc-stage">' + esc(label) + '</span>';
      b.onclick = function () { open(p); };
      grid.appendChild(b);
    });
  }

  /* ---------- the review nudge ----------
     Only shows when something is actually due. An empty state here
     would just be clutter on the page every other day. ---------- */
  function renderDueBanner() {
    var host = el("dueBanner");
    if (!host) return;
    if (typeof LWReview === "undefined") { host.innerHTML = ""; return; }
    var due = LWReview.dueList();
    if (!due.length) { host.innerHTML = ""; host.style.display = "none"; return; }
    host.style.display = "";
    host.innerHTML =
      '<div class="due-card">' +
        '<div class="due-body">' +
          '<span class="due-kicker">Ready to review</span>' +
          '<span class="due-line">' +
            (due.length === 1
              ? "One passage is ready to come back to."
              : due.length + " passages are ready to come back to.") +
          '</span>' +
        '</div>' +
        '<button class="vf-btn primary" id="startReview" type="button">Review now</button>' +
      '</div>';
    el("startReview").onclick = startReview;
  }

  /* ---------- the player ---------- */
  function open(p) {
    reviewing = false;
    clearReviewControls();
    passage = p;
    applyLevel();
    words = p.text.split(/\s+/);
    order = fadeOrder(words);
    step = 0;
    placed = 0; chunks = makeChunks(p.text); deck = shuffled(chunks.length, p.key);
    el("pickView").style.display = "none";
    el("playView").style.display = "";
    el("vfDone").classList.remove("show");
    el("paMeta").textContent = p.name;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToPicker() {
    el("playView").style.display = "none";
    el("pickView").style.display = "";
    el("paMeta").textContent = "The words fade as you go";
    renderGrid();
  }

  /* ---------- tap-to-explain ----------
     Finds church words in the passage and groups the words they cover.
     Returns { at: {firstWordIndex: {last, html}}, count }. ---------- */
  function glossGroups(hidden) {
    var res = { at: {}, count: 0 };
    if (typeof LWGloss === "undefined") return res;
    var text = passage.text, spans = [], m, rx = /\S+/g;
    while ((m = rx.exec(text))) spans.push([m.index, m.index + m[0].length]);
    if (spans.length !== words.length) return res;
    function wordAt(pos) { for (var i = 0; i < spans.length; i++) if (pos < spans[i][1]) return i; return spans.length - 1; }
    var hits = LWGloss.find(text, { skip: function (e, s, en) {
      for (var i = wordAt(s); i <= wordAt(en - 1); i++) if (hidden[i]) return true;
      return false;
    } });
    hits.forEach(function (h) {
      var a = wordAt(h.s), b = wordAt(h.e - 1);
      if (res.at[a]) return;
      res.at[a] = { last: b, html:
        LWGloss.esc(text.slice(spans[a][0], h.s)) +
        LWGloss.button(LWGloss.esc(text.slice(h.s, h.e).replace(/\s+/g, " ")), h.entry) +
        LWGloss.esc(text.slice(h.e, spans[b][1])) };
      res.count++;
    });
    return res;
  }

  function renderFade() {
    var hideCount = Math.round(STEPS[step] * words.length);
    var hidden = {};
    for (var i = 0; i < hideCount; i++) hidden[order[i]] = true;

    el("vfLead").textContent = passage.lead;
    var srcNote = el("vfSrcNote");
    if (srcNote) {
      if (passage.set !== "life") {
        srcNote.style.display = "";
        srcNote.innerHTML = "1921 public domain translation. If your congregation uses a different edition, memorize theirs instead.";
      } else {
        srcNote.style.display = "none";
      }
    }
    el("vfStageLabel").textContent = stepLabel(step);
    el("vfPtext").textContent = "Step " + (step + 1) + " of " + STEPS.length;
    el("vfFill").style.width = Math.round((step / (STEPS.length - 1)) * 100) + "%";

    /* church words: only tappable while every word of them is showing,
       so a meaning never gives away a faded word */
    if (typeof LWGloss !== "undefined") LWGloss.close();
    var groups = glossGroups(hidden);
    var hint = el("vfGlossHint");
    if (hint) hint.hidden = !(step === 0 && groups.count);

    var out = el("vfText");
    out.innerHTML = "";
    for (var gi = 0; gi < words.length; gi++) {
      var g = groups.at[gi];
      if (g) {
        var gs = document.createElement("span");
        gs.className = "vf-w";
        gs.innerHTML = g.html;
        out.appendChild(gs);
        gi = g.last;
        if (gi < words.length - 1) out.appendChild(document.createTextNode(" "));
      } else {
        drawWord(words[gi], gi);
      }
    }
    function drawWord(w, i) {
      if (hidden[i]) {
        var b = document.createElement("span");
        b.className = "vf-blank";
        b.textContent = w;
        b.style.minWidth = Math.max(2.2, w.length * 0.62) + "ch";
        b.tabIndex = 0;
        b.setAttribute("role", "button");
        b.setAttribute("aria-label", "Hidden word. Activate to show it.");
        function peek() {
          b.classList.toggle("shown");
          b.setAttribute("aria-label", b.classList.contains("shown")
            ? "Word shown: " + w : "Hidden word. Activate to show it.");
        }
        b.onclick = peek;
        b.onkeydown = function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); peek(); }
        };
        out.appendChild(b);
      } else {
        var s = document.createElement("span");
        s.className = "vf-w";
        s.textContent = w;
        out.appendChild(s);
      }
      if (i < words.length - 1) out.appendChild(document.createTextNode(" "));
    }

    el("nextBtn").textContent = (step >= STEPS.length - 1) ? "I know it by heart" : "I know this part";
  }

  /* split into short phrases: at punctuation, never more than 8 words */
  function makeChunks(text) {
    var out = [], cur = [];
    text.split(/\s+/).forEach(function (w) {
      cur.push(w);
      if (/[,.;:?!]$/.test(w) || cur.length >= 8) { out.push(cur.join(" ")); cur = []; }
    });
    if (cur.length) out.push(cur.join(" "));
    return out;
  }
  /* same shuffle every visit for the same passage, so it feels familiar */
  function shuffled(n, seedStr) {
    var seed = 0, i, a = [];
    for (i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      var j = seed % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function paintModes() {
    var box = el("vfModes");
    if (!box) return;
    box.style.display = reviewing ? "none" : "";
    [].forEach.call(box.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
    });
  }

  function render() {
    paintModes();
    var deckEl = el("vfDeck");
    if (deckEl) deckEl.innerHTML = "";
    if (reviewing || mode === "fade") {
      if (deckEl) deckEl.hidden = true;
      el("restartBtn").textContent = "Start over";
      if (!reviewing) el("revealBtn").textContent = "Show every word";
      renderFade();
      return;
    }
    if (typeof LWGloss !== "undefined") LWGloss.close();
    var hint = el("vfGlossHint"); if (hint) hint.hidden = true;
    el("vfLead").textContent = passage.lead;
    el("vfStageLabel").textContent = MODE_LABEL[mode];
    el("restartBtn").textContent = "Start over";
    var out = el("vfText");
    out.innerHTML = "";

    if (mode === "letters") {
      if (deckEl) deckEl.hidden = true;
      el("vfPtext").textContent = "First letters";
      el("vfFill").style.width = "100%";
      el("revealBtn").textContent = "Show every word";
      el("nextBtn").textContent = "I know it by heart";
      words.forEach(function (w, i) {
        var m = w.match(/^([^A-Za-z0-9]*[A-Za-z0-9])(.*?)([^A-Za-z0-9]*)$/);
        var b = document.createElement("span");
        b.className = "vf-letter";
        b.tabIndex = 0;
        b.setAttribute("role", "button");
        if (!m || !m[2]) {
          b.textContent = w;
          b.className = "vf-w";
          b.removeAttribute("role"); b.removeAttribute("tabindex");
        } else {
          b.innerHTML = esc(m[1]) + '<span class="vf-rest" aria-hidden="true">' + esc(m[2]) + '</span>' + esc(m[3]);
          b.setAttribute("aria-label", "Word starting with " + m[1].replace(/[^A-Za-z0-9]/g, "") + ". Activate to show it.");
          var peek = function () {
            b.classList.toggle("shown");
            b.setAttribute("aria-label", b.classList.contains("shown") ? "Word shown: " + w : "Word starting with " + m[1].replace(/[^A-Za-z0-9]/g, "") + ". Activate to show it.");
          };
          b.onclick = peek;
          b.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); peek(); } };
        }
        out.appendChild(b);
        if (i < words.length - 1) out.appendChild(document.createTextNode(" "));
      });
      return;
    }

    /* put in order */
    if (deckEl) deckEl.hidden = false;
    el("vfPtext").textContent = placed + " of " + chunks.length + " pieces";
    el("vfFill").style.width = Math.round(placed / chunks.length * 100) + "%";
    el("revealBtn").textContent = "Show the next piece";
    el("nextBtn").textContent = placed >= chunks.length ? "I know it by heart" : "Skip to the end";
    if (!placed) {
      var start = document.createElement("span");
      start.className = "vf-orderhint";
      start.textContent = "Your passage builds here.";
      out.appendChild(start);
    } else {
      out.appendChild(document.createTextNode(chunks.slice(0, placed).join(" ")));
    }
    deck.forEach(function (ci) {
      if (ci < placed) return;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "vf-piece";
      b.textContent = chunks[ci];
      b.onclick = function () {
        if (ci === placed) {
          placed++;
          if (typeof fpSoundFound === "function") fpSoundFound();
          if (placed >= chunks.length) { render(); finish(); return; }
          render();
          var first = el("vfDeck").querySelector(".vf-piece");
          if (first) first.focus();
        } else {
          b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope");
          el("vfStageLabel").textContent = "Not that one yet. Which piece comes next?";
        }
      };
      deckEl.appendChild(b);
    });
  }

  function setMode(m) {
    mode = m;
    step = 0; placed = 0;
    el("vfDone").classList.remove("show");
    if (m === "order") { chunks = makeChunks(passage.text); deck = shuffled(chunks.length, passage.key); }
    render();
  }

  function advance() {
    if (mode === "letters") { finish(); return; }
    if (mode === "order") {
      if (placed < chunks.length) { placed = chunks.length; render(); }
      finish(); return;
    }
    if (step >= STEPS.length - 1) { finish(); return; }
    step++;
    recordStep(passage.key, step);
    render();
    if (typeof fpSoundFound === "function") fpSoundFound();
  }

  function finish() {
    recordStep(passage.key, STEPS.length - 1);
    /* a finished passage stamps its world, the same as any puzzle */
    if (typeof fpStamp === "function" && passage.world) fpStamp(passage.world, "memorize");
    /* and enters the review schedule, so it comes back before it fades */
    var fresh = false;
    if (typeof LWReview !== "undefined") {
      fresh = !LWReview.get(passage.key);
      LWReview.start(passage.key, { kind: "passage", name: passage.name });
    }
    if (typeof fpSoundDone === "function") fpSoundDone();
    el("doneName").textContent = passage.name;
    el("doneLine").textContent = fresh
      ? "You went from reading it to saying it. We'll bring this one back tomorrow, then less and less often, so it stays."
      : "You went from reading it to saying it. Come back in a day or two and see if it stayed.";
    el("vfDone").classList.add("show");
    if (window.LWShare) LWShare.render(el("vfDone"), { title: "Memorized · " + passage.name, grid: LWShare.SQ.yes.repeat(STEPS.length), url: "https://luthersworld.com/verse-fade", note: "One square for each step from reading it to saying it.", before: el("doneNext") });
    if (typeof LWPractice !== "undefined") LWPractice.mark();
    el("vfDone").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function nextPassage() {
    var list = MEM_PASSAGES.filter(function (p) { return p.set === currentSet; });
    var idx = -1;
    list.forEach(function (p, i) { if (p.key === passage.key) idx = i; });
    if (idx > -1 && idx < list.length - 1) { open(list[idx + 1]); }
    else { backToPicker(); }
  }

  /* ---------- review mode ----------
     A review is the last fade step only: the whole passage blanked,
     recite it, then say whether it came back. Two buttons, because
     a five-point self-grade is friction nobody needs. ---------- */
  var reviewQueue = [], reviewing = false;

  function startReview() {
    reviewQueue = LWReview.dueList().slice();
    if (!reviewQueue.length) return;
    reviewing = true;
    nextReview();
  }

  function nextReview() {
    if (!reviewQueue.length) {
      reviewing = false;
      el("playView").style.display = "none";
      el("pickView").style.display = "";
      el("paMeta").textContent = "The words fade as you go";
      renderGrid();
      return;
    }
    var item = reviewQueue.shift();
    var p = MEM_PASSAGES.filter(function (x) { return x.key === item.id; })[0];
    if (!p) { nextReview(); return; }
    passage = p;
    words = p.text.split(/\s+/);
    order = fadeOrder(words);
    step = STEPS.length - 1;            /* fully hidden */
    el("pickView").style.display = "none";
    el("playView").style.display = "";
    el("vfDone").classList.remove("show");
    el("paMeta").textContent = "Review: " + p.name;
    render();
    paintReviewControls();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function paintReviewControls() {
    el("vfStageLabel").textContent = "Say it from memory, then tell us how it went.";
    el("vfPtext").textContent = reviewQueue.length
      ? (reviewQueue.length + 1) + " to review"
      : "Last one";
    el("nextBtn").textContent = "I knew it";
    el("revealBtn").textContent = "Show me again";
    el("restartBtn").style.display = "none";
  }

  function clearReviewControls() {
    el("nextBtn").textContent = "I know this part";
    el("revealBtn").textContent = "Show every word";
    el("restartBtn").style.display = "";
  }

  /* ---------- wiring ---------- */
  el("nextBtn").addEventListener("click", function () {
    if (reviewing) {
      LWReview.grade(passage.key, true);
      if (typeof fpSoundFound === "function") fpSoundFound();
      nextReview();
    } else {
      advance();
    }
  });
  el("backBtn").addEventListener("click", function () {
    reviewing = false; reviewQueue = [];
    clearReviewControls();
    backToPicker();
  });
  el("restartBtn").addEventListener("click", function () { step = 0; placed = 0; el("vfDone").classList.remove("show"); render(); });
  el("revealBtn").addEventListener("click", function () {
    if (!reviewing && mode === "order") {
      if (placed < chunks.length) { placed++; render(); if (placed >= chunks.length) finish(); }
      return;
    }
    if (!reviewing && mode === "letters") {
      [].forEach.call(el("vfText").querySelectorAll(".vf-letter"), function (b) { b.classList.add("shown"); });
      return;
    }
    var blanks = el("vfText").querySelectorAll(".vf-blank");
    for (var i = 0; i < blanks.length; i++) blanks[i].classList.add("shown");
    if (reviewing) {
      /* seeing it again counts as not recalled, so it comes back sooner */
      LWReview.grade(passage.key, false);
      el("vfStageLabel").textContent = "No trouble. This one will come back tomorrow.";
      el("nextBtn").textContent = "Next";
    }
  });
  el("doneNext").addEventListener("click", nextPassage);

  if (typeof LWGloss !== "undefined") LWGloss.wire(el("vfText"));
  if (el("vfModes")) [].forEach.call(el("vfModes").querySelectorAll("button"), function (b) {
    b.addEventListener("click", function () { if (passage) setMode(b.getAttribute("data-mode")); });
  });

  /* deep link: verse-fade.html?p=c1 */
  var params = new URLSearchParams(location.search);
  var want = params.get("p"), wantSet = params.get("set");
  if (wantSet && MEM_SETS.some(function (s) { return s.key === wantSet; })) currentSet = wantSet;
  renderTabs();
  renderGrid();
  if (want) {
    var hit = MEM_PASSAGES.filter(function (p) { return p.key === want; })[0];
    if (hit) { currentSet = hit.set; renderTabs(); renderGrid(); open(hit); }
  }
  if (typeof fpLevelSeg === "function") fpLevelSeg(el("levelSeg"), "memorize", function () { applyLevel(); }, { gentle: "Seven small steps from reading it to saying it.", classic: "Five steps.", challenge: "Three steps: read it, half of it gone, then all of it." });
})();
