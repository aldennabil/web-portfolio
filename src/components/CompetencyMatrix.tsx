import { KeyboardEvent, useCallback, useState } from 'react'
import {
  SKILL_CATEGORIES,
  Subskill,
  UNIQUE_INTERSECTION,
} from '../data/skills'
import { PROJECTS_DATA } from '../data/projects'
import { localized, projectHref } from '../lib/portfolio-content'
import { Locale } from '../types'
import { messages } from '../i18n/messages'
import { Navigate } from '../hooks/usePortfolioLocation'
import { SubskillProjectsDialog } from './SubskillProjectsDialog'

type PillarId =
  | 'intersection'
  | 'statistical-science'
  | 'data-ml-engineering'
  | 'risk-decision'

const ALL_SUBSKILLS: Subskill[] = SKILL_CATEGORIES.flatMap(c => c.subskills)

export function CompetencyMatrix({
  lang,
  navigate,
}: {
  lang: Locale
  navigate: Navigate
}) {
  const t = messages(lang)
  const [activeId, setActiveId] = useState<PillarId>('intersection')
  const [selected, setSelected] = useState<Subskill | null>(null)
  const closeDialog = useCallback(() => setSelected(null), [])

  const activeCategory = SKILL_CATEGORIES.find(cat => cat.id === activeId)
  const activeProjectIds = activeCategory
    ? activeCategory.projectIds
    : [...UNIQUE_INTERSECTION.projectIds]
  const activeProjects = activeProjectIds
    .map(id => PROJECTS_DATA.find(project => project.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const activeSubskills = activeCategory
    ? activeCategory.subskills
    : UNIQUE_INTERSECTION.subskillKeys
        .map(key => ALL_SUBSKILLS.find(s => s.key === key))
        .filter((s): s is Subskill => Boolean(s))

  const activeTitle = activeCategory
    ? localized(activeCategory.label, lang).text
    : localized(UNIQUE_INTERSECTION.title, lang).text
  const activeMeaning = activeCategory
    ? localized(activeCategory.intersection, lang).text
    : localized(UNIQUE_INTERSECTION.meaning, lang).text

  const onNodeKeyDown = (id: PillarId) => (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setActiveId(id)
    }
  }

  return (
    <div className="competency-section" aria-labelledby="intersections-title">
      <div className="subheading">
        <h3 id="intersections-title">{t.why}</h3>
      </div>

      <div className="intersection-layout">
        <div className="intersection-visual-card">
          <svg
            className="venn-svg"
            viewBox="0 0 460 356"
            role="group"
            aria-label={t.intersectionHint}
          >
            <g
              className="venn-node"
              role="button"
              tabIndex={0}
              data-pillar="statistical-science"
              aria-pressed={activeId === 'statistical-science'}
              onClick={() => setActiveId('statistical-science')}
              onKeyDown={onNodeKeyDown('statistical-science')}
            >
              <circle
                cx="230"
                cy="122"
                r="102"
                className="venn-circle"
              />
              <text x="230" y="72" className="venn-label">
                {lang === 'id' ? 'Sains' : 'Statistical'}
              </text>
              <text x="230" y="90" className="venn-label">
                {lang === 'id' ? 'Statistika' : 'Science'}
              </text>
            </g>

            <g
              className="venn-node"
              role="button"
              tabIndex={0}
              data-pillar="data-ml-engineering"
              aria-pressed={activeId === 'data-ml-engineering'}
              onClick={() => setActiveId('data-ml-engineering')}
              onKeyDown={onNodeKeyDown('data-ml-engineering')}
            >
              <circle
                cx="154"
                cy="236"
                r="102"
                className="venn-circle"
              />
              <text x="118" y="256" className="venn-label">
                {lang === 'id' ? 'Rekayasa' : 'Data & ML'}
              </text>
              <text x="118" y="274" className="venn-label">
                {lang === 'id' ? 'Data & ML' : 'Engineering'}
              </text>
            </g>

            <g
              className="venn-node"
              role="button"
              tabIndex={0}
              data-pillar="risk-decision"
              aria-pressed={activeId === 'risk-decision'}
              onClick={() => setActiveId('risk-decision')}
              onKeyDown={onNodeKeyDown('risk-decision')}
            >
              <circle
                cx="306"
                cy="236"
                r="102"
                className="venn-circle"
              />
              <text x="342" y="256" className="venn-label">
                {lang === 'id' ? 'Risiko &' : 'Risk & Decision'}
              </text>
              <text x="342" y="274" className="venn-label">
                {lang === 'id' ? 'Keputusan' : 'Analytics'}
              </text>
            </g>

            <g
              className="venn-node venn-node-center"
              role="button"
              tabIndex={0}
              data-pillar="intersection"
              aria-pressed={activeId === 'intersection'}
              onClick={() => setActiveId('intersection')}
              onKeyDown={onNodeKeyDown('intersection')}
            >
              <rect
                x="136"
                y="168"
                width="188"
                height="54"
                rx="27"
                className="venn-center-pill"
              />
              <text x="230" y="191" className="venn-center-text">
                Predictive &amp; Decision
              </text>
              <text x="230" y="209" className="venn-center-text">
                Intelligence
              </text>
            </g>
          </svg>

          <div className="multiplier-flow">
            <span className="multiplier-connector" aria-hidden="true">
              ↓
            </span>
            <div className="multiplier-bar">
              <span className="multiplier-badge">
                {localized(UNIQUE_INTERSECTION.multiplierLabel, lang).text}
              </span>
              <span className="multiplier-traits">
                {localized(UNIQUE_INTERSECTION.multiplierTraits, lang).text}
              </span>
              <span className="multiplier-arrow" aria-hidden="true">
                →
              </span>
              <strong className="multiplier-outcome">
                {localized(UNIQUE_INTERSECTION.multiplierOutcome, lang).text}
              </strong>
            </div>
          </div>
        </div>

        <article className="intersection-detail-card" aria-live="polite">
          <div className="intersection-tabs" role="group" aria-label={t.why}>
            <button
              type="button"
              aria-pressed={activeId === 'intersection'}
              onClick={() => setActiveId('intersection')}
            >
              {localized(UNIQUE_INTERSECTION.shortLabel, lang).text}
            </button>
            {SKILL_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeId === cat.id}
                onClick={() => setActiveId(cat.id as PillarId)}
              >
                {localized(cat.label, lang).text}
              </button>
            ))}
          </div>

          <h4>{activeTitle}</h4>
          <p className="intersection-meaning">{activeMeaning}</p>
          {activeId === 'intersection' && (
            <p className="intersection-direction">
              {localized(UNIQUE_INTERSECTION.directionNote, lang).text}
            </p>
          )}

          <div className="intersection-block">
            <h5>{t.relevantProjects}</h5>
            <ul className="intersection-project-list">
              {activeProjects.map(project => {
                const href = projectHref(project.id, lang)
                return (
                  <li key={project.id}>
                    <a href={href} onClick={e => navigate(href, e)}>
                      <span className="intersection-project-name">
                        {project.title}
                      </span>
                      <span className="intersection-project-meta meta">
                        {project.period}
                      </span>
                      <span className="intersection-project-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="intersection-block">
            <h5>{t.exploreSkills}</h5>
            <div className="intersection-skill-chips">
              {activeSubskills.map(skill => (
                <button
                  key={skill.key}
                  type="button"
                  data-subskill={skill.key}
                  aria-haspopup="dialog"
                  onClick={() => setSelected(skill)}
                >
                  <span>{localized(skill, lang).text}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>

      {selected && (
        <SubskillProjectsDialog
          skill={selected}
          lang={lang}
          navigate={navigate}
          onClose={closeDialog}
        />
      )}
    </div>
  )
}
