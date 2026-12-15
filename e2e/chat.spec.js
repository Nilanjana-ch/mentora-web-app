import { test, expect } from '@playwright/test';
import { authFile } from './accounts.js';

const TICK_READ = 'span.text-sky-200'; // ✓✓ (read) hole ei class lage
const bubble = (page, text) => page.locator('p.whitespace-pre-wrap', { hasText: text });
const contactBtn = (page, name) => page.locator('aside button', { hasText: name });

test('TC-E6 connect -> accept -> live chat -> read receipt (2 browser)', async ({ browser }) => {
  test.setTimeout(120000);

  const teacherCtx = await browser.newContext({ storageState: authFile('teacher') });
  const alumniCtx = await browser.newContext({ storageState: authFile('alumni') });
  const teacher = await teacherCtx.newPage();
  const alumni = await alumniCtx.newPage();

  await test.step('teacher alumni-ke Connect request pathay', async () => {
    await teacher.goto('/dashboard/alumni-network');
    const card = teacher.locator('div.rounded-xl', {
      has: teacher.getByText('E2E Alumni', { exact: true }),
    });
    teacher.once('dialog', (d) => d.accept()); // "Connection request sent!" alert
    await card.getByRole('button', { name: 'Connect', exact: true }).click();
    await expect(card.getByRole('button', { name: 'Request pending' })).toBeVisible();
  });

  await test.step('alumni Messages-e request dekhe Accept kore', async () => {
    await alumni.goto('/dashboard/messages');
    await expect(alumni.getByText('Connection requests')).toBeVisible();
    await alumni.getByRole('button', { name: 'Accept', exact: true }).click();
    await expect(contactBtn(alumni, 'E2E Teacher')).toBeVisible();
  });

  await test.step('teacher chat khule message pathay', async () => {
    await teacher.goto('/dashboard/messages');
    await contactBtn(teacher, 'E2E Alumni').click();
    await teacher.getByPlaceholder('Type a message...').fill('Hello from E2E teacher');
    await teacher.getByRole('button', { name: 'Send', exact: true }).click();
    await expect(bubble(teacher, 'Hello from E2E teacher')).toBeVisible();
    // ekhono keu pore ni, tai read tick (✓✓) nai
    await expect(teacher.locator(TICK_READ)).toHaveCount(0);
  });

  await test.step('alumni reload chhara live message + unread badge pay', async () => {
    const contact = contactBtn(alumni, 'E2E Teacher');
    await expect(contact).toContainText('Hello from E2E teacher');
    await expect(contact.locator('span.bg-purple-600')).toHaveText('1');
  });

  await test.step('alumni chat khulle teacher-er message ✓✓ (read) hoy', async () => {
    await contactBtn(alumni, 'E2E Teacher').click();
    await expect(bubble(alumni, 'Hello from E2E teacher')).toBeVisible();
    await expect(teacher.locator(TICK_READ)).toBeVisible(); // live read receipt
  });

  await test.step('alumni reply dile teacher live pay', async () => {
    await alumni.getByPlaceholder('Type a message...').fill('Reply from E2E alumni');
    await alumni.getByRole('button', { name: 'Send', exact: true }).click();
    await expect(bubble(teacher, 'Reply from E2E alumni')).toBeVisible();
  });

  await teacherCtx.close();
  await alumniCtx.close();
});

test.describe('Student role (UI)', () => {
  test.use({ storageState: authFile('student') });

  test('TC-E7 student alumni-network-e "Request Mentorship" dekhe, "Connect" na', async ({ page }) => {
    await page.goto('/dashboard/alumni-network');
    await expect(page.getByRole('button', { name: 'Request Mentorship' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Connect', exact: true })).toHaveCount(0);
  });

  test('TC-E8 student-er kono relation nai -> Messages-e "No contacts yet"', async ({ page }) => {
    await page.goto('/dashboard/messages');
    await expect(page.getByText('No contacts yet')).toBeVisible();
  });
});