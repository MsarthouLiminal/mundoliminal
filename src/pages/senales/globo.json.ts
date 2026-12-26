/**
 * /senales/globo.json: lo que lee el globo de Señales. Se arma en cada build con
 * los mismos archivos de src/data/senales/, así que publicar una edición o una
 * actualización lo pone al día solo. No tiene textos propios.
 */
import type { APIRoute } from 'astro';
import { ediciones, type Senal } from '../../lib/senales';
import { HILOS } from '../../data/hilos';

export const GET: APIRoute = () => {
  // De la más vieja a la más nueva.
  const lista = ediciones().reverse();
  const senal = (s: Senal & { fija?: boolean }, eje: string, id: string, semana: number) => {
    const k = `${id}/${s.n}`;
    return {
      k, n: s.n, eje, id, sem: semana,
      titulo: s.titulo, lugar: s.lugar, lugarMapa: s.lugarMapa, lat: s.lat, lon: s.lon,
      fecha: s.fecha, hecho: s.hecho, lectura: s.lectura, tendencia: s.tendencia, intensidad: s.intensidad,
      corto: s.corto, dato: s.dato, objetivo: s.objetivo, actualizado: s.actualizado, rotada: s.rotada,
      fija: s.fija || undefined, arco: s.arco, fuente: s.fuente,
      hilos: HILOS.filter((h) => !h.sacar?.includes(k) && (h.sumar?.includes(k) || h.busca.test(`${s.titulo} ${s.lugar}`))).map((h) => h.id),
    };
  };
  const cuerpo = {
    ejes: Object.fromEntries(lista[lista.length - 1].ejes.map((e) => [e.id, e.nombre])),
    hilos: HILOS.map(({ id, nombre, baja }) => ({ id, nombre, baja })),
    ediciones: lista.map((e) => ({
      id: e.id, sem: e.semana, fecha: e.fechaEdicion, agenda: e.agenda,
      senales: e.ejes.flatMap((eje) => [...eje.senales, ...eje.antes].map((s) => senal(s, eje.id, e.id, e.semana))),
    })),
  };
  return new Response(JSON.stringify(cuerpo), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
