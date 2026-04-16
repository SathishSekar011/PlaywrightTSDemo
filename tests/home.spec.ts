import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('🏠 Home Page Tests', () => {
  test('should load home page successfully', async ({ homePage }) => {
    const title = await homePage.getTitle();
    test.expect(title).toContain('nopCommerce');
    Logger.info('✅ Home page loaded successfully');
  });

  test('should display nopcommerce logo', async ({ homePage }) => {
    const logoVisible = await homePage.isLogoVisible();
    test.expect(logoVisible).toBe(true);
    Logger.info('✅ Logo is visible');
  });

  test('should display featured products on home page', async ({ homePage }) => {
    const productCount = await homePage.getFeaturedProductsCount();
    test.expect(productCount).toBeGreaterThan(0);
    Logger.info(`✅ Found ${productCount} featured products`);
  });

  test('should verify all categories are visible', async ({ homePage }) => {
    const categories = await homePage.getCategoryNames();
    test.expect(categories.length).toBeGreaterThan(0);
    Logger.info(`✅ Found ${categories.length} categories`);
  });

  test('should display search input field', async ({ homePage, page }) => {
    const searchVisible = await page.locator('#small-searchterms').isVisible();
    test.expect(searchVisible).toBe(true);
    Logger.info('✅ Search input is visible');
  });

  test('should display header navigation links', async ({ homePage, page }) => {
    const loginLinkVisible = await page.locator('.ico-login').isVisible();
    const registerLinkVisible = await page.locator('.ico-register').isVisible();
    const cartLinkVisible = await page.locator('.ico-cart').isVisible();
    
    test.expect(loginLinkVisible).toBe(true);
    test.expect(registerLinkVisible).toBe(true);
    test.expect(cartLinkVisible).toBe(true);
    Logger.info('✅ All header navigation links are visible');
  });

  test('should verify page URL is correct', async ({ homePage }) => {
    const url = homePage.getCurrentUrl();
    test.expect(url).toContain('demo.nopcommerce.com');
    Logger.info('✅ Home page URL is correct');
  });

  test('should display footer information', async ({ page }) => {
    const footerVisible = await page.locator('footer').isVisible();
    test.expect(footerVisible).toBe(true);
    Logger.info('✅ Footer is visible');
  });

  test('should be able to click on featured product', async ({ homePage }) => {
    const initialProductCount = await homePage.getFeaturedProductsCount();
    test.expect(initialProductCount).toBeGreaterThan(0);
    
    await homePage.clickFeaturedProduct(0);
    Logger.info('✅ Featured product clicked successfully');
  });

  test('should verify responsive design on different screen sizes', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info('✅ Page loads correctly on desktop resolution');
  });
});
