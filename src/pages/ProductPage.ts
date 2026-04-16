import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class ProductPage extends BasePage {
  // Page elements
  private readonly productName = '.product-name h1';
  private readonly productPrice = '.product-price span';
  private readonly addToCartButton = '#add-to-cart-button-1';
  private readonly addToWishlistButton = '.add-to-wishlist-button';
  private readonly quantityInput = '#product_enteredQuantity_1';
  private readonly productImages = '.product-images img';
  private readonly productDescription = '.product-description';
  private readonly productSpecification = '.product-specification';
  private readonly reviewsTab = '#reviews-tab';
  private readonly writeReviewButton = '.write-review-button';
  private readonly ratingStars = '.rating-stars input';
  private readonly reviewTitle = '#AddProductReview_Title';
  private readonly reviewText = '#AddProductReview_ReviewText';
  private readonly submitReviewButton = '.submit-review-button';
  private readonly backToProductList = '.back-to-product-list';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Get product name
   */
  async getProductName(): Promise<string> {
    const name = await this.getText(this.productName);
    Logger.debug(`Product name: ${name}`);
    return name;
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    const price = await this.getText(this.productPrice);
    Logger.debug(`Product price: ${price}`);
    return price;
  }

  /**
   * Add product to cart
   * @param quantity - Quantity to add (default: 1)
   */
  async addToCart(quantity: number = 1): Promise<void> {
    Logger.info(`Adding ${quantity} items to cart`);
    if (quantity > 1) {
      await this.page.fill(this.quantityInput, quantity.toString());
    }
    await this.clickElement(this.addToCartButton);
  }

  /**
   * Add product to wishlist
   */
  async addToWishlist(): Promise<void> {
    Logger.info('Adding product to wishlist');
    await this.clickElement(this.addToWishlistButton);
  }

  /**
   * Set product quantity
   * @param quantity - Quantity to set
   */
  async setQuantity(quantity: number): Promise<void> {
    Logger.debug(`Setting quantity to: ${quantity}`);
    await this.page.fill(this.quantityInput, quantity.toString());
  }

  /**
   * Get current quantity
   */
  async getQuantity(): Promise<number> {
    const quantity = await this.page.inputValue(this.quantityInput);
    return parseInt(quantity, 10) || 1;
  }

  /**
   * Check if add to cart button is enabled
   */
  async isAddToCartEnabled(): Promise<boolean> {
    const isEnabled = await this.page.isEnabled(this.addToCartButton);
    Logger.debug(`Add to cart button enabled: ${isEnabled}`);
    return isEnabled;
  }

  /**
   * Get product description
   */
  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  /**
   * Click on reviews tab
   */
  async clickReviewsTab(): Promise<void> {
    Logger.info('Clicking reviews tab');
    await this.clickElement(this.reviewsTab);
  }

  /**
   * Write a product review
   * @param title - Review title
   * @param text - Review text
   * @param rating - Rating (1-5)
   */
  async writeReview(title: string, text: string, rating: number = 5): Promise<void> {
    Logger.info(`Writing review with rating: ${rating}`);
    await this.clickElement(this.writeReviewButton);

    // Select rating
    await this.page.locator(this.ratingStars).nth(rating - 1).check();

    // Fill review details
    await this.typeText(this.reviewTitle, title);
    await this.typeText(this.reviewText, text);

    // Submit review
    await this.clickElement(this.submitReviewButton);
  }

  /**
   * Go back to product list
   */
  async goBackToProductList(): Promise<void> {
    Logger.info('Going back to product list');
    await this.clickElement(this.backToProductList);
  }

  /**
   * Check if product is in stock
   */
  async isInStock(): Promise<boolean> {
    // This might vary based on the actual site structure
    // Looking for common "out of stock" indicators
    const outOfStockText = await this.page.locator('text=/out of stock/i').count();
    return outOfStockText === 0;
  }

  /**
   * Get product images count
   */
  async getProductImagesCount(): Promise<number> {
    const count = await this.page.locator(this.productImages).count();
    Logger.debug(`Product has ${count} images`);
    return count;
  }

  /**
   * Modify product quantity
   * @param quantity - New quantity to set
   */
  async modifyQuantity(quantity: number): Promise<void> {
    Logger.info(`Modifying quantity to: ${quantity}`);
    await this.setQuantity(quantity);
  }

  /**
   * Click add to cart button
   */
  async clickAddToCartButton(): Promise<void> {
    Logger.info('Clicking add to cart button');
    await this.clickElement(this.addToCartButton);
  }

  /**
   * Check if add to cart button is visible
   */
  async isAddToCartButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.addToCartButton);
  }

  /**
   * Check if wishlist button is visible
   */
  async isAddToWishlistButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.addToWishlistButton);
  }

  /**
   * Check if quantity input is visible
   */
  async isQuantityInputVisible(): Promise<boolean> {
    return await this.isElementVisible(this.quantityInput);
  }

  /**
   * Get product title/name as text
   */
  async getProductTitle(): Promise<string | null> {
    return await this.page.locator(this.productName).textContent();
  }

  /**
   * Check if product description is visible
   */
  async isProductDescriptionVisible(): Promise<boolean> {
    return await this.isElementVisible(this.productDescription);
  }

  /**
   * Check if product specification is visible
   */
  async isProductSpecificationVisible(): Promise<boolean> {
    return await this.isElementVisible(this.productSpecification);
  }

  /**
   * Get price text content
   */
  async getPriceText(): Promise<string | null> {
    return await this.page.locator(this.productPrice).textContent();
  }
}