// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The only place the site's domain lives. Update when the real domain is bought.
export default defineConfig({
  site: 'https://abel-abraham.netlify.app',
  integrations: [sitemap()],
});
