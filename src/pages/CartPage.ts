import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly rows: Locator;
  readonly total: Locator;
  readonly badge: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByRole('row').filter({ has: page.getByTestId('product-title') });
    this.total = page.getByTestId('cart-total');
    this.badge = page.getByTestId('cart-quantity');
  }

  /** Opens the cart the way a shopper does, from the header icon. */
  async open() {
    const icon = this.page.getByTestId('nav-cart');
    // On narrow screens the icon sits inside the collapsed menu.
    if (!(await icon.isVisible())) await this.page.getByRole('button', { name: /toggle navigation/i }).click();
    await icon.click();
    await this.rows.first().waitFor();
  }

  row(productName: string) {
    return this.rows.filter({ hasText: productName });
  }

  async setQuantity(productName: string, quantity: number) {
    const input = this.row(productName).getByTestId('product-quantity');
    const updated = this.page.waitForResponse((r) => r.url().includes('/product/quantity'));
    await input.fill(String(quantity));
    await input.blur();
    await updated;
  }

  async remove(productName: string) {
    await this.row(productName).locator('.btn-danger').click();
  }
}
