import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class HomePage extends BasePage {
  // Page elements
  private readonly searchInput = '#small-searchterms';
  private readonly searchButton = '.search-box-button';
  private readonly logo = '.header-logo';
  private readonly registerLink = '.ico-register';
  private readonly loginLink = '.ico-login';
  private readonly shoppingCartLink = '.ico-cart';
  private readonly wishlistLink = '.ico-wishlist';
  private readonly categories = '.header-menu ul li';
  private readonly featuredProducts = '.product-item';

  constructor(page: Page) {
    super(page, 'https://demo.nopcommerce.com/');
  }

  /**
   * Search for a product
   * @param searchTerm - The term to search for
   */
  async searchProduct(searchTerm: string): Promise<void> {
    Logger.info(`Searching for product: ${searchTerm}`);
    await this.typeText(this.searchInput, searchTerm);
    await this.clickElement(this.searchButton);
  }

  /**
   * Click on register link
   */
  async clickRegister(): Promise<void> {
    Logger.info('Clicking register link');
    await this.clickElement(this.registerLink);
  }

  /**
   * Click on login link
   */
  async clickLogin(): Promise<void> {
    Logger.info('Clicking login link');
    await this.clickElement(this.loginLink);
  }

  /**
   * Click on shopping cart
   */
  async clickShoppingCart(): Promise<void> {
    Logger.info('Clicking shopping cart');
    await this.clickElement(this.shoppingCartLink);
  }

  /**
   * Click on wishlist
   */
  async clickWishlist(): Promise<void> {
    Logger.info('Clicking wishlist');
    await this.clickElement(this.wishlistLink);
  }

  /**
   * Select a category by name
   * @param categoryName - Name of the category
   */
  async selectCategory(categoryName: string): Promise<void> {
    Logger.info(`Selecting category: ${categoryName}`);
    await this.page.locator(this.categories).filter({ hasText: categoryName }).click();
  }

  /**
   * Get featured products count
   */
  async getFeaturedProductsCount(): Promise<number> {
    const products = await this.page.locator(this.featuredProducts).count();
    Logger.debug(`Found ${products} featured products`);
    return products;
  }

  /**
   * Click on a featured product by index
   * @param index - Product index (0-based)
   */
  async clickFeaturedProduct(index: number = 0): Promise<void> {
    Logger.info(`Clicking featured product at index: ${index}`);
    await this.page.locator(this.featuredProducts).nth(index).click();
  }

  /**
   * Check if logo is visible
   */
  async isLogoVisible(): Promise<boolean> {
    return await this.isElementVisible(this.logo);
  }

  /**
   * Get all category names
   */
  async getCategoryNames(): Promise<string[]> {
    const categories = await this.page.locator(this.categories).allTextContents();
    return categories.map(cat => cat.trim());
  }

  /**
   * Check if register link is visible
   */
  async isRegisterLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.registerLink);
  }

  /**
   * Check if login link is visible
   */
  async isLoginLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginLink);
  }

  /**
   * Check if shopping cart link is visible
   */
  async isShoppingCartLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.shoppingCartLink);
  }

  /**
   * Check if wishlist link is visible
   */
  async isWishlistLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.wishlistLink);
  }

  /**
   * Check if search input is visible
   */
  async isSearchInputVisible(): Promise<boolean> {
    return await this.isElementVisible(this.searchInput);
  }

  /**
   * Get search input value
   */
  async getSearchInputValue(): Promise<string> {
    return await this.page.locator(this.searchInput).inputValue();
  }

  /**
   * Clear search input
   */
  async clearSearchInput(): Promise<void> {
    await this.page.locator(this.searchInput).fill('');
  }

  /**
   * Get featured products count
   */
  async getProductsCount(): Promise<number> {
    return await this.getFeaturedProductsCount();
  }
}