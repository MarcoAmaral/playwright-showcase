import type { Locator, Page } from '@playwright/test';

export class CatalogPage {
  readonly names: Locator;
  readonly prices: Locator;
  readonly noResults: Locator;

  constructor(private readonly page: Page) {
    this.names = page.getByTestId('product-name');
    this.prices = page.getByTestId('product-price');
    this.noResults = page.getByTestId('no-results');
  }

  async goto() {
    await this.page.goto('/');
    await this.names.first().waitFor();
  }

  async search(term: string) {
    // On narrow screens the search box sits inside a collapsed filter panel.
    const box = this.page.getByTestId('search-query');
    if (!(await box.isVisible())) await this.openFilters();
    await box.fill(term);
    const response = this.page.waitForResponse((r) => r.url().includes('/products/search'));
    await this.page.getByTestId('search-submit').click();
    await response;
  }

  async sortBy(value: 'price,asc' | 'price,desc' | 'name,asc' | 'name,desc') {
    const select = this.page.getByTestId('sort');
    if (!(await select.isVisible())) await this.openFilters();
    // The shop reads the catalogue with the HTTP QUERY method: the sort order is in the body.
    const response = this.page.waitForResponse(
      (r) => r.request().method() === 'QUERY' && r.request().postDataJSON()?.sort === value,
    );
    await select.selectOption(value);
    await response;
  }

  async openProduct(name: string) {
    await this.names.getByText(name, { exact: true }).click();
    await this.page.getByTestId('add-to-cart').waitFor();
  }

  private async openFilters() {
    await this.page.getByRole('button', { name: /filters/i }).click();
  }
}
