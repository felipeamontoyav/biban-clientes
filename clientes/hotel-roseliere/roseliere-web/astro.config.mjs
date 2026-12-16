import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = process.env.SITE_URL || 'https://nuevo.hotelroseliere.com';

// lastmod de cada artículo del blog (publicado/actualizado del frontmatter) para que Google rastree primero lo nuevo.
const BLOG_DIR = './src/content/blog';
const lastmod = new Map();
for (const tema of readdirSync(BLOG_DIR)) {
  const dir = join(BLOG_DIR, tema);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const fm = readFileSync(join(dir, f), 'utf8').split('---')[1] || '';
    const fecha = (fm.match(/^actualizado:\s*(\S+)/m) || fm.match(/^publicado:\s*(\S+)/m) || [])[1];
    if (fecha) lastmod.set(`/guia-local/${tema}/${f.replace(/\.md$/, '')}/`, new Date(fecha).toISOString());
  }
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(api|404)(\/|$)/.test(page),
      serialize(item) {
        const d = lastmod.get(new URL(item.url).pathname);
        if (d) item.lastmod = d;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
