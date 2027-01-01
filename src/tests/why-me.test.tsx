import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { SKILL_CATEGORIES, TECHNICAL_TOOLS } from '../data/skills'
import { PROJECTS_DATA } from '../data/projects'
import { projectsForSubskill } from '../lib/project-filters'
import { WhyMe } from '../components/WhyMe'
import { ExperienceSection } from '../components/ExperienceSection'

describe('Tools & Expertise, skills, and single-scroller credentials', () => {
  it('maps subskills to specific, existing evidence instead of returning an entire category', () => {
    const forecasting = SKILL_CATEGORIES[0].subskills[0]
    const bayesian = SKILL_CATEGORIES[0].subskills[1]
    expect(
      projectsForSubskill(PROJECTS_DATA, forecasting).map(
        project => project.id,
      ),
    ).toEqual(['commodity-ts'])
    expect(
      projectsForSubskill(PROJECTS_DATA, bayesian).map(project => project.id),
    ).toEqual(['bayesian-spatial'])

    for (const category of SKILL_CATEGORIES) {
      for (const skill of category.subskills) {
        expect(projectsForSubskill(PROJECTS_DATA, skill).length).toBe(
          skill.projectIds.length,
        )
        expect(skill.projectIds.length).toBeGreaterThan(0)
      }
    }
  })

  it('lists SQL, RStudio, and IBM SPSS among the 20 unrated technical tools', () => {
    const ids = TECHNICAL_TOOLS.map(tool => tool.id)
    expect(ids).toContain('sql')
    expect(ids).toContain('rstudio')
    expect(ids).toContain('spss')
    expect(ids).toContain('scipy')
    expect(ids).toContain('xgboost')
    expect(ids).toContain('lightgbm')
  })

  it('renders Tools & Expertise without filler subtitle and shows interactive Unique Intersection diagram', () => {
    const html = renderToStaticMarkup(
      <WhyMe lang="en" navigate={() => {}} />,
    )
    expect(html).toContain('Tools &amp; Expertise')
    expect(html).toContain('tools-grid')
    expect(html).not.toContain('Languages, libraries, and software')
    expect(html).not.toContain('Self-rated')
    expect(html).not.toContain('Nontechnical')
    expect(html).toContain('Certifications &amp; Awards')
    expect(html).toContain('Where my skills connect')
    expect(html).toContain('venn-svg')
    expect(html).toContain('Applied Data Science')
    expect(html).toContain('multiplier-bar')
    expect(html).toContain('intersection-project-list')
    expect(html).toContain('aria-haspopup="dialog"')
    expect(html).toContain('role="scrollbar"')
    expect(html).not.toContain('rail-controls')
    expect(html).not.toContain('Scroll to see more')
    expect(html).toContain('credential-card-link')
    expect(html).toContain('credential-tags')
    expect(html).not.toContain('View credential')

    const experience = renderToStaticMarkup(
      <ExperienceSection lang="en" navigate={() => {}} />,
    )
    expect(experience).not.toContain('credentials-track')
  })
})
