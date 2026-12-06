// Optional Playwright development-only regression checks. Not executed in this package.
const { test, expect } = require('@playwright/test');
const url = process.env.PORTFOLIO_URL || 'http://localhost:8000/';
const routes = ['home','profile','skills','projects','education','interests','contact'];
test.beforeEach(async ({page}) => { await page.goto(url); await expect(page.locator('#locale')).toBeVisible(); });
test('TC-01/02 routes', async ({page}) => {
  for (const route of routes) {
    await page.locator(`[data-route-link="${route}"]`).click();
    await expect(page.locator(`[data-route="${route}"]`)).toBeVisible();
    await expect(page.locator('[data-route]:visible')).toHaveCount(1);
    await page.locator('#back-control').click();
    await expect(page.locator('[data-route="menu"]')).toBeVisible();
  }
});
test('TC-03 keyboard', async ({page}) => {
  await page.locator('[data-route-link="home"]').focus();
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  await expect(page.locator('[data-route="profile"]')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(page.locator('[data-route="menu"]')).toBeVisible();
});
test('TC-05/06 localization and persistence', async ({page}) => {
  await page.locator('[data-route-link="profile"]').click();
  for (const locale of ['ru','kk','en','kk']) {
    await page.locator('#locale').selectOption(locale);
    await expect(page.locator('html')).toHaveAttribute('lang',locale);
    await expect(page.locator('[data-route="profile"]')).toBeVisible();
  }
  await page.reload(); await expect(page.locator('#locale')).toHaveValue('kk');
});
test('TC-12 project archive', async ({page}) => {
  await page.locator('[data-route-link="projects"]').click();
  for (const id of ['lms','paste','uni','portfolio']) {
    await page.locator(`[data-project="${id}"]`).click();
    await expect(page.locator(`[data-project-detail="${id}"]`)).toBeVisible();
    await expect(page.locator('[data-project-detail]:visible')).toHaveCount(1);
  }
});
for (const width of [320,375,768,1280,1920]) test(`TC-08 overflow ${width}`, async ({page}) => {
  await page.setViewportSize({width,height:900});
  for (const route of ['menu', ...routes]) {
    await page.evaluate(r => location.hash = '#/'+r, route);
    await expect(page.locator(`[data-route="${route}"]`)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
  }
});
test('TC-16 invalid route fallback', async ({page}) => {
  await page.evaluate(() => location.hash='#/nonexistent');
  await expect(page.locator('[data-route="menu"]')).toBeVisible();
});
