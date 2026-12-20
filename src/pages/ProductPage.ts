import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly quantity: Locator;
  readonly unitPrice: Locator;

  constructor(private readonly page: Page) {
    this.quantity = page.getByTestId('quantity');
    this.unitPrice = page.getByTestId('unit-price');
  }

  async increaseQuantity(times: number) {
    for (let i = 0; i < times; i++) await this.page.getByTestId('increase-quantity').click();
  }

  /** Waits for the API to accept the item, so the next step never races it. */
  async addToCart() {
    const added = this.page.waitForResponse(
      (r) => /\/carts\/[^/]+$/.test(r.url()) && r.request().method() === 'POST',
    );
    await this.page.getByTestId('add-to-cart').click();
    await added;
  }
}
