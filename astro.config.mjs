// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jonathanlitardo.com',

  vite: {
    plugins: [tailwindcss()],
    // Vite inlines assets under 4 KB as data: URIs, which would turn the small font
    // subsets into data: fonts that the CSP in public/_headers (font-src 'self') blocks.
    build: { assetsInlineLimit: 0 }
  },

  // Code colors come from the --astro-code-* variables in src/styles/global.css, so they
  // follow the light and dark themes. MDX inherits this.
  markdown: {
    shikiConfig: { theme: 'css-variables' }
  },

  integrations: [
    mdx(),
    // Drafts never get a page, so they are never listed.
    sitemap({ filter: (page) => !/^\/404(\.html|\/)?$/.test(new URL(page).pathname) })
  ]
});
