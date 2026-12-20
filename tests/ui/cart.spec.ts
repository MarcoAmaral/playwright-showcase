import { expect, test, toAmount } from '../../src/fixtures';

const FIRST = 'Combination Pliers';
const SECOND = 'Bolt Cutters';

test.describe('Guest cart', () => {
  test.beforeEach(async ({ catalog, product }) => {
    await catalog.goto();
    await catalog.openProduct(FIRST);
    await product.increaseQuantity(1);
    await expect(product.quantity).toHaveValue('2');
    await product.addToCart();
  });

  test('keeps the chosen quantity and charges quantity x price', { tag: ['@smoke', '@p0'] }, async ({ cart }) => {
    await expect(cart.badge).toHaveText('2');
    await cart.open();

    const row = cart.row(FIRST);
    await expect(row.getByTestId('product-quantity')).toHaveValue('2');
    const unit = toAmount(await row.getByTestId('product-price').innerText());
    await expect(row.getByTestId('line-price')).toHaveText(`$${(unit * 2).toFixed(2)}`);
    await expect(cart.total).toHaveText(`$${(unit * 2).toFixed(2)}`);
  });

  test('recalculates the total when the quantity changes', { tag: ['@p0'] }, async ({ cart }) => {
    await cart.open();
    const unit = toAmount(await cart.row(FIRST).getByTestId('product-price').innerText());

    await cart.setQuantity(FIRST, 3);

    await expect(cart.total).toHaveText(`$${(unit * 3).toFixed(2)}`);
    await expect(cart.badge).toHaveText('3');
  });

  test('removing one product leaves the other and its price', { tag: ['@p1'] }, async ({ catalog, product, cart }) => {
    await catalog.goto();
    await catalog.search(SECOND);
    await catalog.openProduct(SECOND);
    await product.addToCart();
    await cart.open();
    await expect(cart.rows).toHaveCount(2);

    await cart.remove(FIRST);

    await expect(cart.rows).toHaveCount(1);
    const remaining = await cart.row(SECOND).getByTestId('line-price').innerText();
    await expect(cart.total).toHaveText(remaining);
  });
});
