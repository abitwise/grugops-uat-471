---
id: 20261210T220439Z-qe-e2e-observation-c127db7c
kind: observation
by: qe-e2e
at: 2026-12-10T22:04:39.805Z
verified_by: 
confidence: high
refs:
  - ABC-002
  - b462b88011d549c09be23bbed40f67554c7a2287
  - https://github.com/abitwise/grugops-uat-471/pull/2
  - memory-bank/plans/board.md
supersedes: 
seal: sha256:df27e283e571d991a5789afc0f2771f3e593a5a7669bd6cfee568fa729dcb81b
---

Landing record for ABC-002 (Workflow 05 step 8), written before the merge. It does not say the merge happened; pull request #2 on the host shows that.
Commit: b462b88011d549c09be23bbed40f67554c7a2287
target: main
delivery.merge_style: squash (default, the key is absent)

Checks that hold, read on branch tip 870cb679bdbceba9acf341c63ed4764fe825d617 with B = a362fc2494abced2f1a69b970d6dfe280ca74542:
- delivery is flow pr, merger agent on main and on the branch, the same in both copies. review is agent by default, so step 7 is skipped. The ticket has no Delivery section in either copy.
- Gate result READY_FOR_HUMAN_REVIEW on S (20261210T220217Z-orchestrator-observation-49d3b24d), with no gate stamp on this host. Review: pass on S by the senior reviewer in its own review subtask (20261210T220256Z-software-engineer-decision-66a16c10). Security/NFR not triggered.
- git merge-base --is-ancestor S tip exits 0. git diff --name-only S tip, excluding each gate record path, prints nothing.
- git diff B tip on the ticket file removes no line. The factory config is unchanged from B to the tip.
- Pull request #2 is open, not a draft, with base main. main on the host is still a362fc2, equal to B. Head before this push: 95d838b.
- CI check test passed on 95d838b (code equal to S). It runs again on the commit that holds this note, and the merge waits for it.

Board: ABC-002 moves from In Review to Ready for UAT, owner UAT Planner.
Still open: coverage is UNKNOWN - verify (no command in AGENTS.md). main on the host is unprotected per host-protection (exit 1); the host does not enforce review before merge. Six surviving mul mutants stay as QE named them (20261210T220126Z-qe-e2e-observation-0f063902).
