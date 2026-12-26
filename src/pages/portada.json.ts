/** Lo que lee el globo de la portada: la edición vigente, sus hilos y la agenda. */
import type { APIRoute } from 'astro';
import { GET as globo } from './senales/globo.json';
export const GET: APIRoute = async (ctx) => {
  const d = await (globo(ctx) as Response).json();
  const u = d.ediciones.at(-1);
  const senales = d.ediciones.flatMap((e: any) => e.senales).filter((s: any) => s.id === u.id || s.hilos.length);
  return new Response(JSON.stringify({ id: u.id, ejes: d.ejes, hilos: d.hilos, agenda: u.agenda, senales }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
