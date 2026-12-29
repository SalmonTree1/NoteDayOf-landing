<a id="readme-top"></a>

<div align="center">
  <img src="images/favicon.svg" alt="NoteDayOf logo" width="84" height="84" />

  <h1>NoteDayOf — Landing Page</h1>

  <p>
    <strong>A static marketing page for NoteDayOf: a private virtual notebook that helps you remember the small details, not just their birthdays, bringing people closer together.</strong>
  </p>

  <p>
    <a href="https://notedayof.pages.dev/">Live Deployment</a>
    &middot;
    <a href="https://github.com/SalmonTree1/notedayof">Source</a>
    &middot;
    <a href="https://github.com/SalmonTree1">Made by SalmonTree1</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>

- [Overview & Why](#overview--why)
- [Micro Features](#Micro-features)
- [Supported Platforms & Targets](#supported-platforms--targets)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration & Environment Variables](#configuration--environment-variables)
- [Architecture & Project Structure](#architecture--project-structure)
- [Development, Testing & Quality](#development-testing--quality)
- [Deployment & Infrastructure](#deployment--infrastructure)
- [Security, Privacy & Data Handling](#security-privacy--data-handling)
- [Troubleshooting & FAQ](#troubleshooting--faq)
- [Roadmap & Known Limitations](#roadmap--known-limitations)
- [Contributing & Support](#contributing--support)
- [License & Acknowledgments](#license--acknowledgments)

</details>

---

## Overview & Why

Forgetting a close friend's birthday creates quiet guilt, and a panicked midnight "HBD!!" text rarely sounds like you. NoteDayOf is a minimalist web app built around the opposite idea: keep real context beside each name, and make every wish a one-tap action without it becoming a second job.

This repository builds and deploys **only the public marketing landing page** at https://notedayof.pages.dev/. It is deliberately static: no authentication, no database, no API requests, no trackers, and no secrets. Visitors who click a CTA are sent to the separately deployed, authenticated application at https://notedayof-app.pages.dev/. The landing page never calls that app's API and never hardcodes a real user's link.

- **Target audience:** Thoughtful, busy people who want to show up for friends without a bloated social product, streaks, or a feed to scroll.
- **Core stack / surfaces:** React 19 + Vite 8 + TypeScript 5.9 (strict) + Tailwind CSS v4 via `@tailwindcss/vite` + Geist fonts, prerendered to static HTML and hydrated with `react-dom/client`. Deployed as a static Cloudflare Pages site.
- **Non-goals:** No auth code, no Clerk, no D1, no Worker, no pricing tiers, no fake stats or testimonials, no unnecessary pages, no client-side API calls, no third-party trackers, and no `dangerouslySetInnerHTML`.

> **Scope note:** Documentation here covers this landing repository only. Product behavior described in the marketing copy (reminder schedule, magic links, pending inbox, calendar feed) refers to the separate application repo; this site renders static previews and screenshots of it.

## Micro Features

- **Static-first prerendering:** `scripts/prerender.ts` uses `react-dom/server`'s `renderToStaticMarkup` to write the full semantic markup into `dist/index.html` at build time. Crawlers and social unfurlers receive hero copy, headings, and all `og:*` / `twitter:*` / canonical tags without executing JavaScript. `src/main.tsx` then attaches `hydrateRoot`.
- **Centered Geist Pixel hero:** The single `<h1>` uses Geist Pixel and is animated once on page load with ReactBits `BlurText` (`src/components/bits/BlurText.tsx`, `trigger="load"`, three line groups staggered by 100 ms, blur 6 px). Geist Sans carries all body copy; Geist Mono carries eyebrows, tags, dates, and metadata. Tight `leading-[0.92]` keeps the stacked lines compact.
- **Vortex background:** A rotating spiral of points behind the hero (`src/components/bits/Vortex.tsx`), adapted from `ln-dev7/threecn`'s MIT-licensed Vortex (published on 21st.dev). Core color comes from `--accent`, rim from `--faint`; the module is dynamically imported after mount so Three.js / React Three Fiber load in a separate chunk. Edge-faded with a radial mask and frozen under reduced motion.
- **Magic UI theme toggler:** `AnimatedThemeToggler` in `src/components/ui/animated-theme-toggler.tsx` switches between the exact dark and light token sets using the View Transitions API with a circular clip-path reveal. Preference persists in `localStorage["notedayof-theme"]`, and an inline bootstrap script in `index.html` applies `data-theme` before paint to avoid a flash on reload.
- **Expanding pill buttons:** `Button` in `src/components/ui/button.tsx` grows its inline padding on hover/focus (16px → 24px for `md`, 12px → 18px for `sm`) via `.pill-expand` in `src/index.css`, only on hover-capable devices with no reduced-motion preference.
- **Feature reveal folder:** ReactBits `FolderFloat` (`src/components/bits/FolderFloat.tsx`, `src/components/bits/FolderFloat.css`) opens on click/tap (works on touch and keyboard) and springs out feature pills: Context Scratchpad, Gift Vault, Reminder Rules, Leap-day care, Link · Pending Inbox, and Private .ics feed. Zero-gravity physics is disabled for calm.
- **Auto-shuffling screen deck:** ReactBits `CardSwap` (`src/components/bits/CardSwap.tsx`, `src/components/bits/CardSwap.css`) cycles five product screenshots every 3.2 seconds without user input. The first click pauses autoplay and hands control to the user (click or drag). Each `<img>` is wrapped in Magic UI `BlurFade` (`src/components/ui/blur-fade.tsx`). Under reduced motion the deck is replaced by a single static image.
- **Flickering grid footer:** Magic UI `FlickeringGrid` (`src/components/ui/flickering-grid.tsx`) renders a low-contrast dot canvas behind `notedayof` / `Dates worth keeping.` / `Made by SalmonTree1`, edge-faded with a radial mask and static under reduced motion.
- **No section numbering:** Section headers use plain mono labels with a right-aligned meta tag and hairline bottom border; steps and screen captions are unnumbered.
- **Accessibility & motion discipline:** One `<h1>`, semantic `<header>` / `<main>` / `<section>` / `<footer>`, visible focus rings via `--ring`, descriptive `alt` text on every product screenshot, and full reduced-motion support across every animated component.

## Supported Platforms & Targets

| Surface / Target | Status    | Minimum Requirements & Notes                                                        |
| :--------------- | :-------- | :---------------------------------------------------------------------------------- |
| Web (Chromium)   | Supported | Verified in headless Chrome for Testing 161 at 375px and 1280/1440px                |
| Web (Firefox)    | [WIP]     | Not visually verified; View Transitions / WebGL2 behavior needs a manual check       |
| Web (Safari)     | [WIP]     | Not visually verified; WebGL2 + View Transitions support needs a manual check        |
| Cloudflare Pages | Supported | Static `dist/` deployment to project `notedayof`, branch `main`                      |
| Local dev (Bun)  | Supported | Bun >= 1.5 (also works with npm/Node for Vite, but Bun is the documented workflow)  |
| CLI              | N/A       | No distributed CLI; only local `bun run` scripts                                     |
| API / Worker     | N/A       | This repo contains no Worker, API routes, or backend                                |
| Desktop / Mobile | N/A       | Responsive web only; no native installers                                            |

## Quick Start

Shortest path from a clean checkout to a running local site:

> **Prerequisites:** [Bun](https://bun.sh) `>=1.5`, Git, and network access for `bun install`.

```bash
git clone https://github.com/SalmonTree1/notedayof-landing.git
cd notedayof-landing
bun install
bun run dev
```

Vite prints the local URL (typically `http://localhost:5173`). To produce the deployable static output, run `bun run build`.

## Installation

### Build From Source

```bash
git clone https://github.com/SalmonTree1/notedayof-landing.git
cd notedayof-landing
bun install
bun run typecheck
bun run build
```

`bun run build` performs two steps:

1. `vite build` — bundles React + CSS + Geist font files into `dist/`.
2. `bun scripts/prerender.ts` — renders `<App />` to static HTML and replaces `<div id="root"></div>` in `dist/index.html` with the full markup.

Dependencies are exact-pinned in `package.json` (no `^` ranges). `bun.lock` is committed. There are no package-manager global installs, desktop installers, or mobile binaries.

## Usage

### Local Development

1. Run `bun run dev` and open the Vite URL.
2. Use the sticky header links (`How it works`, `What we skip`, `Screens`) to jump to sections; there is no router, only in-page anchor links.
3. Toggle dark/light with the sun/moon button in the header. The choice is saved under `localStorage["notedayof-theme"]` and restored before paint on reload.
4. Hover or focus a pill CTA to see its width expand.
5. Click the folder to reveal feature pills; click a pill to select it (the folder closes).
6. Watch the screen deck auto-shuffle; click any card to pause autoplay and take manual control (click or drag).

### Inspecting the Prerendered Output

```bash
bun run build
grep -oE 'og:[a-z:]+|canonical|twitter:card' dist/index.html | sort -u
grep -c 'Helps you remember the small details' dist/index.html
```

`dist/index.html` must contain the complete hero copy, section headings, footer, and every meta/link tag before any JavaScript executes.

### Static Assets

- `images/favicon.svg` — brand mark used in this README and the app.
- `public/og.png` — 1200×630 card referenced as `https://notedayof.pages.dev/og.png`.
- `public/screens/*.webp` — five 1000px-wide WebP screenshots converted from the `designs/*.png` desktop mockups (`designs/` is gitignored). Total 68 KB across all five screens, loaded lazily behind `BlurFade`.

## Configuration & Environment Variables

**There are zero environment variables, `.env` files, client env vars, or secrets in this repository.** No config precedence rules are needed.

| Variable | Required | Default | Purpose |
| -------- | -------- | ------- | ------- |
| —        | No       | —       | None defined. The build is fully static and deterministic. |

Client-side state is limited to a single theme preference:

| Storage key                 | Written by                                     | Values         | Purpose                             |
| --------------------------- | ---------------------------------------------- | -------------- | ----------------------------------- |
| `notedayof-theme`           | `index.html` bootstrap + `AnimatedThemeToggler` | `light`/`dark` | Persists the user's theme choice    |

Fixed outbound destinations (no other external origins are requested by the page):

| Origin                                 | Used for                                                  |
| -------------------------------------- | --------------------------------------------------------- |
| `https://notedayof-app.pages.dev/`     | All CTA/nav links + favicon URL in `index.html`           |
| `https://github.com/SalmonTree1`       | Footer maker link (`Made by SalmonTree1`)                 |

Self-referential URLs (`https://notedayof.pages.dev/`, `https://notedayof.pages.dev/og.png`) are used for `og:url`, `og:image`, `twitter:image`, and canonical link.

## Architecture & Project Structure

```text
.
├── AGENTS.md                  # Repo invariants, visual tokens, working protocol
├── PROMPT.md                  # Original build brief and product truth reference
├── TEMPLATE.md                # Trimmed README skeleton (relevant sections only)
├── README.md                  # This document
├── index.html                 # Real <title>, description, og:*, twitter:*, canonical, favicon, theme bootstrap
├── package.json               # Exact-pinned dependencies and dev/build scripts
├── bun.lock                   # Committed lockfile
├── tsconfig.json              # Strict TS, noEmit, Bundler resolution
├── vite.config.ts             # @vitejs/plugin-react + @tailwindcss/vite
├── .gitignore                 # designs/, PROMPT.md, node_modules/, dist/
├── images/
│   └── favicon.svg            # Brand mark used in this README
├── public/
│   ├── og.png                 # 1200x630 Open Graph image
│   └── screens/               # 5 optimized WebP product screenshots (68 KB total)
├── scripts/
│   └── prerender.ts           # renderToStaticMarkup -> dist/index.html (~12 lines)
└── src/
    ├── main.tsx               # hydrateRoot(<App />) + index.css
    ├── App.tsx                # Shell + Hero + 5 content sections
    ├── index.css              # Design tokens, @theme mapping, view transitions, pill expansion, reduced motion
    ├── lib/
    │   └── utils.ts           # cn() class join helper (3 Magic UI consumers)
    └── components/
        ├── Shell.tsx          # Sticky header, APP_URL/GITHUB_URL constants, FlickeringGrid footer
        ├── Hero.tsx           # Centered BlurText hero + dynamic Vortex import + primary CTA
        ├── Sections.tsx       # HowItWorks, FeaturesFolder, Manifesto, ScreenSwap, FinalCta
        ├── ui/
        │   ├── button.tsx             # Minimal pill Button with expand-on-hover
        │   ├── animated-theme-toggler.tsx  # Magic UI AnimatedThemeToggler (data-theme adapted)
        │   ├── blur-fade.tsx          # Magic UI BlurFade (reduced-motion guarded)
        │   └── flickering-grid.tsx    # Magic UI FlickeringGrid (reduced-motion guarded)
        └── bits/
            ├── BlurText.tsx           # ReactBits BlurText (span root, single-copy a11y text)
            ├── CardSwap.tsx / .css    # ReactBits CardSwap (token overrides, no Unsplash default items)
            ├── FolderFloat.tsx / .css # ReactBits FolderFloat (physics off, click trigger)
            └── Vortex.tsx             # ln-dev7/threecn Vortex adapted to our tokens
```

### Data Flow

```text
src/App.tsx + src/index.css + index.html
        │  vite build (React plugin + Tailwind v4 plugin)
        ▼
dist/index.html (empty #root) + dist/assets/*
        │  bun scripts/prerender.ts -> renderToStaticMarkup(createElement(App))
        ▼
dist/index.html (full semantic HTML + meta tags)
        │  Cloudflare Pages static hosting
        ▼
Browser: crawler/social unfurler sees full HTML; createRoot().hydrateRoot() attaches interactivity
```

### State & Caching

- **Build-time:** All copy, section structure, and product screenshots are static.
- **Client-only:** Theme preference (`localStorage["notedayof-theme"]`), `AnimatedThemeToggler`'s View Transition, `CardSwap` autoplay/user-control state, `FolderFloat` open state, and Vortex's dynamic import.
- **No server state, no cache layer, no network fetches.**

### Design Tokens (`src/index.css` is the single source of truth)

| Token           | Dark (`:root`)   | Light (`[data-theme="light"]`) |
| --------------- | ---------------- | ------------------------------ |
| `--surface`     | `#111111`        | `#f7f7f4`                      |
| `--panel`       | `#161617`        | `#ffffff`                      |
| `--field`       | `#27272a`        | `#ebebe6`                      |
| `--pill`        | `#2c2c2f`        | `#dfdfd8`                      |
| `--line`        | `#262626`        | `#ddddd6`                      |
| `--ink`         | `#f4f4f5`        | `#18181b`                      |
| `--muted`       | `#a1a1aa`        | `#57575d`                      |
| `--faint`       | `#71717a`        | `#86868c`                      |
| `--accent`      | `#a8322c`        | `#a8322c`                      |
| `--accent-hover`| `#bc3a33`        | `#bc3a33`                      |
| `--danger`      | `#e06a63`        | `#c23b32`                      |
| `--ring`        | `#d2554d`        | `#d2554d`                      |
| `--on-accent`   | `#ffffff`        | `#ffffff`                      |
| `--row-hover`   | `rgba(255,255,255,0.015)` | `rgba(24,24,27,0.02)` |
| `color-scheme`  | `dark`           | `light`                        |

These are mapped into Tailwind v4 `@theme` tokens (`--color-surface`, `--font-sans`, `--font-mono`, `--font-pixel`, etc.) with no `tailwind.config` file. Geist CSS is imported from `geist/css/{sans,mono,pixel}.css` — **never** `geist/font/*`, which uses `next/font/local` and breaks Vite.

**Typography roles:** Geist Pixel is reserved for the big hero `<h1>`; Geist Sans for all normal text; Geist Mono for small tags, eyebrows, dates, and metadata.

**Motion inventory (all disabled under `prefers-reduced-motion: reduce`):**

| Effect | Source | Behavior |
| ------ | ------ | -------- |
| BlurText hero reveal | ReactBits | Runs once on load (`trigger="load"`), 3 line groups, blur 6px, staggered 100ms |
| Vortex spiral | ln-dev7/threecn | Rotating 3D point galaxy; lazy-loaded; static frame under reduced motion |
| AnimatedThemeToggler | Magic UI | View Transitions circular clip-path reveal (360ms); instant under reduced motion |
| Pill expansion | Local CSS | `padding-inline` 220ms on hover/focus for hover-capable devices |
| FolderFloat | ReactBits | Click/tap opens folder and springs out 6 feature pills (physics off) |
| CardSwap + BlurFade | ReactBits + Magic UI | Auto-shuffles 5 screenshot cards every 3.2s; first click hands control to user |
| FlickeringGrid | Magic UI | Low-contrast edge-masked dot canvas in footer; static frame under reduced motion |

### Build Output Budget (last measured)

| Artifact | Size (gzipped) |
| -------- | -------------- |
| Initial JS (`index-*.js` + Motion chunks + runtime) | ~158 KB |
| Lazy `Vortex-*.js` chunk (Three.js + React Three Fiber) | ~245 KB |
| CSS (`index-*.css`) | ~7 KB |
| Fonts (3 variable WOFF2 files) | ~180 KB raw |
| 5 product screenshots (WebP) | 68 KB total |

The initial critical bundle stays under the 250 KB gzipped target; the Three.js vortex is intentionally split into a non-blocking chunk. `[WIP]` Lighthouse / Core Web Vitals measurements have not been recorded.

## Development, Testing & Quality

```bash
bun install          # sync from bun.lock
bun run dev          # Vite dev server
bun run typecheck    # tsc --noEmit (strict)
bun run build        # vite build + static prerender
bun audit            # dependency vulnerability check
```

**There is no automated test runner or linter in this repo.** Verification is manual plus Playwright browser checks:

- `bun run typecheck` and `bun run build` exit 0 with zero errors.
- `bun audit` reports no vulnerabilities (110 packages last checked).
- `dist/index.html` contains full hero copy, `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`, `canonical`, favicon, and `github.com/SalmonTree1`.
- 375px and 1280px viewports: `document.documentElement.scrollWidth === window.innerWidth` (no horizontal scroll) and zero console/hydration errors.
- Dark and light themes: exact tokens, `color-scheme` switch, persistence across reload.
- `prefers-reduced-motion: reduce`: BlurText plain text, Vortex static, no CardSwap deck, no FlickeringGrid animation, pill expansion disabled.
- CardSwap front card advances every 3.2s untouched; first click switches status to `"Your turn · click or drag to shuffle"` and stops autoplay.
- All external links have `target="_blank" rel="noopener noreferrer"`.

Code conventions: 2-space indent, double quotes and semicolons in TSX, explicit typed props, small flat components, no barrel `index.ts` chains, no classes/registries/event buses, and extract a helper only on third use.

## Deployment & Infrastructure

Production is a static Cloudflare Pages site: https://notedayof.pages.dev/. The Pages project `notedayof` already exists on the maintainer's account; its first deployment overwrote the placeholder.

Exact one-shot deploy command (run only when ready):

```bash
bun install && bun run typecheck && bun run build && bunx wrangler pages deploy dist --project-name notedayof --branch=main
```

Rules:

- Do **not** run `wrangler pages project create` and do **not** pass `--force`.
- Do **not** change Worker secrets or `APP_URL` (`notedayof-app.pages.dev`); the landing origin is intentionally not CORS-allowlisted.
- If Wrangler reports missing auth, the maintainer runs `bunx wrangler login` on the same Cloudflare account. Do not work around auth.
- Edge cache may briefly serve the previous build; re-check with a query string such as `?v=1`.

Post-deploy verification:

```bash
curl -sS 'https://notedayof.pages.dev/?v=1' | grep -E 'og:image|og:title|canonical|github.com/SalmonTree1'
curl -sS 'https://notedayof.pages.dev/?v=1' | grep 'has moved' || echo "placeholder gone"
curl -sS -o /dev/null -w '%{http_code}\n' https://notedayof-app.pages.dev/
```

- **CI/CD:** [WIP] No GitHub Actions workflow or automated preview deployment is configured.
- **Rollback:** [WIP] No documented rollback procedure; Cloudflare Pages deployment history can be used manually.
- **Containers:** N/A — no Dockerfile or Compose setup.

## Security, Privacy & Data Handling

- **Auth & permissions:** None. No Clerk, no sessions, no tokens, no protected routes, no CORS configuration on this origin.
- **API & network:** Zero `fetch`, zero API calls, zero third-party trackers, zero analytics, zero client env vars, zero secrets.
- **HTML injection:** No `dangerouslySetInnerHTML` in source code.
- **Outbound origins:** Only `https://notedayof-app.pages.dev/` and `https://github.com/SalmonTree1`; every external `<a>` carries `target="_blank" rel="noopener noreferrer"`.
- **Local storage:** Only `notedayof-theme` (`light` or `dark`). No personal or user data is stored.
- **Supply chain:** All dependency versions are exact-pinned; `bun.lock` is committed; `bun audit` clean.
- **Vulnerability disclosure:** [WIP] No `SECURITY.md` or disclosure contact exists yet; use GitHub issues privately or contact the maintainer directly.

## Troubleshooting & FAQ

- **Wrangler says "not authenticated":** Have the maintainer run `bunx wrangler login` with the account that owns the `notedayof` Pages project. Do not bypass auth.
- **Production still shows the placeholder after deploy:** Cloudflare edge cache lag. Re-fetch with a fresh query string (`https://notedayof.pages.dev/?v=2`) before concluding the deploy failed.
- **Hydration error #418 after changing hero/section copy:** `renderToStaticMarkup` omits React's `<!-- -->` text separators. Avoid multiple adjacent text nodes in JSX (use template literals like `` {`${a} / ${b}`} ``) and avoid `React.lazy`/`Suspense` boundaries around SSR content; dynamically `import()` inside `useEffect` instead.
- **Vite error importing `geist/font/*`:** Use `geist/css/sans.css`, `geist/css/mono.css`, and `geist/css/pixel.css` instead; `geist/font/*` relies on `next/font/local`.
- **Playwright MCP fails with `Chromium distribution 'chrome' is not found at /opt/google/chrome/chrome`:** Install Chrome for Testing via `bunx playwright install chromium` and drive it through Playwright, or have the maintainer install system Chrome.
- **Build warns that a chunk is larger than 500 kB:** That is the intentionally lazy-loaded `Vortex-*.js` chunk (Three.js + React Three Fiber). Initial JS remains ~158 KB gzipped.
- **Light theme flashes dark on reload:** Check that the inline bootstrap script in `index.html` is present and that `localStorage["notedayof-theme"]` equals `light`.
- **Motion feels too busy:** Enable `prefers-reduced-motion: reduce` in OS/browser settings; every animation and the CardSwap deck switch to static equivalents.
- **Diagnostics:** [WIP] No `doctor` command or redacted log collector exists; capture browser console output and the exact URL with query string.

## Roadmap & Known Limitations

- [ ] Add CI/CD preview deployments and a documented rollback path.
- [ ] Formally audit WCAG AA/AAA contrast in both themes.
- [ ] Verify Firefox, Safari, and real mobile devices.

**Known limitations:**

- The Vortex background adds a ~245 KB gzipped lazy chunk (Three.js + React Three Fiber). A Canvas 2D reimplementation of the same spiral algorithm could reduce this to ~2 KB if the payload budget tightens.
- The five product screenshots are static WebP snapshots of desktop designs; they are not live app UI and do not update when the app changes.
- Copy, brand casing, and section text are edited directly by the maintainer; this README documents structure rather than freezing marketing copy.
- Only Chromium has been verified visually; browser-specific WebGL2 and View Transitions behavior elsewhere is unverified.

## Contributing & Support

1. Open an issue first for non-trivial changes or architecture shifts.
2. Branch from `main`, keep diffs scoped, avoid new dependencies unless necessary, and run `bun run typecheck` + `bun run build` + `bun audit`.
3. Submit a PR with reproduction steps and screenshots for UI changes, verified at both 375px and 1280px with dark/light and reduced-motion states.
4. Respect `AGENTS.md`: exact tokens, no extra outbound origins, no auth/API/trackers, no `dangerouslySetInnerHTML`, no forbidden copy ("AI-powered", "synergy", "gamified", "social network", "supercharge", "seamless", "revolutionize"), and no pricing/fake stats/testimonials/dark patterns.

- **Support / Issues:** https://github.com/SalmonTree1/notedayof-landing/issues
- **Maker:** https://github.com/SalmonTree1

## License & Acknowledgments

- **License:** MIT.

- **Acknowledgments:**
  - [Geist](https://vercel.com/font) — Sans, Mono, and Pixel variable fonts.
  - [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/vite` — token-driven styling.
  - [Vite](https://vite.dev/) + [React](https://react.dev/) — build and UI runtime.
  - [Magic UI](https://magicui.design/) — `AnimatedThemeToggler`, `BlurFade`, `FlickeringGrid`.
  - [React Bits](https://reactbits.dev/) — `BlurText`, `CardSwap`, `FolderFloat`.
  - [ln-dev7 / threecn](https://github.com/ln-dev7/threecn) & [21st.dev](https://21st.dev/@ln-dev7/components/vortex) — Vortex spiral (MIT), adapted to local tokens.
  - `motion` and `matter-js` — animation and optional physics primitives.
  - Visual references (not cloned): Linear, Ferndesk, Notara.
  - Product screenshots derived from the maintainer's `designs/*.png` mockups; favicon from `images/favicon.svg`.

[Back to top](#readme-top)
