// A pocket static server so the atlas can be played from a checkout:
// run `node serve.ts`, then visit the printed address. It serves only the
// game folder, answers with the right content types, and refuses any path
// that tries to wander outside that folder.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const gameFolder = resolve(fileURLToPath(new URL('./game', import.meta.url)));
const port = Number(process.env.PORT || 8080);

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const server = createServer(async (request, response) => {
  const asked = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
  const relative = asked.endsWith('/') ? `${asked}index.html` : asked;
  const target = resolve(join(gameFolder, `.${relative}`));
  if (target !== gameFolder && !target.startsWith(gameFolder + sep)) {
    response.writeHead(403).end('outside the atlas');
    return;
  }
  try {
    const body = await readFile(target);
    response.writeHead(200, {
      'content-type': contentTypes[extname(target)] || 'application/octet-stream',
      'cache-control': 'no-store',
    });
    response.end(body);
  } catch {
    response.writeHead(404).end('no such plate');
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`The Twin Atlas is open at http://localhost:${port}`);
});
