import { test as baseTest } from '@playwright/test';
import { test as globalTest } from './GlobalHooks';
import { GlobalHooks } from './GlobalHooks';

// Re-export the test with global hooks and fixtures
export const test = globalTest;

// Global test suite configuration - applies to all test files that import this
test.describe.configure({
  mode: 'serial', // Run tests serially for stability
  retries: 1,
  timeout: 30000,
});

// Global suite-level hooks - apply to all test files automatically
// Note: Global setup/teardown is handled by Playwright's globalSetup/globalTeardown
test.beforeAll(async () => {
  // Suite-level setup (global setup is already done by Playwright globalSetup)
});

test.afterAll(async () => {
  // Suite-level teardown (global teardown is already done by Playwright globalTeardown)
});

test.beforeEach(async ({ page }: { page: any }) => {
  // Additional global setup can be added here if needed
  // The main setup is handled by the fixtures in GlobalHooks
});

test.afterEach(async ({ page }: { page: any }, testInfo: any) => {
  await GlobalHooks.afterEachTest(page, testInfo);
});

// Export GlobalHooks class for direct access if needed
export { GlobalHooks };