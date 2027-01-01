import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// La edición vigente de Señales es la misma que muestra /senales/: su página
// propia apunta su canónica ahí y no va al mapa del sitio hasta que pasa al
// archivo (el lunes siguiente). Se elige igual que en src/lib/senales.ts: la
// de fechaEdicion más reciente.
const DIR_SENALES = new URL('./src/data/senales/', import.meta.url);
const vigente = readdirSync(DIR_SENALES)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ id: f.replace(/\.json$/, ''), fecha: JSON.parse(readFileSync(new URL(f, DIR_SENALES), 'utf8')).fechaEdicion ?? '' }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha))[0]?.id;

// Fuera del mapa del sitio: rutas de pilares sin uso, la vista de sala del Big board, el globo, el enlace de la bio
// de Instagram y la edición vigente.
const SIN_INDEXAR = [/\/catalogo\/[^/]+\/?$/, /\/senales\/(sala|globo|capas)\/?$/, /\/bio\/?$/];
if (vigente) SIN_INDEXAR.push(new RegExp(`/senales/${vigente}/?$`));

export default defineConfig({
  site: 'https://mundoliminal.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (url) => !SIN_INDEXAR.some((re) => re.test(url)),
      // Misma forma que la URL canónica: con barra final.
      serialize: (item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }),
    }),
  ],
});
