# Tech with Varduhi — Portfolio Website Spec

## Overview
Personal portfolio site for **Varduhi Nshanyan** ("Tech with Varduhi") with a
Data/AI/ML focus. Serves a mixed audience: recruiters, potential clients, and
the tech community.

## Design
- **Style:** Modern & minimal — generous whitespace, clean typography, subtle motion.
- **Theme:** Dark by default.
- **Accent color:** Teal/Green.
- **Layout:** Single-page scroll with a sticky top nav that jumps to sections.

## Tech
- **Framework:** Next.js (App Router) + Tailwind CSS.
- **Hosting:** GitHub Pages → configured as a **static export** (`output: 'export'`).
- **Projects feed:** Live GitHub API, fetched **client-side** in the browser
  (compatible with static hosting).

## Sections (single page)
1. **Hero / About** — name, tagline, short bio, profile photo, primary CTAs
   (resume download, contact).
2. **Experience** — timeline of prior roles.
3. **Skills + Why hire me** — technical skills, strengths/characteristics,
   reasons to hire.
4. **Projects** — live grid of GitHub repositories (with optional pinned/featured
   repos shown first).
5. **Contact** — email link + simple contact section, social links.

## Assets
- Profile photo (placeholder for now → replace in `/public`).
- Resume PDF (placeholder for now → replace in `/public`).

## Content status
All copy is **placeholder** and centralized in `app/data.js` so Varduhi can edit
in one place. Update the `githubUsername` field to enable the live projects feed.

## MVP scope
Ship the single-page site with all five sections, editable placeholder content,
and the live GitHub feed. Polish, real content, and deployment config come next.
