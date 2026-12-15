import { test, expect } from '@playwright/test';
import { accounts, PASSWORD, authFile } from './accounts.js';

const API = 'http://localhost:5000/api';

const login = async (page, email, password) => {
  await page.goto('/auth/login');
  await page.getByPlaceholder('you@example.com').fill(email);
  await page.getByPlaceholder('Enter your password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
};

test.describe('Login page (UI)', () => {
  test('TC-E1 vul password -> error message, login page-e thake', async ({ page }) => {
    await login(page, accounts.student.email, 'WrongPass123');
    await expect(page.getByText('Invalid email or password')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('TC-E2 thik login -> home-e redirect + token save', async ({ page }) => {
    await login(page, accounts.teacher.email, PASSWORD);
    await page.waitForURL((u) => u.pathname === '/');
    const token = await page.evaluate(() => localStorage.getItem('bearer_token'));
    expect(token).toBeTruthy();
  });
});

test.describe('Frontend login token -> backend middleware', () => {
  test.use({ storageState: authFile('teacher') });

  test('TC-E3 logged-in teacher-er token diye backend /api/me 200', async ({ page, request }) => {
    await page.goto('/');
    const token = await page.evaluate(() => localStorage.getItem('bearer_token'));
    const res = await request.get(`${API}/me`, { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status()).toBe(200);
    const me = await res.json();
    expect(me.email).toBe(accounts.teacher.email);
    expect(me.role).toBe('teacher');
  });
});

test.describe('Backend guards (real browser token)', () => {
  test.use({ storageState: authFile('student') });

  test('TC-E4 token chhara backend /api/me -> 401 UNAUTHENTICATED', async ({ request }) => {
    const res = await request.get(`${API}/me`);
    expect(res.status()).toBe(401);
    expect((await res.json()).error.code).toBe('UNAUTHENTICATED');
  });

  test('TC-E5 student-er token diye teacher-only digest -> 403 FORBIDDEN', async ({ page, request }) => {
    await page.goto('/');
    const token = await page.evaluate(() => localStorage.getItem('bearer_token'));
    const res = await request.get(`${API}/me/digest`, { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status()).toBe(403);
    expect((await res.json()).error.code).toBe('FORBIDDEN');
  });
});