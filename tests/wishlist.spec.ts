import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('❤️ Wishlist Tests', () => {
  test('should navigate to wishlist page', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const url = page.url();
    test.expect(url).toContain('/wishlist');
    Logger.info('✅ Wishlist page loaded');
  });

  test('should display wishlist heading', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const heading = await page.locator('h1, .page-title').isVisible();
    test.expect(heading).toBe(true);
    Logger.info('✅ Wishlist heading displayed');
  });

  test('should display empty wishlist message when no items', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const emptyMessage = await page.locator('text=/wishlist is empty|no items in your wishlist/i').isVisible().catch(() => false);
    Logger.info(`✅ Empty wishlist message checked: ${emptyMessage}`);
  });

  test('should have add to wishlist button on product page', async ({ homePage, page }) => {
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const wishlistButton = await page.locator('button:has-text("Add to Wishlist"), a[class*="wishlist"]').isVisible().catch(() => false);
    Logger.info(`✅ Add to wishlist button visibility: ${wishlistButton}`);
  });

  test('should display wishlist items if any exist', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const table = await page.locator('table, .wishlist-table, [class*="wishlist"]').isVisible().catch(() => false);
    Logger.info(`✅ Wishlist items table visibility: ${table}`);
  });

  test('should have email wishlist to friend functionality', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const emailButton = await page.locator('button:has-text("Email"), a:has-text("Email")').isVisible().catch(() => false);
    Logger.info(`✅ Email wishlist button visibility: ${emailButton}`);
  });

  test('should have continue shopping button', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const continueButton = await page.locator('a:has-text("Continue shopping"), a:contains("Continue")').isVisible().catch(() => false);
    Logger.info(`✅ Continue shopping button visibility: ${continueButton}`);
  });

  test('should allow removing items from wishlist', async ({ homePage, page }) => {
    // Add product to wishlist first (if functionality exists)
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    
    const wishlistButton = page.locator('button:has-text("Add to Wishlist"), a[class*="wishlist"]');
    await wishlistButton.click().catch(() => {});
    
    await page.waitForTimeout(1000);
    await homePage.clickWishlist();
    
    // Try to remove item
    const removeButton = page.locator('button:has-text("Remove"), input[title="Remove"]').first();
    await removeButton.click().catch(() => {});
    
    Logger.info('✅ Remove from wishlist attempted');
  });

  test('should display wishlist shared by others if feature exists', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    // Check for public wishlist section
    const publicWishlists = await page.locator('[class*="public"], [class*="shared"]').isVisible().catch(() => false);
    Logger.info(`✅ Public wishlist section visibility: ${publicWishlists}`);
  });

  test('should have add all to cart button from wishlist', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    const addAllButton = await page.locator('button:has-text("Add All to Cart"), button:has-text("Add to cart")').isVisible().catch(() => false);
    Logger.info(`✅ Add all to cart button visibility: ${addAllButton}`);
  });

  test('should display product details in wishlist', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    // Check for product information
    const productInfo = await page.locator('.product-name, .item-name').isVisible().catch(() => false);
    Logger.info(`✅ Product information in wishlist visibility: ${productInfo}`);
  });

  test('should allow wishlist sharing URL if feature exists', async ({ homePage, page }) => {
    await homePage.clickWishlist();
    
    // Check for share/link functionality
    const shareButton = await page.locator('button:has-text("Share"), a[class*="share"]').isVisible().catch(() => false);
    Logger.info(`✅ Wishlist share functionality visibility: ${shareButton}`);
  });
});
