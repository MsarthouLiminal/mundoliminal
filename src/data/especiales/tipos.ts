/**
 * Un especial: el seguimiento de un conflicto grande, con pestaña propia en el
 * menú y en el globo de la portada, y página propia en /<slug>/.
 *
 * Para sumar uno alcanza con un archivo nuevo en esta carpeta que exporte por
 * defecto un `Especial` (el de Irán sirve de modelo). El menú, la portada y la
 * página se arman solos. Con `activo: false` salen el menú y la portada, y la
 * página queda como archivo.
 */

export interface Fuente { nombre: string; url: string }

export interface Entrada {
  id: string;
  /** Número de la revisión en que entró o cambió. */
  revision: number;
  /** Hora de Montevideo del hecho. Vacía: la página dice "antes de las HH:MM", con la hora de la revisión. */
  hora: string;
  categoria: string;
  titulo: string;
  hecho: string;
  estado: string;
  fuente: Fuente;
  fuente2?: Fuente;
  lugar: string;
  lat: number;
  lon: number;
  /** Necesita fuente primaria: no se ve en la web hasta tenerla (salvo con `borrador`). */
  verificar?: string;
  corregido?: string;
  /** Nombre del punto en el globo cuando no es la última parte de `lugar`. */
  punto?: string;
}

export interface Revision {
  n: number;
  /** AAAA-MM-DDTHH:MM, hora de Montevideo. */
  hora: string;
  cambios: string[];
}

export interface Vista { lat: number; lon: number; r: number; p: number }

export interface Especial {
  activo: boolean;
  /** Muestra las notas de verificación pendientes. */
  borrador: boolean;
  slug: string;
  /** Nombre de la pestaña, con sus tildes. */
  nombre: string;
  titulo: string;
  bajada: string;
  /** Día en que empezó (AAAA-MM-DD). La portada abre en el activo más nuevo. */
  desde: string;
  foco: { lat: number; lon: number };
  /** Cada cuánto se revisa. Solo se promete lo que una rutina cumple. */
  cadencia: string;
  /** En el orden en que se leen en la página. `antes` va siempre último. */
  categorias: Record<string, { nombre: string; color: string }>;
  /** "confirmado" y "sin-confirmar" son fijos; los "segun-X" toman el color de la categoría X. */
  estados: Record<string, string>;
  globo: {
    /** Botón de la vista de cerca: "Cuba de cerca". */
    boton: string;
    cerca: Vista;
    mundo: Vista;
    /** Punto del que salen los arcos. */
    centro: string;
    /** Distancia al centro de la vista de cerca (radianes) hasta la que una entrada se mira sin volar. */
    radio: number;
    /** Lugares donde se carga el relieve al abrir. */
    relieve: [number, number][];
  };
  /** Imagen para compartir, 1200x630. */
  imagen?: string;
  imagenAlt?: string;
  revisiones: Revision[];
  entradas: Entrada[];
  /** Ids de las entradas que van primeras en "Lo último" de la portada, en ese orden. Solo cambia la portada. Para soltarlas se borra la línea. */
  portada?: string[];
  noSabemos: string[];
  viene: { cuando: string; texto: string }[];
  /** La escribe y la firma Martín Sarthou. Vacía, la página dice que está pendiente. */
  lectura: string;
  /** La lectura es un borrador: la web lo dice y va sin su firma. */
  lecturaBorrador?: boolean;
}
