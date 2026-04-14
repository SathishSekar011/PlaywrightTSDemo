import { Page } from '@playwright/test';
import { BaseTest } from '../base/BaseTest';
import { Logger } from '../utils/Logger';

export abstract class BasePage extends BaseTest {
  protected url: string;

  constructor(page: Page, url: string = '') {
    super(page);
    this.url = url;
  }

  /**
   * Navigate to the page
   */
  async navigate(): Promise<void> {
    if (this.url) {
      Logger.info(`Navigating to: ${this.url}`);
      await this.navigateTo(this.url);
    }
  }

  /**
   * Get the page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    Logger.debug('Page loaded completely');
  }

  /**
   * Check if page is loaded by verifying a specific element
   * @param selector - Element selector to verify
   */
  async isPageLoaded(selector?: string): Promise<boolean> {
    try {
      if (selector) {
        await this.waitForElement(selector, 10000);
        return true;
      }
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Scroll to element
   * @param selector - Element selector
   */
  async scrollToElement(selector: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Take screenshot of current page
   * @param name - Screenshot name
   */
  async takePageScreenshot(name: string): Promise<void> {
    await this.takeScreenshot(name);
  }
}