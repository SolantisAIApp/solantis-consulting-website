import { expect, test } from '@playwright/test';

test('contact page shows the header, the form and the footer', async ({
  page,
}) => {
  // keep test visits out of the analytics
  await page.route('**/*googletagmanager.com/**', (route) => route.abort());

  const response = await page.goto('/contact');

  expect(response?.status()).toBe(200);
  const headerLink = page
    .getByRole('navigation')
    .first()
    .getByRole('link', { name: 'Services' });
  await expect(headerLink).toBeVisible();
  await expect(page.getByPlaceholder('Email')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
});
