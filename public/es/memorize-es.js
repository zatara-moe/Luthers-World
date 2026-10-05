/* Luther's World · Spanish Memorize passages. Loaded after memorize-data.js; overrides by key. */
(function () {
  if (typeof MEM_PASSAGES === "undefined") return;
  var SETS = {
  "commandments": {
    "name": "Los Diez Mandamientos",
    "blurb": "Traducidos del alemán de Lutero para este sitio. Cada explicación empieza igual, y por eso es más fácil aprenderlas juntas que por separado. Va bien con Diez Palabras."
  },
  "prayers": {
    "name": "Oraciones diarias",
    "blurb": "Las bendiciones y las oraciones de la mesa que Lutero escribió para los días comunes, traducidas del alemán original para este sitio."
  },
  "creed": {
    "name": "El Credo",
    "blurb": "Lo que los cristianos confiesan sobre el Padre, el Hijo y el Espíritu Santo, con las explicaciones de Lutero traducidas del alemán original para este sitio."
  },
  "lordsprayer": {
    "name": "El Padrenuestro",
    "blurb": "La oración que Jesús enseñó, petición por petición, con las explicaciones de Lutero traducidas del alemán original para este sitio."
  },
  "sacraments": {
    "name": "Bautismo, confesión y Santa Cena",
    "blurb": "Las respuestas de Lutero sobre los regalos de Dios que podemos ver, tocar y probar, traducidas del alemán original para este sitio. Va bien con Lavados y Alimentados."
  },
  "life": {
    "name": "La vida de Lutero",
    "blurb": "Una frase de cada parada del Camino de Lutero. Algunas son palabras suyas que quedaron registradas; otras son la idea por la que más se conoce la parada. La nota de introducción de cada una te dice cuál es cuál."
  }
};
  var P = {
  "c1": {
    "name": "El primer mandamiento",
    "lead": "No tendrás otros dioses.",
    "text": "Debemos temer y amar a Dios y confiar en él sobre todas las cosas."
  },
  "c2": {
    "name": "El segundo mandamiento",
    "lead": "No tomarás en vano el nombre de Dios.",
    "text": "Debemos temer y amar a Dios, de modo que no usemos su nombre para maldecir, jurar, hacer hechicería, mentir ni engañar, sino que lo invoquemos en toda necesidad, oremos, alabemos y demos gracias."
  },
  "c3": {
    "name": "El tercer mandamiento",
    "lead": "Santificarás el día de reposo.",
    "text": "Debemos temer y amar a Dios, de modo que no despreciemos la predicación ni su palabra, sino que la tengamos por santa y la oigamos y aprendamos con gusto."
  },
  "c4": {
    "name": "El cuarto mandamiento",
    "lead": "Honra a tu padre y a tu madre.",
    "text": "Debemos temer y amar a Dios, de modo que no despreciemos ni hagamos enojar a nuestros padres y a quienes nos cuidan y dirigen, sino que los honremos, les sirvamos, los obedezcamos, y los amemos y estimemos."
  },
  "c5": {
    "name": "El quinto mandamiento",
    "lead": "No matarás.",
    "text": "Debemos temer y amar a Dios, de modo que no hagamos daño ni mal a nuestro prójimo en su cuerpo, sino que le ayudemos y le asistamos en todas sus necesidades del cuerpo."
  },
  "c6": {
    "name": "El sexto mandamiento",
    "lead": "No cometerás adulterio.",
    "text": "Debemos temer y amar a Dios, de modo que llevemos una vida pura y decente en palabras y en obras, y que cada persona ame y honre a su cónyuge."
  },
  "c7": {
    "name": "El séptimo mandamiento",
    "lead": "No robarás.",
    "text": "Debemos temer y amar a Dios, de modo que no le quitemos a nuestro prójimo su dinero ni sus bienes, ni nos apoderemos de ellos con mercancía falsa o negocios engañosos, sino que le ayudemos a mejorar y cuidar sus bienes y su sustento."
  },
  "c8": {
    "name": "El octavo mandamiento",
    "lead": "No darás falso testimonio contra tu prójimo.",
    "text": "Debemos temer y amar a Dios, de modo que no digamos mentiras acerca de nuestro prójimo, ni lo traicionemos, ni lo calumniemos, ni le demos mala fama, sino que lo defendamos, hablemos bien de él e interpretemos todo de la mejor manera."
  },
  "c9": {
    "name": "El noveno mandamiento",
    "lead": "No codiciarás la casa de tu prójimo.",
    "text": "Debemos temer y amar a Dios, de modo que no tratemos de quedarnos con astucia con la herencia o la casa de nuestro prójimo, ni la consigamos con apariencia de derecho, sino que le ayudemos y le sirvamos para que la conserve."
  },
  "c10": {
    "name": "El décimo mandamiento",
    "lead": "No codiciarás nada de lo que es de tu prójimo.",
    "text": "Debemos temer y amar a Dios, de modo que no le quitemos a nuestro prójimo su cónyuge, sus trabajadores o sus animales, ni los alejemos de él con presión o con engaños, sino que los animemos a quedarse y a cumplir con su deber."
  },
  "p1": {
    "name": "La bendición de la mañana",
    "lead": "Al despertar.",
    "text": "Te doy gracias, mi Padre celestial, por medio de Jesucristo, tu querido Hijo, porque esta noche me has guardado de todo mal y peligro; y te pido que también hoy me guardes del pecado y de todo mal, para que todo lo que haga y toda mi vida te agraden. Porque en tus manos me encomiendo, mi cuerpo y mi alma, y todo lo mío. Que tu santo ángel esté conmigo, para que el enemigo malo no tenga ningún poder sobre mí. Amén."
  },
  "p2": {
    "name": "La bendición de la noche",
    "lead": "Antes de dormir.",
    "text": "Te doy gracias, mi Padre celestial, por medio de Jesucristo, tu querido Hijo, porque hoy me has guardado por tu gracia; y te pido que me perdones todos mis pecados y el mal que he hecho, y que esta noche me guardes por tu gracia. Porque en tus manos me encomiendo, mi cuerpo y mi alma, y todo lo mío. Que tu santo ángel esté conmigo, para que el enemigo malo no tenga ningún poder sobre mí. Amén."
  },
  "p3": {
    "name": "Oración antes de comer",
    "lead": "Antes de comer.",
    "text": "Señor Dios, Padre celestial, bendícenos a nosotros y a estos dones tuyos que recibimos de tu generosa bondad, por medio de Jesucristo, nuestro Señor. Amén."
  },
  "p4": {
    "name": "Oración después de comer",
    "lead": "Después de comer.",
    "text": "Te damos gracias, Señor Dios, Padre, por medio de Jesucristo, nuestro Señor, por todos tus beneficios, tú que vives y reinas por los siglos de los siglos. Amén."
  },
  "cr1": {
    "name": "El primer artículo: la creación",
    "lead": "Creo en Dios Padre, todopoderoso, creador del cielo y de la tierra.",
    "text": "Creo que Dios me ha creado a mí junto con todas las criaturas; que me ha dado cuerpo y alma, ojos, oídos y todos los miembros, la razón y todos los sentidos, y que aún los sostiene; además, ropa y calzado, comida y bebida, casa y hogar, esposa e hijos, campos, ganado y todos los bienes; que me provee en abundancia y cada día de todo lo que necesito para el cuerpo y la vida, me protege de todo peligro y me guarda y libra de todo mal; y todo esto por pura bondad y misericordia paternal y divina, sin ningún mérito ni dignidad de mi parte. Por todo esto le debo dar gracias y alabarle, servirle y obedecerle. Esto es con toda certeza la verdad."
  },
  "cr2": {
    "name": "El segundo artículo: la redención",
    "lead": "Creo en Jesucristo, su único Hijo, nuestro Señor.",
    "text": "Creo que Jesucristo, verdadero Dios, engendrado del Padre desde la eternidad, y también verdadero hombre, nacido de la virgen María, es mi Señor, que me ha redimido a mí, ser humano perdido y condenado, y me ha adquirido y ganado de todos los pecados, de la muerte y del poder del diablo; no con oro ni plata, sino con su santa y preciosa sangre y con su inocente sufrimiento y muerte; para que yo sea suyo y viva bajo él en su reino, y le sirva en justicia, inocencia y bienaventuranza eternas, así como él resucitó de la muerte, vive y reina por toda la eternidad. Esto es con toda certeza la verdad."
  },
  "cr3": {
    "name": "El tercer artículo: Dios nos hace santos",
    "lead": "Creo en el Espíritu Santo.",
    "text": "Creo que ni por mi propia razón ni por mis propias fuerzas puedo creer en Jesucristo, mi Señor, ni venir a él; sino que el Espíritu Santo me ha llamado por el Evangelio, me ha iluminado con sus dones, y me ha santificado y guardado en la verdadera fe; así como llama, reúne, ilumina y santifica a toda la iglesia cristiana en la tierra, y la guarda con Jesucristo en la única fe verdadera. En esta iglesia cristiana, él me perdona cada día y abundantemente todos los pecados a mí y a todos los creyentes, y en el último día me resucitará a mí y a todos los muertos, y me dará a mí y a todos los creyentes en Cristo la vida eterna. Esto es con toda certeza la verdad."
  },
  "lp1": {
    "name": "La oración completa",
    "lead": "La oración que Jesús enseñó a sus discípulos.",
    "text": "Padre nuestro que estás en los cielos, santificado sea tu nombre. Venga tu reino. Hágase tu voluntad, en la tierra como en el cielo. El pan nuestro de cada día dánoslo hoy. Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores. Y no nos dejes caer en la tentación, mas líbranos del mal. Porque tuyo es el reino, el poder y la gloria, por los siglos de los siglos. Amén."
  },
  "lp2": {
    "name": "El pan de cada día",
    "lead": "El pan nuestro de cada día dánoslo hoy. ¿Qué significa esto?",
    "text": "Dios da el pan de cada día aun sin nuestra oración, también a todas las personas malas; pero pedimos en esta petición que nos haga reconocerlo y recibir nuestro pan de cada día con gratitud."
  },
  "lp3": {
    "name": "El perdón",
    "lead": "Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores. ¿Qué significa esto?",
    "text": "Pedimos en esta petición que nuestro Padre en el cielo no mire nuestros pecados, ni por causa de ellos nos niegue lo que le pedimos; porque no somos dignos de nada de lo que pedimos, ni lo hemos merecido; sino que nos lo dé todo por gracia, porque cada día pecamos mucho y solo merecemos castigo. Así también nosotros, por nuestra parte, queremos perdonar de corazón y hacer el bien con gusto a quienes pecan contra nosotros."
  },
  "s1": {
    "name": "¿Qué es el Bautismo?",
    "lead": "El santo Bautismo, primera parte.",
    "text": "El Bautismo no es solamente agua común, sino que es el agua comprendida en el mandato de Dios y unida a la palabra de Dios."
  },
  "s2": {
    "name": "Lo que da el Bautismo",
    "lead": "El santo Bautismo, segunda parte.",
    "text": "Obra el perdón de los pecados, libra de la muerte y del diablo, y da la salvación eterna a todos los que lo creen, como dicen las palabras y promesas de Dios."
  },
  "s3": {
    "name": "Qué es la confesión",
    "lead": "La confesión tiene dos partes.",
    "text": "Una, que confesemos nuestros pecados; la otra, que recibamos la absolución, es decir, el perdón, del confesor como de Dios mismo, y que no dudemos, sino que creamos firmemente que por ella nuestros pecados quedan perdonados ante Dios en el cielo."
  },
  "s4": {
    "name": "El Sacramento del Altar",
    "lead": "¿Qué es el Sacramento del Altar?",
    "text": "Es el verdadero cuerpo y la verdadera sangre de nuestro Señor Jesucristo, bajo el pan y el vino, para que nosotros los cristianos lo comamos y lo bebamos, instituido por Cristo mismo."
  },
  "s5": {
    "name": "Dado y derramada por ustedes",
    "lead": "El beneficio de este comer y beber.",
    "text": "Nos lo muestran estas palabras: “dado y derramada por ustedes para el perdón de los pecados”. Es decir, que en el Sacramento, por medio de estas palabras, se nos dan el perdón de los pecados, la vida y la salvación. Porque donde hay perdón de los pecados, también hay vida y salvación."
  },
  "life-eisleben": {
    "name": "Eisleben: sus últimas palabras escritas",
    "lead": "Se encontraron en un papelito después de su muerte. Según los registros, están entre lo último que escribió.",
    "text": "Somos mendigos. Esto es verdad."
  },
  "life-erfurt": {
    "name": "Erfurt: la promesa en la tormenta",
    "lead": "Lo sorprendió una tormenta en el camino y, según los registros, gritó esta promesa.",
    "text": "¡Santa Ana, ayúdame! Me haré monje."
  },
  "life-wittenberg": {
    "name": "Wittenberg: la primera tesis",
    "lead": "La primera frase de las noventa y cinco tesis, que según la tradición él clavó en la puerta de la iglesia de Wittenberg.",
    "text": "Cuando nuestro Señor y Maestro Jesucristo dijo: “Arrepiéntanse”, quiso decir que toda la vida de los creyentes fuera de arrepentimiento."
  },
  "life-worms": {
    "name": "Worms: su respuesta al emperador",
    "lead": "La tradición la recuerda como su respuesta cuando le pidieron que se retractara de lo que había escrito.",
    "text": "A menos que me convenzan con las Escrituras o con razones claras, no puedo ni quiero retractarme. Aquí estoy; no puedo hacer otra cosa."
  },
  "life-wartburg": {
    "name": "Wartburg: cómo traducir",
    "lead": "Su propio consejo para traducir las Escrituras al alemán de todos los días, de una carta que escribió en 1530.",
    "text": "No le preguntes al latín cómo se habla en alemán. Pregúntale a la madre en su casa, a los niños en la calle y al hombre común en el mercado, y traduce como ellos hablan."
  },
  "life-katharina": {
    "name": "La casa de Catalina: un llamado santo",
    "lead": "La idea detrás de la enseñanza de Lutero sobre el matrimonio y el trabajo de cada día, escrita para este sitio.",
    "text": "Ante Dios, el trabajo de un ama de casa y el trabajo de un sacerdote no son diferentes en nada. Los dos son llamados. Los dos son santos."
  },
  "life-coburg": {
    "name": "Coburgo: Castillo fuerte",
    "lead": "La idea detrás del himno por el que más se le conoce, escrito uno o dos años antes de su estancia en Coburgo.",
    "text": "Dios mismo pelea por nosotros. Es un castillo fuerte que no falla, un escudo contra todo enemigo."
  },
  "life-augsburg": {
    "name": "Augsburgo: el corazón de la confesión",
    "lead": "La idea central de la confesión que se leyó en voz alta ante el emperador en Augsburgo.",
    "text": "Somos contados como justos ante Dios por gracia, por causa de Cristo, mediante la fe, y no por nuestros propios méritos ni obras."
  },
  "life-churchyear": {
    "name": "El año de la iglesia: la historia contada otra vez",
    "lead": "Para qué sirve el calendario de la iglesia, escrito para este sitio.",
    "text": "Cada año, la iglesia vuelve a contar toda la historia: la venida de Cristo, su vida, su muerte, su resurrección y la promesa de que vendrá otra vez."
  },
  "life-scripture": {
    "name": "Historias de la Biblia: contadas para guardarlas",
    "lead": "Por qué las historias antiguas se cuentan una y otra vez, escrito para este sitio.",
    "text": "La Palabra de Dios no vuelve vacía. Sale y crea fe en quienes la oyen. Por eso las historias se siguen contando."
  }
};
  if (typeof MEM_SETS !== "undefined") {
    MEM_SETS.forEach(function (s) { var t = SETS[s.key]; if (t) { for (var k in t) { s[k] = t[k]; } } });
  }
  MEM_PASSAGES.forEach(function (p) { var t = P[p.key]; if (t) { for (var k in t) { p[k] = t[k]; } } });
})();
