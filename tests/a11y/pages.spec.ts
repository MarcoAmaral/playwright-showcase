import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { CartPage } from '../../src/pages/CartPage';
import { CatalogPage } from '../../src/pages/CatalogPage';
import { ProductPage } from '../../src/pages/ProductPage';
import knownIssues from './known-issues.json';

/*
 * The shop is not ours, so we cannot fix what axe finds. Known serious and critical
 * rules are listed in known-issues.json; a test fails when a new one appears.
 */
async function expectNoNewSeriousViolations(page: Page, testInfo: TestInfo, name: keyof typeof knownIssues) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  await testInfo.attach(`axe-${name}.json`, {
    body: JSON.stringify(violations, null, 2),
    contentType: 'application/json',
  });

  const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id);
  const known: string[] = knownIssues[name];
  expect(serious.filter((id) => !known.includes(id))).toEqual([]);
}

test('home: no new serious accessibility violations', { tag: ['@a11y'] }, async ({ page }, testInfo) => {
  await new CatalogPage(page).goto();

  await expectNoNewSeriousViolations(page, testInfo, 'home');
});

test('contact: no new serious accessibility violations', { tag: ['@a11y'] }, async ({ page }, testInfo) => {
  await page.goto('/contact');
  await page.getByTestId('contact-submit').waitFor();

  await expectNoNewSeriousViolations(page, testInfo, 'contact');
});

test('cart with a product: no new serious accessibility violations', { tag: ['@a11y'] }, async ({ page }, testInfo) => {
  const catalog = new CatalogPage(page);
  await catalog.goto();
  await catalog.openProduct('Combination Pliers');
  await new ProductPage(page).addToCart();
  await new CartPage(page).open();

  await expectNoNewSeriousViolations(page, testInfo, 'cart');
});
