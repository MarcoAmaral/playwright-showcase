import { expect, test, type APIRequestContext } from '@playwright/test';

async function newCart(request: APIRequestContext): Promise<string> {
  const response = await request.post('/carts', { data: {} });
  expect(response.status()).toBe(201);
  return (await response.json()).id;
}

test.describe('Cart API', () => {
  test('stores the product and quantity that were added', { tag: ['@p0'] }, async ({ request }) => {
    const product = (await (await request.get('/products')).json()).data.find((p: { in_stock: boolean }) => p.in_stock);
    const cartId = await newCart(request);

    const added = await request.post(`/carts/${cartId}`, { data: { product_id: product.id, quantity: 2 } });
    expect(added.ok()).toBe(true);

    const cart = await (await request.get(`/carts/${cartId}`)).json();
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0]).toEqual(expect.objectContaining({ product_id: product.id, quantity: 2 }));
  });

  test('refuses a product that does not exist', { tag: ['@p1'] }, async ({ request }) => {
    const cartId = await newCart(request);

    const response = await request.post(`/carts/${cartId}`, {
      data: { product_id: 'does-not-exist', quantity: 1 },
      headers: { Accept: 'application/json' },
    });

    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });
});

test.describe('Access control', () => {
  for (const path of ['/users/me', '/invoices']) {
    test(`GET ${path} without a token is refused`, { tag: ['@p0'] }, async ({ request }) => {
      const response = await request.get(path, { headers: { Accept: 'application/json' } });

      expect(response.status()).toBe(401);
    });
  }
});
