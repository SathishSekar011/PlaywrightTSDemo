import { chromium } from '@playwright/test';
import { GlobalHooks } from './GlobalHooks';
import { config } from './Config';
import { Logger } from './Logger';

/**
 * Manual Test Launcher
 * Launches browser for manual testing with global hooks setup
 */
async function launchBrowserForManualTesting() {
  Logger.info('🚀 Launching browser for manual testing with global hooks...');

  try {
    // Run global setup
    await GlobalHooks.globalSetup();

    // Launch browser
    const browser = await chromium.launch({
      headless: false, // Always show browser for manual testing
      slowMo: config.slowMo,
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    // Navigate to the application
    await page.goto(config.baseUrl);
    Logger.info(`✅ Browser launched and navigated to: ${config.baseUrl}`);
    Logger.info('🎯 Manual testing session started - browser is ready for your actions!');
    Logger.info('💡 Use DevTools (F12) to inspect elements and identify selectors');
    Logger.info('🔄 Close the browser window when done to end the session');

    // Keep the script running until browser is closed
    const closePromise = new Promise<void>((resolve) => {
      page.on('close', async () => {
        Logger.info('🛑 Browser window closed by user');
        resolve();
      });

      // Also listen for process termination
      process.on('SIGINT', () => {
        Logger.info('🛑 Received termination signal');
        resolve();
      });
    });

    await closePromise;

    // Cleanup
    await browser.close();
    await GlobalHooks.globalTeardown();

    Logger.info('✅ Manual testing session completed');

  } catch (error) {
    Logger.error(`❌ Manual testing setup failed: ${error}`);
    await GlobalHooks.globalTeardown();
    process.exit(1);
  }
}

// Run the manual test launcher
launchBrowserForManualTesting().catch((error) => {
  Logger.error(`❌ Fatal error in manual test launcher: ${error}`);
  process.exit(1);
});