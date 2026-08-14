# Testing Strategy

## Coverage philosophy

This suite deliberately covers a small number of user flows *deeply* rather than many flows shallowly. Four login cases, three cart cases, two checkout cases, four API cases - each one chosen because it represents a distinct failure mode, not because it pads a coverage number.

| Flow | Happy path | Negative path(s) |
|---|---|---|
| Login | Valid credentials → inventory page | Locked-out account, wrong password, empty fields |
| Cart | Add single/multiple items, badge reflects count | Remove item, badge returns to zero |
| Checkout | Full purchase → confirmation | Missing required field blocks submission |
| API | GET/POST/PUT return correct schema + status | GET on a non-existent resource returns 404 |

## Why negative paths matter as much as happy paths

A suite that only proves the app works when everything goes right doesn't catch much - most real bugs live in error handling, validation, and edge cases. Every flow in this repo has at least one negative-path test alongside the happy path.

## What "done" means for a test in this repo

A test earns its place if it answers "what regression would this have caught?" If the answer is vague, the test doesn't get added just to raise a coverage percentage.

## Explicit gaps (not covered, and why)

- **Cross-user-role testing** (e.g. `problem_user`, `performance_glitch_user` from saucedemo's seeded accounts) - would be a natural next addition, using a data-driven/parameterized test over `test-data/users.ts` instead of one-off specs.
- **Visual regression** - no screenshot-diffing. Would add Playwright's built-in `toHaveScreenshot()` or a tool like Percy for a real UI-heavy product.
- **Load/performance testing** - out of scope for Playwright; would use k6 or similar for that layer.
- **Auth on the API side** - reqres.in is an open sandbox with no real auth flow to test against.

## How CI fits in

Every push/PR runs the full suite across Chromium, Firefox, and WebKit, then publishes the HTML report (including traces, screenshots, and video on failure) as a downloadable artifact - so a failure in CI is debuggable without needing to reproduce it locally first.
