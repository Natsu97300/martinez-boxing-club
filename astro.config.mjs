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
  // No code blocks on the site: Shiki's inline styles would conflict with the CSP below.
  markdown: {
    syntaxHighlight: false,
  },
  // Content Security Policy, emitted as a <meta> tag on every page (GitHub Pages cannot set headers).
  // Astro hashes its own inline scripts and styles; everything else must come from this domain.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        // Web3Forms: contact form endpoint (form is only rendered when its key is set)
        "connect-src 'self' https://api.web3forms.com",
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
        'upgrade-insecure-requests',
      ],
      styleDirective: {
        // style="" attributes: set by components (CSS variables) and by GSAP / SplitText at runtime
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
