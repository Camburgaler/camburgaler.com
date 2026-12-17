---
title: "Building this blog"
date: "2026-12-17"
description: "How the blog on this site works under the hood: markdown content files, static generation with revalidation, and an RSS feed in a Next.js App Router app."
tags: ["nextjs", "webdev"]
---

This site is a [Next.js](https://nextjs.org) App Router application, and its blog is deliberately boring technology: a folder of markdown files, static generation, and a route handler for RSS. This post is a quick tour of how that works, for anyone building something similar.

## Content as files

Posts live in `src/content/blog/*.md`. Each file starts with YAML frontmatter:

```md
---
title: "Building this blog"
date: "2026-12-17"
description: "How the blog works under the hood."
tags: ["nextjs", "webdev"]
---

Body text in **markdown**.
```

A small server module (`src/app/lib/server/blog.ts`) reads the directory, parses the frontmatter with `js-yaml`, and returns post metadata plus raw markdown. Because content is just files in the repo, writing a post is a commit — no CMS, no database.

## Pages

- `/blog` is a server component that lists posts, newest first.
- `/blog/[slug]` uses `generateStaticParams` so every post is prerendered at build time, plus `generateMetadata` for per-post titles and descriptions.
- Both pages set `export const revalidate = 3600`, so new posts appear within an hour of merging without a full rebuild of unchanged pages.

Post bodies render through a remark → rehype → React pipeline (`markdownToJsx`), which turns the markdown into React elements at render time. Links in posts open in a new tab by default.

## RSS

`/blog/rss.xml` is a route handler that reads the same content directory and emits an RSS 2.0 feed (with full content in `content:encoded`). It shares the 1-hour revalidation, so the feed stays in sync with the posts.

## Takeaways

- Content-in-git plus SSG + ISR is a great fit for a low-volume personal blog: no infrastructure to run, and deploys are just git pushes.
- Keep the rendering pipeline simple (remark/rehype) — it runs fine in React Server Components, no client JS needed for reading.
- If the post volume ever grows, the same `getPosts()` helpers make it easy to add pagination, tags pages, or search later.
