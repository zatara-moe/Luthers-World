/* ============================================================
   LUTHER'S WORLD — REVIEW SCHEDULER
   A small spaced-repetition engine, shared by Memorize and Study.

   Why this exists: learning a passage once and never returning to
   it is how people forget it. Spacing the return visits is the
   single best-supported way to make something stick, and it costs
   the player nothing but a nudge on the right day.

   The schedule is a trimmed SM-2. Each item carries an interval in
   days and an ease factor. Recall it comfortably and the interval
   grows; struggle and it resets to a day. Deliberately gentle:
   - Only two answers, "I knew it" or "show me again". No 1-to-5
     self-grading, which older players find fussy and which kids
     answer at random anyway.
   - Nothing is ever "overdue" in red. Items are just due or not.
   - Missing a week is not punished. The schedule picks up where
     it left off.

   State lives in the state core under the "review" pseudo-world,
   so every player on a shared device keeps their own schedule.
   ============================================================ */
var LWReview = (function () {

  var DAY = 86400000;
  var FIRST = [1, 3, 7, 16, 35];   /* early intervals, in days */
  var EASE_MIN = 1.3, EASE_START = 2.5;

  function today() { return Math.floor(Date.now() / DAY); }

  function load() {
    if (typeof LW === "undefined") return {};
    var s = LW.getSave("review", "schedule");
    return (s && s.items) ? s.items : {};
  }
  function persist(items) {
    if (typeof LW === "undefined") return;
    LW.setSave("review", "schedule", { items: items, at: Date.now() });
  }

  var items = load();

  function get(id) {
    return items[id] || null;
  }

  /* Called the first time something is learned. Schedules the first
     review for tomorrow rather than immediately, because reviewing a
     passage you just finished teaches nothing. */
  function start(id, meta) {
    if (items[id]) return items[id];
    items[id] = {
      id: id,
      kind: (meta && meta.kind) || "passage",
      name: (meta && meta.name) || id,
      /* catechism cards carry their answer side and their part, so a
         review can be rendered straight from the schedule */
      answer: (meta && meta.answer) || null,
      part: (meta && meta.part) || null,
      step: 0,
      ease: EASE_START,
      due: today() + FIRST[0],
      learned: today(),
      streak: 0
    };
    persist(items);
    return items[id];
  }

  /* good === true when the player recalled it without help. */
  function grade(id, good) {
    var it = items[id];
    if (!it) return null;
    if (good) {
      it.streak++;
      it.step = Math.min(it.step + 1, 99);
      var days;
      if (it.step < FIRST.length) {
        days = FIRST[it.step];
      } else {
        /* past the fixed early steps, grow by the ease factor */
        days = Math.round((it.lastDays || FIRST[FIRST.length - 1]) * it.ease);
      }
      it.lastDays = days;
      it.ease = Math.min(it.ease + 0.1, 3.2);
      it.due = today() + days;
    } else {
      /* Back to a one-day interval, and slightly easier from here.
         No scolding, no lost streak beyond the reset. */
      it.streak = 0;
      it.step = 0;
      it.lastDays = 1;
      it.ease = Math.max(it.ease - 0.2, EASE_MIN);
      it.due = today() + 1;
    }
    persist(items);
    return it;
  }

  function dueList(kind) {
    var t = today(), out = [];
    Object.keys(items).forEach(function (k) {
      if (items[k].due > t) return;
      if (kind && items[k].kind !== kind) return;
      out.push(items[k]);
    });
    /* longest-waiting first, so nothing sits forgotten at the bottom */
    out.sort(function (a, b) { return a.due - b.due; });
    return out;
  }

  function dueCount(kind) { return dueList(kind).length; }

  function all() {
    return Object.keys(items).map(function (k) { return items[k]; });
  }

  /* Human phrasing for when something comes back around. Plain words,
     no "D+3" or interval jargon. */
  function nextLabel(id) {
    var it = items[id];
    if (!it) return "";
    var d = it.due - today();
    var es = document.documentElement.lang === "es";
    if (d <= 0) return es ? "Lista para repasar" : "Ready to review";
    if (d === 1) return es ? "Vuelve mañana" : "Back tomorrow";
    if (d < 7) return es ? "Vuelve en " + d + " días" : "Back in " + d + " days";
    if (d < 14) return es ? "Vuelve en una semana" : "Back in a week";
    if (d < 60) return es ? "Vuelve en " + Math.round(d / 7) + " semanas" : "Back in " + Math.round(d / 7) + " weeks";
    if (d < 330) return es ? "Vuelve en " + Math.round(d / 30) + " meses" : "Back in " + Math.round(d / 30) + " months";
    return es ? "Aprendida. Vuelve en más o menos un año." : "Learned. Back in about a year.";
  }

  function forget(id) {
    delete items[id];
    persist(items);
  }

  return {
    start: start,
    grade: grade,
    get: get,
    all: all,
    dueList: dueList,
    dueCount: dueCount,
    nextLabel: nextLabel,
    forget: forget,
    reload: function () { items = load(); }
  };
})();
