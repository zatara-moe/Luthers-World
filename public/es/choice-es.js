/* LUTHER'S WORLD · LA DECISIÓN DE LUTERO (escenas en español). Same structure as choice-data.js. */
var LW_CHOICES = {
 "erfurt": {
  "scene": "Eres Martín, tienes 21 años y estudias derecho. Estás boca abajo en el lodo, a las afueras de Stotternheim. Un rayo acaba de caer a tu lado, y gritaste una promesa: hacerte monje. Dos semanas después estás parado frente a la puerta del monasterio. Tu padre está furioso. Tus amigos te hicieron una cena de despedida, medio seguros de que era broma.",
  "opts": [
   {
    "t": "Cumplir el voto y entrar",
    "did": true,
    "r": "Cruzas la puerta. Los años adentro no son tranquilos: ayunos, confesiones largas y un miedo que nunca te deja, el miedo de que Dios esté enojado contigo. Las preguntas que empiezan aquí un día van a cambiar la iglesia."
   },
   {
    "t": "Pedirle a un sacerdote que te libere de un voto hecho con terror",
    "r": "Había gente que lo hacía, y la iglesia lo permitía. Volverías al derecho y probablemente trabajarías en Mansfeld, cerca de las minas de tu padre. Nadie sabe cómo habría sido la Reforma sin ti, solo que habría sido la historia de otra persona. Lo que sí sabemos: Lutero no creía tener derecho a romper una promesa hecha a Dios."
   },
   {
    "t": "Terminar la carrera primero y luego decidir",
    "r": "Sensato. Pero no es lo que hace un joven de 21 años aterrado. Aquí ya aparece el patrón de Lutero para el resto de su vida: decidir y luego vivir con la decisión. Años después dijo que el voto fue un error, pero que el monasterio fue un regalo de todos modos, por lo que aprendió allí."
   }
  ],
  "did": "Entró al monasterio agustino de Erfurt el 17 de julio de 1505 y cumplió el voto.",
  "cost": "La bendición de su padre, por años. Una carrera de abogado. Y una década de miedo sobre si Dios estaba contento con él, y ese es el miedo al que toda la obra de su vida iba a dar respuesta.",
  "link": {
   "t": "Jugar ¿Cuento o historia? para Erfurt",
   "h": "../cuento-o-historia.html?stop=erfurt"
  }
 },
 "worms": {
  "scene": "Eres Martín. Es abril de 1521 y estás de pie en un salón ante el emperador de media Europa. Tus libros están apilados sobre una mesa. La pregunta es sencilla: ¿te retractas de ellos? Ayer pediste una noche para pensarlo. Ya amaneció.",
  "opts": [
   {
    "t": "Negarte, a menos que las Escrituras o una razón clara demuestren que estás equivocado",
    "did": true,
    "r": "Lo dices en alemán, y luego otra vez en latín. Después viene el edicto del emperador: eres un proscrito, y cualquiera puede matarte sin castigo. Sales de la ciudad con una promesa de paso seguro que puede cumplirse o no."
   },
   {
    "t": "Retractarte de todo y seguir trabajando en silencio desde adentro",
    "r": "Otros eligieron esto e hicieron un bien real dentro de la iglesia. Lutero creía que lo único que estaba en juego, que la gracia de Dios es un regalo y no está a la venta, no se podía desdecir sin mentir. También sabía que Jan Hus no se había retractado de nada y que lo habían quemado cien años antes, después de una promesa de paso seguro."
   },
   {
    "t": "Retractarte de los libros duros y quedarte con los que enseñan",
    "r": "Los hombres del emperador ofrecieron algo así. Lutero separó sus libros en tres clases y dijo que hasta sus enemigos estaban de acuerdo con la primera clase. Con el resto no quiso quedarse a medio camino. El debate de ese día nunca fue de verdad sobre el tono."
   }
  ],
  "did": "El 18 de abril de 1521 dijo que no podía retractarse de sus escritos a menos que le mostraran con las Escrituras o con una razón clara que estaba equivocado, porque su conciencia estaba atada a la palabra de Dios. La mayoría de los registros coinciden en que terminó así: “Que Dios me ayude. Amén”.",
  "cost": "Su seguridad, su hogar y su situación legal. El Edicto de Worms lo hizo un proscrito por el resto de su vida. Nunca más salió de Sajonia sin correr peligro.",
  "link": {
   "t": "Jugar ¿Cuento o historia? para Worms",
   "h": "../cuento-o-historia.html?stop=worms"
  }
 },
 "wartburg": {
  "scene": "Eres Martín, escondido en un castillo bajo un nombre falso. Eres un proscrito. Tienes un Nuevo Testamento en griego, tinta y un cuarto que nadie visita. Allá en Wittenberg tus amigos están cambiando todo a la vez, y algunas cosas las hacen mal. Las cartas dicen que la ciudad está a punto de estallar en un motín. Podrías quedarte escondido y a salvo, o regresar.",
  "opts": [
   {
    "t": "Quedarte y traducir",
    "did": true,
    "r": "En unas once semanas pasas el Nuevo Testamento del griego a un alemán que un campesino puede leer. Se imprime en septiembre de 1522 y se agota en semanas. Mientras tanto estás solo, muchas veces enfermo, y lees noticias de Wittenberg sobre las que no puedes hacer nada."
   },
   {
    "t": "Regresar ya a Wittenberg, en contra del consejo de tu príncipe",
    "did": true,
    "r": "Esto también lo haces, en marzo de 1522. Vuelves a una ciudad en caos y predicas ocho sermones en ocho días. Le pides a la gente que vaya más despacio y que ame a su prójimo más que a sus reformas. Tu príncipe no puede protegerte si te ven. Vas de todos modos."
   },
   {
    "t": "Huir a algún lugar donde el emperador no pueda alcanzarte",
    "r": "Sensato, y muchos reformadores lo hicieron. Lutero creía que el trabajo estaba en Wittenberg y que la Biblia en alemán era para los alemanes. Probablemente habría estado más seguro, y quizás el Nuevo Testamento habría tenido que esperar. Lo que sabemos es que, al parecer, nunca se le pasó por la mente irse."
   }
  ],
  "did": "Las dos primeras. Tradujo el Nuevo Testamento en el invierno de 1521 a 1522, y luego regresó a Wittenberg en marzo de 1522 para calmar la ciudad.",
  "cost": "Diez meses escondido, mala salud y un regreso que volvió a poner su vida en riesgo. Dos veces en un mismo año eligió la ciudad por encima de su propia seguridad.",
  "link": {
   "t": "Jugar ¿Cuento o historia? para Wartburg",
   "h": "../cuento-o-historia.html?stop=wartburg"
  }
 }
};
