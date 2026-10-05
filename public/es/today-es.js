/* ============================================================
   LUTHER'S WORLD · LAS CUATRO DE HOY (banco de palabras en español)
   Mismo orden y mismos niveles que today-data.js, para que el
   rompecabezas de un día sea el mismo en los dos idiomas. Reglas de
   voz: tú, nivel de octavo grado, español neutro, "el Señor" para el
   nombre de Dios, sin rayas largas. Las palabras repetidas entre
   grupos son a propósito (Pan, Juan, Paz).
   ============================================================ */
var LW_TODAY_BANK = [
  /* ---------- nivel 1 ---------- */
  { c: "Los cuatro Evangelios", f: "bible-books", t: 1, w: ["Mateo", "Marcos", "Lucas", "Juan"], x: "Los cuatro libros que cuentan la historia de Jesús. Cada uno la cuenta un poco distinto.", h: "../worlds/scripture.html" },
  { c: "Tiempos del año de la iglesia", f: "year", t: 1, w: ["Adviento", "Cuaresma", "Pascua", "Pentecostés"], x: "La iglesia cuenta toda la historia de Jesús cada año, tiempo por tiempo.", h: "../worlds/churchyear.html" },
  { c: "Colores que ves en la iglesia", f: "colors", t: 1, w: ["Azul", "Morado", "Blanco", "Verde"], x: "Azul en Adviento, morado en Cuaresma, blanco en Navidad y Pascua, verde en los tiempos de crecimiento.", h: "../learn/seasons-and-colors" },
  { c: "Paradas del Camino de Lutero", f: "places", t: 1, w: ["Eisleben", "Erfurt", "Wittenberg", "Worms"], x: "Donde nació, donde lo alcanzó la tormenta, donde enseñó y donde se presentó ante el emperador.", h: "../index.html" },
  { c: "Días de la Semana Santa", f: "holyweek", t: 1, w: ["Domingo de Ramos", "Jueves Santo", "Viernes Santo", "Sábado Santo"], x: "La semana que lleva a la Pascua: la entrada, la cena, la cruz y la espera.", h: "../learn/hosanna" },
  { c: "La historia de Navidad", f: "christmas", t: 1, w: ["Belén", "Pastores", "Pesebre", "Ángeles"], x: "Lucas cuenta de un pueblo, un comedero de animales, un cielo lleno de ángeles y unos pastores que corrieron a ver.", h: "../learn/christmas" },
  { c: "La historia de Noé", f: "ot-story", t: 1, w: ["Arca", "Diluvio", "Paloma", "Arcoíris"], x: "Génesis 6 al 9. El arcoíris es la señal de la promesa de Dios al final.", h: "../worlds/scripture.html" },
  { c: "En el Éxodo", f: "ot-story", t: 1, w: ["Moisés", "Faraón", "Plagas", "Maná"], x: "Dios saca a su pueblo de Egipto y lo alimenta en el desierto.", h: "../learn/rescued-and-led" },
  { c: "Libros de la Biblia", f: "bible-books", t: 1, w: ["Génesis", "Éxodo", "Salmos", "Hechos"], x: "Dos del comienzo del Antiguo Testamento, el cancionero de la Biblia y la historia de la primera iglesia.", h: "../worlds/scripture.html" },
  { c: "Héroes del Antiguo Testamento", f: "ot-people", t: 1, w: ["Noé", "José", "David", "Daniel"], x: "Un constructor de barcos, un soñador, un rey pastor y un hombre que siguió orando en un foso de leones.", h: "../worlds/scripture.html" },

  /* ---------- nivel 2 ---------- */
  { c: "Los primeros cinco libros", f: "bible-books", t: 2, w: ["Génesis", "Levítico", "Números", "Deuteronomio"], x: "Los libros de Moisés, también llamados la Torá. El que falta es Éxodo.", h: "../worlds/scripture.html" },
  { c: "Palabras del Padrenuestro", f: "prayer", t: 2, w: ["Santificado", "Reino", "Pan", "Deudas"], x: "Santificado quiere decir tenido por santo. Deudas quiere decir pecados. El pan de cada día es todo lo que necesitamos para vivir.", h: "../learn/teach-us-to-pray" },
  { c: "Partes principales del catecismo", f: "catechism", t: 2, w: ["Mandamientos", "Credo", "Bautismo", "Santa Cena"], x: "El Catecismo Menor de Lutero tiene seis partes. Estas cuatro, más el Padrenuestro y la confesión.", h: "../worlds/catechism.html" },
  { c: "La forma del culto", f: "worship", t: 2, w: ["Reunión", "Palabra", "Comida", "Envío"], x: "La mayoría de los cultos luteranos siguen estos cuatro movimientos, en este orden.", h: "../learn/the-shape" },
  { c: "Mujeres de la Biblia", f: "women", t: 2, w: ["Rut", "Ester", "Miriam", "Ana"], x: "Una nuera fiel, una reina valiente, la hermana de Moisés y la madre de Samuel.", h: "../learn/women-of-faith" },
  { c: "Los doce apóstoles", f: "apostles", t: 2, w: ["Pedro", "Andrés", "Tomás", "Felipe"], x: "Cuatro de los doce que Jesús llamó. Pedro y Andrés eran hermanos, y pescadores.", h: "../learn/called-and-sent" },
  { c: "Profetas", f: "prophets", t: 2, w: ["Isaías", "Jeremías", "Ezequiel", "Amós"], x: "Personas que Dios envió a decir verdades duras y a dar esperanza. Cada uno tiene un libro con su nombre.", h: "../learn/kings-and-prophets" },
  { c: "Creados en los primeros días", f: "creation", t: 2, w: ["Luz", "Cielo", "Tierra", "Mar"], x: "Génesis 1 cuenta la creación como una semana de trabajo. Estos llegan en los tres primeros días.", h: "../learn/in-the-beginning" },
  { c: "La mañana de Pascua", f: "easter", t: 2, w: ["Tumba", "Piedra", "Jardín", "Magdalena"], x: "Juan 20. María Magdalena llega a la tumba del jardín y encuentra la piedra quitada.", h: "../learn/christ-is-risen" },
  { c: "El día de Pentecostés", f: "pentecost", t: 2, w: ["Viento", "Fuego", "Jerusalén", "Idiomas"], x: "Hechos 2. Un ruido como de viento, algo como llamas, y la buena noticia en todos los idiomas a la vez.", h: "../learn/pentecost" },
  { c: "Cartas de Pablo", f: "bible-books", t: 2, w: ["Romanos", "Gálatas", "Efesios", "Filipenses"], x: "Pablo escribió a iglesias jóvenes. El gran descubrimiento de Lutero sobre la gracia salió de leer Romanos.", h: "../worlds/scripture.html" },
  { c: "En la Santa Cena", f: "communion", t: 2, w: ["Pan", "Vino", "Cuerpo", "Sangre"], x: "Jesús dijo: esto es mi cuerpo, esta es mi sangre, dados por ti. Los luteranos le creen al pie de la letra.", h: "../learn/the-lords-table" },
  { c: "Personas cerca de Lutero", f: "people", t: 2, w: ["Catalina", "Melanchthon", "Federico", "Staupitz"], x: "Su esposa, su colega más cercano, el príncipe que lo protegió y el mentor que lo mandó a estudiar.", h: "../worlds/katharina.html" },
  { c: "Nombres de Jesús", f: "jesus", t: 2, w: ["Mesías", "Pastor", "Cordero", "Emanuel"], x: "El ungido, el que guía, el que se entrega, y Dios con nosotros.", h: "../learn/the-messiah" },

  /* ---------- nivel 3 ---------- */
  { c: "Los “solo” de la Reforma", f: "solas", t: 3, w: ["Gracia", "Fe", "Escritura", "Cristo"], x: "Solo la gracia, solo la fe, solo la Escritura, solo Cristo. Frases cortas para el gran descubrimiento de Lutero.", h: "../paths.html" },
  { c: "Palabras del Credo Apostólico", f: "creed", t: 3, w: ["Todopoderoso", "Creador", "Católica", "Resurrección"], x: "Católica aquí quiere decir la iglesia entera en todo lugar, no una denominación.", h: "aprende/el-camino-del-credo" },
  { c: "Palabras sobre el perdón", f: "forgive", t: 3, w: ["Confesión", "Absolución", "Arrepentirse", "Perdón"], x: "Decir lo que salió mal, oír en voz alta que está perdonado, dar la vuelta y quedar libre.", h: "../learn/forgiven-out-loud" },
  { c: "Nombres de la Santa Cena", f: "communion", t: 3, w: ["Eucaristía", "Cena", "Sacramento", "Mesa"], x: "Eucaristía quiere decir acción de gracias. La Cena del Señor, el Sacramento del Altar y la Mesa del Señor son la misma comida.", h: "../learn/given-for-you" },
  { c: "Cantos del culto", f: "liturgy", t: 3, w: ["Kyrie", "Gloria", "Sanctus", "Agnus Dei"], x: "Señor, ten piedad; Gloria a Dios; Santo, santo, santo; y Cordero de Dios. Nombres antiguos de cantos que muchos luteranos saben de memoria.", h: "palabras.html" },
  { c: "Palabras antiguas que aún decimos", f: "oldwords", t: 3, w: ["Amén", "Aleluya", "Hosanna", "Maranata"], x: "Palabras en hebreo y arameo que la iglesia nunca tradujo: así sea, alaben al Señor, sálvanos, ven Señor.", h: "palabras.html" },
  { c: "La corona de Adviento", f: "advent", t: 3, w: ["Esperanza", "Paz", "Gozo", "Amor"], x: "Muchas congregaciones nombran así las cuatro velas, una por cada domingo de Adviento.", h: "../learn/waiting-in-the-dark" },
  { c: "Fruto del Espíritu", f: "fruit", t: 3, w: ["Paciencia", "Amabilidad", "Fidelidad", "Mansedumbre"], x: "Gálatas 5 nombra nueve. Amor, gozo y paz van primero. Estos cuatro también están en la lista.", h: "../learn/alive-in-us" },
  { c: "En los Diez Mandamientos", f: "commandments", t: 3, w: ["Honra", "Robar", "Codiciar", "Reposo"], x: "Honra a tu padre y a tu madre, no robarás, no codiciarás, acuérdate del día de reposo.", h: "../learn/ten-words" },
  { c: "En la Rosa de Lutero", f: "rose", t: 3, w: ["Cruz", "Corazón", "Rosa", "Anillo"], x: "Una cruz negra en un corazón rojo, sobre una rosa blanca, en un campo azul cielo, dentro de un anillo de oro. Lutero explicó cada parte.", h: "../about.html" },
  { c: "En “Castillo fuerte”", f: "hymn", t: 3, w: ["Castillo", "Baluarte", "Refugio", "Fuerza"], x: "El himno más conocido de Lutero nace del Salmo 46: Dios es nuestro refugio y fuerza.", h: "../worlds/coburg.html" },
  { c: "En la Dieta de Worms", f: "worms", t: 3, w: ["Emperador", "Retractarse", "Edicto", "Conciencia"], x: "Le pidieron retractarse de sus libros. Lutero dijo que su conciencia estaba atada a la Escritura. El edicto del emperador lo declaró fuera de la ley.", h: "../worlds/worms.html" },
  { c: "Lutero en el Wartburg", f: "wartburg", t: 3, w: ["Disfraz", "Barba", "Griego", "Traducción"], x: "Escondido como el caballero Jorge (Junker Jörg), se dejó la barba y tradujo el Nuevo Testamento del griego al alemán.", h: "../worlds/wartburg.html" },
  { c: "Catalina von Bora", f: "people", t: 3, w: ["Monja", "Carreta", "Cervecería", "Cuentas"], x: "Una antigua monja que escapó en la carreta de un comerciante, y luego llevó la cervecería, la granja y las cuentas.", h: "../worlds/katharina.html" },
  { c: "Cosas al frente de la iglesia", f: "church-objects", t: 3, w: ["Altar", "Pila", "Púlpito", "Atril"], x: "La mesa, el agua, el lugar para predicar y el soporte para leer. Casi todas las iglesias luteranas tienen los cuatro.", h: "../expect.html" },
  { c: "Palabras del bautismo", f: "baptism", t: 3, w: ["Agua", "Promesa", "Nombre", "Niño"], x: "Agua común unida a la promesa de Dios, en el nombre del Padre, del Hijo y del Espíritu Santo. Los luteranos también bautizan a bebés y niños pequeños.", h: "../learn/water-and-word" },

  /* ---------- nivel 4 ---------- */
  { c: "Años de la Reforma", f: "years", t: 4, w: ["1517", "1521", "1529", "1530"], x: "Las Noventa y Cinco Tesis, la Dieta de Worms, el Catecismo Menor y la Confesión de Augsburgo.", h: "../timeline.html" },
  { c: "Años de la vida de Lutero", f: "years", t: 4, w: ["1483", "1505", "1525", "1546"], x: "Nació, lo alcanzó la tormenta e hizo su voto, se casó con Catalina, y murió en el pueblo donde nació.", h: "../timeline.html" },
  { c: "También son libros de la Biblia", f: "bible-books", t: 4, w: ["Números", "Jueces", "Reyes", "Hechos"], x: "Palabras comunes que también son libros: Números, Jueces, 1 y 2 Reyes, y Hechos.", h: "../worlds/scripture.html" },
  { c: "Llamados desde sus barcas", f: "apostles", t: 4, w: ["Pedro", "Andrés", "Santiago", "Juan"], x: "Los primeros cuatro discípulos eran pescadores. Jesús dijo que los haría pescadores de personas.", h: "../learn/the-neighbor" },
  { c: "Palabras que quieren decir “santo”", f: "oldwords", t: 4, w: ["Santificado", "Sanctus", "Santo", "Sagrado"], x: "Santificado es la palabra del Padrenuestro, Sanctus es latín, y un santo es una persona santa. Lutero dijo que toda persona bautizada lo es.", h: "palabras.html" },
  { c: "Cosas que escribió Lutero", f: "writings", t: 4, w: ["Tesis", "Catecismo", "Himnos", "Cartas"], x: "Noventa y cinco tesis, un catecismo menor, decenas de himnos y miles de cartas.", h: "../worlds/wittenberg.html" },
  { c: "También en la historia de Navidad", f: "christmas", t: 4, w: ["María", "José", "Isabel", "Zacarías"], x: "Lucas 1 y 2. Isabel y Zacarías fueron los padres de Juan el Bautista.", h: "../learn/god-with-us" },
  { c: "Montes de la Biblia", f: "ot-story", t: 4, w: ["Sinaí", "Carmelo", "Olivos", "Sión"], x: "Donde Moisés recibió los mandamientos, donde Elías enfrentó a los profetas de Baal, donde Jesús oró, y el monte de Jerusalén.", h: "../worlds/scripture.html" },
  { c: "Días del año de la iglesia", f: "year", t: 4, w: ["Epifanía", "Ascensión", "Trinidad", "Todos los Santos"], x: "Días que a muchos se les pasan: los magos, el regreso de Jesús al Padre, el domingo después de Pentecostés, y el día en que recordamos a los que murieron en la fe.", h: "../learn/the-seasons" },
  { c: "Se dice al final del culto", f: "worship", t: 4, w: ["Bendición", "Despedida", "Vayan", "Paz"], x: "El envío: una bendición, y luego las palabras Vayan en paz, sirvan al Señor. El pueblo responde: Demos gracias a Dios.", h: "../learn/the-sending" }
];
