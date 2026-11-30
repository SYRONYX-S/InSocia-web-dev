import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { test } from 'node:test';
import { getPage, pages, siteOrigin, urlFor } from '../.site-render/server.js';

function htmlPath(path) {
  return join('dist', path === '/' ? 'index.html' : path.slice(1) + '.html');
}

const documents = new Map(await Promise.all(pages.map(async ({ path }) => [
  path,
  await readFile(htmlPath(path), 'utf8')
])));

test('each page includes content and one unique set of crawlable metadata', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [path, html] of documents) {
    assert.equal([...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length, 1, path);
    assert.equal([...html.matchAll(/<main\b/g)].length, 1, path);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), path + ' title');
    assert.ok(description && !descriptions.has(description), path + ' description');
    titles.add(title);
    descriptions.add(description);

    assert.ok(html.includes(`<link rel="canonical" href="${urlFor(path)}"`), path);
    assert.ok(html.includes(`<meta property="og:url" content="${urlFor(path)}"`), path);
    assert.ok(html.includes('src="/images/logo.svg"'), path);
    const schema = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1];
    assert.equal(JSON.parse(schema)['@graph'].find((item) => item['@type'] === 'WebPage').url, urlFor(path));
  }
});

test('all internal links, fragments, and image assets resolve in the build', async () => {
  const checkedAssets = new Set();
  for (const [source, html] of documents) {
    const refs = html.matchAll(/\b(?:href|src|srcSet)="([^"]+)"/gi);
    for (const [, attr] of refs) {
      for (const value of attr.includes('w, ') ? attr.split(',').map((part) => part.trim().split(' ')[0]) : [attr]) {
        const target = new URL(value.replaceAll('&amp;', '&'), urlFor(source));
        if (target.origin !== siteOrigin) continue;
        const { pathname, hash } = target;
        if (extname(pathname)) {
          if (checkedAssets.has(pathname)) continue;
          checkedAssets.add(pathname);
          assert.ok((await stat(join('dist', pathname))).isFile(), `${source} asset ${pathname}`);
          continue;
        }
        const destination = documents.get(pathname);
        assert.ok(destination, `${source} links to missing page ${pathname}`);
        if (hash) {
          assert.ok(destination.includes(`id="${hash.slice(1)}"`), `${source} links to missing section ${pathname}${hash}`);
        }
      }
    }
  }
});

test('the sitemap lists every public page while the 404 stays out of the index', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const robots = await readFile('dist/robots.txt', 'utf8');
  const notFound = await readFile('dist/404.html', 'utf8');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]), pages.map(({ path }) => urlFor(path)));
  assert.ok(robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`));
  assert.match(notFound, /<meta name="robots" content="noindex,follow"/);
  assert.equal(getPage('/this-page-does-not-exist').status, 404);
  assert.equal(getPage('/terms').redirect, '/terms-of-use');
});

test('the opportunity directory links to the client’s reference and contact uses email', () => {
  assert.match(documents.get('/opportunities'), /href="https:\/\/www\.devnetjobsindia\.org\/rfp_assignments\.aspx"/);
  const contact = documents.get('/contact');
  assert.match(contact, /href="mailto:connect@insocia\.in"/);
  assert.doesNotMatch(contact, /<form\b|web3forms/i);
});

test('the homepage shows the Kerala image and the featured tea plantation brief', () => {
  const home = documents.get('/');
  const hero = home.match(/<section class="shell home-hero">(.+?)<\/section>/)?.[1];
  assert.match(hero, /Research for/);
  assert.ok(hero.includes('src="/images/editorial/kerala-tea-hills.webp"'));
  assert.ok(hero.includes('fetchPriority="high"') || hero.includes('fetchpriority="high"'));
  const featured = home.match(/<section class="shell featured-project".+?>(.+?)<\/section>/)?.[1];
  assert.ok(featured.includes('href="/projects/water-sanitation-tea-plantation"'));
  assert.ok(featured.includes('src="/images/focus-areas/environmental-sustainability.webp"'));
});
