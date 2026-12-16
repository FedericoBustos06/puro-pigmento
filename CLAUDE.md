# Puro Pigmento

Website for Puro Pigmento (professional makeup, hairstyling and classes). A content website, not a web app: no backend, no database, no global state library.

This repo is a from-scratch rebuild. The previous version lives at `C:\Users\Administrator\Documents\Programacion\Puro-Pigmento` and is **reference only**: read it to see how something was done before, never copy its CSS (it was desktop-first) and never edit it. To compare designs, run it in parallel on another port: `npx vite --port 5174 --strictPort` from that folder (in the background), then open http://localhost:5174.

## Working with the user

- Talk to the user in **Spanish** (Argentine, voseo). They are learning these technologies in a bootcamp: briefly explain non-obvious changes and why.
- **All naming is in English**: branches, commit messages, files, folders, components, variables, CSS classes, CSS custom properties, routes.
- **All user-facing text on the site is in Spanish** (`<html lang="es">`).

## Stack

- React 19 + Vite 8 (`@vitejs/plugin-react`)
- React Router 8 with `BrowserRouter` (import from `react-router`, not `react-router-dom`)
- CSS Modules, one `.module.css` per component; global styles only in `src/index.css`
- oxlint for linting
- Planned: EmailJS (`@emailjs/browser`) for the contact form

## Deployment

- Hosted on **Vercel**, connected to the GitHub repo: every push to `main` deploys production, and every PR gets a preview deployment (Vercel comments its URL on the PR).
- `vercel.json` rewrites every path to `/index.html` (SPA fallback), because `BrowserRouter` handles routes in the browser. Static files in `dist/` are served first, so assets are not affected. Don't remove it: deep links and reloads would return 404.
- Not GitHub Pages: it has no rewrites, so `BrowserRouter` routes would break.
- Environment variables (`VITE_*`) must also be added in the Vercel project settings; `.env` is never deployed.

Only add a dependency when it clearly earns its place; ask the user first.

## Commands

```
npm run dev      # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run lint     # oxlint
npm run preview  # serve the build locally
```

Run `npm run build` and `npm run lint` before every commit.

## Git

### Tooling

- Git for Windows and GitHub CLI (`gh`, authenticated) are installed. Use `gh` for Issues, PRs, tags and Releases.
- If `git` or `gh` is "not recognized", the shell's PATH is stale. Refresh it first:
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`
- Remote: `https://github.com/FedericoBustos06/puro-pigmento` (public)

### Repository settings (already configured on GitHub)

- `main` is protected by the `protect-main` ruleset (no bypass): no direct pushes, no force pushes, no deletion. Every change needs a Pull Request (0 approvals required).
- Only **squash merging** is allowed. The squash commit uses the **PR title** and **PR body**. Merged branches are deleted automatically.
- No Milestones, no Wiki, no Projects. Versions are tracked with tags and GitHub Releases.

### Workflow

1. Create an Issue (English title and body) describing the change.
2. Create a branch from an up-to-date `main`. Kebab-case with a type prefix: `feature/…`, `fix/…`, `chore/…`, `docs/…`, `style/…`, `refactor/…`, `perf/…` (e.g. `feature/mobile-menu`).
3. Make small commits using [Conventional Commits](https://www.conventionalcommits.org/): English, imperative, lowercase after the type (`feat: add mobile navigation menu`).
4. Run `npm run build` and `npm run lint`, push the branch, open a PR.
   - **PR title must be a Conventional Commit** (`feat: add mobile header`): it becomes the commit on `main`.
   - PR body in English, ending with `Closes #<issue>`.
5. The user reviews and merges (squash). Don't merge without their OK.
6. After merging: `git switch main`, `git pull`.
7. When a version is done, tag `main` (`v0.1.0`, SemVer) and create a GitHub Release.

- Never commit `.env`. Ask before pushing to a shared branch or force-pushing.

## Mobile first (non-negotiable)

- Base styles target phones (~360px wide). Larger screens are added with `@media (min-width: …)` only. **Never use `max-width` media queries.**
- Use only these breakpoints (CSS variables don't work inside media queries, so write the values as-is):
  - `@media (min-width: 48rem)`: tablet (768px)
  - `@media (min-width: 64rem)`: desktop (1024px)
  - `@media (min-width: 80rem)`: wide desktop (1280px)
- Prefer Flexbox/Grid, `rem`, `%`, `clamp()`, `min()`/`max()` over fixed pixel widths.
- Touch targets at least 44×44px. Hover effects go inside `@media (hover: hover) and (pointer: fine)`.
- Check layouts at phone width in the browser preview, not just in code.
- When testing in the browser pane: if it's hidden, the page doesn't render frames, so CSS transitions, `scroll` and media-query `change` events don't fire. Show the pane (or take a screenshot) before trusting those results.
- Dev server: start it with `run_in_background`. Stopping that task may leave the `node …vite.js` process alive (Vite then refuses to start again on 5173); find it by command line and stop it when done.

## Naming

| What                     | Format            | Example                          |
| ------------------------ | ----------------- | -------------------------------- |
| Components and pages     | PascalCase        | `Header.jsx`, `ContactPage.jsx`  |
| CSS Modules              | same as component | `Header.module.css`              |
| CSS Module classes       | camelCase         | `.navLinks`, `.isOpen`           |
| Hooks                    | `use` + camelCase | `useScrollPosition.js`           |
| Variables and functions  | camelCase         | `isMenuOpen`, `handleSubmit`     |
| Constants                | UPPER_SNAKE_CASE  | `HOME_ROUTE`                     |
| CSS custom properties    | kebab-case        | `--color-primary`, `--space-md`  |
| Folders and assets       | kebab-case        | `img/digital-services/`          |
| Routes                   | kebab-case        | `/portfolio/social-glam`         |

File name casing must match imports exactly: the deploy runs on Linux, where `Checkbox.module.css` ≠ `CheckBox.module.css`.

Use named exports for components (`export function Header()`). Exceptions with a default export: `App.jsx` and every file in `pages/` (`React.lazy` needs it).

## Structure

```
src/
├── assets/       fonts/, img/<section>/, video/
├── components/   layout/ (RootLayout, Header, Footer), sections/, ui/ (reusable pieces)
├── constants/    routes.js (ROUTES), navigation.js (NAV_LINKS, CONTACT_LINK), portfolio.js (PORTFOLIO_CATEGORIES), site.js (SITE_NAME, getPageTitle), social.js (SOCIAL_LINKS)
├── pages/        one per route, lazy-loaded in App.jsx
├── hooks/        useScrollToTop, useIsScrolled, useMediaQuery, useHeightVariable (the Footer uses it to set `--footer-height`)
├── services/     external APIs (EmailJS)
├── styles/       global CSS only: fonts.css, tokens.css, base.css
├── App.jsx       routes
├── main.jsx      entry point
└── index.css     imports styles/ in order (fonts → tokens → base)
```

## Routing

- Routes are declared in `App.jsx` inside a layout route (`RootLayout`), which renders `<main id="main-content">`, the `Suspense` fallback and scroll-to-top. Header and Footer go in `RootLayout`.
- The `Header` is `position: fixed` and `--header-height` tall: pages must leave that space at the top (or, on the home page, place the hero under it, since the header is transparent there until the user scrolls).
- Navigation links come from `NAV_LINKS` and `CONTACT_LINK` (`constants/navigation.js`); reuse them in the Footer.
- Never hard-code paths: use `ROUTES` and `getPortfolioCategoryPath(slug)` from `constants/routes.js`. Navigate with `Link`/`NavLink` from `react-router`, never `<a href>` for internal pages.
- Portfolio categories come from `PORTFOLIO_CATEGORIES`; unknown slugs render `NotFoundPage`.
- Each page sets its tab title with React 19's `<title>{getPageTitle('Servicios')}</title>` (hoisted to `<head>` automatically).
- `PagePlaceholder` is temporary: remove it from a page when its real content is built.

## Design system

All design values live in `src/styles/tokens.css`. **Components must use tokens, never hard-coded colors, font sizes, spacing, radii or durations.** If a value is missing, add a token there first (in the same PR).

- **Colors (dark theme)**: most text sits on top of dark photos and videos, so light pinks are for text, mid pinks for buttons, dark pinks and black for backgrounds. The raw palette (`--color-pink-50` … `--color-pink-950`, `--color-black`) is only for defining semantic tokens; components use the semantic ones:
  - Backgrounds: `--color-background` (black), `--color-surface`, `--color-surface-raised`
  - Text: `--color-text`, `--color-text-muted`, `--color-text-subtle`
  - Brand: `--color-primary` (+ `-hover`, `-active`) with `--color-on-primary` for its text, `--color-accent`, `--color-accent-strong`
  - Over images: `--color-overlay`, `--color-overlay-brand`, `--gradient-overlay` (always add one when text sits on a photo/video)
  - Light blocks: `--color-inverse-background`, `--color-inverse-text`, `--color-inverse-accent`
  - Details: `--color-border`, `--color-selection`, `--color-focus`
  - Every text/background pair in tokens.css meets WCAG AA (4.5:1). Keep it that way when adding colors; `--color-accent` is not readable on `--color-surface-raised`, use `--color-accent-strong` there.
- **Fonts**: `--font-body` (Quicksand), `--font-heading` (Playfair Display, applied to h1–h6 by default), `--font-brand` (Charlotte, decorative titles only).
- **Font sizes**: `--font-size-xs` … `--font-size-4xl` and `--font-size-display`. From `lg` up they are fluid (`clamp()`), so they usually don't need media queries.
- **Spacing**: `--space-3xs` (4px) … `--space-3xl` (96px). Page side padding: `--page-gutter`; vertical gap between sections: `--section-spacing` (both grow on larger screens automatically).
- **Layout**: `--container-max`, `--container-narrow`, `--header-height`, `--touch-target`.
- **Other**: `--radius-*`, `--shadow-md`, `--duration-*`, `--ease-out`, `--ease-in-out`, `--z-header` / `--z-overlay` / `--z-modal`.
- **Hover style (user preference)**: gentle fades only, using `--duration-hover` + `--ease-in-out` on `color`, `background-color` or `opacity`. No underlines, no shadows or glows, no lifting, sliding or scaling on hover. Wrap hover rules in `@media (hover: hover) and (pointer: fine)`.
- **Recoloring single-color SVGs** (icons, logo) on hover: an `<img>` can't change color, so draw the SVG as a CSS mask filled with `background-color: currentColor` and pass the file as `style={{ '--mask-image': `url("${icon}")` }}` (always quote it: Vite inlines small SVGs as `data:` URLs). Used by both logos (header and footer) and the footer icons.
- **Background videos**: always muted, `playsInline`, with a `poster`, `aria-hidden` and a visible pause/play button (WCAG 2.2.2). Don't autoplay when `prefers-reduced-motion: reduce` matches (show the poster until the user presses play). See `HeroSection.jsx`.
- Global helper class: `.visually-hidden` (hidden on screen, read by screen readers).
- `base.css` already handles: reset, responsive media, form font inheritance and `:focus-visible` outline.
- **Reduced motion**: `base.css` disables keyframe animations and smooth scroll, but keeps transitions (fades are fine). Each component removes its own movement (`transform`, position changes) inside `@media (prefers-reduced-motion: reduce)`. The user's Windows has animations turned off, so the browser preview reports reduced motion: test fades there, and don't rely on movement being visible.

## Content reference (from the previous version)

- Pages: Home, Services, Classes, About, Portfolio, Portfolio gallery by category (`editorials`, `hairstyles`, `social-glam`), Contact, 404.
- Images are `.webp`. Use `loading="lazy"` below the fold and always set `alt` (in Spanish).

## Environment variables

Defined in `.env` (git-ignored), documented in `.env.example`. Must start with `VITE_` to reach the client:
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
