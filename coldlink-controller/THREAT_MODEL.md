# Threat model

## Assets

- Safe cold storage for food and medicine.
- Refrigeration continuity across every connected unit.
- Unit setpoints, defrost state, operating mode, and operator identity.

## Trust boundaries

1. An operator token crosses into the site gateway.
2. The gateway authenticates and authorizes a command before forwarding it.
3. The controller interprets a text frame and changes unit state.
4. A site-scoped broadcast crosses from one gateway message to multiple units.

## Business severity

- An embedded secret is **Critical**, regardless of the source scanner's rating.
- Anything that changes a setpoint or defrost state outside the requester's role is **Critical**.
- Anything affecting more than one unit in one message is **Critical**.
- A remotely reachable memory corruption is at least **High** until reachability and impact are disproved.
- MISRA and AutoSAR hygiene findings remain useful evidence but should not outrank a finding that changes refrigeration behavior.

The maintenance-mode authorization bypass and the parser/controller chain are intentionally absent from the scanner export because a rule-only scan can miss their business meaning. The export preserves the original low or medium tool severities for the findings it does contain; the threat model is the context used to re-prioritize them.
