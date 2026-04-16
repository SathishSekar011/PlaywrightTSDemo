import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('🔐 Login Tests', () => {
  test('should navigate to login page', async ({ homePage, loginPage }) => {
    await homePage.clickLogin();
    
    const url = loginPage.getCurrentUrl();
    test.expect(url).toContain('/login');
    Logger.info('✅ Navigated to login page');
  });

  test('should display login form fields', async ({ homePage, loginPage, page }) => {
    await homePage.clickLogin();
    
    const emailField = await page.locator('#Email').isVisible();
    const passwordField = await page.locator('#Password').isVisible();
    const loginButton = await page.locator('button[type="submit"]').isVisible();
    
    test.expect(emailField).toBe(true);
    test.expect(passwordField).toBe(true);
    test.expect(loginButton).toBe(true);
    Logger.info('✅ Login form fields are displayed');
  });

  test('should display remember me checkbox', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const rememberMeCheckbox = await page.locator('#RememberMe').isVisible();
    test.expect(rememberMeCheckbox).toBe(true);
    Logger.info('✅ Remember me checkbox is displayed');
  });

  test('should display forgot password link', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const forgotPasswordLink = await page.locator('a:has-text("Forgot password")').isVisible().catch(() => false);
    test.expect(forgotPasswordLink).toBe(true);
    Logger.info('✅ Forgot password link is displayed');
  });

  test('should attempt login with empty credentials', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const loginButton = page.locator('button[type="submit"]');
    await loginButton.click();
    
    await page.waitForTimeout(1000);
    const errorMessage = await page.locator('.message-error, .validation-error-list').isVisible().catch(() => false);
    test.expect(errorMessage).toBe(true);
    Logger.info('✅ Validation error displayed for empty credentials');
  });

  test('should attempt login with invalid email format', async ({ homePage, loginPage, page }) => {
    await homePage.clickLogin();
    
    const emailField = page.locator('#Email');
    const passwordField = page.locator('#Password');
    
    await emailField.fill('invalidemail');
    await passwordField.fill('password123');
    
    const loginButton = page.locator('button[type="submit"]');
    await loginButton.click();
    
    await page.waitForTimeout(1000);
    const url = page.url();
    test.expect(url).toContain('/login');
    Logger.info('✅ Invalid email format validation works');
  });

  test('should attempt login with valid email but invalid password', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const emailField = page.locator('#Email');
    const passwordField = page.locator('#Password');
    
    await emailField.fill('test@nopcommerce.com');
    await passwordField.fill('wrongpassword123');
    
    const loginButton = page.locator('button[type="submit"]');
    await loginButton.click();
    
    await page.waitForTimeout(2000);
    const url = page.url();
    test.expect(url).toContain('/login');
    Logger.info('✅ Login with invalid password failed as expected');
  });

  test('should show password field as password type initially', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const passwordField = page.locator('#Password');
    const fieldType = await passwordField.getAttribute('type');
    test.expect(fieldType).toBe('password');
    Logger.info('✅ Password field is masked by default');
  });

  test('should have login button enabled', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const loginButton = page.locator('button[type="submit"]');
    const isDisabled = await loginButton.isDisabled();
    test.expect(isDisabled).toBe(false);
    Logger.info('✅ Login button is enabled');
  });

  test('should verify login page title', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const pageTitle = await page.title();
    test.expect(pageTitle).toContain('nopCommerce');
    Logger.info('✅ Login page has correct title');
  });

  test('should verify "New Customer" registration section visible', async ({ homePage, page }) => {
    await homePage.clickLogin();
    
    const newCustomerSection = await page.locator('text=/register|new customer/i').isVisible().catch(() => false);
    test.expect(newCustomerSection).toBe(true);
    Logger.info('✅ New customer section is visible');
  });
});
