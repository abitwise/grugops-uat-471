---
id: 20261211T201246Z-qe-e2e-observation-fe917bfb
kind: observation
by: qe-e2e
at: 2026-12-11T20:12:46.775Z
verified_by: 
confidence: high
refs:
  - ABC-003
  - test.js
  - 20261211T200848Z-software-engineer-observation-90003469
supersedes: 
seal: sha256:187786cfb94f5f0327ce010aa4d4cb376afd1b5aaca302f435d8092abbc1f808
---

Regression risk for ABC-003, checked rather than restated: `git merge-tree --write-tree --name-only HEAD origin/grugops/ticket-to-pr-ABC-002` exits 1 with content conflicts in test.js, memory-bank/plans/board.md and memory-bank/plans/traceability.md. Whichever of PR #4 (ABC-003) and PR #2 (ABC-002) lands second needs a merge fix that keeps the add, both sub, the div and the mul checks, then a fresh `npm test`.

No regression inside this branch: add.js, sub.js and package.json are unchanged against main, and the add and sub regression mutants are still killed by test.js.
