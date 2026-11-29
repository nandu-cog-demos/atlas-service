# Architecture

The Angular 14 dashboard requests `GET /api/fleet` and `GET /api/policy-cases` from the same loopback Node server that serves its assets. The fleet snapshot is in memory and fixed. Selecting a site or a policy scenario does not make an API write.

The command policy is a pure evaluator exercised against fixed examples. It checks operator role, permitted action, target count, site scope, and approval. Its strongest result is **eligible for review**, not **executed**. The app has no command transport, credential handling, or equipment integration.

The backlog represents a separate, fictional pre-remediation environment. The local tests exercise the intended controls in this implementation, not reachability of issues in the backlog. A real environment would independently establish where identities come from, how authorization is enforced and audited, and where commands can be delivered.
