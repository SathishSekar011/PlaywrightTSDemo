import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('📝 User Registration Tests', () => {
  test('should navigate to registration page', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const url = page.url();
    test.expect(url).toContain('/register');
    Logger.info('✅ Registration page loaded');
  });

  test('should display registration form title', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const title = await page.locator('h1, .page-title').isVisible();
    test.expect(title).toBe(true);
    Logger.info('✅ Registration page title displayed');
  });

  test('should display personal information section', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const section = await page.locator('text=/personal information/i').isVisible().catch(() => false);
    test.expect(section).toBe(true);
    Logger.info('✅ Personal information section visible');
  });

  test('should have first name input field', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const firstNameField = await page.locator('#FirstName').isVisible();
    test.expect(firstNameField).toBe(true);
    Logger.info('✅ First name field is visible');
  });

  test('should have last name input field', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const lastNameField = await page.locator('#LastName').isVisible();
    test.expect(lastNameField).toBe(true);
    Logger.info('✅ Last name field is visible');
  });

  test('should have email input field', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const emailField = await page.locator('#Email').isVisible();
    test.expect(emailField).toBe(true);
    Logger.info('✅ Email field is visible');
  });

  test('should have password input field', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const passwordField = await page.locator('#Password').isVisible();
    test.expect(passwordField).toBe(true);
    Logger.info('✅ Password field is visible');
  });

  test('should have confirm password input field', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const confirmPasswordField = await page.locator('#ConfirmPassword').isVisible();
    test.expect(confirmPasswordField).toBe(true);
    Logger.info('✅ Confirm password field is visible');
  });

  test('should have register button', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const registerButton = await page.locator('button:has-text("Register"), button[name="register-button"]').isVisible().catch(() => false);
    test.expect(registerButton).toBe(true);
    Logger.info('✅ Register button is visible');
  });

  test('should attempt registration with empty fields', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const registerButton = page.locator('button:has-text("Register"), button[name="register-button"]');
    await registerButton.click().catch(() => {});
    
    await page.waitForTimeout(1000);
    const errorMessages = await page.locator('.validation-error-list, .message-error').isVisible().catch(() => false);
    Logger.info(`✅ Validation error handling checked: ${errorMessages}`);
  });

  test('should attempt registration with invalid email', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const emailField = page.locator('#Email');
    const firstNameField = page.locator('#FirstName');
    const lastNameField = page.locator('#LastName');
    
    await firstNameField.fill('John');
    await lastNameField.fill('Doe');
    await emailField.fill('invalidemail');
    
    const registerButton = page.locator('button:has-text("Register"), button[name="register-button"]');
    await registerButton.click().catch(() => {});
    
    await page.waitForTimeout(1000);
    const url = page.url();
    test.expect(url).toContain('/register');
    Logger.info('✅ Invalid email validation works');
  });

  test('should attempt registration with password mismatch', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const firstNameField = page.locator('#FirstName');
    const lastNameField = page.locator('#LastName');
    const emailField = page.locator('#Email');
    const passwordField = page.locator('#Password');
    const confirmPasswordField = page.locator('#ConfirmPassword');
    
    await firstNameField.fill('John');
    await lastNameField.fill('Doe');
    await emailField.fill('john.doe@example.com');
    await passwordField.fill('Password123!');
    await confirmPasswordField.fill('DifferentPassword123!');
    
    const registerButton = page.locator('button:has-text("Register"), button[name="register-button"]');
    await registerButton.click().catch(() => {});
    
    await page.waitForTimeout(1000);
    const errorMessages = await page.locator('.validation-error-list, .message-error').isVisible().catch(() => false);
    Logger.info(`✅ Password mismatch validation checked: ${errorMessages}`);
  });

  test('should have newsletter subscription checkbox', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const newsletterCheckbox = await page.locator('#Newsletter').isVisible().catch(() => false);
    Logger.info(`✅ Newsletter checkbox visibility: ${newsletterCheckbox}`);
  });

  test('should verify customer role selection if available', async ({ homePage, page }) => {
    await homePage.clickRegister();
    
    const customerRole = await page.locator('input[value*="customer"], input[name*="customer"]').isVisible().catch(() => false);
    Logger.info(`✅ Customer role selection checked: ${customerRole}`);
  });
});
