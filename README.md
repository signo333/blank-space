# Blank Space

"Where Ideas Find Their Space." — brand site for Blank Space, built with
React, TypeScript, Tailwind CSS and Framer Motion, with Lenis for smooth
inertia scrolling.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Deploy to Vercel

**Option A — Vercel dashboard (no CLI needed)**
1. Unzip this project.
2. Push it to a new GitHub repository (or use Vercel's "Upload" flow if
   your plan supports it).
3. In Vercel: **Add New → Project → Import** your repository.
4. Vercel auto-detects Vite. Leave the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

No environment variables are required — the site is fully static.

## Project structure

```
src/
  components/   one file per section (Hero, Philosophy, Experiences, ...)
  lib/motion.ts shared easing curve + reusable Framer Motion variants
  index.css     design tokens (color, spacing) + base styles
  App.tsx       page composition + Lenis smooth-scroll setup
tailwind.config.js  brand color tokens (bg, gold, ink, ...)
vercel.json         SPA build + rewrite config
```

## Design notes

- The square is the brand's recurring device: logo mark, scroll-reveal
  frame, list markers. It is the one signature element everything else
  stays quiet around.
- "Environment Showcase" imagery is built from CSS/SVG compositions
  rather than stock photography, so it stays in the brand's own visual
  language. Swap in real interior photography inside
  `src/components/SpacePlate.tsx` when available.
- All motion shares one easing curve (`EASE` in `src/lib/motion.ts`) and
  respects `prefers-reduced-motion`.
