const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');
const path = require('node:path');

const viewports = [
  { width: 1920, height: 1080 },
  { width: 1600, height: 900 },
  { width: 1440, height: 900 },
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 430, height: 932 },
  { width: 390, height: 844 },
  { width: 375, height: 812 },
  { width: 360, height: 800 },
  { width: 320, height: 568 },
];

const pages = [
  { name: 'home', path: '/index.html', headingSelector: '#hero h2', heading: 'PLAN. LAUNCH. GROW.' },
  { name: 'product-detail', path: '/product-detail.html?id=1', headingSelector: '.product-hero h1', heading: 'Bare Rectangular Strip & Wire' },
  { name: 'service-details', path: '/service-details.html', headingSelector: '.page-title h1', heading: 'Service Details' },
  { name: 'starter-page', path: '/starter-page.html', headingSelector: '.page-title h1', heading: 'Starter Page' },
];

const screenshotStage = process.env.SCREENSHOT_STAGE || 'final';

for (const sitePage of pages) {
  test(`${sitePage.name} responsive layout at all required viewports`, async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    const viewportResults = [];

    for (const viewport of viewports) {
      const diagnostics = {
        consoleErrors: [],
        pageErrors: [],
        failedRequests: [],
        httpErrors: [],
      };
      const listeners = [
        ['console', message => {
          if (message.type() === 'error') diagnostics.consoleErrors.push(message.text());
        }],
        ['pageerror', error => diagnostics.pageErrors.push(error.message)],
        ['requestfailed', request => diagnostics.failedRequests.push({
          url: request.url(),
          error: request.failure()?.errorText,
        })],
        ['response', response => {
          if (response.status() >= 400) diagnostics.httpErrors.push({
            status: response.status(),
            url: response.url(),
          });
        }],
      ];

      for (const [event, listener] of listeners) page.on(event, listener);

      await page.setViewportSize(viewport);
      await page.goto(sitePage.path, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(async () => {
        const images = Array.from(document.images);
        images.forEach(image => {
          image.loading = 'eager';
        });
        await Promise.all(images.map(image => {
          if (image.complete) return Promise.resolve();
          return new Promise(resolve => {
            image.addEventListener('load', resolve, { once: true });
            image.addEventListener('error', resolve, { once: true });
          });
        }));
      });

      const layout = await page.evaluate(headingSelector => {
        const logo = document.querySelector('#header .site-logo');
        const header = document.querySelector('#header');
        const heading = document.querySelector(headingSelector);
        const logoRect = logo?.getBoundingClientRect();
        const headerRect = header?.getBoundingClientRect();
        return {
          viewportWidth: window.innerWidth,
          viewportHeight: window.innerHeight,
          documentWidth: document.documentElement.scrollWidth,
          documentHeight: document.documentElement.scrollHeight,
          headingText: heading?.textContent.trim() ?? '',
          headingVisible: Boolean(heading && heading.getClientRects().length && getComputedStyle(heading).visibility !== 'hidden'),
          logoVisible: Boolean(logo && logo.getClientRects().length && getComputedStyle(logo).visibility !== 'hidden'),
          logoHeight: logoRect?.height ?? 0,
          headerHeight: headerRect?.height ?? 0,
          mobileNavVisible: getComputedStyle(document.querySelector('.mobile-nav-toggle')).display !== 'none',
          desktopNavVisible: getComputedStyle(document.querySelector('#navmenu ul')).display !== 'none',
          images: Array.from(document.images).map(image => ({
            source: image.currentSrc,
            loaded: image.complete && image.naturalWidth > 0,
          })),
        };
      }, sitePage.headingSelector);

      const screenshotPath = path.join(
        testInfo.project.testDir,
        'screenshots',
        screenshotStage,
        `${sitePage.name}--${viewport.width}x${viewport.height}.jpg`,
      );
      await fs.mkdir(path.dirname(screenshotPath), { recursive: true });
      await page.screenshot({
        path: screenshotPath,
        fullPage: true,
        type: 'jpeg',
        quality: 82,
        animations: 'disabled',
      });

      for (const [event, listener] of listeners) page.off(event, listener);

      viewportResults.push({
        viewport: `${viewport.width}x${viewport.height}`,
        layout,
        diagnostics,
      });
    }

    await testInfo.attach('responsive-audit-summary.json', {
      body: Buffer.from(JSON.stringify(viewportResults, null, 2)),
      contentType: 'application/json',
    });

    const failures = viewportResults.flatMap(({ viewport, layout, diagnostics }) => {
      const viewportFailures = [];
      if (layout.documentWidth > layout.viewportWidth) viewportFailures.push('horizontal overflow');
      if (layout.documentHeight < layout.viewportHeight) viewportFailures.push('page shorter than viewport');
      if (layout.headingText !== sitePage.heading || !layout.headingVisible) viewportFailures.push('page heading is not visible');
      if (!layout.logoVisible) viewportFailures.push('brand logo is not visible');
      if (layout.headerHeight > 96) viewportFailures.push(`header is too tall (${layout.headerHeight}px)`);
      if (layout.logoHeight > 80) viewportFailures.push(`logo is too tall (${layout.logoHeight}px)`);
      if (layout.images.some(image => !image.loaded)) viewportFailures.push('one or more images did not load');
      if (diagnostics.consoleErrors.length) viewportFailures.push('browser console errors');
      if (diagnostics.pageErrors.length) viewportFailures.push('uncaught browser errors');
      if (diagnostics.failedRequests.length) viewportFailures.push('failed browser requests');
      if (diagnostics.httpErrors.length) viewportFailures.push('HTTP errors');

      const isMobile = Number(viewport.split('x')[0]) < 1200;
      if (layout.mobileNavVisible !== isMobile) viewportFailures.push('incorrect mobile navigation visibility');
      if (layout.desktopNavVisible === isMobile) viewportFailures.push('incorrect desktop navigation visibility');

      return viewportFailures.map(failure => `${viewport}: ${failure}`);
    });

    expect(failures, `${sitePage.name} responsive audit failures`).toEqual([]);
  });
}

test('mobile navigation opens and follows the homepage services link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html', { waitUntil: 'load' });

  await page.locator('.mobile-nav-toggle').click();
  await expect(page.locator('body')).toHaveClass(/mobile-nav-active/);
  await expect(page.locator('.mobile-nav-toggle')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.mobile-nav-toggle')).toHaveAttribute('aria-label', 'Close navigation');
  await expect(page.locator('#navmenu a[href="#services"]')).toBeVisible();
  await page.locator('#navmenu a[href="#services"]').click();
  await expect(page.locator('body')).not.toHaveClass(/mobile-nav-active/);
  await expect(page.locator('.mobile-nav-toggle')).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#services$/);
});

test('mobile navigation from secondary pages returns to a homepage section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/service-details.html', { waitUntil: 'load' });

  await page.locator('.mobile-nav-toggle').click();
  await expect(page.locator('#navmenu a[href="index.html#portfolio"]')).toBeVisible();
  await page.locator('#navmenu a[href="index.html#portfolio"]').click();
  await expect(page).toHaveURL(/\/index\.html#portfolio$/);
  await expect(page.locator('body')).not.toHaveClass(/mobile-nav-active/);
});

test('product detail opens a populated quote request modal', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/product-detail.html?id=2', { waitUntil: 'load' });

  await page.locator('.btn-quote').click();
  await expect(page.locator('#contactModal')).toBeVisible();
  await expect(page.locator('#contact-product-select option')).toHaveCount(5);
  await expect(page.locator('#contact-product-id')).toHaveValue('2');
  await expect(page.locator('#contact-product-name')).toHaveValue('Double Fibreglass Covered Wire');
  await expect(page.locator('#contact-voltage')).toHaveValue('Up to 200°C');
});

test('mobile product specifications scroll within the page without causing overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/product-detail.html?id=1', { waitUntil: 'load' });

  const layout = await page.locator('#product-technical-specs').evaluate(element => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    panelWidth: element.clientWidth,
    panelScrollWidth: element.scrollWidth,
  }));

  expect(layout.documentWidth).toBe(layout.viewportWidth);
  expect(layout.panelScrollWidth).toBeGreaterThan(layout.panelWidth);
});

test('all catalog products load without broken product artwork', async ({ page }) => {
  for (const productId of ['1', '2', '3', '4']) {
    await page.goto(`/product-detail.html?id=${productId}`, { waitUntil: 'load' });
    await expect(page.locator('.product-hero h1')).not.toBeEmpty();

    const brokenImages = await page.locator('img').evaluateAll(images =>
      images.filter(image => image.complete && image.naturalWidth === 0).map(image => image.currentSrc),
    );
    expect(brokenImages, `broken images for product ${productId}`).toEqual([]);
  }
});
