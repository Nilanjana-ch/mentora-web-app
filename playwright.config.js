import { defineConfig } from '@playwright/test';

export default defineConfig({
  globalSetup: './e2e/global-setup.js',
  testDir: './e2e',
  timeout: 60000,
  workers: 1,
  fullyParallel: false,
  reporter: [['list'], ['html', { open: 'never' }]],
    use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    launchOptions: {
      slowMo: Number(process.env.SLOWMO || 0), // demo-te dhire chalate
      args: [
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-background-timer-throttling',
      ],
    },
  },
  webServer: [
    {
      // backend: NODE_ENV=test, DB mentora_test, mail/scheduler off
      command: 'npm run e2e:server',
      cwd: '../mentora-server',
      url: 'http://localhost:5000',
      reuseExistingServer: false,
      timeout: 60000,
    },
        {
      // frontend (production build): better-auth ke mentora_test DB-te point kore
      command: 'npm run start',
      url: 'http://localhost:3000/auth/login',
      reuseExistingServer: false,
      timeout: 120000,
      stdout: 'pipe',
      stderr: 'pipe',
      env: { AUTH_DB_NAME: 'mentora_test', E2E_NO_RATE_LIMIT: '1' },
    },
  ],
});