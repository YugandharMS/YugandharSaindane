# Portfolio (React + TypeScript + Vite)
1. `npm install`
2. `npm run dev` (local) or `npm run build` (output in `dist/`)

- Photo: save it as `public/profile.jpg` (a square crop works best). "YS" shows until then.
- Text and links: `src/data.ts`
- Contact form endpoint: `src/Contact.tsx`

## GitHub Pages

The `main` branch is deployed automatically by `.github/workflows/deploy.yml`.
In repository **Settings → Pages**, set **Build and deployment → Source** to
**GitHub Actions**. The production build uses the `/YugandharSaindane/` base
path and publishes the generated `dist/` directory.
