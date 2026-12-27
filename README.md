# Lab Mix — website

The public website for **Lab Mix — Color Sort Experiment**, a colour sort puzzle game by NurLabs:
<https://nurlabs.github.io/Lab-Mix-Site/>

Pages: home, how to play, what's new, support, terms and the privacy policy (the privacy URL used in the app and on Google Play).

## Stack

- [Vite](https://vite.dev) + React + TypeScript, [Tailwind CSS](https://tailwindcss.com), `react-markdown` for long text
- Every route is **prerendered** to static HTML at build time (`scripts/prerender.ts`), then hydrated, so the pages work for crawlers and return 200 on GitHub Pages

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/Lab-Mix-Site/
npm run build      # typecheck + client build + SSR build + prerender + checks → dist/
npm run preview    # serve dist/
npm run lint
npm run check      # demo boards are solvable, nothing personal in dist/ (part of the build)
```

Node 22.18 or newer (the prerender script is TypeScript run directly by Node).

## Structure

| Folder | What it holds |
|---|---|
| `src/app/` | The shell: entry points, router, header, footer |
| `src/config/` | `site.ts` (name, URL, Google Play link, policy dates), `routes.ts` (every page with its title, and the menus), `contact.ts` (support inbox) |
| `src/content/` | All words and lists: labs, worlds, features, release notes, FAQ, how to play, privacy, terms |
| `src/features/` | Interactive parts: `demo/` (the playable boards; `rules.ts` has no UI), `labs/`, `worlds/` |
| `src/pages/` | One file per page; `home/` has one file per section |
| `src/ui/` | Shared pieces: reading page, phone, folds, buttons, markdown |
| `src/styles/` | Colours, fonts and the `headline`, `panel`, `chunky` utilities |

- **The game is out on Google Play:** set `playUrl` in `src/config/site.ts`, and every "Coming soon" becomes a store button.
- **New version:** add it on top of `src/content/releases.ts`.
- **New page:** add it to `ROUTES` in `src/config/routes.ts`, then to `PAGES` in `src/app/App.tsx`. It gets prerendered and listed in the sitemap.
- **Policy changed:** update `privacyUpdated` or `termsUpdated` in `src/config/site.ts`.
- **Nothing personal:** the build fails when an email address, a local path or photo details end up in the site. The support inbox opens from a button and is never printed.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes `dist/` to GitHub Pages.
The base path is `/Lab-Mix-Site/`; for a custom domain build with `BASE_PATH=/`.

`app-ads.txt` for AdMob can't live here (it must be at the domain root); it is in the `NurLabs/nurlabs.github.io` repo.

## Licence

© NurLabs. All rights reserved. Game artwork and screenshots may not be reused.
