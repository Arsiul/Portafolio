// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://luisbarrantes.dev',
  trailingSlash: 'never',
  integrations: [sitemap()],
  server: { port: 8000, host: true },
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
