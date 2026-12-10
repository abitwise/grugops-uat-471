---
id: 20261210T175120Z-orchestrator-observation-a03ec0a0
kind: observation
by: orchestrator
at: 2026-12-10T17:51:20.916Z
verified_by: 
confidence: high
refs:
  - ABC-001
supersedes: 
seal: sha256:d2fe4c630c787c79e5930679c6ad2863960b74439208b6886ffcfb8a5fa292d2
---

host-protection rerun for ABC-001 (Workflow 05 step 3) after the human created main on the host: exit 1.
- branch main: unprotected. Printed reason: ruleset 29213283 requires 0 approving reviews, does not dismiss stale approvals and does not require approval of the last push; there is no classic protection. The git host does not enforce review before merge. A human confirms the host protection.
- What the host does enforce on main, read from the rules endpoint: no deletion, no non-fast-forward, the required status check "test", and a pull request.
- Production environment: not checked (UNKNOWN - verify by design, 33.1 D-31).
This replaces the host-protection line (exit 2) in 20261210T173102Z-orchestrator-observation-028fa88b. The gate result for S = 3603d753a919a264bd3da2669a2ef02c3a9eba90 does not change.
