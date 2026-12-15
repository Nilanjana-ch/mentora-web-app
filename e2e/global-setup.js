import * as nextEnv from '@next/env';
import { MongoClient, ObjectId } from 'mongodb';
import { chromium } from '@playwright/test';
import fs from 'fs';
import { accounts, PASSWORD, authFile } from './accounts.js';

const BASE = 'http://localhost:3000';
const TEST_DB = 'mentora_test'; // SAFETY: hardcoded, asol DB-te kokhono na
const E2E_EMAIL = /^e2e-.*@test\.local$/;

// purono e2e account + tader data muche fele
async function cleanDb() {
  const load = nextEnv.loadEnvConfig ?? nextEnv.default.loadEnvConfig;
  load(process.cwd());

  const client = new MongoClient(process.env.AUTH_DB_URI);
  await client.connect();
  try {
    const db = client.db(TEST_DB);
    const users = await db.collection('user').find({ email: E2E_EMAIL }).toArray();
    const strIds = users.map((u) => String(u._id));
    const anyIds = [...strIds, ...users.map((u) => new ObjectId(u._id))];

    await db.collection('account').deleteMany({ userId: { $in: anyIds } });
    await db.collection('session').deleteMany({ userId: { $in: anyIds } });
    await db.collection('user').deleteMany({ email: E2E_EMAIL });
    await db.collection('posts').deleteMany({ authorEmail: E2E_EMAIL });
    await db.collection('requests').deleteMany({
      $or: [{ studentEmail: E2E_EMAIL }, { recipientEmail: E2E_EMAIL }],
    });
    await db.collection('connections').deleteMany({
      $or: [{ fromEmail: E2E_EMAIL }, { toEmail: E2E_EMAIL }],
    });
    await db.collection('messages').deleteMany({
      $or: [{ from: E2E_EMAIL }, { to: E2E_EMAIL }],
    });
  } finally {
    await client.close();
  }
}

export default async function globalSetup() {
  await cleanDb();
  fs.mkdirSync('e2e/.auth', { recursive: true });

  const browser = await chromium.launch();
  try {
    for (const [role, a] of Object.entries(accounts)) {
      const context = await browser.newContext();
      const page = await context.newPage();

      // asol signup page diye account banano
      await page.goto(`${BASE}/auth/signup`);
      await page.getByPlaceholder('Your full name').fill(a.name);
      await page.getByPlaceholder('you@example.com').fill(a.email);
      await page.getByPlaceholder('Enter your password').fill(PASSWORD);
      await page.getByText(a.role, { exact: true }).click();
      await page.getByRole('button', { name: 'Sign up' }).click();

      await page.getByText('Account created. Welcome aboard!').waitFor({ timeout: 30000 });
      await page.waitForURL((u) => u.pathname === '/', { timeout: 30000 });

      const token = await page.evaluate(() => localStorage.getItem('bearer_token'));
      if (!token) throw new Error(`Signup holo kintu bearer_token save hoy ni (${role})`);

      await context.storageState({ path: authFile(role) });
      await context.close();
    }
  } finally {
    await browser.close();
  }
}