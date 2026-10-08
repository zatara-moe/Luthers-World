/* ============================================================
   LUTHER'S WORLD · SERVICE WORKER (works offline)
   Church basements, camps, and buses have bad signal. Once someone
   has opened the site, this keeps every page, puzzle, and lesson
   working without one.

   How it behaves:
   - On install, it saves the site's pages, scripts, and styles.
   - Pages (navigations): network first, so a new release shows up
     at once; the saved copy only when the network fails.
   - Scripts, styles, images, data: saved copy first, refreshed in
     the background. Every release changes ?v= on every file, so a
     new version is fetched fresh and the old cache is dropped.
   - Nothing from other sites (fonts, QR library) is cached here.
   - Progress is in localStorage, not here, so clearing this cache
     never touches anyone's Passport.
   VERSION must match the asset version in the pages.
   ============================================================ */
var VERSION = "2026100865";
var CACHE = "lw-" + VERSION;
var PRECACHE = ["/styles.css", "/shell.css", "/buttons.css", "/luther-rose.png", "/favicon.svg", "/manifest.json", "/answer-board-data.js", "/words.html", "/es/palabras.html", "/bottom-nav.js", "/catalog.js", "/choice-data.js", "/choice.js", "/engine.js", "/gloss-tap.js", "/glossary-data.js", "/insights.js", "/lang.js", "/learn-modes.js", "/lesson-insights.js", "/mastery.js", "/memorize-data.js", "/paths-data.js", "/review.js", "/share-card.js", "/shell.js", "/site-nav.js", "/sketch-data.js", "/sketch.js", "/spotter-data.js", "/spotter.js", "/stamp-moment.js", "/state.js", "/today-data.js", "/today.js", "/verse-fade.js", "/worlds.js", "/about.html", "/answer-board.html", "/assign.html", "/certificate.html", "/confirmation.html", "/books.js", "/crossword.html", "/expect.html", "/feelings.html", "/guides.html", "/hidden-words.html", "/in-order.html", "/index.html", "/leader.html", "/learn.html", "/parents.html", "/passport.html", "/paths.html", "/play.html", "/printable.html", "/sketch.html", "/start.html", "/story-or-history.html", "/who-said-it.html", "/who-said-it.js", "/timeline-sort.html", "/timeline-sort.js", "/timeline-sort-data.js", "/study.html", "/study.js", "/study-parts.js", "/sunday-spotter.html", "/timeline.html", "/today.html", "/unlock.html", "/verse-fade.html", "/word-search.html", "/worlds/augsburg.html", "/worlds/catechism.html", "/worlds/churchyear.html", "/worlds/coburg.html", "/worlds/eisleben.html", "/worlds/erfurt.html", "/worlds/katharina.html", "/worlds/scripture.html", "/worlds/wartburg.html", "/worlds/wittenberg.html", "/worlds/worms.html", "/es/books-es.js", "/es/dibuja.html", "/es/domingo.html", "/es/empieza.html", "/es/glossary-es.js", "/es/hoy.html", "/es/pasaporte.html", "/es/envia.html", "/es/paths-es.js", "/es/abre-el-wartburg.html", "/es/linea-del-tiempo.html", "/es/palabras-escondidas.html", "/es/tablero.html", "/es/answer-board-es.js", "/es/estudiar.html", "/es/sopa-de-letras.html", "/es/crucigrama.html", "/es/worlds-es.js", "/es/camino/eisleben.html", "/es/camino/erfurt.html", "/es/camino/wittenberg.html", "/es/camino/worms.html", "/es/camino/wartburg.html", "/es/camino/katharina.html", "/es/camino/coburg.html", "/es/camino/augsburg.html", "/es/camino/catechism.html", "/es/camino/churchyear.html", "/es/camino/scripture.html", "/es/choice-es.js", "/es/cuento-o-historia.html", "/es/en-orden.html", "/es/quien-lo-dijo.html", "/es/antes-o-despues.html", "/es/timeline-sort-es.js", "/story-or-history.js", "/in-order.js", "/es/index.html", "/es/sketch-es.js", "/es/spotter-es.js", "/es/today-es.js", "/es/ui-es.js", "/es/que-esperar.html", "/es/guias.html", "/es/familias.html", "/es/lideres.html", "/es/imprimibles.html", "/es/acerca.html", "/es/certificado.html", "/es/rutas.html", "/es/memorizar.html", "/es/memorize-es.js", "/es/memorize-ui-es.js", "/es/study-parts-es.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    /* add one by one so a single missing file does not stop the install */
    return Promise.all(PRECACHE.map(function (u) { return c.add(u + (/\.(js|css)$/.test(u) ? "?v=" + VERSION : "")).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("lw-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function offlinePage() {
  return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | Luther\'s World</title><style>body{font-family:Atkinson Hyperlegible,system-ui,sans-serif;background:#faf8f5;color:#241a22;margin:0;padding:40px 20px;text-align:center}h1{font-size:1.4rem}p{color:#4c3f49;line-height:1.6;max-width:40ch;margin:10px auto}a{color:#5b2a54;font-weight:700}</style></head><body><h1>No signal right now</h1><p>This page has not been opened on this device yet, so it is not saved for offline use. Pages you have opened before still work.</p><p><a href="/">Go to the home page</a></p></body></html>', { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           /* fonts, QR library: leave alone */
  if (url.pathname.indexOf("/_vercel/") === 0) return;
  if (req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") > -1) {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        /* clean URLs: /today is /today.html in the cache */
        var alt = url.pathname.replace(/\/$/, "") + ".html";
        return caches.match(alt).then(function (h2) { return h2 || (url.pathname === "/" ? caches.match("/index.html") : null); }).then(function (h3) { return h3 || offlinePage(); });
      });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () { return hit || caches.match(req, { ignoreSearch: true }); });
    return hit || net;
  }));
});
