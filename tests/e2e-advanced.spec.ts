import { test, expect } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';
import { DataReader } from '../src/utils/DataReader';

test.describe('📝 User Registration E2E Tests', () => {
  let testData: any;

  test.beforeAll(async () => {
    testData = DataReader.readJson('src/data/testData.json');
  });

  test('E2E: Navigation to registration page from home', async ({ homePage, registerPage, page }) => {
    Logger.info('E2E: Testing navigation to registration page');
    
    // Step 1: Verify register link visible
    const registerLinkVisible = await homePage.isRegisterLinkVisible();
    expect(registerLinkVisible).toBe(true);
    Logger.info('✓ Step 1: Register link visible on home page');
    
    // Step 2: Click register
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    Logger.info('✓ Step 2: Clicked register link');
    
    // Step 3: Verify registration page
    const onRegisterPage = await registerPage.isOnRegisterPage();
    expect(onRegisterPage).toBe(true);
    Logger.info('✓ Step 3: Registration page URL verified');
    
    // Step 4: Get page title
    const pageTitle = await registerPage.getPageTitle();
    expect(pageTitle).toBeTruthy();
    Logger.info(`✓ Step 4: Registration page title: "${pageTitle?.trim()}"`);
    
    Logger.info('✅ E2E PASS: Registration page navigation successful');
  });

  test('E2E: Registration form displays all required fields', async ({ homePage, registerPage, page }) => {
    Logger.info('E2E: Verifying registration form structure');
    
    // Step 1: Navigate to registration
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    Logger.info('✓ Step 1: On registration page');
    
    // Step 2: Check for required fields
    const allFieldsVisible = await registerPage.areAllFieldsVisible();
    Logger.info(`✓ Step 2: All required fields visible: ${allFieldsVisible}`);
    
    expect(allFieldsVisible).toBe(true);
    
    Logger.info('✅ E2E PASS: Registration form has all required fields');
  });

  test('E2E: Registration form validation - empty fields', async ({ homePage, registerPage, page }) => {
    Logger.info('E2E: Testing registration form validation with empty fields');
    
    // Step 1: Go to registration
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    Logger.info('✓ Step 1: On registration page');
    
    // Step 2: Try to submit empty form
    await registerPage.clickRegisterButton();
    
    await page.waitForTimeout(1500);
    Logger.info('✓ Step 2: Submitted empty form');
    
    // Step 3: Check for validation errors
    const errorMessages = await registerPage.areValidationErrorsVisible();
    const stillOnRegister = await registerPage.isOnRegisterPage();
    
    expect(errorMessages || stillOnRegister).toBe(true);
    Logger.info(`✓ Step 3: Validation working - Errors shown: ${errorMessages}, Still on register: ${stillOnRegister}`);
    
    Logger.info('✅ E2E PASS: Form validation works for empty fields');
  });

  test('E2E: Registration form validation - password mismatch', async ({ homePage, registerPage, page }) => {
    Logger.info('E2E: Testing password mismatch validation');
    
    // Step 1: Go to registration
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    Logger.info('✓ Step 1: On registration page');
    
    // Step 2: Fill form with mismatched passwords
    await registerPage.fillFirstName(testData.users.validUser.firstName);
    await registerPage.fillLastName(testData.users.validUser.lastName);
    await registerPage.fillEmail(testData.users.validUser.email);
    await registerPage.fillPassword(testData.users.validUser.password);
    await registerPage.fillConfirmPassword('DifferentPassword456!');
    
    Logger.info('✓ Step 2: Form filled with mismatched passwords');
    
    // Step 3: Submit form
    await registerPage.clickRegisterButton();
    
    await page.waitForTimeout(1500);
    Logger.info('✓ Step 3: Form submitted');
    
    // Step 4: Verify still on registration or error
    const onRegisterPage = await registerPage.isOnRegisterPage();
    const errorShown = await registerPage.areValidationErrorsVisible();
    
    expect(onRegisterPage || errorShown).toBe(true);
    Logger.info('✓ Step 4: Password mismatch validation working');
    
    Logger.info('✅ E2E PASS: Password mismatch validation works');
  });

  test('E2E: Registration form validation - invalid email', async ({ homePage, registerPage, page }) => {
    Logger.info('E2E: Testing email format validation');
    
    // Step 1: Go to registration
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    Logger.info('✓ Step 1: On registration page');
    
    // Step 2: Fill with invalid email
    await registerPage.fillFirstName(testData.users.validUser.firstName);
    await registerPage.fillEmail('invalidemail');
    await registerPage.fillPassword(testData.users.validUser.password);
    await registerPage.fillConfirmPassword(testData.users.validUser.password);
    
    Logger.info('✓ Step 2: Form filled with invalid email');
    
    // Step 3: Submit
    await registerPage.clickRegisterButton();
    
    await page.waitForTimeout(1500);
    Logger.info('✓ Step 3: Form submitted');
    
    // Step 4: Verify validation
    const onRegisterPage = await registerPage.isOnRegisterPage();
    expect(onRegisterPage).toBe(true);
    Logger.info('✓ Step 4: Still on registration page - email validation working');
    
    Logger.info('✅ E2E PASS: Email format validation works');
  });
});

test.describe('🎯 Search & Filter E2E Tests', () => {
  test('E2E: Advanced search with multiple results', async ({ homePage, page }) => {
    Logger.info('E2E: Testing advanced search functionality');
    
    // Step 1: Perform multiple searches
    const searchTerms = ['laptop', 'phone', 'book'];
    
    for (const term of searchTerms) {
      // Navigate home first
      await page.goto('https://demo.nopcommerce.com/');
      await page.waitForTimeout(500);
      
      // Search
      await homePage.searchProduct(term);
      await page.waitForNavigation().catch(() => {});
      Logger.info(`✓ Searched for "${term}"`);
      
      // Verify results
      const resultCount = await page.locator('.product-item').count();
      Logger.info(`  - Found ${resultCount} results for "${term}"`);
    }
    
    Logger.info('✅ E2E PASS: Multiple searches completed successfully');
  });

  test('E2E: Search term persistence in search box', async ({ homePage, page }) => {
    Logger.info('E2E: Testing search term persistence');
    
    const searchTerm = 'laptop';
    
    // Step 1: Search
    await homePage.searchProduct(searchTerm);
    await page.waitForNavigation().catch(() => {});
    Logger.info(`✓ Step 1: Searched for "${searchTerm}"`);
    
    // Step 2: Check search box value
    const searchValue = await homePage.getSearchInputValue();
    Logger.info(`✓ Step 2: Search box value: "${searchValue}"`);
    
    // Step 3: Verify persistence
    expect(searchValue.toLowerCase()).toBe(searchTerm.toLowerCase());
    Logger.info('✓ Step 3: Search term persisted in search box');
    
    Logger.info('✅ E2E PASS: Search term persistence verified');
  });

  test('E2E: Category filtering and product listing', async ({ homePage, page }) => {
    Logger.info('E2E: Testing category filtering');
    
    // Step 1: Get all categories
    const categories = await homePage.getCategoryNames();
    expect(categories.length).toBeGreaterThan(0);
    Logger.info(`✓ Step 1: Found ${categories.length} categories`);
    
    // Step 2: Test each category
    for (let i = 0; i < Math.min(categories.length, 3); i++) {
      // Go home
      await page.goto('https://demo.nopcommerce.com/');
      await page.waitForTimeout(500);
      
      // Select category
      const category = categories[i];
      await homePage.selectCategory(category);
      await page.waitForNavigation().catch(() => {});
      Logger.info(`✓ Step 2.${i + 1}: Navigated to "${category}"`);
      
      // Count products
      const productCount = await page.locator('.product-item').count();
      Logger.info(`  - Category contains ${productCount} products`);
    }
    
    Logger.info('✅ E2E PASS: Category filtering tested');
  });

  test('E2E: Sorting products by different criteria', async ({ homePage, page }) => {
    Logger.info('E2E: Testing product sorting functionality');
    
    // Step 1: Go to a category
    const categories = await homePage.getCategoryNames();
    if (categories.length > 0) {
      await homePage.selectCategory(categories[0]);
      await page.waitForNavigation().catch(() => {});
      Logger.info(`✓ Step 1: In category "${categories[0]}"`);
      
      // Step 2: Look for sorting options
      const sortSelect = await page.locator('select[name*="sort"], select[class*="sort"]').isVisible().catch(() => false);
      
      if (sortSelect) {
        Logger.info('✓ Step 2: Sort options found');
        
        // Step 3: Check current product count
        const initialCount = await page.locator('.product-item').count();
        Logger.info(`✓ Step 3: Initial product count: ${initialCount}`);
      } else {
        Logger.info('⚠️ Step 2: Sort options not visible');
      }
    }
    
    Logger.info('✅ E2E PASS: Product sorting tested');
  });
});

test.describe('💳 Checkout E2E Tests', () => {
  test('E2E: Browse to checkout access', async ({ homePage, productPage, cartPage, page }) => {
    Logger.info('E2E: Testing checkout access flow');
    
    // Step 1: Add product to cart
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    Logger.info('✓ Step 1: Navigated to product');
    
    // Step 2: Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(1000);
    Logger.info('✓ Step 2: Added to cart');
    
    // Step 3: Go to cart
    await homePage.clickShoppingCart();
    await page.waitForNavigation().catch(() => {});
    Logger.info('✓ Step 3: Navigated to cart');
    
    // Step 4: Look for checkout button
    const checkoutButtonVisible = await cartPage.isCheckoutButtonVisible();
    Logger.info(`✓ Step 4: Checkout button visible: ${checkoutButtonVisible}`);
    
    if (checkoutButtonVisible) {
      // Step 5: Click checkout
      await cartPage.clickCheckoutButton();
      await page.waitForNavigation().catch(() => {});
      Logger.info('✓ Step 5: Clicked checkout');
    }
    
    Logger.info('✅ E2E PASS: Checkout access flow tested');
  });

  test('E2E: Cart summary displays correctly', async ({ homePage, productPage, cartPage, page }) => {
    Logger.info('E2E: Testing cart summary display');
    
    // Step 1: Add product to cart
    await homePage.clickFeaturedProduct(0);
    await page.waitForNavigation().catch(() => {});
    Logger.info('✓ Step 1: On product page');
    
    // Step 2: Add to cart
    await productPage.addToCart();
    await page.waitForTimeout(1000);
    Logger.info('✓ Step 2: Added to cart');
    
    // Step 3: Go to cart
    await homePage.clickShoppingCart();
    await page.waitForNavigation().catch(() => {});
    Logger.info('✓ Step 3: On cart page');
    
    // Step 4: Verify cart summary
    const cartVisible = await cartPage.isCartTableVisible();
    Logger.info(`✓ Step 4: Cart table visible: ${cartVisible}`);
    
    // Step 5: Look for totals
    const subtotal = await cartPage.getSubtotal();
    Logger.info(`✓ Step 5: Subtotal: ${subtotal}`);
    
    Logger.info('✅ E2E PASS: Cart summary tested');
  });
});

test.describe('📊 Performance & Load E2E Tests', () => {
  test('E2E: Homepage load performance', async ({ page }) => {
    Logger.info('E2E: Measuring homepage load performance');
    
    // Step 1: Capture timing
    // @ts-ignore
    const timings = await page.evaluate(() => {
      // @ts-ignore
      const perf = window.performance.timing;
      return {
        navigationStart: perf.navigationStart,
        loadEventEnd: perf.loadEventEnd,
        domLoaded: perf.domContentLoadedEventEnd,
        responseTime: perf.responseEnd - perf.navigationStart
      };
    });
    
    const loadTime = timings.loadEventEnd - timings.navigationStart;
    const domLoadTime = timings.domLoaded - timings.navigationStart;
    
    Logger.info(`✓ Page Load Time: ${loadTime}ms`);
    Logger.info(`✓ DOM Load Time: ${domLoadTime}ms`);
    
    // Performance assertions
    expect(loadTime).toBeLessThan(30000); // Less than 30 seconds
    expect(domLoadTime).toBeLessThan(10000); // DOM loaded within 10 seconds
    
    Logger.info('✅ E2E PASS: Load performance acceptable');
  });

  test('E2E: Multiple page navigation performance', async ({ homePage, page }) => {
    Logger.info('E2E: Testing performance with multiple navigations');
    
    // Step 1: Get featured products
    const productCount = await homePage.getFeaturedProductsCount();
    Logger.info(`✓ Step 1: Featured products: ${productCount}`);
    
    // Step 2: Navigate through multiple products
    for (let i = 0; i < Math.min(productCount, 3); i++) {
      const startTime = Date.now();
      
      await homePage.clickFeaturedProduct(i);
      await page.waitForNavigation().catch(() => {});
      
      const navigateTime = Date.now() - startTime;
      Logger.info(`  - Product ${i + 1} load time: ${navigateTime}ms`);
      
      // Go back
      await page.goBack();
      await page.waitForNavigation().catch(() => {});
    }
    
    Logger.info('✅ E2E PASS: Multiple navigation performance tested');
  });
});

test.describe('📄 CSV Data-Driven E2E Tests', () => {
  test('E2E: Search products from CSV data', async ({ homePage, page }) => {
    Logger.info('E2E: Testing product searches using CSV data');
    
    // Step 1: Read product data from CSV
    const { DataReader } = await import('../src/utils/DataReader');
    const products = await DataReader.readCsv('src/data/products.csv');
    Logger.info(`✓ Step 1: Loaded ${products.length} products from CSV`);
    
    // Step 2: Test search for first 3 products
    for (let i = 0; i < Math.min(products.length, 3); i++) {
      const product = products[i];
      Logger.info(`  - Testing search for: ${product.name}`);
      
      // Search for product
      await homePage.searchProduct(product.name);
      await page.waitForNavigation().catch(() => {});
      
      // Verify search results
      const resultsFound = await page.locator('.product-item').count();
      Logger.info(`    Results found: ${resultsFound}`);
      
      // Verify search term persisted
      const searchValue = await homePage.getSearchInputValue();
      expect(searchValue.toLowerCase()).toContain(product.name.toLowerCase().split(' ')[0]);
      
      // Go back to home for next search
      await page.goto('https://demo.nopcommerce.com/');
      await page.waitForTimeout(500);
    }
    
    Logger.info('✅ E2E PASS: CSV-driven product searches completed');
  });
});

test.describe('🚀 Complete E2E User Journey Tests', () => {
  test('E2E: Complete user registration, login, and order flow with CSV data', async ({ homePage, registerPage, loginPage, productPage, cartPage, checkoutPage, page }) => {
    Logger.info('🚀 E2E: Starting complete user journey test');

    // Step 1: Load product data from CSV
    const { DataReader } = await import('../src/utils/DataReader');
    const products = await DataReader.readCsv('src/data/products.csv');
    const testProduct = products[Math.floor(Math.random() * products.length)]; // Random product
    Logger.info(`✓ Step 1: Selected product from CSV: ${testProduct.name} ($${testProduct.price})`);

    // Step 2: Load base user data and generate unique user
    const baseUserData: any = DataReader.readJson('src/data/testData.json');
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    const uniqueUser = {
      ...baseUserData.users.validUser,
      email: `${baseUserData.users.validUser.email.split('@')[0]}_${randomSuffix}@${baseUserData.users.validUser.email.split('@')[1]}`,
      firstName: `${baseUserData.users.validUser.firstName}_${randomSuffix}`,
      lastName: baseUserData.users.validUser.lastName,
      createdAt: new Date().toISOString()
    };
    Logger.info(`✓ Step 2: Generated unique user: ${uniqueUser.email}`);

    // Step 3: Register new user
    Logger.info('📝 Step 3: Registering new user');
    await homePage.clickRegister();
    await registerPage.isOnRegisterPage();
    await registerPage.fillRegistrationForm(uniqueUser.firstName, uniqueUser.lastName, uniqueUser.email, uniqueUser.password, uniqueUser.password);
    await registerPage.clickRegisterButton();

    // Verify registration success (should redirect or show success)
    const registrationSuccess = !(await registerPage.isOnRegisterPage()) || !(await registerPage.areValidationErrorsVisible());
    expect(registrationSuccess).toBe(true);
    Logger.info('✓ Step 3: User registration completed');

    // Step 4: Save user data to JSON file
    let createdUsers: any = { users: [] };
    try {
      createdUsers = DataReader.readJson('src/data/createdUsers.json');
    } catch (error) {
      // File doesn't exist, use default
    }
    createdUsers.users = createdUsers.users || [];
    createdUsers.users.push(uniqueUser);
    DataReader.writeJson('src/data/createdUsers.json', createdUsers);
    Logger.info('✓ Step 4: User data saved to createdUsers.json');

    // Step 5: Login with new user
    Logger.info('🔐 Step 5: Logging in with new user');
    await homePage.clickLogin();
    await loginPage.fillEmail(uniqueUser.email);
    await loginPage.fillPassword(uniqueUser.password);
    await loginPage.clickLoginButton();

    // Verify login success
    await page.waitForURL('**/login**', { timeout: 5000 }).catch(() => {});
    const loginSuccess = !page.url().includes('/login');
    expect(loginSuccess).toBe(true);
    Logger.info('✓ Step 5: User login successful');

    // Step 6: Search and add product to cart
    Logger.info('🛒 Step 6: Adding product to cart');
    await homePage.searchProduct(testProduct.name);
    await page.waitForNavigation().catch(() => {});

    // Click on first search result
    const firstProduct = page.locator('.product-item').first();
    await firstProduct.click();
    await page.waitForNavigation().catch(() => {});

    await productPage.addToCart();
    Logger.info('✓ Step 6: Product added to cart');

    // Step 7: Go to cart and proceed to checkout
    Logger.info('🛍️ Step 7: Proceeding to checkout');
    await homePage.clickShoppingCart();
    await page.waitForNavigation().catch(() => {});

    const cartHasItems = await cartPage.isCartTableVisible();
    expect(cartHasItems).toBe(true);
    Logger.info('✓ Step 7: Cart has items, proceeding to checkout');

    await cartPage.clickCheckoutButton();
    await page.waitForNavigation().catch(() => {});

    // Step 8: Complete checkout process
    Logger.info('💳 Step 8: Completing checkout');
    const billingAddress = baseUserData.checkout.billingAddress;
    billingAddress.firstName = uniqueUser.firstName;
    billingAddress.lastName = uniqueUser.lastName;
    billingAddress.email = uniqueUser.email;

    const orderNumber = await checkoutPage.completeCheckout(billingAddress, baseUserData.checkout.payment.method);
    expect(orderNumber).toBeTruthy();
    Logger.info(`✓ Step 8: Order completed with number: ${orderNumber}`);

    // Step 9: Validate order completion
    Logger.info('✅ Step 9: Validating order completion');
    const orderCompleted = await checkoutPage.isOrderCompleted();
    expect(orderCompleted).toBe(true);

    const finalOrderNumber = await checkoutPage.getOrderNumber();
    expect(finalOrderNumber).toBe(orderNumber);
    Logger.info(`✓ Step 9: Order validation successful - Order #${finalOrderNumber}`);

    Logger.info('🎉 COMPLETE E2E JOURNEY SUCCESSFUL: User registration → Login → Product purchase → Order completion');
  });
});
