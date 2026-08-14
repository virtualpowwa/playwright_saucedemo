/**
 * Test users for saucedemo.com (publicly documented demo credentials on the site's login page).
 * Centralizing these means a credential change is a one-line fix, not a find-and-replace
 * across every spec file.
 */
export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
  performanceGlitch: { username: 'performance_glitch_user', password: 'secret_sauce' },
} as const;

export const checkoutInfo = {
  valid: { firstName: 'Kevin', lastName: 'Wijaya', postalCode: '50139' },
} as const;
