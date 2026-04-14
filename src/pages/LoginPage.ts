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
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    Logger.info('Clicking forgot password link');
    await this.clickElement(this.forgotPasswordLink);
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
}