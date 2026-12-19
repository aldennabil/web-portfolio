# Repository Guide for AI Agents

This portfolio web application presents the Applied Data Science work of **Alden Nabil Wibowo Effendy**.

## Factual and Claim Boundaries

- **Positioning**: Applied Data Science combining machine learning, forecasting, multivariate analysis, ETL, and dashboard development. Do not claim finance/economics specialization or quantitative trading expertise.
- **Academic status**: Final-year undergraduate in Statistics & Data Science at IPB University (GPA 3.83/4.00). The degree is in progress; never state it as completed.
- **Project IDs**: Preserve all 21 project IDs in `src/data/projects.ts` (including legacy `superconductor`, titled *Elastic Net Regularization & Optimization*). Do not rename IDs without a URL migration.
- **Contribution discipline**: Separate Alden's direct contributions from team responsibilities. Withhold disputed or unverified metrics (for example, the old 99% Box-Cox MAE reduction claim, the conflicting Gammafest 2.69-to-1.98 score comparison, and unmeasured DEKA time-savings claims).
- **Technical tools**: `src/data/skills.ts` lists 20 unrated `TECHNICAL_TOOLS` with local SVG logos (no numeric ratings, no nontechnical skills) and 3 `SKILL_CATEGORIES` with 15 clickable subskills.
- **Experience & Activities**: `src/data/experience.ts` holds only professional work/internship experience (BRIN). `src/data/activities.ts` holds 6 chronological teaching, organization, and committee entries for `?page=activities` (optional photos under `public/images/activities/`).
- **Generated file**: Never hand-edit `src/data/projects.ts`. Edit `Projects/<folder>/README.md` and run `npm run projects:sync`.
- **Prose rule**: Do not use em dashes in copy or documentation; use colons, commas, or parentheses instead.

## Directory Map

- `src/`: React 18 + TypeScript application (`components/`, `data/`, `hooks/`, `i18n/`, `lib/`, `styles/`, `tests/`, `types/`).
- `Projects/*/README.md`: Canonical source metadata for the 21 portfolio projects (raw code/data inside `Projects/` is gitignored).
- `scripts/`: `sync-projects.ts` (validates and generates `src/data/projects.ts` + copies artifacts + populates `gallery`) and `browser-check.mjs` (Playwright/Chromium localhost smoke check).
- `public/`: Static assets (`images/`, `artifacts/`, `resume.pdf`).
- `docs/`: Active project specifications and guides. `docs/archive/` holds superseded historical plans/PRDs and must not be treated as active specification.

## Verification Commands

Run on Windows PowerShell (or `npm.cmd` when needed):

- `npm run projects:validate`: Validates 21 project READMEs, URLs, and 58 artifact references.
- `npm run projects:sync`: Regenerates `src/data/projects.ts` and copies sanitized artifacts into `public/artifacts/`.
- `npm test`: Runs all 7 Vitest suites (`src/tests/`).
- `npm run build`: Runs strict `tsc && vite build`.
- `node scripts/browser-check.mjs`: Runs isolated headless browser verification against a local production preview (default `http://127.0.0.1:4317`).

## Context Pointers

Read the relevant document when your task touches its scope:

- **Architecture, routing, i18n, CSS modules, or tests**: Read `docs/ARCHITECTURE.md`.
- **Visual design, alternating bands, typography, or motion**: Read `DESIGN.md` and `docs/DESIGN_STANDARDS.md`.
- **Positioning, copywriting rules, section hierarchy, or claim discipline**: Read `docs/PORTFOLIO_STRATEGY.md`.
- **Adding/editing projects, blog posts, tools, credentials, experience, or running sync**: Read `docs/CONTENT_GUIDE.md`.
- **Vercel deployment and pre-release checks**: Read `docs/DEPLOYMENT_GUIDE.md`.
