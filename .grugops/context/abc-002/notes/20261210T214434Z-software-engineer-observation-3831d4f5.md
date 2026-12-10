---
id: 20261210T214434Z-software-engineer-observation-3831d4f5
kind: observation
by: software-engineer
at: 2026-12-10T21:44:34.560Z
verified_by: 
confidence: high
refs:
  - ABC-002
  - mul.js
  - test.js
supersedes: 
seal: sha256:c7a3cb051fd0de8b0bf622d11cc0ec4dcad7f2d36e0894ec7e9c7b1f4f24c684
---

Commands run on commit c01916a, as they ran:
- red: npm test before mul.js existed: exit 1, Cannot find module './mul', no ok printed.
- green: npm test: exit 0, prints ok and skipped: 0. Skip count (npm test --silent piped to sed): 0.
- lint (AGENTS.md loop of node --check over *.js): exit 0.
- typecheck (node --check mul.js test.js): exit 0.
- build (npm pack --dry-run): exit 0. The dry run lists mul.js and writes no tarball.
- mutants in a scratch copy outside the repo: () => 12, a+b, a-b and Math.abs(a*b) each exit 1 with no ok printed, so the mul checks catch wrong versions.
- Risk for a human: the new export is a public-interface addition in the literal sense. If a human reads it that way, the level is mid, not junior.
