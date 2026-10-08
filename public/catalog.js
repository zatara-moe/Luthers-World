/* ============================================================
   LUTHER'S WORLD · CATALOG (what the Learn, Play, and Guides hubs show)
   To add something new, add one entry to the right shelf below.
   Nothing else needs to change: the hub page draws itself from
   this list, and the site menu stays at five items.
   Trail stops come from worlds.js, so they are not repeated here.
   ============================================================ */
var LW_CATALOG = {

  learn: [
    { id: "faith", title: "Learn the Faith", sub: "The lessons: short, step-by-step books for confirmation and beyond. Keep a Bible nearby.",
      topics: [["The Creed", "confirmation.html#/creed-path"], ["Ten Commandments", "confirmation.html#/ten-words"], ["Lord's Prayer", "confirmation.html#/teach-us-to-pray"], ["Baptism", "confirmation.html#/washed-and-fed"], ["Communion", "confirmation.html#/washed/4"], ["The Bible", "confirmation.html#/the-big-story"], ["Easter", "confirmation.html#/he-is-risen"], ["Worship", "confirmation.html#/when-we-gather"]],
      groups: [
        { title: "The basics of the faith", items: [
          { id: "creed", title: "The Creed Path", count: "5 stops", line: "What Christians believe, ending with a statement of faith in your own words.", href: "confirmation.html#/creed-path", color: ["#8a4f14", "#fff8ec"] },
          { id: "ten", title: "Ten Words", count: "6 stops", line: "The Ten Commandments: God's gift for living free and loving our neighbors.", href: "confirmation.html#/ten-words", color: ["#33404c", "#eef1f4"] },
          { id: "prayer", title: "Teach Us to Pray", count: "7 stops", line: "The Lord's Prayer, one line at a time, ending with a prayer of your own.", href: "confirmation.html#/teach-us-to-pray", color: ["#6a2a4a", "#fbeef4"] },
          { id: "washed", title: "Washed and Fed", count: "6 stops", line: "Baptism, confession, and the Lord's Supper, including what to expect at the table.", href: "confirmation.html#/washed-and-fed", color: ["#1c4f6d", "#eaf3f9"] }
        ] },
        { title: "The Bible and worship", items: [
          { id: "story", title: "The Big Story", count: "6 stops", line: "The whole Bible as one story, with Jesus at the center.", href: "confirmation.html#/the-big-story", color: ["#274a28", "#eef6ee"] },
          { id: "risen", title: "He Is Risen", count: "6 stops", line: "From Palm Sunday to the empty tomb, and what Easter means for us.", href: "confirmation.html#/he-is-risen", color: ["#664e12", "#fbf6ea"] },
          { id: "worship", title: "When We Gather", count: "6 stops", line: "The shape of Lutheran worship and the seasons of the church year.", href: "confirmation.html#/when-we-gather", color: ["#5c1c2a", "#f4e4e8"] }
        ] },
        { title: "Faith in the world", items: [
          { id: "sent", title: "Called and Sent", count: "6 stops", line: "Faith in everyday life: your calling, your neighbors, God's gifts, and hope.", href: "confirmation.html#/called-and-sent", color: ["#6e3c10", "#f5e3cc"] },
          { id: "church", title: "How the Church Got Here", count: "12 chapters", line: "Two thousand years of the church's story and traditions, one chapter at a time.", href: "confirmation.html#/church-book", color: ["#2e4c74", "#eef3fa"] }
        ] }
      ] },
    { id: "start", title: "New here?", sub: "For anyone new to faith, coming back, or never baptized.",
      items: [
        { title: "Start here", count: "8 short steps", line: "Who God is, who Jesus is, Easter, prayer, and what happens at church. No background needed.", href: "start.html", icon: "compass" },
        { title: "En español", count: "El Camino del Credo y más", line: "The Creed Path, the Start here steps, and Words to Know in Spanish, with the Creed and catechism translated from Luther's German.", href: "es/index.html", icon: "book" }
      ] },
    { id: "ways", title: "Other ways in", sub: "See the whole story at a glance, follow a short themed path, start from how you feel today, or look up a word.",
      items: [
        { title: "The timeline", count: "Drawn to scale", line: "Luther's life, two thousand years of the church, and the Bible's big story. Tap any part to go deeper.", href: "timeline.html", icon: "timeline" },
        { title: "Reading paths", count: "6 themed paths", line: "Who is Jesus? Getting ready for communion. When life is hard. A few stops at a time, across books and the trail.", href: "paths.html", icon: "path" },
        { title: "How are you feeling?", count: "Start where you are", line: "Anxious, lonely, guilty, thankful? Pick a feeling and find lessons, prayers, and stories that speak to it.", href: "feelings.html", icon: "heart" },
        { title: "Words to Know", count: "The glossary", line: "Hallowed, trespasses, Lamb of God, Wartburg: church words, Bible words, and Luther's world, and what they don't mean.", href: "words.html", icon: "info" }
      ] },
    { id: "trail", title: "Luther's Trail", sub: "Extra, for fun: eleven stops through Martin Luther's life, each with a story and puzzles. The puzzles help you practice. The lessons above are where the teaching is.", trail: true },
    { id: "practice", title: "Study and practice", sub: "Short sessions for learning the catechism and Bible words by heart.",
      items: [
        { title: "Study the Catechism", count: "Match, order, sort", line: "Match each part of the Small Catechism to Luther's explanation, put his life in order, and sort Law and Gospel.", href: "study.html", icon: "study" },
        { title: "Memorize", count: "Three ways to practice", line: "The Commandments, the Creed, the Lord's Prayer, and more. Practice with fading words, first letters, or putting the pieces in order.", href: "verse-fade.html", icon: "fade" },
        { title: "Daily practice", count: "A few minutes", line: "A quick round of Bible skills, church words, and verses.", href: "confirmation.html#/practice", icon: "spark" },
        { title: "Today's Four", count: "One puzzle a day", line: "Sort sixteen church words into four groups. A new one every day.", href: "today.html", icon: "four" },
        { title: "Browse by topic", count: "Find a stop", line: "Look up a stop by what you want to learn about.", href: "confirmation.html#/topics", icon: "search" }
      ] }
  ],

  play: [
    { id: "daily", title: "One a day", sub: "A short puzzle, the same for everyone, new every morning.",
      items: [
        { title: "Today's Four", count: "New every day", line: "Sixteen church words, four hidden groups. Sort them in four tries, then see why each group belongs together.", href: "today.html", icon: "four" }
      ] },
    { id: "games", title: "Puzzles", sub: "Free puzzles for every stop on the trail. No clock and no score.",
      items: [
        { title: "Word Search", count: "Three levels", line: "Find hidden words from Luther's life, the catechism, the church year, and Bible stories.", href: "word-search.html", icon: "search" },
        { title: "Crossword", count: "Check and reveal help", line: "Every clue teaches a piece of Luther's story.", href: "crossword.html", icon: "grid" },
        { title: "Memorize", count: "Words fade as you learn", line: "Say a passage again and again as the words fade, until it's yours.", href: "verse-fade.html", icon: "fade" },
        { title: "Story or History?", count: "Myth or fact", line: "Did Luther really hammer the theses to the door? Tap Story or History, then see what historians know.", href: "story-or-history.html", icon: "split" },
        { title: "Timeline Sort", count: "Before or after?", line: "Place each event in the right gap and watch the timeline grow: Luther's life, the church through time, or the Bible's story.", href: "timeline-sort.html", icon: "line" },
        { title: "Who Said It?", count: "Famous quotes", line: "Here I stand. We are beggars. A wild boar in the vineyard. Guess who said it, then see the source.", href: "who-said-it.html", icon: "quote" },
        { title: "Put It in Order", count: "Ten sets", line: "Luther's life, the six parts of the catechism, the Lord's Prayer, the church year, and books of the Bible. Tap the cards in order.", href: "in-order.html", icon: "order" },
        { title: "Answer Board", count: "Solo or teams", line: "Open a door, read the clue, name the answer. Play alone, or as teams with a group.", href: "answer-board.html", icon: "door" },
        { title: "Hidden Words", count: "Solo or teams", line: "Guess letters to reveal church words, the Commandments, and lines from Luther's life. Teams can spin the wheel.", href: "hidden-words.html", icon: "tiles" }
      ] },
    { id: "together", title: "With a group, or at church", sub: "For youth groups, classes, and families. Nothing to set up.",
      items: [
        { title: "Sketch the Word", count: "2 to 4 teams", line: "One draws, the team guesses, and everyone sees what the word means. On the screen or on paper.", href: "sketch.html", icon: "pen" },
        { title: "Sunday Spotter", count: "During worship", line: "Sixteen things to spot in a service. Tap when you see one and learn what it means. Silent, and printable.", href: "sunday-spotter.html", icon: "grid" },
        { title: "Unlock the Wartburg", count: "Escape room", line: "Five locks, five puzzles, one password at the castle gate. On a phone, or printed for a lock-in.", href: "unlock.html", icon: "door" }
      ] }
  ],

  guides: [
    { id: "home", title: "At home", sub: "For families and anyone getting ready for church.",
      items: [
        { title: "For parents", count: "Kitchen Table guides", line: "About ten minutes at the table: a short prayer and three questions for every stop in every book.", href: "parents.html", icon: "home" },
        { title: "Words to Know", count: "The glossary", line: "What hallowed, trespasses, and Lamb of God really mean. Handy before a service.", href: "words.html", icon: "info" },
        { title: "What to Expect at Church", count: "Picture guides", line: "Step by step: a worship service, communion, baptism, confirmation day, and a funeral.", href: "expect.html", icon: "compass" }
      ] },
    { id: "church", title: "At church", sub: "For group leaders, mentors, and teachers.",
      items: [
        { title: "For group leaders", count: "Session plans", line: "What each unit teaches, a plan for class time, and answer keys.", href: "leader.html", icon: "people" },
        { title: "Send a link", count: "Link and QR code", line: "Point your group to one lesson stop, game, or puzzle set. No accounts, nothing to set up.", href: "assign.html", icon: "compass" },
        { title: "Using this with a group", count: "Setup and sharing", line: "Set up a group, share a link, and help learners at every level.", href: "confirmation.html#/kit", icon: "book" },
        { title: "Printable handouts", count: "One page per stop", line: "A word search, key terms, and a memory passage, with an answer key.", href: "printable.html", icon: "print" },
        { title: "Sketch the Word", count: "A group game", line: "Draw-and-guess for a class or youth group. Every word comes with its meaning.", href: "sketch.html", icon: "pen" },
        { title: "Sunday Spotter", count: "Worship bingo", line: "A silent card for the pew, or print two per page for a class.", href: "sunday-spotter.html", icon: "grid" }
      ] },
    { id: "about", title: "About", sub: "",
      items: [
        { title: "About Luther's World", count: "Free, no ads", line: "Why this was made, who it's for, and how your progress stays on your own device.", href: "about.html", icon: "info" }
      ] }
  ]
};

var LW_ICONS = {
  book: "M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7z",
  study: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9",
  fade: "M4 7h16M4 12h11M4 17h6",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
  four: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  pen: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-6M22 21v-1a5 5 0 0 0-4-4.9",
  print: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5",
  door: "M6 21V8a6 6 0 0 1 12 0v13M4 21h16M14.5 14h.01",
  tiles: "M3 7h5v10H3zM9.5 7h5v10h-5zM16 7h5v10h-5z",
  timeline: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  order: "M10 6h10M10 12h10M10 18h10M4 5l1.5-1V8M3.8 14.2a1.4 1.4 0 0 1 2.6.6c0 1-2.6 2-2.6 3.2h2.8",
  line: "M4 12h16M7 8v8M12 6v12M17 9v6",
  quote: "M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6",
  split: "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15M12 18h.01",
  path: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"
};

/* Draws a hub into #hub. Uses the same card styles as the home page trail. */
function lwRenderHub(which) {
  var root = document.getElementById("hub");
  if (!root) return;
  var shelves = LW_CATALOG[which] || [];
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var ico = function (d, stroke) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + stroke + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var card = function (it, soft, deep, iconSvg) {
    return '<a class="lw-stop" href="' + esc(it.href) + '" style="--s-ico:' + soft + '"><div class="lw-stoptop"><span class="lw-stopmotif">' + iconSvg +
      '</span><span class="lw-stoparch">' + esc(it.count || "") + '</span></div><span class="lw-stopname">' + esc(it.title) +
      '</span><span class="lw-stopline">' + esc(it.line) + '</span><div class="lw-stopfoot"><span class="lw-stopchev">&#8250;</span></div></a>';
  };
  var plain = function (it) { return card(it, "var(--site-acc-soft, #f3ecf2)", "", ico(LW_ICONS[it.icon] || LW_ICONS.book, "var(--site-acc, #5b2a54)")); };
  var html = "";
  if (shelves.length > 1) {
    html += '<nav class="hub-jump" aria-label="On this page">' + shelves.map(function (s) {
      return '<a href="#' + s.id + '">' + esc(s.title) + '</a>';
    }).join("") + '</nav>';
  }
  shelves.forEach(function (s) {
    html += '<section class="hub-shelf" id="' + s.id + '"><div class="lw-sec"><div><h2>' + esc(s.title) + '</h2>' +
      (s.sub ? '<span class="lw-secsub">' + esc(s.sub) + '</span>' : '') + '</div></div>';
    if (s.trail && typeof WORLDS !== "undefined") {
      var keys = typeof WKEYS !== "undefined" ? WKEYS : Object.keys(WORLDS);
      html += '<div class="lw-trail">' + keys.map(function (k) {
        var w = WORLDS[k];
        return card({ href: "worlds/" + k + ".html", count: w.archetype, title: w.name, line: w.flavor }, w.accSoft, w.accDeep, w.icon);
      }).join("") + '</div>';
    }
    if (s.topics) html += '<nav class="lw-topics" aria-label="Lesson topics">' + s.topics.map(function (t) { return '<a href="' + esc(t[1]) + '">' + esc(t[0]) + '</a>'; }).join("") + '</nav>';
    if (s.groups) s.groups.forEach(function (g) {
      html += '<h3 class="hub-group">' + esc(g.title) + '</h3><div class="lw-trail">' + g.items.map(function (it) {
        return card(it, it.color[1], it.color[0], ico(LW_ICONS.book, it.color[0]));
      }).join("") + '</div>';
    });
    if (s.items) html += '<div class="lw-trail">' + s.items.map(plain).join("") + '</div>';
    html += '</section>';
  });
  root.innerHTML = html;
}
