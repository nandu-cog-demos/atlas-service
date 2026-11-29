# Arctis ColdLink

> **Intentionally vulnerable demo application.** ColdLink contains deliberately seeded security flaws for security triage and remediation demos. It binds to loopback only, uses fictional credentials, and connects to no broker or physical equipment. Don't deploy it.

Arctis ColdLink is a cold-chain fleet operations portal: an Angular 14 dashboard and a Node HTTP API with in-memory telemetry for 12 refrigeration units across four sites, plus a device-command API (setpoint and defrost).

## Run locally

Use Node.js 22 or 24 and npm from this directory:

```sh
npm ci
npm test
npm run build
npm start
```

Open http://127.0.0.1:4173. Click a unit for detail. **Reset fleet state** (or `POST /api/demo/reset`) restores the seeded telemetry after a demo.

## Controller firmware

`firmware/` is the C99 reefer controller that parses gateway command frames (`SETP`, `DEFR`, `NOTE`). Build and test it with `make -C firmware test`.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/fleet` | Fleet snapshot |
| GET | `/api/units/:id` | Unit detail |
| POST | `/api/session` | Exchange a site token for a session |
| POST | `/api/units/:id/commands` | `{ action: "defrost" \| "setpoint", value? }` with `X-ColdLink-Token` |
| POST | `/api/commands/batch` | `{ action, value?, targets: [ids] }` |
| PUT | `/api/preferences` | Save dashboard preferences |
| POST | `/api/demo/reset` | Restore seeded state |

## Review materials

- [Architecture](docs/architecture.md)
- [Threat model and local severity rules](docs/security/threat-model.md)
- [Scanner backlog](findings/blackduck-polaris-export.csv): 34 Polaris/Black Duck SCA/Coverity-style records against this code, scanner severities as reported.
