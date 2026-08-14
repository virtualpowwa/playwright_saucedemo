# Contributing

This is a personal portfolio project, but it's structured as if a team were going to work in it.

## Adding a new test

1. If the flow needs a new page, add a Page Object in `pages/` following the existing pattern (locators in the constructor, actions and assertions as methods).
2. Put any credentials or fixed input data in `test-data/`, never inline in a spec.
3. Write the happy path first, then add at least one negative case.
4. Run `npm run typecheck` and `npm test` before opening a PR.

## Code style

- No hardcoded waits (`waitForTimeout`) - use Playwright's built-in waiting or explicit `expect()` assertions.
- Page Objects own selectors; specs never call `page.locator()` directly.
- Keep test names behavior-descriptive: `'locked out user sees a locked-account error'`, not `'test4'`.
