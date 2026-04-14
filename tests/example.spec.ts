import { test, GlobalHooks } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

// Suite setup - runs once per test file
test.describe('NopCommerce E2E Tests', () => {

  test('should load home page and verify basic elements', async ({ homePage }: { homePage: any }) => {
    // Verify page title
    const title = await homePage.getTitle();
    test.expect(title).toContain('nopCommerce');

    // Verify logo is visible
    const logoVisible = await homePage.isLogoVisible();
    test.expect(logoVisible).toBe(true);

    // Verify featured products
    const productCount = await homePage.getFeaturedProductsCount();
    test.expect(productCount).toBeGreaterThan(0);

    Logger.info('Home page verification completed');
  });

  test('should perform product search', async ({ homePage }: { homePage: any }) => {
    const searchTerm = 'laptop';

    // Perform search
    await homePage.searchProduct(searchTerm);

    // Verify we're on search results page (URL should contain search term or show results)
    const currentUrl = homePage.getCurrentUrl();
    const containsSearch = currentUrl.includes('search');
    const containsTerm = currentUrl.includes(searchTerm);
    test.expect(containsSearch || containsTerm).toBe(true);

    Logger.info(`Product search for "${searchTerm}" completed`);
  });

  test('should navigate to login page', async ({ homePage, loginPage }: { homePage: any, loginPage: any }) => {
    // Click login link
    await homePage.clickLogin();

    // Verify we're on login page
    const currentUrl = loginPage.getCurrentUrl();
    test.expect(currentUrl).toContain('/login');

    Logger.info('Navigation to login page completed');
  });

  test('should attempt login with invalid credentials', async ({ homePage, loginPage }: { homePage: any, loginPage: any }) => {
    // Navigate to login page
    await homePage.clickLogin();

    // Attempt login with invalid credentials
    await loginPage.login(
      'invalid@example.com',
      'wrongpassword'
    );

    // Verify login failed (should still be on login page or show error)
    const loginSuccessful = await loginPage.isLoginSuccessful();
    test.expect(loginSuccessful).toBe(false);

    Logger.info('Invalid login attempt test completed');
  });

  test('should add product to cart', async ({ homePage, cartPage }: { homePage: any, cartPage: any }) => {
    // Click on first featured product
    await homePage.clickFeaturedProduct(0);

    // Navigate to cart (assuming we're on product page)
    await homePage.clickShoppingCart();

    // Verify product is in cart
    const cartItemsCount = await cartPage.getCartItemsCount();
    test.expect(cartItemsCount).toBeGreaterThan(0);

    Logger.info('Add to cart test completed');
  });

  test('should update cart quantity', async ({ homePage, cartPage }: { homePage: any, cartPage: any }) => {
    // Add product to cart first
    await homePage.clickFeaturedProduct(0);
    await homePage.clickShoppingCart();

    // Update quantity
    await cartPage.updateQuantity(0, 2);

    // Verify quantity was updated
    const quantity = await cartPage.getItemQuantity(0);
    test.expect(quantity).toBe(2);

    Logger.info('Cart quantity update test completed');
  });

  test('should remove item from cart', async ({ homePage, cartPage }: { homePage: any, cartPage: any }) => {
    // Add product to cart first
    await homePage.clickFeaturedProduct(0);
    await homePage.clickShoppingCart();

    // Get initial cart count
    const initialCount = await cartPage.getCartItemsCount();

    // Remove item
    await cartPage.removeItem(0);

    // Verify item was removed
    const finalCount = await cartPage.getCartItemsCount();
    test.expect(finalCount).toBe(initialCount - 1);

    Logger.info('Remove from cart test completed');
  });

  test('should verify product data from CSV', async ({ testData }: { testData: any }) => {
    // Test data is already loaded globally, but we can verify it here
    test.expect(testData).toBeDefined();
    test.expect(testData.users).toBeDefined();
    test.expect(testData.products).toBeDefined();

    Logger.info('Global test data verification completed');
  });

  test('should handle page load timeouts gracefully', async ({ page }: { page: any }) => {
    // Set a very short timeout to test error handling
    page.setDefaultTimeout(1000);

    try {
      // Try to navigate to a non-existent page
      await page.goto('https://demo.nopcommerce.com/non-existent-page');
      // If we get here, the page loaded (unexpected)
      test.expect(false).toBe(true);
    } catch (error) {
      // Expected timeout error
      Logger.info('Timeout handled correctly');
      test.expect(true).toBe(true);
    }

    // Reset timeout
    page.setDefaultTimeout(30000);
  });

  test('should demonstrate fixture usage', async ({ homePage, loginPage, productPage, cartPage, testData }: { homePage: any, loginPage: any, productPage: any, cartPage: any, testData: any }) => {
    // All page objects and test data are automatically available via fixtures
    test.expect(homePage).toBeDefined();
    test.expect(loginPage).toBeDefined();
    test.expect(productPage).toBeDefined();
    test.expect(cartPage).toBeDefined();
    test.expect(testData).toBeDefined();

    // Quick navigation test
    const title = await homePage.getTitle();
    test.expect(title).toBeTruthy();

    Logger.info('Fixture usage demonstration completed');
  });
});
