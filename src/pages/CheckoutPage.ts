import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class CheckoutPage extends BasePage {
  // Page elements
  private readonly billingFirstName = '#BillingNewAddress_FirstName';
  private readonly billingLastName = '#BillingNewAddress_LastName';
  private readonly billingEmail = '#BillingNewAddress_Email';
  private readonly billingCompany = '#BillingNewAddress_Company';
  private readonly billingCountry = '#BillingNewAddress_CountryId';
  private readonly billingState = '#BillingNewAddress_StateProvinceId';
  private readonly billingCity = '#BillingNewAddress_City';
  private readonly billingAddress1 = '#BillingNewAddress_Address1';
  private readonly billingAddress2 = '#BillingNewAddress_Address2';
  private readonly billingZipCode = '#BillingNewAddress_ZipPostalCode';
  private readonly billingPhoneNumber = '#BillingNewAddress_PhoneNumber';
  private readonly billingContinueButton = '#billing-buttons-container .new-address-next-step-button';

  private readonly shippingSameAsBilling = '#ShipToSameAddress';
  private readonly shippingContinueButton = '#shipping-buttons-container .new-address-next-step-button';

  private readonly paymentMethod = 'input[name="paymentmethod"]';
  private readonly paymentContinueButton = '#payment-method-buttons-container .payment-method-next-step-button';

  private readonly paymentInfoContinueButton = '#payment-info-buttons-container .payment-info-next-step-button';

  private readonly confirmOrderButton = '.confirm-order-next-step-button';
  private readonly orderCompletedMessage = '.section.order-completed .title';
  private readonly orderNumber = '.order-number';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Fill billing address
   */
  async fillBillingAddress(address: any): Promise<void> {
    Logger.info('Filling billing address');
    await this.typeText(this.billingFirstName, address.firstName);
    await this.typeText(this.billingLastName, address.lastName);
    await this.typeText(this.billingEmail, address.email);
    if (address.company) await this.typeText(this.billingCompany, address.company);

    // Select country
    await this.page.selectOption(this.billingCountry, address.country || 'United States');

    // Wait for state dropdown to load
    await this.page.waitForTimeout(1000);
    if (address.state) await this.page.selectOption(this.billingState, address.state);

    await this.typeText(this.billingCity, address.city);
    await this.typeText(this.billingAddress1, address.address1);
    if (address.address2) await this.typeText(this.billingAddress2, address.address2);
    await this.typeText(this.billingZipCode, address.zipCode);
    await this.typeText(this.billingPhoneNumber, address.phoneNumber);
  }

  /**
   * Click billing continue button
   */
  async clickBillingContinue(): Promise<void> {
    Logger.info('Clicking billing continue');
    await this.clickElement(this.billingContinueButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Set shipping same as billing
   */
  async setShippingSameAsBilling(sameAsBilling: boolean = true): Promise<void> {
    Logger.info(`Setting shipping same as billing: ${sameAsBilling}`);
    if (sameAsBilling) {
      await this.page.check(this.shippingSameAsBilling);
    } else {
      await this.page.uncheck(this.shippingSameAsBilling);
    }
  }

  /**
   * Click shipping continue button
   */
  async clickShippingContinue(): Promise<void> {
    Logger.info('Clicking shipping continue');
    await this.clickElement(this.shippingContinueButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Select payment method
   */
  async selectPaymentMethod(method: string = 'Credit Card'): Promise<void> {
    Logger.info(`Selecting payment method: ${method}`);
    await this.page.check(`input[value="${method}"]`);
  }

  /**
   * Click payment method continue button
   */
  async clickPaymentMethodContinue(): Promise<void> {
    Logger.info('Clicking payment method continue');
    await this.clickElement(this.paymentContinueButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click payment info continue button
   */
  async clickPaymentInfoContinue(): Promise<void> {
    Logger.info('Clicking payment info continue');
    await this.clickElement(this.paymentInfoContinueButton);
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click confirm order button
   */
  async clickConfirmOrder(): Promise<void> {
    Logger.info('Clicking confirm order');
    await this.clickElement(this.confirmOrderButton);
    await this.page.waitForTimeout(2000);
  }

  /**
   * Check if order is completed
   */
  async isOrderCompleted(): Promise<boolean> {
    return await this.isElementVisible(this.orderCompletedMessage);
  }

  /**
   * Get order number
   */
  async getOrderNumber(): Promise<string> {
    const orderText = await this.getText(this.orderNumber);
    const match = orderText.match(/Order number: (\d+)/);
    return match ? match[1] : '';
  }

  /**
   * Complete full checkout process
   */
  async completeCheckout(billingAddress: any, paymentMethod: string = 'Credit Card'): Promise<string> {
    Logger.info('Starting complete checkout process');

    // Billing address
    await this.fillBillingAddress(billingAddress);
    await this.clickBillingContinue();

    // Shipping
    await this.setShippingSameAsBilling(true);
    await this.clickShippingContinue();

    // Payment method
    await this.selectPaymentMethod(paymentMethod);
    await this.clickPaymentMethodContinue();

    // Payment info (skip for now - would need card details)
    await this.clickPaymentInfoContinue();

    // Confirm order
    await this.clickConfirmOrder();

    // Get order number
    const orderNumber = await this.getOrderNumber();
    Logger.info(`Order completed with number: ${orderNumber}`);

    return orderNumber;
  }
}