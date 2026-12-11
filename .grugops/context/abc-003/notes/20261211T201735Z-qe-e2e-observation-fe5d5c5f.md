---
id: 20261211T201735Z-qe-e2e-observation-fe5d5c5f
kind: observation
by: qe-e2e
at: 2026-12-11T20:17:35.146Z
verified_by: 
confidence: high
refs:
  - ABC-003
  - 07a02527ba3ec09c02328f077f6ac1ed1f6eba8b
  - 296050dae040289f1f3c2f4f24cfee433ebc338f
  - 20261211T201617Z-qe-e2e-observation-c4d5052f
supersedes: 
seal: sha256:9967c18a753923c175fbcffdbf846742da95d37a0fa934c6c8b3efc2b5a2ad4a
---

AWAITING_HUMAN_MERGE

Landing result for ABC-003 (Workflow 05 step 8, flow pr, merger agent). Every step-8 check held on S = 07a02527ba3ec09c02328f077f6ac1ed1f6eba8b (landing observation 20261211T201617Z-qe-e2e-observation-c4d5052f). Landing records committed as T = 296050dae040289f1f3c2f4f24cfee433ebc338f and pushed with `git push origin grugops/ticket-to-pr-ABC-003` (69b4ccc..296050d, no force). PR #4 head = T, base main.

`gh pr merge 4 --squash --match-head-commit 296050dae040289f1f3c2f4f24cfee433ebc338f` exited 1: "Pull request abitwise/grugops-uat-471#4 is not mergeable: the base branch policy prohibits the merge." The host refused, so per Workflow 05 the agent did not retry and did not use --auto or --admin. PR #4 is still OPEN and unmerged.

Likely cause, read after the refusal and not acted on: the main ruleset requires the status check `test`. The push had just started a new run on T, so the check had not finished when the merge was tried. Read just after: `gh pr checks 4` shows `test` pass (10s), and `gh pr view 4` shows mergeStateStatus CLEAN, mergeable MERGEABLE, reviewDecision empty (0 approvals required). A human can now squash-merge PR #4 at head T. Before merging, a human should confirm the host protection (main requires no approving review; observation 20261211T201348Z-orchestrator-observation-82b59cbf).

Board: ABC-003 stays in Ready for UAT, as committed in T. Done waits for the human merge. Process note for later landings: wait until the required checks on the pushed tip finish before calling `gh pr merge`.

This note is committed on the local working branch after T and was not pushed, so PR #4's head stays at the verified T.
