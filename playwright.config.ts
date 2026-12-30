import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  // the folder of the tests to run, such as a branch's spec tests
  testDir: process.env.PLAYWRIGHT_TEST_DIR ?? './tests',
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
  },
  // the development server, because a production build reads the database
  webServer: {
    command: `pnpm dev --port ${PORT}`,
    url: `${BASE_URL}/contact`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
