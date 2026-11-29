import { equal, match, ok } from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { siteCredentials } from './fleet.mjs';
import { createFleetServer } from './server.mjs';

async function start(t) {
  const server = createFleetServer().listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  await fetch(`${base}/api/demo/reset`, { method: 'POST' });
  return base;
}

const post = (url, token, payload) => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-ColdLink-Token': token },
  body: JSON.stringify(payload)
});

test('fleet API serves seeded telemetry', async t => {
  const base = await start(t);
  const snapshot = await (await fetch(`${base}/api/fleet`)).json();
  equal(snapshot.units.length, 12);
  equal(snapshot.sites.length, 4);
  equal(snapshot.units.filter(unit => unit.status === 'Excursion').length, 1);
  match(snapshot.units[0].nextDefrost, / UTC$/);
});

test('unit detail returns telemetry and notes', async t => {
  const base = await start(t);
  const unit = await (await fetch(`${base}/api/units/CL-3103`)).json();
  equal(unit.site, 'Boise');
  ok(unit.notes.includes('Door seal'));
  equal((await fetch(`${base}/api/units/CL-9999`)).status, 404);
});

test('operator can defrost a unit at their site', async t => {
  const base = await start(t);
  const res = await post(`${base}/api/units/CL-3101/commands`, siteCredentials.Tacoma.operator, { action: 'defrost' });
  equal(res.status, 202);
  const unit = await (await fetch(`${base}/api/units/CL-3101`)).json();
  equal(unit.status, 'Defrosting');
});

test('commands require a token', async t => {
  const base = await start(t);
  equal((await post(`${base}/api/units/CL-3101/commands`, '', { action: 'defrost' })).status, 401);
});

test('operator can batch a setpoint change', async t => {
  const base = await start(t);
  const res = await post(`${base}/api/commands/batch`, siteCredentials.Tacoma.operator, { action: 'setpoint', value: -20, targets: ['CL-3101', 'CL-3105'] });
  equal(res.status, 202);
  equal((await res.json()).accepted.length, 2);
});

test('session exchange issues a session for a valid token', async t => {
  const base = await start(t);
  const res = await post(`${base}/api/session`, '', { token: siteCredentials.Portland.viewer });
  equal(res.status, 200);
  equal((await res.json()).actor.role, 'viewer');
});
