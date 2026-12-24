// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://saravega.dev',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: 'light-dark()' },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Source Serif 4',
      cssVariable: '--font-serif',
      fallbacks: ['Charter', 'Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/source-serif-4-latin-wght.woff2'], weight: '200 900', style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
