import { test } from '../src/utils/TestConfig';

test.describe('Example: Automatic Global Hooks', () => {
  // NO MANUAL HOOK CONFIGURATION NEEDED!
  // Global hooks automatically:
  // - Load test data
  // - Configure test settings
  // - Create page objects
  // - Navigate to home page
  // - Clear browser state
  // - Take screenshots on failure
  // - Clean up resources

  test('should demonstrate automatic hooks', async ({ homePage, testData }) => {
    // Everything is ready automatically!
    // - homePage is created and navigated to home page
    // - testData contains loaded JSON/CSV data
    // - Browser state is cleared
    // - Logging is configured

    // Just write your test logic
    const title = await homePage.getTitle();
    test.expect(title).toContain('nopCommerce');

    // Access test data
    test.expect(testData.users).toBeDefined();
    test.expect(testData.products).toBeDefined();
  });

  test('should use all page objects automatically', async ({ homePage, loginPage, productPage, cartPage }) => {
    // All page objects are automatically available
    test.expect(homePage).toBeDefined();
    test.expect(loginPage).toBeDefined();
    test.expect(productPage).toBeDefined();
    test.expect(cartPage).toBeDefined();

    // Each test gets a fresh browser state
    const title = await homePage.getTitle();
    test.expect(title).toBeTruthy();
  });
});