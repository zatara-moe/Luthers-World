/* ============================================================
   VERSE FADE
   Read a passage, then watch it fade. Five steps: the whole text,
   then a quarter hidden, then half, then most, then nothing but
   blanks. By the last step you are reciting it.

   Design notes, because they are deliberate:
   - No clock and no score. Nobody is timed out of remembering.
   - Real recall, not the honor system: on every step after the
     first, a few blanks glow. You fill each one by picking the
     right word from three. A wrong pick just greys out; the blank
     turns purple on a first try and gold with help.
   - Every blank is still tappable. Peeking is a feature, not
     cheating; recall with a hint still beats re-reading. A peeked
     glowing blank counts as "with help", nothing more.
   - Which words fade is stable per step, not random, so the same
     passage feels the same on a second visit.
   - Longer, rarer words fade first. Articles and prepositions go
     last, because blanking "the" teaches nothing.
   - Shared by verse-fade.html and the Spanish page: every screen
     word comes from TXT (window.LW_VF_TXT merged over EN), and the
     words that fade last from window.LW_VF_COMMON. Word handling is
     Unicode-aware, so accents, ñ, ¿ ¡ and comillas work.
   ============================================================ */
(function () {
  if (typeof MEM_PASSAGES === "undefined") { console.error("memorize-data.js did not load"); return; }

  /* ---------- screen words ---------- */
  var EN = {
    /* step labels, from stepLabel() */
    stepRead: "Read it through. Nothing is hidden yet.",
    stepAll: "Every word. Say it from memory.",
    stepFew: "A few words are gone. Fill them in from memory.",
    stepHalf: "Half of it is gone now.",
    stepMost: "Almost all of it. You are nearly reciting.",
    /* practice-mode labels */
    modeLetters: "Each word shows only its first letter. Say the whole passage. Tap a word to peek.",
    modeOrder: "Tap the pieces in order, from the beginning. A wrong tap just wiggles. Take your time.",
    /* passage cards */
    byHeart: "\u2713 By heart", stepPre: "Step ", start: "Start",
    /* review nudge */
    dueKicker: "Ready to review", dueOne: "One passage is ready to come back to.", dueMany: " passages are ready to come back to.", reviewNow: "Review now",
    /* header line on the picker */
    metaDefault: "The words fade as you go",
    /* source note over catechism passages (empty string hides it) */
    srcNote: "1921 public domain translation. If your congregation uses a different edition, memorize theirs instead.",
    /* progress: "Step 2 of 5", "3 of 9 pieces" */
    of: " of ", pieces: " pieces", firstLetters: "First letters",
    /* aria-labels on the blanks */
    ariaFilled: "Filled in: ", ariaActive: "The glowing blank. Pick its word below.", ariaNext: "A blank you'll fill in next.",
    ariaHidden: "Hidden word. Activate to show it.", ariaShown: "Word shown: ",
    ariaStarts: "Word starting with ", ariaStartsEnd: ". Activate to show it.",
    /* buttons */
    fillFirst: "Fill the glowing blanks first", done: "Done", readIt: "I've read it \u203a", knowAll: "I know it by heart",
    knowPart: "I know this part \u203a", knowPartPlain: "I know this part", restart: "Start over", showAll: "Show every word",
    testMe: "Test myself \u203a", testInstead: "Test myself instead \u203a", showNext: "Show the next piece",
    showAgain: "Show me again", next: "Next",
    /* the tray of three choices */
    trayDone: "All filled in. ", trayHelp: "The gold ones you got with help; they'll come back sooner.", trayAllFirst: "Every one on the first try.",
    trayQ: "Which word goes in the glowing blank? ", toGo: " to go", trayStuck: "Stuck? Tap the glowing blank to see it.",
    notThat: "Not that one. Read the words around it. ",
    /* extra wrong choices when a passage is too short to supply its own */
    decoys: ["heaven", "mercy", "grace", "holy", "people", "spirit", "kingdom", "world", "father", "word", "bread", "love", "light", "faith", "life", "earth"],
    /* put in order */
    buildsHere: "Your passage builds here.", orderWrong: "Not that one yet. Which piece comes next?",
    jumpTest: "Every word is hidden. Fill the glowing blanks, saying the rest to yourself.",
    /* finish screen: "17 of 18 blanks on the first try. " */
    doneBlanks: " blanks on the first try. ",
    doneFresh: "We'll bring this one back tomorrow, then less and less often, so it stays.",
    doneAgain: "Come back in a day or two and see if it stayed.",
    shareTitle: "Memorized \u00b7 ", shareUrl: "https://luthersworld.com/verse-fade",
    shareNote: "One square for each blank you filled. Purple on the first try, gold with help.",
    /* review */
    reviewPre: "Review: ", reviewSay: "Say it from memory. Fill the glowing blanks as you go.",
    toReview: " to review", lastOne: "Last one", reviewNoTrouble: "No trouble. This one will come back tomorrow.",
    /* notes under the Level buttons */
    levels: { gentle: "Seven small steps from reading it to saying it.", classic: "Five steps.", challenge: "Three steps: read it, half of it gone, then all of it." }
  };
  var TXT = window.LW_VF_TXT || {}; Object.keys(EN).forEach(function (k) { if (TXT[k] === undefined) TXT[k] = EN[k]; });

  /* level: gentle fades in seven small steps, classic in five, challenge in three */
  var STEP_SETS = { gentle: [0, 0.15, 0.3, 0.45, 0.6, 0.8, 1], classic: [0, 0.25, 0.5, 0.8, 1], challenge: [0, 0.5, 1] };
  var STEPS = STEP_SETS.classic;
  function applyLevel() { var l = typeof fpLevel === "function" ? fpLevel("memorize") : "classic"; STEPS = STEP_SETS[l] || STEP_SETS.classic; }
  applyLevel();
  function stepLabel(i) {
    var f = STEPS[i];
    if (f === 0) return TXT.stepRead;
    if (f >= 1) return TXT.stepAll;
    if (f < 0.35) return TXT.stepFew;
    if (f < 0.65) return TXT.stepHalf;
    return TXT.stepMost;
  }

  /* words that should be the last to disappear (a page in another
     language passes its own list as window.LW_VF_COMMON) */
  var COMMON = window.LW_VF_COMMON || {"the":1,"a":1,"an":1,"and":1,"or":1,"but":1,"of":1,"to":1,"in":1,"on":1,
    "at":1,"by":1,"for":1,"is":1,"be":1,"as":1,"it":1,"so":1,"we":1,"i":1,"he":1,"his":1,
    "him":1,"me":1,"my":1,"us":1,"our":1,"that":1,"this":1,"not":1,"do":1,"all":1,"from":1,
    "with":1,"what":1,"who":1,"has":1,"have":1,"are":1,"was":1,"you":1,"your":1,"they":1,"them":1,
    /* archaic forms in the 1921 translation, so they fade last like their
       modern equivalents do, rather than being treated as content words */
    "thy":1,"thee":1,"thou":1,"thine":1,"thyself":1,"ye":1,"unto":1,"hast":1,"hath":1,
    "art":1,"wilt":1,"shalt":1,"doth":1,"dost":1,"verily":1,"may":1,"would":1,"should":1};

  var el = function (id) { return document.getElementById(id); };
  /* Unicode-aware word pieces: letters (with accents and marks) and digits.
     For plain ASCII English these match exactly what [A-Za-z0-9] did. */
  var RX_NOT_LETTER = /[^\p{L}\p{M}']/gu;                       /* fadeOrder */
  var RX_NOT_BARE = /[^\p{L}\p{M}\p{N}'\u2019]/gu;               /* bare() */
  var RX_TRIM = /^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}\u2019']+$/gu; /* opening ¿ ¡ « “ and closing punctuation */
  var RX_FIRST = /^([^\p{L}\p{N}]*[\p{L}\p{N}]\p{M}*)(.*?)([^\p{L}\p{M}\p{N}]*)$/u;
  var RX_NOT_ALNUM = /[^\p{L}\p{M}\p{N}]/gu;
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
      var bare = w.replace(RX_NOT_LETTER, "").toLowerCase();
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
  /* real recall: on every step after the first, a few blanks glow. You pick
     the right word for each (three choices) before you can go on. Peeking
     is still allowed and fills it in, but it counts as a peek. */
  var CP_COUNT = { gentle: 3, classic: 5, challenge: 7 };
  var cp = null;            /* { step, idxs:[], filled:{}, firstTry:{} } for the current step */
  var runMarks = [];        /* one entry per glowing blank this run: true = first try */

  /* ---------- three ways to practice ----------
     Fade (the original), First letters, and Put in order. Each one is
     a different kind of recall, and switching keeps practice fresh.
     Finishing any of them counts the same: the passage is learned and
     joins the review schedule. Review itself always uses the full fade. */
  var mode = (typeof LWModes !== "undefined" && LWModes.on("easy")) ? "letters" : "fade", placed = 0, chunks = [], deck = [];
  var MODE_LABEL = { letters: TXT.modeLetters, order: TXT.modeOrder };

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
        label = TXT.byHeart;
      } else {
        label = at > 0 ? TXT.stepPre + (at + 1) : TXT.start;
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
          '<span class="due-kicker">' + esc(TXT.dueKicker) + '</span>' +
          '<span class="due-line">' +
            (due.length === 1
              ? esc(TXT.dueOne)
              : due.length + esc(TXT.dueMany)) +
          '</span>' +
        '</div>' +
        '<button class="vf-btn primary" id="startReview" type="button">' + esc(TXT.reviewNow) + '</button>' +
      '</div>';
    el("startReview").onclick = startReview;
  }

  /* ---------- the player ---------- */
  function open(p) {
    reviewing = false;
    clearReviewControls();
    passage = p; cp = null; runMarks = [];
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
    el("paMeta").textContent = TXT.metaDefault;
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
    if (!cp || cp.step !== step || cp.key !== passage.key) {
      var asked = cp && cp.key === passage.key ? cp.asked : {};
      cp = { step: step, key: passage.key, asked: asked || {}, idxs: [], filled: {}, firstTry: {}, missed: {} };
      cp.idxs = step > 0 ? pickCheckpoints(hidden) : [];
      cp.idxs.forEach(function (x) { cp.asked[x] = 1; });
    }
    var active = cpActive();

    el("vfLead").textContent = passage.lead;
    var srcNote = el("vfSrcNote");
    if (srcNote) {
      if (passage.set !== "life" && TXT.srcNote) {
        srcNote.style.display = "";
        srcNote.innerHTML = TXT.srcNote;
      } else {
        srcNote.style.display = "none";
      }
    }
    el("vfStageLabel").textContent = stepLabel(step);
    el("vfPtext").textContent = TXT.stepPre + (step + 1) + TXT.of + STEPS.length;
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
      if (cp.idxs.indexOf(i) > -1) {
        var c = document.createElement("span");
        var filled = !!cp.filled[i];
        c.className = "vf-blank vf-cp" + (filled ? " shown" + (cp.firstTry[i] ? " vf-cp-ok" : " vf-cp-help") : "") + (i === active ? " vf-cp-on" : "");
        c.textContent = w;
        c.style.minWidth = Math.max(2.6, w.length * 0.62) + "ch";
        c.setAttribute("aria-label", filled ? TXT.ariaFilled + w : (i === active ? TXT.ariaActive : TXT.ariaNext));
        if (!filled) { c.tabIndex = 0; c.setAttribute("role", "button"); c.onclick = function () { cpPeek(i); }; c.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cpPeek(i); } }; }
        out.appendChild(c);
        if (i < words.length - 1) out.appendChild(document.createTextNode(" "));
        return;
      }
      if (hidden[i]) {
        var b = document.createElement("span");
        b.className = "vf-blank";
        b.textContent = w;
        b.style.minWidth = Math.max(2.2, w.length * 0.62) + "ch";
        b.tabIndex = 0;
        b.setAttribute("role", "button");
        b.setAttribute("aria-label", TXT.ariaHidden);
        function peek() {
          b.classList.toggle("shown");
          b.setAttribute("aria-label", b.classList.contains("shown")
            ? TXT.ariaShown + w : TXT.ariaHidden);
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

    drawTray(active);
    var nb = el("nextBtn");
    if (!cpDone()) { nb.disabled = true; nb.textContent = TXT.fillFirst; }
    else { nb.disabled = false; nb.textContent = reviewing ? TXT.done : (step === 0 ? TXT.readIt : (step >= STEPS.length - 1) ? TXT.knowAll : TXT.knowPart); }
  }

  function drawTray(active) {
    var tray = el("vfTray");
    if (!tray) { tray = document.createElement("div"); tray.id = "vfTray"; tray.className = "vf-tray"; tray.setAttribute("aria-live", "polite"); el("vfText").parentNode.insertBefore(tray, el("vfText").nextSibling); }
    if (active === null || mode !== "fade" && !reviewing) { tray.innerHTML = cp && cp.idxs.length && cpDone() ? '<p class="vf-tray-done">' + esc(TXT.trayDone) + esc(Object.keys(cp.missed).length ? TXT.trayHelp : TXT.trayAllFirst) + '</p>' : ""; return; }
    var left = cp.idxs.filter(function (x) { return !cp.filled[x]; }).length;
    tray.innerHTML = '<p class="vf-tray-q">' + esc(TXT.trayQ) + '<span>' + left + esc(TXT.toGo) + '</span></p><div class="vf-tray-opts">' +
      choicesFor(active).map(function (o) { return '<button type="button" class="vf-opt" data-w="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") +
      '</div><p class="vf-tray-help">' + esc(TXT.trayStuck) + '</p>';
    [].forEach.call(tray.querySelectorAll(".vf-opt"), function (b) {
      b.onclick = function () {
        if (bare(b.getAttribute("data-w")) === bare(words[active])) {
          cp.filled[active] = true;
          if (!cp.missed[active]) cp.firstTry[active] = true;
          runMarks.push(!cp.missed[active]);
          if (typeof fpSoundFound === "function") fpSoundFound();
          renderFade();
          var nx = el("vfTray").querySelector(".vf-opt") || el("nextBtn"); if (nx && !nx.disabled) nx.focus({ preventScroll: true });
        } else {
          cp.missed[active] = true;
          b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope"); b.disabled = true;
          if (typeof fpSoundOops === "function") fpSoundOops();
          var q = tray.querySelector(".vf-tray-q"); if (q) q.firstChild.textContent = TXT.notThat;
        }
      };
    });
  }
  function cpPeek(i) {
    if (!cp || cp.filled[i]) return;
    cp.filled[i] = true; cp.missed[i] = true; runMarks.push(false);
    renderFade();
  }

  function bare(w) { return String(w).toLowerCase().replace(RX_NOT_BARE, "").replace(/[’']s$/, ""); }
  function levelName() { return typeof fpLevel === "function" ? fpLevel("memorize") : "classic"; }
  function pickCheckpoints(hidden) {
    var idxs = Object.keys(hidden).map(Number).filter(function (i) { return bare(words[i]).length >= 3; }).sort(function (a, b) { return a - b; });
    var want = Math.min(idxs.length, CP_COUNT[levelName()] || 5);
    if (!want) return [];
    /* spread them through the passage, and on later steps prefer words not asked yet */
    var asked = cp && cp.asked ? cp.asked : {};
    var fresh = idxs.filter(function (i) { return !asked[i]; });
    var pool = fresh.length >= want ? fresh : idxs;
    var out = [];
    for (var k = 0; k < want; k++) out.push(pool[Math.floor((k + 0.5) * pool.length / want)]);
    return out.filter(function (v, i, a) { return a.indexOf(v) === i; });
  }
  function choicesFor(i) {
    var right = words[i].replace(RX_TRIM, ""), rb = bare(right);
    var seen = {}; seen[rb] = 1;
    var pool = [];
    words.forEach(function (w) { var c = w.replace(RX_TRIM, ""), b = bare(c); if (b.length >= 3 && !seen[b]) { seen[b] = 1; pool.push(c); } });
    TXT.decoys.forEach(function (c) { if (!seen[c]) { seen[c] = 1; pool.push(c); } });
    /* closest in length first, so the right answer doesn't stand out by size */
    var rnd = mulberry32(hashSeed(passage.key + "-" + i + "-" + step));
    pool.sort(function (a, b) { return Math.abs(a.length - right.length) - Math.abs(b.length - right.length) || (rnd() - 0.5); });
    var picks = pool.slice(0, 6); for (var k = picks.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t = picks[k]; picks[k] = picks[j]; picks[j] = t; }
    var opts = [right].concat(picks.slice(0, 2));
    for (var m = opts.length - 1; m > 0; m--) { var n = Math.floor(rnd() * (m + 1)), u = opts[m]; opts[m] = opts[n]; opts[n] = u; }
    return opts;
  }
  function cpActive() { if (!cp) return null; for (var k = 0; k < cp.idxs.length; k++) if (!cp.filled[cp.idxs[k]]) return cp.idxs[k]; return null; }
  function cpDone() { return !cp || cpActive() === null; }

  /* split into short phrases: at punctuation (even inside a closing
     quote, as in "cosas.»"), never more than 8 words */
  function makeChunks(text) {
    var out = [], cur = [];
    text.split(/\s+/).forEach(function (w) {
      cur.push(w);
      if (/[,.;:?!\u2026]["'\u201d\u2019\u00bb)]*$/.test(w) || cur.length >= 8) { out.push(cur.join(" ")); cur = []; }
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
      el("restartBtn").textContent = TXT.restart;
      if (!reviewing) el("revealBtn").textContent = TXT.showAll;
      renderFade();
      return;
    }
    if (typeof LWGloss !== "undefined") LWGloss.close();
    var hint = el("vfGlossHint"); if (hint) hint.hidden = true;
    var tr0 = el("vfTray"); if (tr0) tr0.innerHTML = "";
    el("nextBtn").disabled = false;
    el("vfLead").textContent = passage.lead;
    el("vfStageLabel").textContent = MODE_LABEL[mode];
    el("restartBtn").textContent = TXT.restart;
    var out = el("vfText");
    out.innerHTML = "";

    if (mode === "letters") {
      if (deckEl) deckEl.hidden = true;
      el("vfPtext").textContent = TXT.firstLetters;
      el("vfFill").style.width = "100%";
      el("revealBtn").textContent = TXT.showAll;
      /* first letters is practice; the test is the full fade with glowing blanks */
      el("nextBtn").textContent = TXT.testMe;
      words.forEach(function (w, i) {
        var m = w.match(RX_FIRST);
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
          b.setAttribute("aria-label", TXT.ariaStarts + m[1].replace(RX_NOT_ALNUM, "") + TXT.ariaStartsEnd);
          var peek = function () {
            b.classList.toggle("shown");
            b.setAttribute("aria-label", b.classList.contains("shown") ? TXT.ariaShown + w : TXT.ariaStarts + m[1].replace(RX_NOT_ALNUM, "") + TXT.ariaStartsEnd);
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
    el("vfPtext").textContent = placed + TXT.of + chunks.length + TXT.pieces;
    el("vfFill").style.width = Math.round(placed / chunks.length * 100) + "%";
    el("revealBtn").textContent = TXT.showNext;
    el("nextBtn").textContent = placed >= chunks.length ? TXT.knowAll : TXT.testInstead;
    if (!placed) {
      var start = document.createElement("span");
      start.className = "vf-orderhint";
      start.textContent = TXT.buildsHere;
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
          el("vfStageLabel").textContent = TXT.orderWrong;
        }
      };
      deckEl.appendChild(b);
    });
  }

  function setMode(m) {
    mode = m;
    step = 0; placed = 0; cp = null; runMarks = [];
    el("vfDone").classList.remove("show");
    if (m === "order") { chunks = makeChunks(passage.text); deck = shuffled(chunks.length, passage.key); }
    render();
  }

  function advance() {
    if (mode === "letters" || (mode === "order" && placed < chunks.length)) {
      /* jump to the last fade step: every word hidden, glowing blanks to fill */
      mode = "fade"; paintModes(); step = STEPS.length - 1; cp = null; render();
      el("vfStageLabel").textContent = TXT.jumpTest;
      return;
    }
    if (mode === "order") { finish(); return; }
    if (!cpDone()) return;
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
    var firstN = runMarks.filter(Boolean).length, allN = runMarks.length;
    el("doneLine").textContent = (allN ? firstN + TXT.of + allN + TXT.doneBlanks : "") + (fresh
      ? TXT.doneFresh
      : TXT.doneAgain);
    el("vfDone").classList.add("show");
    if (window.LWShare) LWShare.render(el("vfDone"), { title: TXT.shareTitle + passage.name, grid: (function () { var rows = [], m = runMarks.length ? runMarks : [true]; for (var r = 0; r < m.length; r += 6) rows.push(m.slice(r, r + 6).map(function (x) { return x ? LWShare.SQ.yes : LWShare.SQ.gold; }).join("")); return rows.join("\n"); })(), url: TXT.shareUrl, note: TXT.shareNote, before: el("doneNext") });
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
      el("paMeta").textContent = TXT.metaDefault;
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
    cp = null; runMarks = [];
    el("pickView").style.display = "none";
    el("playView").style.display = "";
    el("vfDone").classList.remove("show");
    el("paMeta").textContent = TXT.reviewPre + p.name;
    render();
    paintReviewControls();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function paintReviewControls() {
    el("vfStageLabel").textContent = TXT.reviewSay;
    el("vfPtext").textContent = reviewQueue.length
      ? (reviewQueue.length + 1) + TXT.toReview
      : TXT.lastOne;
    if (!cpDone()) { el("nextBtn").textContent = TXT.fillFirst; el("nextBtn").disabled = true; } else { el("nextBtn").textContent = TXT.done; el("nextBtn").disabled = false; }
    el("revealBtn").textContent = TXT.showAgain;
    el("restartBtn").style.display = "none";
  }

  function clearReviewControls() {
    el("nextBtn").textContent = TXT.knowPartPlain;
    el("revealBtn").textContent = TXT.showAll;
    el("restartBtn").style.display = "";
  }

  /* ---------- wiring ---------- */
  el("nextBtn").addEventListener("click", function () {
    if (reviewing) {
      if (!cpDone()) return;
      LWReview.grade(passage.key, !Object.keys(cp.missed).length);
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
  el("restartBtn").addEventListener("click", function () { step = 0; placed = 0; cp = null; runMarks = []; el("vfDone").classList.remove("show"); render(); });
  el("revealBtn").addEventListener("click", function () {
    if (!reviewing && mode === "order") {
      if (placed < chunks.length) { placed++; render(); if (placed >= chunks.length) finish(); }
      return;
    }
    if (!reviewing && mode === "letters") {
      [].forEach.call(el("vfText").querySelectorAll(".vf-letter"), function (b) { b.classList.add("shown"); });
      return;
    }
    if (cp) cp.idxs.forEach(function (x) { if (!cp.filled[x]) { cp.filled[x] = true; cp.missed[x] = true; runMarks.push(false); } });
    if (mode === "fade" || reviewing) renderFade();
    var blanks = el("vfText").querySelectorAll(".vf-blank");
    for (var i = 0; i < blanks.length; i++) blanks[i].classList.add("shown");
    if (reviewing) {
      /* seeing it again counts as not recalled, so it comes back sooner */
      LWReview.grade(passage.key, false);
      el("vfStageLabel").textContent = TXT.reviewNoTrouble;
      el("nextBtn").textContent = TXT.next;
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
  if (typeof fpLevelSeg === "function") fpLevelSeg(el("levelSeg"), "memorize", function () { applyLevel(); }, TXT.levels);
})();
