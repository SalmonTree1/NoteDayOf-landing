# AGENTS.md — notedayof landing

## What this repo is

Static marketing landing for notedayof. The authenticated app lives in another repo at
https://notedayof-app.pages.dev/. This repo builds and deploys ONLY https://notedayof.pages.dev/.

## Commands

- `bun run dev` — Vite dev server
- `bun run typecheck` — `tsc --noEmit`
- `bun run build` — Vite build + static prerender (`scripts/prerender.ts`) into `dist/`
- `bun run deploy` — `bun run build && bunx wrangler pages deploy dist --project-name notedayof --branch=main`
- No test or lint runner exists.

## Never

- Do not touch the app repo, Hono Worker, Clerk, D1, or `notedayof-app.pages.dev`.
- Do not run `wrangler pages project create` or pass `--force`; Pages project `notedayof`
  already exists and the first deploy overwrites its placeholder.
- No auth, Clerk, API calls, trackers, secrets, client env vars, or `dangerouslySetInnerHTML`.
  Only two outbound origins: `https://notedayof-app.pages.dev` and
  `https://github.com/SalmonTree1` (both with `rel="noopener noreferrer"`).
- No "AI-powered", "synergy", "gamified", "social network", "supercharge", "seamless",
  "revolutionize", pricing, fake stats, fake testimonials, streaks, or dark patterns.
- Never import `geist/font/*` (next/font/local breaks Vite); use
  `geist/css/{sans,mono,pixel}.css`.

## Visual invariants (`src/index.css` is the single source of truth)

Dark default: `--surface #111111`, `--panel #161617`, `--field #27272a`, `--pill #2c2c2f`,
`--line #262626`, `--ink #f4f4f5`, `--muted #a1a1aa`, `--faint #71717a`,
`--accent #a8322c`, `--danger #e06a63`, `--on-accent #ffffff`. Exact light overrides
live in the same file. `color-scheme: dark` on `:root`. Tailwind v4 via
`@tailwindcss/vite`, no `tailwind.config`.
One red accent only (`#a8322c`): primary CTA + `Today` urgency dot. No gradients, neon,
second accent, or heavy drop shadows. Geist Sans for copy, Geist Mono for dates/indexes/
countdowns, Geist Pixel sparingly for the brand/hero stamp.
`<main>` animates opacity only — never `transform` on a container holding
`position: fixed` elements. Max 2–3 animated effects across the page, all disabled under
`prefers-reduced-motion`.

## Code organization

- Small and flat (~10–12 files): `Shell.tsx`, `Hero.tsx`, `Mockups.tsx`, `Sections.tsx`,
  `ui/{button,badge,card}.tsx`, `scripts/prerender.ts`. No barrel `index.ts` chains,
  classes, registries, or event buses. Explicit typed props; extract helper only on 3rd use.
- 2-space indent, double quotes, semicolons in TSX. Keep built JS <250 KB gzipped.
- `index.html` holds real `<title>`, description, `og:*` (1200×630 `public/og.png`),
  `og:url=https://notedayof.pages.dev/`, twitter card, canonical, favicon. Prerender full
  semantic HTML into `dist/index.html` at build.

## Working protocol

- Before writing layout code, inspect reference sites (Linear, Ferndesk, Notara) in a real
  browser (Playwright MCP, 1440px + 390px) and extract signals; never clone.
- State which files will change and why in ≤5 bullets before multi-file edits. Pause and
  ask before changing copy angle, motion choices, adding dependencies, or deploying.
- Verify: `typecheck`, `build`, `dist/index.html` contains hero copy + OG tags, 375px/1280px
  no horizontal scroll, reduced-motion. After deploy: curl production URL for OG tags,
  `github.com/SalmonTree1`, placeholder gone, and `notedayof-app.pages.dev` still 200.
