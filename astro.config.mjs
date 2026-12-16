import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://frankie0727.github.io',
  base: '/lanshan-teaware',
  build: {
    format: 'file',
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) =>
        !page.endsWith('/article') && !page.endsWith('/article.html'),
      serialize(item) {
        const lastmod = item.lastmod || new Date().toISOString();
        if (item.url.endsWith('/lanshan-teaware/') || item.url.endsWith('.html')) {
          return { ...item, lastmod };
        }
        return {
          ...item,
          url: `${item.url.replace(/\/+$/, '')}.html`,
          lastmod,
        };
      },
    }),
  ],
});
