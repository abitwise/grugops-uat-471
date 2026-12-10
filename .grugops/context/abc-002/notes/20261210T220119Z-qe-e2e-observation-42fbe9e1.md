---
id: 20261210T220119Z-qe-e2e-observation-42fbe9e1
kind: observation
by: qe-e2e
at: 2026-12-10T22:01:19.302Z
verified_by: 
confidence: high
refs:
  - ABC-002
  - test.js
  - mul.js
  - c01916a78a22bd470f7c962bcd5f4ac86c0c3428
supersedes: 
seal: sha256:faa0559fb31e36ace8db8063dc5f13db09b37fd4f7dadcc0adf52a31708d7180
---

QE commands and results as they ran. Local Node v26.12.1, scratch clone at 33339485926fdd492f7a45bb1414c9d369a16a8f (code equal to c01916a).

AGENTS.md commands:
- npm install: exit 0.
- lint (node --check over each *.js): exit 0. typecheck (node --check mul.js, test.js): exit 0.
- npm test: exit 0, prints ok then skipped: 0. Skip count via npm test --silent piped to sed: 0. .grugops/test-skips.md has no rows, and no skip is needed.
- npm pack --dry-run: exit 0, lists mul.js, writes no tarball.

Red and regression:
- mul.js removed: npm test exits 1 and prints no ok.
- add.js changed to a-b: exit 1. sub.js changed to Math.abs(a-b): exit 1. The add and sub checks still bite.

Direct probes of mul, outside the suite (16 cases): 4,3 / 3,4 / -2,5 / -2,-5 / 0,7 / 7,0 / -0,5 / 1,9 / 0.1,3 / 0.5,0.5 / MAX_SAFE_INTEGER,2 / 1e308,10 / Infinity,0 / Infinity,-1 / NaN,1 / 2^53,1. Every result is Object.is equal to a * b. The export is a function of arity 2.

Mutants (22 wrong or altered versions of mul.js against npm test):
- Killed (14): ()=>12, a+b, a-b, b-a, a/b, a**b, Math.abs(a*b), -(a*b), a, a*a, b*b, Math.abs(a)*b, String(a*b), a===4?12:a*b+1.
- Survive, equivalent (2): b*a; a*b+0 (differs only on -0).
- Survive, real gaps (6): a*b|0, Math.trunc(a*b), Math.round(a*b), Math.floor(a*b), a*Math.abs(b), a*b||1.

Coverage: V8 (NODE_V8_COVERAGE) on node test.js. The one function in each of add.js, sub.js and mul.js was called, mul twice. No percentage was computed.

Flaky risk: 30 runs of node test.js, 0 failures. No I/O, time or randomness.

CI: pull request #2 (base main, head 95d838bf3cd587e6dc7bd045adb590f15d4d8cbc, code equal to c01916a). Check test (workflow ci, Node 22) completed SUCCESS at 2026-12-10T21:59:27Z, run 48657432676. mergeable: MERGEABLE.

Test data: literals in test.js only. E2E: not run, not applicable per AGENTS.md (library, no UI).
