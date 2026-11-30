import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';

function renderSite() {
  return {
    name: 'insocia-pages',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!request.url || !['GET', 'HEAD'].includes(request.method)) return next();
        const { pathname } = new URL(request.url, 'http://localhost');
        if (pathname.includes('.') || /^\/(?:@|__|src\/|node_modules\/)/.test(pathname)) return next();

        try {
          const { getPage, renderPage } = await server.ssrLoadModule('/src/site/server.jsx');
          const path = pathname.replace(/\/+$/, '') || '/';
          const page = getPage(path);
          if (page.redirect) {
            response.writeHead(308, { Location: page.redirect });
            response.end();
            return;
          }

          const template = await readFile(new URL('./index.html', import.meta.url), 'utf8');
          const html = await server.transformIndexHtml(path, renderPage(template, page));
          response.writeHead(page.status ?? 200, { 'Content-Type': 'text/html; charset=utf-8' });
          response.end(request.method === 'HEAD' ? undefined : html);
        } catch (error) {
          server.ssrFixStacktrace(error);
          next(error);
        }
      });
    }
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'mpa',
  plugins: [renderSite()],
  server: {
    host: '127.0.0.1',
    port: 3000,
    strictPort: true,
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.cursor/**', '**/.agents/**', '**/.aws/**', '**/.codex/**', '**/.checkpoints/**'] }
  },
  oxc: { jsx: { runtime: 'automatic' } },
  build: { copyPublicDir: !isSsrBuild }
}));
