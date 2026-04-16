import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class CartPage extends BasePage {
  // Page elements
  private readonly cartItems = '.cart-item-row';
  private readonly productName = '.product-name';
  private readonly productPrice = '.product-price';
  private readonly quantityInput = '.qty-input';
  private readonly removeButton = '.remove-btn';
  private readonly updateCartButton = '.update-cart-button';
  private readonly checkoutButton = '.checkout-button';
  private readonly continueShoppingButton = '.continue-shopping-button';
  private readonly cartTotal = '.cart-total';
  private readonly discountCodeInput = '#discountcouponcode';
  private readonly applyDiscountButton = '.apply-discount-button';
  private readonly giftCardCodeInput = '#giftcardcouponcode';
  private readonly applyGiftCardButton = '.apply-gift-card-button';
  private readonly termsCheckbox = '#termsofservice';
  private readonly emptyCartMessage = '.no-data';

  constructor(page: Page) {
    super(page, 'https://demo.nopcommerce.com/cart');
  }

  /**
   * Get number of items in cart
   */
  async getCartItemsCount(): Promise<number> {
    const count = await this.page.locator(this.cartItems).count();
    Logger.debug(`Cart has ${count} items`);
    return count;
  }

  /**
   * Get product names in cart
   */
  async getProductNames(): Promise<string[]> {
    const names = await this.page.locator(this.productName).allTextContents();
    return names.map(name => name.trim());
  }

  /**
   * Update quantity of a specific item
   * @param itemIndex - Index of the item (0-based)
   * @param quantity - New quantity
   */
  async updateQuantity(itemIndex: number, quantity: number): Promise<void> {
    Logger.info(`Updating quantity of item ${itemIndex} to ${quantity}`);
    await this.page.locator(this.quantityInput).nth(itemIndex).fill(quantity.toString());
    await this.clickElement(this.updateCartButton);
  }

  /**
   * Remove item from cart
   * @param itemIndex - Index of the item to remove (0-based)
   */
  async removeItem(itemIndex: number): Promise<void> {
    Logger.info(`Removing item ${itemIndex} from cart`);
    await this.page.locator(this.removeButton).nth(itemIndex).click();
  }

  /**
   * Get total price of cart
   */
  async getCartTotal(): Promise<string> {
    const total = await this.getText(this.cartTotal);
    Logger.debug(`Cart total: ${total}`);
    return total;
  }

  /**
   * Apply discount code
   * @param code - Discount code
   */
  async applyDiscountCode(code: string): Promise<void> {
    Logger.info(`Applying discount code: ${code}`);
    await this.typeText(this.discountCodeInput, code);
    await this.clickElement(this.applyDiscountButton);
  }

  /**
   * Apply gift card code
   * @param code - Gift card code
   */
  async applyGiftCardCode(code: string): Promise<void> {
    Logger.info(`Applying gift card code: ${code}`);
    await this.typeText(this.giftCardCodeInput, code);
    await this.clickElement(this.applyGiftCardButton);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    Logger.info('Proceeding to checkout');
    // Check terms if required
    if (await this.isElementVisible(this.termsCheckbox)) {
      await this.page.check(this.termsCheckbox);
    }
    await this.clickElement(this.checkoutButton);
  }

  /**
   * Continue shopping
   */
  async continueShopping(): Promise<void> {
    Logger.info('Continuing shopping');
    await this.clickElement(this.continueShoppingButton);
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    return await this.isElementVisible(this.emptyCartMessage);
  }

  /**
   * Get quantity of specific item
   * @param itemIndex - Index of the item (0-based)
   */
  async getItemQuantity(itemIndex: number): Promise<number> {
    const quantity = await this.page.locator(this.quantityInput).nth(itemIndex).inputValue();
    return parseInt(quantity, 10) || 0;
  }

  /**
   * Get price of specific item
   * @param itemIndex - Index of the item (0-based)
   */
  async getItemPrice(itemIndex: number): Promise<string> {
    return await this.page.locator(this.productPrice).nth(itemIndex).textContent() || '';
  }

  /**
   * Clear entire cart
   */
  async clearCart(): Promise<void> {
    Logger.info('Clearing cart');
    const itemCount = await this.getCartItemsCount();
    for (let i = 0; i < itemCount; i++) {
      await this.removeItem(0); // Always remove first item since list shrinks
      await this.page.waitForTimeout(500); // Small delay between removals
    }
  }

  /**
   * Click checkout button
   */
  async clickCheckoutButton(): Promise<void> {
    Logger.info('Clicking checkout button');
    await this.clickElement(this.checkoutButton);
  }

  /**
   * Click continue shopping button
   */
  async clickContinueShoppingButton(): Promise<void> {
    Logger.info('Clicking continue shopping button');
    await this.clickElement(this.continueShoppingButton);
  }

  /**
   * Check if checkout button is visible
   */
  async isCheckoutButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.checkoutButton);
  }

  /**
   * Check if cart has items
   */
  async hasItems(): Promise<boolean> {
    const itemCount = await this.getCartItemsCount();
    return itemCount > 0;
  }

  /**
   * Get subtotal from cart
   */
  async getSubtotal(): Promise<string | null> {
    return await this.page.locator('text=/subtotal/i').first().textContent();
  }

  /**
   * Get shipping cost
   */
  async getShippingCost(): Promise<string | null> {
    return await this.page.locator('text=/shipping/i').first().textContent();
  }

  /**
   * Get tax amount
   */
  async getTaxAmount(): Promise<string | null> {
    return await this.page.locator('text=/tax/i').first().textContent();
  }

  /**
   * Check if cart table/items are visible
   */
  async isCartTableVisible(): Promise<boolean> {
    try {
      const visible = await this.page.locator('table, .cart-table').isVisible();
      return visible;
    } catch {
      return false;
    }
  }
}