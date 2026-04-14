import { test as baseTest } from '@playwright/test';
import { Page } from '@playwright/test';

export class BaseTest {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for element to be visible
   * @param selector - The selector to wait for
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout, state: 'visible' });
  }

  /**
   * Click on an element
   * @param selector - The selector to click
   */
  async clickElement(selector: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.click(selector);
  }

  /**
   * Type text into an input field
   * @param selector - The selector of the input field
   * @param text - The text to type
   */
  async typeText(selector: string, text: string): Promise<void> {
    await this.waitForElement(selector);
    await this.page.fill(selector, text);
  }

  /**
   * Get text from an element
   * @param selector - The selector to get text from
   * @returns The text content
   */
  async getText(selector: string): Promise<string> {
    await this.waitForElement(selector);
    return await this.page.textContent(selector) || '';
  }

  /**
   * Check if element is visible
   * @param selector - The selector to check
   * @returns True if visible, false otherwise
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      await this.page.waitForSelector(selector, { timeout: 5000, state: 'visible' });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Take a screenshot
   * @param name - The name of the screenshot file
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Get current page URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }
}

// Export the base test with custom fixtures
export const test = baseTest.extend<{
  baseTest: BaseTest;
}>({
  baseTest: async ({ page }, use) => {
    const baseTestInstance = new BaseTest(page);
    await use(baseTestInstance);
  },
});