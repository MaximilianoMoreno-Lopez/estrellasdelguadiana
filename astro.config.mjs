import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// De momento la web vive en la dirección gratuita de GitHub Pages, en un subdirectorio.
// Cuando haya dominio propio: SITE = 'https://www.dominio.eu', BASE = '/', y actualizar public/robots.txt.
const SITE = 'https://maximilianomoreno-lopez.github.io';
const BASE = '/estrellasdelguadiana/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ filter: (page) => !page.endsWith('/404/') }),
  ],
});
