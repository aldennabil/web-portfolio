# Alden Nabil Wibowo Effendy: Portfolio Web Application

Personal Applied Data Science portfolio for **Alden Nabil Wibowo Effendy**, final-year Statistics & Data Science undergraduate at IPB University.

Built with **React 18**, **TypeScript**, **Vite**, and **Vanilla CSS**, featuring bilingual EN/ID UI support, URL-addressable project case studies, horizontal evidence rails, and a Markdown-driven project synchronization pipeline.

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Modular Vanilla CSS with CSS custom properties (`Newsreader`, `DM Sans`, `Cascadia Code` / system monospace)
- **Icons**: Lucide React (`lucide-react`)
- **Testing**: Vitest (6 test suites) + `scripts/browser-check.mjs`
- **Deployment**: Vercel (`vercel.json`)

## Project Structure

```text
Web Portofolio/
├── AGENTS.md                 # AI agent entrypoint, guardrails, and doc pointers
├── README.md                 # Repository overview and setup
├── index.html                # HTML entrypoint and SEO metadata
├── package.json              # Scripts and dependencies
├── Projects/                 # Canonical project README.md metadata (raw project files gitignored)
├── public/                   # Static assets (images/, artifacts/, resume.pdf)
├── scripts/
│   ├── sync-projects.ts      # Validates Projects/*/README.md and generates src/data/projects.ts
│   ├── browser-check.mjs     # Localhost Chromium smoke & responsive check
│   └── ...                   # Image/plot preparation utilities
├── docs/
│   ├── ARCHITECTURE.md       # System design, component tree, state, and CSS modules
│   ├── CONTENT_GUIDE.md      # Updating projects, skills, experience, and credentials
│   ├── DEPLOYMENT_GUIDE.md   # Vercel build and release workflow
│   ├── DESIGN_STANDARDS.md   # Anti-AI-slop design directives and tokens
│   ├── PORTFOLIO_STRATEGY.md # Positioning, narrative, and claim discipline
│   └── archive/              # Superseded historical PRDs and rebuild plans
└── src/
    ├── App.tsx               # Location-driven shell and lazy CaseStudyView boundary
    ├── main.tsx              # React DOM entrypoint
    ├── components/           # Active UI sections, rails, cards, and subskill dialog
    ├── data/                 # Profile, experience, certifications, skills, and generated projects
    ├── hooks/                # usePortfolioLocation (URL params, history, scroll restoration)
    ├── i18n/                 # EN/ID UI dictionary (messages.ts)
    ├── lib/                  # URL state, localization helpers, project filters, source parser
    ├── styles/               # Modular CSS (variables, global, layout, projects, credentials, why-me)
    ├── tests/                # Vitest unit, schema, behavior, asset, and UI tests
    └── types/                # Shared TypeScript interfaces
```

## Local Development

### Prerequisites

- Node.js 18+
- npm

### Commands

```bash
# Install dependencies
npm install

# Start Vite dev server (http://localhost:5173)
npm run dev

# Validate canonical project metadata and artifacts
npm run projects:validate

# Sync Projects/*/README.md into src/data/projects.ts and public/artifacts/
npm run projects:sync

# Run unit, schema, and asset tests
npm test

# Build production bundle (strict TypeScript + Vite)
npm run build

# Preview production build
npm run preview
```

## Documentation

- [AGENTS.md](AGENTS.md): Rules, factual boundaries, and navigation index for AI agents.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Technical architecture and module reference.
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md): Content maintenance and `projects:sync` pipeline.
- [docs/DESIGN_STANDARDS.md](docs/DESIGN_STANDARDS.md): Visual and frontend engineering standards.
- [docs/PORTFOLIO_STRATEGY.md](docs/PORTFOLIO_STRATEGY.md): Positioning and editorial strategy.
- [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md): Vercel deployment instructions.
