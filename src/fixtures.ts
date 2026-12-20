import { test as base, expect } from '@playwright/test';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductPage } from './pages/ProductPage';

type Pages = { catalog: CatalogPage; product: ProductPage; cart: CartPage };

export const test = base.extend<Pages>({
  catalog: async ({ page }, use) => use(new CatalogPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
  cart: async ({ page }, use) => use(new CartPage(page)),
});

export { expect };

export const toAmount = (text: string) => Number(text.replace(/[^0-9.]/g, ''));
