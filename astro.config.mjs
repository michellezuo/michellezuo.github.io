// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Published to michellezuo.github.io at the domain root, so base is '/'.
// For a project repo, set base: '/repo-name/' and BASE_URL carries through everywhere.
export default defineConfig({
  site: 'https://michellezuo.github.io',
  base: '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
