# Technical Architecture

## 1. System Overview

The portfolio is a static client-side React 18 + TypeScript single-page application built with Vite and deployed on Vercel (`vercel.json`) with zero backend dependencies.

```text
index.html
  └── src/main.tsx (imports src/styles/global.css)
        └── src/App.tsx
              ├── Navbar (section links + EN/ID switcher)
              ├── main#main-content
              │     ├── PortfolioHome (mounted, hidden when viewing a case study)
              │     │     ├── Hero (+ ProfileSocials)
              │     │     ├── WhyMe (SkillToolkit, CompetencyMatrix + SubskillProjectsDialog, CredentialsSection)
              │     │     ├── ProjectsSection (4 ProjectSpotlight cards + ProjectArchive)
              │     │     ├── ExperienceSection
              │     │     └── ContactSection
              │     └── CaseBoundary -> Suspense -> lazy CaseStudyView (when ?project=<id> is present)
              └── footer.site-footer
```

Keeping `PortfolioHome` mounted with `hidden={projectId !== null}` preserves archive filter state when navigating between the homepage and a case study.

## 2. Active Component Tree (`src/components/`)

| Component | Purpose |
| :--- | :--- |
| `Navbar.tsx` | Sticky header with full name, role subtitle, section links (`#why-me`, `#projects`, `#experience`, `#contact`), and EN/ID toggle. |
| `PortfolioHome.tsx` | Renders the homepage sections in order: `Hero`, `WhyMe`, `ProjectsSection`, `ExperienceSection`, `ContactSection`. |
| `Hero.tsx` | Name-led introduction, <=30-word overview, three plain intersection links, CTA to projects/CV, portrait, `ProfileSocials`, and academic standing. |
| `ProfileSocials.tsx` | LinkedIn, Instagram, GitHub, Email social cards and Greater Jakarta location label from `PROFILE_DATA`. |
| `WhyMe.tsx` | Groups `SkillToolkit`, `CompetencyMatrix`, and `CredentialsSection`. |
| `SkillToolkit.tsx` | Two compact horizontal rails (`Technical` and `Nontechnical`) displaying 35 `RATED_SKILLS` (10 self-rated / 5, 25 unrated) with local SVG marks and rating guide disclosure. |
| `CompetencyMatrix.tsx` | Three intersection cards (`Data Science & ML`, `Statistics & Risk`, `BI & Data Systems`) with 15 clickable subskill buttons. |
| `SubskillProjectsDialog.tsx` | Native `<dialog>` showing projects mapped to a subskill, with Tab focus cycling, Escape/backdrop dismissal, scroll locking, focus restoration, and `popstate` dismissal. |
| `CredentialsSection.tsx` | Horizontal rail of certifications sorted by featured flag and year, linking directly to certificate images or PDFs. |
| `ProjectsSection.tsx` | Four equal-sized `ProjectSpotlight` cards (`spotlightOrder` 1 to 4) followed by `ProjectArchive`. |
| `ProjectSpotlight.tsx` | Card showing 16:9 image, status/period metadata, localized summary, individual contribution, top 3 tags, and case study link. |
| `ProjectArchive.tsx` | Five category filter cards (`all`, `data-science`, `statistics-risk`, `bi-systems`, `others`) and a horizontal rail of all 21 projects. |
| `CaseStudyView.tsx` | Lazy-loaded full-page view (`?project=<id>`) with 404 handling, localized sections with English fallback notices, figure link, and artifact sidebar. |
| `ExperienceSection.tsx` | Horizontal rail of teaching and organizational leadership roles (`EXPERIENCE_DATA`) with expandable `<details>` responsibilities. |
| `ContactSection.tsx` | Direct `mailto:` link, clipboard copy button with live-region status and cleanup timer, external links, and CV download. |
| `HorizontalRail.tsx` | Shared accessible scroll-snap rail with ResizeObserver arrow buttons, keyboard Left/Right navigation, and reduced-motion support. |
| `ProjectImage.tsx` | Deterministic 16:9 media wrapper with eager/lazy loading and a readable text fallback on image load error. |

## 3. URL State, History, and Focus

- `src/lib/url-state.ts` parses and updates query parameters (`project`, `lang`) while preserving unrelated parameters such as `utm_*`.
- `src/hooks/usePortfolioLocation.ts` manages `history.pushState` / `history.replaceState`, `popstate` listeners, `document.documentElement.lang`, optional `localStorage` persistence (`portfolio-language`), and programmatic focus + scroll restoration when switching pages or hashes.

## 4. Bilingual i18n and Fallback

- `src/i18n/messages.ts` provides the `en` and `id` UI dictionaries.
- `src/lib/portfolio-content.ts` resolves `LocalizedText` via `localized(value, locale)`. When `locale === 'id'` and `value.id` is absent or empty, it returns the English text with `lang: 'en'` and `fallback: true`, so views render an explicit translation notice and accurate `lang` attribute.

## 5. Content & Asset Pipeline

- Canonical project metadata lives in `Projects/<folder>/README.md` YAML frontmatter and Markdown sections.
- `scripts/sync-projects.ts` (backed by `src/lib/project-source.ts`) validates unique IDs, required fields, HTTPS external links, and local artifact paths, redacts workstation file paths (`C:\Users\...`, `C:\Alden\...`) in text/notebook exports while keeping notebook JSON valid, copies artifacts to `public/artifacts/<id>/`, and generates `src/data/projects.ts`.
- `src/lib/project-filters.ts` partitions the 21 projects into the 5 archive groups (`ARCHIVE_CATEGORIES`) and resolves subskill-to-project mappings (`projectsForSubskill`).
- `public/images/tools/` stores locally hosted tool SVGs with `LICENSE.md` and `SOURCES.md`.

## 6. Styling Architecture (`src/styles/`)

`src/main.tsx` imports `src/styles/global.css`, which imports the stylesheets in cascade order:

1. `variables.css`: Color palette (`--bg-canvas: #0c0e12`, `--bg-surface: #13171f`, `--accent-primary: #38bdf8`), typography (`Newsreader`, `DM Sans`, `Cascadia Code`), and spacing tokens.
2. `global.css`: Base resets, container width (`1200px`), typography scale, buttons, links, skip link, empty/404 states, and `prefers-reduced-motion`.
3. `layout.css`: Sticky header, hero layout, identity card, intersection cards, section headers, contact layout, and footer.
4. `projects.css`: Spotlight grid, archive category cards, horizontal project rail, archive cards, and case study layout.
5. `credentials.css`: Experience rail cards, disclosures, and credential rail cards.
6. `why-me.css`: Hero intersections, profile social grid, compact 64px toolkit cards, 3-column intersection subskills, and `subskill-dialog` modal styles.

## 7. Verification Suite

- `src/tests/data-schema.test.ts`: Validates profile, project, certification, skill category, rated skill, and experience schemas plus relational project IDs.
- `src/tests/edge-cases.test.ts`: Verifies extensibility with optional fields, sorting, keyword search, and unknown category handling.
- `src/tests/portfolio-behavior.test.ts`: Tests project filtering, URL parameter preservation, English fallback metadata, section extraction, generated-ID parsing, path redaction, and claim filtering.
- `src/tests/portfolio-refinement.test.tsx`: Verifies the 5-way archive partition (21 projects), 3 intersections, <=30-word bilingual intro, navbar content, and exclusion of coursework collaborations from experience.
- `src/tests/public-assets.test.ts`: Confirms every referenced image, SVG logo, CV, certificate, and artifact file exists under `public/`, contains no Windows user paths, and all `.ipynb` files are valid JSON.
- `src/tests/why-me.test.tsx`: Verifies subskill-to-project specificity, preserved self-ratings, and Why Me / Experience separation.
- `scripts/browser-check.mjs`: Headless Chromium end-to-end check against a local production preview (`http://127.0.0.1:4317`).
