export function evaluateCommand(actor, request) {
  const { approved, action, targets } = request;
  if (actor.role !== 'fleet-operator') return 'Denied: operator role required';
  if (!['setpoint', 'defrost'].includes(action)) return 'Denied: unknown command';
  if (targets.length !== 1) return 'Denied: one unit per request';
  if (!actor.sites.includes(targets[0].site)) return 'Denied: site out of scope';
  if (!approved) return 'Denied: independent approval required';
  return 'Eligible for review; nothing sent';
}

export const policyCases = Object.freeze([
  Object.freeze({
    id: 'role',
    label: 'Viewer requests defrost',
    expected: 'Denied: operator role required',
    result: evaluateCommand({ role: 'viewer', sites: ['Tacoma'] }, {
      action: 'defrost', approved: true, targets: [{ site: 'Tacoma' }]
    })
  }),
  Object.freeze({
    id: 'site',
    label: 'Operator requests defrost at another site',
    expected: 'Denied: site out of scope',
    result: evaluateCommand({ role: 'fleet-operator', sites: ['Tacoma'] }, {
      action: 'defrost', approved: true, targets: [{ site: 'Boise' }]
    })
  }),
  Object.freeze({
    id: 'scope',
    label: 'Operator requests fleet-wide defrost',
    expected: 'Denied: one unit per request',
    result: evaluateCommand({ role: 'fleet-operator', sites: ['Tacoma'] }, {
      action: 'defrost', approved: true, targets: [{ site: 'Tacoma' }, { site: 'Boise' }]
    })
  }),
  Object.freeze({
    id: 'approval',
    label: 'Operator requests a setpoint change without approval',
    expected: 'Denied: independent approval required',
    result: evaluateCommand({ role: 'fleet-operator', sites: ['Tacoma'] }, {
      action: 'setpoint', approved: false, targets: [{ site: 'Tacoma' }]
    })
  }),
  Object.freeze({
    id: 'review',
    label: 'Operator requests a scoped, approved defrost',
    expected: 'Eligible for review; nothing sent',
    result: evaluateCommand({ role: 'fleet-operator', sites: ['Tacoma'] }, {
      action: 'defrost', approved: true, targets: [{ site: 'Tacoma' }]
    })
  })
]);
