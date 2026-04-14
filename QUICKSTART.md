# NopCommerce Playwright Automation Framework - Quick Start Guide

## Overview
This framework provides comprehensive automation testing for the NopCommerce demo site with:
- **🚀 Zero-Configuration Global Hooks** - Automatic setup/teardown across all tests
- **🏗️ Page Object Model (POM)** - Maintainable and reusable code
- **📊 Data-Driven Testing** - JSON and CSV data support
- **🌐 Cross-Browser Testing** - Chromium, Firefox, WebKit support
- **📸 Automatic Screenshots** - On failure with organized storage
- **📝 Comprehensive Logging** - Throughout test execution
- **⚙️ Environment Configuration** - Flexible environment management

---

## ⚡ Quick Start (3 Minutes)

### Step 1: Setup
```bash
npm install
npx playwright install
```

### Step 2: Run Tests
```bash
npm test
```

### Step 3: View Results
```bash
npm run report
```

**That's it!** The framework automatically handles everything - no configuration needed!

---

## 🎯 Zero-Configuration Global Hooks

The magic happens here - **everything is automatic**:

```typescript
import { test } from '../src/utils/TestConfig';

test.describe('My Tests', () => {
  // NO manual setup needed!

  test('should work automatically', async ({ homePage, loginPage, productPage, cartPage, testData }) => {
    // All fixtures ready automatically:
    // ✅ homePage: Navigated to home page
    // ✅ loginPage: Login page object
    // ✅ productPage: Product page object
    // ✅ cartPage: Cart page object
    // ✅ testData: JSON/CSV data loaded

    await homePage.searchProduct('laptop');
    const title = await homePage.getTitle();
    test.expect(title).toContain('nopCommerce');
  });
});
```

### What Happens Automatically:
- ✅ **Global Setup**: Test data loaded, logging configured
- ✅ **Suite Setup**: Configuration applied to all tests
- ✅ **Test Setup**: Page objects created, browser navigated
- ✅ **Test Cleanup**: Screenshots on failure, state cleared
- ✅ **Global Teardown**: Resources cleaned up

---

## Step 3: Update Test Data

### JSON Test Data (`src/data/testData.json`)
```json
{
  "users": {
    "validUser": {
      "email": "test@example.com",
      "password": "password123"
    }
  }
}
```

### CSV Test Data (`src/data/products.csv`)
```csv
name,price,category,description
Apple MacBook Pro,1999.99,Computers,Powerful laptop
```

---

## 🏃 Running Tests

### Quick Commands
```bash
npm test                    # Run all tests (automatic hooks)
npm run test:headed         # Run with browser visible
npm run test:debug          # Debug mode (step-by-step)
npm run test:ui             # Visual test runner
npm run report              # View test results
```

### Advanced Options
```bash
# Run specific test file
npx playwright test tests/example.spec.ts

# Run single test by name
npx playwright test --grep "should add product to cart"

# Run in specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Run with custom config
npx playwright test --config=playwright.config.ts --project=chromium
```

### Manual Testing
```bash
npm run manual              # Launch browser with full setup
```

**Manual testing includes:**
- ✅ Global setup (data loading, logging)
- ✅ Browser launch with proper config
- ✅ Auto-navigation to application
- ✅ Global teardown on close

---

## 📁 Project Structure

```
src/
├── base/
│   └── BaseTest.ts              # Common test methods
├── pages/
│   ├── BasePage.ts              # Page object base class
│   ├── HomePage.ts              # Home page object
│   ├── LoginPage.ts             # Login page object
│   ├── ProductPage.ts           # Product page object
│   └── CartPage.ts              # Cart page object
├── utils/
│   ├── Config.ts                # Configuration management
│   ├── DataReader.ts            # JSON/CSV data reader
│   ├── Logger.ts                # Logging utility
│   ├── GlobalHooks.ts           # Global hook definitions & fixtures
│   ├── TestConfig.ts            # Central config with auto-hooks
│   ├── GlobalSetup.ts           # Playwright global setup
│   ├── GlobalTeardown.ts        # Playwright global teardown
│   └── ManualTestLauncher.ts    # Manual browser launcher
└── data/
    ├── testData.json            # Test user data
    └── products.csv             # Product data

tests/
├── example.spec.ts              # Sample tests using auto-hooks
└── automatic-hooks-demo.spec.ts # Zero-config demo

config/                          # Configuration directory
screenshots/                     # Auto failure screenshots
playwright-report/               # Test execution reports
.env.defaults                    # Default environment vars
.env                             # Environment overrides
playwright.config.ts             # Playwright config with hooks
```

---

## ✍️ Writing Tests (Zero Configuration)

### Modern Approach (Automatic Hooks)
```typescript
import { test } from '../src/utils/TestConfig';

test.describe('E-commerce Tests', () => {
  // NO setup needed - everything is automatic!

  test('should complete purchase', async ({ homePage, productPage, cartPage, testData }) => {
    // All fixtures ready automatically
    await homePage.searchProduct(testData.products[0].name);
    await productPage.addToCart();
    await cartPage.checkout();

    const total = await cartPage.getTotal();
    test.expect(total).toBeGreaterThan(0);
  });

  test('should handle login', async ({ homePage, loginPage, testData }) => {
    await homePage.clickLogin();
    await loginPage.login(testData.users.validUser.email, testData.users.validUser.password);

    const loggedIn = await loginPage.isLoggedIn();
    test.expect(loggedIn).toBe(true);
  });
});
```

### Available Automatic Fixtures
```typescript
test('demo', async ({
  homePage,      // HomePage (auto-navigated to home)
  loginPage,     // LoginPage
  productPage,   // ProductPage
  cartPage,      // CartPage
  testData       // JSON/CSV data (auto-loaded)
}) => {
  // Everything ready to use!
});
```

### Test Data Access
```typescript
// JSON data
const user = testData.users.validUser;
const email = user.email;

// CSV data
const products = testData.products;
products.forEach(product => {
  console.log(product.name, product.price);
});
```

---

## 🏗️ Creating New Page Objects

### Step 1: Create Page Class
```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  // Page selectors
  private readonly myElement = '.my-element';
  private readonly myButton = '.my-button';

  constructor(page: Page) {
    super(page, 'https://demo.nopcommerce.com/mypage');
  }

  // Methods for interactions
  async clickMyButton(): Promise<void> {
    await this.clickElement(this.myButton);
  }

  async getMyText(): Promise<string> {
    return await this.getText(this.myElement);
  }
}
```

### Step 2: Add to Global Hooks
Update `src/utils/GlobalHooks.ts` to include your new page object:

```typescript
// Add to the fixture interface
export const test = baseTest.extend<{
  // ... existing fixtures
  myPage: MyPage;  // Add your new page
}>({
  // ... existing fixtures

  myPage: async ({ page }, use) => {  // Add fixture implementation
    const myPage = new MyPage(page);
    await use(myPage);
  },
});
```

### Step 3: Use in Tests
```typescript
test('my test', async ({ myPage }) => {
  // myPage is automatically available!
  test.expect(text).toContain('expected');
});
```

---

## Common Base Methods

All page objects inherit these methods from `BaseTest`:

```typescript
await navigateTo(url);              // Navigate to URL
await waitForElement(selector);     // Wait for element
await clickElement(selector);       // Click element
await typeText(selector, text);     // Type text
await getText(selector);            // Get element text
await isElementVisible(selector);   // Check visibility
await takeScreenshot(name);         // Take screenshot
await getCurrentUrl();              // Get current URL
```

---

## 📊 Data Management (Automatic)

### Accessing Test Data
Data is **automatically loaded** and available via the `testData` fixture:

```typescript
test('using test data', async ({ testData }) => {
  // JSON data - automatically loaded
  const user = testData.users.validUser;
  await loginPage.login(user.email, user.password);

  // CSV data - automatically loaded
  const products = testData.products;
  products.forEach(product => {
    console.log(`${product.name}: $${product.price}`);
  });
});
```

### JSON Test Data (`src/data/testData.json`)
```json
{
  "users": {
    "validUser": {
      "email": "test@example.com",
      "password": "password123"
    },
    "adminUser": {
      "email": "admin@example.com",
      "password": "admin123"
    }
  },
  "config": {
    "defaultTimeout": 30000,
    "retries": 2
  }
}
```

### CSV Test Data (`src/data/products.csv`)
```csv
name,price,category,description,inStock
Apple MacBook Pro,1999.99,Computers,Powerful laptop,true
Samsung Galaxy S24,899.99,Phones,Latest smartphone,true
Sony WH-1000XM5,349.99,Audio,Premium headphones,true
```

### Manual Data Access (If Needed)
```typescript
import { DataReader } from '../src/utils/DataReader';

// JSON data
const customData = DataReader.readJson('./src/data/custom.json');

// CSV data
const customCsv = await DataReader.readCsv('./src/data/custom.csv');
```

---

## Logging

```typescript
import { Logger } from '../src/utils/Logger';

Logger.info('Test started');
Logger.warn('Warning message');
Logger.error('Error occurred');
Logger.debug('Debug info');
```

---

## 🔧 Troubleshooting

### Common Issues & Solutions

#### ❌ **Test fails with "fixture not found"**
**Cause**: Not importing from TestConfig
**Solution**: Use `import { test } from '../src/utils/TestConfig'`

#### ❌ **Page objects not available**
**Cause**: New page object not added to GlobalHooks
**Solution**: Add fixture to `src/utils/GlobalHooks.ts`

#### ❌ **Test data is undefined**
**Cause**: Accessing data before global setup completes
**Solution**: Use `testData` fixture - it's automatically loaded

#### ❌ **Selectors not working**
**Solution**: 
```bash
npm run manual  # Launch browser to inspect selectors
```

#### ❌ **Tests timing out**
**Solution**: Increase timeout in `.env`:
```
TIMEOUT=60000
```

#### ❌ **Browser not launching**
**Solution**: Install browsers:
```bash
npx playwright install
```

#### ❌ **Environment variables not loading**
**Solution**: Check `.env` file syntax and restart terminal

#### ❌ **Screenshots not saving**
**Solution**: Check `screenshots/` directory permissions

### Debug Mode
```bash
npm run test:debug  # Step-by-step execution
npm run test:ui     # Visual test runner
```

### Check Logs
```typescript
import { Logger } from '../src/utils/Logger';

Logger.debug('Debug info');     // Detailed debugging
Logger.info('Info message');    // General information
Logger.warn('Warning');         // Warnings
Logger.error('Error details');  // Errors
```

---

---

## ✅ Best Practices

### Test Writing
1. **Import from TestConfig** - Always use `import { test } from '../src/utils/TestConfig'`
2. **Leverage automatic fixtures** - Use the pre-configured page objects and test data
3. **One concept per test** - Keep tests focused and readable
4. **Use meaningful names** - Test names should clearly describe what they verify
5. **Data-driven approach** - Use `testData` fixture for test data instead of hardcoding

### Page Objects
1. **Extend BasePage** - All page objects should inherit from BasePage
2. **Use descriptive selectors** - Prefer data-testid, role, or semantic selectors
3. **Add to GlobalHooks** - Register new page objects in GlobalHooks.ts for automatic availability
4. **Keep methods focused** - Each method should do one thing well

### Data Management
1. **Use JSON for structured data** - User credentials, configuration data
2. **Use CSV for tabular data** - Product lists, test scenarios
3. **Access via testData fixture** - No manual loading needed
4. **Validate data** - Ensure required fields exist before using

### Error Handling
1. **Let hooks handle failures** - Automatic screenshots and logging on failures
2. **Use appropriate assertions** - `test.expect()` for Playwright assertions
3. **Check logs** - Review structured logs for debugging
4. **Manual testing** - Use `npm run manual` to debug selectors and flows

### Performance
1. **Parallel execution** - Tests run in parallel by default
2. **Wait strategies** - Use built-in waits instead of Thread.sleep
3. **Selective running** - Use `--grep` to run specific tests during development
4. **Resource cleanup** - Let global teardown handle cleanup automatically

---

## Getting Help

- Check selectors using DevTools in manual mode
- Review `example.spec.ts` for test examples
- Check `src/pages/*.ts` for available page methods
- Review logs for error details with `Logger`

---

## 🎯 Global Hooks System (Zero Configuration)

The framework features a **comprehensive automatic global hooks system** that handles everything without any manual configuration.

### **What Happens Automatically**

#### **🚀 Global Level** (Once per test session)
- **Global Setup**: Loads JSON/CSV data, initializes logging, sets up shared resources
- **Global Teardown**: Cleans up resources, generates final reports

#### **📋 Suite Level** (Per test file)
- **Suite Configuration**: Applies serial mode, retries, timeouts automatically
- **Suite Setup/Teardown**: Handles file-level initialization/cleanup

#### **🧪 Test Level** (Per individual test)
- **Before Each**: Creates page objects, navigates to home page, clears browser state
- **After Each**: Takes screenshots on failure, logs results, cleans up test state

### **Automatic Fixtures Available Everywhere**

```typescript
test('any test anywhere', async ({
  homePage,      // ✅ HomePage (auto-navigated)
  loginPage,     // ✅ LoginPage
  productPage,   // ✅ ProductPage
  cartPage,      // ✅ CartPage
  testData       // ✅ JSON/CSV data (auto-loaded)
}) => {
  // Everything ready automatically - just write your test logic!
  await homePage.searchProduct(testData.products[0].name);
  await productPage.addToCart();
  await cartPage.verifyTotal();
});
```

### **Key Files**
- **`TestConfig.ts`**: Central configuration - import `test` from here
- **`GlobalHooks.ts`**: Fixture definitions and hook implementations
- **`GlobalSetup.ts`**: Playwright global setup entry point
- **`GlobalTeardown.ts`**: Playwright global teardown entry point

### **Benefits**
- ✅ **Zero Configuration** - Works automatically across all test files
- ✅ **Consistent Setup** - Same environment for every test
- ✅ **Automatic Cleanup** - No manual teardown needed
- ✅ **Failure Handling** - Screenshots and logs on failures
- ✅ **Data Management** - Test data loaded automatically
- ✅ **Page Objects** - All page objects ready to use

**Just import and test!** 🎉
  await homePage.searchProduct('laptop');
  // ... your test logic
});
```

### **Manual Testing with Global Hooks**

```bash
npm run manual
```

This launches browser with:
- ✅ Global setup (data loading, configuration)
- ✅ Proper navigation to application
- ✅ Full logging and error handling
- ✅ Automatic cleanup when browser closes

---

## Complete Test Example

```typescript
import { test } from '../src/utils/TestConfig';

test.describe('My Tests', () => {
  // NO MANUAL HOOK CONFIGURATION NEEDED!
  // Global hooks, fixtures, and setup happen automatically

  test('should work with global hooks', async ({ homePage, testData }) => {
    // Everything is ready - just write your test logic!
    await homePage.searchProduct(testData.products.searchTerms[0]);
    // ... assertions
  });
});
```

### **What Happens Automatically:**

✅ **Global Setup**: Loads JSON/CSV data, initializes logging  
✅ **Suite Setup**: Configures test timeouts, retries, serial mode  
✅ **Test Setup**: Creates page objects, navigates to home page, clears browser state  
✅ **Test Cleanup**: Screenshots on failure, detailed logging, resource cleanup  
✅ **Global Teardown**: Final cleanup and reporting

---