// Tiny static server with single-page-app fallback. Exports start(port) -> { url, close }.
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };

export function start(port = 0, dir = resolve('dist')) {
  const server = createServer((req, res) => {
    const p = decodeURIComponent((req.url || '/').split('?')[0]);
    const file = join(dir, p);
    const useFile = p !== '/' && file.startsWith(dir) && existsSync(file) && extname(file);
    const body = readFileSync(useFile ? file : join(dir, 'index.html'));
    res.writeHead(200, { 'content-type': (useFile ? types[extname(file)] : types['.html']) || 'application/octet-stream' });
    res.end(body);
  });
  return new Promise((ok) =>
    server.listen(port, '127.0.0.1', () =>
      ok({ url: `http://127.0.0.1:${server.address().port}`, close: () => new Promise((r) => server.close(r)) })));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const s = await start(Number(process.argv[2] || 4173));
  console.log(`serving dist/ at ${s.url}`);
}
