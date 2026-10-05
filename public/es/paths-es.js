/* ============================================================
   LUTHER'S WORLD · RUTAS DE LECTURA EN ESPAÑOL
   Loaded after paths-data.js on Spanish pages. Replaces the words a
   player sees (seal, title, line) by path id and keeps everything
   else (steps, colors, icons) from paths-data.js.
   ============================================================ */
(function () {
  if (typeof LW_PATHS === "undefined") return;
  var ES = {
 "who-is-jesus": {
  "seal": "¿Quién es Jesús?",
  "title": "¿Quién es Jesús?",
  "line": "Cinco paradas sobre la persona que está en el centro de todo: quién dijo que era, lo que la gente esperaba, la cruz y la tumba vacía."
 },
 "confirmation": {
  "seal": "Confirmación",
  "title": "Prepárate para la confirmación",
  "line": "Lo más importante en seis paradas: el credo, los mandamientos, la oración, el Bautismo, qué es la confirmación y tu propia declaración de fe."
 },
 "communion": {
  "seal": "Santa Cena",
  "title": "Prepárate para la Santa Cena",
  "line": "Cinco paradas sobre la Santa Cena: el perdón, lo que Jesús nos da, quién está invitado a la mesa y qué pasa en el culto."
 },
 "grace": {
  "seal": "Gracia",
  "title": "El gran descubrimiento de Lutero",
  "line": "Cinco paradas, desde un monje lleno de miedo hasta la buena noticia que encontró: Dios nos hace justos por gracia, por medio de la fe, como un regalo."
 },
 "hard-times": {
  "seal": "Tiempos difíciles",
  "title": "Cuando la vida es difícil",
  "line": "Cinco paradas para los días pesados: pedir ayuda, esperar en la oscuridad, el pan de cada día y la esperanza que nos sostiene."
 },
 "christmas": {
  "seal": "Navidad",
  "title": "Navidad",
  "line": "Cuatro paradas sobre la espera, la promesa, el nacimiento de Jesús y cómo la iglesia vive los tiempos del año."
 }
};
  LW_PATHS.forEach(function (p) { var e = ES[p.id]; if (e) Object.keys(e).forEach(function (f) { p[f] = e[f]; }); });
})();
