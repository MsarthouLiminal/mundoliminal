/**
 * Especial Irán: el ataque conjunto de Estados Unidos e Israel del 1/1/2027.
 *
 * Aprobado por Martín Sarthou el 1/1/2027 (la lectura, con su firma, y la
 * publicación). Ningún cambio de este archivo se publica sin su ok escrito.
 *
 * Reglas de las entradas (las mismas de Cuba): "confirmado" es lo que
 * reconocen las dos partes, lo que vio una fuente independiente o lo que un
 * gobierno dice de sus propios actos. Nada se borra: una entrada que cambia
 * guarda `corregido`. Israel va sin capital: el lugar se escribe "Israel".
 */
import type { Especial } from './tipos';

const TEHERAN = { lugar: 'Teherán, Irán', punto: 'Teherán', lat: 35.69, lon: 51.39 };
const ISRAEL = { lugar: 'Israel', lat: 31.4, lon: 34.9 };
const WASH = { lugar: 'Washington', lat: 38.897, lon: -77.036 };
const MAR = { lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037 };
const LONDRES = { lugar: 'Londres', lat: 51.503, lon: -0.128 };
const ORMUZ = { lugar: 'Estrecho de Ormuz', punto: 'Ormuz', lat: 26.57, lon: 56.25 };

const NBC = { nombre: 'NBC', url: 'https://www.nbcmiami.com/news/national-international/live-updates-us-israel-strikes-iran/3906391/' };
const LBC = { nombre: 'LBC', url: 'https://lbc.co.uk/article/iran-war-trump-tehran-explosion-5HjdqBy_2' };
const TURKIYE = { nombre: 'Türkiye Today', url: 'https://www.turkiyetoday.com/region/us-launches-new-airstrikes-on-iran-as-explosions-rock-tehran-mashhad-and-other-cities-3235704' };
const CLASH = { nombre: 'Clash Report', url: 'https://clashreport.com/world/articles/iran-begins-firing-at-targets-in-retaliation-for-u-s-israeli-strikes-hz97sm5med' };

const ESPECIAL: Especial = {
  activo: true,
  borrador: false,
  slug: 'iran',
  nombre: 'Irán',
  titulo: 'Nuevo ataque a Irán: todo lo que debés saber, con análisis actualizado',
  bajada: 'Análisis estratégico: la lectura de Martín Sarthou, lo confirmado, lo que falta saber y lo que viene. Cada cambio lleva su hora.',
  desde: '2027-01-01',
  foco: { lat: 35.69, lon: 51.39 },
  cadencia: 'Cada cambio lleva su hora',

  categorias: {
    terreno: { nombre: 'En el terreno', color: '#e6e8e5' },
    eeuu: { nombre: 'Estados Unidos', color: '#ee7a5f' },
    israel: { nombre: 'Israel', color: '#e79ac0' },
    iran: { nombre: 'Irán', color: '#e4ba27' },
    diplomacia: { nombre: 'Reacciones', color: '#79aee0' },
    uruguay: { nombre: 'Uruguay', color: '#6cc4a1' },
    antes: { nombre: 'Antes del ataque', color: '#8a99ad' },
  },
  estados: {
    confirmado: 'Confirmado',
    'segun-eeuu': 'Según Estados Unidos',
    'segun-israel': 'Según Israel',
    'segun-iran': 'Según Irán',
    'sin-confirmar': 'Sin confirmar',
  },

  globo: {
    boton: 'Irán de cerca',
    cerca: { lat: 31.5, lon: 48, r: 0.86, p: 74 },
    mundo: { lat: 30, lon: 10, r: 2.7, p: 84 },
    centro: 'Teherán',
    radio: 0.3,
    relieve: [[35.7, 51.4], [36.3, 59.6], [27, 56], [33, 45], [31.5, 35]],
  },

  revisiones: [
    {
      n: 1,
      hora: '2027-01-01T20:35',
      cambios: ['Primera revisión: el ataque, lo que dice Donald Trump, la alerta en Israel y lo que Irán dice que empezó a responder.'],
    },
    {
      n: 2,
      hora: '2027-01-01T20:45',
      cambios: ['Misiles iraníes contra Israel, detectados por el ejército israelí.', 'Israel confirma su parte en el ataque y dice a qué apuntó.'],
    },
    {
      n: 3,
      hora: '2027-01-01T20:52',
      cambios: ['Donald Trump amenaza con destruir la energía de Irán si ataca la de la región.', 'Irán e Irak cierran su espacio aéreo.', 'Dos líneas en lo que no se sabe y una en lo que viene.'],
    },
  ],

  entradas: [
    // En el terreno
    {
      id: 'ataque', revision: 1, hora: '19:40', categoria: 'terreno',
      titulo: 'Estados Unidos e Israel vuelven a atacar Irán',
      hecho: 'Un periodista de AFP escuchó explosiones en el centro de Teherán (Infobae), y Donald Trump, presidente de Estados Unidos, confirmó el ataque en Truth Social. La participación de Israel la confirmó a NBC un funcionario estadounidense.',
      estado: 'confirmado',
      fuente: NBC,
      fuente2: { nombre: 'Infobae', url: 'https://www.infobae.com/america/mundo/2027/01/01/estados-unidos-e-israel-lanzaron-nuevos-ataques-contra-iran/' },
      ...TEHERAN,
    },
    {
      id: 'mashhad', revision: 1, hora: '', categoria: 'terreno',
      titulo: 'Mashhad: Israel buscaba matar a Mojtaba Jamenei, según tres fuentes',
      hecho: 'Hubo tres explosiones en la segunda ciudad de Irán. Tres fuentes anónimas dijeron a Axios que Israel intentó matar a Mojtaba Jamenei, líder supremo iraní; no se sabe si resultó herido. La televisión estatal de Irán dice que alcanzaron dos edificios civiles (Türkiye Today).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Axios', url: 'https://www.axios.com/2027/01/01/khameni-assassination-attempt-israel' },
      fuente2: TURKIYE,
      lugar: 'Mashhad, Irán', punto: 'Mashhad', lat: 36.3, lon: 59.61,
    },
    {
      id: 'terreno-espacio-aereo', revision: 3, hora: '20:08', categoria: 'terreno',
      titulo: 'Irán e Irak cierran su espacio aéreo',
      hecho: 'Irán lo cerró hasta la 1:30 del sábado, hora de Montevideo, según su Organización de Aviación Civil (Europa Press, vía Teleprensa). Irak lo había cerrado a las 19:57, por 24 horas, según los avisos aeronáuticos que revisó The Contrail, que no encontró cierres nacionales en Kuwait, Emiratos Árabes Unidos, Catar, Baréin ni Arabia Saudita.',
      estado: 'confirmado',
      fuente: { nombre: 'Europa Press, vía Teleprensa', url: 'https://www.teleprensa.com/internacional/iran-confirma-ataque-israeli-estadounidense-cierra-espacio-aereo/202701012337232592210.html' },
      fuente2: { nombre: 'The Contrail', url: 'https://www.thecontrail.org/israel-iran-iraq-airspace-passenger-flights-suspended-jan-2027/' },
      ...TEHERAN,
    },
    {
      id: 'ciudades', revision: 1, hora: '', categoria: 'terreno',
      titulo: 'Medios iraníes informan explosiones en otras cinco ciudades',
      hecho: 'Isfahán, Karaj y Sanandaj, según la televisión estatal (The Standard), más Tabriz y Bandar Abás (ABC de Australia). De confirmarse, sería el ataque más amplio desde al menos julio, según AP.',
      estado: 'segun-iran',
      fuente: { nombre: 'The Standard', url: 'https://www.thestandard.com.hk/world/article/352886/Blasts-hit-across-Iran-in-apparent-resumption-of-US-strikes' },
      fuente2: { nombre: 'AP, vía Boston 25 News', url: 'https://www.boston25news.com/news/politics/iranian-state-media/G6NLAVJMVUZ2ZOKKH2WUG3HUNM/' },
      lugar: 'Isfahán, Irán', punto: 'Isfahán', lat: 32.65, lon: 51.67,
    },
    {
      id: 'blancos', revision: 1, hora: '', categoria: 'terreno',
      titulo: 'Los blancos serían dirigentes e instalaciones nucleares',
      hecho: 'Lo informó el Canal 12 de Israel, que cita fuentes estadounidenses. No hay una evaluación independiente del daño.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/report-us-and-israeli-attacks-are-targeting-iranian-leaders-nuclear-facilities-and-other-targets/' },
      ...TEHERAN,
    },

    // Estados Unidos
    {
      id: 'eeuu-energia', revision: 3, hora: '', categoria: 'eeuu',
      titulo: 'Donald Trump amenaza con destruir la energía de Irán si ataca la de la región',
      hecho: 'Donald Trump, presidente de Estados Unidos, advirtió en Truth Social que, si Irán ataca instalaciones de energía de la región, destruirá la energía iraní y otras partes de su infraestructura y su economía (IntelliNews).',
      estado: 'confirmado',
      fuente: { nombre: 'IntelliNews', url: 'https://www.intellinews.com/trump-threatens-to-destroy-irans-energy-sector/' },
      fuente2: { nombre: 'ABC de Australia', url: 'https://www.abc.net.au/news/2027-01-02/explosions-heard-iran-tehran-mashhad-donald-trump-us/107551110' },
      lugar: 'Washington', lat: 38.897, lon: -77.036,
    },
    {
      id: 'eeuu-motivos', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'Trump dice por qué atacó: atentados, armas químicas y Ormuz',
      hecho: 'En Truth Social, Donald Trump acusa a Irán de una campaña para asesinarlo, de desarrollar armas químicas, con un plan para dispersar fentanilo en ciudades, y de minar y cerrar Ormuz. Dice que desclasificó inteligencia que lo prueba y pide al Congreso que la lea.',
      estado: 'segun-eeuu',
      fuente: NBC,
      fuente2: { nombre: 'NBC Connecticut', url: 'https://www.nbcconnecticut.com/news/national-international/live-updates-us-israel-strikes-iran/3810309/' },
      ...WASH,
    },
    {
      id: 'eeuu-decision', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'Trump lo decidió el jueves, según un funcionario, pese a las objeciones',
      hecho: 'Un funcionario anónimo dijo a Axios que Donald Trump resolvió el jueves 31 volver a atacar, aunque varios funcionarios intentaron disuadirlo. Esa misma noche, el presidente dijo en público que no había "nada inminente".',
      estado: 'sin-confirmar',
      fuente: { nombre: 'International Business Times', url: 'https://www.ibtimes.com/us-israel-resume-strikes-iran-3811511' },
      fuente2: { nombre: 'Townhall', url: 'https://townhall.com/news/cameron-arcand/2027/01/01/united-states-israel-are-back-to-striking-iran-n2689028' },
      ...MAR,
    },
    {
      id: 'eeuu-congreso', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'El ataque llega dos días antes de que asuma un Congreso demócrata',
      hecho: 'Hakeem Jeffries, líder demócrata en la Cámara de Representantes, prometió votar el fin de la guerra con Irán en las primeras 100 horas del nuevo Congreso (Politico, vía Yahoo). Marco Rubio, secretario de Estado, lo llamó por el ataque, según una persona al tanto (NBC).',
      estado: 'confirmado',
      fuente: { nombre: 'Politico, vía Yahoo', url: 'https://www.yahoo.com/news/politics/articles/democratic-takeover-congress-begin-120000500.html' },
      fuente2: NBC,
      ...WASH,
    },

    // Israel
    {
      id: 'israel-confirma', revision: 2, hora: 'antes de las 20:35', categoria: 'israel',
      titulo: 'Israel confirma el ataque y dice que apunta al programa nuclear',
      hecho: 'El ejército israelí dijo que retomó los ataques para degradar el programa nuclear de Irán y frenar su reconstrucción. Según ese ejército, los primeros golpes fueron contra comandantes militares, sitios de lanzamiento de misiles y defensas aéreas (AP).',
      estado: 'segun-israel',
      fuente: { nombre: 'AP, vía KCRA', url: 'https://www.kcra.com/article/iranian-state-media-reports-explosions-in-tehran-and-mashhad-as-us-iran-tensions-ratchet-up/74828073' },
      ...ISRAEL,
    },
    {
      id: 'israel-sirenas', revision: 1, hora: '20:00', categoria: 'israel',
      titulo: 'Suenan sirenas en todo Israel, y Jerusalén queda en alerta por misiles',
      hecho: 'El ejército israelí avisó por sirenas y celulares "ante la posibilidad de que se lancen misiles" (EFE, vía Infobae). Testigos contaron a Reuters que las sirenas se oyeron en todo el país (LBC).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2027/01/01/suenan-las-alarmas-en-todo-israel-en-prevencion-de-un-ataque-israeli/' },
      fuente2: LBC,
      ...ISRAEL,
    },
    {
      id: 'israel-aire', revision: 1, hora: '', categoria: 'israel',
      titulo: 'Israel cierra su espacio aéreo y suspende los vuelos',
      hecho: 'Quedan suspendidos todos los vuelos de pasajeros desde y hacia el país, según anunció Keren Turner, al frente del Ministerio de Transporte.',
      estado: 'confirmado',
      fuente: { nombre: 'The Jerusalem Post', url: 'https://www.jpost.com/israel-news/article-920068' },
      ...ISRAEL,
    },

    // Irán
    {
      id: 'iran-respuesta', revision: 2, hora: 'antes de las 20:20', categoria: 'iran',
      titulo: 'Irán responde con misiles contra Israel',
      hecho: 'El ejército israelí dijo que detectó misiles lanzados desde Irán hacia su territorio (Ynet). La televisión estatal iraní ya había anunciado que empezaba a disparar (Clash Report). Hasta las 20:45 no encontramos un informe de impactos ni de víctimas en Israel.',
      estado: 'confirmado',
      fuente: { nombre: 'Ynet', url: 'https://www.ynetnews.com/article/k6aunqbee' },
      fuente2: CLASH,
      corregido: 'El 1 de enero a las 20:45 se agregó que el ejército israelí detectó los misiles.',
      ...TEHERAN,
    },
    {
      id: 'iran-hospitales', revision: 1, hora: '', categoria: 'iran',
      titulo: 'Hospitales y rescatistas de todo Irán, en alerta máxima',
      hecho: 'Lo informaron la agencia Mehr y la Media Luna Roja iraní. Hasta las 20:30 no encontramos una cifra oficial de víctimas; un periodista de la televisión estatal habló de heridos en Mashhad (Raw Story).',
      estado: 'segun-iran',
      fuente: CLASH,
      fuente2: { nombre: 'Raw Story', url: 'https://www.rawstory.com/iran-trump-2678917061/' },
      ...TEHERAN,
    },

    // Reacciones
    {
      id: 'dip-londres', revision: 1, hora: '', categoria: 'diplomacia',
      titulo: 'Andy Burnham le pidió a Trump alternativas a la acción militar',
      hecho: 'El primer ministro británico habló con Donald Trump este viernes y pidió considerar "todas las alternativas a la acción militar" y moderación de todas las partes, según Downing Street.',
      estado: 'confirmado',
      fuente: LBC,
      ...LONDRES,
    },

    // Antes del ataque
    {
      id: 'antes-rezaei', revision: 1, hora: '1 ene', categoria: 'antes',
      titulo: 'Irán amenazó con una crisis económica mundial si lo atacaban',
      hecho: 'Mohsen Rezaei, secretario del Consejo Supremo de Seguridad Nacional de Irán, escribió horas antes que quien atacara sería responsable de "una crisis económica global sin precedentes".',
      estado: 'confirmado',
      fuente: { nombre: 'LaPresse', url: 'https://uk.lapresse.it/world-en/2027/01/01/iran-rezaei-if-attacked-we-will-respond-with-an-unprecedented-level-of-force/' },
      fuente2: { nombre: 'The Jerusalem Post', url: 'https://www.jpost.com/middle-east/iran-news/article-920065' },
      ...TEHERAN,
    },
    {
      id: 'antes-petroleo', revision: 1, hora: '31 dic', categoria: 'antes',
      titulo: 'El petróleo subió 7% con la sola posibilidad del ataque',
      hecho: 'El Brent cerró el año en US$ 90,33 el barril, después de que se informara que Donald Trump evaluaba volver a atacar (The Rio Times). Ese día, el ejército iraní dijo que siete petroleros se incendiaron en Ormuz al chocar con minas; Reuters no pudo verificarlo (ABC de Australia).',
      estado: 'confirmado',
      fuente: { nombre: 'The Rio Times', url: 'https://www.riotimesonline.com/oil-markets-latam-thursday-december-31-2026/' },
      fuente2: { nombre: 'Reuters, vía ABC de Australia', url: 'https://www.abc.net.au/news/2027-01-01/iran-ready-for-war-trump-strikes/107548990' },
      ...ORMUZ,
    },
    {
      id: 'antes-guerra', revision: 1, hora: '28 feb 2026', categoria: 'antes',
      titulo: 'La guerra empezó en febrero, con la muerte de Alí Jamenei',
      hecho: 'Los primeros ataques de Estados Unidos e Israel mataron al líder supremo de Irán, y su hijo, Mojtaba Jamenei, lo sucedió. La tregua de junio, pensada para reabrir Ormuz y levantar el bloqueo naval, se cayó en pocas semanas.',
      estado: 'confirmado',
      fuente: { nombre: 'Reuters, vía ABC de Australia', url: 'https://www.abc.net.au/news/2027-01-01/iran-ready-for-war-trump-strikes/107548990' },
      ...TEHERAN,
    },
  ],

  noSabemos: [
    'Cuántas víctimas hay: ni Irán ni Estados Unidos dieron una cifra.',
    'Cómo está Mojtaba Jamenei, líder supremo de Irán: Axios dice que era el blanco en Mashhad, y no aclara si resultó herido.',
    'Cuántos misiles lanzó Irán contra Israel, y si causaron daños o víctimas.',
    'Si Irán atacó también bases de Estados Unidos en la región: lo dice el medio iraní Nournews, citado por RT, y no encontramos una confirmación de Washington ni de los países del Golfo.',
    'Si fueron alcanzadas instalaciones nucleares, y cuáles.',
    'Cuánto va a durar: en lo que se conoce de su mensaje, Donald Trump no lo dice (NBC).',
    'Qué muestra la inteligencia que Donald Trump dice haber desclasificado.',
    'Si salieron misiles desde Kuwait e Irak, como afirma la agencia iraní Fars, que cita fuentes árabes (APA).',
    'Qué dirá Uruguay: a las 20:30 no encontramos un comunicado de Cancillería sobre este ataque.',
  ],

  viene: [
    { cuando: '2 ene, 1:30', texto: 'Vence el cierre del espacio aéreo de Irán, salvo que lo extienda (Europa Press).' },
    { cuando: '3 ene, 14:00', texto: 'Asume el nuevo Congreso de Estados Unidos, con mayoría demócrata en las dos cámaras. Hakeem Jeffries prometió votar el fin de la guerra con Irán en las primeras 100 horas (Politico).' },
    { cuando: '4 ene', texto: 'Primer lunes de mercados después del ataque: el Brent había cerrado 2026 en US$ 90,33 (The Rio Times).' },
  ],

  lectura: 'Donald Trump, presidente de Estados Unidos, atacó Irán a dos días de que asuma un Congreso cuyos líderes prometen votar el fin de la guerra (Politico). El calendario cambia el costo de lo que sigue: el ataque de este viernes lo ordenó pese a las objeciones de varios funcionarios (Axios, vía International Business Times), y desde el domingo cada bombardeo va a tener que defenderse ante una mayoría adversa. Si en Mashhad buscaban a Mojtaba Jamenei, líder supremo de Irán, como dicen tres fuentes de Axios, Washington e Israel repiten la apuesta de febrero, cuando murió Alí Jamenei, su hijo ocupó el cargo y la guerra siguió diez meses. Irán llega más aislado, con sus puertos bloqueados, y conserva Ormuz, que es lo que más se siente lejos de Medio Oriente. Es probable que su respuesta se mida en petroleros tanto como en misiles. El barril ya había subido 7% el jueves, cuando el ataque todavía era un rumor.',
};

export default ESPECIAL;
