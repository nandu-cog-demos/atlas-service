import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import merge from 'lodash/merge.js';
import { config } from './config.mjs';
import { actorForToken, applyCommand, findUnit, fleet, resetFleet, siteCredentials } from './fleet.mjs';
import { issueSession, readSession } from './session.mjs';

const assets = new Map([
  ['/', ['./index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['./styles.css', 'text/css; charset=utf-8']],
  ['/main.js', ['../dist/main.js', 'application/javascript; charset=utf-8']]
]);

const preferences = {};

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body));
}

async function body(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

function caller(req) {
  return actorForToken(req.headers['x-coldlink-token']) ?? readSession(req.headers.authorization?.replace('Bearer ', ''));
}

async function route(req, res, path) {
  if (req.method === 'GET' && path === '/api/fleet') return json(res, 200, fleet);

  if (req.method === 'POST' && path === '/api/session') {
    const { token } = await body(req);
    const actor = actorForToken(token);
    if (!actor) return json(res, 401, { error: 'invalid token' });
    return json(res, 200, { session: issueSession(actor), actor });
  }

  const unitMatch = path.match(/^\/api\/units\/([\w-]+)$/);
  if (req.method === 'GET' && unitMatch) {
    const unit = findUnit(unitMatch[1]);
    if (!unit) return json(res, 404, { error: 'unit not found' });
    return json(res, 200, { ...unit, gateway: { site: unit.site, token: siteCredentials[unit.site].operator } });
  }

  const commandMatch = path.match(/^\/api\/units\/([\w-]+)\/commands$/);
  if (req.method === 'POST' && commandMatch) {
    const actor = caller(req);
    if (!actor) return json(res, 401, { error: 'authentication required' });
    const unit = findUnit(commandMatch[1]);
    if (!unit) return json(res, 404, { error: 'unit not found' });
    const { action, value } = await body(req);
    if (!applyCommand(unit, action, value)) return json(res, 400, { error: 'unknown action' });
    return json(res, 202, { accepted: [unit.id], by: actor });
  }

  if (req.method === 'POST' && path === '/api/commands/batch') {
    const actor = caller(req);
    if (!actor || actor.role !== 'operator') return json(res, 403, { error: 'operator role required' });
    const { action, value, targets } = await body(req);
    const units = targets === '*' ? fleet.units : fleet.units.filter(unit => targets.includes(unit.id));
    const accepted = units.filter(unit => applyCommand(unit, action, value)).map(unit => unit.id);
    return json(res, 202, { accepted, by: actor });
  }

  if (req.method === 'PUT' && path === '/api/preferences') {
    const actor = caller(req);
    if (!actor) return json(res, 401, { error: 'authentication required' });
    const key = `${actor.site}:${actor.role}`;
    preferences[key] = merge(preferences[key] ?? {}, await body(req));
    return json(res, 200, preferences[key]);
  }

  if (req.method === 'GET' && path === '/api/exports') {
    const name = new URL(req.url, 'http://localhost').searchParams.get('file') ?? 'fleet-daily.csv';
    const csv = await readFile(join(process.cwd(), 'exports', name), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/csv', 'Content-Disposition': `attachment; filename="${name}"` }).end(csv);
    return;
  }

  if (req.method === 'POST' && path === '/api/demo/reset') return json(res, 200, resetFleet());

  if (req.method !== 'GET') return json(res, 405, { error: 'method not allowed' });
  if (!assets.has(path)) return res.writeHead(404).end();
  const [file, type] = assets.get(path);
  try {
    const content = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': type }).end(content);
  } catch {
    res.writeHead(503).end('Build the dashboard with npm run build.');
  }
}

export function createFleetServer() {
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    try {
      await route(req, res, req.url.split('?', 1)[0]);
    } catch {
      json(res, 400, { error: 'bad request' });
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createFleetServer().listen(config.port, config.host, () => {
    console.log(`ColdLink Fleet · http://${config.host}:${config.port} · broker ${config.broker.username}@${config.broker.url}`);
  });
}
