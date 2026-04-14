import { chromium } from '@playwright/test';
import { config } from './src/utils/Config';
import { Logger } from './src/utils/Logger';

async function launchBrowserForManualTesting() {
  Logger.info('Launching browser for manual testing...');

  const browser = await chromium.launch({
    headless: false, // Always show browser for manual testing
    slowMo: config.slowMo,
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate to the nopcommerce demo site
  await page.goto(config.baseUrl);
  Logger.info(`Browser launched and navigated to: ${config.baseUrl}`);

  // Wait for user to close the browser or press Ctrl+C
  Logger.info('Browser is open for manual testing. Close the browser window when done.');

  // Keep the script running
  process.on('SIGINT', async () => {
    Logger.info('Received SIGINT, closing browser...');
    await browser.close();
    process.exit(0);
  });

  // Alternative: wait for page to be closed
  page.on('close', async () => {
    Logger.info('Page closed, shutting down...');
    await browser.close();
    process.exit(0);
  });
}

// Run the function
launchBrowserForManualTesting().catch((error) => {
  Logger.error(`Error launching browser: ${error}`);
  process.exit(1);
});