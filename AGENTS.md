# AGENTS.md

This repository serves the static retirement page at open-agents.dev. Open Agents has been retired in favor of [eve](https://github.com/vercel/eve); the page points visitors to eve templates.

## Layout

- `apps/web`: Next.js app with a single landing page. `app/page.tsx` renders `components/landing/hero.tsx`, which composes the landing sections in `components/landing/` (nav, app mockup, features, template bento, footer). The design and styling are kept from the original Open Agents landing page; `app/globals.css` holds the `--l-*` landing tokens.
- `app/links.ts`: all outbound links and the eve install commands. Update links there.
- `next.config.ts`: redirects for every route the Open Agents app served (`/deploy-your-own` and `/get-started` go to eve; app routes go to `/`).
- `app/robots.ts`, `app/sitemap.ts`, and `public/llms.txt` describe the site for crawlers and agents.

There is no auth, database, API, or sandbox code. Do not reintroduce it.

## Commands

```bash
pnpm dev         # Run the page locally
pnpm run ci      # Required: format check, lint, typecheck, and build
pnpm fix         # Lint fix and format
```
