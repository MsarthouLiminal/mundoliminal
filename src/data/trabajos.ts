/**
 * Trabajos de LIMINAL Talks: marcas, casos y agenda.
 *
 * Para sumar una foto: guardarla en public/images/talks/ en dos tamaños,
 * 1200x800 (nombre.jpg) y 720x480 (nombre-720.jpg), y poner la ruta del
 * grande en `foto` del caso (por ejemplo '/images/talks/wtc.jpg').
 * Para sumar un logo: copiarlo a public/brand/clientes/ y poner la ruta en
 * `logo` de la marca. Se muestra en un solo tono, sin importar el color original.
 */

export interface Marca {
  nombre: string;
  logo?: string;
}

export interface Caso {
  cliente: string;
  etiqueta: string;
  formato: 'Presentación analítica' | 'Conversación y conducción' | 'Presentación y conversación';
  fecha?: string;
  lugar?: string;
  texto: string;
  foto?: string;
  fotoAlt?: string;
}

/**
 * invitacion: "Por invitación". abierto: "Inscripción abierta" (va con enlace).
 * publico: "Abierto al público", sin enlace de inscripción.
 * reserva: "Con reserva" (va con el teléfono en `reservas`).
 * Si no se sabe todavía, se deja sin `acceso` y la ficha no dice nada.
 */
export type Acceso = 'invitacion' | 'abierto' | 'publico' | 'reserva';

export interface Evento {
  fecha: string;
  hora?: string;
  ciudad: string;
  lugar?: string;
  titulo: string;
  formato: 'Charla' | 'Conversación' | 'Moderación' | 'Conducción';
  detalle: string;
  organiza: string;
  acceso?: Acceso;
  /** Enlace de inscripción, solo para eventos abiertos. */
  inscripcion?: string;
  /** Teléfono de reservas, tal como se muestra (el enlace tel: se arma solo). */
  reservas?: string;
  /** Un enlace extra, por ejemplo el Instagram del lugar. */
  enlace?: { href: string; texto: string };
  /** Quién produce el encuentro; aparece como "Producción ..." junto a quién organiza. */
  produccion?: string;
}

/** Con quiénes trabajó LIMINAL Talks. */
export const MARCAS: Marca[] = [
  { nombre: 'WTC Uruguay' },
  { nombre: 'WTC Punta del Este' },
  { nombre: 'REF Uruguay' },
  { nombre: 'Sancor Seguros' },
  { nombre: 'Randstad' },
  { nombre: 'Amber Latam' },
  { nombre: 'MBRF' },
  { nombre: 'Fenicio' },
  { nombre: 'Nantas' },
  { nombre: "L'Oréal Uruguay" },
  { nombre: 'Hormetal' },
  { nombre: 'Burocracia Creativa' },
  { nombre: 'Sudamericano de Pickleball' },
  { nombre: 'TEDxParqueRodó' },
  { nombre: 'Ministerio de Relaciones Exteriores' },
  { nombre: 'BMI' },
  { nombre: 'Segura Bank' },
  { nombre: 'Club del Inversor' },
];

export const CASOS: Caso[] = [
  {
    cliente: 'Ministerio de Relaciones Exteriores',
    etiqueta: 'Centenario de Héctor Gros Espiell',
    formato: 'Conversación y conducción',
    fecha: '15 dic 2026',
    lugar: 'Auditorio Reynaldo Gargano, Montevideo',
    texto:
      'Moderación de la presentación de la reedición de "De diplomacia e historia", el libro de Héctor Gros Espiell, ex canciller de la República, en el centenario de su nacimiento. En la mesa, Mario Lubetkin, ministro de Relaciones Exteriores; la profesora Mónica Nieves; el embajador Juan José Arteaga, y el expresidente Luis Alberto Lacalle Herrera.',
    foto: '/images/talks/gros-espiell-diplomacia.jpg',
    fotoAlt: 'La mesa de la presentación de "De diplomacia e historia", de Héctor Gros Espiell, en el Auditorio Reynaldo Gargano, frente al panel del Ministerio de Relaciones Exteriores y la bandera uruguaya.',
  },
  {
    cliente: 'TEDxParqueRodó',
    etiqueta: "Vamo' Arriba",
    formato: 'Presentación analítica',
    fecha: '12 dic 2026',
    lugar: 'FADU, Montevideo',
    texto:
      'Charla "El oficio no se jubila" en la nueva edición de TEDx en Montevideo: qué sigue valiendo del oficio frente a la inteligencia artificial, y lo que la máquina no hace. Saber a quién llamar, decidir qué dejar afuera, estar ahí.',
    foto: '/images/talks/tedx-parque-rodo.jpg',
    fotoAlt: 'Martín Sarthou habla en el escenario de TEDxParqueRodó, frente a la pantalla con la lámina "Lo que la máquina no hace: saber a quién llamar, decidir qué dejar afuera, estar ahí".',
  },
  {
    cliente: 'Sudamericano de Pickleball',
    etiqueta: 'Forum del 1.er Sudamericano',
    formato: 'Presentación analítica',
    fecha: '18 nov 2026',
    lugar: 'Carmelo Resort & Spa, Carmelo',
    texto:
      'Charla "Un torneo es histórico cuando alguien lo cuenta": cómo se construye el relato de un deporte y qué hace que una historia llegue a los medios, con el pickleball como caso, un deporte que recién se está desarrollando en Uruguay.',
    foto: '/images/talks/sudamericano-pickleball.jpg',
    fotoAlt: 'Martín Sarthou en el escenario del Forum del Sudamericano de Pickleball, en Carmelo, junto a la pantalla con las marcas del torneo.',
  },
  {
    cliente: 'Burocracia Creativa',
    etiqueta: 'Edición 2026',
    formato: 'Presentación analítica',
    fecha: '12 nov 2026',
    lugar: 'Centro Cultural de España, Montevideo',
    texto:
      'Charla "¿Quién puede apagar tu IA? Geopolítica de lo que no se ve detrás de un botón": un recorrido en siete paradas, de la pantalla y la aplicación al cable, el centro de datos, el chip, los minerales y la energía, para ver quién controla cada tramo y quién puede cortarlo.',
    foto: '/images/talks/burocracia-creativa.jpg',
    fotoAlt: 'Martín Sarthou en Burocracia Creativa 2026, frente a la pantalla con la parada del chip: ASML, la única empresa que fabrica las máquinas de litografía EUV.',
  },
  {
    cliente: 'Hormetal',
    etiqueta: '15 años',
    formato: 'Conversación y conducción',
    fecha: '28 oct 2026',
    lugar: 'Hyatt, Montevideo',
    texto:
      'Celebración de los 15 años de Hormetal junto a clientes e invitados de la empresa, que incluyó una conversación con un economista.',
    foto: '/images/talks/hormetal-15-anios.jpg',
    fotoAlt: 'Martín Sarthou en el atril, con el logo de Hormetal en la pantalla, durante el encuentro por los 15 años de la empresa.',
  },
  {
    cliente: 'WTC Punta del Este',
    etiqueta: 'Leading Sessions',
    formato: 'Presentación analítica',
    fecha: '22 oct 2026',
    lugar: 'WTC Free Zone, Punta del Este',
    texto:
      'Charla "Techo propio. El Cono Sur después del 25 de octubre": qué cambia en la región si en Brasil gana Lula o Flávio Bolsonaro, el contexto de Argentina y los movimientos de Estados Unidos y China, leídos desde las decisiones de las empresas que invierten en Uruguay.',
    foto: '/images/talks/wtc-punta-del-este.jpg',
    fotoAlt: 'Martín Sarthou da la charla de Leading Sessions en WTC Punta del Este, con la sala de espaldas en primer plano.',
  },
  {
    cliente: 'Lanzamiento de I WILL',
    etiqueta: "Giorgio Armani, L'Oréal Uruguay",
    formato: 'Conversación y conducción',
    fecha: '19 oct 2026',
    texto:
      'Conducción de la noche y conversación con el actor Agustín Della Corte, protagonista del short film de la fragancia, y el psicólogo Alejandro De Barbieri sobre la voluntad y la disciplina, ante clientes e invitados de la marca.',
    foto: '/images/talks/iwill-giorgio-armani.jpg',
    fotoAlt: 'Martín Sarthou conversa con Agustín Della Corte y Alejandro De Barbieri en el lanzamiento de I WILL, de Giorgio Armani.',
  },
  {
    cliente: 'Nantas',
    etiqueta: 'Puntos de Inflexión',
    formato: 'Conversación y conducción',
    fecha: '16 oct 2026',
    lugar: 'WTC Free Zone, Montevideo',
    texto:
      'Encuentro para clientes e invitados de Nantas: una conversación con María Noel Riccetto, directora artística del Ballet Nacional del Sodre, sobre las decisiones detrás de los cambios de etapa en la vida.',
    foto: '/images/talks/nantas-puntos-de-inflexion.jpg',
    fotoAlt: 'Martín Sarthou conversa con María Noel Riccetto en Puntos de Inflexión, el encuentro de Nantas.',
  },
  {
    cliente: 'WTC Uruguay',
    etiqueta: 'Leading Sessions',
    formato: 'Presentación analítica',
    fecha: '17 jun 2026',
    lugar: 'WTC Free Zone, Montevideo',
    texto:
      'Charla "El nuevo mapa del poder mundial" para unos 100 CEOs y gerentes senior del ecosistema WTC: los cambios que van a pesar en la economía, las alianzas y las decisiones estratégicas de los próximos años. WTC es cliente recurrente de LIMINAL Talks.',
    foto: '/images/talks/wtc-leading-sessions.jpg',
    fotoAlt: 'Pieza de difusión de Leading Sessions: "El nuevo mapa del poder mundial", con Martín Sarthou.',
  },
  {
    cliente: 'El ahorro cambió de dirección',
    etiqueta: 'BMI · Segura Bank · Club del Inversor',
    formato: 'Presentación y conversación',
    fecha: '20 ago 2026',
    lugar: 'WTC, Montevideo',
    texto:
      'Apertura analítica, "El miedo también decide", y conducción de la conversación entre BMI, Segura Bank y Club del Inversor sobre el nuevo mapa del ahorro en América Latina.',
    foto: '/images/talks/el-ahorro-cambio-de-direccion.jpg',
    fotoAlt: 'Martín Sarthou durante la apertura "El miedo también decide".',
  },
  {
    cliente: 'Sancor Seguros',
    etiqueta: 'Coyuntura y riesgo país',
    formato: 'Presentación y conversación',
    texto:
      'Dos encuentros: una presentación analítica de coyuntura y la Country Risk Conference Uruguay 2025, junto a Coface, con entrevista a la presidenta de la Unión de Exportadores del Uruguay.',
    foto: '/images/talks/sancor-seguros.jpg',
    fotoAlt: 'Martín Sarthou entrevista en escena a la presidenta de la Unión de Exportadores en la Country Risk Conference Uruguay 2025.',
  },
  {
    cliente: 'Randstad',
    etiqueta: 'Talento y empresas',
    formato: 'Conversación y conducción',
    texto:
      'Moderación de la presentación del estudio de Randstad sobre las empresas que mejor gestionan el talento, con una entrevista en escena.',
    foto: '/images/talks/randstad.jpg',
    fotoAlt: 'Martín Sarthou en el escenario de Randstad, durante la presentación del estudio.',
  },
  {
    cliente: 'Amber Latam',
    etiqueta: 'Mercados e inversión',
    formato: 'Conversación y conducción',
    fecha: '29 abr 2026',
    lugar: 'En línea',
    texto:
      '"El mundo en juego: una conversación con BlackRock". Entrevista a Benjamin Souza, Managing Director de BlackRock, para la comunidad de Amber Latam.',
    foto: '/images/talks/amber-latam.jpg',
    fotoAlt: 'Benjamin Souza, de BlackRock, y Martín Sarthou en el webinar de Amber Latam.',
  },
  {
    cliente: 'Fenicio Talks 2026',
    etiqueta: 'Fenicio',
    formato: 'Conversación y conducción',
    fecha: '8 oct 2026',
    lugar: 'WTC, Montevideo',
    texto: 'Conducción del encuentro anual de Fenicio con grandes marcas del retail uruguayo.',
    foto: '/images/talks/fenicio-talks.jpg',
    fotoAlt: 'Martín Sarthou conduce Fenicio Talks 2026.',
  },
  {
    cliente: 'REF Uruguay',
    etiqueta: 'Foros de empresarios y gerentes',
    formato: 'Presentación analítica',
    fecha: '2026',
    lugar: 'Montevideo y Colonia',
    texto:
      'Charlas para foros de REF Uruguay sobre minerales críticos, "La Cuenca del Plata cambió de manos" y "¿En qué mundo vivimos?", con un caso por rubro para cada sala.',
  },
  {
    cliente: 'MBRF',
    etiqueta: 'Evento corporativo',
    formato: 'Conversación y conducción',
    texto: 'Maestro de ceremonias en un evento con público de alto nivel.',
  },
];

/**
 * Agenda. Los eventos con fecha pasada pasan solos a "Encuentros recientes"
 * en cada publicación del sitio (se reconstruye cada 6 horas).
 */
export const AGENDA: Evento[] = [
  {
    fecha: '2026-10-16',
    hora: '9:15',
    ciudad: 'Montevideo',
    lugar: 'WTC Free Zone, piso 22',
    titulo: 'Puntos de Inflexión',
    formato: 'Conversación',
    detalle:
      'Con María Noel Riccetto, directora artística del Ballet Nacional del Sodre: los desafíos y las decisiones detrás de los cambios de etapa en la vida.',
    organiza: 'Nantas',
    acceso: 'invitacion',
  },
  {
    fecha: '2026-10-20',
    hora: '20:30',
    ciudad: 'Montevideo',
    titulo: 'Mercosur y la Unión Europea: ¿un acuerdo comercial en un nuevo mapa geopolítico?',
    formato: 'Moderación',
    detalle:
      'Serie Degustación de conocimientos. Con la embajadora Valeria Csukasi, subsecretaria de Relaciones Exteriores, y el economista Marcel Vaillant.',
    organiza: 'Degustación de conocimientos',
    acceso: 'invitacion',
  },
  {
    fecha: '2026-10-22',
    hora: '18:00 a 20:30',
    ciudad: 'Punta del Este',
    lugar: 'WTC Punta del Este',
    titulo: 'El Cono Sur después del 25 de octubre',
    formato: 'Charla',
    detalle:
      'Leading Sessions. Qué cambia en la región si en Brasil gana Lula o Flavio Bolsonaro, y qué ya cambió; el contexto de Argentina y los movimientos de Estados Unidos y China. Presencial, con cupos limitados.',
    organiza: 'World Trade Center Punta del Este',
    acceso: 'abierto',
    inscripcion: 'https://lnkd.in/dSP2hp-F',
  },
  {
    fecha: '2026-10-28',
    ciudad: 'Montevideo',
    lugar: 'Hyatt',
    titulo: '15 años de Hormetal',
    formato: 'Conversación',
    detalle: 'Conversación con un economista en el aniversario de la empresa.',
    organiza: 'Hormetal',
    acceso: 'invitacion',
  },
  {
    fecha: '2026-11-12',
    hora: '15:00 a 15:50',
    ciudad: 'Montevideo',
    lugar: 'Centro Cultural de España, Rincón 629',
    titulo: '¿Quién puede apagar tu IA? Geopolítica de lo que no se ve detrás de un botón',
    formato: 'Charla',
    detalle:
      'Burocracia Creativa 2026. Lo que no se ve detrás de apretar un botón de inteligencia artificial: quién controla la infraestructura, quién puede cortarla y qué significa eso para el Estado uruguayo.',
    organiza: 'Burocracia Creativa',
    acceso: 'publico',
  },
  {
    fecha: '2026-11-18',
    hora: '19:00',
    ciudad: 'Carmelo',
    lugar: 'Carmelo Resort & Spa',
    titulo: 'Un torneo es histórico cuando alguien lo cuenta',
    formato: 'Charla',
    detalle:
      'Forum del 1.er Sudamericano de Pickleball. Cómo se construye el relato de un deporte y qué hace que una historia llegue a los medios, con el pickleball como caso: un deporte que recién se está desarrollando en Uruguay.',
    organiza: 'Sudamericano de Pickleball',
    acceso: 'invitacion',
  },
  {
    fecha: '2026-12-12',
    ciudad: 'Montevideo',
    lugar: 'FADU, Bulevar Artigas 1031',
    titulo: 'El oficio no se jubila',
    formato: 'Charla',
    detalle: "TEDxParqueRodó, la nueva edición de TEDx en Montevideo, con el lema \"Vamo' Arriba\".",
    organiza: 'TEDxParqueRodó',
    acceso: 'publico',
  },
  {
    fecha: '2026-12-15',
    hora: '15:00',
    ciudad: 'Montevideo',
    lugar: 'Auditorio Reynaldo Gargano, Colonia 1206',
    titulo: 'De diplomacia e historia, de Héctor Gros Espiell',
    formato: 'Moderación',
    detalle:
      'Presentación de la reedición del libro, con motivo del centenario del nacimiento de Héctor Gros Espiell. Abre Mario Lubetkin, ministro de Relaciones Exteriores. Diálogo sobre la obra con la profesora Mónica Nieves y el embajador Juan José Arteaga. Cierra Luis Alberto Lacalle Herrera, expresidente de la República.',
    organiza: 'Ministerio de Relaciones Exteriores y Fundación de Cultura Universitaria',
    acceso: 'invitacion',
  },
  // La charla para el directorio de UTE (Parque UTE-Antel, Minas) se pasó a 2027,
  // todavía sin fecha. Vuelve a la agenda cuando la haya.
];

const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];

/** "2026-10-16" → { dia: 'vie', num: '16', mes: 'oct' } */
export function partesFecha(iso: string) {
  const [a, m, d] = iso.split('-').map(Number);
  const f = new Date(Date.UTC(a, m - 1, d));
  return { dia: DIAS[f.getUTCDay()], num: String(d), mes: MESES[m - 1], anio: String(a) };
}

/** Fecha de hoy en Montevideo, como "AAAA-MM-DD". */
export function hoyMontevideo(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo' }).format(new Date());
}

export function proximos(): Evento[] {
  const hoy = hoyMontevideo();
  return AGENDA.filter((e) => e.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export function recientes(): Evento[] {
  const hoy = hoyMontevideo();
  return AGENDA.filter((e) => e.fecha < hoy).sort((a, b) => b.fecha.localeCompare(a.fecha));
}
