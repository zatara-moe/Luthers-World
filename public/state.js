/* ============================================================
   LUTHER'S WORLD — STATE CORE
   One store, one schema, one place progress is written.

   Everything the platform remembers lives under a single key,
   "lw_v2". Players, their progress, their half-finished puzzles,
   and their own settings. All four are namespaced per player, so
   two people sharing a tablet never overwrite each other.

   The old build kept seven separate keys (fp_riders, fp_passport,
   fp_ws, fpxw, fp_catechism, fp_catechism_prog, fp_sound). Only
   one of them was player-aware. migrate() folds all of them in
   once, on first load, and then leaves them alone.
   ============================================================ */
var LW = (function () {
  var KEY = "lw_v2";
  var AVATARS = [
    { e: "\uD83E\uDD8A", c: "#7A1E24" }, { e: "\uD83D\uDC22", c: "#3E6B3F" },
    { e: "\uD83E\uDD89", c: "#6E4D9E" }, { e: "\uD83D\uDC1D", c: "#C79A3A" },
    { e: "\uD83D\uDC30", c: "#2E4C74" }, { e: "\uD83E\uDD84", c: "#2E7D6E" }
  ];
  var DEFAULT_SETTINGS = { sound: true, textSize: "medium", difficulty: "classic" };

  var state = null;
  var listeners = [];

  function blank() {
    return {
      version: 2,
      players: [{ id: "p1", name: "Player 1", avatar: 0 }],
      activePlayer: "p1",
      progress: { p1: {} },
      saves: { p1: {} },
      settings: { p1: copy(DEFAULT_SETTINGS) }
    };
  }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function readRaw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function parse(s, fallback) { try { return JSON.parse(s); } catch (e) { return fallback; } }

  /* ---------- migration from the old seven keys ---------- */
  function migrate() {
    var s = blank();
    var oldRiders = parse(readRaw("fp_riders"), null);
    var oldPass = parse(readRaw("fp_passport"), {}) || {};
    var idFor = [];

    if (oldRiders && oldRiders.list && oldRiders.list.length) {
      s.players = oldRiders.list.map(function (p, i) {
        var id = "p" + (i + 1);
        idFor[i] = id;
        return { id: id, name: p.name || "Player " + (i + 1), avatar: typeof p.av === "number" ? p.av : i };
      });
      var act = typeof oldRiders.active === "number" ? oldRiders.active : 0;
      s.activePlayer = idFor[act] || idFor[0];
    } else {
      idFor[0] = "p1";
    }

    s.progress = {}; s.saves = {}; s.settings = {};
    s.players.forEach(function (p) {
      s.progress[p.id] = {}; s.saves[p.id] = {}; s.settings[p.id] = copy(DEFAULT_SETTINGS);
    });

    /* stamps: old store kept r0/r1/... per rider, plus a bare global for rider 0 */
    s.players.forEach(function (p, i) {
      var bucket = oldPass["r" + i];
      if (bucket) {
        Object.keys(bucket).forEach(function (w) {
          s.progress[p.id][w] = s.progress[p.id][w] || {};
          Object.keys(bucket[w]).forEach(function (g) { s.progress[p.id][w][normGame(g)] = bucket[w][g]; });
        });
      }
      if (i === 0) {
        Object.keys(oldPass).forEach(function (w) {
          if (w.charAt(0) === "r" && /^r\d+$/.test(w)) return;
          var rec = oldPass[w];
          if (!rec || typeof rec !== "object") return;
          s.progress[p.id][w] = s.progress[p.id][w] || {};
          Object.keys(rec).forEach(function (g) {
            var gk = normGame(g);
            if (!s.progress[p.id][w][gk]) s.progress[p.id][w][gk] = rec[g];
          });
        });
      }
    });

    /* in-progress saves and settings were global before, so they belong to
       whoever was active at the time, which is the active player */
    var a = s.activePlayer;
    var ws = parse(readRaw("fp_ws"), null);
    if (ws && ws.w) {
      s.saves[a][ws.w] = s.saves[a][ws.w] || {};
      s.saves[a][ws.w].wordsearch = ws;
      if (ws.d) s.settings[a].difficulty = ws.d;
    }
    var xw = parse(readRaw("fpxw"), null);
    if (xw) {
      var xwWorld = xw.gKey ? String(xw.gKey).split("|")[0] : null;
      if (xwWorld) {
        s.saves[a][xwWorld] = s.saves[a][xwWorld] || {};
        s.saves[a][xwWorld].crossword = xw;
      }
    }
    var cat = parse(readRaw("fp_catechism"), null);
    var catProg = parse(readRaw("fp_catechism_prog"), null);
    if (cat || catProg) {
      s.saves[a].catechism = s.saves[a].catechism || {};
      s.saves[a].catechism.study = { parts: cat, prog: catProg };
    }
    if (readRaw("fp_sound") === "off") s.settings[a].sound = false;

    return s;
  }

  function load() {
    var raw = readRaw(KEY);
    if (raw) {
      var s = parse(raw, null);
      if (s && s.version === 2) return s;
    }
    var anyOld = readRaw("fp_riders") || readRaw("fp_passport") || readRaw("fp_ws") ||
      readRaw("fpxw") || readRaw("fp_catechism") || readRaw("fp_sound");
    return anyOld ? migrate() : blank();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    listeners.forEach(function (fn) { try { fn(state); } catch (e) {} });
  }

  /* game ids are normalized once, here, so no module has to care that the
     old build wrote "word-search" while the new contract uses "wordsearch" */
  function normGame(g) {
    if (g === "word-search") return "wordsearch";
    return g;
  }

  state = load();
  /* write the migrated shape straight back so the next load is a plain read */
  if (!readRaw(KEY)) save();

  function activeId() {
    if (state.players.some(function (p) { return p.id === state.activePlayer; })) return state.activePlayer;
    return state.players[0].id;
  }
  /* local calendar day as a number, so a late-night session counts for the day the person sees on their clock */
  function localDay(d) {
    d = d || new Date();
    return Math.round(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
  }
  function ensure(id) {
    state.progress[id] = state.progress[id] || {};
    state.saves[id] = state.saves[id] || {};
    state.settings[id] = state.settings[id] || copy(DEFAULT_SETTINGS);
  }

  return {
    AVATARS: AVATARS,
    raw: function () { return state; },
    onChange: function (fn) { listeners.push(fn); },

    /* ---------- players ---------- */
    players: function () { return state.players.slice(); },
    active: function () {
      var id = activeId();
      return state.players.filter(function (p) { return p.id === id; })[0];
    },
    activeId: activeId,
    setActive: function (id) { state.activePlayer = id; save(); },
    addPlayer: function (name, avatar) {
      if (state.players.length >= 6) return null;
      var n = 1; while (state.players.some(function (p) { return p.id === "p" + n; })) n++;
      var id = "p" + n;
      var used = state.players.map(function (p) { return p.avatar; });
      if (typeof avatar !== "number") { avatar = 0; while (used.indexOf(avatar) > -1 && avatar < AVATARS.length - 1) avatar++; }
      state.players.push({ id: id, name: name || "Player " + (state.players.length + 1), avatar: avatar });
      ensure(id);
      state.activePlayer = id;
      save();
      return id;
    },
    renamePlayer: function (id, name) {
      name = String(name || "").trim().slice(0, 18);
      if (!name) return;
      state.players.forEach(function (p) { if (p.id === id) p.name = name; });
      save();
    },
    removePlayer: function (id) {
      if (state.players.length <= 1) return;
      state.players = state.players.filter(function (p) { return p.id !== id; });
      delete state.progress[id]; delete state.saves[id]; delete state.settings[id];
      if (state.activePlayer === id) state.activePlayer = state.players[0].id;
      save();
    },

    /* ---------- progress ---------- */
    stamp: function (worldId, gameId) {
      var id = activeId(); ensure(id);
      gameId = normGame(gameId);
      state.progress[id][worldId] = state.progress[id][worldId] || {};
      if (!state.progress[id][worldId][gameId]) {
        state.progress[id][worldId][gameId] = Date.now();
        save();
        return true;
      }
      return false;
    },
    earned: function (worldId, playerId) {
      var id = playerId || activeId();
      var rec = (state.progress[id] || {})[worldId];
      if (!rec) return false;
      return Object.keys(rec).length > 0;
    },
    playedGame: function (worldId, gameId, playerId) {
      var id = playerId || activeId();
      var rec = (state.progress[id] || {})[worldId];
      return !!(rec && rec[normGame(gameId)]);
    },
    earnedCount: function (playerId) {
      var id = playerId || activeId();
      var rec = state.progress[id] || {};
      return Object.keys(rec).filter(function (w) { return Object.keys(rec[w]).length > 0; }).length;
    },

    /* ---------- saves ---------- */
    getSave: function (worldId, gameId) {
      var id = activeId();
      return ((state.saves[id] || {})[worldId] || {})[normGame(gameId)] || null;
    },
    setSave: function (worldId, gameId, data) {
      var id = activeId(); ensure(id);
      state.saves[id][worldId] = state.saves[id][worldId] || {};
      state.saves[id][worldId][normGame(gameId)] = data;
      save();
    },
    lastPlayed: function () {
      var id = activeId(), bucket = state.saves[id] || {}, best = null;
      Object.keys(bucket).forEach(function (w) {
        Object.keys(bucket[w]).forEach(function (g) {
          var s = bucket[w][g];
          var t = s && s.at ? s.at : 0;
          /* only a real half-finished board counts; settings-style saves have no "at" */
          if (t && (!best || t > best.at)) best = { world: w, game: g, at: t };
        });
      });
      return best;
    },

    /* ---------- settings ---------- */
    get: function (k) {
      var id = activeId(); ensure(id);
      var v = state.settings[id][k];
      return typeof v === "undefined" ? DEFAULT_SETTINGS[k] : v;
    },
    set: function (k, v) {
      var id = activeId(); ensure(id);
      state.settings[id][k] = v; save();
    },

    /* every stamp this player has: trail stops (here) plus Learn the Faith
       stops (kept by the lesson app under lw-creedpath-v1). The Passport,
       the name menu, and anything else that says "N stamps" use this. */
    allStampCount: function (playerId) {
      var id = playerId || activeId(), n = 0;
      var rec = state.progress[id] || {};
      Object.keys(rec).forEach(function (w) { if (Object.keys(rec[w]).length) n++; });
      try {
        var comp = JSON.parse(localStorage.getItem("lw-creedpath-v1") || "{}") || {};
        var pg = (((comp.people || {})[id]) || {}).prog || {};
        Object.keys(pg).forEach(function (book) { var b = pg[book] || {}; Object.keys(b).forEach(function (k) { if (b[k] && b[k].stamped) n++; }); });
      } catch (e) {}
      return n;
    },

    /* ---------- practice days ----------
       A plain list of local calendar days this player did something:
       finished a puzzle, a lesson step, a review, or the daily puzzle.
       It is used for "Days you've practiced" and the week ring. It is
       never a streak. Nothing is lost when a day is missed. */
    markPractice: function () {
      var id = activeId(); ensure(id);
      var days = state.settings[id].practiceDays;
      if (!Array.isArray(days)) days = [];
      var today = localDay();
      if (days.indexOf(today) > -1) return false;
      days.push(today);
      if (days.length > 400) days = days.slice(days.length - 400);
      state.settings[id].practiceDays = days;
      save();
      return true;
    },
    practiceDays: function (playerId) {
      var id = playerId || activeId();
      var d = (state.settings[id] || {}).practiceDays;
      return Array.isArray(d) ? d.slice() : [];
    },
    localDay: localDay,

    /* ---------- backup ---------- */
    export: function () { return JSON.stringify(state, null, 2); },
    import: function (text) {
      var s = parse(text, null);
      if (!s || !s.players || !s.version) return false;
      state = s; save(); return true;
    }
  };
})();

/* ============================================================
   LW PRACTICE — the week ring and "days practiced", read-only
   helpers over LW.practiceDays(). Sunday to Saturday, since the
   church week starts on Sunday. The ring simply starts fresh each
   week; there is nothing to lose and nothing to protect.
   ============================================================ */
var LWPractice = (function () {
  function mark() { try { return LW.markPractice(); } catch (e) { return false; } }
  function days() { try { return LW.practiceDays(); } catch (e) { return []; } }
  function week(ref) {
    var now = ref || new Date();
    var today = LW.localDay(now);
    var sunday = today - now.getDay();
    var have = days(), out = [];
    for (var i = 0; i < 7; i++) {
      var d = sunday + i;
      out.push({ day: d, done: have.indexOf(d) > -1, today: d === today, future: d > today });
    }
    return out;
  }
  function total() { return days().length; }
  function thisWeek() { return week().filter(function (x) { return x.done; }).length; }
  var LABELS = ["S", "M", "T", "W", "T", "F", "S"];
  var LABELS_ES = ["D", "L", "M", "X", "J", "V", "S"];
  var NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  /* renders the ring into el. Quiet by design: no numbers shouting, no warnings. */
  function render(el, opts) {
    if (!el) return;
    opts = opts || {};
    var es = opts.es || document.documentElement.lang === "es";
    var w = week(), n = thisWeek(), t = total();
    var labels = es ? LABELS_ES : LABELS;
    var line;
    if (es) line = t === 0 ? "Tu semana empieza cuando tú quieras." : (n === 1 ? "1 día esta semana" : n + " días esta semana") + " · " + t + " en total";
    else line = t === 0 ? "Your week starts whenever you do." : (n === 1 ? "1 day this week" : n + " days this week") + " · " + t + " in all";
    var html = '<div class="lw-week" role="img" aria-label="' + (es ? "Días practicados esta semana: " : "Days practiced this week: ") + n + '">';
    w.forEach(function (x, i) {
      html += '<span class="lw-week-d' + (x.done ? " wk-done" : "") + (x.today ? " wk-today" : "") + (x.future ? " wk-future" : "") + '" title="' + NAMES[i] + '"><i></i><b>' + labels[i] + '</b></span>';
    });
    html += '</div><p class="lw-week-line">' + line + '</p>';
    el.innerHTML = html;
  }
  return { mark: mark, week: week, total: total, thisWeek: thisWeek, render: render };
})();
