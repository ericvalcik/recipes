# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js 16 caveat

`AGENTS.md` (above) is load-bearing — this project pins **Next.js 16.2.6** and **React 19.2.4**, both of which postdate most training data. APIs, file conventions, and defaults differ from Next.js 13/14/15. Before writing or modifying anything that touches Next.js APIs (routing, metadata, fonts, image, caching, server actions, middleware, config), read the relevant page in `node_modules/next/dist/docs/` (top-level index at `node_modules/next/dist/docs/index.md`, App Router docs under `01-app/`). Heed deprecation notices.

## Commands

Package manager is **pnpm** (see `pnpm-workspace.yaml`, `pnpm-lock.yaml`). Do not introduce npm/yarn lockfiles.

```bash
pnpm dev      # next dev — local dev server on :3000
pnpm build    # next build — production build
pnpm start    # next start — serve the production build
pnpm lint     # eslint (flat config in eslint.config.mjs)
```

There is no test runner configured.

## Stack & conventions

- **App Router only** — code lives in `app/`. `app/layout.tsx` is the root layout; `app/page.tsx` is the landing route. No `pages/` directory.
- **Tailwind CSS v4** via `@tailwindcss/postcss` (see `postcss.config.mjs`). Tailwind is imported in `app/globals.css` with `@import "tailwindcss";` and theme tokens are declared inline via `@theme inline { ... }` against CSS custom properties — this is the v4 pattern, not the v3 `tailwind.config.{js,ts}` pattern. Do not add a `tailwind.config.*` file unless you have a reason the v4 inline-theme approach can't cover.
- **TypeScript strict** mode is on. Path alias `@/*` resolves to the repo root (`tsconfig.json`).
- **ESLint flat config** extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`. The default ignores from `eslint-config-next` are re-applied explicitly in `eslint.config.mjs`.
- **Fonts** are loaded via `next/font/google` (Geist + Geist Mono) in `app/layout.tsx` and exposed as CSS variables `--font-geist-sans` / `--font-geist-mono`, then mapped into Tailwind's `--font-sans` / `--font-mono` in `globals.css`.
- `pnpm-workspace.yaml` exists but only declares `ignoredBuiltDependencies` (sharp, unrs-resolver) — there are no workspace packages.
