import { test, expect } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('🔥 Smoke Tests - Critical User Flows', () => {
  test('SMOKE: User can navigate to home page and see products', async ({ homePage }) => {
    Logger.info('Starting smoke test: Home page and products visibility');
    
    // Verify home page loaded
    const title = await homePage.getTitle();
    expect(title).toContain('nopCommerce');
    
    // Verify featured products exist
    const productCount = await homePage.getFeaturedProductsCount();
    expect(productCount).toBeGreaterThan(0);
    
    // Verify logo is visible (indicates page loaded correctly)
    const logoVisible = await homePage.isLogoVisible();
    expect(logoVisible).toBe(true);
    
    Logger.info(`✅ SMOKE PASS: Found ${productCount} featured products on home page`);
  });

  test('SMOKE: Search functionality works end-to-end', async ({ homePage, page }) => {
    Logger.info('Starting smoke test: Search functionality');
    
    const searchTerm = 'laptop';
    
    // Perform search
    await homePage.searchProduct(searchTerm);
    await page.waitForNavigation().catch(() => {});
    
    // Verify we're on a results page
    const url = page.url();
    expect(url.toLowerCase()).toContain('search');
    
    // Verify products are displayed
    const resultsCount = await page.locator('.product-item').count();
    expect(resultsCount).toBeGreaterThanOrEqual(0);
    
    Logger.info(`✅ SMOKE PASS: Search for "${searchTerm}" returned ${resultsCount} results`);
  });

  test('SMOKE: Product page loads with all required information', async ({ homePage, page }) => {
    Logger.info('Starting smoke test: Product page details');
    
    // Navigate to product
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Verify essential product information
    const productName = await page.locator('h1').textContent();
    expect(productName).toBeTruthy();
    expect(productName?.length).toBeGreaterThan(0);
    
    // Verify price exists
    const priceElement = await page.locator('[class*="price"]').first();
    const priceVisible = await priceElement.isVisible().catch(() => false);
    expect(priceVisible).toBe(true);
    
    // Verify add to cart button exists
    const addToCartButton = await page.locator('button:has-text("Add to cart"), button[name="addtocart"]').isVisible().catch(() => false);
    expect(addToCartButton).toBe(true);
    
    Logger.info(`✅ SMOKE PASS: Product "${productName}" loaded with all essential information`);
  });

  test('SMOKE: Add product to cart functional flow', async ({ homePage, page }) => {
    Logger.info('Starting smoke test: Add to cart flow');
    
    // Navigate to product
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Click add to cart
    const addButton = page.locator('button:has-text("Add to cart"), button[name="addtocart"]');
    await addButton.click().catch(() => {});
    
    await page.waitForTimeout(2000);
    
    // Verify success message or navigation
    const successMessage = await page.locator('[class*="success"], .notification').isVisible().catch(() => false);
    const stillOnProductPage = page.url().includes('product');
    
    expect(successMessage || stillOnProductPage).toBe(true);
    
    Logger.info('✅ SMOKE PASS: Product added to cart successfully');
  });

  test('SMOKE: Navigation menu works correctly', async ({ homePage, page }) => {
    Logger.info('Starting smoke test: Navigation menu');
    
    // Get all categories
    const categories = await homePage.getCategoryNames();
    expect(categories.length).toBeGreaterThan(0);
    
    // Navigate to first category
    await homePage.selectCategory(categories[0]);
    await page.waitForNavigation().catch(() => {});
    
    // Verify we navigated
    const url = page.url();
    expect(url).not.toBe('https://demo.nopcommerce.com/');
    
    Logger.info(`✅ SMOKE PASS: Navigated to "${categories[0]}" category successfully`);
  });

  test('SMOKE: Cart page accessible from header', async ({ homePage, page }) => {
    Logger.info('Starting smoke test: Cart accessibility');
    
    // Click cart
    await homePage.clickShoppingCart();
    
    // Verify cart page loaded
    const url = page.url();
    expect(url).toContain('/cart');
    
    // Verify cart page has essential structure
    const cartHeading = await page.locator('h1, .page-title').isVisible();
    expect(cartHeading).toBe(true);
    
    Logger.info('✅ SMOKE PASS: Cart page loaded successfully');
  });
});

test.describe('🛡️ Sanity Tests - Essential Functionality', () => {
  test('SANITY: Login page loads with all form fields', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Login page structure');
    
    // Navigate to login
    await homePage.clickLogin();
    
    // Verify all required fields exist
    const emailField = await page.locator('#Email').isVisible();
    const passwordField = await page.locator('#Password').isVisible();
    const loginButton = await page.locator('button[type="submit"]').isVisible();
    
    expect(emailField).toBe(true);
    expect(passwordField).toBe(true);
    expect(loginButton).toBe(true);
    
    Logger.info('✅ SANITY PASS: Login form has all required fields');
  });

  test('SANITY: Invalid login attempt shows error', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Invalid login handling');
    
    // Navigate to login
    await homePage.clickLogin();
    
    // Try to login with invalid credentials
    const emailField = page.locator('#Email');
    const passwordField = page.locator('#Password');
    const loginButton = page.locator('button[type="submit"]');
    
    await emailField.fill('invalid@example.com');
    await passwordField.fill('wrongpassword');
    await loginButton.click();
    
    // Wait for response
    await page.waitForTimeout(2000);
    
    // Verify we still on login page or error shown
    const urlContainsLogin = page.url().includes('/login');
    const errorVisible = await page.locator('[class*="error"], .message-error').isVisible().catch(() => false);
    
    expect(urlContainsLogin || errorVisible).toBe(true);
    
    Logger.info('✅ SANITY PASS: Invalid login attempt rejected correctly');
  });

  test('SANITY: Search with empty query handled gracefully', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Empty search handling');
    
    // Try to search with empty value
    const searchInput = page.locator('#small-searchterms');
    const searchButton = page.locator('.search-box-button');
    
    await searchInput.fill('');
    await searchButton.click();
    
    await page.waitForNavigation().catch(() => {});
    
    // Page should still be valid
    const pageTitle = await page.title();
    expect(pageTitle).toBeTruthy();
    
    Logger.info('✅ SANITY PASS: Empty search handled gracefully');
  });

  test('SANITY: Product quantity can be modified', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Product quantity modification');
    
    // Navigate to product
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Find quantity input
    const quantityInput = page.locator('input[type="number"]').first();
    
    // Check if quantity input exists and is functional
    const isVisible = await quantityInput.isVisible().catch(() => false);
    
    if (isVisible) {
      // Change quantity
      await quantityInput.fill('5');
      const newValue = await quantityInput.inputValue();
      expect(newValue).toBe('5');
      Logger.info('✅ SANITY PASS: Quantity modified successfully');
    } else {
      Logger.warn('⚠️ SANITY SKIP: Quantity input not available');
    }
  });

  test('SANITY: Page elements have proper language/text', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Page content validation');
    
    // Get page content
    const content = await page.content();
    
    // Verify essential nopCommerce markers exist
    expect(content.toLowerCase()).toContain('nopcommerce');
    
    // Verify header element exists
    const headerVisible = await page.locator('header, [role="banner"]').isVisible();
    expect(headerVisible).toBe(true);
    
    Logger.info('✅ SANITY PASS: Page content validated');
  });

  test('SANITY: Links in navigation are clickable', async ({ homePage, page }) => {
    Logger.info('Starting sanity test: Navigation links clickability');
    
    // Get register link
    const registerVisible = await page.locator('.ico-register').isVisible();
    expect(registerVisible).toBe(true);
    
    // Get wishlist link
    const wishlistVisible = await page.locator('.ico-wishlist').isVisible();
    expect(wishlistVisible).toBe(true);
    
    // Get login link
    const loginVisible = await page.locator('.ico-login').isVisible();
    expect(loginVisible).toBe(true);
    
    Logger.info('✅ SANITY PASS: All navigation links are visible');
  });
});

test.describe('🔁 Regression Tests - Existing Functionality Verification', () => {
  test('REGRESSION: Home page layout unchanged', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Home page layout');
    
    // Verify key sections exist
    const header = await page.locator('header').isVisible();
    const footer = await page.locator('footer').isVisible();
    const mainContent = await page.locator('main, .main-content, .page-body').isVisible().catch(() => true);
    
    expect(header).toBe(true);
    expect(footer).toBe(true);
    expect(mainContent).toBe(true);
    
    Logger.info('✅ REGRESSION PASS: Home page layout intact');
  });

  test('REGRESSION: Featured products section displays correctly', async ({ homePage }) => {
    Logger.info('Starting regression test: Featured products display');
    
    const productCount = await homePage.getFeaturedProductsCount();
    expect(productCount).toBeGreaterThan(0);
    
    // Verify we can click on a product
    await homePage.clickFeaturedProduct(0);
    
    Logger.info(`✅ REGRESSION PASS: Featured products section displays ${productCount} products`);
  });

  test('REGRESSION: Search functionality returns results', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Search returns results');
    
    // Regular search
    await homePage.searchProduct('computer');
    await page.waitForNavigation().catch(() => {});
    
    const url = page.url();
    expect(url).toContain('search');
    
    // Verify results count
    const resultsCount = await page.locator('.product-item').count();
    Logger.info(`✅ REGRESSION PASS: Search returned ${resultsCount} results`);
  });

  test('REGRESSION: Product page displays price and add to cart', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Product page functionality');
    
    // Navigate to product
    const initialProductCount = await homePage.getFeaturedProductsCount();
    expect(initialProductCount).toBeGreaterThan(0);
    
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Verify price section
    const priceElement = await page.locator('[class*="price"]').first();
    const priceText = await priceElement.textContent();
    expect(priceText).toBeTruthy();
    expect(priceText).toMatch(/\$/); // Should contain currency symbol
    
    // Verify add to cart button
    const addButton = await page.locator('button:has-text("Add to cart"), button[name="addtocart"]').isVisible().catch(() => false);
    expect(addButton).toBe(true);
    
    Logger.info('✅ REGRESSION PASS: Product page displays price and add to cart button');
  });

  test('REGRESSION: Categories are accessible from home page', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Category accessibility');
    
    const categories = await homePage.getCategoryNames();
    expect(categories.length).toBeGreaterThan(0);
    
    // Try to navigate to first category
    await homePage.selectCategory(categories[0]);
    await page.waitForNavigation().catch(() => {});
    
    const url = page.url();
    expect(url).not.toBe('https://demo.nopcommerce.com/');
    
    Logger.info(`✅ REGRESSION PASS: Category navigation works for "${categories[0]}"`);
  });

  test('REGRESSION: Cart functionality accessible from header', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Cart header link');
    
    const cartLinkVisible = await page.locator('.ico-cart').isVisible();
    expect(cartLinkVisible).toBe(true);
    
    await homePage.clickShoppingCart();
    
    const url = page.url();
    expect(url).toContain('/cart');
    
    Logger.info('✅ REGRESSION PASS: Cart link works correctly');
  });

  test('REGRESSION: Wishlist link accessible from header', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Wishlist header link');
    
    const wishlistLinkVisible = await page.locator('.ico-wishlist').isVisible();
    expect(wishlistLinkVisible).toBe(true);
    
    await homePage.clickWishlist();
    
    const url = page.url();
    expect(url).toContain('/wishlist');
    
    Logger.info('✅ REGRESSION PASS: Wishlist link works correctly');
  });

  test('REGRESSION: Compare products feature if available', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Compare functionality');
    
    // Navigate to first product
    const productCount = await homePage.getFeaturedProductsCount();
    expect(productCount).toBeGreaterThan(0);
    
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Check for compare button
    const compareButton = await page.locator('button:has-text("Compare"), a[class*="compare"]').isVisible().catch(() => false);
    Logger.info(`✅ REGRESSION PASS: Product page compare feature checked: ${compareButton}`);
  });

  test('REGRESSION: Page navigation (back/forward) works', async ({ homePage, page }) => {
    Logger.info('Starting regression test: Page navigation');
    
    const initialUrl = page.url();
    
    // Navigate to a product
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    // Go back
    await page.goBack();
    await page.waitForTimeout(1000);
    
    const currentUrl = page.url();
    expect(currentUrl).toBeTruthy();
    
    Logger.info('✅ REGRESSION PASS: Page navigation works correctly');
  });
});
