---
id: 20261210T214129Z-tech-lead-decision-76ecddb3
kind: decision
by: tech-lead
at: 2026-12-10T21:41:29.907Z
verified_by: 
confidence: high
refs:
  - ABC-002
  - memory-bank/plans/tickets/ABC-002.md
  - mul.js
  - test.js
supersedes: 
seal: sha256:bd955d6b3fa0a8ef96609ac087ff11bf2d878b3ff47a44529174ff5e9f3c4a28
---

# Tech Lead Decision: ABC-002

Level: junior. Adapter: `grugops-software-engineer-junior`. Sum: 0. No split.

## Design input
No Architect note exists in this context, and none is needed. The ticket names the file and the behavior. `add.js` and `sub.js` set the module shape. No structural decision is made here.

## Where the change reaches
- New file: `mul.js`.
- Tests: `test.js`, the only test file, one line long. `npm test` runs `node test.js`.
- Callers of `mul`: none (`git grep`, outside `tools/`, `.claude/`, `.grugops/`, `memory-bank/`).
- `add.js` and `sub.js`: not touched. Their checks in `test.js` stay as they are, including the QE-added `sub(3, 5)` check from ABC-001.
- Fixtures: none.
- Config and exports: no change. `package.json` has no `main`, `exports` or `files` key, and there is no index module. `npm pack` therefore picks up `mul.js` on its own.
- CI: no change. `.github/workflows/test.yml` already runs `npm test` on pull requests and on pushes to main.

Baseline on branch grugops/ticket-to-pr-ABC-002 at a362fc2: `npm test` exits 0 and prints `ok`, then `skipped: 0`. The lint command in `AGENTS.md` exits 0. ABC-001 is merged into main, so the `test.js` conflict warned of in the ABC-001 plan no longer applies.

## Dev tasks
Work test-first: T1 red, then T2 green.

### T1. `test.js`: add the `mul` checks
Require `./mul` and exit 1 when `mul(4, 3) !== 12`. Also exit 1 when `mul(-2, 5) !== -10`. Write both in the style of the existing `add` and `sub` checks. Put them before `console.log("ok")`, so a failure never prints `ok`. Keep the `add` and `sub` checks, the `ok` line and the `skipped: 0` line unchanged. The skip-count command in `AGENTS.md` reads that last line.

Why the second check: on ABC-001, QE added a second `sub` check because the planned check alone let wrong versions pass. `mul(-2, 5) === -10` fails a stub that returns 12, and it also fails `a + b`, `a - b` and `Math.abs(a * b)`. It tests the scope's "returns `a * b` for numbers" and adds no behavior.
- Given `mul.js` does not exist yet, when `npm test` runs, then it exits non-zero and does not print `ok` (red).
- Given `mul.js` from T2, when `npm test` runs, then it exits 0 and prints `ok` and `skipped: 0` (green).

### T2. `mul.js`: new module
Export the function itself through `module.exports`, as `add.js` and `sub.js` do. It takes `(a, b)` and returns `a * b`.
- Given the module `mul.js`, when `mul(4, 3)` is called, then it returns `12`.
- Given the module `mul.js`, when `mul(-2, 5)` is called, then it returns `-10`.
- Given the finished change, when the lint command in `AGENTS.md` runs, then it exits 0.

## Dropped: nobody asked for these
- Input validation and non-number handling (out of scope in the ticket).
- An index module, a named export, or `main`/`exports` keys in `package.json`.
- A test framework, a second test file, or a rewrite or reformat of `test.js`.
- Any other function (div, pow and so on), and any edit to `add.js` or `sub.js`.
- Edge cases beyond the two checks, such as zero, floats, `NaN` or `Infinity`.

## Never-cut floor
- Trust-boundary validation, data-loss error handling, security, accessibility: no such surface. This is a pure function with no I/O, stored data or UI.
- Asked for by the user: `mul.js` exporting `mul(a, b)`, the `mul(4, 3)` test in `test.js`, and `npm test` exiting 0 with `ok`.
- The existing `add` and `sub` checks stay, and no test is skipped.

## Scores
| Factor | Score | Fact |
|---|---|---|
| F1 files touched | 0 | 2 files: `mul.js`, `test.js`. |
| F2 spec completeness | 0 | Exact files, changes and test cases are named above. |
| F3 risk surface | 0 | Tag list: none. No data write and no config. No existing signature changes, and the ticket records no interface change. The `test.js` edit only adds checks. |
| F4 novelty | 0 | Precedent: `add.js` and `sub.js`, same shape. |
| F5 test burden | 0 | Unit checks in the existing `test.js`, one layer, no new fixtures. |
| F6 blast radius | 0 | One new module with no existing callers. |

Sum: 0. Rule fired: mapping rule 4 (sum 0-3 with F2 = 0 and F3 = 0 gives junior).

F3 judgment, held from the ABC-001 plan (20261210T172310Z-tech-lead-decision-f0348a8f): `mul.js` is a new file a consumer can import. Scored as "public interface" it would be F3 = 1, and rule 4 would give mid. It is scored 0 because the addition changes nothing a caller already uses.

## Noted, not changed
The ticket's Story line reads "so I can a numbers"; a verb is missing. The Orchestrator noted it too. The scope and acceptance criteria are clear without it. BA/PM owns the wording.
