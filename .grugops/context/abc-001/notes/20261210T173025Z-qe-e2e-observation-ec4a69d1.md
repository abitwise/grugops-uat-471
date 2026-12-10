---
id: 20261210T173025Z-qe-e2e-observation-ec4a69d1
kind: observation
by: qe-e2e
at: 2026-12-10T17:30:25.301Z
verified_by: 
confidence: high
refs:
  - ABC-001
  - test.js
  - sub.js
supersedes: 
seal: sha256:ef754ad4ee2916511d99144242043dbd96e099a46737449415837e0168c0ec5a
---

Gaps and regression risks left after QE. None blocks the ticket.

- CI has not run. .github/workflows/test.yml uses Node 22; QE ran on Node v26.12.1 only. The Node 22 result is UNKNOWN - verify until the pull request runs it.
- A failed check in test.js exits 1 with no message, so a red run does not say which check failed. The style predates this ticket.
- The skipped: 0 line in test.js is a fixed string, not a count. test.js has no way to skip a check today, so 0 is true now. The line would stay 0 if a skip were ever added. It predates this ticket.
- Fractions follow floating point: sub(0.3, 0.1) returns 0.19999999999999998. That is a - b as the ticket asks.
- Non-number arguments were not tested; the ticket puts them out of scope.
- The coverage threshold of 0.8 is not compared: lean mode, and AGENTS.md names no coverage command. UNKNOWN - verify.
- ABC-002 edits the same single line of test.js, so a merge conflict is likely if the branches run in parallel. The resolution must keep both sub checks.
