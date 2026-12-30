/**
 * Especial Cuba: seguimiento del ataque de Estados Unidos a Cuba (28/12/2026).
 *
 * PROTOTIPO, sin publicar. Las entradas salen de la ronda de la mañana y de la
 * búsqueda de las 8:00; antes de publicar, cada una pasa por la verificación
 * del Monitor. Las marcadas con `verificar` necesitan fuente primaria.
 *
 * Una entrada con `verificar` no se ve en la web (salvo con `borrador`) hasta
 * tener su fuente primaria.
 *
 * Cómo se usa:
 * - `activo` prende la pestaña "Cuba" del menú y la franja de la portada.
 *   En `false`, las dos desaparecen y la página queda como archivo.
 * - Cada actualización (una por hora) suma una revisión con su hora de
 *   Montevideo y lo que cambió, y las entradas nuevas llevan su número. La web
 *   muestra solo "Actualizado a las HH:MM" y la marca "Nuevo": las revisiones
 *   y sus `cambios` son de uso interno. Nada se borra: una
 *   entrada corregida guarda `corregido` con la explicación.
 * - `estado` es sobre el contenido: "confirmado" (lo reconocen las dos partes
 *   o lo vio una fuente independiente), "segun-eeuu" y "segun-cuba" (lo dice
 *   una parte y nadie más lo comprobó), "sin-confirmar".
 */

export type Categoria = 'eeuu' | 'cuba' | 'diplomacia' | 'terreno' | 'uruguay' | 'antes';
export type Estado = 'confirmado' | 'segun-eeuu' | 'segun-cuba' | 'sin-confirmar';

export interface Entrada {
  id: string;
  revision: number;
  /** Hora de Montevideo del hecho, si se sabe. Vacía: la página muestra "antes de las HH:MM" con la hora de la revisión. */
  hora: string;
  categoria: Categoria;
  titulo: string;
  hecho: string;
  estado: Estado;
  fuente: { nombre: string; url: string };
  /** Segunda fuente enlazada, cuando sostiene una parte del texto. */
  fuente2?: { nombre: string; url: string };
  lugar: string;
  lat: number;
  lon: number;
  /** Necesita fuente primaria antes de publicar. */
  verificar?: string;
  corregido?: string;
  /** Nombre del punto en el globo cuando no es la última parte de `lugar`. */
  punto?: string;
}

export interface Revision {
  n: number;
  /** AAAA-MM-DDTHH:MM, hora de Montevideo */
  hora: string;
  cambios: string[];
}

export const CATEGORIAS: Record<Categoria, string> = {
  eeuu: 'Estados Unidos',
  cuba: 'Cuba',
  diplomacia: 'Reacciones',
  terreno: 'En el terreno',
  uruguay: 'Uruguay',
  antes: 'Antes del ataque',
};

export const ESTADOS: Record<Estado, string> = {
  confirmado: 'Confirmado',
  'segun-eeuu': 'Según Estados Unidos',
  'segun-cuba': 'Según Cuba',
  'sin-confirmar': 'Sin confirmar',
};

const HAB = { lat: 23.136, lon: -82.359 };
const CASABLANCA = { lat: 23.147, lon: -82.338 };
const WASH = { lat: 38.897, lon: -77.036 };

export const ESPECIAL_CUBA = {
  activo: true,
  /** Prototipo: muestra las notas de verificación pendientes. En false no se ven. */
  borrador: false,
  slug: 'cuba',
  titulo: 'Ataque a Cuba: todo lo que debés saber, con análisis hora a hora',
  bajada: 'Todo lo que tenés que saber, con análisis estratégico: la lectura de Martín Sarthou, lo confirmado, lo que falta saber y lo que viene. Se actualiza cada hora.',
  desde: '2026-12-28',
  foco: CASABLANCA,

  revisiones: [
    {
      n: 1,
      hora: '2026-12-28T08:20',
      cambios: [
        'Primera revisión: el ataque al puerto de La Habana, lo que dice Washington y la primera respuesta de La Habana.',
        'Uruguay rechaza la acción militar unilateral de Estados Unidos y pide desescalar.',
        'Primeras reacciones: China, Brasil e Irán.',
      ],
    },
    {
      n: 2,
      hora: '2026-12-28T09:41',
      cambios: [
        'Díaz-Canel habla en X: "golpe limitado", un herido, las FAR en disposición combativa y los consejos de defensa activados.',
        'Corregidas "Díaz-Canel todavía no habló" y "Sin cifra de víctimas".',
        'Jamaica y Antigua y Barbuda preparan la evacuación voluntaria de sus estudiantes en Cuba.',
        'En viene: conferencia de prensa de Trump a las 11:30, según Fox News.',
      ],
    },
    {
      n: 3,
      hora: '2026-12-28T09:57',
      cambios: [
        'Se publica la lectura de Martín Sarthou.',
      ],
    },
    {
      n: 4,
      hora: '2026-12-28T10:45',
      cambios: [
        'Ocho entradas nuevas: llamados de Rubio, 32 bombas, embajada, vuelos, Cuesta Morúa, Cancillería de China, Macron y Colombia.',
        'Se ven con fuente nueva Rusia, México, el diésel incautado y la Caricom.',
        'En lo que no sabemos: con quién habló Rubio, en lugar de si hay un canal abierto.',
        'En viene: acto en la Tribuna Antiimperialista a las 16:00.',
      ],
    },
    {
      n: 5,
      hora: '2026-12-28T11:01',
      cambios: [
        'Ampliada la entrada de la embajada de Estados Unidos con el texto de su alerta de seguridad, ahora la fuente.',
      ],
    },
    {
      n: 6,
      hora: '2026-12-28T11:40',
      cambios: [
        'Cuba rompe relaciones diplomáticas con Estados Unidos, niega haber dialogado con Washington y pide una convocatoria urgente de la ONU.',
        'Corregidas "Trump dice que Cuba quiere hablar" y la llamada de Rubio: el canciller cubano negó el diálogo.',
        'En lo que no sabemos: contactos entre Washington y La Habana, plazo de los diplomáticos y respuesta militar.',
      ],
    },
    {
      n: 7,
      hora: '2026-12-28T12:17',
      cambios: [
        'Conferencia de Donald Trump en Mar-a-Lago: "éxito total" y Cuba como base "para potencias extranjeras".',
        'Sale de viene la conferencia de las 11:30, que ya pasó.',
      ],
    },
    {
      n: 8,
      hora: '2026-12-28T12:23',
      cambios: [
        'Corregida la entrada sobre nuevos ataques: Trump dijo a NBC News que "podría haber más".',
      ],
    },
    {
      n: 9,
      hora: '2026-12-28T12:24',
      cambios: [
        'Trump dice que Rubio presentó a los líderes cubanos un esquema para el futuro de la isla.',
        'En lo que no sabemos: los contactos los afirman Trump y NBC News, el canciller cubano los niega.',
      ],
    },
    {
      n: 10,
      hora: '2026-12-28T12:49',
      cambios: [
        'Trump pone un plazo sin fecha: hablar "por un periodo corto de tiempo" y después actuar.',
        'Detalles de la operación según Dan Caine, condena de António Guterres y anuncio de Tim Kaine sobre los poderes de guerra.',
        'En lo que no sabemos: cuánto dura el "periodo corto". En viene: nuevo Congreso de Estados Unidos el 3 de enero.',
      ],
    },
    {
      n: 11,
      hora: '2026-12-28T13:06',
      cambios: [
        'Título y bajada nuevos: "Cuba: qué busca Washington y qué puede pasar ahora".',
        'La lectura de Martín Sarthou pasa al principio de la página, sin cambios en el texto.',
      ],
    },
    {
      n: 12,
      hora: '2026-12-28T13:08',
      cambios: [
        'En Uruguay: declaraciones del Partido Nacional y del Partido Colorado.',
      ],
    },
    {
      n: 13,
      hora: '2026-12-28T13:42',
      cambios: [
        'Trump dice que "puede que vayamos hasta el final" y anuncia conversaciones con dirigentes cubanos para el 28 y el 29.',
        'Javier Milei respalda el ataque.',
        'En viene: las conversaciones del 28 y 29 de diciembre.',
      ],
    },
    {
      n: 14,
      hora: '2026-12-28T13:42',
      cambios: [
        'Trump responde a Claudia Sheinbaum: México está "totalmente controlado por los cárteles".',
      ],
    },
    {
      n: 15,
      hora: '2026-12-28T13:44',
      cambios: [
        'México busca una postura común de la CELAC, que preside Uruguay.',
      ],
    },
    {
      n: 16,
      hora: '2026-12-28T13:50',
      cambios: [
        'Trump dice que "la fase 1 no es el final" y que no pone plazos.',
        'En lo que no sabemos: cuánto dura el "periodo corto", si Trump mismo dice que no pone plazos.',
        'Correcciones: México "busca" una postura común de la CELAC; se nombra la transcripción en la entrada de Trump sobre México.',
      ],
    },
    {
      n: 17,
      hora: '2026-12-28T13:56',
      cambios: [
        'Se actualiza el pedido de Cuba a la ONU: lo presentó el embajador Ernesto Soberón Guzmán.',
        'En lo que no sabemos: cuándo se reúne el Consejo de Seguridad.',
      ],
    },
    {
      n: 18,
      hora: '2026-12-28T14:12',
      cambios: [
        'Título nuevo en la primera entrada de Cuba en la ONU, sin cambios en el texto.',
      ],
    },
    {
      n: 19,
      hora: '2026-12-28T15:14',
      cambios: [
        'Estados Unidos extiende hasta el martes 29 a las 11:00 la prohibición de volar sobre Cuba.',
        'Brian Fitzpatrick pide votar ya una resolución de poderes de guerra; Ursula von der Leyen y António Costa se pronuncian.',
      ],
    },
    {
      n: 20,
      hora: '2026-12-28T15:20',
      cambios: [
        'En Uruguay: declaración del Partido Independiente y posición de Gerardo Sotelo.',
      ],
    },
    {
      n: 21,
      hora: '2026-12-28T15:24',
      cambios: [
        'La entrada del Partido Independiente enlaza también a El Observador.',
      ],
    },
    {
      n: 22,
      hora: '2026-12-28T15:45',
      cambios: [
        'Rusia y China piden una reunión de emergencia del Consejo de Seguridad.',
        'Chuck Schumer anuncia una resolución de poderes de guerra y quiere que Marco Rubio y Pete Hegseth declaren.',
        'En lo que no sabemos: Rusia y China se suman al pedido de reunión del Consejo.',
      ],
    },
    {
      n: 23,
      hora: '2026-12-28T16:01',
      cambios: [
        'De viene sale el acto en la Tribuna Antiimperialista, convocado para las 16:00.',
      ],
    },
    {
      n: 24,
      hora: '2026-12-28T16:42',
      cambios: [
        'Díaz-Canel dice que Cuba "nunca atacará a Estados Unidos", pero que se defenderá.',
        'La oposición cubana denuncia cuatro arrestos (sin confirmar). En Uruguay, el mensaje de Yamandú Orsi.',
        'En lo que no sabemos: qué haría Cuba ante otro ataque, en lugar de si dará una respuesta militar.',
      ],
    },
    {
      n: 25,
      hora: '2026-12-28T18:05',
      cambios: [
        'Díaz-Canel habla ante miles de personas en La Habana y niega el diálogo con Washington.',
        'El Consejo de Seguridad de la ONU se reúne el martes 29 a las 12:00, según la misión rusa: en la entrada de Rusia y China y en lo que viene.',
        'En lo que no sabemos: qué puede salir del Consejo, y Díaz-Canel también niega los contactos.',
      ],
    },
    {
      n: 26,
      hora: '2026-12-28T19:02',
      cambios: [
        'Trump dice que la inteligencia no indicaba un ataque inminente; Schumer, que nadie mostró una amenaza.',
        'En lo que no sabemos: qué pruebas tiene Washington sobre los drones cubanos.',
        'En lo que viene: la resolución de poderes de guerra en la semana del 4 de enero y la audiencia con Rubio del 27.',
      ],
    },
    {
      n: 27,
      hora: '2026-12-28T19:33',
      cambios: [
        'Analistas que vieron las fotos de los drones dicen que no serían una amenaza urgente.',
        'Díaz-Canel mantuvo la disposición a un diálogo "entre iguales": se suma a "nunca atacará".',
      ],
    },
    {
      n: 28,
      hora: '2026-12-28T19:40',
      cambios: [
        'Uruguay informa que se evalúa una reunión de urgencia de la CELAC, sin definir.',
        'Dan Caine confirma refuerzos en Guantánamo antes del ataque.',
        'En lo que no sabemos: si habrá reunión de la CELAC o del Grupo de 77 más China.',
      ],
    },
    {
      n: 29,
      hora: '2026-12-28T20:39',
      cambios: [
        'Embajada de Estados Unidos: no hubo reducción de personal antes del ataque ni hay una evacuación en marcha, según NBC News.',
        'En lo que viene: sesión clasificada del Comité de Inteligencia del Senado, el 5 de enero.',
      ],
    },
    {
      n: 30,
      hora: '2026-12-28T21:48',
      cambios: [
        'Reuters verificó daños en al menos seis edificios del puerto: entrada nueva, y cambian la del programa de drones y lo que no sabemos.',
        'Brasil, Canadá y México ofrecen facilitar el diálogo. Brasil condena el ataque.',
      ],
    },
    {
      n: 31,
      hora: '2026-12-28T22:28',
      cambios: [
        'Panamá se ofrece como sede de un encuentro entre Washington y La Habana.',
        'En lo que viene: la ONU confirma la sesión del 29, y entra la cena del Escudo de las Américas en Mar-a-Lago.',
        'Corrección en la declaración de Brasil, Canadá y México: la preocupación es por la situación en Cuba tras los ataques.',
      ],
    },
    {
      n: 32,
      hora: '2026-12-29T07:50',
      cambios: [
        'CNN: cuatro fuentes anónimas que conocen los informes de inteligencia ven rudimentarios los drones cubanos (sin confirmar).',
        'La Unión Europea pide "máxima contención" sin condenar, y Eslovaquia no firma.',
      ],
    },
    {
      n: 33,
      hora: '2026-12-29T08:41',
      cambios: [
        'Washington dice que habla con La Habana sobre una salida ordenada del personal de su embajada.',
        'ABC News: Marco Rubio dijo a legisladores que un ataque preventivo no requiere pruebas de una amenaza inminente (sin confirmar).',
        'El Reino Unido no apoya el ataque y dice que no vio pruebas que lo justifiquen.',
        'El ataque también dañó viviendas cercanas al astillero de Casablanca (EFE).',
        'En lo que no se sabe, cambia la línea de los contactos entre Washington y La Habana.',
      ],
    },
    {
      n: 34,
      hora: '2026-12-29T09:59',
      cambios: [
        'La Nación: Uruguay no logró consenso en la CELAC para una declaración sobre Cuba (sin confirmar).',
        'Estados Unidos sube del nivel 2 al 3 su alerta de viaje a Cuba.',
        'En lo que no se sabe, cambia la línea del plazo de los diplomáticos: La Habana todavía no lo fijó, según ABC News.',
      ],
    },
    {
      n: 35,
      hora: '2026-12-29T10:41',
      cambios: [
        'La televisión estatal cubana identifica al herido: Armando Iznaga Pérez, custodio de una empresa militar.',
        'Fox News: los diplomáticos de Estados Unidos podrían tener entre 72 y 96 horas para irse (sin confirmar).',
        'The Washington Post cuenta al menos ocho edificios dañados en el puerto de La Habana.',
        'En lo que no se sabe, cambian las líneas de las víctimas y del plazo de los diplomáticos.',
      ],
    },
    {
      n: 36,
      hora: '2026-12-29T10:44',
      cambios: [
        'Nueva lectura de Martín Sarthou.',
      ],
    },
    {
      n: 37,
      hora: '2026-12-29T10:49',
      cambios: [
        'The Washington Post no vio armas ni drones en las imágenes que examinó.',
      ],
    },
    {
      n: 38,
      hora: '2026-12-29T12:07',
      cambios: [
        'Estados Unidos extiende por segunda vez la prohibición de volar sobre Cuba, hasta el martes 29 a las 16:00 de Montevideo.',
        'El Kremlin dice que Donald Trump no le avisó a Vladimir Putin del ataque (sin confirmar).',
        'En lo que viene, el vencimiento de la prohibición de vuelos, el 29 de diciembre a las 16:00.',
      ],
    },
    {
      n: 39,
      hora: '2026-12-29T12:41',
      cambios: [
        'António Guterres pide al Consejo de Seguridad que proteja a los cubanos de la escalada.',
        'Mike Waltz dice que Donald Trump no dejará que Cuba sea "los hutíes del Caribe".',
        'Sale de lo que viene la sesión del Consejo de Seguridad de las 12:00, que ya empezó.',
      ],
    },
    {
      n: 40,
      hora: '2026-12-29T13:15',
      cambios: [
        'Vladimir Putin llama a Miguel Díaz-Canel y le expresa "firme solidaridad", según el Kremlin.',
        'En lo que viene, la cena del Escudo de las Américas pasa a las 20:45 y se suman los países que mandan representantes.',
      ],
    },
    {
      n: 41,
      hora: '2026-12-29T13:42',
      cambios: [
        'Mike Waltz muestra en la ONU fotos de supuestos drones submarinos cubanos, sin verificación independiente.',
        'Encuesta de The Washington Post: el 58% de los estadounidenses se opone al ataque y el 27% lo apoya.',
        'José Daniel Ferrer, opositor cubano exiliado, respalda ante el Consejo de Seguridad las medidas de Estados Unidos.',
        'En lo que no se sabe, cambia la línea sobre las pruebas de Washington.',
        'La llamada de Vladimir Putin pasa de "Confirmado" a "Sin confirmar".',
      ],
    },
    {
      n: 42,
      hora: '2026-12-29T14:40',
      cambios: [
        'Cuba niega en el Consejo de Seguridad tener armas para atacar a Estados Unidos.',
        'Colombia y Cuba se cruzan en el Consejo de Seguridad.',
        'La llamada de Vladimir Putin vuelve a "Confirmado": también la informó Miguel Díaz-Canel.',
        'La entrada de Rusia y China ya no anuncia la sesión del Consejo: empezó el martes 29.',
      ],
    },
    {
      n: 43,
      hora: '2026-12-29T14:43',
      cambios: [
        'Cambia la última oración de la lectura: la sesión del Consejo de Seguridad va con fecha y en pasado.',
      ],
    },
    {
      n: 44,
      hora: '2026-12-29T15:40',
      cambios: [
        'Dieciocho senadores demócratas exigen por carta a Donald Trump que frene los ataques a Cuba.',
        'Plazo de los diplomáticos: un funcionario del Departamento de Estado dijo a EFE que Cuba no fijó ninguno.',
        'En lo que no se sabe, cambia la línea sobre ese plazo.',
        'En lo que viene, el informe al Congreso del 30 de diciembre y la respuesta que piden los senadores para el 4 de enero.',
      ],
    },
    {
      n: 45,
      hora: '2026-12-29T16:37',
      cambios: [
        'Cambia el título sobre el plazo de los diplomáticos: suma que, según un funcionario de Washington, Cuba no fijó ninguno.',
      ],
    },
    {
      n: 46,
      hora: '2026-12-29T16:42',
      cambios: [
        'Estados Unidos extiende hasta el miércoles 30 a las 16:00 la prohibición de volar y la reduce al este de Cuba.',
        'El Consejo de Seguridad termina su sesión sobre Cuba sin medidas ni votación.',
        'En lo que no se sabe, la sesión de emergencia de la Asamblea General reemplaza a la línea sobre el Consejo de Seguridad.',
        'En lo que viene, el nuevo vencimiento de la prohibición de volar reemplaza al del martes 29.',
      ],
    },
    {
      n: 47,
      hora: '2026-12-29T17:55',
      cambios: [
        'Reuters: la inteligencia de Estados Unidos no indica que Cuba pueda atacarlo con drones, según dos funcionarios sin identificar.',
        'En lo que viene, la reunión del Escudo de las Américas pasa a las 20:30, con cena a las 21:30.',
        'El punto del mapa de la prohibición de volar pasa de La Habana a Santiago de Cuba.',
      ],
    },
    {
      n: 48,
      hora: '2026-12-29T19:09',
      cambios: [
        'Washington pidió a Cuba ceder el control de grandes empresas estatales antes del ataque, según USA Today.',
        'Uruguay rechaza el ataque ante el Consejo de Seguridad de la ONU.',
        'De lo que viene sale la concentración del Frente Amplio de las 18:30.',
        'En lo que viene, se completa la lista de asistentes a la reunión de Mar-a-Lago.',
      ],
    },
    {
      n: 49,
      hora: '2026-12-29T20:27',
      cambios: [
        'Cientos de personas protestan frente a la Embajada de Estados Unidos en Montevideo contra el ataque a Cuba.',
      ],
    },
    {
      n: 50,
      hora: '2026-12-29T20:45',
      cambios: [
        'La OEA pide moderación y no condena el ataque a Cuba.',
        'En lo que viene, Nayib Bukele se suma a los asistentes a la reunión de Mar-a-Lago.',
      ],
    },
    {
      n: 51,
      hora: '2026-12-29T21:46',
      cambios: [
        'Washington dice que avisó a Cuba por cinco vías que no venía otro ataque, según el senador Chris Coons.',
        'En lo que no se sabe, si La Habana recibió ese mensaje y por qué vías.',
      ],
    },
    {
      n: 52,
      hora: '2026-12-29T22:16',
      cambios: [
        'Marco Rubio habló con un nieto de Raúl Castro tras el ataque, según The New York Times.',
        'Donald Trump se reserva "todas las opciones" contra Cuba ante sus aliados de la región.',
        'Donald Trump dice que parte de la tecnología de armas cubana "podría" ser de Irán.',
        'Salen de lo que viene las conversaciones del 28 y 29 de diciembre y la reunión de Mar-a-Lago.',
      ],
    },
    {
      n: 53,
      hora: '2026-12-30T08:21',
      cambios: [
        'Los aliados de Donald Trump reconocen sus "preocupaciones de seguridad" sobre Cuba, sin mencionar el ataque.',
        'Luiz Inácio Lula da Silva llama a Miguel Díaz-Canel y critica la omisión del Consejo de Seguridad.',
        'China advierte que el abuso de la fuerza contra Cuba "abrirá la caja de Pandora".',
      ],
    },
    {
      n: 54,
      hora: '2026-12-30T08:43',
      cambios: [
        'México evaluaría dar refugio a funcionarios cubanos, según fuentes de Reuters.',
        'Cubalex cuenta 38 incidentes represivos en Cuba el día del ataque.',
        'Copa vuelve a volar a Cuba y las aerolíneas de Estados Unidos prevén hacerlo el 2 de enero.',
        'En lo que viene, el 2 de enero, la vuelta prevista de las aerolíneas de Estados Unidos.',
      ],
    },
    {
      n: 55,
      hora: '2026-12-30T08:54',
      cambios: [
        'Título nuevo: "Ataque a Cuba: todo lo que debés saber, con análisis hora a hora".',
      ],
    },
  ] as Revision[],

  entradas: [
    // Estados Unidos
    {
      id: 'eeuu-ataque', revision: 1, hora: '4:00', categoria: 'eeuu',
      titulo: 'Estados Unidos ataca el puerto de La Habana',
      hecho: 'Donald Trump, presidente de Estados Unidos, anunció a las 4:08 en su red Truth Social un "ataque de precisión" del Comando Sur contra una instalación militar y un astillero naval del puerto de La Habana. Pete Hegseth, secretario de Defensa, dijo que lo hicieron cazas F-35. Cuba reconoce el ataque.',
      estado: 'confirmado',
      fuente: { nombre: 'AP', url: 'https://elnacional.com.do/mundo/tension-caribe-trump-afirma-eeuu-lanzo-ataques-cuba_589806.html' },
      lugar: 'Astillero de Casablanca, La Habana', ...CASABLANCA,
    },
    {
      id: 'eeuu-objetivo', revision: 1, hora: '4:08', categoria: 'eeuu',
      titulo: 'Trump: el blanco era un programa de drones de ataque',
      hecho: 'Según Trump, en ese astillero Cuba fabricaba, ensamblaba y probaba drones de ataque "anfibios y aéreos" que podían amenazar a Estados Unidos, y "todas las armas ofensivas" fueron destruidas. Reuters verificó daños en al menos seis edificios, pero no encontramos una comprobación independiente de las armas que Washington dice haber destruido.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/news/cuba-us-military-strikes/' },
      fuente2: { nombre: 'Reuters, vía Devdiscourse', url: 'https://www.devdiscourse.com/article/international/4026427-us-prepared-for-cuba-retaliation-that-never-came' },
      lugar: 'Washington', ...WASH,
      corregido: 'El 28 de diciembre a las 21:48 se reemplazó "No hay una evaluación independiente del daño": Reuters verificó daños en al menos seis edificios.',
    },
    {
      id: 'eeuu-limitado', revision: 1, hora: '4:17', categoria: 'eeuu',
      titulo: 'Funcionarios: cuatro depósitos y una operación limitada',
      hecho: 'Dos funcionarios estadounidenses dijeron a CBS News que el ataque alcanzó cuatro depósitos y que no hay otros previstos, salvo que Cuba responda.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/news/cuba-us-military-strikes/' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-advertencia', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'Trump: "podría haber más" ataques',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo a The Wall Street Journal que no busca nuevos ataques (CNBC), y advirtió de una respuesta más dura si Cuba hace un movimiento ofensivo. En otra entrevista, con NBC News, respondió que "podría haber más" y que ya se verá (NBC Miami).',
      estado: 'confirmado',
      fuente: { nombre: 'NBC Miami', url: 'https://www.nbcmiami.com/news/local/miami-is-very-close-trump-discuses-u-s-strike-on-cuba-nbc-news-reports/3904792/' },
      lugar: 'Washington', ...WASH,
      corregido: 'El 28 de diciembre a las 12:23 se cambió el título, que decía "Trump no busca más ataques, pero advierte", y se sumó lo que Trump respondió a NBC News.',
    },
    {
      id: 'eeuu-rubio', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'Rubio: "dirigido y exitoso"',
      hecho: 'Marco Rubio, secretario de Estado, calificó el ataque de "dirigido y exitoso" contra un "peligroso programa de drones" del gobierno cubano.',
      estado: 'confirmado',
      fuente: { nombre: 'NBC News', url: 'https://www.nbcnews.com/world/cuba/live-blog/live-updates-us-launches-precision-strike-cuba-trump-rcna616709' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-hablar', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'Trump dice que Cuba quiere hablar',
      hecho: 'En una entrevista con Politico, Trump dijo que Cuba quiere negociar. Bruno Rodríguez Parrilla, canciller de Cuba, negó que haya diálogo con Washington.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'Politico, citado por Revista Mercado', url: 'https://revistamercado.do/money-invest/daily-news/estados-unidos-cuba-en-vivo-aviones-buque-ultima-hora/' },
      lugar: 'Washington', ...WASH,
      corregido: 'El 28 de diciembre a las 11:40 se reemplazó "La Habana no lo confirmó": el canciller cubano lo negó en conferencia de prensa.',
    },
    {
      id: 'eeuu-congreso', revision: 1, hora: '', categoria: 'eeuu',
      titulo: 'En el Congreso: "inconstitucional"',
      hecho: 'Maxine Dexter, representante demócrata por Oregón, calificó el ataque de "absolutamente inconstitucional". La operación no pasó por el Congreso.',
      estado: 'confirmado',
      fuente: { nombre: 'Al Jazeera', url: 'https://www.aljazeera.com/news/liveblog/2026/12/28/live-trump-says-us-launched-strike-against-cuba' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-llamada-rubio', revision: 4, hora: '', categoria: 'eeuu',
      titulo: 'Rubio llamó a dirigentes cubanos por el ataque, según NBC News',
      hecho: 'Marco Rubio, secretario de Estado, llamó personalmente a dirigentes cubanos para informarles sobre el ataque, según dos funcionarios estadounidenses y otra fuente citados por NBC News. Uno de los funcionarios dijo que Rubio pasó los últimos días al teléfono con ellos. No trascendió con quiénes habló. Bruno Rodríguez Parrilla, canciller de Cuba, negó después que hubiera diálogo con Washington.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'NBC News, vía Telemundo', url: 'https://www.telemundo.com/noticias/noticias-telemundo/internacional/live-blog/cuba-ataque-eeuu-lo-ultimo-rcna616714' },
      lugar: 'Washington', ...WASH,
      corregido: 'El 28 de diciembre a las 11:40 se agregó el desmentido del canciller cubano.',
    },
    {
      id: 'eeuu-32-bombas', revision: 4, hora: '', categoria: 'eeuu',
      titulo: 'Trump habla de 32 bombas; sus funcionarios niegan que los aviones entraran en Cuba',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo a Fox News que se lanzaron 32 bombas de precisión y que los aviones volaron sobre la isla. Funcionarios de su gobierno dijeron a Fox News y a CBS News que no entraron en el espacio aéreo cubano.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'Latin Times', url: 'https://www.latintimes.com/diaz-canel-denies-cuba-attack-weapons-trump-strike-603518' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-embajada', revision: 4, hora: '', categoria: 'eeuu',
      titulo: 'La embajada de Estados Unidos pide a sus ciudadanos que se resguarden',
      hecho: 'En una alerta de seguridad, la Embajada de Estados Unidos en La Habana pidió a los ciudadanos estadounidenses que están en Cuba que se resguarden donde están y no se hagan visibles, y describió un entorno "complejo, impredecible" y que "puede cambiar rápidamente". Suspendió los servicios consulares de rutina hasta el 1 de enero y mantiene los de emergencia. Washington no redujo el personal antes del ataque y no hay una evacuación en marcha, aunque se planifica una por si hace falta, según fuentes de NBC News (NBC Miami).',
      estado: 'confirmado',
      fuente: { nombre: 'Embajada de Estados Unidos en Cuba', url: 'https://cu.usembassy.gov/security-alert-u-s-embassy-havana-december-28-2026/' },
      fuente2: { nombre: 'NBC Miami', url: 'https://www.nbcmiami.com/news/national-international/live-updates-us-launches-strike-against-cuba/3904700/' },
      lugar: 'Embajada de Estados Unidos, La Habana', lat: 23.146, lon: -82.388,
      corregido: 'El 28 de diciembre a las 11:01 se amplió con el texto de la alerta oficial de la embajada. A las 20:39 se agregó la situación del personal de la embajada.',
    },
    {
      id: 'eeuu-conferencia', revision: 7, hora: '', categoria: 'eeuu',
      titulo: 'Trump: Cuba fue una base "para potencias extranjeras"',
      hecho: 'En Mar-a-Lago, junto a Marco Rubio, secretario de Estado, y Pete Hegseth, secretario de Defensa, Donald Trump, presidente de Estados Unidos, dijo que el ataque fue "un éxito total" y que Cuba sirvió durante años de base "para potencias extranjeras" (The New York Times). Dijo además que el país fue convertido en "un campo de prisioneros" y que quiere que "sea libre" (El Observador). Expertos citados por The New York Times dicen que no está claro cuánta amenaza representaban las fuerzas armadas cubanas.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/mundo/en-vivo-donald-trump-habla-el-ataque-cuba-n6068459' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-esquema-rubio', revision: 9, hora: '', categoria: 'eeuu',
      titulo: 'Trump: Rubio presentó a La Habana un esquema para el futuro de Cuba',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo en Mar-a-Lago que Marco Rubio, secretario de Estado, presentó a los líderes cubanos, "incluso anoche mismo", el esquema de la visión de Washington para la isla. No trascendió con quién habló Rubio ni si hubo acuerdos. Bruno Rodríguez Parrilla, canciller de Cuba, negó que haya habido diálogo.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'EFE, vía HolaNews', url: 'https://holanews.com/trump-asegura-que-cuba-ha-desarrollado-un-programa-de-armamento-con-drones-y-misiles/' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-plazo-corto', revision: 10, hora: '', categoria: 'eeuu',
      titulo: 'Trump: hablar "por un periodo corto de tiempo" y después actuar',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo en Mar-a-Lago que su gobierno está dispuesto a hablar con los líderes cubanos "por un periodo corto de tiempo" y que después actuará. Agregó que la paciencia de Washington "no es ilimitada" (CNN Chile). No dio una fecha ni dijo en qué consistiría esa acción.',
      estado: 'confirmado',
      fuente: { nombre: 'Raw Story', url: 'https://www.rawstory.com/trump-cuba-2678872042/' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-caine', revision: 10, hora: '', categoria: 'eeuu',
      titulo: 'Caine: cuatro F-35A y ningún disparo cubano',
      hecho: 'Dan Caine, jefe del Estado Mayor Conjunto de Estados Unidos, dijo que cuatro cazas F-35A hicieron el ataque, que todos los aviones volvieron a sus bases y que nadie les disparó. Entre los objetivos de la operación nombró preparar la evacuación del personal de la embajada en La Habana; también pidió a los militares cubanos no escalar más y dijo que el jefe del Comando Sur está en contacto con su par cubano (Revista Mercado).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'APA', url: 'https://en.apa.az/america/us-joint-chiefs-chairman-reveals-details-of-military-operation-against-cuba-545053' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-kaine', revision: 10, hora: '', categoria: 'eeuu',
      titulo: 'Tim Kaine promete frenar los ataques desde el 3 de enero',
      hecho: 'Tim Kaine, senador demócrata por Virginia, dijo que las nuevas mayorías demócratas, que asumen el 3 de enero, actuarán rápido con resoluciones de poderes de guerra y cortarán los fondos a las guerras sin autorización del Congreso.',
      estado: 'confirmado',
      fuente: { nombre: 'Responsible Statecraft', url: 'https://responsiblestatecraft.org/congress-cuba-attack/' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-hasta-el-final', revision: 13, hora: '', categoria: 'eeuu',
      titulo: 'Trump: "puede que vayamos hasta el final"',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo en Mar-a-Lago que "puede que vayamos hasta el final", aunque "estratégicamente no necesitamos hacerlo", y que el gobierno cubano está "a punto de colapsar" (EFE, vía Unitel). No explicó qué significaría ir hasta el final.',
      estado: 'confirmado',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/video/trump-says-cuba-will-be-free-and-us-may-go-all-the-way-after-limited-strike-on-island/' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-conversaciones', revision: 13, hora: '', categoria: 'eeuu',
      titulo: 'Trump anuncia conversaciones con La Habana para hoy y mañana',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo que hay conversaciones telefónicas, y quizás reuniones, previstas para el lunes 28 y el martes 29 con los principales dirigentes de Cuba. Advirtió que, si no dan "las respuestas correctas", Washington no ha terminado, y que avanzará de forma metódica, "como hicimos con Venezuela". Bruno Rodríguez Parrilla, canciller de Cuba, había negado todo diálogo.',
      estado: 'segun-eeuu',
      fuente: { nombre: 'AFP, vía Insider Paper', url: 'https://insiderpaper.com/trump-says-rubio-holding-talks-with-cubas-top-leaders-today-and-tomorrow/' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-mexico', revision: 14, hora: '', categoria: 'eeuu',
      titulo: 'Trump: México está "totalmente controlado por los cárteles"',
      hecho: 'Donald Trump, presidente de Estados Unidos, respondió en Mar-a-Lago a Claudia Sheinbaum, presidenta de México, que había condenado el ataque: dijo que "debería ocuparse de sus propios asuntos", porque México "está totalmente controlado por los cárteles". Le habían preguntado por una posible acción militar en ese país (transcripción de The Singju Post). Sobre las drogas que llegaban por mar dijo que cayeron 97%, y agregó: "ahora vamos a empezar a trabajar en tierra". No dio lugar ni fecha.',
      estado: 'confirmado',
      fuente: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/mundo/trump-le-respondio-sheinbaum-sus-criticas-el-ataque-cuba-deberia-ocuparse-sus-propios-asuntos-n6068473' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
      corregido: 'El 28 de diciembre a las 13:50 se agregó de dónde sale la pregunta sobre una acción militar.',
    },
    {
      id: 'eeuu-fase-1', revision: 16, hora: '', categoria: 'eeuu',
      titulo: 'Trump: "la fase 1 no es el final", y sin plazos',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo en Mar-a-Lago que "la fase 1 no es el final". Cuando le preguntaron qué plazo le daba a la cúpula cubana para irse, respondió: "No pongo plazos". Sobre si aceptaría que siga Miguel Díaz-Canel, presidente de Cuba, dijo que "habrá que ver" (transcripción de The Singju Post).',
      estado: 'confirmado',
      fuente: { nombre: 'ABC News', url: 'https://abcnews.com/video/139214070' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-fitzpatrick', revision: 19, hora: '', categoria: 'eeuu',
      titulo: 'Un republicano pide votar ya los poderes de guerra',
      hecho: 'Brian Fitzpatrick, representante republicano por Pensilvania que deja su banca, dijo que el ataque violó "desde el principio" la ley de poderes de guerra de 1973 y pidió llevar de inmediato una resolución al pleno. John Curtis, senador republicano por Utah, reclamó que el gobierno explique por qué actuó sin autorización del Congreso. No hay una votación con fecha conocida.',
      estado: 'confirmado',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/cuba-trump-us-military-strikes-havana/' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-schumer', revision: 22, hora: '', categoria: 'eeuu',
      titulo: 'Schumer quiere que Rubio y Hegseth declaren bajo juramento',
      hecho: 'Chuck Schumer, líder demócrata en el Senado de Estados Unidos, dijo que su bancada presentará una resolución de poderes de guerra sobre Cuba apenas vuelvan los legisladores, la semana próxima. También dijo que hará declarar en público y bajo juramento a Marco Rubio, secretario de Estado, y a Pete Hegseth, secretario de Defensa.',
      estado: 'confirmado',
      fuente: { nombre: 'ABC News', url: 'https://abcnews.com/International/live-updates/cuba-strike-live-updates-trump-us-targeted-cuban/?id=139205514' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-informe-congreso', revision: 26, hora: '', categoria: 'eeuu',
      titulo: 'La amenaza "inminente": Trump no la sostiene y los demócratas dicen que nadie la mostró',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo que la inteligencia no indicaba un ataque inminente de Cuba, aunque "algo habría pasado en algún momento" (CBS News). Mike Johnson, presidente de la Cámara de Representantes, había justificado el ataque como una forma de eliminar una "amenaza inminente" (CBS News). Tras una hora de llamada con el gobierno, Chuck Schumer, líder demócrata en el Senado, dijo que nadie pudo señalar "ni una pizca" de amenaza directa o inminente (AP).',
      estado: 'confirmado',
      fuente: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/cuba-trump-us-military-strikes-havana/' },
      fuente2: { nombre: 'AP, vía Northern Virginia Daily', url: 'https://www.nvdaily.com/associated_press_national/the-latest-trump-calls-cuba-a-direct-threat-in-effort-to-justify-us-strikes/article_657bc664-642f-52ee-b803-e0dd4b2d061e.html' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-drones-analisis', revision: 27, hora: '', categoria: 'eeuu',
      titulo: 'Analistas: los drones cubanos no serían una amenaza urgente',
      hecho: 'Analistas que vieron las fotos difundidas por Washington dijeron a The New York Times que los drones parecen hechos sobre todo para reconocimiento, y que es probable que no sean una amenaza urgente para Estados Unidos. Fabian Hoffmann, investigador del Instituto Noruego de Estudios de Defensa, calculó un alcance de unos 100 kilómetros; Florida está a unos 145 (Raw Story). Shashank Joshi, de The Economist, dijo que podrían amenazar la base de Guantánamo, pero no Florida (Newser).',
      estado: 'confirmado',
      fuente: { nombre: 'Raw Story', url: 'https://www.rawstory.com/trump-cuba-2678871825/' },
      fuente2: { nombre: 'Newser', url: 'https://www.newser.com/story/402384/analysts-underwhelmed-so-far-by-photos-of-cubas-drones.html' },
      lugar: 'Astillero de Casablanca, La Habana', lat: 23.147, lon: -82.338,
    },
    {
      id: 'eeuu-guantanamo', revision: 28, hora: '', categoria: 'eeuu',
      titulo: 'Dan Caine: Estados Unidos reforzó Guantánamo antes del ataque',
      hecho: 'Dan Caine, jefe del Estado Mayor Conjunto de Estados Unidos, confirmó que se enviaron refuerzos a la base de Guantánamo, sin precisar cuántos militares. La base tenía unos 3.000, según un dato de AP del 22 de diciembre.',
      estado: 'confirmado',
      fuente: { nombre: 'Military Times, vía Yahoo', url: 'https://www.yahoo.com/news/us/articles/pentagon-reinforced-guantanamo-bay-ahead-182936938.html' },
      lugar: 'Base naval de Guantánamo, Cuba', punto: 'Guantánamo', lat: 19.906, lon: -75.097,
    },
    {
      id: 'eeuu-inteligencia-drones', revision: 32, hora: '', categoria: 'eeuu',
      titulo: 'CNN: fuentes de inteligencia ven rudimentarios los drones cubanos',
      hecho: 'Cuatro fuentes anónimas que conocen los informes de inteligencia de Estados Unidos dijeron a CNN que los drones de fabricación cubana son rudimentarios y que Cuba no parece tener los sistemas para guiarlos hasta un blanco; una llamó a la amenaza "no seria". Según una fuente, Rusia le entregó a Cuba varios drones de ataque, y no está claro si el bombardeo los dañó. La Casa Blanca sostiene que eliminó una "amenaza directa".',
      estado: 'sin-confirmar',
      fuente: { nombre: 'CNN, vía Ukrainska Pravda', url: 'https://www.yahoo.com/news/us/articles/cnn-cuban-made-drones-rudimentary-230600636.html' },
      fuente2: { nombre: 'Express Tribune', url: 'https://tribune.com.pk/story/2647956/us-claim-of-cuban-drone-threat-bullsht-sources-tell-cnn' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-embajada-contacto', revision: 33, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Washington dice que habla con La Habana sobre la salida de su embajada',
      hecho: 'Dylan Johnson, subsecretario de Estado para Asuntos Públicos Globales de Estados Unidos, dijo el lunes que su gobierno está en contacto con las autoridades cubanas para una "salida ordenada" del personal, si hiciera falta. No anunció una evacuación, y La Habana no confirmó esas conversaciones (Antigua News).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'Europa Press, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/eeuu-negocia-con-cuba-la-salida-ordenada-de-su-personal-diplomatico-en-la-habana-si-fuera-necesario/' },
      fuente2: { nombre: 'Antigua News', url: 'https://antigua.news/2026/12/29/us-cuba-talks-havana-embassy-staff-departure' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-rubio-inminente', revision: 33, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Rubio dijo al Congreso que no hacía falta una amenaza inminente, según ABC News',
      hecho: 'Marco Rubio, secretario de Estado, dijo a legisladores que un ataque preventivo no requiere pruebas de una amenaza inminente, según fuentes anónimas de ABC News. Funcionarios del gobierno les reconocieron que Cuba no planeaba un ataque inminente y alegaron que bastaba con sus drones y otras capacidades ofensivas cerca de Estados Unidos.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'ABC News', url: 'https://abcnews.com/International/live-updates/cuba-strike-live-updates-trump-us-targeted-cuban/?id=139205514' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-alerta-viaje', revision: 34, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Estados Unidos sube a nivel 3 su alerta de viaje a Cuba',
      hecho: 'El Departamento de Estado pidió a los estadounidenses que reconsideren viajar a Cuba, por disturbios, delincuencia y fallas eléctricas. Pasó la alerta del nivel 2 al 3 (Telemundo), el segundo más alto, y advirtió que las protestas "pueden tener como objetivo a estadounidenses" (AFP).',
      estado: 'confirmado',
      fuente: { nombre: 'AFP, vía Unitel', url: 'https://unitel.bo/noticias/agencias/eeuu-eleva-su-alerta-de-viaje-a-cuba-ante-el-riesgo-de-disturbios-FJ25792997' },
      fuente2: { nombre: 'Telemundo', url: 'https://www.telemundo.com/noticias/noticias-telemundo/internacional/live-blog/cuba-ataque-eeuu-lo-ultimo-rcna616714' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-diplomaticos-plazo', revision: 44, hora: '', categoria: 'eeuu',
      titulo: 'Fox News habla de hasta 96 horas para los diplomáticos; un funcionario de Washington dice que Cuba no fijó plazo',
      hecho: 'Funcionarios estadounidenses sin identificar dijeron a Fox News que el personal de la embajada en La Habana podría tener entre 72 y 96 horas para cerrar la misión y salir de Cuba. Un funcionario del Departamento de Estado, sin identificar, dijo después a EFE que Cuba no fijó ningún plazo y que los vuelos comerciales podrían reanudarse. No hay una orden de evacuación.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Demócrata, que cita a Fox News', url: 'https://www.democrata.es/internacional/eeuu-evacuacion-embajada-cuba-habana/' },
      fuente2: { nombre: 'EFE, vía Yahoo Noticias', url: 'https://es-us.noticias.yahoo.com/eeuu-cuba-fijado-plazos-salida-165313740.html' },
      lugar: 'Embajada de Estados Unidos, La Habana', lat: 23.146, lon: -82.388,
      corregido: 'El 29 de diciembre se agregó la respuesta del Departamento de Estado a EFE: Cuba no fijó un plazo. A las 16:37 se cambió el título para incluirla.',
    },
    {
      id: 'eeuu-waltz-huties', revision: 39, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Waltz: Trump no dejará que Cuba sea "los hutíes del Caribe"',
      hecho: 'Mike Waltz, embajador de Estados Unidos ante la ONU y próximo secretario de Prensa de la Casa Blanca, dijo a Fox News que Donald Trump, presidente de Estados Unidos, no va a permitir que el gobierno cubano se convierta en "los hutíes del Caribe", y que "todas las opciones están sobre la mesa" (Europa Press). Sobre si la amenaza era inmediata, contestó que ya no lo es, y que Trump no iba a esperar a que fuera abrumadora (The Daily Beast).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'Europa Press, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/eeuu-defiende-el-ataque-contra-cuba-para-evitar-que-la-isla-se-convierta-en-los-huties-del-caribe/' },
      fuente2: { nombre: 'The Daily Beast', url: 'https://www.thedailybeast.com/fox-news-star-grills-trumps-new-mouthpiece-on-shock-strikes' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-waltz-consejo', revision: 41, hora: '', categoria: 'eeuu',
      titulo: 'Waltz muestra en la ONU fotos de supuestos drones submarinos cubanos',
      hecho: 'Mike Waltz, embajador de Estados Unidos ante la ONU, dijo en el Consejo de Seguridad que Donald Trump, presidente de Estados Unidos, "cumplió con su deber" al ordenar el ataque (Reuters). Mostró fotos de supuestos drones submarinos que, según él, se tomaron dentro del edificio destruido el lunes; no tienen verificación independiente (Culturacr).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'Reuters, vía Devdiscourse', url: 'https://www.devdiscourse.com/article/international/4026816-us-envoy-to-the-un-waltz-says-trump-did-his-duty-by-striking-cuba' },
      fuente2: { nombre: 'Culturacr', url: 'https://culturacr.net/drones-submarinos-de-cuba-onu/' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'eeuu-encuesta-post', revision: 41, hora: '', categoria: 'eeuu',
      titulo: 'Encuesta: 58% de los estadounidenses se opone al ataque a Cuba',
      hecho: 'El 58% se opone y el 27% lo apoya, según una encuesta de The Washington Post a 1.019 adultos, hecha el lunes 28 por mensaje de texto, con un margen de error de 3,3 puntos (USA Today). El 60% de los republicanos respalda el ataque, y el 60% del total quiere que el Congreso limite el poder presidencial para lanzar otros (Newser).',
      estado: 'confirmado',
      fuente: { nombre: 'USA Today, vía Yahoo', url: 'https://www.yahoo.com/news/politics/articles/americans-overwhelmingly-oppose-trumps-strikes-160751311.html' },
      fuente2: { nombre: 'Newser', url: 'https://www.newser.com/story/402424/most-americans-oppose-cuba-airstrikes-polls.html' },
      lugar: 'Washington', ...WASH,
    },
    {
      id: 'eeuu-carta-senadores', revision: 44, hora: '', categoria: 'eeuu',
      titulo: 'Dieciocho senadores demócratas exigen a Trump que frene los ataques a Cuba',
      hecho: 'Chuck Schumer, líder demócrata en el Senado, John Hickenlooper, Tim Kaine, Adam Schiff y otros 14 senadores le pidieron por carta a Donald Trump, presidente de Estados Unidos, que detenga "cualquier otra acción militar ilegal contra Cuba". Reclaman que justifique el ataque del 28 de diciembre, que explique el despliegue en Guantánamo y que pida autorización al Congreso antes de otra operación. Quieren respuestas escritas a más tardar el 4 de enero (CBS News).',
      estado: 'confirmado',
      fuente: { nombre: 'Carta de los senadores', url: 'https://www.hickenlooper.senate.gov/wp-content/uploads/2026/12/Hickenlooper-Cuba-Military-Action-Letter.pdf' },
      fuente2: { nombre: 'CBS News', url: 'https://www.cbsnews.com/live-updates/cuba-us-strikes-trump-un-world-response/' },
      lugar: 'Capitolio, Washington', lat: 38.889, lon: -77.009,
    },
    {
      id: 'eeuu-reuters-inteligencia', revision: 47, hora: '', categoria: 'eeuu',
      titulo: 'Reuters: la inteligencia de Estados Unidos no indica que Cuba pueda atacarlo con drones',
      hecho: 'Dos funcionarios estadounidenses, sin identificar, dijeron a Reuters que la información de inteligencia no indica que Cuba tenga capacidad para lanzar un ataque con drones contra Estados Unidos, y que su tecnología parece anticuada. Donald Trump, presidente de Estados Unidos, dijo que Cuba era una "amenaza directa" y que el ataque buscaba destruir drones y otras armas.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Reuters, vía SRN News', url: 'https://srnnews.com/trump-faces-mounting-questions-over-cuba-strikes-as-us-weighs-next-steps/' },
      fuente2: { nombre: 'Reuters, vía Yahoo', url: 'https://www.yahoo.com/news/politics/articles/trump-faces-mounting-questions-over-060329456.html' },
      lugar: 'Washington', lat: 38.897, lon: -77.036,
    },
    {
      id: 'eeuu-coons-cinco-vias', revision: 51, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Washington dice que avisó a Cuba por cinco vías que no venía otro ataque, según un senador',
      hecho: 'Chris Coons, senador demócrata de Estados Unidos, contó que Marco Rubio, secretario de Estado, le dijo por teléfono que Washington le comunicó a Cuba por cinco vías que no habría otro ataque. También le dijo que antes le había advertido que podía haber acción militar si no cerraba su programa de drones (AP). No se sabe cuáles fueron las vías ni si hubo respuesta. Bruno Rodríguez Parrilla, canciller de Cuba, niega que haya habido diálogo antes, durante o después del ataque (CiberCuba).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'AP, vía Northern Virginia Daily', url: 'https://www.nvdaily.com/associated_press_national/the-latest-trump-calls-cuba-a-direct-threat-in-effort-to-justify-us-strikes/article_657bc664-642f-52ee-b803-e0dd4b2d061e.html' },
      fuente2: { nombre: 'CiberCuba', url: 'https://en.cibercuba.com/noticias/2026-12-29-u1-e13-s27061-nid349538-eeuu-comunico-cuba-cinco-vias-preparaba-otro-ataque' },
      lugar: 'Washington', lat: 38.897, lon: -77.036,
    },
    {
      id: 'eeuu-rubio-nieto', revision: 52, hora: '28 dic', categoria: 'eeuu',
      titulo: 'Rubio habló con un nieto de Raúl Castro tras el ataque, según The New York Times',
      hecho: 'Marco Rubio, secretario de Estado de Estados Unidos, habló por teléfono el lunes 28 con Raúl Guillermo Rodríguez Castro, nieto de Raúl Castro, según fuentes anónimas de The New York Times. Le dijo que Washington todavía quiere un acuerdo político y le recordó que podía haber más acciones militares si no había avances. La llamada fue breve y no volvieron a hablar (EFE). Bloomberg también informó el contacto. Bruno Rodríguez Parrilla, canciller de Cuba, niega todo contacto (Antigua News).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/rubio-hablo-con-el-nieto-de-raul-castro-tras-el-ataque-de-estados-unidos-a-cuba/' },
      fuente2: { nombre: 'Antigua News', url: 'https://antigua.news/2026/12/29/marco-rubio-raul-castro-grandson-call-cuba-us-strike' },
      lugar: 'Washington', lat: 38.897, lon: -77.036,
    },
    {
      id: 'eeuu-escudo', revision: 52, hora: '', categoria: 'eeuu',
      titulo: 'Trump se reserva "todas las opciones" contra Cuba ante sus aliados de la región',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo en la reunión del Escudo de las Américas que "la paciencia de Estados Unidos con la dictadura cubana no es ilimitada" y que su país "nunca pedirá permiso para defenderse". Afirmó que Marco Rubio, secretario de Estado, fue enviado a transmitir las condiciones de Washington y habla con La Habana "a diario, cada hora" (EFE).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/30/trump-advierte-a-cuba-que-se-reserva-todas-las-opciones-con-respaldo-de-aliados-regionales/' },
      fuente2: { nombre: 'El Tiempo', url: 'https://www.eltiempo.com/mundo/eeuu-y-canada/donald-trump-asegura-que-estados-unidos-no-se-disculpara-por-usar-la-fuerza-y-que-se-reserva-todas-las-opciones-tras-ataque-en-cuba-gran-amenaza-3612653' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'eeuu-iran-origen', revision: 52, hora: '', categoria: 'eeuu',
      titulo: 'Trump dice que parte de la tecnología de armas cubana "podría" ser de Irán',
      hecho: 'Donald Trump, presidente de Estados Unidos, dijo que Washington estudia el origen de parte de la tecnología de armas cubana y que "podría haber sido Irán", sin confirmarlo (The Jerusalem Post). Horas antes, Abás Araqchí, canciller iraní, había dicho que las acusaciones de haber suministrado drones a Cuba "se formulan por desesperación" (EFE).',
      estado: 'segun-eeuu',
      fuente: { nombre: 'The Jerusalem Post', url: 'https://www.jpost.com/international/article-919760' },
      fuente2: { nombre: 'EFE, vía El Heraldo', url: 'https://www.elheraldo.co/mundo/2026/12/29/iran-rechaza-las-acusaciones-de-eeuu-de-haber-suministrado-drones-de-ataque-a-cuba/' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },

    // Cuba
    {
      id: 'cuba-cancilleria', revision: 1, hora: '7:18', categoria: 'cuba',
      titulo: 'La Cancillería cubana: "agresión injustificada"',
      hecho: 'El Ministerio de Relaciones Exteriores de Cuba calificó el ataque de agresión injustificada y violación flagrante del derecho internacional y de la Carta de las Naciones Unidas, y afirmó que Cuba "no representa amenaza alguna" para Estados Unidos.',
      estado: 'confirmado',
      fuente: { nombre: 'Prensa Latina', url: 'https://www.prensa-latina.cu/2026/12/28/cuba-ataque-estadounidense-es-un-crimen-injustificable/' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'cuba-rodriguez', revision: 1, hora: '', categoria: 'cuba',
      titulo: 'Bruno Rodríguez reivindica el derecho a defenderse',
      hecho: 'Bruno Rodríguez, canciller de Cuba, habló de "agresión militar" y reivindicó el derecho de Cuba a defenderse. No anunció represalias.',
      estado: 'confirmado',
      fuente: { nombre: 'CiberCuba', url: 'https://www.cibercuba.com/noticias/2026-12-28-u1-e207888-s27061-nid349315-washington-asegura-ataque-habana-fue-limitado-preve' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'cuba-onu', revision: 1, hora: '', categoria: 'cuba',
      titulo: 'Cuba, en la ONU: "acto de agresión injustificado"',
      hecho: 'Ernesto Soberón, embajador de Cuba ante las Naciones Unidas, calificó el ataque de "acto de agresión injustificado" y "violación flagrante del derecho internacional".',
      estado: 'confirmado',
      fuente: { nombre: 'ABC News (Australia)', url: 'https://www.abc.net.au/news/2026-12-28/trump-launches-a-precision-strike-against-cuba/107541404' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
      corregido: 'El 28 de diciembre a las 14:12 se cambió el título, que decía "Cuba lleva el reclamo a la ONU".',
    },
    {
      id: 'cuba-diazcanel', revision: 2, hora: '', categoria: 'cuba',
      titulo: 'Díaz-Canel: un ataque "totalmente injustificado"',
      hecho: 'Miguel Díaz-Canel, presidente de Cuba, habló en una serie de mensajes en X: calificó el ataque de "totalmente injustificado", negó que Cuba haya adquirido o desarrollado armas ofensivas contra territorio estadounidense y dijo que Cuba responderá "con fuerza" a cualquier agresión, aunque hará "todo lo posible" por evitar una escalada.',
      estado: 'confirmado',
      fuente: { nombre: 'Infobae', url: 'https://www.infobae.com/america/america-latina/2026/12/28/diaz-canel-dijo-que-el-ataque-de-eeuu-en-la-habana-dejo-un-herido-y-provoco-danos-a-la-infraestructura-estatal/' },
      lugar: 'La Habana', ...HAB,
      corregido: 'El 28 de diciembre a las 9:41 se reemplazó "Díaz-Canel todavía no habló": el presidente se pronunció en X la mañana del lunes.',
    },
    {
      id: 'cuba-defensa', revision: 2, hora: '', categoria: 'cuba',
      titulo: 'Las FAR en "completa disposición combativa"',
      hecho: 'Según Díaz-Canel, las Fuerzas Armadas Revolucionarias están "en completa disposición combativa" y se activaron el Consejo de Defensa Nacional y los consejos provinciales, municipales y de zona. Dijo que el trabajo sigue con normalidad "por el momento".',
      estado: 'confirmado',
      fuente: { nombre: 'Infobae', url: 'https://www.infobae.com/america/america-latina/2026/12/28/diaz-canel-dijo-que-el-ataque-de-eeuu-en-la-habana-dejo-un-herido-y-provoco-danos-a-la-infraestructura-estatal/' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'cuba-cuesta-morua', revision: 4, hora: '', categoria: 'cuba',
      titulo: 'Detienen al opositor Manuel Cuesta Morúa, según su organización',
      hecho: 'Manuel Cuesta Morúa, presidente del Consejo para la Transición Democrática en Cuba, fue detenido en su casa de Alamar horas después del ataque, según confirmó esa organización a la agencia EFE. La nota no recoge una versión de las autoridades cubanas.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/28/cuba-detiene-al-opositor-cuesta-morua-horas-despues-de-los-ataques-de-eeuu/' },
      lugar: 'Alamar, La Habana', lat: 23.160, lon: -82.280,
    },
    {
      id: 'cuba-ruptura', revision: 6, hora: '', categoria: 'cuba',
      titulo: 'Cuba rompe relaciones diplomáticas con Estados Unidos',
      hecho: 'Bruno Rodríguez Parrilla, canciller de Cuba, declaró la ruptura de relaciones diplomáticas con Estados Unidos horas después del ataque. Dijo que se fijará un plazo perentorio para que el personal diplomático estadounidense deje el país y suspendió los vuelos que devolvían a migrantes cubanos.',
      estado: 'confirmado',
      fuente: { nombre: 'NBC Miami', url: 'https://www.nbcmiami.com/news/local/cuba/cuba-orders-u-s-diplomats-to-leave-as-it-severs-remaining-ties/3904795/' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'cuba-niega-dialogo', revision: 6, hora: '', categoria: 'cuba',
      titulo: 'La Habana niega haber dialogado con Washington',
      hecho: 'Bruno Rodríguez Parrilla, canciller de Cuba, negó que haya habido diálogo con Washington antes, durante o después del ataque. Donald Trump, presidente de Estados Unidos, había dicho que Cuba quiere hablar, y NBC News informó que Marco Rubio, secretario de Estado, llamó a dirigentes cubanos.',
      estado: 'segun-cuba',
      fuente: { nombre: 'Excélsior', url: 'https://www.excelsior.com.mx/internacional/cuba-rompe-relaciones-diplomaticas-con-eu-tras-ataque-militar-habana' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'cuba-onu-urgente', revision: 17, hora: '', categoria: 'cuba',
      titulo: 'Cuba lleva el ataque a la ONU: pide reunir al Consejo de Seguridad',
      hecho: 'Ernesto Soberón Guzmán, embajador de Cuba ante la ONU, pidió este lunes reuniones de emergencia del Consejo de Seguridad y de la Asamblea General, como había anunciado Bruno Rodríguez Parrilla, canciller de Cuba. Reclamó que la ONU actúe "con firmeza" y dijo que Cuba "no supone una amenaza para la seguridad nacional de Estados Unidos".',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Unitel', url: 'https://unitel.bo/noticias/agencias/cuba-pide-a-la-onu-que-actue-con-firmeza-y-solicita-que-se-reuna-el-consejo-de-seguridad-NH25773097' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
      corregido: 'El 28 de diciembre a las 13:56 se actualizó con el pedido formal del embajador; desde las 11:40 contaba el anuncio del canciller (Excélsior).',
    },
    {
      id: 'cuba-no-atacara', revision: 24, hora: '', categoria: 'cuba',
      titulo: 'Díaz-Canel: Cuba "nunca atacará a Estados Unidos"',
      hecho: 'Miguel Díaz-Canel, presidente de Cuba, dijo en un video que Cuba "nunca atacará a Estados Unidos ni a ninguna otra nación", pero que "jamás" va a renunciar a su "derecho soberano" a defenderse. Horas antes había dicho que respondería "con fuerza" a cualquier agresión. También mantuvo la disposición a "un diálogo constructivo entre iguales", con respeto a la soberanía cubana (CiberCuba).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/28/diaz-canel-dice-que-cuba-nunca-atacara-a-eeuu-pero-que-jamas-renunciara-a-defenderse/' },
      fuente2: { nombre: 'CiberCuba', url: 'https://www.cibercuba.com/noticias/2026-12-28-u1-e208933-s27061-nid349407-diaz-canel-dice-estar-dispuesto-dialogar-eeuu-pese' },
      lugar: 'La Habana', lat: 23.136, lon: -82.359,
      corregido: 'El 28 de diciembre a las 19:33 se agregó lo que dijo sobre un diálogo "entre iguales".',
    },
    {
      id: 'cuba-detenciones', revision: 24, hora: '', categoria: 'cuba',
      titulo: 'La oposición cubana denuncia cuatro arrestos y un operativo policial',
      hecho: 'Opositores denunciaron la detención de cuatro activistas en La Habana y Camagüey, uno de ellos el domingo, antes del ataque. Entre los detenidos nombran a Ienelis Delgado Cué, activista, y a David Espinosa, productor audiovisual de una iglesia bautista. El medio 14ymedio informó de un operativo policial en La Habana, también en los bajos del edificio de su redacción. La nota no recoge una versión oficial sobre los arrestos.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Europa Press, vía El Informador', url: 'https://elinformadorve.com/28/12/2026/internacionales/oposicion-cubana-denuncia-un-despliegue-policial-en-la-habana-y-el-arresto-de-cuatro-activistas/' },
      lugar: 'La Habana', lat: 23.136, lon: -82.359,
    },
    {
      id: 'cuba-tribuna', revision: 25, hora: '16:00', categoria: 'cuba',
      titulo: 'Díaz-Canel, ante miles de personas: "Aquí no se rinde nadie"',
      hecho: 'Miguel Díaz-Canel, presidente de Cuba, habló en el malecón de La Habana ante miles de personas, en un acto convocado por el gobierno frente a la Embajada de Estados Unidos. Dijo que Cuba no fabrica armas ni tiene planes contra Estados Unidos (AP). Esa misma tarde llamó "totalmente falso" al supuesto diálogo con Washington y sostuvo que Cuba no dialoga "bajo condiciones de presión" (AlbertoNews).',
      estado: 'confirmado',
      fuente: { nombre: 'AP, vía Yahoo Noticias', url: 'https://es-us.noticias.yahoo.com/miles-cubanos-marchan-ataques-eeuu-202128480.html' },
      fuente2: { nombre: 'AlbertoNews', url: 'https://albertonews.com/internacionales/diaz-canel-sobre-un-supuesto-dialogo-tras-el-ataque-es-totalmente-falso-no-dialogamos-bajo-condiciones-de-presion/' },
      lugar: 'Tribuna Antiimperialista, La Habana', lat: 23.145, lon: -82.387,
    },
    {
      id: 'cuba-soberon-consejo', revision: 42, hora: '', categoria: 'cuba',
      titulo: 'Cuba niega en la ONU tener armas para atacar a Estados Unidos',
      hecho: 'Ernesto Soberón Guzmán, embajador de Cuba ante la ONU, negó en el Consejo de Seguridad que su país tenga armas para atacar a Estados Unidos y dijo que sus fuerzas armadas están en "plena disposición combativa" (EFE). También reclamó: "Urge impedir una nueva agresión contra Cuba" (RT, medio estatal ruso).',
      estado: 'segun-cuba',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/cuba-niega-tener-armas-para-atacar-eeuu-pero-advierte-estar-en-plena-disposicion-combativa/' },
      fuente2: { nombre: 'RT', url: 'https://actualidad-rt.com/actualidad/645294-cuba-onu-listos-combatir-vencer-morir' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'cuba-cubalex', revision: 54, hora: '28 dic', categoria: 'cuba',
      titulo: 'Cubalex cuenta 38 incidentes represivos en Cuba el día del ataque',
      hecho: 'Cubalex, organización de derechos humanos, registró 38 incidentes represivos el lunes 28. De ellos, 16 afectaron a 18 personas, con cinco arrestos y ocho cercos domiciliarios (CiberCuba). También denuncia el "vaciamiento total" de la prisión de Ivanov, en La Habana, con traslados a destinos desconocidos (EFE). Ninguna de las dos notas recoge una respuesta del gobierno cubano.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/30/ong-denuncia-16-detenciones-de-opositores-en-cuba-tras-el-ataque-de-eeuu-en-la-habana/' },
      fuente2: { nombre: 'CiberCuba', url: 'https://cibercuba.com/noticias/2026-12-30-u1-e199291-s27061-nid349593-cubalex-alerta-escalada-represiva-cuba-tras-ataque' },
      lugar: 'La Habana', lat: 23.136, lon: -82.359,
    },

    // En el terreno
    {
      id: 'terreno-humo', revision: 1, hora: '', categoria: 'terreno',
      titulo: 'Humo en la base naval y escombros en el astillero',
      hecho: 'Fotos de AP muestran humo en un depósito de una base naval en La Habana, y la agencia EFE vio restos y escombros en el astillero de Casablanca.',
      estado: 'confirmado',
      fuente: { nombre: 'AP y EFE', url: 'https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba' },
      lugar: 'Puerto, La Habana', lat: 23.140, lon: -82.345,
    },
    {
      id: 'terreno-testigos', revision: 1, hora: '4:00', categoria: 'terreno',
      titulo: 'Testigos: destellos y explosiones fuertes',
      hecho: 'Vecinos de La Habana contaron que vieron destellos y oyeron explosiones fuertes durante la madrugada.',
      estado: 'confirmado',
      fuente: { nombre: 'Al Jazeera', url: 'https://www.aljazeera.com/news/liveblog/2026/12/28/live-trump-says-us-launched-strike-against-cuba' },
      lugar: 'La Habana', ...HAB,
    },
    {
      id: 'terreno-victimas', revision: 35, hora: '28 dic', categoria: 'terreno',
      titulo: 'Un herido, custodio de una empresa militar, según La Habana',
      hecho: 'Miguel Díaz-Canel, presidente de Cuba, dijo en X que fue "un golpe limitado que provocó un herido" contra una instalación del sistema empresarial de las Fuerzas Armadas Revolucionarias, y que los bomberos apagaron un "limitado incendio". La televisión estatal identificó después al herido como Armando Iznaga Pérez, custodio de la Empresa Militar Industrial Granma, en Casablanca, y lo entrevistó en el hospital, con una herida de esquirla en un muslo (CiberCuba). Estados Unidos no dio cifras y ninguna fuente independiente las comprobó.',
      estado: 'segun-cuba',
      fuente: { nombre: 'EFE (Infobae)', url: 'https://www.infobae.com/america/agencias/2026/12/28/cuba-confirma-un-herido-tras-el-ataque-de-eeuu/' },
      fuente2: { nombre: 'CiberCuba', url: 'https://www.cibercuba.com/noticias/2026-12-29-u1-e199291-s27061-nid349446-identifican-al-cubano-herido-ataque-eeuu-habana' },
      lugar: 'La Habana', ...HAB,
      corregido: 'El 28 de diciembre a las 9:41 se reemplazó "Sin cifra de víctimas": La Habana informó un herido. El 29 de diciembre se reemplazó "No dio datos del herido": la televisión estatal cubana lo identificó.',
    },
    {
      id: 'terreno-espacio-aereo', revision: 46, hora: '', categoria: 'terreno',
      titulo: 'Estados Unidos limita al este de Cuba la prohibición de volar; Europa aconseja evitar toda la isla',
      hecho: 'La Administración Federal de Aviación de Estados Unidos volvió a extender la prohibición a sus aerolíneas, hasta el miércoles 30 a las 16:00 de Montevideo, pero la redujo a una zona del este de Cuba. Las coordenadas del aviso abarcan Santiago de Cuba y la base de Guantánamo, y dejan afuera La Habana; el motivo que da es la "actividad militar en curso". La agencia europea de seguridad aérea recomienda no volar en todo el espacio aéreo de La Habana, con un aviso vigente hasta el 4 de enero (Flightradar24).',
      estado: 'confirmado',
      fuente: { nombre: 'Aviso de la FAA', url: 'https://www.faa.gov/air_traffic/publications/us_restrictions/KICZ_NOTAM_A0062_26_CUBA.pdf' },
      fuente2: { nombre: 'Flightradar24', url: 'https://www.flightradar24.com/blog/aviation-news/airspace-restrictions-in-place-following-us-strikes-on-cuba/' },
      lugar: 'Santiago de Cuba', lat: 20.02, lon: -75.82,
      corregido: 'El 28 de diciembre a las 15:14 se actualizó el plazo: la prohibición vencía el lunes a las 16:00 y se extendió hasta el martes a las 11:00. El 29 de diciembre se actualizó de nuevo: vencía a las 11:00 y se extendió hasta las 16:00. Ese día se actualizó otra vez: la prohibición se extendió hasta el miércoles 30 a las 16:00 y se redujo al este de la isla. También se movió el punto del mapa, de La Habana a Santiago de Cuba.',
    },
    {
      id: 'terreno-vuelos', revision: 54, hora: '', categoria: 'terreno',
      titulo: 'Copa vuelve a volar a Cuba y las aerolíneas de Estados Unidos prevén hacerlo el 2 de enero',
      hecho: 'Copa Airlines reanuda el miércoles 30 sus vuelos a Cuba (Europa Press), solo de día (Independiente). Las aerolíneas de Estados Unidos prevén volver el 2 de enero. Air Europa y Air China cancelaron sus vuelos del miércoles, y la agencia europea de seguridad aérea, EASA, recomienda evitar el espacio aéreo cubano hasta el 4 de enero (Europa Press).',
      estado: 'confirmado',
      fuente: { nombre: 'Europa Press, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/30/copa-airlines-reanuda-vuelos-a-cuba-y-las-aerolineas-de-eeuu-volveran-el-2-de-enero-tras-aliviar-restricciones/' },
      fuente2: { nombre: 'Independiente', url: 'https://independiente.com.py/copa-retoma-los-vuelos-a-cuba-solo-de-dia-y-american-airlines-aplaza-su-regreso-hasta-enero/' },
      lugar: 'Aeropuerto José Martí, La Habana', lat: 22.989, lon: -82.409,
    },
    {
      id: 'terreno-danos-reuters', revision: 30, hora: '', categoria: 'terreno',
      titulo: 'Reuters verifica daños en al menos seis edificios del puerto de La Habana',
      hecho: 'Al menos seis edificios cercanos al puerto tienen daños de distinto grado, según imágenes satelitales de Planet Labs y videos que verificó Reuters. El más afectado quedó en escombros, con solo las columnas en pie. Estados Unidos había informado que las bombas alcanzaron cuatro depósitos.',
      estado: 'confirmado',
      fuente: { nombre: 'Reuters, vía Devdiscourse', url: 'https://www.devdiscourse.com/article/international/4026427-us-prepared-for-cuba-retaliation-that-never-came' },
      lugar: 'Puerto, La Habana', lat: 23.147, lon: -82.338,
    },
    {
      id: 'terreno-viviendas', revision: 33, hora: '28 dic', categoria: 'terreno',
      titulo: 'El ataque también dañó viviendas cercanas al astillero',
      hecho: 'La agencia EFE informó de ventanas rotas y escombros en casas de la zona de Casablanca, en La Habana. Ordenys Boloy, un vecino de 51 años, mostró el hueco que un fragmento de concreto abrió en una pared de su casa (EFE, vía El Comercio). No encontramos un número oficial de casas afectadas.',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Aristegui Noticias', url: 'https://aristeguinoticias.com/2812/mundo/reportan-danos-en-viviendas-cercanas-al-sitio-del-ataque-de-ee-uu-en-la-habana' },
      fuente2: { nombre: 'EFE, vía El Comercio', url: 'https://elcomercio.pe/mundo/centroamerica/estados-unidos-ataca-cuba-vecino-reporta-danos-en-su-casa-tras-ataque-de-estados-unidos-a-instalaciones-militares-en-la-habana-noticia/' },
      lugar: 'Casablanca, La Habana', ...CASABLANCA,
    },
    {
      id: 'terreno-danos-post', revision: 35, hora: '', categoria: 'terreno',
      titulo: 'The Washington Post cuenta al menos ocho edificios dañados en el puerto de La Habana',
      hecho: 'Un análisis de imágenes satelitales y fotos tomadas en el lugar encontró al menos ocho edificios dañados, uno de ellos destruido por completo, según The Washington Post. Reuters había verificado daños en al menos seis. El diario no vio armas ni drones en las imágenes que examinó.',
      estado: 'confirmado',
      fuente: { nombre: 'Anadolu, vía aNews, que cita a The Washington Post', url: 'https://www.anews.com.tr/world/2026/12/29/us-strike-damages-at-least-8-buildings-at-havana-port-satellite-images-show-report' },
      lugar: 'Puerto, La Habana', lat: 23.147, lon: -82.338,
      corregido: 'El 29 de diciembre a las 10:49 se agregó que el diario no vio armas ni drones en las imágenes.',
    },

    // Reacciones
    {
      id: 'dip-rusia', revision: 4, hora: '', categoria: 'diplomacia',
      titulo: 'Rusia condena un "ataque no provocado"',
      hecho: 'Yuri Ushakov, asesor del Kremlin, dijo que Rusia condena "en los términos más enérgicos" el ataque y lo calificó de agresión.',
      estado: 'confirmado',
      fuente: { nombre: 'Reuters, vía Yahoo', url: 'https://es-us.noticias.yahoo.com/kremlin-califica-ataque-eeuu-cuba-100725708.html' },
      lugar: 'Moscú', lat: 55.752, lon: 37.617,
    },
    {
      id: 'dip-china', revision: 1, hora: '', categoria: 'diplomacia',
      titulo: 'China: "ambiciones imperiales al desnudo"',
      hecho: 'Un comentario de Xinhua, la agencia estatal china, dijo que el ataque se basa en "excusas infundadas" y "expone ambiciones imperiales al desnudo".',
      estado: 'confirmado',
      fuente: { nombre: 'NBC News', url: 'https://www.nbcnews.com/world/cuba/live-blog/live-updates-us-launches-precision-strike-cuba-trump-rcna616709' },
      lugar: 'Beijing', lat: 39.904, lon: 116.407,
    },
    {
      id: 'dip-brasil', revision: 1, hora: '', categoria: 'diplomacia',
      titulo: 'Brasil: un ataque a "toda América Latina"',
      hecho: 'José Guimarães, ministro de Relaciones Institucionales de Brasil: "Atacar a Cuba es atacar la soberanía de toda América Latina".',
      estado: 'confirmado',
      fuente: { nombre: 'Al Jazeera', url: 'https://www.aljazeera.com/news/liveblog/2026/12/28/live-trump-says-us-launched-strike-against-cuba' },
      lugar: 'Brasilia', lat: -15.794, lon: -47.882,
    },
    {
      id: 'dip-mexico', revision: 4, hora: '', categoria: 'diplomacia',
      titulo: 'México rechaza la intervención y pide diálogo',
      hecho: 'La Secretaría de Relaciones Exteriores de México expresó su "firme rechazo a la amenaza o al uso de la fuerza" y pidió el cese inmediato de las acciones armadas y la vía diplomática.',
      estado: 'confirmado',
      fuente: { nombre: 'La Crónica de Hoy', url: 'https://www.cronica.com.mx/nacional/2026/12/28/mexico-alza-la-voz-tras-el-bombardeo-de-eu-a-cuba-cancilleria-condena-el-ataque-y-exige-detener-la-ofensiva/' },
      lugar: 'Ciudad de México', lat: 19.433, lon: -99.133,
    },
    {
      id: 'dip-mexico-celac', revision: 15, hora: '', categoria: 'diplomacia',
      titulo: 'México busca una postura común de la CELAC, que preside Uruguay',
      hecho: 'Claudia Sheinbaum, presidenta de México, busca una postura común de la CELAC ante el ataque a Cuba. Su canciller habla desde el domingo con el de Uruguay, país que coordina el bloque, y con otros cancilleres de la región.',
      estado: 'confirmado',
      fuente: { nombre: 'Bloomberg Línea', url: 'https://www.bloomberglinea.com/latinoamerica/mexico/ataque-de-estados-unidos-a-cuba-sheinbaum-confirma-que-mexico-seguira-enviando-ayuda-humanitaria-a-la-isla/' },
      lugar: 'Ciudad de México', lat: 19.433, lon: -99.133,
      corregido: 'El 28 de diciembre a las 13:50 se reemplazó "pidió" por "busca": la fuente dice que México habla con Uruguay y otros países para acordarla.',
    },
    {
      id: 'dip-iran', revision: 1, hora: '', categoria: 'diplomacia',
      titulo: 'Irán: "agresión militar"',
      hecho: 'Esmail Baqai, vocero de la Cancillería iraní, calificó el ataque de "acto de agresión militar contra Cuba".',
      estado: 'confirmado',
      fuente: { nombre: 'AFP (Yahoo Noticias)', url: 'https://es-us.noticias.yahoo.com/eeuu-cabo-ataque-precisi%C3%B3n-instalaciones-083734893.html' },
      lugar: 'Teherán', lat: 35.689, lon: 51.389,
    },
    {
      id: 'dip-evacuacion', revision: 2, hora: '', categoria: 'diplomacia',
      titulo: 'Jamaica y Antigua y Barbuda preparan evacuar a sus estudiantes',
      hecho: 'Jamaica y Antigua y Barbuda anunciaron planes de evacuación voluntaria para más de 140 estudiantes que están en Cuba, ante el temor a una confrontación militar.',
      estado: 'confirmado',
      fuente: { nombre: 'Infobae', url: 'https://www.infobae.com/america/america-latina/2026/12/28/diaz-canel-dijo-que-el-ataque-de-eeuu-en-la-habana-dejo-un-herido-y-provoco-danos-a-la-infraestructura-estatal/' },
      lugar: 'Kingston, Jamaica', punto: 'Kingston', lat: 17.997, lon: -76.794,
    },
    {
      id: 'dip-china-cancilleria', revision: 4, hora: '', categoria: 'diplomacia',
      titulo: 'China "condena enérgicamente" el ataque',
      hecho: 'La Cancillería de China lo calificó de violación grave del derecho internacional y de la soberanía cubana, y pidió a Estados Unidos que detenga las operaciones militares, el bloqueo y las sanciones.',
      estado: 'confirmado',
      fuente: { nombre: 'Ministerio de Relaciones Exteriores de China', url: 'https://www.fmprc.gov.cn/eng/xw/fyrbt/fyrbt/202612/t20261228_12087549.html' },
      lugar: 'Beijing', lat: 39.904, lon: 116.407,
    },
    {
      id: 'dip-francia', revision: 4, hora: '8:47', categoria: 'diplomacia',
      titulo: 'Macron: el ataque violó el derecho internacional',
      hecho: 'Emmanuel Macron, presidente de Francia, escribió en X que la acción militar se hizo "en violación del derecho internacional" y pidió moderación a Estados Unidos.',
      estado: 'confirmado',
      fuente: { nombre: 'Ouest-France', url: 'https://www.ouest-france.fr/monde/cuba/direct-frappes-americaines-sur-cuba-emmanuel-macron-deplore-une-action-menee-en-violation-du-droit-international-4f47cd63-bd03-408e-85f4-d30fe2173a68' },
      lugar: 'París', lat: 48.857, lon: 2.352,
    },
    {
      id: 'dip-colombia', revision: 4, hora: '', categoria: 'diplomacia',
      titulo: 'El presidente de Colombia aplaude el ataque',
      hecho: 'Abelardo de la Espriella, presidente de Colombia, escribió en X: "Aplaudo la acción militar emprendida por los Estados Unidos contra el régimen cubano".',
      estado: 'confirmado',
      fuente: { nombre: 'RTVC Noticias', url: 'https://www.rtvcnoticias.com/politica/gobierno/colombia-respalda-ataque-estados-unidos-cuba' },
      lugar: 'Bogotá', lat: 4.711, lon: -74.072,
    },
    {
      id: 'dip-guterres', revision: 10, hora: '', categoria: 'diplomacia',
      titulo: 'Guterres: el ataque "viola el derecho internacional"',
      hecho: 'António Guterres, secretario general de las Naciones Unidas, condenó el ataque ante la prensa: "Lo último que necesita nuestro mundo es otro enfrentamiento militar". Pidió a Estados Unidos y a Cuba que resuelvan sus diferencias con diálogo.',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía El Heraldo', url: 'https://www.elheraldo.co/mundo/2026/12/28/secretario-general-de-la-onu-condena-el-ataque-de-ee-uu-a-cuba-y-urge-a-evitar-una-mayor-escalada/' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'dip-argentina', revision: 13, hora: '', categoria: 'diplomacia',
      titulo: 'Milei respalda el ataque: "EXCELENTE"',
      hecho: 'Javier Milei, presidente de Argentina, reaccionó en X con una sola palabra, "EXCELENTE", a una publicación sobre el ataque. El domingo, antes del bombardeo, había escrito que Argentina está dispuesta a ayudar al pueblo cubano a recuperar su libertad, sin decir cómo.',
      estado: 'confirmado',
      fuente: { nombre: 'El Imparcial', url: 'https://www.elimparcial.com/mexico/2026/12/28/milei-respalda-ataque-de-eeuu-contra-cuba-tras-ofrecer-ayuda-para-liberar-la-isla/' },
      lugar: 'Buenos Aires', lat: -34.6, lon: -58.4,
    },
    {
      id: 'dip-union-europea', revision: 19, hora: '', categoria: 'diplomacia',
      titulo: 'Von der Leyen pide "máxima moderación", sin condenar el ataque',
      hecho: 'Ursula von der Leyen, presidenta de la Comisión Europea, pidió "máxima moderación" y respeto al derecho internacional, y recordó las "décadas de represión" del gobierno cubano. António Costa, presidente del Consejo Europeo, dijo que el derecho internacional "se aplica a todos, en todas partes" (Xinhua).',
      estado: 'confirmado',
      fuente: { nombre: 'Demócrata', url: 'https://democrata.es/en/europe/von-der-leyen-asks-for-maximum-containment-without-condemning-the-us-attack-on-cuba' },
      lugar: 'Bruselas', lat: 50.843, lon: 4.383,
    },
    {
      id: 'dip-rusia-china-onu', revision: 42, hora: '28 dic', categoria: 'diplomacia',
      titulo: 'Rusia y China piden una reunión de emergencia del Consejo de Seguridad',
      hecho: 'Rusia y China la pidieron por el "uso ilegal de la fuerza" de Estados Unidos contra Cuba, dijo Yevgeni Uspenski, vocero de la misión rusa ante la ONU. Cuba ya la había pedido. Celso Amorim, asesor especial de la presidencia de Brasil, dijo que Luiz Inácio Lula da Silva, presidente de ese país, prevé enviar una queja formal al Consejo. La sesión empezó el martes 29 (ABC News).',
      estado: 'confirmado',
      fuente: { nombre: 'Europa Press, vía Torrijos Today', url: 'https://torrijostoday.com/internacional/rusia-y-china-solicitan-una-reunion-de-emergencia-del-consejo-de-seguridad-por-los-ataques-de-eeuu-contra-cuba/' },
      fuente2: { nombre: 'ABC News, vía AOL', url: 'https://www.aol.com/articles/cuba-strike-live-updates-trump-110634000.html' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
      corregido: 'El 28 de diciembre a las 18:05 se agregó la fecha de la sesión, anunciada por la misión rusa ante la ONU. El 29 de diciembre se actualizó: la sesión, que estaba anunciada, ya empezó.',
    },
    {
      id: 'dip-brasil-canada-mexico', revision: 30, hora: '', categoria: 'diplomacia',
      titulo: 'Brasil, Canadá y México ofrecen facilitar el diálogo y piden evitar otro ataque',
      hecho: 'En una declaración conjunta, los ministros de Relaciones Exteriores de los tres países expresaron "profunda preocupación" por la situación en Cuba tras los ataques militares de Estados Unidos y pidieron "evitar toda nueva acción militar". Recordaron que la Carta de la ONU prohíbe la amenaza y el uso de la fuerza, y se declararon "dispuestos a apoyar y facilitar el diálogo, si se considera útil", con respaldo de Naciones Unidas (Aristegui Noticias).',
      estado: 'confirmado',
      fuente: { nombre: 'Itamaraty', url: 'https://www.gov.br/mre/pt-br/canais_atendimento/imprensa/notas-a-imprensa/declaracao-conjunta-dos-ministros-das-relacoes-exteriores-do-brasil-do-canada-e-do-mexico-sobre-a-situacao-em-cuba' },
      fuente2: { nombre: 'Aristegui Noticias', url: 'https://aristeguinoticias.com/2812/mexico/mexico-brasil-y-canada-piden-evitar-toda-nueva-accion-militar-sobre-cuba/' },
      lugar: 'Brasilia', lat: -15.794, lon: -47.882,
      corregido: 'El 28 de diciembre a las 22:28 se corrigió el motivo de la "profunda preocupación": decía "por los ataques militares de Estados Unidos".',
    },
    {
      id: 'dip-brasil-condena', revision: 30, hora: '8:59', categoria: 'diplomacia',
      titulo: 'Brasil condena el ataque y pide el cese inmediato de las hostilidades',
      hecho: 'Itamaraty, la cancillería de Brasil, condenó "en los más vehementes términos" los ataques de Estados Unidos y los llamó una "flagrante violación del derecho internacional". Pidió el cese inmediato de las hostilidades y una solución pacífica, y reafirmó el derecho de Cuba a decidir su propio destino político (nota oficial del lunes 28, citada por InfoMoney).',
      estado: 'confirmado',
      fuente: { nombre: 'Nota de Itamaraty', url: 'https://www.gov.br/mre/pt-br/canais_atendimento/imprensa/notas-a-imprensa/ataque-dos-estados-unidos-a-cuba' },
      fuente2: { nombre: 'InfoMoney', url: 'https://www.infomoney.com.br/mundo/itamaraty-brasil-condena-nos-mais-veementes-termos-ataques-dos-eua-a-cuba/' },
      lugar: 'Brasilia', lat: -15.794, lon: -47.882,
    },
    {
      id: 'dip-panama', revision: 31, hora: '', categoria: 'diplomacia',
      titulo: 'Panamá se ofrece como sede de un encuentro entre Washington y La Habana',
      hecho: 'La Cancillería de Panamá ofreció el país como "sede de un encuentro entre los Gobiernos de Estados Unidos y Cuba", siempre que las dos partes estén de acuerdo, y les pidió "máxima prudencia y contención".',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/28/panama-se-ofrece-como-sede-de-un-encuentro-entre-eeuu-y-cuba-y-les-pide-contencion/' },
      fuente2: { nombre: 'La Estrella de Panamá', url: 'https://www.laestrella.com.pa/panama/nacional/cancilleria-de-panama-ofrece-ser-sede-de-un-dialogo-entre-estados-unidos-y-cuba-ante-las-tensiones-CJ28212303' },
      lugar: 'Ciudad de Panamá', lat: 8.95, lon: -79.53,
    },
    {
      id: 'dip-ue-declaracion', revision: 32, hora: '', categoria: 'diplomacia',
      titulo: 'La Unión Europea pide "máxima contención" sin condenar, y Eslovaquia no firma',
      hecho: 'Kaja Kallas, alta representante de la Unión Europea para la política exterior, difundió una declaración de 26 de los 27 países que expresa "preocupación por la acción militar contra Cuba" y pide "evitar nuevas acciones militares". También reclama a La Habana que libere a los presos políticos. Eslovaquia no la firmó: Robert Fico, su primer ministro, condenó el ataque como "agresión militar".',
      estado: 'confirmado',
      fuente: { nombre: 'Proceso', url: 'https://www.proceso.com.mx/internacional/2026/12/28/ue-evita-condenar-el-ataque-de-eu-a-cuba-en-un-comunicado-sin-la-firma-de-eslovaquia-386292.html' },
      fuente2: { nombre: 'Infobae', url: 'https://www.infobae.com/america/mundo/2026/12/29/la-union-europea-pidio-maxima-contencion-para-evitar-una-escalada-militar-tras-la-operacion-de-eeuu-contra-cuba/' },
      lugar: 'Bruselas', lat: 50.843, lon: 4.383,
    },
    {
      id: 'dip-reino-unido', revision: 33, hora: '', categoria: 'diplomacia',
      titulo: 'El Reino Unido no apoya el ataque y dice que no vio pruebas que lo justifiquen',
      hecho: 'Ed Miliband, canciller británico, dijo este martes que no vio pruebas que justifiquen la acción militar según el derecho internacional. Aseguró que su país no participó ni va a participar en acciones militares contra Cuba, y pidió desescalar.',
      estado: 'confirmado',
      fuente: { nombre: 'Bloomberg, vía Business Standard', url: 'https://www.business-standard.com/amp/world-news/uk-says-it-cannot-support-trump-s-cuba-strikes-sees-no-legal-justification-126122900664_1.html' },
      fuente2: { nombre: 'Evening Standard, vía Yahoo', url: 'https://uk.news.yahoo.com/britain-cannot-support-trump-cuba-085724690.html' },
      lugar: 'Londres', lat: 51.503, lon: -0.128,
    },
    {
      id: 'dip-rusia-sin-aviso', revision: 38, hora: '', categoria: 'diplomacia',
      titulo: 'El Kremlin dice que Trump no le avisó a Putin del ataque a Cuba',
      hecho: 'Dmitri Peskov, portavoz de la Presidencia de Rusia, dijo este martes que Donald Trump, presidente de Estados Unidos, no informó a Vladimir Putin, presidente de Rusia, de sus planes de atacar Cuba. Agregó que por ahora no hay una llamada prevista entre los dos y que Moscú seguirá en contacto con Washington (EFE).',
      estado: 'sin-confirmar',
      fuente: { nombre: 'EFE, vía Unitel', url: 'https://unitel.bo/noticias/agencias/el-kremlin-afirma-que-trump-no-informo-a-putin-sobre-planes-de-ee-uu-de-atacar-cuba-KJ25794097' },
      lugar: 'Moscú', lat: 55.752, lon: 37.617,
    },
    {
      id: 'dip-guterres-consejo', revision: 39, hora: '', categoria: 'diplomacia',
      titulo: 'Guterres pide al Consejo de Seguridad que proteja a los cubanos de la escalada',
      hecho: 'António Guterres, secretario general de las Naciones Unidas, dijo en la sesión de emergencia que la población cubana no debería "cargar con las consecuencias de una confrontación militar" y pidió garantizarle alimentos, medicinas y energía. Repitió que el ataque viola el derecho internacional y reclamó a las partes que eviten nuevas acciones militares (EFE).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/guterres-pide-proteger-a-los-cubanos-de-las-consecuencias-de-la-escalada-con-eeuu/' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'dip-putin-llamada', revision: 42, hora: '', categoria: 'diplomacia',
      titulo: 'Putin llama a Díaz-Canel y le expresa "firme solidaridad"',
      hecho: 'Vladimir Putin, presidente de Rusia, habló por teléfono con Miguel Díaz-Canel, presidente de Cuba, y le expresó "firme solidaridad", según el Kremlin. El comunicado llama al ataque una violación del derecho internacional y menciona más cooperación, sin detallar ayuda militar ni económica (EFE). Miguel Díaz-Canel también informó la llamada en X, y los dos coincidieron en que el ataque fue ilegal, arbitrario e injustificado (Prensa Latina, agencia estatal cubana).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/putin-expresa-apoyo-solidario-a-cuba-en-conversacion-con-diaz-canel/' },
      fuente2: { nombre: 'Prensa Latina', url: 'https://www.prensa-latina.cu/2026/12/29/diaz-canel-agradece-a-putin-solidaridad-rusa-tras-agresion/' },
      lugar: 'Moscú', lat: 55.752, lon: 37.617,
      corregido: 'El 29 de diciembre pasó a "Sin confirmar" porque solo el Kremlin había informado la llamada, y volvió a "Confirmado" cuando también la informó Miguel Díaz-Canel.',
    },
    {
      id: 'dip-ferrer-consejo', revision: 41, hora: '', categoria: 'diplomacia',
      titulo: 'El opositor José Daniel Ferrer respalda ante la ONU las medidas de Estados Unidos',
      hecho: 'José Daniel Ferrer, opositor cubano exiliado en Estados Unidos, habló por videoconferencia en la sesión del Consejo de Seguridad y respaldó las medidas de Washington. Describió al gobierno cubano como una dictadura con casi 1.000 presos de conciencia (EFE).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía HolaNews', url: 'https://holanews.com/el-disidente-jose-daniel-ferrer-respalda-ante-la-onu-las-medidas-de-ee-uu-contra-cuba-2/' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'dip-colombia-consejo', revision: 42, hora: '', categoria: 'diplomacia',
      titulo: 'Colombia y Cuba se cruzan en el Consejo de Seguridad',
      hecho: 'Mauricio Gaona, embajador de Colombia ante la ONU, dijo que su país es víctima del "régimen cubano", al que acusó de haber apoyado a grupos guerrilleros durante décadas. Ernesto Soberón Guzmán, embajador de Cuba, contestó que la historia pondrá al gobierno colombiano "en el basurero de la historia" (EFE).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Unitel', url: 'https://unitel.bo/noticias/agencias/cuba-manda-al-gobierno-colombiano-al-basurero-de-la-historia-tras-justificar-ataque-eeuu-KP25800309' },
      fuente2: { nombre: 'EFE, vía Unitel', url: 'https://unitel.bo/noticias/agencias/colombia-dice-ante-el-consejo-de-seguridad-de-onu-que-es-victima-del-regimen-cubano-HP25800153' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'dip-consejo-sin-medidas', revision: 46, hora: '', categoria: 'diplomacia',
      titulo: 'El Consejo de Seguridad termina su sesión sobre Cuba sin medidas ni votación',
      hecho: 'El Consejo de Seguridad de la ONU cerró el martes 29 su reunión de emergencia sin tomar ninguna medida, aunque varios de sus miembros dijeron que el ataque violó el derecho internacional (AP). No se votó ningún texto (Latin Times). Estados Unidos es miembro permanente y tiene poder de veto.',
      estado: 'confirmado',
      fuente: { nombre: 'AP, vía KSTP', url: 'https://kstp.com/ap-top-news/ap-top-news-general/the-latest-us-faces-criticism-at-un-over-cuba-strike-but-security-council-takes-no-action/' },
      fuente2: { nombre: 'Latin Times', url: 'https://www.latintimes.com/un-security-council-no-action-us-strikes-cuba-603643' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'dip-oea', revision: 50, hora: '', categoria: 'diplomacia',
      titulo: 'La OEA pide moderación y no condena el ataque a Cuba',
      hecho: 'Albert Ramdin, secretario general de la Organización de los Estados Americanos (OEA), pidió "actuar con moderación tanto en la acción como en la reacción" y que las acciones de Estados Unidos "se fundamenten en pruebas sólidas". Recordó que los principios de la organización rechazan el uso de la fuerza contra el derecho internacional, reclamó la liberación de los presos políticos en Cuba y ofreció sus buenos oficios (Europa Press). El comunicado evita calificar la agresión y habla de "recientes acciones" (Proceso).',
      estado: 'confirmado',
      fuente: { nombre: 'Europa Press, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/29/la-oea-apela-al-respeto-del-derecho-internacional-y-a-una-solucion-pacifica-tras-el-ataque-de-eeuu-contra-cuba/' },
      fuente2: { nombre: 'Proceso', url: 'https://www.proceso.com.mx/internacional/2026/12/29/la-oea-evita-condenar-ataque-de-estados-unidos-a-cuba-y-pide-moderacion-386314.html' },
      lugar: 'Sede de la OEA, Washington', lat: 38.893, lon: -77.040,
    },
    {
      id: 'dip-escudo-declaracion', revision: 53, hora: '29 dic', categoria: 'diplomacia',
      titulo: 'Los aliados de Trump reconocen sus "preocupaciones de seguridad" sobre Cuba, sin mencionar el ataque',
      hecho: 'Donald Trump, presidente de Estados Unidos, firmó en Mar-a-Lago una declaración conjunta con el Escudo de las Américas. El texto reconoce las "preocupaciones de seguridad" de Washington por el supuesto desarrollo de drones y misiles en Cuba, respalda al pueblo cubano "en sus aspiraciones de libertad" y le pide al gobierno que no escale la violencia contra su población ni contra los países del grupo. No menciona el ataque (CNN). Asistieron representantes de catorce países (El Tiempo); la Casa Blanca no difundió una lista de firmantes (Revista Mercado).',
      estado: 'confirmado',
      fuente: { nombre: 'CNN, vía Egypt Independent', url: 'https://www.egyptindependent.com/us-and-regional-nations-sign-joint-statement-on-cuba/' },
      fuente2: { nombre: 'El Tiempo', url: 'https://www.eltiempo.com/mundo/eeuu-y-canada/donald-trump-y-aliados-del-escudo-de-las-americas-firmaron-una-declaracion-conjunta-tras-el-ataque-a-la-habana-estamos-del-lado-del-pueblo-cubano-3612678' },
      lugar: 'Mar-a-Lago, Florida', punto: 'Mar-a-Lago', lat: 26.677, lon: -80.037,
    },
    {
      id: 'dip-lula-llamada', revision: 53, hora: '29 dic', categoria: 'diplomacia',
      titulo: 'Lula llama a Díaz-Canel y critica la omisión del Consejo de Seguridad',
      hecho: 'Luiz Inácio Lula da Silva, presidente de Brasil, llamó el martes 29 a Miguel Díaz-Canel, presidente de Cuba, para expresar solidaridad con el pueblo cubano, según el Palacio del Planalto. Criticó la omisión del Consejo de Seguridad de la ONU y condenó "el uso del poder económico y bélico contra la soberanía de los países" (Reuters, vía InfoMoney).',
      estado: 'confirmado',
      fuente: { nombre: 'Reuters, vía InfoMoney', url: 'https://www.infomoney.com.br/politica/lula-liga-para-presidente-de-cuba-apos-ataque-dos-eua-e-critica-omissao-da-onu/' },
      lugar: 'Brasilia', lat: -15.794, lon: -47.882,
    },
    {
      id: 'dip-china-pandora', revision: 53, hora: '', categoria: 'diplomacia',
      titulo: 'China advierte que el abuso de la fuerza contra Cuba "abrirá la caja de Pandora"',
      hecho: 'Mao Ning, portavoz de la Cancillería de China, lo dijo el miércoles 30 en Beijing y expresó el apoyo de su país a que Cuba salvaguarde "su independencia y soberanía" (EFE, vía Infobae). Un día antes, Kim Jong-un, líder de Corea del Norte, había llamado "agresiva y bárbara" a la violación de la soberanía cubana, y dijo que mantiene "buenos sentimientos" hacia Donald Trump, presidente de Estados Unidos (Reuters, vía The Gazette).',
      estado: 'confirmado',
      fuente: { nombre: 'EFE, vía Infobae', url: 'https://www.infobae.com/america/agencias/2026/12/30/china-advierte-de-que-el-abuso-de-la-fuerza-contra-cuba-abrira-la-caja-de-pandora/' },
      fuente2: { nombre: 'Reuters, vía The Gazette', url: 'https://gazette.com/2026/12/29/north-koreas-kim-calls-us-strike-on-cuba-barbaric-but-he-has-good-feelings-toward-trump/' },
      lugar: 'Beijing', lat: 39.904, lon: 116.407,
    },
    {
      id: 'dip-mexico-refugio', revision: 54, hora: '29 dic', categoria: 'diplomacia',
      titulo: 'México evaluaría dar refugio a funcionarios cubanos, según fuentes de Reuters',
      hecho: 'México consideraría recibir a funcionarios cubanos que busquen refugio si eso ayuda a una salida pacífica, según dos funcionarios mexicanos anónimos citados por Reuters. Dependería de un entendimiento con Washington, y todavía no hubo ningún pedido. El vocero de Claudia Sheinbaum, presidenta de México, no quiso comentar. Celso Amorim, asesor especial de la presidencia de Brasil, dijo que su país no lo contempla y que sería admitir que ganaron "el unilateralismo y la violencia".',
      estado: 'sin-confirmar',
      fuente: { nombre: 'Reuters, vía WHBL', url: 'https://whbl.com/2026/12/29/mexico-would-consider-refuge-for-cuban-officials-sources-say/' },
      lugar: 'Ciudad de México', lat: 19.433, lon: -99.133,
    },

    // Uruguay
    {
      id: 'uy-comunicado', revision: 1, hora: '', categoria: 'uruguay',
      titulo: 'Uruguay rechaza la acción militar de Estados Unidos y pide desescalar',
      hecho: 'El Ministerio de Relaciones Exteriores expresó el "firme rechazo" del gobierno uruguayo a la acción militar unilateral de Estados Unidos contra Cuba, que considera una violación del derecho internacional y de la Proclama de América Latina y el Caribe como Zona de Paz, adoptada por la CELAC en 2014. Pidió desescalar y un diálogo diplomático que respete la soberanía de Cuba y priorice "el bienestar y las libertades del pueblo cubano".',
      estado: 'confirmado',
      fuente: { nombre: 'Ministerio de Relaciones Exteriores de Uruguay', url: 'https://www.gub.uy/ministerio-relaciones-exteriores/comunicacion/comunicados/gobierno-uruguayo-expresa-rechazo-accion-militar-unilateral-contra-cuba' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-orsi', revision: 24, hora: '', categoria: 'uruguay',
      titulo: 'Yamandú Orsi: "Hoy solo sirve desescalar"',
      hecho: 'Yamandú Orsi, presidente de Uruguay, rechazó en X "la acción militar de esta madrugada" y dijo que "no se puede seguir violentando el Derecho Internacional". Pidió que las autoridades de Estados Unidos y de Cuba sigan dialogando, "por el bien del pueblo de Cuba".',
      estado: 'confirmado',
      fuente: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/nacional/hoy-solo-sirve-desescalar-el-mensaje-yamandu-orsi-el-ataque-estados-unidos-contra-cuba-n6068453' },
      fuente2: { nombre: 'Telenoche', url: 'https://www.telenoche.com.uy/nacionales/orsi-rechazo-ataque-estados-unidos-contra-cuba-no-se-puede-seguir-violentando-el-derecho-internacional-n5409128' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-fa', revision: 1, hora: '27 dic', categoria: 'uruguay',
      titulo: 'El Frente Amplio convoca frente a la Embajada de Estados Unidos',
      hecho: 'El Frente Amplio, la coalición que gobierna Uruguay, condenó el domingo 27 las amenazas de intervención militar contra Cuba y convocó una concentración frente a la Embajada de Estados Unidos en Montevideo para el martes 29 a las 18:30.',
      estado: 'confirmado',
      fuente: { nombre: 'France 24', url: 'https://www.france24.com/es/am%C3%A9rica-latina/20261227-ee-uu-despliega-una-veintena-de-aviones-cisterna-en-florida-en-medio-de-la-tensi%C3%B3n-con-cuba' },
      lugar: 'Embajada de Estados Unidos, Montevideo', lat: -34.915, lon: -56.165,
    },
    {
      id: 'uy-pn', revision: 12, hora: '', categoria: 'uruguay',
      titulo: 'Partido Nacional: "Ni imposiciones extranjeras, ni dictaduras sangrientas"',
      hecho: 'El Partido Nacional, principal partido de la oposición en Uruguay, condenó "categóricamente la intervención militar de los Estados Unidos en Cuba". En la misma declaración, que firma Álvaro Delgado, presidente del partido, rechaza una "dictadura represiva, sangrienta y empobrecedora" y pide más presión política y diplomática para evitar una guerra y terminar con el régimen.',
      estado: 'confirmado',
      fuente: { nombre: 'Telenoche', url: 'https://www.telenoche.com.uy/nacionales/ni-imposiciones-extranjeras-ni-dictaduras-sangrientas-partido-nacional-rechazo-intervencion-eeuu-cuba-n5409132' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-pc', revision: 12, hora: '', categoria: 'uruguay',
      titulo: 'El Partido Colorado condena al gobierno cubano y no menciona el ataque',
      hecho: 'El Comité Ejecutivo del Partido Colorado dijo que la dictadura cubana "debe caer" y exigió "la liberación inmediata e incondicional de todos los presos políticos". El comunicado no se pronuncia sobre el ataque de Estados Unidos.',
      estado: 'confirmado',
      fuente: { nombre: 'Telenoche', url: 'https://www.telenoche.com.uy/nacionales/el-partido-colorado-condeno-la-dictadura-cubana-y-no-se-pronuncio-el-ataque-la-habana-n5409136' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-pi', revision: 20, hora: '', categoria: 'uruguay',
      titulo: 'Partido Independiente: contra la intervención, pero "que esa dictadura caiga"',
      hecho: 'La Mesa Ejecutiva Nacional del Partido Independiente declaró que "en ningún caso" apoya las intervenciones militares como forma de resolver conflictos internacionales. También dijo que es "imprescindible que de una vez por todas esa dictadura caiga" y pidió una democratización con participación de la ciudadanía. Gerardo Sotelo, dirigente del partido, tomó distancia en X: sostuvo que una intervención militar de Estados Unidos es la salida viable para la isla, aunque vaya contra el derecho internacional (El Observador).',
      estado: 'confirmado',
      fuente: { nombre: 'Búsqueda', url: 'https://www.busqueda.com.uy/politica/blancos-condenaron-categoricamente-ataque-militar-estados-unidos-mientras-colorados-celebraron-eventual-caida-la-dictadura-cubana-n5420969' },
      fuente2: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/nacional/desde-la-condena-unanime-la-intervencion-el-respaldo-un-cambio-regimen-asi-reacciono-el-sistema-politico-uruguayo-al-ataque-cuba-n6068461' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-celac-urgencia', revision: 28, hora: '', categoria: 'uruguay',
      titulo: 'Uruguay: se evalúa una reunión de urgencia de la CELAC, sin definir',
      hecho: 'Valeria Csukasi, canciller interina, informó que se evalúa la posibilidad de una reunión de urgencia por Cuba en la CELAC, que preside Uruguay, y en el Grupo de 77 más China, y que aún no está definida. Csukasi y Carolina Cosse, presidenta en ejercicio, recibieron a un colectivo de hijos de exiliados uruguayos en Cuba, que pide un pronunciamiento firme del gobierno.',
      estado: 'confirmado',
      fuente: { nombre: 'Caras y Caretas', url: 'https://www.carasycaretas.com.uy/politica/el-gobierno-se-reunio-hijxs-exiliados-politicos-cuba-el-ataque-eeuu-n102286' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-celac-declaracion', revision: 34, hora: '28 dic', categoria: 'uruguay',
      titulo: 'Uruguay no logró consenso en la CELAC para una declaración sobre Cuba, según La Nación',
      hecho: 'El gobierno de Yamandú Orsi, presidente de Uruguay, propuso el lunes una declaración que defendía a América Latina como "zona de paz", sin hablar de un ataque militar ni nombrar al gobierno de Donald Trump, presidente de Estados Unidos, según La Nación. El primero en oponerse fue Abelardo de la Espriella, presidente de Colombia, y también la rechazaron Argentina, Ecuador y Bolivia, entre otros. La nota no identifica a sus fuentes.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'La Nación', url: 'https://www.lanacion.com.ar/estados-unidos/desintegracion-y-silencio-el-ataque-a-cuba-expone-la-paralisis-de-america-latina-nid28122026/' },
      fuente2: { nombre: 'Diário do Centro do Mundo, que cita a UOL', url: 'https://diariodocentrodomundo.com.br/governos-de-direita-barram-declaracao-de-apoio-a-cuba-apos-ataque-dos-eua' },
      lugar: 'Montevideo', lat: -34.906, lon: -56.199,
    },
    {
      id: 'uy-consejo', revision: 48, hora: '', categoria: 'uruguay',
      titulo: 'Uruguay rechaza el ataque ante el Consejo de Seguridad de la ONU',
      hecho: 'Laura Dupuy Lasserre, embajadora de Uruguay ante las Naciones Unidas, expresó en la sesión del martes 29 el "firme rechazo a la acción militar unilateral" y dijo que viola el derecho internacional. Uruguay no integra hoy el Consejo y no tenía voto (El Observador). También llamó a un diálogo diplomático (Nodal).',
      estado: 'confirmado',
      fuente: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/nacional/uruguay-la-onu-el-ataque-eeuu-cuba-viola-el-derecho-internacional-n6068613' },
      fuente2: { nombre: 'Nodal', url: 'https://www.nodal.am/2026/12/uruguay-la-embajadora-de-uruguay-ante-las-naciones-unidas-laura-dupuy-lasserre-exigio-respetar-la-soberania-de-cuba/' },
      lugar: 'Naciones Unidas, Nueva York', lat: 40.749, lon: -73.968,
    },
    {
      id: 'uy-concentracion', revision: 49, hora: '18:30', categoria: 'uruguay',
      titulo: 'Cientos de personas protestan en Montevideo contra el ataque a Cuba',
      hecho: 'Cientos de personas se concentraron el martes 29 frente a la Embajada de Estados Unidos en Montevideo, convocadas por el Frente Amplio, la coalición que gobierna Uruguay, y la central sindical PIT-CNT. Marcelo Abdala, presidente del PIT-CNT, pidió el fin del "genocidio a plazos del pueblo cubano" (El Observador). Fernando Pereira, presidente del Frente Amplio, dijo que bombardear un país ajeno "es un acto que solo puede ser repudiable" y admitió que puede haber diferencias sobre el modelo de gobierno de Cuba (Subrayado).',
      estado: 'confirmado',
      fuente: { nombre: 'El Observador', url: 'https://www.elobservador.com.uy/nacional/cientos-personas-se-manifiestan-frente-la-embajada-estados-unidos-montevideo-apoyo-cuba-n6068639' },
      fuente2: { nombre: 'Subrayado', url: 'https://www.subrayado.com.uy/pit-cnt-y-frente-amplio-realizan-movilizacion-rechazo-la-intervencion-estados-unidos-cuba-n1027215' },
      lugar: 'Embajada de Estados Unidos, Montevideo', lat: -34.915, lon: -56.165,
    },

    // Antes del ataque
    {
      id: 'antes-negociacion-activos', revision: 48, hora: '15 dic', categoria: 'antes',
      titulo: 'Washington pidió a Cuba ceder el control de grandes empresas estatales, según USA Today',
      hecho: 'El gobierno de Donald Trump, presidente de Estados Unidos, presionó a Cuba para que cediera el control de grandes industrias estatales. En la versión más extrema, ayudaría a privatizar puertos y propiedades que Fidel Castro nacionalizó desde 1959, a cambio de aliviar las sanciones, según fuentes anónimas de USA Today. Un alto funcionario cubano, sin identificar, lo llamó "más que extorsión"; la Casa Blanca no le respondió al diario. Donald Trump dice que Cuba rechazó una última oportunidad en la víspera del ataque.',
      estado: 'sin-confirmar',
      fuente: { nombre: 'USA Today, vía Yahoo', url: 'https://www.yahoo.com/news/politics/articles/trumps-us-cuba-talks-collapsed-121247779.html' },
      fuente2: { nombre: 'USA Today, vía Yahoo Canadá', url: 'https://ca.news.yahoo.com/trump-wanted-cubas-billions-talks-221540237.html' },
      lugar: 'Washington', lat: 38.897, lon: -77.036,
    },
    {
      id: 'antes-diesel', revision: 4, hora: '26 dic', categoria: 'antes',
      titulo: 'Incautan diésel rumbo a Cuba',
      hecho: 'Autoridades de República Dominicana, con apoyo de agencias de Estados Unidos, incautaron unos 70.000 galones de diésel que iban a Cuba.',
      estado: 'confirmado',
      fuente: { nombre: 'Diario Libre', url: 'https://www.diariolibre.com/mundo/america-latina/2026/12/28/buque-de-diesel-incautado-en-rd-ya-habia-sido-interceptado-por-eeuu/3759701' },
      lugar: 'Santo Domingo', lat: 18.486, lon: -69.931,
    },
    {
      id: 'antes-cisternas', revision: 1, hora: '27 dic', categoria: 'antes',
      titulo: 'Una veintena de aviones cisterna llegan a Florida',
      hecho: 'Estados Unidos envió a Florida una veintena de aviones cisterna en plena tensión con Cuba.',
      estado: 'confirmado',
      fuente: { nombre: 'France 24', url: 'https://www.france24.com/es/am%C3%A9rica-latina/20261227-ee-uu-despliega-una-veintena-de-aviones-cisterna-en-florida-en-medio-de-la-tensi%C3%B3n-con-cuba' },
      lugar: 'Florida', lat: 27.8, lon: -81.7,
    },
    {
      id: 'antes-caricom', revision: 4, hora: '27 dic', categoria: 'antes',
      titulo: 'La Caricom ofrece mediar',
      hecho: 'La mayoría de los miembros de la Comunidad del Caribe ofreció mediar entre Estados Unidos y Cuba. Guyana reservó su posición y Trinidad y Tobago se desvinculó.',
      estado: 'confirmado',
      fuente: { nombre: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2026/12/27/caricom-offers-to-mediate-between-cuba-and-the-us-amid-rising-tensions' },
      lugar: 'Georgetown, Guyana', punto: 'Georgetown', lat: 6.801, lon: -58.155,
    },
  ] as Entrada[],

  noSabemos: [
    'Si hubo más víctimas que el herido que informa La Habana.',
    'Qué había dentro de los edificios alcanzados: Reuters verificó el daño, pero no las armas que Washington dice haber destruido.',
    'Qué haría Cuba ante otro ataque: Miguel Díaz-Canel dice que no atacará a Estados Unidos, pero que se defenderá.',
    'Si hay contactos entre Washington y La Habana, y sobre qué: Donald Trump, presidente de Estados Unidos, dice que hay conversaciones, y el Departamento de Estado habla de una salida ordenada de su embajada; Miguel Díaz-Canel, presidente de Cuba, y Bruno Rodríguez Parrilla, su canciller, dicen que no hay diálogo.',
    'Si La Habana recibió el mensaje de que no habría otro ataque, que según Marco Rubio se mandó por cinco vías, y por cuáles.',
    'Qué plazo tendrán los diplomáticos de Estados Unidos para irse de Cuba: Fox News habla de 72 a 96 horas, y un funcionario del Departamento de Estado dijo a EFE que La Habana no fijó ninguno.',
    'Cuánto dura el "periodo corto" que Donald Trump da para hablar, si él mismo dice que no pone plazos, y qué haría después.',
    'Si la Asamblea General de la ONU, donde no hay veto, hará la sesión de emergencia que pidió Cuba (14ymedio).',
    'Qué pruebas tiene Washington de que los drones cubanos eran una amenaza para Estados Unidos: Mike Waltz, su embajador ante la ONU, mostró fotos en el Consejo de Seguridad, sin verificación independiente.',
    'Si habrá una reunión de urgencia de la CELAC o del Grupo de 77 más China por Cuba, y quién la convocaría.',
  ],

  viene: [
    { cuando: '30 dic', texto: 'Vence el plazo para que el gobierno de Donald Trump entregue al Congreso el informe que exige la ley de poderes de guerra, según la carta de los senadores demócratas.' },
    { cuando: '30 dic, 16:00', texto: 'Vence la prohibición de Estados Unidos a sus aerolíneas de volar sobre el este de Cuba, salvo que la extienda otra vez (FAA).' },
    { cuando: '2 ene', texto: 'Fecha en que las aerolíneas de Estados Unidos prevén volver a volar a Cuba (Europa Press).' },
    { cuando: '3 ene', texto: 'Asume el nuevo Congreso de Estados Unidos, con mayoría demócrata en las dos cámaras.' },
    { cuando: '4 ene', texto: 'Fecha límite que 18 senadores demócratas le pusieron a Donald Trump para responder por escrito sobre el ataque.' },
    { cuando: 'Semana del 4 ene', texto: 'Los demócratas impulsan en la Cámara de Representantes una resolución de poderes de guerra sobre Cuba, según su líder, Hakeem Jeffries (CBS News).' },
    { cuando: '5 ene', texto: 'Sesión clasificada del Comité de Inteligencia del Senado de Estados Unidos sobre el ataque, con Jay Clayton, director de Inteligencia Nacional, y John Ratcliffe, director de la CIA (NBC Miami).' },
    { cuando: '27 ene', texto: 'Audiencia con Marco Rubio, secretario de Estado, que planea el senador demócrata Chris Coons; Rubio aceptó de manera informal (AP).' },
  ],

  /** La lectura la escribe Martín Sarthou. Vacía, la página muestra que está pendiente. */
  lectura: 'Buena parte del mundo protesta por el ataque a Cuba y Donald Trump, presidente de Estados Unidos, avisa que no terminó. El Reino Unido dice que no vio pruebas que lo justifiquen y aun así evita criticar de frente a Washington, igual que Australia e India (The New York Times). La Unión Europea pide "máxima contención" sin condenar; Colombia y Argentina aplauden. En las reacciones que reunimos en esta página no hay una sola medida contra Estados Unidos: solo La Habana pasó a los hechos y rompió relaciones. Leo el bombardeo como presión para que la cúpula cubana acepte la salida, y ese margen que le deja el resto del mundo como parte de la presión. La negociación lleva meses. En mayo, John Ratcliffe, director de la CIA, viajó a La Habana con una advertencia (CBS News). En diciembre, según The New York Times, Washington les ofreció a los principales dirigentes el exilio en Turquía si dejaban el poder; Carlos Fernández de Cossío, viceministro de Relaciones Exteriores de Cuba, dijo que eran fábulas (USA Today). El propio Trump admitió que la inteligencia no indicaba un ataque inminente de Cuba (CBS News), y ahora ofrece hablar "por un periodo corto de tiempo" antes de actuar (CNN Chile). El 29 de diciembre, el Consejo de Seguridad de la ONU trató el ataque con el atacante en la sala y con poder de veto.',
};
