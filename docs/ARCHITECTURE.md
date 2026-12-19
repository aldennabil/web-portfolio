# Technical Architecture

## 1. System Overview

The portfolio is a static client-side React 18 + TypeScript single-page application built with Vite and deployed on Vercel (`vercel.json`) with zero backend dependencies.

```text
index.html
  └── src/main.tsx (imports src/styles/global.css)
        └── src/App.tsx
              ├── Navbar (About, Projects, Activities, Blog, Contact + EN/ID switcher)
              ├── main#main-content
              │     ├── PortfolioHome (band-light / band-dark alternation)
              │     │     ├── Hero (positioning, bio, socials + portrait & Education card) [light]
              │     │     ├── ExperienceSection (BRIN internship entry + link to Activities) [dark]
              │     │     ├── WhyMe: Tools & Expertise (20 tool SVGs, 3 intersections + subskill dialog, A4 credentials rail) [light]
              │     │     ├── ProjectsSection (2 featured projects: gammafest & finsight) [dark]
              │     │     └── ContactSection [light]
              │     ├── ProjectsPage (?page=projects, 5-category grid of 21 projects) [light]
              │     ├── ActivitiesPage (?page=activities, single-column chronological timeline with right-side photo slot) [light]
              │     ├── BlogPage (?page=blog, ?post=<slug>) [light]
              │     └── CaseBoundary -> Suspense -> lazy CaseStudyView (?project=<id>) [light]
              └── footer.site-footer-band [light]
```

Keeping `PortfolioHome` mounted with `hidden={!showingHome}` preserves state during in-app navigation.

## 2. URL State & Navigation

- `src/lib/url-state.ts` parses and updates query parameters (`lang`, `page`, `project`, `post`) while preserving unrelated parameters (`utm_*`).
- `src/hooks/usePortfolioLocation.ts` manages `history.pushState` / `history.replaceState`, `popstate` listeners, `document.documentElement.lang`, optional `localStorage` persistence (`portfolio-language`), and programmatic focus + scroll restoration.

## 3. Content & Asset Pipeline

- Canonical project metadata lives in `Projects/<folder>/README.md`.
- `scripts/sync-projects.ts` validates IDs/URLs/artifacts, redacts workstation paths in text/notebook exports, copies artifacts to `public/artifacts/<id>/`, auto-scans `public/images/projects/<id>/` for `gallery`, and generates `src/data/projects.ts`.
- `src/data/skills.ts` holds `TECHNICAL_TOOLS` (20 unrated logo+text tools) and `SKILL_CATEGORIES` (3 intersections, 15 subskills mapped to project IDs).
- `src/data/experience.ts` holds `EXPERIENCE_DATA` (BRIN Data Engineer Intern entry for the Home Work Experience band).
- `src/data/activities.ts` holds `ACTIVITIES_DATA` (6 chronological teaching, organization, and committee entries with optional `image` paths under `public/images/activities/`).
- `src/data/blog.ts` holds `BLOG_POSTS` (empty by default until personal articles are added).
- `public/images/tools/` stores all 20 local SVG tool marks with `SOURCES.md` and `LICENSE.md`.

## 4. Verification Suite

- 7 Vitest suites (`data-schema`, `edge-cases`, `portfolio-behavior`, `portfolio-refinement`, `public-assets`, `why-me`, `case-study`).
- `scripts/browser-check.mjs`: Headless Chromium end-to-end verification across Home, Experience (BRIN), Tools & Expertise, Credentials single scroller, Featured Projects, Projects Page, Activities Page, CaseStudyView, Blog Page, Contact, EN/ID, and mobile viewports.
