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

## 3. Skills, Experience, and Credentials

- **Skill categories & subskills (`src/data/skills.ts`)**: `SKILL_CATEGORIES` defines the three intersections (`Data Science & ML`, `Statistics & Risk`, `BI & Data Systems`) and 15 subskills. Each subskill maps an explicit list of `projectIds` specific to that method for `SubskillProjectsDialog` (keep its `onClose` callback stable across renders).
- **Skill toolkit (`src/data/skills.ts`)**: `RATED_SKILLS` holds 35 entries (28 technical/tool entries and 7 interpersonal entries). Ten ratings were supplied directly by Alden: Python 4, R 4, EDA 4, Data cleaning 5, Forecasting 4, ETL 4, SQL 3, PostgreSQL 3, Dashboard development 3, Team leadership 4. All other entries use `score: null` and display `Unrated`. Do not infer additional numeric scores. Tool SVGs live under `public/images/tools/` with `LICENSE.md` and `SOURCES.md`.
- **Profile (`src/data/profile.ts`)**: Maintains contact email, LinkedIn, Instagram (`https://instagram.com/aldennabilwe`), GitHub, Greater Jakarta location, CV path, and avatar path. Hero `intro` copy in `src/i18n/messages.ts` must stay at or below 30 words in both EN and ID.
- **Experience (`src/data/experience.ts`)**: Includes teaching appointments and organizational leadership only; coursework collaborations such as DEKA and FinSight stay under Projects.
- **Credentials (`src/data/certifications.ts`)**: Maintains certificate titles, issuers, years, featured flags, image previews, and PDF links.

## 4. Local Preview and Browser Checks

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1 --port 4317 --strictPort
node scripts/browser-check.mjs
```

`scripts/browser-check.mjs` launches an installed Chromium browser with a temporary isolated profile against the localhost preview (override via `PORTFOLIO_TEST_URL`) and saves screenshots under `.superpowers/portfolio-rebuild/`.
