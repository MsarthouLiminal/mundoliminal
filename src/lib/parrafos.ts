/**
 * Un hecho del monitor viene en un solo bloque, con la fuente de cada dato
 * entre paréntesis. Para leerlo en pantalla se parte en un párrafo por oración
 * y las fuentes se separan, así la página las muestra en un tono más bajo.
 * No cambia, no saca ni agrega una sola palabra.
 */
export interface Trozo {
  t: string;
  /** Va entre paréntesis: casi siempre, la fuente del dato. */
  cita?: boolean;
}

/** Un punto que no cierra oración: "Donald J. Trump", "EE.UU. Donald". */
const ABREVIATURA = /(?:^|[\s(."“])(?:[A-ZÁÉÍÓÚÑ]|UU|Sr|Sra|Dr|Dra|Gral|Cnel|St|Lt|Inc|núm|art|vs)\.$/;

export function oraciones(texto: string): string[] {
  const sueltas = texto.trim().split(/(?<=[.!?]["”»)]?)\s+(?=[A-ZÁÉÍÓÚÑ¿¡"“«])/);
  const out: string[] = [];
  for (const o of sueltas) {
    const previa = out[out.length - 1];
    if (previa !== undefined && ABREVIATURA.test(previa)) out[out.length - 1] = `${previa} ${o}`;
    else out.push(o);
  }
  return out;
}

export function parrafos(texto: string): Trozo[][] {
  return oraciones(texto).map((o) =>
    o
      .split(/(\([^()]{2,80}\))/)
      .filter(Boolean)
      .map((t) => (t.startsWith('(') && t.endsWith(')') ? { t, cita: true } : { t })),
  );
}
