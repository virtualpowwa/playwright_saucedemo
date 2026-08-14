# Playwright QA Automation Showcase

End-to-end UI and API test automation framework built with **Playwright + TypeScript**, using the **Page Object Model**. Targets [saucedemo.com](https://www.saucedemo.com), a public demo e-commerce app, so the framework and results are reproducible by anyone reviewing this repo.

## Why this project

This repo exists to demonstrate framework design, not just "tests that pass." Every design choice below is one I can explain and defend in an interview.

## Stack

| Layer | Tool |
|---|---|
| Test runner | Playwright Test |
| Language | TypeScript |
| Structure | Page Object Model |
| CI | GitHub Actions |
| Reporting | Playwright HTML reporter |
| Scope | UI (Chromium/Firefox/WebKit) + API |

## Architecture

```
pages/           Page Object classes - all selectors and page interactions live here.
                 Tests never touch a locator directly, only page-object methods.
test-data/       Centralized fixtures (users, checkout info) - no hardcoded values in specs.
tests/ui/        UI flows: login, cart, checkout.
tests/api/       API-level tests via Playwright's request context - separate from browser tests.
playwright.config.ts   Base URL, retry/trace policy, multi-browser projects, reporter config.
.github/workflows/     CI pipeline: install, run, publish HTML report as an artifact.
```

**Design decisions, in case it comes up:**
- **Page Object Model** - a selector change on the site is a one-line fix in `pages/`, not a find-and-replace across every spec file.
- **No hardcoded waits** - every wait is Playwright's built-in auto-waiting or an explicit `expect(...).toBeVisible()`, never `page.waitForTimeout()`. Hardcoded sleeps are the #1 cause of flaky suites.
- **Test data is centralized**, not inlined - `test-data/users.ts` is the single source of truth for credentials and checkout info.
- **Negative paths are tested, not just happy paths** - locked-out user, invalid credentials, empty fields, incomplete checkout form.
- **API tests are separate from UI tests** - same runner, same repo, but a different layer of the stack, to show range beyond browser automation.

## Test coverage

| Suite | Cases |
|---|---|
| `login.spec.ts` | Valid login, locked-out user, invalid password, empty fields |
| `cart.spec.ts` | Add single item, add multiple items, remove item |
| `checkout.spec.ts` | Full purchase happy path, blocked checkout on missing required field |
| `api/users.spec.ts` | GET user (200), GET missing user (404), POST create user, PUT update user |

## Running locally

```bash
npm install
npx playwright install        # downloads browser binaries, one-time
npm test                      # run full suite, all browsers
npm run test:ui               # UI specs only
npm run test:api              # API specs only
npm run test:headed           # watch the browser while tests run
npm run report                # open the last HTML report
```

## CI

Every push and PR to `main` runs the full suite in GitHub Actions and publishes the HTML report as a downloadable artifact - see `.github/workflows/playwright.yml`.

## Further reading

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — folder structure and the reasoning behind each design choice
- [`docs/TESTING_STRATEGY.md`](docs/TESTING_STRATEGY.md) — coverage philosophy, what's tested and why, explicit gaps
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — conventions for adding a new test

## Known limitations / what I'd add next

Being upfront about this is more useful than pretending the project is exhaustive:

- No visual regression testing (e.g. Percy/Playwright's screenshot assertions) yet.
- No test parallelization/sharding config for a larger suite - fine at this scale, would matter past ~200 tests.
- No Allure reporting integration - currently using Playwright's built-in HTML reporter.
- API suite hits a public sandbox (reqres.in), so it can't test real auth/session flows - a private API with auth would be the natural next step.
- No data-driven/parameterized tests yet (e.g. looping the login suite across all four saucedemo user types).

## Author

Kevin Wijaya - built as a QA automation portfolio piece.
