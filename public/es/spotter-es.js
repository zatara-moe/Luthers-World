/* ============================================================
   LUTHER'S WORLD · DETECTIVE DEL DOMINGO (las casillas en español)
   Mismo orden que spotter-data.js. Voz: tú, octavo grado, español
   neutro, sin rayas largas. Describe lo que hacen muchas iglesias
   luteranas, sin imponer.
   ============================================================ */
var LW_SPOTTER_SQUARES=[
    {t:"Alguien te da un boletín",m:"El boletín trae todo en orden, para que siempre sepas qué sigue. Es el mejor amigo de quien llega por primera vez.",p:"Al llegar",i:"bulletin",h:"../expect.html#worship"},
    {t:"El primer canto, de pie",m:"El culto suele abrir con un himno. Ponerse de pie es una manera de decir que esto importa. Quedarse sentado siempre está bien.",p:"Reunión",i:"music",h:"../learn/the-gathering"},
    {t:"Entra una cruz en procesión",m:"Muchas iglesias empiezan con una procesión: una cruz, a veces velas y la Biblia, por el pasillo. La gente suele voltearse hacia la cruz cuando pasa.",p:"Reunión",i:"cross",h:"../learn/the-gathering"},
    {t:"Todos piden perdón juntos",m:"Confesión y perdón: todos reconocen ante Dios que han fallado, y el pastor o la pastora anuncia que Dios perdona. Los luteranos empiezan aquí a propósito.",p:"Reunión",i:"speak",h:"../learn/forgiven-out-loud"},
    {t:"“Señor, ten piedad”",m:"El Kyrie, del griego Kyrie eleison. Una de las oraciones más antiguas de la iglesia, muchas veces cantada.",p:"Reunión",i:"speak",h:"palabras.html"},
    {t:"“Gloria a Dios”",m:"El Gloria, un canto de alabanza que empieza con las palabras de los ángeles en el nacimiento de Jesús. Se omite en Cuaresma.",p:"Reunión",i:"music",h:"palabras.html"},
    {t:"Agua en la pila bautismal",m:"La pila tiene el agua del Bautismo. Algunas personas la tocan y hacen la señal de la cruz al pasar, recordando su propio Bautismo.",p:"En cualquier momento",i:"water",h:"../learn/water-and-word"},
    {t:"Una lectura del Antiguo Testamento",m:"Casi todos los domingos hay tres lecturas: Antiguo Testamento, una carta del Nuevo Testamento y un Evangelio. Siguen un plan de tres años llamado leccionario.",p:"Palabra",i:"book",h:"../learn/the-word"},
    {t:"Un salmo, cantado o leído",m:"Los salmos son el cancionero de la Biblia. Muchas veces una persona canta un verso y todos responden.",p:"Palabra",i:"music",h:"../learn/the-word"},
    {t:"Todos se ponen de pie para el Evangelio",m:"La gente se pone de pie para oír la lectura del Evangelio, las palabras y los hechos de Jesús. Algunos trazan una cruz pequeña en la frente, los labios y el pecho.",p:"Palabra",i:"stand",h:"../learn/the-word"},
    {t:"El sermón nombra a Jesús",m:"Un sermón luterano busca llegar a la buena noticia de Jesús, empiece donde empiece. Fíjate cuándo da ese giro.",p:"Palabra",i:"speak",h:"../learn/the-word"},
    {t:"El Credo, dicho juntos",m:"El Credo Apostólico o el Niceno. La iglesia entera, en todo lugar, dice lo que cree con una sola voz. Puedes leerlo del boletín.",p:"Palabra",i:"people",h:"aprende/el-camino-del-credo"},
    {t:"“Escucha nuestra oración”",m:"La oración del pueblo: por la iglesia, el mundo, los enfermos, los que están de duelo. Después de cada una, todos responden.",p:"Palabra",i:"hands",h:"../learn/teach-us-to-pray"},
    {t:"“La paz sea contigo”",m:"El saludo de la paz. La gente se voltea hacia sus vecinos y les ofrece la paz. Un apretón de manos, un saludo con la mano o asentir, todo vale.",p:"Palabra",i:"peace",h:"../expect.html#worship"},
    {t:"Pasa el plato de la ofrenda",m:"Ofrendas para la obra de la iglesia y para los pobres. Nunca tienes que poner nada. Solo pásalo.",p:"Comida",i:"plate",h:"../learn/in-trust"},
    {t:"“Santo, santo, santo”",m:"El Sanctus, que se canta al comienzo de la oración de la Santa Cena. Las palabras vienen de Isaías 6, donde las cantan los ángeles.",p:"Comida",i:"music",h:"palabras.html"},
    {t:"Se levanta el pan",m:"Las palabras de la institución: las propias palabras de Jesús en la Última Cena, dichas sobre el pan y el vino. Los luteranos creen que Cristo está presente de verdad en la comida.",p:"Comida",i:"bread",h:"../learn/the-lords-table"},
    {t:"El Padrenuestro",m:"Padre nuestro. Jesús se lo enseñó a sus amigos, y la iglesia lo ha orado desde entonces. Fíjate qué versión dice tu iglesia.",p:"Comida",i:"hands",h:"../learn/teach-us-to-pray"},
    {t:"“Cordero de Dios”",m:"El Agnus Dei, que se canta mientras la gente pasa al frente. Cordero de Dios es un nombre de Jesús que viene de Juan 1.",p:"Comida",i:"music",h:"palabras.html"},
    {t:"Pan y una copa",m:"La Santa Cena. Pan u hostia, y vino o jugo. Extiende las manos, una sobre la otra, y di Amén.",p:"Comida",i:"cup",h:"../expect.html#communion"},
    {t:"Alguien se arrodilla",m:"Algunas personas se arrodillan para orar o para recibir la Santa Cena. Es una forma de mostrar respeto. Estar de pie vale igual.",p:"En cualquier momento",i:"stand",h:"../expect.html#worship"},
    {t:"Se enciende o apaga una vela",m:"Las velas señalan a Jesús como la luz del mundo. Apagarlas al final es señal de que el culto terminó y la luz sale con nosotros.",p:"En cualquier momento",i:"candle",h:"../learn/the-shape"},
    {t:"Fíjate en el color del altar",m:"Azul en Adviento, blanco en Navidad y Pascua, morado en Cuaresma, rojo en Pentecostés, verde en los tiempos de crecimiento. El color te dice el tiempo del año.",p:"En cualquier momento",i:"color",h:"../learn/seasons-and-colors"},
    {t:"La estola combina con el altar",m:"La tira larga de tela sobre los hombros del pastor o la pastora es del mismo color que los manteles del altar. Mismo tiempo, mismo color.",p:"En cualquier momento",i:"color",h:"../learn/seasons-and-colors"},
    {t:"Suena una campana",m:"Muchas iglesias tocan una campana para empezar, y algunas durante el Padrenuestro o cuando se levanta el pan.",p:"En cualquier momento",i:"bell",h:"palabras.html"},
    {t:"La palabra “Aleluya”",m:"Palabra hebrea que significa alaben al Señor. La iglesia la canta todo el año menos en Cuaresma, cuando se guarda hasta la Pascua.",p:"En cualquier momento",i:"music",h:"palabras.html"},
    {t:"La palabra “Amén”",m:"Palabra hebrea que significa sí, de verdad, así sea. Cuando la dices, estás de acuerdo en voz alta.",p:"En cualquier momento",i:"speak",h:"palabras.html"},
    {t:"Un bebé hace ruido",m:"Los bebés pertenecen al culto. Se suele decir que la iglesia es un hospital para pecadores, no un museo de santos. Todos fuimos ese bebé.",p:"En cualquier momento",i:"people",h:"../expect.html#worship"},
    {t:"Alguien hace la señal de la cruz",m:"Tocarse la frente, el pecho y los hombros. Una forma de recordar el Bautismo con el cuerpo. Lutero la conservó y la enseñó en el Catecismo Menor.",p:"En cualquier momento",i:"cross",h:"../worlds/catechism.html"},
    {t:"Manos levantadas en bendición",m:"La bendición final. El pastor o la pastora levanta las manos y pronuncia la bendición de Dios, muchas veces con las palabras de Números 6: El Señor te bendiga y te guarde.",p:"Envío",i:"hands",h:"../learn/the-sending"},
    {t:"“Vayan en paz. Sirvan al Señor.”",m:"La despedida, y todos responden: Demos gracias a Dios. El culto termina enviándote afuera.",p:"Envío",i:"speak",h:"../learn/the-sending"},
    {t:"La gente se queda a conversar",m:"El café después del culto no está en el himnario, pero es parte de ser iglesia. Alguien se alegrará de que hayas venido.",p:"Después",i:"people",h:"../expect.html#worship"}
];
