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
      n: 6,
      hora: '2027-01-02T08:21',
      cambios: ['Dieciséis entradas nuevas: los puertos de Catar, la prohibición a los petroleros, las embajadas, Dubái, Fordo, Shazand, Arabia Saudita, Kuwait, Jordania, las muertes de Saeed Jalili y Ali Bagheri Kani, y lo que Irán dice de Mojtaba Jamenei.', 'Cambian Emiratos, Mashhad, la GBU-43 y la respuesta iraní, y las líneas de lo que no se sabe y lo que viene.'],
    },
    {
      n: 5,
      hora: '2027-01-01T23:38',
      cambios: ['Primeras víctimas informadas en Mashhad, según la agencia Fars, y la línea de víctimas de lo que no se sabe.'],
    },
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
      n: 4,
      hora: '2027-01-01T23:05',
      cambios: ['Emiratos Árabes Unidos, Irak, el Comando Central, la Guardia Revolucionaria, el gobierno iraní, la duración, internet y la GBU-43.', 'Cambian la respuesta iraní y Mashhad, y las líneas de lo que no se sabe y lo que viene.'],
    },
    {
      n: 3,
      hora: '2027-01-01T20:52',
      cambios: ['Donald Trump amenaza con destruir la energía de Irán si ataca la de la región.', 'Irán e Irak cierran su espacio aéreo.', 'Dos líneas en lo que no se sabe y una en lo que viene.'],
    },
  ],

  entradas: [
    // Revisión 6, 2 de enero, de lo más nuevo a lo más viejo
    {
      id: 'iran-amenaza-cables', revision: 6, hora: '2 ene, antes de las 7:25', categoria: 'iran',
      titulo: 'Irán amenaza con atacar puertos, terminales petroleras y cables submarinos, según Reuters',
      hecho: 'Un alto funcionario iraní anónimo dijo que lo hará si siguen los ataques, que también aumentará los ataques a barcos y que ya avisó a algunos países vecinos (Reuters, vía The Jerusalem Post).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'The Jerusalem Post', url: 'https://www.jpost.com/middle-east/iran-news/article-920105' },
      fuente2: { nombre: 'Clash Report', url: 'https://clashreport.com/world/articles/iran-threatens-gulf-ports-and-undersea-cables-if-attacks-continue-q3k604pt66s' },
      ...ORMUZ,
    },
    {
      id: 'iran-jamenei-vivo', revision: 6, hora: '2 ene, antes de las 7:09', categoria: 'iran',
      titulo: 'Irán les dice a líderes de la región que Mojtaba Jamenei sigue vivo, según The Guardian',
      hecho: 'Lo habría transmitido Abbas Araghchi, ministro de Relaciones Exteriores iraní, según Patrick Wintour, periodista de The Guardian. No se informó a qué líderes ni cuándo, y no hay un mensaje de Mojtaba Jamenei, líder supremo, ni una prueba independiente (Clash Report).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Clash Report', url: 'https://clashreport.com/world/articles/araghchi-tells-regional-leaders-mojtaba-khamenei-survived-guardian-says-e52a4sf9yh' },
      fuente2: { nombre: 'Demócrata', url: 'https://www.democrata.es/en/international/iran-claims-that-mojtaba-khamenei-is-still-alive-after-the-offensive-by-the-us-and-israel/' },
      ...TEHERAN,
    },
    {
      id: 'terreno-catar-puertos', revision: 6, hora: '2 ene, antes de las 6:19', categoria: 'terreno',
      titulo: 'Catar suspende las operaciones en los puertos de Ras Laffan y Mesaieed',
      hecho: 'QatarEnergy ordenó salir a todos los barcos, incluidos los que cargan petróleo y gas, por una "amenaza directa" a los puertos de la región, y no dijo cuándo reabre. Además, un dron dañó una instalación en la zona logística de Wadi Aba Saleel, sin heridos, según el Ministerio del Interior (Doha News).',
      estado: 'confirmado',
      fuente: { nombre: 'Doha News', url: 'https://dohanews.co/qatarenergy-suspends-all-port-operations-amid-renewed-u-s-israel-war-on-iran/' },
      fuente2: { nombre: 'Türkiye Today', url: 'https://www.turkiyetoday.com/region/qatarenergy-halts-ras-laffan-mesaieed-ports-orders-all-vessels-out-3235738' },
      lugar: 'Ras Laffan, Catar', punto: 'Ras Laffan', lat: 25.91, lon: 51.58,
    },
    {
      id: 'eeuu-ormuz-apoyo', revision: 6, hora: '2 ene, antes de las 5:37', categoria: 'eeuu',
      titulo: 'Estados Unidos suspende su apoyo a los barcos que cruzan Ormuz, según Bloomberg',
      hecho: 'Les avisó a los armadores que no recomienda cruzar y que no puede garantizar la seguridad de los barcos ni de las tripulaciones. El Comando Central no respondió de inmediato a la consulta (Bloomberg).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Bloomberg, vía Business Standard', url: 'https://www.business-standard.com/world-news/us-suspends-transit-support-for-strait-of-hormuz-as-iran-strikes-resume-127010200426_1.html' },
      fuente2: { nombre: "L'Orient Today", url: 'https://today.lorientlejour.com/article/1559357/us-israel-strike-iran-explosions-heard-in-tehran-isfahan-and-mashhad-live.html' },
      ...ORMUZ,
    },
    {
      id: 'terreno-shazand', revision: 6, hora: '2 ene, antes de las 5:30', categoria: 'terreno',
      titulo: 'Irán dice que atacaron la petroquímica de Shazand',
      hecho: 'La agencia oficial IRNA habla de ocho víctimas entre muertos y heridos, sin separar las cifras (Roya News). Las autoridades no detallaron el daño ni si la planta sigue en marcha (Clash Report).',
      estado: 'segun-iran',
      fuente: { nombre: 'Roya News', url: 'https://en.royanews.tv/news/77873/US-%E2%80%99Israeli%E2%80%99-strikes-hit-major-Iranian-petrochemical-plant,-eight-casualties-reported' },
      fuente2: { nombre: 'Clash Report', url: 'https://clashreport.com/world/articles/u-s-and-israeli-strikes-target-shazand-petrochemical-complex-in-central-iran-4v18dkcrmzi' },
      lugar: 'Shazand, Irán', punto: 'Shazand', lat: 33.93, lon: 49.41,
    },
    {
      id: 'terreno-embajadas', revision: 6, hora: '2 ene, antes de las 4:51', categoria: 'terreno',
      titulo: 'Drones alcanzan la embajada de Estados Unidos en Riad y atacan la de Bagdad',
      hecho: "En Riad hubo un incendio, según un diplomático occidental (AFP). El ejército iraquí contó cinco ataques con drones contra la de Bagdad (L'Orient Today). No se informaron víctimas en la de Riad.",
      estado: 'confirmado',
      fuente: { nombre: 'AFP, vía ARY News', url: 'https://arynews.tv/us-embassies-in-riyadh-and-baghdad-hit-by-drones' },
      fuente2: { nombre: 'HUM News', url: 'https://www.humenglish.com/news/1001845/drone-attacks-target-us-embassies-in-saudi-arabia-iraq' },
      lugar: 'Riad', lat: 24.68, lon: 46.62,
    },
    {
      id: 'terreno-dubai', revision: 6, hora: '2 ene, 2:41', categoria: 'terreno',
      titulo: 'Un muerto y dos heridos en Dubái por los restos de una intercepción',
      hecho: 'El muerto es un ciudadano indio. Los restos cayeron sobre un edificio de Nad Al Sheba, según la Oficina de Medios de Dubái (CBS News).',
      estado: 'confirmado',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/us-airstrikes-iran-trump-tehran/' },
      fuente2: { nombre: 'Stars and Stripes', url: 'https://www.stripes.com/theaters/middle_east/2027-01-02/iran-retaliation-strikes-us-forces-23925253.html' },
      lugar: 'Dubái', lat: 25.16, lon: 55.33,
    },
    {
      id: 'iran-petroleros', revision: 6, hora: '2 ene, 2:24', categoria: 'iran',
      titulo: 'Irán prohíbe a los petroleros atracar en los puertos del Golfo',
      hecho: 'La Guardia Revolucionaria dijo que rige desde las 10:30 de Montevideo del sábado, en el golfo Pérsico y el golfo de Omán (EFE). La terminal que no obedezca será un "blanco legítimo" (Reuters).',
      estado: 'confirmado',
      fuente: { nombre: 'Reuters, vía The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/irgc-bans-oil-tankers-from-docking-at-persian-gulf-and-gulf-of-oman-terminals/' },
      fuente2: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2027/01/02/la-guardia-irani-prohibe-a-buques-petroleros-el-atraque-en-el-golfo-persico-y-de-oman/' },
      ...ORMUZ,
    },
    {
      id: 'terreno-fordo', revision: 6, hora: '2 ene, 1:24', categoria: 'terreno',
      titulo: 'Irán dice que atacaron la planta nuclear de Fordo',
      hecho: 'Los medios estatales dicen que no hay riesgo de fuga. Irán le informó del ataque al OIEA, el organismo nuclear de la ONU, que dice que no se informó un aumento de la radiación fuera del sitio (CBS News).',
      estado: 'segun-iran',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/us-airstrikes-iran-trump-tehran/' },
      lugar: 'Fordo, Irán', punto: 'Fordo', lat: 34.88, lon: 51,
    },
    {
      id: 'iran-bagheri', revision: 6, hora: '2 ene, antes de las 0:20', categoria: 'iran',
      titulo: 'Muere Ali Bagheri Kani, exnegociador nuclear, según la agencia iraní Tasnim',
      hecho: 'Era subsecretario del Consejo Supremo de Seguridad Nacional y fue canciller interino en 2024. Tasnim atribuye la muerte a los ataques de Estados Unidos e Israel, y no hay confirmación oficial (Ynet).',
      estado: 'segun-iran',
      fuente: { nombre: 'Ynet', url: 'https://www.ynetnews.com/article/dvtoy92s5' },
      fuente2: { nombre: 'Report', url: 'https://report.az/en/region/tasnim-iran-s-deputy-national-security-council-secretary-ali-bagheri-killed-in-strikes' },
      ...TEHERAN,
    },
    {
      id: 'eeuu-sigue', revision: 6, hora: '1 ene, antes de las 23:45', categoria: 'eeuu',
      titulo: 'Donald Trump dice que los ataques van a seguir y apunta a otro sitio nuclear',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo a Fox News que la operación seguirá "el tiempo que haga falta" y que es muy posible que la montaña Pickaxe sea un blanco (SBS de Corea del Sur, que cita a Reuters). Es una instalación nuclear subterránea a unos 2 km de Natanz.',
      estado: 'confirmado',
      fuente: { nombre: 'SBS', url: 'https://news.sbs.co.kr/english/article.do?news_id=N1008920194' },
      ...MAR,
    },
    {
      id: 'israel-nucleares', revision: 6, hora: '1 ene, 23:24', categoria: 'israel',
      titulo: 'Israel pide a los iraníes alejarse de las instalaciones nucleares',
      hecho: 'Kamal Penhasi, portavoz en persa del ejército israelí, pidió no acercarse, hasta nuevo aviso, a las fábricas militares ni a las instalaciones nucleares de todo el país (The Times of Israel).',
      estado: 'confirmado',
      fuente: { nombre: 'The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/idf-warns-iranians-to-stay-away-from-military-industry-factories-nuclear-sites/' },
      ...ISRAEL,
    },
    {
      id: 'terreno-kuwait', revision: 6, hora: '1 ene, antes de las 23:07', categoria: 'terreno',
      titulo: 'Kuwait activa sus defensas aéreas y acusa a Irán',
      hecho: 'El ejército dijo que respondía a ataques con misiles, que atribuyó a "la agresión iraní criminal", y que las explosiones que se oían eran de las intercepciones (Europa Press).',
      estado: 'confirmado',
      fuente: { nombre: 'Europa Press, vía Infobae', url: 'https://infobae.com/america/agencias/2027/01/02/kuwait-activa-sus-defensas-aereas-ante-ataques-con-misiles-iranies-tras-la-escalada-iniciada-por-eeuu-e-israel' },
      fuente2: { nombre: 'The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/saudi-arabia-says-it-shot-down-5-ballistic-missiles-kuwait-says-it-is-responding-to-threats-from-iran/' },
      lugar: 'Kuwait', lat: 29.38, lon: 47.99,
    },
    {
      id: 'eeuu-moab', revision: 6, hora: '1 ene, antes de las 23:05', categoria: 'eeuu',
      titulo: 'Estados Unidos confirma que lanzó la "madre de todas las bombas" sobre una isla iraní',
      hecho: 'El Comando Central dijo que usó una GBU-43 en una isla que no nombró, sin informar víctimas ni daños. Fuentes dijeron a VOA que es Farsi, en el golfo Pérsico.',
      estado: 'confirmado',
      fuente: { nombre: 'VOA', url: 'https://www.voanews.com/a/us-confirms-mother-of-all-bombs-strike-on-iranian-island-senior-officials-reportedly-killed-in-separate-attacks/8243046.html' },
      corregido: 'El 2 de enero pasó a confirmado, con el comunicado del Comando Central.',
      ...WASH,
    },
    {
      id: 'terreno-arabia', revision: 6, hora: '1 ene, antes de las 23:03', categoria: 'terreno',
      titulo: 'Arabia Saudita dice que destruyó cinco misiles balísticos lanzados por Irán',
      hecho: 'Iban hacia Al Kharj, según el Ministerio de Defensa saudita. Ahí está la base aérea Príncipe Sultán, que aloja a militares de Estados Unidos (AFP, vía Unitel). No se informaron daños ni víctimas.',
      estado: 'confirmado',
      fuente: { nombre: 'AFP, vía Unitel', url: 'https://unitel.bo/noticias/agencias/arabia-saudita-anuncia-que-intercepto-cinco-misiles-balisticos-lanzados-por-iran-FJ25868490' },
      fuente2: { nombre: 'The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/saudi-arabia-says-it-shot-down-5-ballistic-missiles-kuwait-says-it-is-responding-to-threats-from-iran/' },
      lugar: 'Al Kharj, Arabia Saudita', punto: 'Al Kharj', lat: 24.15, lon: 47.31,
    },
    {
      id: 'iran-jalili', revision: 6, hora: '1 ene, antes de las 23:01', categoria: 'iran',
      titulo: 'Muere Saeed Jalili, asesor del líder supremo, según la televisora estatal iraní',
      hecho: 'Era el representante del líder supremo en el Consejo Supremo de Seguridad Nacional, y fue el principal negociador nuclear entre 2007 y 2013. Press TV atribuye la muerte a un ataque de Estados Unidos e Israel; también murieron su esposa y su hijo, según Raja News (Middle East Eye). No se informó dónde fue.',
      estado: 'segun-iran',
      fuente: { nombre: 'Middle East Eye', url: 'https://www.middleeasteye.net/live-blog/live-blog-update/irans-former-nuclear-negotiator-saeed-jalili-and-family-killed-us' },
      fuente2: { nombre: 'Reuters, vía Ynet', url: 'https://www.ynetnews.com/article/t442qbcbl' },
      lugar: 'Irán', lat: 35.69, lon: 51.39,
    },
    {
      id: 'terreno-jordania', revision: 6, hora: '1 ene, antes de las 21:51', categoria: 'terreno',
      titulo: 'Jordania responde a misiles que entraron en su espacio aéreo',
      hecho: 'Mohammad al-Momani, portavoz del gobierno, dijo que las fuerzas armadas respondían a los misiles y que Jordania no permitirá que nadie viole su espacio aéreo (Dawn). No se informó quién los lanzó.',
      estado: 'confirmado',
      fuente: { nombre: 'Dawn', url: 'https://www.dawn.com/live/iran-israel-war' },
      fuente2: LBC,
      lugar: 'Jordania', lat: 31.95, lon: 35.93,
    },
    {
      id: 'terreno-emiratos', revision: 6, hora: '1 ene, 21:28', categoria: 'terreno',
      titulo: 'Emiratos Árabes Unidos activa sus defensas aéreas y alerta a la población',
      hecho: 'El Ministerio de Defensa dijo que los ruidos que se oían eran de sus defensas, que interceptaban amenazas (Dubai Eye). La alerta en los celulares por un posible misil se levantó minutos después, y no se informó quién lo lanzó ni si hubo daños (Gulf News). Antes de las 23:35 hubo una segunda alerta por posibles misiles (Dawn).',
      estado: 'confirmado',
      fuente: { nombre: 'Dubai Eye', url: 'https://www.dubaieye1038.com/news/local/uae-issues-emergency-alert-after-missile-threat/' },
      fuente2: { nombre: 'Gulf News', url: 'https://gulfnews.com/uae/uae-lifts-missile-alert-situation-is-currently-safe-1.500802913' },
      corregido: 'El 2 de enero se agregó la segunda alerta.',
      lugar: 'Emiratos Árabes Unidos', lat: 24.45, lon: 54.38,
    },
    {
      id: 'mashhad', revision: 6, hora: '1 ene, antes de las 20:35', categoria: 'terreno',
      titulo: 'Mashhad: Israel buscaba matar a Mojtaba Jamenei, según tres fuentes',
      hecho: 'Hubo tres explosiones en la segunda ciudad de Irán. Tres fuentes anónimas dijeron a Axios que Israel intentó matar a Mojtaba Jamenei, líder supremo iraní; no se sabe si resultó herido. La televisión estatal de Irán dice que alcanzaron dos edificios civiles (Türkiye Today). Un alto funcionario militar y otro de inteligencia de Estados Unidos también dijeron a CBS News que Mojtaba Jamenei era un blanco. El sábado, Effie Defrin, portavoz del ejército israelí, confirmó que Mojtaba Jamenei era el blanco (The Times of Israel).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Axios', url: 'https://www.axios.com/2027/01/01/khameni-assassination-attempt-israel' },
      fuente2: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/us-airstrikes-iran-trump-tehran/' },
      corregido: 'El 1 de enero a las 23:05 se agregó lo que dijeron dos funcionarios de Estados Unidos a CBS News. El 2 de enero se agregó lo que confirmó el ejército israelí.',
      lugar: 'Mashhad, Irán', punto: 'Mashhad', lat: 36.3, lon: 59.61,
    },
    {
      id: 'iran-respuesta', revision: 6, hora: '1 ene, antes de las 20:20', categoria: 'iran',
      titulo: 'Irán responde con misiles contra Israel',
      hecho: 'El ejército israelí dijo que detectó misiles lanzados desde Irán hacia su territorio (Ynet). Fueron más de 30, con más de una hora de sirenas, sin heridos directos ni daños importantes informados. El servicio de emergencias hospitalizó a 17 personas con heridas leves por caídas camino a los refugios, y atendió a otras 23 (The Times of Israel). A las 23:09, Irán lanzó otra tanda contra el centro y el norte del país (The Times of Israel). El sábado, un hombre de 64 años quedó grave en Jerusalén, al parecer por restos de un misil (elDiario.es).',
      estado: 'confirmado',
      fuente: { nombre: 'Ynet', url: 'https://www.ynetnews.com/article/k6aunqbee' },
      fuente2: { nombre: 'The Times of Israel', url: 'https://www.timesofisrael.com/liveblog_entry/home-front-command-issues-all-clear-after-iranian-missile-volleys-dozens-treated-for-minor-injuries-amid-attacks/' },
      corregido: 'El 1 de enero a las 20:45 se agregó que el ejército israelí detectó los misiles. Después se sumaron la cantidad de misiles y los heridos leves. El 2 de enero se agregaron la tanda de las 23:09 y el herido grave.',
      ...TEHERAN,
    },

    // En el terreno
    {
      id: 'mashhad-victimas', revision: 5, hora: '1 ene, antes de las 21:48', categoria: 'terreno',
      titulo: 'Al menos 2 muertos y 20 heridos en Mashhad, según la agencia iraní Fars',
      hecho: 'Es un conteo preliminar de la agencia, que es semioficial, a partir de un periodista que vio el rescate. Dos edificios residenciales se derrumbaron en el distrito de Javadiyeh y quedaba gente bajo los escombros (CNN Chile).',
      estado: 'segun-iran',
      fuente: { nombre: 'CNN Chile', url: 'https://www.cnnchile.com/mundo/iran-explosiones-teheran-mashhad-muertos-corte-internet/' },
      lugar: 'Mashhad, Irán', punto: 'Mashhad', lat: 36.3, lon: 59.61,
    },
    {
      id: 'terreno-irak', revision: 4, hora: '1 ene, antes de las 21:32', categoria: 'terreno',
      titulo: 'Atacan cuatro lugares en Irak, entre ellos la jefatura de las milicias en Bagdad',
      hecho: 'El mando militar iraquí informó ataques contra tres sedes de las Fuerzas de Movilización Popular, la alianza oficial de milicias, en la Zona Verde de Bagdad, Akashat y Tuz Khurmatu, y contra un centro religioso chiita en Karbala, sin decir quién los hizo (Shafaq). La alianza habla de muertos y heridos, sin dar cifras (INA).',
      estado: 'confirmado',
      fuente: { nombre: 'INA', url: 'https://ina.iq/ar/security/284484-.html' },
      fuente2: { nombre: 'Shafaq', url: 'https://www.shafaq.com/ar/%D8%A3%D9%85%D9%80%D9%86/%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82-%D9%8A%D8%B9%D9%84%D9%86-%D8%AA%D8%B9%D8%B1%D8%B6%D9%87-%D9%84%D9%804-%D8%A7%D8%B9%D8%AA%D8%AF%D8%A7-%D8%A7%D8%AA-%D8%BA%D8%A7%D8%B4%D9%85%D8%A9' },
      lugar: 'Bagdad', lat: 33.31, lon: 44.37,
    },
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
      id: 'eeuu-centcom', revision: 4, hora: '', categoria: 'eeuu',
      titulo: 'El Comando Central anuncia "grandes operaciones de combate" contra la Guardia Revolucionaria',
      hecho: 'El comunicado dice que las operaciones están en curso y les pide a los civiles iraníes quedarse adentro y lejos de la Guardia Revolucionaria. No da blancos ni plazos.',
      estado: 'confirmado',
      fuente: { nombre: 'DVIDS', url: 'https://www.dvidshub.net/video/1034784/centcom-initiates-major-combat-operations-against-irans-islamic-revolutionary-guard-corps-irgc' },
      ...WASH,
    },
    {
      id: 'eeuu-duracion', revision: 4, hora: '', categoria: 'eeuu',
      titulo: 'El ataque va a durar días, según un alto funcionario de Estados Unidos',
      hecho: 'Lo dijo un funcionario anónimo. Participan cientos de aviones de combate de los dos países, y bombarderos B-1 volaron más de 15 horas desde Estados Unidos, según otro funcionario que habló con Axios. Gadi Eisenkot, primer ministro de Israel, dijo que "podría ser un esfuerzo prolongado" (The Jerusalem Post).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'The Jerusalem Post', url: 'https://jpost.com/middle-east/iran-news/article-920074' },
      ...WASH,
    },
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
      id: 'israel-confirma', revision: 2, hora: '1 ene, antes de las 20:35', categoria: 'israel',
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
      id: 'iran-guardia', revision: 4, hora: '1 ene, antes de las 21:51', categoria: 'iran',
      titulo: 'La Guardia Revolucionaria dice que atacó blancos de Estados Unidos e Israel',
      hecho: 'Anunció una primera oleada de misiles y drones, y dijo que los ataques contra Irán no lograron sus objetivos, sin dar pruebas (Iran International). No nombró los blancos.',
      estado: 'segun-iran',
      fuente: { nombre: 'Iran International', url: 'https://www.iranintl.com/en/liveblog/202612267802' },
      fuente2: { nombre: 'TASS', url: 'https://tass.com/world/2244199' },
      ...TEHERAN,
    },
    {
      id: 'iran-gobierno', revision: 4, hora: '1 ene, antes de las 21:48', categoria: 'iran',
      titulo: 'Irán dice que su gobierno sigue en funciones y no aclara cómo está Mojtaba Jamenei',
      hecho: 'El Consejo Supremo de Seguridad Nacional dijo que Mojtaba Jamenei, líder supremo, había aprobado de antemano cómo gobernar el país en guerra (APA, que cita a Tasnim). El comunicado no menciona las versiones de que fue un blanco, y promete llevar la guerra fuera de sus fronteras (IntelliNews).',
      estado: 'segun-iran',
      fuente: { nombre: 'IntelliNews', url: 'https://www.intellinews.com/iran-vows-cross-border-war-silent-on-khamenei-after-strikes/' },
      fuente2: { nombre: 'APA', url: 'https://en.apa.az/asia/tasnim-mojtaba-khamenei-approved-wartime-governance-procedures-for-iran-in-advance-545718' },
      ...TEHERAN,
    },
    {
      id: 'iran-internet', revision: 4, hora: '', categoria: 'iran',
      titulo: 'Irán queda casi sin internet',
      hecho: 'La conexión cayó al 8% de lo normal, según NetBlocks, que vigila la red en el mundo. Las autoridades iraníes no explicaron el corte ni dijeron cuánto va a durar (IntelliNews).',
      estado: 'confirmado',
      fuente: { nombre: 'IntelliNews', url: 'https://www.intellinews.com/iran-internet-connectivity-falls-to-8-as-strikes-resume/' },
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
    'Cuántas víctimas hay en Irán: CNN contaba al menos 37 muertos, con datos de medios afines al Estado iraní (ABC de Australia), y las autoridades provinciales informaron 13 en Fars (Channels Television) y 10 en Isfahán (APA).',
    'Si murió Mojtaba Jamenei, líder supremo de Irán: Israel lo cree, según Axios, su ejército todavía lo revisa (The Times of Israel), y Abbas Araghchi, ministro de Relaciones Exteriores iraní, dice que está vivo, según The Guardian (Demócrata).',
    'Si Irán alcanzó alguna base de Estados Unidos: Arabia Saudita dice que destruyó los cinco misiles que iban hacia Al Kharj, donde está la base Príncipe Sultán (AFP), y no encontramos una confirmación de Washington.',
    'Quién lanzó lo que interceptó Emiratos Árabes Unidos, y contra qué iba.',
    'Quién atacó los cuatro lugares de Irak, y cuántos muertos y heridos hubo.',
    "Qué daño hubo en Fordo, y si atacaron otras instalaciones nucleares: Donald Trump le dijo a The New York Times que la montaña Pickaxe todavía no había sido alcanzada (L'Orient Today).",
    'Cuándo reabren los puertos de Ras Laffan y Mesaieed: QatarEnergy no dio fecha (Doha News).',
    'Cuánto va a durar: un alto funcionario de Estados Unidos habla de días, y Gadi Eisenkot, primer ministro de Israel, de un esfuerzo que podría ser prolongado (The Jerusalem Post).',
    'Qué muestra la inteligencia que Donald Trump dice haber desclasificado.',
    'Si salieron misiles desde Kuwait e Irak, como afirma la agencia iraní Fars, que cita fuentes árabes (APA).',
    'Qué dirá Uruguay: a las 20:30 no encontramos un comunicado de Cancillería sobre este ataque.',
  ],

  viene: [
    { cuando: '2 ene, 10:30', texto: 'Empieza a regir la prohibición iraní a los petroleros en los puertos del Golfo (EFE).' },
    { cuando: '2 ene, 11:00', texto: 'Donald Trump da una conferencia de prensa en Mar-a-Lago sobre el ataque, con Pete Hegseth, secretario de Guerra; Dan Caine, jefe del Estado Mayor Conjunto, y John Ratcliffe, director de la CIA (EFE).' },
    { cuando: '3 ene, 5:30', texto: 'Vence el cierre del espacio aéreo de Irán, que ya se extendió una vez (The Peninsula).' },
    { cuando: '3 ene, 14:00', texto: 'Asume el nuevo Congreso de Estados Unidos, con mayoría demócrata en las dos cámaras. Hakeem Jeffries prometió votar el fin de la guerra con Irán en las primeras 100 horas (Politico).' },
    { cuando: '3 ene, 15:00', texto: 'Vence en Israel la prohibición de clases, reuniones y trabajo no esencial, salvo que la extiendan (EFE).' },
    { cuando: '4 ene', texto: 'Primer lunes de mercados después del ataque: el Brent había cerrado 2026 en US$ 90,33 (The Rio Times).' },
    { cuando: 'Semana del 4 ene', texto: 'Los demócratas de la Cámara de Representantes impulsarán una ley vinculante para terminar la guerra, según Hakeem Jeffries, su líder (Reuters).' },
  ],

  lectura: 'Donald Trump, presidente de Estados Unidos, atacó Irán a dos días de que asuma un Congreso cuyos líderes prometen votar el fin de la guerra (Politico). El calendario cambia el costo de lo que sigue: el ataque de este viernes lo ordenó pese a las objeciones de varios funcionarios (Axios, vía International Business Times), y desde el domingo cada bombardeo va a tener que defenderse ante una mayoría adversa. Si en Mashhad buscaban a Mojtaba Jamenei, líder supremo de Irán, como dicen tres fuentes de Axios, Washington e Israel repiten la apuesta de febrero, cuando murió Alí Jamenei, su hijo ocupó el cargo y la guerra siguió diez meses. Irán llega más aislado, con sus puertos bloqueados, y conserva Ormuz, que es lo que más se siente lejos de Medio Oriente. Es probable que su respuesta se mida en petroleros tanto como en misiles. El barril ya había subido 7% el jueves, cuando el ataque todavía era un rumor.',
};

export default ESPECIAL;
