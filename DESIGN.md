# Design System: Light-First Swiss Editorial Minimalist

## 1. Visual World & Intent

A studio monograph combining `victoreke.com`-inspired layout clarity with strict 2-color alternating full-bleed bands (`#F3F3F1` Light and `#21201E` Dark Charcoal), rounded floating cards, and a single high-contrast Signal Orange accent.

## 2. Color Tokens & Alternating Bands (`src/styles/variables.css`)

- **Section Band Rhythm (2 colors only)**:
  - `.band-light` (Hero, Tools & Expertise, Contact & Footer, Projects page, Blog page, CaseStudyView): `#f3f3f1` ground, `#fdfdfc` floating cards, `#141517` display ink, `#c83709` / `#b83208` Signal Orange accent.
  - `.band-dark` (Work Experience, Featured Projects): `#21201e` warm charcoal ground, `#2a2926` cards, `#f6f5f2` display ink, `#d5d3cd` body ink, `#a4a098` muted ink, `#f05a28` / `#ff7a4d` Signal Orange accent.
- **Floating Navbar**:
  - Always solid `--bg-nav: #fdfdfc` with `--shadow-nav` and 4 primary links (`About`, `Projects`, `Blog`, `Contact`) plus `EN | ID` pill switcher.

## 3. Typography

- **Display & UI (`--font-display`, `--font-sans`)**: `Schibsted Grotesk` (tightly tracked headings `-0.03em` to `-0.04em`, `text-wrap: balance`).
- **Editorial Prose (`--font-serif`)**: `Source Serif 4` (hero overview, section subtitles, case study deck, blog articles, and long-form narrative).
- **Tabular Numerals (`--font-mono`)**: `JetBrains Mono` (`font-variant-numeric: tabular-nums`, used for GPA, experience dates, and counts).

## 4. Layout & Components

- **Home Sequence**: Hero (`band-light`, role headline + social links + portrait/Education card) -> Work Experience (`band-dark`, 2-column timeline with icon boxes and vertical hairlines) -> Tools & Expertise (`band-light`, 20 logo+text technical tools with no ratings/nontechnical rows + 3 skill intersections + slim A4-horizontal credentials rail with 1 full-width mouse scroller) -> Featured Projects (`band-dark`, `gammafest` & `finsight`) -> Contact & Footer (`band-light`).
- **Dedicated Pages**: `?page=projects` (5-category filterable grid of all 21 projects) and `?page=blog` (`src/data/blog.ts`, honest empty state when no posts exist yet, plus full serif reader at `?page=blog&post=<slug>`).
- **Horizontal Rail Scroller (`HorizontalRail.tsx`)**: Single full-width mouse-controllable scrollbar (`role="scrollbar"`, click-to-jump, drag scrubbing, keyboard nav); no duplicate arrow buttons.
- **Case Study View (`CaseStudyView.tsx`)**: 2-column header (title/meta/summary/tags left, 1 rounded 16:9 cover image with `<figcaption>` right) -> Executive Summary Strip (`My contribution` + `Finding / deliverable`) -> serif methodology/problem/limitations -> Output & Chart Gallery -> sticky `Sources & artifacts` sidebar with file-type badges.

## 5. Motion

- **Hero Stagger**: Gentle upward entrance (`heroRise`, `460ms`, `55ms` stagger).
- **Scroll Reveal**: Scoped under `html.js-motion` (`useRevealOnScroll`) so content stays 100% visible without JS.
- **Micro-Interactions**: Subtle image hover zoom, directional arrow nudge, zero `transition: all`, and full `prefers-reduced-motion: reduce` support.
