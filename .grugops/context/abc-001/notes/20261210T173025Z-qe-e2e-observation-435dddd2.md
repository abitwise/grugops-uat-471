---
id: 20261210T173025Z-qe-e2e-observation-435dddd2
kind: observation
by: qe-e2e
at: 2026-12-10T17:30:25.253Z
verified_by: 
confidence: high
refs:
  - ABC-001
  - test.js
  - sub.js
supersedes: 
seal: sha256:5a56ef9ebc0c14ed4728d7e994f434adf36985ddfa4259c829771bfdaa67d800
---

QE commands and results. Local Node v26.12.1, scratch clones.

On 2db05c303d0f24b851f602afc115f6fbbd227461:
- 12 direct calls to sub, outside the suite: negative result, zeros, equal arguments, negative arguments, a fraction, MAX_SAFE_INTEGER, Infinity, NaN. All 12 gave the IEEE 754 result of a - b.
- 9 wrong versions of sub.js against the engineer's test. 5 failed it (a+b, b-a, a*b, a/b, a). 4 passed it (constant 2, a%b, Math.abs(a-b), Math.max(0,a-b)), because no check had a negative result.
- add.js broken on purpose: npm test exits 1, so the add check still works.
- V8 coverage of node test.js: the one function in add.js and the one in sub.js were each called. No percentage was computed.
- Flaky risk: 20 runs of node test.js, 0 failures. No I/O, time or randomness.

On 018d055f153f0d8f4760547a2697a4cb3da2e962, with the added check:
- npm install exit 0; node --check on each *.js clean; npm test exit 0 with ok and skipped: 0; npm pack --dry-run exit 0; skip-integrity exit 0 with count 0.
- The same 9 wrong versions all fail npm test.

Test data: literals in test.js only. E2E: not run, not applicable per AGENTS.md (library, no UI).
