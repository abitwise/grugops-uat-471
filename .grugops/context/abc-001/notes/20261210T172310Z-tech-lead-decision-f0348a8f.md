---
id: 20261210T172310Z-tech-lead-decision-f0348a8f
kind: decision
by: tech-lead
at: 2026-12-10T17:23:10.578Z
verified_by: 
confidence: high
refs:
  - ABC-001
  - memory-bank/plans/tickets/ABC-001.md
  - sub.js
  - test.js
supersedes: 
seal: sha256:d7e166a4c85f466bbae06c3542671ae5f28d55b8c7c93bbc919c1640ef707d34
---

# Tech Lead Decision: ABC-001

Level: junior. Adapter: `grugops-software-engineer-junior`. Sum: 0. No split.

## Design input
No Architect note exists in this context, and none is needed. The ticket names the files and the behavior, and `add.js` sets the module shape. No structural decision is made here.

## Where the change reaches
- New file: `sub.js`.
- Tests: `test.js`, the only test file. `npm test` runs `node test.js`.
- Callers of `sub`: none (`git grep`, outside `tools/` and `.claude/`).
- Callers of `add.js`: `test.js` and the dev command in `AGENTS.md`. Both stay as they are.
- Fixtures: none.
- Config and exports: no change. `package.json` has no `main`, `exports` or `files` key, and there is no index module. `npm pack` therefore picks up `sub.js` on its own.
- CI: no change. `.github/workflows/test.yml` already runs `npm test` on pull requests.

Baseline at 4fd8792: `npm test` exits 0 and prints `ok`, then `skipped: 0`.

## Dev tasks
Work test-first: T1 red, then T2 green.

### T1. `test.js`: add the `sub` case
Require `./sub` and exit 1 when `sub(5, 3) !== 2`, in the style of the existing `add` check. Put the check before `console.log("ok")`, so a failure never prints `ok`. Keep the `add` check, the `ok` line and the `skipped: 0` line unchanged. The skip-count command in `AGENTS.md` reads that last line.
- Given `sub.js` does not exist yet, when `npm test` runs, then it exits non-zero and does not print `ok` (red).
- Given `sub.js` from T2, when `npm test` runs, then it exits 0 and prints `ok` and `skipped: 0` (green).

### T2. `sub.js`: new module
Export the function itself through `module.exports`, as `add.js` does. It takes `(a, b)` and returns `a - b`.
- Given the module `sub.js`, when `sub(5, 3)` is called, then it returns `2`.
- Given the finished change, when the lint command in `AGENTS.md` runs, then it exits 0.

## Dropped: nobody asked for these
- Input validation and non-number handling (out of scope in the ticket).
- An index module, a named export, or `main`/`exports` keys in `package.json`.
- A test framework, a second test file, or a rewrite of `test.js`.
- `mul` (ABC-002), and any edit to `add.js`.

## Never-cut floor
- Trust-boundary validation, data-loss error handling, security, accessibility: no such surface. This is a pure function with no I/O, stored data or UI.
- Asked for by the user: `sub.js` exporting `sub(a, b)`, the `sub(5, 3)` test in `test.js`, and `npm test` exiting 0 with `ok`.
- The existing `add` check stays and no test is skipped.

## Scores
| Factor | Score | Fact |
|---|---|---|
| F1 files touched | 0 | 2 files: `sub.js`, `test.js`. |
| F2 spec completeness | 0 | Exact files, changes and test cases are named above. |
| F3 risk surface | 0 | Tag list: none. No data write, no config. No existing signature changes, and the ticket records no interface change. The `test.js` edit only adds a check. |
| F4 novelty | 0 | Precedent: `add.js`, same shape. |
| F5 test burden | 0 | One unit check in the existing `test.js`. |
| F6 blast radius | 0 | One new module with no existing callers. |

Sum: 0. Rule fired: mapping rule 4 (sum 0-3 with F2 = 0 and F3 = 0 gives junior).

F3 judgment: `sub.js` is a new file a consumer can import. Scored as "public interface" it would be F3 = 1, and rule 4 would give mid. It is scored 0 because the addition changes nothing a caller already uses.

## Noted, not changed
The ticket's Story line reads "so I can a numbers"; a verb is missing. The scope and acceptance criteria are clear without it. BA/PM owns the wording. ABC-002 has the same slip.

ABC-002 also edits the one-line `test.js`, so the two branches will conflict there if they run in parallel. Land one before starting the other, or expect a small merge fix.
