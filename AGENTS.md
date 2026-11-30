# AGENTS.md

This repository serves the static retirement page at open-agents.dev. Open Agents has been retired in favor of [eve](https://github.com/vercel/eve); the page points visitors to eve templates.

## Layout

- `apps/web`: Next.js app with a single page (`app/page.tsx`), `robots.ts`, `sitemap.ts`, and `public/llms.txt`. `next.config.ts` permanently redirects every other path to `/`.
- `app/links.ts`: all outbound links and the coding-agent prompt. Update links there.

There is no auth, database, API, or sandbox code. Do not reintroduce it.

## Commands

```bash
pnpm dev         # Run the page locally
pnpm run ci      # Required: format check, lint, typecheck, and build
pnpm fix         # Lint fix and format
```
