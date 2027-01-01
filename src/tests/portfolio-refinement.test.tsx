import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { SKILL_CATEGORIES, TECHNICAL_TOOLS } from '../data/skills'
import { PROJECTS_DATA } from '../data/projects'
import { archiveProjects, ARCHIVE_CATEGORIES } from '../lib/project-filters'
import { Navbar } from '../components/Navbar'
import { ExperienceSection } from '../components/ExperienceSection'
import { ActivitiesPage } from '../components/ActivitiesPage'
import { ProjectsSection } from '../components/ProjectsSection'
import { Hero } from '../components/Hero'
import { messages } from '../i18n/messages'

describe('portfolio restructure', () => {
  it('offers five category controls that partition the full archive without losing projects', () => {
    expect(ARCHIVE_CATEGORIES.map(c => c.id)).toEqual([
      'all',
      'data-science',
      'statistics-risk',
      'bi-systems',
      'others',
    ])
    const groups = ARCHIVE_CATEGORIES.slice(1).flatMap(c =>
      archiveProjects(PROJECTS_DATA, c.id).map(p => p.id),
    )
    expect(groups.length).toBe(22)
    expect(new Set(groups).size).toBe(22)
    expect(
      archiveProjects(PROJECTS_DATA, 'others').some(p => p.id === 'agrimine'),
    ).toBe(true)
    expect(
      archiveProjects(PROJECTS_DATA, 'data-science').some(
        p => p.id === 'gammafest',
      ),
    ).toBe(true)
  })

  it('exposes three intersections and 20 technical tools with SVG logos', () => {
    expect(SKILL_CATEGORIES).toHaveLength(3)
    const ids = new Set(PROJECTS_DATA.map(p => p.id))
    for (const category of SKILL_CATEGORIES) {
      expect(category.subskills.length).toBeGreaterThanOrEqual(3)
      expect(category.projectIds.every(id => ids.has(id))).toBe(true)
    }
    expect(TECHNICAL_TOOLS).toHaveLength(20)
    expect(TECHNICAL_TOOLS.every(t => Boolean(t.logo))).toBe(true)
  })

  it('keeps the personal overview within 30 words in both languages', () => {
    for (const lang of ['en', 'id'] as const) {
      expect(
        messages(lang).intro.trim().split(/\s+/).length,
      ).toBeLessThanOrEqual(30)
    }
  })

  it('renders BRIN and all six activities in Indonesian', () => {
    const work = renderToStaticMarkup(<ExperienceSection lang="id" />)
    const activities = renderToStaticMarkup(<ActivitiesPage lang="id" />)
    expect(work).toContain('Badan Riset dan Inovasi Nasional')
    expect(activities).toContain('Asisten Praktikum Pengantar Sains Data')
    expect((activities.match(/class="activity-item"[^>]+lang="id"/g) ?? []).length).toBe(6)
    expect(work + activities).not.toContain('translation-note')
  })

  it('renders About, Projects, Activities, Blog, and Contact in the floating navbar', () => {
    const html = renderToStaticMarkup(
      <Navbar
        lang="en"
        activePage="home"
        navigate={() => {}}
        languageHref={lang => `?lang=${lang}`}
      />,
    )
    expect(html).toContain('Alden Nabil Wibowo Effendy')
    expect(html).toContain('Student')
    expect(html).toContain('About')
    expect(html).toContain('Projects')
    expect(html).toContain('Activities')
    expect(html).toContain('Blog')
    expect(html).toContain('Contact')
    expect(html).not.toContain('brand-monogram')
  })

  it('renders exactly two featured projects (Gammafest and FinSight) on Home', () => {
    const html = renderToStaticMarkup(
      <ProjectsSection lang="en" navigate={() => {}} />,
    )
    expect(html).toContain('Football Outcome')
    expect(html).toContain('FinSight')
    expect(html).toContain('?page=projects&amp;lang=en')
    expect(html).not.toContain('Four projects. Different problems')
  })

  it('renders only BRIN (with sneak peek photo) and Open to Opportunities in Work Experience', () => {
    const html = renderToStaticMarkup(
      <ExperienceSection lang="en" navigate={() => {}} />,
    )
    expect(html).toContain('BRIN')
    expect(html).toContain('NAVIGASI')
    expect(html).toContain('Open to Opportunities')
    expect(html).toContain('#contact')
    expect(html).toContain('/images/experience/brin-1.jpg')
    expect(html).toContain('media-carousel')
    expect(html).not.toContain(
      'Applied data science and data engineering internship experience',
    )
    expect(html).not.toContain('?page=activities')
    expect(html).not.toContain('DEKA')
    expect(html).not.toContain('FinSight')
    expect(html).not.toContain('Teaching Assistant')
    expect(html).toContain('experience-grid--single')
  })

  it('renders the IPB University PNG logo in the Hero Education card', () => {
    const html = renderToStaticMarkup(<Hero lang="en" navigate={() => {}} />)
    expect(html).toContain('/images/ipb-logo.png')
    expect(html).toContain('IPB University')
  })

  it('renders the chronological Activities page with Teaching Assistant first', () => {
    const html = renderToStaticMarkup(
      <ActivitiesPage lang="en" navigate={() => {}} />,
    )
    const taIndex = html.indexOf('Teaching Assistant')
    const gsbIndex = html.indexOf('Gamma Sigma Beta')
    expect(taIndex).toBeGreaterThan(-1)
    expect(gsbIndex).toBeGreaterThan(taIndex)
    expect((html.match(/class="activity-item"/g) ?? []).length).toBe(6)
    expect(html).toContain('activity-media')
    expect(html).toContain('media-carousel')
    expect(html).toContain('/images/activities/gsb-1.jpg')
    expect(html).toContain('activity-top--no-media')
    expect(html).not.toContain('fesma.jpg')
    expect(html).toContain('activity-description')
  })
})
