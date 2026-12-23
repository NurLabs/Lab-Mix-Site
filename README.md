# Lab Mix — website

The public website for **Lab Mix — Color Sort Experiment**, a colour sort puzzle game by NurLabs:
<https://nurlabs.github.io/Lab-Mix-Site/>

Pages: home, how to play, what's new, support, terms and the privacy policy (the privacy URL used in the app and on Google Play).

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (button, card, badge, accordion, carousel), themed in the game's colours
- Embla carousel autoplay for the slideshows, `react-markdown` for long text
- Every route is **prerendered** to static HTML at build time (`scripts/prerender.ts`), then hydrated, so the pages work for crawlers and return 200 on GitHub Pages

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/Lab-Mix-Site/
npm run build      # typecheck + client build + SSR build + prerender → dist/
npm run preview    # serve dist/
npm run lint
```

Node 22.18 or newer (the prerender script is TypeScript run directly by Node).

## Where things live

| What | Where |
|---|---|
| Site facts (name, email, URL, routes and their titles) | `src/data/site.ts` |
| Slideshow content (screenshots, labs, comic panels) | `src/data/slides.ts`, images in `public/img/` |
| Release notes (add every version, newest first) | `src/data/releases.ts` |
| Privacy policy, terms and how-to-play text | `src/content/*.md` |
| Support FAQ | `src/pages/Support.tsx` |
| Theme colours and "juicy" utilities | `src/index.css` |
| Juicy button variants (`sun`, `mint`, `sky`, `pink`; sizes `chunky`, `icon-chunky`) | `src/components/ui/button.tsx` |

Adding a page: create it in `src/pages/`, add a `<Route>` in `src/App.tsx` and an entry in `ROUTES` (`src/data/site.ts`) so it gets prerendered and listed in the sitemap.

When the privacy policy changes, update `privacyUpdated` in `src/data/site.ts` (`termsUpdated` for the terms).

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which lints, builds and publishes `dist/` to GitHub Pages.
The base path is `/Lab-Mix-Site/`; for a custom domain build with `BASE_PATH=/`.

`app-ads.txt` for AdMob can't live here (it must be at the domain root); it is in the `NurLabs/nurlabs.github.io` repo.

## Licence

© NurLabs. All rights reserved. Game artwork and screenshots may not be reused.
