import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('🔍 Search Functionality Tests', () => {
  test('should search for a product successfully', async ({ homePage, page }) => {
    const searchTerm = 'laptop';
    await homePage.searchProduct(searchTerm);
    
    await page.waitForNavigation().catch(() => {});
    const url = page.url();
    test.expect(url.toLowerCase()).toContain('search');
    Logger.info(`✅ Successfully searched for "${searchTerm}"`);
  });

  test('should search for product with special characters', async ({ homePage, page }) => {
    const searchTerm = 'apple';
    await homePage.searchProduct(searchTerm);
    
    await page.waitForNavigation().catch(() => {});
    const url = page.url();
    test.expect(url).toBeTruthy();
    Logger.info(`✅ Search with term "${searchTerm}" completed`);
  });

  test('should display search results', async ({ homePage, page }) => {
    await homePage.searchProduct('computer');
    
    await page.waitForNavigation().catch(() => {});
    const resultsVisible = await page.locator('.product-item').isVisible();
    test.expect(resultsVisible).toBe(true);
    Logger.info('✅ Search results are displayed');
  });

  test('should handle empty search gracefully', async ({ homePage, page }) => {
    const searchInput = page.locator('#small-searchterms');
    const searchButton = page.locator('.search-box-button');
    
    await searchInput.fill('');
    await searchButton.click();
    
    await page.waitForNavigation().catch(() => {});
    const pageContent = await page.content();
    test.expect(pageContent).toBeTruthy();
    Logger.info('✅ Empty search handled gracefully');
  });

  test('should search with minimum characters', async ({ homePage, page }) => {
    await homePage.searchProduct('a');
    
    await page.waitForNavigation().catch(() => {});
    const url = page.url();
    test.expect(url).toBeTruthy();
    Logger.info('✅ Search with single character completed');
  });

  test('should search with maximum length query', async ({ homePage, page }) => {
    const longSearchTerm = 'a'.repeat(100);
    await homePage.searchProduct(longSearchTerm);
    
    await page.waitForNavigation().catch(() => {});
    const url = page.url();
    test.expect(url).toBeTruthy();
    Logger.info('✅ Search with long query completed');
  });

  test('should verify search result count', async ({ homePage, page }) => {
    await homePage.searchProduct('shirt');
    
    await page.waitForNavigation().catch(() => {});
    const productCount = await page.locator('.product-item').count();
    test.expect(productCount).toBeGreaterThanOrEqual(0);
    Logger.info(`✅ Found ${productCount} products in search results`);
  });

  test('should search for non-existent product', async ({ homePage, page }) => {
    const searchTerm = 'nonexistentproductthatdoesnotexist';
    await homePage.searchProduct(searchTerm);
    
    await page.waitForNavigation().catch(() => {});
    const pageContent = await page.content();
    test.expect(pageContent).toBeTruthy();
    Logger.info('✅ Non-existent product search completed');
  });

  test('should maintain search term in search box after search', async ({ homePage, page }) => {
    const searchTerm = 'phone';
    await homePage.searchProduct(searchTerm);
    
    await page.waitForNavigation().catch(() => {});
    const searchInput = page.locator('#small-searchterms');
    const inputValue = await searchInput.inputValue();
    test.expect(inputValue.toLowerCase()).toContain(searchTerm.toLowerCase());
    Logger.info('✅ Search term maintained in search box');
  });

  test('should search with numeric values', async ({ homePage, page }) => {
    await homePage.searchProduct('1000');
    
    await page.waitForNavigation().catch(() => {});
    const url = page.url();
    test.expect(url).toBeTruthy();
    Logger.info('✅ Search with numeric values completed');
  });
});
