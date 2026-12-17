# Deployment Guide: Vercel (`aldennabil.vercel.app`)

This guide covers validating and deploying the portfolio to **Vercel** (`vercel.json` SPA configuration).

## Prerequisites

- Node.js 18+
- A [Vercel account](https://vercel.com) linked to your GitHub repository

## Step 1: Pre-Deploy Release Gate

Before pushing or deploying, run the full local validation pipeline:

```powershell
npm.cmd run projects:validate
npm.cmd run test
npm.cmd run build
```

Optional local preview and browser smoke check:

```powershell
npm.cmd run preview -- --host 127.0.0.1 --port 4317 --strictPort
node scripts/browser-check.mjs
```

Verify that private raw folders (`Experience/`, `Projects/` non-README files, `docs/ai-context/`, `.superpowers/`) remain gitignored and only intended public artifacts exist under `public/`.

## Step 2: Deploy to Vercel

### Option A: Automatic Git Integration (Recommended)

1. Push the `main` branch to GitHub (`git push origin main`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Use the Vite defaults:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Subsequent pushes to `main` redeploy automatically.

### Option B: Deploy via Vercel CLI

```powershell
npx vercel
npx vercel --prod
```

## Step 3: Domain Configuration

In the Vercel Dashboard under **Settings -> Domains**, assign `aldennabil.vercel.app` (or a custom domain). Vercel provisions SSL automatically.

## Known Pre-Publication Notes

- Untranslated Indonesian case-study sections intentionally fall back to labeled English (`lang="en"`).
- As a client-side SPA, individual `?project=<id>` URLs share the static metadata in `index.html` rather than unique server-rendered social preview cards.
- Lighthouse scores and recruiter conversion are not claimed without separate measurement.
