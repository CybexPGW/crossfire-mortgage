// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.crossfiremortgage.com',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  session: false,
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.includes('/api/'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        let priority = 0.7;
        let changefreq = ChangeFreqEnum.MONTHLY;

        if (pathname === '/') {
          priority = 1.0;
          changefreq = ChangeFreqEnum.WEEKLY;
        } else if (pathname === '/about/' || pathname === '/loan-options/' || pathname === '/blog/') {
          priority = 0.9;
          changefreq = ChangeFreqEnum.WEEKLY;
        } else if (pathname.startsWith('/blog/')) {
          priority = 0.8;
          changefreq = ChangeFreqEnum.MONTHLY;
        } else if (pathname === '/contact/') {
          priority = 0.8;
          changefreq = ChangeFreqEnum.MONTHLY;
        } else if (pathname === '/disclaimers/') {
          priority = 0.4;
          changefreq = ChangeFreqEnum.YEARLY;
        }

        return {
          ...item,
          lastmod: new Date().toISOString(),
          changefreq,
          priority,
        };
      },
    }),
  ],
  redirects: {
    '/home': '/',
    '/new-page': '/disclaimers',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
