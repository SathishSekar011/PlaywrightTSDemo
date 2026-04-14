import { test as baseTest } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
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
      // Load CSV data for validation
      const products = await DataReader.readCsv('./src/data/products.csv');
      Logger.info(`✅ Product data loaded: ${products.length} products`);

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
    test.setTimeout(config.timeout);

    // Configure test retries based on environment
    if (process.env.CI) {
      test.describe.configure({ retries: 2 });
    }
  }

  /**
   * Suite-level teardown - runs once per test file
   */
  static suiteTeardown(): void {
    Logger.info('📋 Test suite completed');
  }

  /**
   * Setup before each test
   * @param page - Playwright page object
   * @returns Object with initialized page objects
   */
  static async beforeEachTest(page: any): Promise<{
    homePage: HomePage;
    loginPage: LoginPage;
    productPage: ProductPage;
    cartPage: CartPage;
    testData: any;
  }> {
    Logger.info(`🎬 Starting test: ${test.info().title}`);

    // Create page objects
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    try {
      // Navigate to home page for each test
      await homePage.navigate();
      Logger.info('✅ Navigated to home page');

      // Clear any existing session state
      await page.context().clearCookies();
      await page.evaluate(() => {
        localStorage.clear();
        sessionStorage.clear();
      });
      Logger.info('✅ Browser state cleared');

      return {
        homePage,
        loginPage,
        productPage,
        cartPage,
        testData: globalTestData
      };

    } catch (error) {
      Logger.error(`❌ Test setup failed: ${error}`);
      throw error;
    }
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

// Export the test with global hooks
export const test = baseTest.extend<{
  homePage: HomePage;
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  testData: any;
}>({
  homePage: async ({ page }: { page: any }, use: (homePage: HomePage) => Promise<void>) => {
    const { homePage } = await GlobalHooks.beforeEachTest(page);
    await use(homePage);
  },

  loginPage: async ({ page }: { page: any }, use: (loginPage: LoginPage) => Promise<void>) => {
    const { loginPage } = await GlobalHooks.beforeEachTest(page);
    await use(loginPage);
  },

  productPage: async ({ page }: { page: any }, use: (productPage: ProductPage) => Promise<void>) => {
    const { productPage } = await GlobalHooks.beforeEachTest(page);
    await use(productPage);
  },

  cartPage: async ({ page }: { page: any }, use: (cartPage: CartPage) => Promise<void>) => {
    const { cartPage } = await GlobalHooks.beforeEachTest(page);
    await use(cartPage);
  },

  testData: async ({}: {}, use: (testData: any) => Promise<void>) => {
    await use(globalTestData);
  },
});

// Export the test with global hooks and fixtures