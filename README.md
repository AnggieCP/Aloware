# ACP Technical Assessment

E2E test automation for the [Aloware](https://aloware.com/) landing page, built with Cypress, JavaScript, and Cucumber/Gherkin.

## Stack

- [Cypress](https://www.cypress.io/) — test runner
- [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — Gherkin/Cucumber support
- [esbuild](https://esbuild.github.io/) — spec bundling
- [multiple-cucumber-html-reporter](https://github.com/WasiqB/multiple-cucumber-html-reporter) — HTML test reports

## Prerequisites

- Node.js (matches the version used to install `node_modules`)
- npm

## Setup

```bash
npm install
```

## Project structure

```
cypress/
  e2e/
    landing/
      landing.feature      # Gherkin scenarios
      landing.steps.js     # step definitions
  pages/
    LandingPage.js         # Page Object for the landing page
  support/
    commands.js            # custom Cypress commands
    e2e.js                 # support file entrypoint
  fixtures/                 # test data (not currently used)
scripts/
  generate-report.js       # builds the HTML report from the Cucumber JSON output
cypress.config.js
```

### Page Object pattern

`LandingPage.js` keeps all CSS selectors in a single `selectors` object; methods only reference `this.selectors.*` rather than hardcoding locators inline. Add new selectors there before adding new methods.

### Tags

Scenarios are tagged with a test case ID, e.g. `@TC-001`, plus `@smoke` for the small set of checks that must pass on every change (currently just TC-001). Run a subset with Cucumber's tag expressions:

```bash
npx cypress run --env tags="@TC-001"
npx cypress run --env tags="@smoke"
npx cypress run --env tags="@TC-001 or @TC-007"
npx cypress run --env tags="not @TC-008"
```

See [TEST_STRATEGY.md](TEST_STRATEGY.md) for the tagging/execution strategy this follows.

## Running the tests

Interactive (opens the Cypress Test Runner):

```bash
npm run cy:open
```

Headless:

```bash
npm run cy:run
```

Headed, or with any other Cypress CLI flag:

```bash
npm run cy:run -- --headed
npm run cy:run -- --browser chrome
```

## Reports

Cypress writes a Cucumber-format JSON report to `cucumber-report/cucumber-report.json` after every `cy:run` (configured in `package.json` under `cypress-cucumber-preprocessor.json`). Generate the HTML report from it with:

```bash
npm run cy:report
```

Open `cucumber-report/html/index.html` in a browser. It shows Feature → Scenario → Step results and can be filtered by tag.

## CI

`.github/workflows/cypress-tests.yml` runs the suite in GitHub Actions:

| Trigger | What runs |
|---|---|
| Pull request / push to `main` | `@smoke` only |
| Nightly (`cron`, 03:00 UTC) | Full suite — a drift safety net, since aloware.com can change independently of this repo |
| Release published | Full suite, as a release gate |
| Manual (`workflow_dispatch`) | Full suite by default, or a custom tag expression via the `tags` input |

Every run generates the HTML report and uploads it as a workflow artifact (`cucumber-html-report`); failures also upload `cypress/screenshots`.

This wires up the "run by what changed, not by the calendar" approach from [TEST_STRATEGY.md](TEST_STRATEGY.md), though the PR trigger currently runs `@smoke` unconditionally rather than detecting which feature-area tag(s) the changed files map to — that mapping is still manual (see TEST_STRATEGY.md's open action items).

## IDE setup

This repo includes `.vscode/settings.json` and `.vscode/extensions.json` configured for the **Cucumber (Gherkin) Full Support** extension (`alexkrechik.cucumberautocomplete`), so Ctrl+Click / Go to Definition works from a step in a `.feature` file to its implementation in a `*.steps.js` file. VS Code will prompt to install the recommended extensions on open.
