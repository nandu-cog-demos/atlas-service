const sites = ['Tacoma', 'Portland', 'Boise', 'Spokane'];
const times = ['10:00', '11:30', '13:00', '15:30'];

export const units = Object.freeze(Array.from({ length: 12 }, (_, i) => {
  const setpoint = i % 3 === 1 ? 2 : -18;
  const status = i === 2 ? 'Excursion' : i === 7 || i === 10 ? 'Defrost scheduled' : 'Nominal';
  return Object.freeze({
    id: `CL-${3101 + i}`,
    site: sites[i % sites.length],
    setpoint,
    temperature: setpoint + (i === 2 ? 4.7 : (i % 7 - 3) / 10),
    nextDefrost: `${times[Math.floor(i / 3)]} UTC`,
    status
  });
}));

export const fleet = Object.freeze({
  snapshotAt: '2026-11-30T09:42:00Z',
  sites,
  units
});
