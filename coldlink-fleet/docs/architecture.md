# Architecture

A single Node HTTP server (`src/server.mjs`) serves the Angular 14 dashboard (`src/main.ts`, bundled to `dist/main.js`) and the JSON API. Fleet state lives in memory (`src/fleet.mjs`) and is reset by `POST /api/demo/reset`.

- **Identity:** each site has a viewer token (dashboard) and an operator token (field service). Tokens can be exchanged for a signed session (`src/session.mjs`).
- **Commands:** single-unit and batch command handlers call `applyCommand`, which changes a unit's setpoint or starts a defrost. In production this would publish to the MQTT broker configured in `src/config.mjs`; locally it only updates memory.
- **Dashboard:** read-only views of fleet telemetry and unit detail, including operator service notes.
