/* ============================================================
   LUTHER'S WORLD · HOW I LEARN BEST
   Three switches, saved per player with the other settings
   (text size, theme, sound), so they follow each person on a
   shared device:
   - focus:    one thing at a time, extras tucked away, break cards
   - easy:     more space in text, one simple font, Listen buttons
   - together: for a grown-up and a younger learner side by side
   They can be combined. They change how pages look and behave,
   never what the lessons teach. Each page also sets the matching
   class on <html> before it paints (see the inline script at the
   top of every page), so nothing jumps after loading.
   ============================================================ */
var LWModes = (function () {
  var KEYS = ["focus", "easy", "together"];
  var INFO = {
    focus: { t: "Focus", d: "One thing at a time. Extras stay tucked away until you want them, and you get a break card when you finish a stop." },
    easy: { t: "Easy reading", d: "More space between letters, words, and lines, one simple font, and Listen buttons for stories." },
    together: { t: "Read together", d: "For a grown-up and a younger learner side by side: questions to talk about in each lesson, drawing instead of typing, and gentler puzzles." }
  };
  var INFO_ES = {
    focus: { t: "Enfoque", d: "Una cosa a la vez. Lo extra queda guardado hasta que lo quieras, y al terminar cada parada hay una pausa." },
    easy: { t: "Lectura fácil", d: "Más espacio entre letras, palabras y líneas, un solo tipo de letra y botones para escuchar las historias." },
    together: { t: "Leer juntos", d: "Para un adulto y un niño lado a lado: preguntas para conversar en cada lección, dibujar en vez de escribir y rompecabezas más sencillos." }
  };
  function isEs() { return (typeof LW_LANG !== "undefined" && LW_LANG === "es") || document.documentElement.lang === "es"; }
  if (isEs()) INFO = INFO_ES;
  function hasLW() { return typeof LW !== "undefined" && LW.get; }
  function on(k) { try { return hasLW() && !!LW.get(k); } catch (e) { return false; } }
  function apply() {
    var d = document.documentElement;
    KEYS.forEach(function (k) { d.classList.toggle("lw-" + k, on(k)); });
  }
  function set(k, v) {
    if (!hasLW()) return;
    LW.set(k, !!v);
    apply();
    try { document.dispatchEvent(new CustomEvent("lw-modes", { detail: { key: k, on: !!v } })); } catch (e) {}
  }
  if (hasLW()) apply();
  return { KEYS: KEYS, INFO: INFO, on: on, set: set, apply: apply, es: isEs };
})();
