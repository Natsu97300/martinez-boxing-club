// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Production domain (canonical URLs, absolute Open Graph URLs, sitemap).
// SITE_URL can override it, e.g. for a preview deployment.
const site = process.env.SITE_URL || 'https://martinezboxingclub.fr';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/styleguide'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
