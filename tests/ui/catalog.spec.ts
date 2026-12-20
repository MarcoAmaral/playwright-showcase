import { expect, test, toAmount } from '../../src/fixtures';

test.describe('Catalogue', () => {
  test.beforeEach(async ({ catalog }) => {
    await catalog.goto();
  });

  test('search shows only matching products', { tag: ['@smoke', '@p0'] }, async ({ catalog }) => {
    await catalog.search('pliers');

    await expect(catalog.names.first()).toContainText(/pliers/i);
    for (const name of await catalog.names.allInnerTexts()) {
      expect(name.toLowerCase()).toContain('pliers');
    }
  });

  test('a search with no match says so', { tag: ['@p1'] }, async ({ catalog }) => {
    await catalog.search('zzzzqq-nothing');

    await expect(catalog.noResults).toBeVisible();
    await expect(catalog.names).toHaveCount(0);
  });

  test('sorting by price orders cheapest first', { tag: ['@p1'] }, async ({ catalog }) => {
    await catalog.sortBy('price,asc');

    // Retried as one block: the list repaints after the response arrives.
    await expect(async () => {
      const prices = (await catalog.prices.allInnerTexts()).map(toAmount);
      expect(prices.length).toBeGreaterThan(1);
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }).toPass();
  });
});
