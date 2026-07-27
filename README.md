# Blank Space — Business Lounge | Creative Business Ecosystem

Version 2.0 of the Blank Space marketing site. Built with React, TypeScript,
Tailwind CSS and Framer Motion, with Lenis for smooth inertia scrolling.
Strictly black / white / gray — no accent colors — per brand guidelines.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build

```bash
npm run build   # outputs to dist/
npm run preview # preview the production build locally
```

## Deploy to Netlify

**Option A — Netlify dashboard (drag & drop)**
1. Run `npm run build` locally.
2. Go to Netlify → **Add new site → Deploy manually** and drag in the `dist/` folder.

**Option B — Netlify via Git**
1. Push this project to a GitHub repo.
2. Netlify → **Add new site → Import an existing project**.
3. Build command: `npm run build` · Publish directory: `dist`
4. Deploy.

## Deploy to Vercel

1. Push to GitHub, then Vercel → **Add New → Project → Import**.
2. Vercel auto-detects Vite — build command `npm run build`, output `dist`.
3. Deploy.

No environment variables are required — the site is fully static.

## Project structure

```
src/
  components/    one file per section (Hero, About, VisionMission, Services,
                  Ecosystem, Environment, WhyBlankSpace, WhoWeServe,
                  CoreValues, Philosophy, Promise, FinalCTA, Contact, Footer)
  lib/motion.ts  shared easing curve + reusable Framer Motion variants
  index.css      design tokens (black/white/gray only) + all section styles
  App.tsx        page composition + Lenis smooth-scroll setup
public/
  logo/          brand logo — SVG + PNG, black and white variants
  images/        real Blank Space Business Lounge photography
tailwind.config.js  grayscale color tokens (bg, accent, ink, ...)
vercel.json          SPA rewrite config (also works for most static hosts)
```

## Design notes

- **Color rule**: only pure black, pure white, and shades of gray — no
  accent hues anywhere, including hover/focus states.
- **Logo**: `public/logo/logo-white.svg` is used on the dark UI throughout
  (nav, hero, footer). `logo-black.svg`/`.png` are included for any
  light-background placements (e.g. print, business card mockups).
- The square is the brand's recurring device: logo mark, scroll-reveal
  frame, list markers — the one signature element everything else stays
  quiet around.
- The Environment section and hero background use real interior
  photography of the Hilite Mall lounge (`public/images/`), desaturated
  to match the black/white/gray identity.
- All motion shares one easing curve (`EASE` in `src/lib/motion.ts`) and
  respects `prefers-reduced-motion`.
