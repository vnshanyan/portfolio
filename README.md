# Tech with Varduhi — Portfolio

A modern, minimal single-page portfolio built with **Next.js + Tailwind CSS**,
configured for static export (GitHub Pages friendly). Dark theme, teal accent,
with a live GitHub projects feed.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing your content

All copy lives in one file: **`app/data.js`**. Update:

- `githubUsername` — **required** to show the live Projects feed.
- `name`, `tagline`, `email`, `linkedin`, `location`, `bio`
- `experience`, `skills`, `strengths`, `whyHire`
- `featuredRepos` — repo names to pin at the top of Projects.

Replace the placeholder assets in `public/`:

- `public/photo.svg` → your real headshot (update `photo` in `data.js`, e.g. `/photo.jpg`)
- `public/resume.pdf` → your real résumé

## Build (static export)

```bash
npm run build
```

Outputs a static site to `out/`, ready for GitHub Pages.

> If deploying to `https://<user>.github.io/<repo>/`, set `basePath: "/<repo>"`
> in `next.config.mjs`.
