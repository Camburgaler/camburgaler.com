# Cameron Chrobocinski's personal website

The source for [camburgaler.com](https://camburgaler.com), built with [Next.js](https://nextjs.org) (App Router), React, and TypeScript.

## Pages

- `/` — about me, plus a live list of my GitHub projects. Repo metadata and language breakdowns are proxied through local API routes (`/api/[repo]/metadata`, `/api/[repo]/languages`), which only allowlist the repos shown on the homepage.
- `/lhc` — interactive demo of the CLI Latin Hypercube Point Sampler, backed by an API hosted on [Render](https://render.com).
- `/blog` — blog index, with posts as markdown files in `src/content/blog/` (frontmatter: title, date, description, tags, optional `draft: true` to keep a post unpublished), prerendered per post at `/blog/<slug>`, plus an RSS feed at `/blog/rss.xml`. Blog content is spell-checked (cspell) and markdown-linted (markdownlint-cli2) in CI via `npm run lint:content` — see `cspell.json` for the project word list.

## Development

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Environment variables

- `GITHUB_PAT` (optional) — a GitHub token used server-side by the `/api/[repo]/*` routes to raise rate limits and read private repos. Never exposed to the client.
- `RESEND_API_KEY` — API key from [Resend](https://resend.com), used server-side by the `/api/contact` route to deliver contact-form emails.
- `CONTACT_FROM` — verified sender address on your domain, e.g. `contact@camburgaler.com` (the domain must be verified in Resend, see the Resend dashboard).
- `CONTACT_EMAIL` — the mailbox that contact-form emails are delivered to (e.g. your `@camburgaler.com` address; received via the domain's MX).

## Credits

- Icon: original SVG (terminal prompt), `src/app/icon.svg` — no attribution required
