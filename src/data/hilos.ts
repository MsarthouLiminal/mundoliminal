/**
 * Hilos: los temas que el globo de Señales (/senales/globo) sigue de una
 * edición a otra. Una señal entra en un hilo si su título o su lugar coincide
 * con `busca`. Para sacar una que se coló, sumar su clave a `sacar`; para meter
 * una que falta, a `sumar`. La clave es "AAAA-sNN/número" (por ejemplo "2026-s47/4").
 */
export interface Hilo {
  id: string;
  nombre: string;
  baja: string;
  busca: RegExp;
  sacar?: string[];
  sumar?: string[];
}

export const HILOS: Hilo[] = [
  { id: 'cuba', nombre: 'Cuba', baja: 'De la amenaza al plazo', busca: /\bCuba\b|La Habana|Guantánamo/ },
  { id: 'ormuz', nombre: 'Ormuz', baja: 'El estrecho, los petroleros y las minas', busca: /Ormuz/ },
  { id: 'uruguay', nombre: 'Uruguay', baja: 'Data centers, energía, puertos y comercio', busca: /[Uu]ruguay|Canelones|Montevideo/ },
  { id: 'raras', nombre: 'Tierras raras', baja: 'Quién las vende y quién las traba', busca: /[Tt]ierras raras/ },
];
