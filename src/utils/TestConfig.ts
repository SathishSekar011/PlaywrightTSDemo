import { test as baseTest, Page, TestInfo, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { RegisterPage } from '../pages/RegisterPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { Logger } from './Logger';
import { GlobalHooks } from './GlobalHooks';

export type AppFixtures = {
  pages: {
    homePage: () => HomePage;
    loginPage: () => LoginPage;
    productPage: () => ProductPage;
    cartPage: () => CartPage;
    registerPage: () => RegisterPage;
    checkoutPage: () => CheckoutPage;
  };
  homePage: HomePage;
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  registerPage: RegisterPage;
  checkoutPage: CheckoutPage;
  testData: any;
};

export const test = baseTest.extend<AppFixtures>({
  pages: async ({ page }, use) => {
    Logger.info(`🎬 Setting up page factory for test`);

    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    const factory = {
      homePage: () => new HomePage(page),
      loginPage: () => new LoginPage(page),
      productPage: () => new ProductPage(page),
      cartPage: () => new CartPage(page),
      registerPage: () => new RegisterPage(page),
      checkoutPage: () => new CheckoutPage(page),
    };

    await use(factory);
  },

  homePage: async ({ pages }, use) => {
    await use(pages.homePage());
  },

  loginPage: async ({ pages }, use) => {
    await use(pages.loginPage());
  },

  productPage: async ({ pages }, use) => {
    await use(pages.productPage());
  },

  cartPage: async ({ pages }, use) => {
    await use(pages.cartPage());
  },

  registerPage: async ({ pages }, use) => {
    await use(pages.registerPage());
  },

  checkoutPage: async ({ pages }, use) => {
    await use(pages.checkoutPage());
  },

  testData: async ({}, use: (testData: any) => Promise<void>) => {
    await use(GlobalHooks.getGlobalTestData());
  },
});

// Global test suite configuration - applies to all test files that import this
test.describe.configure({
  mode: 'serial',
  retries: 1,
  timeout: 30000,
});

// Global setup / teardown hooks
test.beforeAll(async () => {
  Logger.info('🚀 Global beforeAll: starting suite setup');
  await GlobalHooks.globalSetup();
  GlobalHooks.suiteSetup();
});

test.afterAll(async () => {
  Logger.info('🛑 Global afterAll: completing suite teardown');
  GlobalHooks.suiteTeardown();
  await GlobalHooks.globalTeardown();
});

// Per-test lifecycle hooks
test.beforeEach(async ({ homePage }, testInfo: TestInfo) => {
  Logger.info(`🔧 beforeEach: preparing test ${testInfo.title}`);

  // Navigate to home page for each test using the fixture
  await homePage.navigate();
  Logger.info('✅ Navigated to home page');
});

test.afterEach(async ({ page }, testInfo: TestInfo) => {
  await GlobalHooks.afterEachTest(page, testInfo);
});

export { GlobalHooks, expect };