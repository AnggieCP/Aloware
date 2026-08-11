# Test Strategy — Next Steps

## Current state

- 3 scenarios covering the landing page (`@TC-001`, `@TC-007`, `@TC-008`), tagged with a test case ID. `@TC-001` is also tagged `@smoke`.
- Tests can be filtered by tag via Cucumber tag expressions: `cypress run --env tags="@TC-001"`.
- CI is live at `.github/workflows/cypress-tests.yml`: PR/push runs `@smoke`, a nightly cron and release-published trigger run the full suite, and `workflow_dispatch` allows an ad-hoc tag expression. Every run uploads the HTML report as an artifact.

At 3 scenarios, "just run everything" costs nothing. It won't stay that way, and the tagging/execution pattern is set now, before the suite is big enough that retrofitting it is real work.

## Why "run it every day" isn't a strategy

Running the full suite on a fixed calendar schedule regardless of what changed either:

- **Runs constantly against nothing new** — most days, no relevant code changed, so it's just burning CI time and producing noise.
- **Or arrives too late** — a regression introduced Monday isn't caught until "everyday's" run, instead of at the PR that caused it, when it's cheapest to fix.

Test execution should be driven by **what changed and how risky it is**, not by the calendar. A schedule still has a place (see below) — just not as the primary trigger.

## Proposed approach: tag by feature area, run by what changed

### 1. Layer the tagging scheme

Keep `@TC-XXX` for identity/traceability, and add two more tag types:

- **`@smoke`** — the small set of checks that must pass on every single change, anywhere in the app (e.g. TC-001: landing page loads). Cheap, fast, non-negotiable.
- **Feature-area tags** — `@landing`, `@utility-bar`, `@navigation`, `@footer`, etc. Tag each scenario by the part of the app it exercises, not just the page.

| Feature area   | Tag            | Test cases      |
|----------------|----------------|------------------|
| Page load      | `@landing`     | TC-001           |
| Utility bar    | `@utility-bar` | TC-007, TC-008   |

This table grows as scenarios are added — it's the source of truth for "what covers what."

### 2. Tie execution to change scope, not a fixed cadence

- **On every PR/commit**: run `@smoke` + whatever feature-area tag(s) match the files touched (e.g. a change under the nav component triggers `@utility-bar`).
- **Nightly/scheduled** (a safety net, not the main strategy): full `@regression` run against the live site, to catch drift that isn't tied to *our* code changes at all — Aloware's marketing site can change independently of this test repo (content updates, third-party script changes, etc.).
- **Before a release/deploy gate**: full suite, blocking.

### 3. Wire it into CI

- Use path-based triggers or a small change-detection step that maps changed file paths to feature-area tags (start with a manual lookup table like the one above; automate the mapping once there's enough surface area to justify it).
- Keep the manual `--env tags="..."` escape hatch for ad-hoc/local runs regardless of CI automation.

### 4. Scale the pattern, not just the test count

As new pages/flows get covered (pricing, signup, etc.): one Page Object per page, one feature file per page/flow, scenarios tagged by feature area from day one — not retrofitted later.

## Action items

1. Add feature-area tags (`@landing`, `@utility-bar`) to the existing scenarios — `@smoke` is already in place on `@TC-001`.
2. Keep the feature-area mapping table above up to date as scenarios are added.
3. Automate changed-files → tags mapping so the PR trigger runs `@smoke` + the affected area(s) instead of `@smoke` alone. Until then, reviewers should manually trigger a `workflow_dispatch` run with the relevant tag when a PR touches something `@smoke` won't cover.
4. Apply the same POM + tagging pattern to the next page/flow that gets covered.

## Open questions for stakeholders

- What's the actual release cadence? That should drive the "full suite" gate more than a fixed daily rule.
- Who triages failures from the nightly run vs. PR-triggered runs — same owner, or split by area?
- Are we testing against production `aloware.com` only (current setup), or is there a staging environment this should point to instead?
