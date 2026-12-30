# Solantis Consulting website

The website of Solantis Consulting, an AI consultancy: [alexhepburn.dev](https://alexhepburn.dev).

Built with Next.js, TypeScript and Tailwind CSS, and hosted on Vercel.

## Texts

Texts that change between releases, such as the questions and answers, live in
[Sanity](https://www.sanity.io). All other texts are in the code.

- **Change a text:** edit it in the [Studio](https://solantis-consulting.sanity.studio) and publish it. A
  webhook in Sanity then calls `/api/texts-changed`, and the site shows the new text within seconds.
  The webhook calls only the live site, so a Vercel preview shows a published change after its next build.
- **See a draft on the site:** switch on Draft Mode with the eye icon in the Vercel toolbar.
- **Run the Studio locally:** `pnpm --dir studio dev`
- **Put a change to the Studio online:** `pnpm --dir studio run deploy`

The site needs two environment variables for this:

- `SANITY_API_READ_TOKEN`: a Sanity token that can only read. The server reads drafts with it. Without it,
  Draft Mode shows the published texts.
- `SANITY_WEBHOOK_SECRET`: the secret of the webhook. The site accepts only calls signed with it. Without
  it, a published change appears only after the next build.

## License

[MIT](./LICENSE)
