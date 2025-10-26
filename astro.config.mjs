// astro.config.mjs
// Full config with MDX + Sitemap (and Tailwind if you installed it)
// Replace the site URL with your real domain or your Vercel URL

import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Uncomment the next line if you installed Tailwind:
// import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://YOUR-DOMAIN-OR-VERCEL-URL.com', // no trailing slash
  integrations: [
    mdx(),
    sitemap(),
    // tailwind({ applyBaseStyles: true }), // <-- uncomment if using Tailwind
  ],
});
