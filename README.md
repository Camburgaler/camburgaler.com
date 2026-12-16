# Cameron Chrobocinski's personal website

The source for [camburgaler.com](https://camburgaler.com), built with [Next.js](https://nextjs.org) (App Router), React, and TypeScript.

## Pages

- `/` — about me, plus a live list of my GitHub projects. Repo metadata and language breakdowns are proxied through local API routes (`/api/[repo]/metadata`, `/api/[repo]/languages`), which only allowlist the repos shown on the homepage.
- `/lhc` — interactive demo of the CLI Latin Hypercube Point Sampler, backed by an API hosted on [Render](https://render.com).

## Development

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Environment variables

- `GITHUB_PAT` (optional) — a GitHub token used server-side by the `/api/[repo]/*` routes to raise rate limits and read private repos. Never exposed to the client.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — SMTP credentials used by the `/api/contact` route to deliver contact-form emails (e.g. Gmail: host `smtp.gmail.com`, port `587`, and an app password as `SMTP_PASS`).
- `CONTACT_EMAIL` — the mailbox that contact-form emails are delivered to.

## Credits

- Icon: pngtree
