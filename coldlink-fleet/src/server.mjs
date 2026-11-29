import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { policyCases } from './command-policy.mjs';
import { fleet } from './fleet.mjs';

const assets = new Map([
  ['/', ['./index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['./styles.css', 'text/css; charset=utf-8']],
  ['/main.js', ['../dist/main.js', 'application/javascript; charset=utf-8']]
]);

export function createFleetServer() {
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' }).end();
      return;
    }
    const path = req.url.split('?', 1)[0];
    if (path === '/api/fleet' || path === '/api/policy-cases') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(path === '/api/fleet' ? fleet : policyCases));
      return;
    }
    if (!assets.has(path)) {
      res.writeHead(404).end();
      return;
    }
    const [file, type] = assets.get(path);
    try {
      const body = await readFile(new URL(file, import.meta.url));
      res.writeHead(200, { 'Content-Type': type }).end(body);
    } catch {
      res.writeHead(503).end('Build the dashboard with npm run build.');
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4173);
  createFleetServer().listen(port, '127.0.0.1', () => {
    console.log(`ColdLink Fleet · http://127.0.0.1:${port}`);
  });
}
