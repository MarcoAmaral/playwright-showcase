import { expect, test } from '@playwright/test';

type Product = { id: string; name: string; price: number; in_stock: boolean };
type Page<T> = { data: T[]; current_page: number; last_page: number; total: number; per_page: number };

test.describe('GET /products', () => {
  test('returns a page of well-formed products', { tag: ['@smoke', '@p0'] }, async ({ request }) => {
    const response = await request.get('/products');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    const body: Page<Product> = await response.json();
    expect(body.data.length).toBe(Math.min(body.per_page, body.total));
    for (const product of body.data) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          price: expect.any(Number),
          in_stock: expect.any(Boolean),
        }),
      );
      expect(product.price, product.name).toBeGreaterThan(0);
    }
  });

  test('pages add up to the total, with no product repeated', { tag: ['@p1'] }, async ({ request }) => {
    const first: Page<Product> = await (await request.get('/products?sort=name,asc')).json();
    const ids = first.data.map((p) => p.id);
    for (let page = 2; page <= first.last_page; page++) {
      const next: Page<Product> = await (await request.get(`/products?sort=name,asc&page=${page}`)).json();
      ids.push(...next.data.map((p) => p.id));
    }

    expect(ids).toHaveLength(first.total);
    expect(new Set(ids).size).toBe(first.total);
  });

  test('a page past the end is empty, not an error', { tag: ['@p2'] }, async ({ request }) => {
    const response = await request.get('/products?page=999');

    expect(response.status()).toBe(200);
    expect((await response.json()).data).toEqual([]);
  });

  test('an unknown product id returns 404', { tag: ['@p1'] }, async ({ request }) => {
    const response = await request.get('/products/does-not-exist');

    expect(response.status()).toBe(404);
  });
});
