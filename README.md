# Feroz & Bushra — Engagement Film

A vertical (9:16) animated engagement announcement. Pure static site — **no build step**.

## Files
- `index.html` — entry point (open this)
- `animations.jsx`, `ornaments.jsx`, `characters.jsx`, `scenes.jsx` — the animation + scenes (transpiled in-browser by Babel)
- `music/jashn-e-bahaaraa.mp3` — background song
- React / Babel load from a CDN; fonts load from Google Fonts.

> Tap the **♪ Play music** button once to start audio (browsers block autoplay until you interact).

## Deploy to Vercel

**Option A — from GitHub (recommended)**
```bash
git init
git add .
git commit -m "Engagement film"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
Then on [vercel.com](https://vercel.com): **Add New → Project → Import** your repo →
- Framework Preset: **Other**
- Build Command: *(leave empty)*
- Output Directory: *(leave empty / `.`)*
- **Deploy**

**Option B — drag & drop**
Just drag this folder onto the Vercel dashboard, or run `npx vercel` in this folder.

## Note
The background track is a commercial film song. Hosting it on a public URL is fine for
private/personal sharing; for anything public, use music you have the rights to.
