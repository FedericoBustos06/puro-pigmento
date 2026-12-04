# Puro Pigmento

Website for Puro Pigmento (professional makeup, hairstyling and classes). A content website, not a web app: no backend, no database, no global state library.

This repo is a from-scratch rebuild. The previous version lives at `C:\Users\Administrator\Documents\Programacion\Puro-Pigmento` and is **reference only**: read it to see how something was done before, never copy its CSS (it was desktop-first) and never edit it.

## Working with the user

- Talk to the user in **Spanish** (Argentine, voseo). They are learning these technologies in a bootcamp: briefly explain non-obvious changes and why.
- **All naming is in English**: branches, commit messages, files, folders, components, variables, CSS classes, CSS custom properties, routes.
- **All user-facing text on the site is in Spanish** (`<html lang="es">`).

## Stack

- React 19 + Vite 8 (`@vitejs/plugin-react`)
- React Router 8 with `BrowserRouter` (import from `react-router`, not `react-router-dom`)
- CSS Modules, one `.module.css` per component; global styles only in `src/index.css`
- oxlint for linting
- Planned: EmailJS (`@emailjs/browser`) for the contact form, deployed on Vercel or Netlify (not GitHub Pages: `BrowserRouter` needs SPA fallback)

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
- Breakpoints are defined once and reused everywhere; don't invent new values per component.
- Prefer Flexbox/Grid, `rem`, `%`, `clamp()`, `min()`/`max()` over fixed pixel widths.
- Touch targets at least 44×44px. Hover effects go inside `@media (hover: hover) and (pointer: fine)`.
- Check layouts at phone width in the browser preview, not just in code.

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

Use named exports for components (`export function Header()`); `App.jsx` keeps its default export.

## Structure

```
src/
├── assets/       fonts/, img/<section>/, video/
├── components/   layout/ (Header, Footer), sections/, ui/ (reusable pieces)
├── pages/        one per route, lazy-loaded in App.jsx
├── hooks/
├── services/     external APIs (EmailJS)
├── App.jsx       routes
├── main.jsx      entry point
└── index.css     reset, @font-face, design tokens
```

## Design reference (from the previous version)

- Dark theme. Colors: background `#000000` / `#030303`, text `#e5e4e4`, burgundy `#330f1b` (lighter `#3a1521`, hover `#4a1a27`), pink accent `#ff83b5`.
- Fonts (self-hosted `.woff2` in `src/assets/fonts`, `font-display: swap`): Quicksand 300–700 (body), Playfair Display 400–700 + italics (headings), Charlotte (brand/script).
- Pages: Home, Services, Classes, About, Portfolio, Portfolio gallery by category (`editorials`, `hairstyles`, `social-glam`), Contact, 404.
- Images are `.webp`. Use `loading="lazy"` below the fold and always set `alt` (in Spanish).

## Environment variables

Defined in `.env` (git-ignored), documented in `.env.example`. Must start with `VITE_` to reach the client:
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
