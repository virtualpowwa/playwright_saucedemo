# Architecture

## Layers

```
pages/       Page Object Model - one class per screen, owns its own locators + actions
test-data/   Fixtures - credentials, checkout info, anything a test needs as input
tests/ui/    Browser-driven specs (login, cart, checkout)
tests/api/   Request-context specs, no browser involved
```

A spec file should read like a user story, not a script. Compare:

```ts
// Without POM - brittle, repeats selectors, hard to read
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();

// With POM - this repo's approach
await loginPage.login('standard_user', 'secret_sauce');
```

If saucedemo renamed `#login-button` tomorrow, the fix is one line in `pages/LoginPage.ts`. Without POM, it's a find-and-replace across every spec that logs in.

## Why UI and API tests are separate

They test different layers of the same product and fail for different reasons. Mixing them in one file makes it unclear whether a failure is a UI regression or a backend contract change. Splitting them also means the API suite can run in ~2 seconds without spinning up a browser at all - useful as a fast smoke check before the slower UI suite runs.

## Why explicit waits only

Playwright auto-waits for elements to be actionable before interacting with them. The only place this repo adds an explicit wait is via `expect(...).toBeVisible()` style assertions, which wait *and* assert in one step. There is no `page.waitForTimeout()` anywhere in this repo - hardcoded sleeps are the single most common cause of flaky suites: too short and you get race conditions, too long and CI runs take forever for no reason.

## Why retries and tracing are CI-only

```ts
retries: process.env.CI ? 1 : 0,
```

Locally, a flaky-looking failure should fail loud and immediately so you notice it. In CI, one retry absorbs genuine environment flakiness (a slow runner, a network blip) without masking a real bug - and `trace: 'on-first-retry'` means you only pay the overhead of recording a trace when a test actually needed the retry, not on every run.

## What I'd change for a larger/real production suite

- Split `tests/` further by feature team ownership once the suite passes ~50-100 tests.
- Add a `fixtures.ts` using Playwright's `test.extend()` to inject a pre-authenticated page into every test that needs one, instead of repeating login in each `beforeEach`.
- Introduce test tagging (`@smoke`, `@regression`) so CI can run a fast subset on every push and the full suite on a schedule or before release.
