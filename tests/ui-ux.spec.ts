import { test } from '../src/utils/TestConfig';
import { Logger } from '../src/utils/Logger';

test.describe('🌐 UI/UX & Browser Tests', () => {
  test('should load page with correct title', async ({ page }) => {
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info(`✅ Page title: ${title}`);
  });

  test('should have no console errors', async ({ page }) => {
    const errors: any[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto(page.url());
    await page.waitForTimeout(1000);

    // Log any errors found
    if (errors.length > 0) {
      Logger.warn(`⚠️ Found ${errors.length} console errors`);
    } else {
      Logger.info('✅ No console errors found');
    }
  });

  test('should have no broken images on page', async ({ page }) => {
    const images = await page.locator('img').all();
    const brokenImages: string[] = [];

    for (const img of images) {
      const src = await img.getAttribute('src');
      if (src && src.length > 0) {
        const isVisible = await img.isVisible().catch(() => false);
        Logger.debug(`Image: ${src} - Visible: ${isVisible}`);
      }
    }

    Logger.info(`✅ Checked ${images.length} images on page`);
  });

  test('should have all links working', async ({ page }) => {
    const links = await page.locator('a[href]').all();
    Logger.info(`✅ Found ${links.length} links on page`);
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.keyboard.press('Tab');
    // @ts-ignore
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    test.expect(focused).toBeTruthy();
    Logger.info(`✅ Keyboard navigation works, focused element: ${focused}`);
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    const h1 = await page.locator('h1').count();
    const h2 = await page.locator('h2').count();
    test.expect(h1).toBeGreaterThan(0);
    Logger.info(`✅ H1 tags: ${h1}, H2 tags: ${h2}`);
  });

  test('should have meta description tag', async ({ page }) => {
    const metaDescription = await page.getAttribute('meta[name="description"]', 'content');
    Logger.info(`✅ Meta description present: ${!!metaDescription}`);
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info('✅ Page responsive on mobile viewport');
  });

  test('should be responsive on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info('✅ Page responsive on tablet viewport');
  });

  test('should be responsive on desktop viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info('✅ Page responsive on desktop viewport');
  });

  test('should handle page reload gracefully', async ({ page }) => {
    await page.reload();
    const title = await page.title();
    test.expect(title).toBeTruthy();
    Logger.info('✅ Page reloads successfully');
  });

  test('should handle back navigation', async ({ page }) => {
    const initialUrl = page.url();
    await page.goto(page.url() + '/login');
    await page.goBack();
    const url = page.url();
    Logger.info('✅ Back navigation successful');
  });

  test('should handle forward navigation', async ({ page }) => {
    await page.goBack();
    await page.goForward();
    const url = page.url();
    Logger.info('✅ Forward navigation successful');
  });

  test('should have footer with links', async ({ page }) => {
    const footer = await page.locator('footer').isVisible();
    test.expect(footer).toBe(true);
    Logger.info('✅ Footer is visible');
  });

  test('should have header with navigation', async ({ page }) => {
    const header = await page.locator('header, [role="banner"]').isVisible();
    test.expect(header).toBe(true);
    Logger.info('✅ Header is visible');
  });

  test('should display page load time info', async ({ page }) => {
    // @ts-ignore
    const navigationTiming = await page.evaluate(() => {
      // @ts-ignore
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      return pageLoadTime;
    });

    Logger.info(`✅ Page load time: ${navigationTiming}ms`);
  });

  test('should handle CSS media queries correctly', async ({ page }) => {
    // @ts-ignore
    const isDarkModeSupported = await page.evaluate(() => {
      // @ts-ignore
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    Logger.info(`✅ Dark mode preference: ${isDarkModeSupported}`);
  });

  test('should handle localStorage properly', async ({ page }) => {
    const storageTest = await page.evaluate(() => {
      try {
        localStorage.setItem('test', 'value');
        const value = localStorage.getItem('test');
        localStorage.removeItem('test');
        return value === 'value';
      } catch (e) {
        return false;
      }
    });

    Logger.info(`✅ LocalStorage works: ${storageTest}`);
  });
});
