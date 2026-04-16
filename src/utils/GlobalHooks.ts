import { test as baseTest } from '@playwright/test';
import { DataReader } from './DataReader';
import { Logger } from './Logger';
import { config } from './Config';

// Global test data - loaded once and shared across all tests
let globalTestData: any = null;

// Load test data immediately when the module is imported
try {
  globalTestData = DataReader.readJson('./src/data/testData.json');
  Logger.info('✅ Global test data loaded successfully');
} catch (error) {
  Logger.error(`❌ Failed to load global test data: ${error}`);
}

/**
 * Global Hooks for NopCommerce Test Suite
 * Provides setup and teardown functionality for all tests
 */
export class GlobalHooks {
  /**
   * Global setup - runs once before all tests
   */
  static async globalSetup(): Promise<void> {
    Logger.info('🚀 Starting NopCommerce Test Suite');

    try {
      // Test data is already loaded when module is imported
      Logger.info('✅ Global test data loaded: JSON');

      // Any other global setup (database connections, API clients, etc.)
      Logger.info('🎯 Global setup completed');

    } catch (error) {
      Logger.error(`❌ Global setup failed: ${error}`);
      throw error;
    }
  }

  /**
   * Global teardown - runs once after all tests
   */
  static async globalTeardown(): Promise<void> {
    Logger.info('🛑 Shutting down NopCommerce Test Suite');

    try {
      // Clean up global resources
      globalTestData = null;

      // Any cleanup operations (close connections, etc.)
      Logger.info('✅ Global teardown completed');

    } catch (error) {
      Logger.error(`❌ Global teardown failed: ${error}`);
      throw error;
    }
  }

  /**
   * Suite-level setup - runs once per test file
   */
  static suiteSetup(): void {
    Logger.info('📋 Setting up test suite');

    // Suite-level configurations
    baseTest.setTimeout(config.timeout);

    // Configure test retries based on environment
    if (process.env.CI) {
      baseTest.describe.configure({ retries: 2 });
    }
  }

  /**
   * Suite-level teardown - runs once per test file
   */
  static suiteTeardown(): void {
    Logger.info('📋 Test suite completed');
  }

  /**
   * Cleanup after each test
   * @param page - Playwright page object
   * @param testInfo - Test information
   */
  static async afterEachTest(page: any, testInfo: any): Promise<void> {
    const testName = testInfo.title;
    const status = testInfo.status;

    try {
      if (status === 'failed') {
        Logger.error(`❌ Test failed: ${testName}`);

        // Take screenshot on failure
        if (config.screenshotOnFailure) {
          const screenshotPath = `screenshots/${testName.replace(/[^a-zA-Z0-9]/g, '_')}_failed.png`;
          await page.screenshot({
            path: screenshotPath,
            fullPage: true
          });
          Logger.info(`📸 Screenshot saved: ${screenshotPath}`);
        }

        // Log failure details
        Logger.error(`Failure details: ${testInfo.error?.message || 'Unknown error'}`);

      } else if (status === 'passed') {
        Logger.info(`✅ Test passed: ${testName}`);
      } else {
        Logger.warn(`⚠️ Test ${status}: ${testName}`);
      }

      // Additional cleanup if needed
      // - Clear cart
      // - Logout user
      // - Reset application state

      Logger.info(`🏁 Test completed: ${testName}`);

    } catch (error) {
      Logger.error(`❌ Test cleanup failed: ${error}`);
    }
  }

  /**
   * Get global test data
   */
  static getGlobalTestData(): any {
    return globalTestData;
  }

  /**
   * Set global test data (useful for dynamic data)
   */
  static setGlobalTestData(data: any): void {
    globalTestData = data;
    Logger.info('🔄 Global test data updated');
  }
}

