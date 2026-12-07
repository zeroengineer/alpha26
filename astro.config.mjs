// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output for Cloudflare Pages (build: `npm run build`, output dir: `dist`).
export default defineConfig({
  site: 'https://alpha.ieeekerala.org',
  output: 'static',
  integrations: [sitemap({ lastmod: new Date() })],
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    // all the CSS is small: inlining it removes the render-blocking stylesheet requests
    inlineStylesheets: 'always',
    assets: '_astro',
  },
  image: {
    // Sharp is Astro's default service; AVIF/WebP generated from src/assets sources.
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
