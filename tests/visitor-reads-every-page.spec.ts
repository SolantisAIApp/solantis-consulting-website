import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  { path: '/', heading: `let's make` },
  { path: '/about', heading: 'About Me. Who I Am.' },
  { path: '/services', heading: 'Services. What I Do.' },
  { path: '/projects', heading: 'Projects. My Work in Progress.' },
  {
    path: '/contact',
    heading: `Contact. Let's Build the Future Together.`,
  },
];

const SCREENS = [
  { width: 390, height: 844, bookingButton: 'Book a call' },
  { width: 1280, height: 800, bookingButton: 'Book a free call' },
];

// scripts and videos of other companies: kept out of the analytics, and
// their own errors aren't the site's errors
const OTHER_COMPANIES = new RegExp(
  [
    'googletagmanager\\.com',
    'youtube(-nocookie)?\\.com',
    'ytimg\\.com',
    '_vercel/speed-insights',
  ].join('|'),
);

async function readServerHtml(page: Page, html: string) {
  const content = await page.evaluate((source) => {
    const parsed = new DOMParser().parseFromString(source, 'text/html');
    const headings = [...parsed.querySelectorAll('h1')].map(
      (heading) => heading.textContent,
    );
    return { headings, text: parsed.body.textContent };
  }, html);
  return content;
}

for (const { path, heading } of PAGES) {
  for (const { width, height, bookingButton } of SCREENS) {
    test(`a visitor reads ${path} at ${String(width)} px and reaches me from it`, async ({
      page,
      request,
    }) => {
      const browserErrors: string[] = [];
      page.on('pageerror', (error) => browserErrors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text());
      });
      await page.route(OTHER_COMPANIES, (route) => route.fulfill({ body: '' }));
      await page.setViewportSize({ width, height });

      const response = await request.get(path);
      expect(response.status()).toBe(200);
      const server = await readServerHtml(page, await response.text());
      expect(server.headings).toEqual([heading]);
      for (const text of ['Work', 'Services', 'About', 'Book a free call']) {
        expect(server.text).toContain(text);
      }

      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(heading);
      await expect(page.getByRole('contentinfo')).toBeVisible();

      await page
        .getByRole('banner')
        .getByRole('link', { name: bookingButton, exact: true })
        .click();
      await expect(page).toHaveURL('/contact');
      await expect(page.getByPlaceholder('Email')).toBeVisible();
      expect(browserErrors).toEqual([]);
    });
  }
}
