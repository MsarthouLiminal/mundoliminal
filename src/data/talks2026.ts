/**
 * El 2026 en charlas: el año de LIMINAL Talks, en orden.
 *
 * Sale de CASOS y AGENDA (src/data/trabajos.ts). Las cifras de la página se
 * cuentan de esta lista: encuentros (cada entrada suma su `cantidad`, o 1),
 * ciudades (sin contar lo que fue en línea) y organizaciones distintas.
 * Las entradas sin fecha van en "A lo largo del año"; las fechadas, mes por mes.
 * Si se suma un encuentro, las cifras se actualizan solas.
 */

export type Tipo = 'Charla' | 'Charlas' | 'Conversación' | 'Moderación' | 'Conducción' | 'Charla y conversación';

export interface Encuentro {
  /** AAAA-MM-DD. Sin fecha, va en "A lo largo del año". */
  fecha?: string;
  /** Cuántos encuentros cuenta esta entrada (las 12 charlas de REF Uruguay). Por defecto, 1. */
  cantidad?: number;
  titulo: string;
  tipo: Tipo;
  /** Quién organizó. Cada nombre cuenta una vez en la cifra de organizaciones. */
  organiza: string[];
  /** Sala o lugar, si se sabe. */
  lugar?: string;
  /** Ciudad (o varias), o 'En línea'. Sin ciudad, no suma a la cifra. */
  ciudad?: string | string[];
  linea: string;
  foto?: string;
  fotoAlt?: string;
}

export const ANIO_2026: Encuentro[] = [
  {
    cantidad: 12,
    titulo: 'Foros de REF Uruguay',
    tipo: 'Charlas',
    organiza: ['REF Uruguay'],
    ciudad: ['Montevideo', 'Colonia'],
    linea: 'Doce charlas para distintos grupos de empresarios y gerentes de REF Uruguay, con un caso por rubro para cada sala.',
    foto: '/images/talks/ref-colonia.jpg',
    fotoAlt: 'Foto de grupo de un foro de REF Uruguay en Colonia, al aire libre, bajo los eucaliptos.',
  },
  {
    titulo: 'Un mundo en reconfiguración',
    tipo: 'Conversación',
    organiza: ['Sancor Seguros', 'Coface'],
    ciudad: 'Montevideo',
    linea:
      'Entrevista a Carmen Porteiro, presidenta de la Unión de Exportadores del Uruguay, sobre el desafío de competir en un mundo incierto.',
    foto: '/images/talks/coface-2026.jpg',
    fotoAlt: 'Martín Sarthou entrevista a Carmen Porteiro, presidenta de la Unión de Exportadores del Uruguay, en la conferencia "Un mundo en reconfiguración".',
  },
  {
    titulo: 'El estudio de talento de Randstad',
    tipo: 'Moderación',
    organiza: ['Randstad'],
    ciudad: 'Montevideo',
    linea: 'Moderación de la presentación del estudio sobre las empresas que mejor gestionan el talento, con una entrevista en escena.',
    foto: '/images/talks/randstad.jpg',
    fotoAlt: 'Martín Sarthou en el escenario de Randstad, durante la presentación del estudio.',
  },
  {
    titulo: 'Evento corporativo de MBRF',
    tipo: 'Conducción',
    organiza: ['MBRF'],
    ciudad: 'Tacuarembó',
    linea: 'Maestro de ceremonias en un evento de la empresa con público de alto nivel.',
  },
  {
    fecha: '2026-04-29',
    titulo: 'El mundo en juego: una conversación con BlackRock',
    tipo: 'Conversación',
    organiza: ['Amber Latam'],
    ciudad: 'En línea',
    linea: 'Entrevista a Benjamin Souza, Managing Director de BlackRock, para la comunidad de Amber Latam.',
    foto: '/images/talks/amber-latam.jpg',
    fotoAlt: 'Benjamin Souza, de BlackRock, y Martín Sarthou en el webinar de Amber Latam.',
  },
  {
    fecha: '2026-06-17',
    titulo: 'El nuevo mapa del poder mundial',
    tipo: 'Charla',
    organiza: ['WTC Uruguay'],
    lugar: 'WTC Free Zone',
    ciudad: 'Montevideo',
    linea:
      'Leading Sessions, para unos 100 CEOs y gerentes del ecosistema WTC: los cambios que van a pesar en la economía, las alianzas y las decisiones de los próximos años.',
    foto: '/images/talks/wtc-leading-sessions.jpg',
    fotoAlt: 'Pieza de difusión de Leading Sessions: "El nuevo mapa del poder mundial", con Martín Sarthou.',
  },
  {
    fecha: '2026-08-20',
    titulo: 'El ahorro cambió de dirección',
    tipo: 'Charla y conversación',
    organiza: ['BMI', 'Segura Bank', 'Club del Inversor'],
    lugar: 'WTC',
    ciudad: 'Montevideo',
    linea:
      'Apertura analítica, "El miedo también decide", y conducción de la conversación sobre el nuevo mapa del ahorro en América Latina.',
    foto: '/images/talks/el-ahorro-cambio-de-direccion.jpg',
    fotoAlt: 'Martín Sarthou durante la apertura "El miedo también decide".',
  },
  {
    fecha: '2026-10-08',
    titulo: 'Fenicio Talks 2026',
    tipo: 'Conducción',
    organiza: ['Fenicio'],
    lugar: 'WTC',
    ciudad: 'Montevideo',
    linea: 'Conducción del encuentro anual de Fenicio con grandes marcas del retail uruguayo.',
    foto: '/images/talks/fenicio-talks.jpg',
    fotoAlt: 'Martín Sarthou conduce Fenicio Talks 2026.',
  },
  {
    fecha: '2026-10-16',
    titulo: 'Puntos de Inflexión',
    tipo: 'Conversación',
    organiza: ['Nantas'],
    lugar: 'WTC Free Zone',
    ciudad: 'Montevideo',
    linea:
      'Conversación con María Noel Riccetto, directora artística del Ballet Nacional del Sodre, sobre las decisiones detrás de los cambios de etapa.',
    foto: '/images/talks/nantas-puntos-de-inflexion.jpg',
    fotoAlt: 'Martín Sarthou conversa con María Noel Riccetto en Puntos de Inflexión, el encuentro de Nantas.',
  },
  {
    fecha: '2026-10-19',
    titulo: 'Lanzamiento de I WILL, de Giorgio Armani',
    tipo: 'Conducción',
    organiza: ["L'Oréal Uruguay"],
    linea:
      'Conducción de la noche y conversación con el actor Agustín Della Corte y el psicólogo Alejandro De Barbieri sobre la voluntad y la disciplina.',
    foto: '/images/talks/iwill-giorgio-armani.jpg',
    fotoAlt: 'Martín Sarthou conversa con Agustín Della Corte y Alejandro De Barbieri en el lanzamiento de I WILL, de Giorgio Armani.',
  },
  {
    fecha: '2026-10-20',
    titulo: 'Mercosur y la Unión Europea: ¿un acuerdo comercial en un nuevo mapa geopolítico?',
    tipo: 'Moderación',
    organiza: ['Degustación de conocimientos'],
    ciudad: 'Montevideo',
    linea: 'Con la embajadora Valeria Csukasi, subsecretaria de Relaciones Exteriores, y el economista Marcel Vaillant.',
  },
  {
    fecha: '2026-10-22',
    titulo: 'Techo propio. El Cono Sur después del 25 de octubre',
    tipo: 'Charla',
    organiza: ['WTC Punta del Este'],
    lugar: 'WTC Free Zone',
    ciudad: 'Punta del Este',
    linea:
      'Qué cambia en la región según quién gane en Brasil, con Argentina, Estados Unidos y China en el mapa, leído desde las empresas que invierten en Uruguay.',
    foto: '/images/talks/wtc-punta-del-este.jpg',
    fotoAlt: 'Martín Sarthou da la charla de Leading Sessions en WTC Punta del Este, con la sala de espaldas en primer plano.',
  },
  {
    fecha: '2026-10-28',
    titulo: '15 años de Hormetal',
    tipo: 'Conversación',
    organiza: ['Hormetal'],
    lugar: 'Hyatt',
    ciudad: 'Montevideo',
    linea: 'El aniversario de la empresa con clientes e invitados, con una conversación con un economista.',
    foto: '/images/talks/hormetal-15-anios.jpg',
    fotoAlt: 'Martín Sarthou en el atril, con el logo de Hormetal en la pantalla, durante el encuentro por los 15 años de la empresa.',
  },
  {
    fecha: '2026-11-12',
    titulo: '¿Quién puede apagar tu IA?',
    tipo: 'Charla',
    organiza: ['Burocracia Creativa'],
    lugar: 'Centro Cultural de España',
    ciudad: 'Montevideo',
    linea:
      'Siete paradas, de la pantalla al cable, el centro de datos, el chip, los minerales y la energía: quién controla cada tramo y quién puede cortarlo.',
    foto: '/images/talks/burocracia-creativa.jpg',
    fotoAlt: 'Martín Sarthou en Burocracia Creativa 2026, frente a la pantalla con la parada del chip: ASML, la única empresa que fabrica las máquinas de litografía EUV.',
  },
  {
    fecha: '2026-11-18',
    titulo: 'Un torneo es histórico cuando alguien lo cuenta',
    tipo: 'Charla',
    organiza: ['Sudamericano de Pickleball'],
    lugar: 'Carmelo Resort & Spa',
    ciudad: 'Carmelo',
    linea: 'En el Forum del 1.er Sudamericano: cómo se construye el relato de un deporte que recién empieza en Uruguay.',
    foto: '/images/talks/sudamericano-pickleball.jpg',
    fotoAlt: 'Martín Sarthou en el escenario del Forum del Sudamericano de Pickleball, en Carmelo, junto a la pantalla con las marcas del torneo.',
  },
  {
    fecha: '2026-12-12',
    titulo: 'El oficio no se jubila',
    tipo: 'Charla',
    organiza: ['TEDxParqueRodó'],
    lugar: 'FADU',
    ciudad: 'Montevideo',
    linea: 'Qué sigue valiendo del oficio frente a la inteligencia artificial. Lo que la máquina no hace: saber a quién llamar, decidir qué dejar afuera, estar ahí.',
    foto: '/images/talks/tedx-parque-rodo.jpg',
    fotoAlt: 'Martín Sarthou habla en el escenario de TEDxParqueRodó, frente a la pantalla con la lámina "Lo que la máquina no hace: saber a quién llamar, decidir qué dejar afuera, estar ahí".',
  },
  {
    fecha: '2026-12-15',
    titulo: 'De diplomacia e historia, de Héctor Gros Espiell',
    tipo: 'Moderación',
    organiza: ['Ministerio de Relaciones Exteriores', 'Fundación de Cultura Universitaria'],
    lugar: 'Auditorio Reynaldo Gargano',
    ciudad: 'Montevideo',
    linea:
      'Presentación de la reedición del libro en el centenario de Héctor Gros Espiell, ex canciller de la República, con Mario Lubetkin, ministro de Relaciones Exteriores.',
    foto: '/images/talks/gros-espiell-diplomacia.jpg',
    fotoAlt: 'La mesa de la presentación de "De diplomacia e historia", de Héctor Gros Espiell, en el Auditorio Reynaldo Gargano, frente al panel del Ministerio de Relaciones Exteriores y la bandera uruguaya.',
  },
];

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];

/** Las ciudades de una entrada, siempre como lista. */
export function ciudadesDe(e: Encuentro): string[] {
  if (!e.ciudad) return [];
  return Array.isArray(e.ciudad) ? e.ciudad : [e.ciudad];
}

/** Cifras del año, contadas de la lista. Ciudades: Montevideo primero, después por cantidad y orden alfabético. */
export function cifras2026() {
  const veces = new Map<string, number>();
  for (const e of ANIO_2026) {
    for (const c of ciudadesDe(e)) {
      if (c !== 'En línea') veces.set(c, (veces.get(c) ?? 0) + (e.cantidad ?? 1));
    }
  }
  const ciudades = [...veces.keys()].sort((a, b) => (veces.get(b)! - veces.get(a)!) || a.localeCompare(b, 'es'));
  const enLinea = ANIO_2026.filter((e) => ciudadesDe(e).includes('En línea')).length;
  const organizaciones = [...new Set(ANIO_2026.flatMap((e) => e.organiza))];
  const encuentros = ANIO_2026.reduce((n, e) => n + (e.cantidad ?? 1), 0);
  return { encuentros, ciudades, enLinea, organizaciones };
}

/** Los encuentros sin fecha única, en el orden de la lista. */
export function sinFecha2026() {
  return ANIO_2026.filter((e) => !e.fecha);
}

/** Encuentros con fecha, agrupados por mes, en orden. */
export function porMes2026() {
  const grupos: { mes: string; items: (Encuentro & { fecha: string })[] }[] = [];
  const fechados = ANIO_2026.filter((e): e is Encuentro & { fecha: string } => !!e.fecha);
  for (const e of fechados.sort((a, b) => a.fecha.localeCompare(b.fecha))) {
    const mes = MESES[Number(e.fecha.slice(5, 7)) - 1];
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.mes === mes) ultimo.items.push(e);
    else grupos.push({ mes, items: [e] });
  }
  return grupos;
}

/** "Montevideo, Colonia, Punta del Este y Carmelo" */
export function enumerar(lista: string[]) {
  if (lista.length < 2) return lista.join('');
  return `${lista.slice(0, -1).join(', ')} y ${lista[lista.length - 1]}`;
}
