import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ichelr.org',
  integrations: [sitemap({ filter: (page) => !page.includes('/thanks') })],
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' }, // the next page is ready when it is clicked
});
