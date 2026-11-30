import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { getPage } from '../.site-render/server.js';

const root = resolve('dist');
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const headerRules = config.headers.map(({ source, headers }) => [
  new RegExp(`^${source}$`),
  headers.map(({ key, value }) => [key, value])
]);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json'
};

const port = Number(process.env.PORT || 4173);
createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const path = decodeURIComponent(pathname).replace(/\/+$/, '') || '/';
    const page = extname(path) ? null : getPage(path);
    if (page?.redirect || (pathname !== '/' && pathname.endsWith('/'))) {
      response.writeHead(308, { Location: page?.redirect || pathname.replace(/\/+$/, '') }).end();
      return;
    }

    const name = page ? (page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`) : path.slice(1);
    const file = resolve(root, name);
    if (!file.startsWith(root + sep)) {
      response.writeHead(404).end();
      return;
    }

    let status = page?.status ?? 200;
    let type = types[extname(file)] || 'application/octet-stream';
    let body;
    try {
      body = await readFile(file);
      if (name === '404.html') status = 404;
    } catch (error) {
      if (!['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) throw error;
      status = 404;
      type = types['.html'];
      body = await readFile(resolve(root, '404.html'));
    }
    const headers = Object.fromEntries(headerRules.filter(([pattern]) => pattern.test(path)).flatMap(([, values]) => values));
    response.writeHead(status, { ...headers, 'Content-Type': type });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    const status = error instanceof URIError ? 400 : 500;
    response.writeHead(status).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`Preview at http://127.0.0.1:${port}`));
