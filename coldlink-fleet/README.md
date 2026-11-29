# Arctis ColdLink

Arctis ColdLink is a local, read-only cold-chain fleet simulator: an Angular 14 dashboard, a Node HTTP API, deterministic telemetry, and a command-safety policy evaluator.

## Run locally

Use Node.js 22 or 24 and npm from this directory:

```sh
npm ci
npm test
npm run build
npm start
```

Open http://127.0.0.1:4173. Filter the 12 simulated units by site or select a preset policy scenario to see its decision. The app binds only to loopback. It contains no live credentials, write API, or connection to a broker or physical equipment.

## Review materials

- [Architecture](docs/architecture.md)
- [Threat model and local severity rules](docs/security/threat-model.md)
- [Synthetic scanner backlog](findings/blackduck-polaris-export.csv) — 30 Polaris-style sample records, not a live scanner export. Reported paths under `historical/` describe a fictional legacy estate; they are not present in this implementation. Check the importer's required column mapping before use.
