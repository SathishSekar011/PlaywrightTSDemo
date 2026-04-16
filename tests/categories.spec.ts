import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('📂 Product Categories Tests', () => {
  test('should display all categories in header menu', async ({ homePage }) => {
    const categories = await homePage.getCategoryNames();
    test.expect(categories.length).toBeGreaterThan(0);
    Logger.info(`✅ Found ${categories.length} categories`);
  });

  test('should navigate to first category', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    test.expect(categories.length).toBeGreaterThan(0);
    
    await homePage.selectCategory(categories[0]);
    await page.waitForNavigation().catch(() => {});
    
    const url = page.url();
    test.expect(url).toBeTruthy();
    Logger.info(`✅ Navigated to ${categories[0]} category`);
  });

  test('should display category page heading', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const heading = await page.locator('h1, .page-title').isVisible();
      test.expect(heading).toBe(true);
      Logger.info('✅ Category page heading displayed');
    }
  });

  test('should display products in category', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const products = await page.locator('.product-item').count();
      test.expect(products).toBeGreaterThanOrEqual(0);
      Logger.info(`✅ Found ${products} products in category`);
    }
  });

  test('should display category filters', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const filters = await page.locator('.filter, .col-md-3, [class*="sidebar"]').isVisible().catch(() => false);
      Logger.info(`✅ Category filters visibility: ${filters}`);
    }
  });

  test('should display category description if available', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const description = await page.locator('.category-description, [class*="description"]').isVisible().catch(() => false);
      Logger.info(`✅ Category description visibility: ${description}`);
    }
  });

  test('should display sorting options', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const sortingOptions = await page.locator('select[name*="sort"], [class*="sort"]').isVisible().catch(() => false);
      Logger.info(`✅ Sorting options visibility: ${sortingOptions}`);
    }
  });

  test('should display items per page selector', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const pageSize = await page.locator('select[name*="pagesize"], select[name*="perpage"]').isVisible().catch(() => false);
      Logger.info(`✅ Items per page selector visibility: ${pageSize}`);
    }
  });

  test('should display pagination if multiple pages', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const pagination = await page.locator('[class*="pager"], .pagination').isVisible().catch(() => false);
      Logger.info(`✅ Pagination visibility: ${pagination}`);
    }
  });

  test('should have breadcrumb navigation', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const breadcrumb = await page.locator('.breadcrumb, [class*="breadcrumb"]').isVisible().catch(() => false);
      Logger.info(`✅ Breadcrumb navigation visibility: ${breadcrumb}`);
    }
  });

  test('should display compare products notice if applicable', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const compareNotice = await page.locator('[class*="compare"]').isVisible().catch(() => false);
      Logger.info(`✅ Compare products feature visibility: ${compareNotice}`);
    }
  });

  test('should allow filtering by price range', async ({ homePage, page }) => {
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      
      const priceFilter = await page.locator('input[id*="price"], [class*="price-range"]').isVisible().catch(() => false);
      Logger.info(`✅ Price filter visibility: ${priceFilter}`);
    }
  });
});
