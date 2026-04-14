import { GlobalHooks } from './GlobalHooks';

/**
 * Global Setup for Playwright
 * This function runs once before all test files
 * @see https://playwright.dev/docs/test-global-setup-teardown
 */
async function globalSetup(): Promise<void> {
  console.log('🔧 Executing Playwright Global Setup...');

  try {
    // Call our custom global setup
    await GlobalHooks.globalSetup();

    // Additional Playwright-specific setup can go here
    // - Initialize shared browser contexts
    // - Set up authentication sessions
    // - Prepare test databases
    // - Start mock servers

    console.log('✅ Playwright Global Setup completed successfully');

  } catch (error) {
    console.error('❌ Playwright Global Setup failed:', error);
    throw error;
  }
}

export default globalSetup;