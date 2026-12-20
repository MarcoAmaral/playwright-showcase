import { expect, test } from '../../src/fixtures';

test.describe('Contact form', () => {
  test('an empty form is rejected field by field and nothing is sent', { tag: ['@p1'] }, async ({ page }) => {
    let sent = false;
    page.on('request', (r) => {
      if (r.method() === 'POST' && r.url().includes('/messages')) sent = true;
    });
    await page.goto('/contact');

    await page.getByTestId('contact-submit').click();

    for (const field of ['first-name', 'last-name', 'email', 'subject', 'message']) {
      await expect(page.getByTestId(`${field}-error`), field).toBeVisible();
    }
    expect(sent).toBe(false);
  });

  test('a malformed e-mail address is rejected', { tag: ['@p1'] }, async ({ page }) => {
    await page.goto('/contact');
    await page.getByTestId('email').fill('not-an-address');

    await page.getByTestId('contact-submit').click();

    await expect(page.getByTestId('email-error')).toBeVisible();
  });
});
