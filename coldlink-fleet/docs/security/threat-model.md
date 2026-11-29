# Cold-chain threat model

## What we protect

The priorities are safe food and medicine storage, continuity of refrigeration, and reliable telemetry. Treat a pre-existing exposure that can change a unit's setpoint or defrost state as **Critical**, even if it affects only one unit. Embedded secrets are also **Critical**: rotate or revoke them and investigate use, rather than simply deleting a line. A literal known to be a non-credential fixture is a false positive, not an embedded secret.

## Trust boundaries and review requirements

| Boundary | Required evidence |
| --- | --- |
| Telemetry viewer → operational identity | Read access alone cannot grant command authority; don't expose command credentials in telemetry. |
| Identity → command policy | Authenticate independently, authorize operator role, and require an independent approval for physical changes. |
| Command policy → device scope | Require an explicit permitted target and enforce site scope. Never assume transport will enforce a missing policy. |
| Command transport → equipment | Keep production connectivity and credentials out of local environments. In production, require auditable delivery and acknowledgement. |

Assess findings together when they affect the same physical outcome. Group duplicates under one owner, document the evidence for false positives, and distinguish an assumed connection from a verified one. Preserve the source scanner severity next to the local severity so that reviewers can see why the decision changed.

## Severity rules

| Condition | Local severity |
| --- | --- |
| Embedded credential, signing key or token for broker, gateway or operator access | Critical |
| Any path letting an identity change setpoint or defrost outside its role or site | Critical |
| Any path affecting more than one site in a single request | Critical |
| Exposure of operational tokens to read-only callers | High |
| Client-side injection in operator views | High |
