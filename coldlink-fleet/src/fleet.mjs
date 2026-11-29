const sites = ['Tacoma', 'Portland', 'Boise', 'Spokane'];
const times = ['10:00', '11:30', '13:00', '15:30'];

export const siteCredentials = {
  Tacoma: { viewer: 'tac-view-5f1c', operator: 'tac-op-91ad27e4' },
  Portland: { viewer: 'pdx-view-c37b', operator: 'pdx-op-4be0d1f9' },
  Boise: { viewer: 'boi-view-2a90', operator: 'boi-op-7c63a5e2' },
  Spokane: { viewer: 'geg-view-e8d4', operator: 'geg-op-08f2b6c1' }
};

function seedUnits() {
  return Array.from({ length: 12 }, (_, i) => {
    const setpoint = i % 3 === 1 ? 2 : -18;
    const status = i === 2 ? 'Excursion' : i === 7 || i === 10 ? 'Defrost scheduled' : 'Nominal';
    return {
      id: `CL-${3101 + i}`,
      site: sites[i % sites.length],
      setpoint,
      temperature: setpoint + (i === 2 ? 4.7 : (i % 7 - 3) / 10),
      nextDefrost: `${times[Math.floor(i / 3)]} UTC`,
      status,
      notes: i === 2 ? 'Door seal inspected <b>09:10</b>; compressor cycling.' : ''
    };
  });
}

export const fleet = { snapshotAt: '2026-11-30T09:42:00Z', sites, units: seedUnits() };

export function resetFleet() {
  fleet.units = seedUnits();
  return fleet;
}

export function findUnit(id) {
  return fleet.units.find(unit => unit.id === id);
}

export function actorForToken(token) {
  for (const [site, creds] of Object.entries(siteCredentials)) {
    if (creds.viewer === token) return { site, role: 'viewer' };
    if (creds.operator === token) return { site, role: 'operator' };
  }
  return null;
}

export function applyCommand(unit, action, value) {
  if (action === 'defrost') {
    unit.status = 'Defrosting';
    unit.nextDefrost = 'Now';
  } else if (action === 'setpoint' && Number.isFinite(Number(value)) && value !== null && value !== '') {
    unit.setpoint = Number(value);
  } else {
    return false;
  }
  return true;
}
