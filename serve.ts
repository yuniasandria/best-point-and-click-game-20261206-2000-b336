// The Midnight Noodle Cart — tiny static server for local play (Node 22,
// standard library only). Serves this directory on http://localhost:8080.

import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };

createServer((req, res) => {
  const path = req.url === '/' ? '/game/index.html' : decodeURIComponent(req.url.split('?')[0]);
  const file = join(here, path);
  if (!existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(8080, () => console.log('Serving The Midnight Noodle Cart at http://localhost:8080'));
