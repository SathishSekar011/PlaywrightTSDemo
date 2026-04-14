import { GlobalHooks } from './GlobalHooks';

/**
 * Global Teardown for Playwright
 * This function runs once after all test files
 * @see https://playwright.dev/docs/test-global-setup-teardown
 */
async function globalTeardown(): Promise<void> {
  console.log('🔧 Executing Playwright Global Teardown...');

  try {
    // Call our custom global teardown
    await GlobalHooks.globalTeardown();

    // Additional Playwright-specific cleanup can go here
    // - Close shared browser contexts
    // - Clean up authentication sessions
    // - Reset test databases
    // - Stop mock servers
    // - Generate final reports

    console.log('✅ Playwright Global Teardown completed successfully');

  } catch (error) {
    console.error('❌ Playwright Global Teardown failed:', error);
    throw error;
  }
}

export default globalTeardown;