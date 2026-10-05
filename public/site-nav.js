/* ============================================================
   LUTHER'S WORLD · SITE MENU (one source for every page)
   The desktop top row, the phone bottom bar, and the menus inside
   Learn the Faith all read this list, so they can never drift.

   Rule for growth: menu items are categories, never single pages.
   A new book, game, or guide becomes a card on its hub page
   (learn.html, play.html, guides.html via catalog.js), not a new
   item here. Keep this list at five.
   ============================================================ */
var LW_NAV = [
  { id: "home", label: "Home", href: "index.html",
    icon: "M3 11l9-8 9 8M5 10v10h14V10",
    match: /(^|\/)(index(\.html)?)?$/ },
  { id: "learn", label: "Learn", href: "learn.html",
    icon: "M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-7a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h7z",
    match: /(^|\/)(learn|start|study|estudiar|verse-fade|memorizar|confirmation|words|empieza|palabras|timeline|linea-del-tiempo|feelings|paths|rutas)(\.html)?$|\/(worlds|learn|aprende|camino)\// },
  { id: "play", label: "Play", href: "play.html",
    icon: "M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a5 5 0 0 1 5 5v1a5 5 0 0 1-9 3h-2a5 5 0 0 1-9-3v-1a5 5 0 0 1 5-5z",
    match: /(^|\/)(play|today|hoy|dibuja|domingo|sketch|sunday-spotter|unlock|word-search|crossword|answer-board|hidden-words|story-or-history|who-said-it|timeline-sort|in-order|cuento-o-historia|en-orden|quien-lo-dijo|antes-o-despues|sopa-de-letras|crucigrama|palabras-escondidas|tablero|abre-el-wartburg)(\.html)?$/ },
  { id: "passport", label: "Passport", href: "passport.html",
    icon: "M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM8.5 13.5L7 21l5-3 5 3-1.5-7.5",
    match: /(^|\/)(passport|pasaporte|certificate|certificado)(\.html)?$/ },
  { id: "guides", label: "Guides", href: "guides.html",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
    match: /(^|\/)(guides|parents|leader|assign|envia|expect|about|printable|guias|familias|lideres|imprimibles|acerca|que-esperar)(\.html)?$/ }
];

/* Which menu item is "you are here" for a given path. */
function lwNavCurrent(path) {
  path = path || location.pathname;
  for (var i = 0; i < LW_NAV.length; i++) if (LW_NAV[i].match.test(path)) return LW_NAV[i].id;
  return "";
}

/* Spanish: same five items, Spanish names. Pages that exist in Spanish
   open in Spanish; the rest open in English. */
if (typeof LW_LANG !== "undefined" && LW_LANG === "es") {
  var LW_NAV_ES = { home: ["Inicio", "es/index.html"], learn: ["Aprender", "confirmation.html?lang=es#/"],
    play: ["Jugar", "es/index.html#jugar"], passport: ["Pasaporte", "es/pasaporte.html"], guides: ["Guías", "es/guias.html"] };
  LW_NAV.forEach(function (x) { var e = LW_NAV_ES[x.id]; if (e) { x.label = e[0]; x.href = e[1]; } });
}
