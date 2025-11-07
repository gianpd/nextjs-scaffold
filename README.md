# Secret Labs Starter (Bun + Next.js + shadcn/ui + Clerk)

Premium, batteries‑included scaffold for interplanetary projects.

## Stack
- Runtime: **Bun** (pinned via `.bun-version`)
- Framework: **Next.js** App Router
- UI: **shadcn/ui** (local components) + Tailwind
- Auth: **Clerk** (App Router + middleware)

## Quickstart

```bash
git clone <your-fork-url> secret-labs-starter
cd secret-labs-starter

# Ensure the right Bun version
bun --version
bun run check:runtime

# Install deps
bun install

# Copy env and set your keys
cp .env.example .env

# Dev
bun run dev
```

Then visit http://localhost:3000

## Clerk setup
1. Create a Clerk application and obtain `CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.
2. Put them into `.env`.
3. Adjust `middleware.ts` matchers if you need public routes (e.g. `/`, `/sign-in`, `/sign-up`).

## shadcn/ui
- Components are local to `components/ui/*`. Extend variants using `class-variance-authority` and `cn()` util.
- Design tokens (Tailwind) live in `tailwind.config.ts` and `app/globals.css`.

## Production
- Build: `bun run build`
- Start: `bun run start`
- CI enforces Bun version, type checks, lint, and build.

## Notes
- Server-first by default; only use client components where interactivity is required.
- Secrets stay on the server; never import server envs in client components.
