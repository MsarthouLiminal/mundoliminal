/**
 * Los especiales de la web. Cada archivo de esta carpeta que exporta por
 * defecto un `Especial` entra solo. Cuba nació antes de este formato: sus
 * hechos siguen en cuba.ts, y acá se le suma lo que el formato pide.
 */
import { ESPECIAL_CUBA, CATEGORIAS, ESTADOS } from './cuba';
import type { Especial } from './tipos';

const cuba: Especial = {
  ...ESPECIAL_CUBA,
  nombre: 'Cuba',
  cadencia: 'Se revisa cada hora',
  categorias: {
    eeuu: { nombre: CATEGORIAS.eeuu, color: '#ee7a5f' },
    cuba: { nombre: CATEGORIAS.cuba, color: '#e4ba27' },
    terreno: { nombre: CATEGORIAS.terreno, color: '#e6e8e5' },
    diplomacia: { nombre: CATEGORIAS.diplomacia, color: '#79aee0' },
    uruguay: { nombre: CATEGORIAS.uruguay, color: '#6cc4a1' },
    antes: { nombre: CATEGORIAS.antes, color: '#8a99ad' },
  },
  estados: ESTADOS,
  globo: {
    boton: 'Cuba de cerca',
    cerca: { lat: 23, lon: -79.6, r: 0.42, p: 66 },
    mundo: { lat: 12, lon: -42, r: 2.7, p: 82 },
    centro: 'La Habana',
    radio: 0.16,
    relieve: [[23.1, -80.5], [23.1, -75]],
  },
  imagen: '/og/cuba.jpg?v=2',
  imagenAlt: 'Especial de LIMINAL sobre Cuba: mapa con relieve del Caribe con La Habana marcada y el título Ataque a Cuba: todo lo que debés saber, con análisis hora a hora.',
};

const archivos = import.meta.glob<{ default?: Especial }>(['./*.ts', '!./index.ts', '!./tipos.ts', '!./cuba.ts'], { eager: true });

/** Todos, el más nuevo primero. */
export const ESPECIALES: Especial[] = [cuba, ...Object.values(archivos).flatMap((m) => (m.default ? [m.default] : []))]
  .sort((a, b) => b.desde.localeCompare(a.desde));

/** Los que tienen pestaña. La portada abre en el primero. */
export const ACTIVOS: Especial[] = ESPECIALES.filter((e) => e.activo);
