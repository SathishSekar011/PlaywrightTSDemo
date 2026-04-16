import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class RegisterPage extends BasePage {
  // Page elements
  private readonly firstNameInput = '#FirstName';
  private readonly lastNameInput = '#LastName';
  private readonly emailInput = '#Email';
  private readonly passwordInput = '#Password';
  private readonly confirmPasswordInput = '#ConfirmPassword';
  private readonly registerButton = 'button:has-text("Register")';
  private readonly newsLetterCheckbox = '#Newsletter';
  private readonly validationErrors = '.validation-error-list, [class*="error"]';
  private readonly pageTitle = 'h1, .page-title';

  constructor(page: Page) {
    super(page, 'https://demo.nopcommerce.com/register');
  }

  /**
   * Fill registration form
   */
  async fillRegistrationForm(firstName: string, lastName: string, email: string, password: string, confirmPassword: string): Promise<void> {
    Logger.info(`Filling registration form for: ${email}`);
    await this.typeText(this.firstNameInput, firstName);
    await this.typeText(this.lastNameInput, lastName);
    await this.typeText(this.emailInput, email);
    await this.typeText(this.passwordInput, password);
    await this.typeText(this.confirmPasswordInput, confirmPassword);
  }

  /**
   * Fill first name
   */
  async fillFirstName(firstName: string): Promise<void> {
    Logger.debug(`Filling first name: ${firstName}`);
    await this.typeText(this.firstNameInput, firstName);
  }

  /**
   * Fill last name
   */
  async fillLastName(lastName: string): Promise<void> {
    Logger.debug(`Filling last name: ${lastName}`);
    await this.typeText(this.lastNameInput, lastName);
  }

  /**
   * Fill email
   */
  async fillEmail(email: string): Promise<void> {
    Logger.debug(`Filling email: ${email}`);
    await this.typeText(this.emailInput, email);
  }

  /**
   * Fill password
   */
  async fillPassword(password: string): Promise<void> {
    Logger.debug('Filling password');
    await this.typeText(this.passwordInput, password);
  }

  /**
   * Fill confirm password
   */
  async fillConfirmPassword(confirmPassword: string): Promise<void> {
    Logger.debug('Filling confirm password');
    await this.typeText(this.confirmPasswordInput, confirmPassword);
  }

  /**
   * Click register button
   */
  async clickRegisterButton(): Promise<void> {
    Logger.info('Clicking register button');
    await this.clickElement(this.registerButton);
  }

  /**
   * Subscribe to newsletter
   */
  async subscribeToNewsletter(): Promise<void> {
    Logger.info('Subscribing to newsletter');
    await this.page.check(this.newsLetterCheckbox);
  }

  /**
   * Check if newsletter checkbox is visible
   */
  async isNewsletterCheckboxVisible(): Promise<boolean> {
    return await this.isElementVisible(this.newsLetterCheckbox);
  }

  /**
   * Check if validation errors are visible
   */
  async areValidationErrorsVisible(): Promise<boolean> {
    return await this.isElementVisible(this.validationErrors);
  }

  /**
   * Get validation error messages
   */
  async getValidationErrors(): Promise<string[]> {
    const errors = await this.page.locator(this.validationErrors).allTextContents();
    return errors.map(error => error.trim()).filter(error => error.length > 0);
  }

  /**
   * Check if first name field is visible
   */
  async isFirstNameFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.firstNameInput);
  }

  /**
   * Check if last name field is visible
   */
  async isLastNameFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.lastNameInput);
  }

  /**
   * Check if email field is visible
   */
  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  /**
   * Check if password field is visible
   */
  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  /**
   * Check if confirm password field is visible
   */
  async isConfirmPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.confirmPasswordInput);
  }

  /**
   * Check if register button is visible
   */
  async isRegisterButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.registerButton);
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string | null> {
    return await this.page.locator(this.pageTitle).textContent();
  }

  /**
   * Verify all required fields are visible
   */
  async areAllFieldsVisible(): Promise<boolean> {
    const fields = await Promise.all([
      this.isFirstNameFieldVisible(),
      this.isLastNameFieldVisible(),
      this.isEmailFieldVisible(),
      this.isPasswordFieldVisible(),
      this.isConfirmPasswordFieldVisible(),
      this.isRegisterButtonVisible()
    ]);
    return fields.every(field => field === true);
  }

  /**
   * Check if currently on register page
   */
  async isOnRegisterPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/register');
  }
}
