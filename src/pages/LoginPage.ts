import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Logger } from '../utils/Logger';

export class LoginPage extends BasePage {
  // Page elements
  private readonly emailInput = '#Email';
  private readonly passwordInput = '#Password';
  private readonly loginButton = '.login-button';
  private readonly rememberMeCheckbox = '#RememberMe';
  private readonly forgotPasswordLink = '.forgot-password-link';
  private readonly registerLink = '.register-link';
  private readonly emailError = '#Email-error';
  private readonly loginError = '.message-error';

  constructor(page: Page) {
    super(page, 'https://demo.nopcommerce.com/login');
  }

  /**
   * Login with email and password
   * @param email - User email
   * @param password - User password
   */
  async login(email: string, password: string): Promise<void> {
    Logger.info(`Logging in with email: ${email}`);
    await this.typeText(this.emailInput, email);
    await this.typeText(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  /**
   * Login with remember me option
   * @param email - User email
   * @param password - User password
   * @param rememberMe - Whether to check remember me
   */
  async loginWithRememberMe(email: string, password: string, rememberMe: boolean = false): Promise<void> {
    Logger.info(`Logging in with email: ${email}, remember me: ${rememberMe}`);
    await this.typeText(this.emailInput, email);
    await this.typeText(this.passwordInput, password);

    if (rememberMe) {
      await this.page.check(this.rememberMeCheckbox);
    }

    await this.clickElement(this.loginButton);
  }

  /**
   * Fill email field
   */
  async fillEmail(email: string): Promise<void> {
    Logger.debug(`Filling email: ${email}`);
    await this.typeText(this.emailInput, email);
  }

  /**
   * Fill password field
   */
  async fillPassword(password: string): Promise<void> {
    Logger.debug('Filling password');
    await this.typeText(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    Logger.info('Clicking login button');
    await this.clickElement(this.loginButton);
  }

  /**
   * Click register link
   */
  async clickRegister(): Promise<void> {
    Logger.info('Clicking register link');
    await this.clickElement(this.registerLink);
  }

  /**
   * Check if login was successful
   */
  async isLoginSuccessful(): Promise<boolean> {
    try {
      // Check if we're redirected away from login page or if logout link appears
      await this.page.waitForURL('**/login**', { timeout: 5000 });
      return false;
    } catch {
      return true;
    }
  }

  /**
   * Get email validation error
   */
  async getEmailError(): Promise<string> {
    return await this.getText(this.emailError);
  }

  /**
   * Get login error message
   */
  async getLoginError(): Promise<string> {
    return await this.getText(this.loginError);
  }

  /**
   * Check if email error is visible
   */
  async isEmailErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailError);
  }

  /**
   * Check if login error is visible
   */
  async isLoginErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginError);
  }

  /**
   * Clear email field
   */
  async clearEmail(): Promise<void> {
    await this.page.fill(this.emailInput, '');
  }

  /**
   * Clear password field
   */
  async clearPassword(): Promise<void> {
    await this.page.fill(this.passwordInput, '');
  }

  /**
   * Click remember me checkbox
   */
  async clickRememberMe(): Promise<void> {
    Logger.info('Clicking remember me checkbox');
    await this.page.check(this.rememberMeCheckbox);
  }

  /**
   * Check if remember me checkbox is visible
   */
  async isRememberMeVisible(): Promise<boolean> {
    return await this.isElementVisible(this.rememberMeCheckbox);
  }

  /**
   * Check if forgot password link is visible
   */
  async isForgotPasswordVisible(): Promise<boolean> {
    return await this.isElementVisible(this.forgotPasswordLink);
  }

  /**
   * Check if register link is visible
   */
  async isRegisterLinkVisible(): Promise<boolean> {
    return await this.isElementVisible(this.registerLink);
  }

  /**
   * Check if email input field is visible
   */
  async isEmailFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput);
  }

  /**
   * Check if password input field is visible
   */
  async isPasswordFieldVisible(): Promise<boolean> {
    return await this.isElementVisible(this.passwordInput);
  }

  /**
   * Check if login button is visible
   */
  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isElementVisible(this.loginButton);
  }

  /**
   * Get password field type
   */
  async getPasswordFieldType(): Promise<string | null> {
    return await this.page.getAttribute(this.passwordInput, 'type');
  }

  /**
   * Check if login was successful (not on login page anymore)
   */
  async isLoginSuccessful(): Promise<boolean> {
    try {
      await this.page.waitForURL('**/login**', { timeout: 5000 });
      return false; // Still on login page
    } catch {
      // URL changed, login successful
      return !this.page.url().includes('/login');
    }
  }
}