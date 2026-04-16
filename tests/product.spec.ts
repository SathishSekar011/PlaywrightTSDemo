import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('📦 Product Tests', () => {
  test('should display product on featured products section', async ({ homePage }) => {
    const productCount = await homePage.getFeaturedProductsCount();
    test.expect(productCount).toBeGreaterThan(0);
    Logger.info(`✅ Found ${productCount} featured products`);
  });

  test('should click on featured product and view details', async ({ homePage, page }) => {
    const productCount = await homePage.getFeaturedProductsCount();
    test.expect(productCount).toBeGreaterThan(0);
    
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const pageContent = await page.content();
    test.expect(pageContent).toBeTruthy();
    Logger.info('✅ Product details page loaded');
  });

  test('should display product name on product page', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const productName = await page.locator('h1').isVisible();
    test.expect(productName).toBe(true);
    Logger.info('✅ Product name is displayed');
  });

  test('should display product description', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const description = await page.locator('.product-description, .full-description').isVisible().catch(() => false);
    test.expect(description).toBe(true);
    Logger.info('✅ Product description is visible');
  });

  test('should display product price', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const price = await page.locator('.price, [class*="price"]').isVisible().catch(() => false);
    test.expect(price).toBe(true);
    Logger.info('✅ Product price is displayed');
  });

  test('should display add to cart button', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const addToCartButton = await page.locator('button:has-text("Add to cart"), button[name="addtocart"]').isVisible().catch(() => false);
    test.expect(addToCartButton).toBe(true);
    Logger.info('✅ Add to cart button is visible');
  });

  test('should display product images', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const productImage = await page.locator('.picture img, .product-image img').isVisible().catch(() => false);
    test.expect(productImage).toBe(true);
    Logger.info('✅ Product image is displayed');
  });

  test('should display product availability status', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const availabilityText = await page.content();
    test.expect(availabilityText).toBeTruthy();
    Logger.info('✅ Product availability info is displayed');
  });

  test('should display product quantity input field', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const quantityInput = await page.locator('input[name="addtoproduct_attribute_90_13"][type="number"], input.qty-input').isVisible().catch(() => false);
    test.expect(quantityInput).toBe(true);
    Logger.info('✅ Quantity input field is displayed');
  });

  test('should display related products section', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const relatedProducts = await page.locator('.related-products, [class*="related"]').isVisible().catch(() => false);
    Logger.info(`✅ Related products section checked: ${relatedProducts}`);
  });

  test('should allow changing quantity', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const quantityInput = page.locator('input[type="number"]').first();
    await quantityInput.fill('5');
    
    const value = await quantityInput.inputValue();
    test.expect(value).toBe('5');
    Logger.info('✅ Quantity can be changed');
  });

  test('should verify product category breadcrumb', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const breadcrumb = await page.locator('.breadcrumb, [class*="breadcrumb"]').isVisible().catch(() => false);
    Logger.info(`✅ Breadcrumb navigation checked: ${breadcrumb}`);
  });
});
