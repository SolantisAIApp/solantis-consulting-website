# Solantis Consulting website

The website of Solantis Consulting, live at [alexhepburn.dev](https://alexhepburn.dev). It shows CEOs
and founders what Solantis Consulting does for their business and leads them to book a free call.

The live pages still show a personal portfolio. The design of the business website is the mockup in
[design/mockup](./design/mockup), and the pages are rebuilt to match it.

## How it works

- Next.js renders the pages on Vercel. The styles use Tailwind CSS, and the animations use Framer
  Motion.
- Prisma reads the page texts from a Supabase Postgres database. The contact form saves its messages
  in the same database.
- Google Tag Manager and Vercel Speed Insights measure visits and speed.

## Run it

You need Node 26 and pnpm. Create `.env.local` with these values:

- `DATABASE_URL`: the address of the Postgres database. Home, Services and the page of each project
  need it, and so does `pnpm build`.
- `GITHUB_ACCESS_TOKEN`: a GitHub token that reads the commits shown on the Projects page.

```bash
pnpm install
pnpm exec prisma generate
pnpm dev
```

Open http://localhost:3000.

To see the mockup, start a local server and open http://127.0.0.1:8765:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory design/mockup
```

## Test it

- `pnpm test` opens the Contact page in a real browser and checks that the header, the form and the
  footer show. Install the browser once with `pnpm exec playwright install chromium`.
- `pnpm lint`, `pnpm format:check` and `pnpm type-check` check the code.

To run the code checks and a secret scan before each commit, install
[pre-commit](https://pre-commit.com) and run `pre-commit install` once. GitHub runs the same checks and
the browser test on every PR.

## License

[MIT](./LICENSE)
