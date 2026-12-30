# Solantis Consulting website

The website of Solantis Consulting at alexhepburn.dev. It shows CEOs and founders what Solantis
Consulting does for their business and leads them to book a free call.

Git mode: PR workflow

## Commands

Next.js with pnpm on Node 26. Claude may install packages without asking.

- Install: `pnpm install`
- Run locally: `pnpm dev`
- Build: `pnpm build`
- Test everything: `pnpm test` (Playwright in a real browser, on the development server, because a
  production build needs the database)
- Test one: `pnpm exec playwright test <file> -g "<test name>"`
- Lint: `pnpm lint`
- Format: `pnpm format`. Check only: `pnpm format:check`
- Type check: `pnpm type-check`

## Architecture

- `app/(portfolio)/`: the pages (Home, About, Projects, Services, Contact). Next.js renders them
  on Vercel.
- `components/ui/`: the shared parts, such as the button, card, carousel, flip card and heading.
- `lib/data.ts` reads the page texts through Prisma from a Supabase Postgres database.
  `lib/action.ts` validates a contact form message and stores it in the same database.
- `lib/github.ts` reads commit data from the GitHub API for the Projects page.
- `app/(portfolio)/layout.tsx` loads Google Tag Manager and Vercel Speed Insights on every page.

## Vocabulary

- Booking button: a button labeled "Book a free call". It leads to the Book a call page.
- Two-part heading: a heading of two short sentences, such as "Services. What I do."

## Design references

- Page layouts: the mockup in `design/mockup/` in this repo, one HTML file per page under
  `pages/`. Each page is built to match its mockup page.
- Look and motion: the Solantis app, in the `frontend/` folder of the `solantis` repo.
  - Colors, spacing and radii: `src/app/globals.css`
  - Geist font: `src/app/layout.tsx`
  - Sun logo: `public/icon.png`, shown by `src/components/logo.tsx`
  - All parts on one page: `design/design-system-reference.html`
  - Motions: `design/motion-reference.html`
- When the two differ, the mockup decides the layout and the Solantis app decides the style.

## Tests

- Keep tests lean. Each release adds one plan-scope test, not five. This overrides the number in
  the global rules, everywhere they name it.
- Plan-scope tests live in `tests/`.
- Test datasets: none. The tests read the pages the site serves.

## Project rules

- Every text and every visual needs the owner's yes before it goes on the site. The spec of a
  page lists each one.
- Site copy speaks as "I". It shows no prices and doesn't name the consultancy the owner
  worked for.
- Every page leads to the booking button.
- Everything built here is designed for SEO and AI search.

## Release

- The version is the `version` field in `package.json`.
- Release checks: none.
- The merge of the release PR makes Vercel build `main`. The owner puts that build live in
  Vercel. Claude never deploys.
