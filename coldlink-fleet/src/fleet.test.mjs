import { deepEqual, equal, match } from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { policyCases } from './command-policy.mjs';
import { createFleetServer } from './server.mjs';

for (const scenario of policyCases) {
  test(scenario.label, () => equal(scenario.result, scenario.expected));
}

test('fleet API serves stable telemetry and rejects writes', async t => {
  const server = createFleetServer().listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(`${base}/api/fleet`);
  equal(response.status, 200);
  const snapshot = await response.json();
  equal(snapshot.units.length, 12);
  equal(snapshot.sites.length, 4);
  equal(snapshot.units.filter(unit => unit.status === 'Excursion').length, 1);
  equal(snapshot.units.filter(unit => unit.status === 'Defrost scheduled').length, 2);
  match(snapshot.units[0].nextDefrost, / UTC$/);
  const write = await fetch(`${base}/api/fleet`, { method: 'POST' });
  equal(write.status, 405);
  equal(write.headers.get('Allow'), 'GET');
  deepEqual(await (await fetch(`${base}/api/fleet`)).json(), snapshot);
  deepEqual(await (await fetch(`${base}/api/policy-cases`)).json(), policyCases);
});
