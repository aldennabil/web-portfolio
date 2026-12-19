# Portfolio Content Maintenance

The canonical project source is `Projects/<folder>/README.md`. Raw code, datasets, and source folders remain ignored by Git; only those top-level `README.md` files (and project `.gitignore` files) are committed. The published frontend dataset is generated at `src/data/projects.ts`.

## 1. Editing Projects

- Preserve every project `id`: it is used by case-study URLs, category filters, and subskill mappings.
- Edit the `portfolio` frontmatter for public-facing copy: localized `summary`, `status`, `contribution`, `teamContribution`, `problem`, `methodology`, `results`, `limitations`, `caption`, plus `competencyIds` and optional `spotlightOrder`.
- Localized text requires `en`; `id` is optional. Missing Indonesian sections render in English with a translation notice and `lang="en"`.
- Exactly four projects carry `spotlightOrder`: `gammafest`, `deka`, `finsight`, and `coffeeshop`.
- Keep individual contributions separate from team methods. Put estimates and limitations in the copy, and never promote unverified claims into summaries.
- Internal source paths are stripped by `publicEditorial` during sync; public editorial output retains only allowed display fields and `verified` / `estimated` claims.
- Primary archive category assignments (`data-science`, `statistics-risk`, `bi-systems`, and fallback `others`) are maintained in `src/lib/project-filters.ts`.

## 2. Sources and Artifacts

`artifacts` paths in `README.md` frontmatter are relative to the source project folder, and all declared files must exist. Notebook and dataset arrays retain every entry. `extra` accepts a `label` and `file` path for certificates or supporting evidence. External URLs (`githubUrl`, `demoUrl`, `paperUrl`) must use `https://`.

`npm run projects:sync` copies declared artifacts into `public/artifacts/<id>/`, preserving nested paths. Text exports (`.html`, `.ipynb`, `.rmd`, `.md`, `.r`, `.py`) have local workstation paths redacted automatically while keeping `.ipynb` JSON valid. Only attach material that is safe to publish publicly.

Run validation and sync commands:

```powershell
npm.cmd run projects:validate
npm.cmd run projects:sync
npm.cmd run test
npm.cmd run build
```

A missing artifact, duplicate ID, or removed existing project fails synchronization before `src/data/projects.ts` is overwritten.

## 3. Tools, Skills, Blog, Experience, Activities, and Credentials

- **Technical tools (`src/data/skills.ts`)**: `TECHNICAL_TOOLS` holds 20 unrated tools across languages, libraries, BI/analytics software, and platforms (including SQL, RStudio, IBM SPSS, SciPy, XGBoost, and LightGBM). Every tool has a matching SVG in `public/images/tools/`. Nontechnical skills and numeric ratings are omitted.
- **Skill categories & subskills (`src/data/skills.ts`)**: `SKILL_CATEGORIES` defines the three intersections (`Data Science & ML`, `Statistics & Risk`, `BI & Data Systems`) and 15 subskills mapped to specific `projectIds` for `SubskillProjectsDialog`.
- **Blog (`src/data/blog.ts`)**: Add personal articles to `BLOG_POSTS` using `{ slug, title: { en, id? }, summary: { en, id? }, date, readingMinutes, tags, body: { en, id? } }`. When empty, `BlogPage` displays an honest "Articles coming soon" notice.
- **Profile (`src/data/profile.ts`)**: Maintains contact email, LinkedIn, Instagram, Medium, GitHub, Greater Jakarta location, CV path, and avatar path. Hero `intro` copy in `src/i18n/messages.ts` must stay at or below 30 words in both EN and ID.
- **Experience (`src/data/experience.ts`)**: Contains professional work/internship experience only (currently the BRIN Data Engineer Intern entry at the NAVIGASI Platform). Coursework collaborations stay under Projects.
- **Activities (`src/data/activities.ts`)**: Contains chronological teaching assistantship, student organization, and committee roles (Teaching Assistant first by `startDate`). To add an organization photo, save the image under `public/images/activities/<id>.jpg` and set `image: '/images/activities/<id>.jpg'` (plus optional `imageAlt`) on that item.
- **Credentials (`src/data/certifications.ts`)**: Maintains certificate titles, issuers, years, 2 to 3 concise `tags`, featured flags, image previews (A4 horizontal), and PDF links. Whole cards link directly to the certificate file.

## 4. Local Preview and Browser Checks

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4317 --strictPort
node scripts/browser-check.mjs
```

`scripts/browser-check.mjs` launches an installed Chromium browser with a temporary isolated profile against the localhost preview (override via `PORTFOLIO_TEST_URL`) and saves screenshots under `.superpowers/portfolio-rebuild/`.
