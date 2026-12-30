import { defineConfig, devices } from '@playwright/test';

const PORT = '3100';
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
  // a production build, which is what visitors get, without a database address
  // and without the token that reads drafts
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    env: { DATABASE_URL: '', SANITY_API_READ_TOKEN: '' },
    url: `${BASE_URL}/contact`,
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
