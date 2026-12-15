import { test, expect } from '@playwright/test';

test('backend e2e server cholche', async ({ request }) => {
  const res = await request.get('http://localhost:5000/');
  expect(res.status()).toBe(200);
  expect(await res.text()).toMatch(/Mentora/);
});

test('login page khole', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Log in' })).toBeVisible();
});