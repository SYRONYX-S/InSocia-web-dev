import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { getPage, pages, renderPage, siteOrigin, urlFor } from '../.site-render/server.js';

const output = 'dist';
const template = await readFile(join(output, 'index.html'), 'utf8');
if (!template.includes('<!--site-head-->') || !template.includes('<!--site-body-->')) {
  throw new Error('The built HTML is missing the prerender placeholders.');
}

await Promise.all([...pages, getPage('/404')].map(async (page) => {
  const name = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
  const file = join(output, name);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, renderPage(template, page));
}));

const indexable = pages.filter((page) => !page.noindex);
const locations = indexable.map(({ path }) => `  <url><loc>${urlFor(path)}</loc></url>`).join('\n');
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`);
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
console.log(`Rendered ${pages.length} pages and a 404 page.`);
