import { test, expect } from '@playwright/test';
import { authFile } from './accounts.js';

const API = 'http://localhost:5000/api';

// modal = je <form>-er vitore "Email Digest" heading ache
const modalOf = (page) =>
  page.locator('form', { has: page.getByRole('heading', { name: 'Email Digest' }) });

test.describe('Email Digest modal (teacher)', () => {
  test.use({ storageState: authFile('teacher') });

  test('TC-E9 digest weekly save: card update, reload-e thake, backend-e save', async ({ page, request }) => {
    await page.goto('/dashboard/profile');
    await expect(page.getByText('Digest is off. You will not receive emails.')).toBeVisible();

    await page.getByRole('button', { name: 'Edit schedule' }).click();
    const modal = modalOf(page);
    await expect(modal).toBeVisible();

    await modal.getByRole('button', { name: 'Weekly', exact: true }).click();
    await modal.locator('select').first().selectOption({ label: 'Wednesday' });
    await modal.locator('input[type="time"]').fill('07:15');
    await expect(modal.getByText('Every Wednesday at 07:15 (Asia/Dhaka)')).toBeVisible(); // live preview

    await modal.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByText('Saved!')).toBeVisible();
    await expect(modal).toBeHidden();
    await expect(page.getByText('Every Wednesday at 07:15 (Asia/Dhaka)')).toBeVisible();

    // reload-er por-o thake
    await page.reload();
    await expect(page.getByText('Every Wednesday at 07:15 (Asia/Dhaka)')).toBeVisible();

    // backend-e asholei save hoyeche
    const token = await page.evaluate(() => localStorage.getItem('bearer_token'));
    const res = await request.get(`${API}/me/digest`, { headers: { Authorization: `Bearer ${token}` } });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({
      digestFrequency: 'weekly',
      digestTime: '07:15',
      digestDay: 3,
      digestTimezone: 'Asia/Dhaka',
    });
  });
});

test.describe('Email Digest modal (alumni)', () => {
  test.use({ storageState: authFile('alumni') });

  test('TC-E10 Cancel / Esc dile kichu save hoy na, form reset hoy', async ({ page }) => {
    await page.goto('/dashboard/profile');
    await expect(page.getByText('Digest is off. You will not receive emails.')).toBeVisible();

    // Daily select kore Cancel
    await page.getByRole('button', { name: 'Edit schedule' }).click();
    let modal = modalOf(page);
    await modal.getByRole('button', { name: 'Daily', exact: true }).click();
    await modal.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(modal).toBeHidden();
    await expect(page.getByText('Digest is off. You will not receive emails.')).toBeVisible();

    // abar khulle form saved value-te reset, Esc diye bondho
    await page.getByRole('button', { name: 'Edit schedule' }).click();
    modal = modalOf(page);
    await expect(modal.getByText('Digest is off. You will not receive emails.')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });
});