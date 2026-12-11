---
id: 20261210T220217Z-orchestrator-observation-8b46a6f0
kind: observation
by: orchestrator
at: 2026-12-10T22:02:17.184Z
verified_by: 
confidence: high
refs:
  - ABC-002
  - tools/grugops/host-protection.js
supersedes: 
seal: sha256:f3b04390fbed32bca3a1d5d912b8d1fc890063c24694cd778d4b2fc31f075cb1
---

host-protection for ABC-002 (Workflow 05 step 3), run read-only from the repository root: exit 1. Repository abitwise/grugops-uat-471. Unprotected branch: main. Ruleset 29213283 applies a pull_request rule, but dismiss_stale_reviews_on_push and require_last_push_approval are false, and no classic branch protection exists, so the check cannot show protection or judge bypass. The git host does not enforce review before merge on main. A human confirms the host protection. Production environment not checked (UNKNOWN - verify by design, 33.1 D-31). This does not change the terminal result on its own.
