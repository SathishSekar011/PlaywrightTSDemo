# NopCommerce Playwright Automation Framework

A comprehensive test automation framework for testing the NopCommerce demo e-commerce website using Playwright, TypeScript, and Page Object Model (POM) design pattern with **automatic global hooks**.

## 🚀 Key Features

- **Zero-Configuration Global Hooks** - Automatic setup/teardown across all test files
- **Page Object Model (POM)** - Maintainable and reusable page objects
- **Data-Driven Testing** - JSON/CSV data support
- **Cross-Browser Testing** - Chromium, Firefox, WebKit support
- **Automatic Screenshots** - On failure with organized storage
- **Comprehensive Logging** - Structured logging throughout test execution
- **Environment Configuration** - Flexible environment management

## ⚡ Automatic Global Hooks System

The framework features a **zero-configuration global hooks system** that automatically manages the entire test lifecycle without any manual setup in individual test files.

### How It Works

**No Configuration Required!** Simply import `test` from `TestConfig.ts` and everything works automatically:

```typescript
import { test } from '../src/utils/TestConfig';

test.describe('My Tests', () => {
  // NO manual hook configuration needed!

  test('should work automatically', async ({ homePage, loginPage, productPage, cartPage, testData }) => {
    // All fixtures are ready automatically:
    // - homePage: HomePage instance (navigated to home page)
    // - loginPage: LoginPage instance
    // - productPage: ProductPage instance
    // - cartPage: CartPage instance
    // - testData: Global test data (JSON/CSV)

    await homePage.searchProduct('laptop');
    const title = await homePage.getTitle();
    test.expect(title).toContain('nopCommerce');
  });
});
```

### Automatic Features

- ✅ **Global Setup**: Loads test data and initializes resources once per session
- ✅ **Suite Setup**: Applies configuration to all test files automatically
- ✅ **Test Setup**: Creates page objects, navigates to home page, clears browser state
- ✅ **Test Cleanup**: Takes screenshots on failure, logs results, cleans up state
- ✅ **Global Teardown**: Cleans up all resources when testing completes

### Available Automatic Fixtures

```typescript
test('example test', async ({
  homePage,      // HomePage instance (auto-navigated)
  loginPage,     // LoginPage instance
  productPage,   // ProductPage instance
  cartPage,      // CartPage instance
  testData       // Global test data (JSON/CSV loaded automatically)
}) => {
  // Everything is ready to use immediately
  await homePage.searchProduct(testData.products[0].name);
  await productPage.addToCart();
  await cartPage.verifyItemInCart();
});
```

### Manual Testing with Hooks

Launch browser for manual testing with full hook setup:

```bash
npm run manual
```

This will:
1. Run global setup (load data, configure logging)
2. Launch browser with proper configuration
3. Navigate to the application
4. Wait for your manual testing
5. Run global teardown when browser closes

## 📁 Project Structure

```
├── src/
│   ├── base/
│   │   └── BaseTest.ts          # Base test class with common functionality
│   ├── pages/
│   │   ├── BasePage.ts          # Base page class
│   │   ├── HomePage.ts          # Home page object
│   │   ├── LoginPage.ts         # Login page object
│   │   ├── ProductPage.ts       # Product details page object
│   │   └── CartPage.ts          # Shopping cart page object
│   ├── utils/
│   │   ├── Config.ts            # Configuration management
│   │   ├── DataReader.ts        # JSON/CSV data reading utilities
│   │   ├── Logger.ts            # Logging utility
│   │   ├── GlobalHooks.ts       # Global hook definitions and fixtures
│   │   ├── TestConfig.ts        # Central test configuration with auto-hooks
│   │   ├── GlobalSetup.ts       # Playwright global setup entry point
│   │   ├── GlobalTeardown.ts    # Playwright global teardown entry point
│   │   └── ManualTestLauncher.ts # Manual testing browser launcher
│   └── data/
│       ├── testData.json        # Test data in JSON format
│       └── products.csv         # Product data in CSV format
├── tests/
│   ├── example.spec.ts          # Sample test cases using auto-hooks
│   └── automatic-hooks-demo.spec.ts # Demo of zero-configuration usage
├── config/                      # Configuration directory
├── screenshots/                 # Automatic failure screenshots
├── playwright-report/           # Test execution reports
├── .env.defaults                # Default environment variables
├── .env                         # Environment-specific overrides
├── playwright.config.ts         # Playwright configuration with global hooks
├── package.json                 # Dependencies and scripts
├── QUICKSTART.md                # Quick start guide
└── README.md                    # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Configuration

### Environment Variables

The framework uses environment variables for configuration. Copy `.env.defaults` to `.env` and modify as needed:

```bash
cp .env.defaults .env
```

Key configuration options:
- `BASE_URL`: Application base URL
- `BROWSER`: Browser to use (chromium, firefox, webkit)
- `HEADLESS`: Run in headless mode (true/false)
- `TIMEOUT`: Action timeout in milliseconds
- `WORKERS`: Number of parallel workers
- `SCREENSHOT_ON_FAILURE`: Take screenshots on failure (true/false)

### Playwright Configuration

The `playwright.config.ts` file is configured to:
- Load environment variables automatically
- Support multiple browsers and devices
- Enable screenshots and tracing on failure
- Configure timeouts and parallel execution

## 🚀 Usage

### Running Tests

Run all tests with automatic hooks:
```bash
npm test
```

Run specific test file:
```bash
npx playwright test tests/example.spec.ts
```

Run single test:
```bash
npx playwright test --grep "should load home page"
```

Run in specific browser:
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run in headed mode (see browser):
```bash
npm run test:headed
```

Debug mode (step-by-step):
```bash
npm run test:debug
```

UI mode (visual test runner):
```bash
npm run test:ui
```

View test report:
```bash
npm run report
```

### Writing Tests with Automatic Hooks

**Modern Approach (Recommended):**
```typescript
import { test } from '../src/utils/TestConfig';

test.describe('E-commerce Tests', () => {
  // NO manual configuration needed!

  test('should complete purchase flow', async ({ homePage, productPage, cartPage, testData }) => {
    // All fixtures are automatically available
    await homePage.searchProduct(testData.products[0].name);
    await productPage.addToCart();
    await cartPage.proceedToCheckout();

    const total = await cartPage.getTotal();
    test.expect(total).toBeGreaterThan(0);
  });
});
```

### Manual Testing with Hooks

Launch browser for manual testing with full hook setup:
```bash
npm run manual
```

This automatically:
1. Runs global setup (loads data, configures logging)
2. Launches browser with proper configuration
3. Navigates to the application
4. Waits for your manual testing
5. Runs global teardown when browser closes

## Data Management

### JSON Data
```typescript
import { DataReader } from '../src/utils/DataReader';

const testData = DataReader.readJson('./src/data/testData.json');
```

### CSV Data
```typescript
import { DataReader } from '../src/utils/DataReader';

const products = await DataReader.readCsv('./src/data/products.csv');
```

## Logging

The framework includes a configurable logger:

```typescript
import { Logger } from '../src/utils/Logger';

Logger.info('Test started');
Logger.error('Test failed');
Logger.debug('Debug information');
```

## Reports

After test execution, view reports:
```bash
npx playwright show-report
```

Reports include:
- Test results
- Screenshots (on failure)
- Traces
- Timeline

## Best Practices

1. **Page Objects**: Keep selectors and methods in page objects
2. **Data Separation**: Store test data separately from code
3. **Environment Config**: Use environment variables for configuration
4. **Logging**: Use appropriate log levels for debugging
5. **Timeouts**: Configure appropriate timeouts for stability
6. **Parallel Execution**: Leverage parallel execution for speed

## Contributing

1. Follow the existing code structure
2. Add page objects for new pages
3. Include test data for new scenarios
4. Update documentation for new features
5. Ensure tests pass in all browsers

## Troubleshooting

### Common Issues

1. **Browser not found**: Run `npx playwright install`
2. **Environment variables not loading**: Check `.env` file syntax
3. **Tests timing out**: Increase `TIMEOUT` in `.env`
4. **Selectors not working**: Update page object selectors

### Debug Mode

Run tests in debug mode:
```bash
npx playwright test --debug
```

This opens a browser window and allows step-by-step execution.

## License

This project is for educational and testing purposes.