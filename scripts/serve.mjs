import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };

export function createPreview(root = fileURLToPath(new URL('../dist/', import.meta.url))) {
  const directory = resolve(root);
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      const pathname = decodeURIComponent(url.pathname);
      const requested = resolve(directory, `.${pathname}`);
      if (requested !== directory && !requested.startsWith(`${directory}${sep}`)) {
        response.writeHead(404).end();
        return;
      }
      if (!pathname.endsWith('/') && !extname(pathname)) {
        try {
          await readFile(join(requested, 'index.html'));
          response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
          return;
        } catch (error) {
          if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
        }
      }
      const file = pathname.endsWith('/') ? join(requested, 'index.html') : requested;
      let body, status = 200;
      let type = mime[extname(file)] ?? 'application/octet-stream';
      try {
        body = await readFile(file);
      } catch (error) {
        if (!['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) throw error;
        const locale = /^\/(ru|kk)(?:\/|$)/.exec(pathname)?.[1];
        body = await readFile(join(directory, locale ? `${locale}/404/index.html` : '404.html'));
        status = 404;
        type = mime['.html'];
      }
      response.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' }).end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      response.writeHead(error instanceof URIError ? 400 : 500).end();
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createPreview().listen(Number(process.env.PORT ?? 4321), '127.0.0.1', function () {
    console.log(`http://127.0.0.1:${this.address().port}/`);
  });
}
