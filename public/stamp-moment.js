/* ============================================================
   STAMP MOMENT — the same stamp, Passport link, and "Show a friend"
   used across Luther's World, shown when a puzzle adds a stamp.
   ============================================================ */
(function () {
  var css = ".lw-moment{display:flex;flex-direction:column;align-items:center;gap:12px;margin:14px 0 6px}" +
    ".lw-moment .seal{position:relative;width:132px;height:132px;transform:rotate(-7deg);animation:lwmPress .5s cubic-bezier(.2,1.2,.4,1) both}" +
    ".lw-moment .seal svg.r{position:absolute;inset:0;width:100%;height:100%}" +
    ".lw-moment .seal .ic{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px}" +
    ".lw-moment .seal .ic svg{width:44px;height:44px}" +
    ".lw-moment .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}" +
    ".lw-moment-week{margin-top:6px}" +
    "@keyframes lwmPress{0%{transform:scale(1.6) rotate(-7deg);opacity:0}60%{transform:scale(.95) rotate(-7deg);opacity:1}100%{transform:scale(1) rotate(-7deg)}}" +
    "@media (prefers-reduced-motion: reduce){.lw-moment .seal{animation:none}}";
  function style() { if (document.getElementById("lwMomentCss")) return; var s = document.createElement("style"); s.id = "lwMomentCss"; s.textContent = css; document.head.appendChild(s); }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  window.LWStampMoment = function (key) {
    if (typeof WORLDS === "undefined" || typeof LW === "undefined") return;
    var w = WORLDS[key], done = document.getElementById("done");
    if (!w || !done || !LW.earned(key)) return;
    style();
    var old = document.getElementById("lwMoment"); if (old) old.remove();
    var slug = key === "churchyear" ? "church-year" : key;
    var top = w.name.toUpperCase(), fs = top.length <= 12 ? 11 : Math.max(7.5, Math.floor(11 * 12 / top.length));
    /* the lower arc is short; long subtitles shrink and tighten so they never get clipped */
    var sub = (w.archetype || "").toUpperCase(), subFs = sub.length <= 14 ? 7.5 : Math.max(5.2, +(7.5 * 14 / sub.length).toFixed(1)), subLs = sub.length <= 14 ? 1.2 : 0.4;
    var box = document.createElement("div"); box.id = "lwMoment"; box.className = "lw-moment";
    box.innerHTML = '<div class="seal" aria-hidden="true"><svg class="r" viewBox="0 0 120 120"><defs><path id="lwmA" d="M 18 60 A 42 42 0 0 1 102 60"/><path id="lwmB" d="M 23 60 A 37 37 0 0 0 97 60"/></defs>' +
      '<circle cx="60" cy="60" r="56" fill="' + w.accSoft + '" stroke="' + w.acc + '" stroke-width="3"/><circle cx="60" cy="60" r="49" fill="none" stroke="' + w.acc + '" stroke-width="1" stroke-dasharray="2 3"/>' +
      '<text font-family="Atkinson Hyperlegible,sans-serif" font-size="' + fs + '" font-weight="700" letter-spacing="1.5" fill="' + w.acc + '"><textPath href="#lwmA" startOffset="50%" text-anchor="middle">' + esc(top) + '</textPath></text>' +
      '<text font-family="Atkinson Hyperlegible,sans-serif" font-size="' + subFs + '" font-weight="700" letter-spacing="' + subLs + '" fill="' + w.acc + '"><textPath href="#lwmB" startOffset="50%" text-anchor="middle">' + esc(sub) + '</textPath></text></svg>' +
      '<span class="ic">' + (w.icon || "") + '</span></div>' +
      '<div class="acts"><a class="btn-secondary" href="' + (document.documentElement.lang === "es" ? "../passport.html" : "passport.html") + '">' + (document.documentElement.lang === "es" ? "Ver tu pasaporte" : "See your Passport") + '</a><button class="btn-secondary" type="button" id="lwmShare">' + (document.documentElement.lang === "es" ? "Muéstraselo a alguien" : "Show a friend") + '</button></div>';
    var total = Object.keys(WORLDS).length, have = Object.keys(WORLDS).filter(function (k) { return LW.earned(k); }).length;
    if (have === total) box.insertAdjacentHTML("beforeend", '<div style="background:#faf3e2;border:1.5px solid #c99a2e;border-radius:14px;padding:14px 16px;text-align:center;max-width:340px"><strong style="display:block;font-size:1.05rem;margin-bottom:4px">You finished Luther\'s Trail.</strong><span style="font-size:.92rem">All eleven stops, stamped.</span><div style="margin-top:10px"><a class="btn-secondary" href="certificate.html?book=trail">Get your certificate</a></div></div>');
    if (typeof LWPractice !== "undefined") { var wk = document.createElement("div"); wk.className = "lw-moment-week"; box.appendChild(wk); LWPractice.render(wk); }
    var acts = done.querySelector(".done-actions"); done.insertBefore(box, acts || null);
    document.getElementById("lwmShare").onclick = function () {
      var esp = document.documentElement.lang === "es";
      var url = "https://luthersworld.com/stamp/" + slug, data = { title: (esp ? "Sello: " : "Stamped: ") + w.name, text: esp ? "Conseguí el sello de " + w.name + " en Luther's World." : "I collected the " + w.name + " stamp on Luther's World.", url: url };
      var b = this;
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(data.text + " " + url).then(function () { b.textContent = esp ? "Enlace copiado" : "Link copied"; setTimeout(function () { b.textContent = esp ? "Muéstraselo a alguien" : "Show a friend"; }, 2000); });
      else window.open(url, "_blank");
    };
  };
})();
