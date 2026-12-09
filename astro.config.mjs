// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://francoisdomain.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
  // Old URLs that were shared or listed in the previous sitemap.
  redirects: {
    // The blog was removed in Dec 2026; old post URLs go to the home page.
    '/blog': '/',
    '/blog/everyone-is-a-leader': '/',
    '/blog/lead-vs-inspire': '/',
    '/blog/licence-to-lead': '/',
    '/blog/everyone-leader': '/',
    '/blog/license-to-lead': '/',
    '/blog/active-listening-skills': '/',
    // Canonical URL used by the Above the Waterline landing page
    '/books/above-the-waterline': '/books/above-waterline',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
      filter: (page) => !page.includes('/lp/') && !page.includes('/blog'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
