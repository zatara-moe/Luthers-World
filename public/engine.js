/* ============================================================
   FABLEPIXELS — SHARED ENGINE HELPERS
   RNG, particle effects, pixel brand mark. Used by all games.
   ============================================================ */
function mulberry32(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
function reducedMotion(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}

/* pixel brand mark — a calm two-tone grid, not a rainbow */
var PIXEL_COLORS=["#5B2A54","#C99A2E","#5B2A54","#C99A2E","#5B2A54","#C99A2E","#5B2A54","#C99A2E","#5B2A54"];
function buildPixelBrand(el){
  if(!el)return;el.innerHTML="";
  for(var i=0;i<9;i++){var s=document.createElement("span");s.style.background=PIXEL_COLORS[i];el.appendChild(s)}
}

/* confetti + sparkle particle system (canvas, no deps) */
function ParticleField(canvas){
  var ctx=canvas.getContext("2d"),parts=[],raf=null;
  function size(){var wrap=canvas.parentElement,r=wrap.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);
    canvas.width=r.width*d;canvas.height=r.height*d;canvas.style.width=r.width+"px";canvas.style.height=r.height+"px";ctx.setTransform(d,0,0,d,0,0);return r}
  function tick(){ctx.clearRect(0,0,canvas.width,canvas.height);parts=parts.filter(function(p){return p.life>0});
    for(var i=0;i<parts.length;i++){var p=parts[i];p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.life-=p.decay;
      ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,p.life));ctx.translate(p.x,p.y);ctx.fillStyle=p.color;
      ctx.beginPath();ctx.arc(0,0,p.size,0,6.3);ctx.fill();ctx.restore()}
    if(parts.length)raf=requestAnimationFrame(tick);else{raf=null;ctx.clearRect(0,0,canvas.width,canvas.height)}}
  return{
    confetti:function(colors){if(reducedMotion())return;var r=size();for(var i=0;i<40;i++)parts.push({x:Math.random()*r.width,y:-10-Math.random()*40,vx:(Math.random()-.5)*.6,vy:1+Math.random()*1.4,g:.016,size:2.5+Math.random()*3,color:colors[i%colors.length],life:1,decay:.005+Math.random()*.004});if(!raf)tick()},
    sparkle:function(x,y,colors){if(reducedMotion())return;size();for(var i=0;i<5;i++)parts.push({x:x,y:y,vx:(Math.random()-.5)*1.2,vy:-.4-Math.random()*1,g:.01,size:2+Math.random()*2,color:colors[Math.floor(Math.random()*colors.length)],life:1,decay:.025+Math.random()*.01});if(!raf)tick()},
    clear:function(){parts=[];if(raf){cancelAnimationFrame(raf);raf=null}canvas.width=canvas.width}
  };
}

/* ============================================================
   SOUND — a few short, plain tones for finding a word and
   finishing a puzzle. No sound files, just a couple of oscillator
   beeps, so the site stays a single set of small text files.
   Off by default is not the goal here; a mute toggle is, since
   some players are in a quiet room, a car, or a library.
   ============================================================ */
function fpSoundOn(){if(typeof LW==="undefined")return true;return !!LW.get("sound")}
function fpSoundToggle(){if(typeof LW==="undefined")return true;var on=!LW.get("sound");LW.set("sound",on);return on}
var _fpAudioCtx=null;
function _fpAudio(){
  if(!fpSoundOn())return null;
  if(!_fpAudioCtx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;_fpAudioCtx=new AC()}
  if(_fpAudioCtx.state==="suspended")_fpAudioCtx.resume();
  return _fpAudioCtx;
}
function _fpTone(freq,startAt,dur,gainPeak){
  var ctx=_fpAudio();if(!ctx)return;
  var osc=ctx.createOscillator(),g=ctx.createGain();
  osc.type="sine";osc.frequency.value=freq;
  var t0=ctx.currentTime+startAt;
  g.gain.setValueAtTime(0,t0);
  g.gain.linearRampToValueAtTime(gainPeak,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  osc.connect(g);g.connect(ctx.destination);
  osc.start(t0);osc.stop(t0+dur+0.02);
}
/* a short rising note for finding a word or filling a clue correctly */
function fpSoundFound(){_fpTone(660,0,0.14,0.09)}
/* a small two-note phrase for finishing a whole puzzle */
function fpSoundDone(){_fpTone(523,0,0.16,0.09);_fpTone(784,0.13,0.22,0.1)}
/* a low, brief note for a wrong guess, kept gentle rather than buzzy */
function fpSoundOops(){_fpTone(220,0,0.12,0.06)}

/* daily helpers */
function dailyNumber(){return Math.floor(Date.now()/86400000)}
function todayLabel(){var d=new Date(),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return m[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()}

/* ============================================================
   PASSPORT + SOUND — now thin wrappers over the state core
   These names are kept because the game pages still call them.
   All they do is forward to LW, so there is exactly one store
   and one place progress is written.
   ============================================================ */
function fpStamp(world, game) {
  if (typeof LW === "undefined") return false;
  /* true only the first time, so a game can say "Stamp added!" once and stay quiet on replays */
  var fresh = LW.stamp(world, game);
  if (typeof LWPractice !== "undefined") LWPractice.mark();
  return fresh;
}

/* ============================================================
   GAME PREFS + SAVES — per player, inside the one store.
   Word Search and Crossword used to write their own global keys
   (fp_ws, fpxw). Those saves belonged to everyone on the device
   at once, never showed up in the Passport backup, and the home
   page could not see them. Now a game keeps its small preferences
   (difficulty, text size, puzzle counters) under LW settings and
   its half-finished board under LW saves, with an "at" time so
   "Pick up where you left off" can find it.
   ============================================================ */
function fpPrefs(game, fallback) {
  if (typeof LW === "undefined") return fallback || {};
  var p = LW.get("prefs_" + game);
  return (p && typeof p === "object") ? p : (fallback || {});
}
function fpSetPrefs(game, prefs) {
  if (typeof LW === "undefined") return;
  LW.set("prefs_" + game, prefs);
}
/* one-time pickup of an old global key: returns the parsed value once, then removes it */
function fpTakeLegacy(key) {
  try {
    var raw = localStorage.getItem(key);
    if (!raw) return null;
    var v = JSON.parse(raw);
    localStorage.removeItem(key);
    return v;
  } catch (e) { return null; }
}
function fpEarned(world) {
  if (typeof LW === "undefined") return false;
  return LW.earned(world);
}
function fpPassport() {
  if (typeof LW === "undefined") return {};
  return LW.raw().progress[LW.activeId()] || {};
}
function fpActiveRider() {
  if (typeof LW === "undefined") return 0;
  return LW.activeId();
}

/* ============================================================
   LEVEL — one Gentle / Classic / Challenge switch for every game,
   saved per player and per game (prefs_<game>.level). Word Search
   had this first; this makes the same three words mean the same
   kind of thing everywhere:
     gentle     more help on screen, smaller steps
     classic    the game as designed
     challenge  recall first, help hidden until asked for
   fpLevel(game) reads it; fpLevelSeg(el, game, onChange, labels)
   draws the switch into el.
   ============================================================ */
var FP_LEVELS = ["gentle", "classic", "challenge"];
function fpLevel(game) {
  var p = fpPrefs(game, {});
  if (p.level && FP_LEVELS.indexOf(p.level) > -1) return p.level;
  /* Read together starts gentle unless this player picked a level */
  try { if (typeof LWModes !== "undefined" && LWModes.on("together")) return "gentle"; } catch (e) {}
  return "classic";
}
function fpSetLevel(game, level) {
  var p = fpPrefs(game, {}); p.level = level; fpSetPrefs(game, p);
}
function fpLevelSeg(el, game, onChange, labels) {
  if (!el) return;
  labels = labels || {};
  var html = '<div class="diff-row fp-level"><span class="dl">Level</span><div class="seg" role="group" aria-label="Level">';
  FP_LEVELS.forEach(function (l) {
    html += '<button type="button" class="sb" data-level="' + l + '">' + (l.charAt(0).toUpperCase() + l.slice(1)) + '</button>';
  });
  html += '</div></div><p class="diff-age fp-level-note"></p>';
  el.innerHTML = html;
  function paint() {
    var cur = fpLevel(game);
    el.querySelectorAll("[data-level]").forEach(function (b) { var on = b.dataset.level === cur; b.classList.toggle("active", on); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    var n = el.querySelector(".fp-level-note"); if (n) n.textContent = labels[cur] || "";
  }
  el.addEventListener("click", function (e) {
    var b = e.target.closest("[data-level]"); if (!b) return;
    fpSetLevel(game, b.dataset.level); paint();
    if (onChange) onChange(b.dataset.level);
  });
  paint();
}

/* ============================================================
   WINNER — the headline a team game ends on. Returns
   { html, text } for names[] and scores[]: "Sheep win!", or
   "It's a tie!" with the tied teams named. Colors come from the
   team dots the game already uses.
   ============================================================ */
function fpWinner(names, scores, colors, es) {
  if (!names || names.length < 2) return null;
  var top = Math.max.apply(null, scores), who = [];
  scores.forEach(function (s, i) { if (s === top) who.push(i); });
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var text, color = colors && who.length === 1 ? colors[who[0]] : "var(--gold-deep)";
  if (who.length === 1) text = es ? "¡Gana " + names[who[0]] + "!" : names[who[0]] + " wins!";
  else text = es ? "¡Empate!" : "It's a tie!";
  var line = names.map(function (n, i) { return '<span style="white-space:nowrap"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + (colors ? colors[i] : "var(--ink3)") + ';margin-right:5px"></i>' + esc(n) + " " + scores[i] + "</span>"; }).join(" &nbsp; ");
  return { text: text, html: '<div class="fp-winner"><p class="fp-winner-h" style="color:' + color + '">' + esc(text) + '</p><p class="fp-winner-s">' + line + '</p></div>' };
}
