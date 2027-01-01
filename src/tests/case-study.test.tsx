import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import CaseStudyView from '../components/CaseStudyView'
import { PROJECTS_DATA } from '../data/projects'

describe('CaseStudyView summary-first layout and gallery', () => {
  it('renders executive summary strip, figcaption, output gallery, and artifact type badges', () => {
    const gammafest = PROJECTS_DATA.find(p => p.id === 'gammafest')
    expect(gammafest).toBeDefined()
    expect(gammafest?.gallery?.length).toBeGreaterThan(0)

    const html = renderToStaticMarkup(
      <CaseStudyView project={gammafest} lang="en" navigate={() => {}} />,
    )

    expect(html).toContain('case-header-grid')
    expect(html).toContain('case-cover-figure')
    expect(html).toContain('case-summary-strip')
    expect(html).toContain('My contribution')
    expect(html).toContain('Key result')
    expect(html).toContain('<figcaption')
    expect(html).toContain('Charts &amp; results')
    expect(html).toContain('case-gallery-grid')
    expect(html).toContain('artifact-kind-badge')
    expect(html).toContain('REPO')
  })

  it('provides both languages for every published case study', () => {
    for (const project of PROJECTS_DATA) {
      const copy = project.portfolio!
      for (const field of [copy.status, copy.summary, copy.problem, copy.methodology,
        copy.results, copy.limitations, ...[copy.contribution, copy.teamContribution,
        copy.caption].filter(Boolean)]) {
        expect(field?.en.trim(), project.id).toBeTruthy()
        expect(field?.id?.trim(), project.id).toBeTruthy()
      }
    }
  })

  it('keeps the original Gammafest assets and checks every new bilingual gallery', () => {
    const gamma = PROJECTS_DATA.find(p => p.id === 'gammafest')
    expect(gamma?.image).toBe('/images/projects/spotlight-gammafest.jpg')
    expect(gamma?.gallery).toHaveLength(4)
    for (const p of PROJECTS_DATA.filter(item => item.id !== 'gammafest')) {
      expect(p.image).toBe(`/images/project-covers/${p.id}.webp`)
      const figures = p.portfolio?.figures ?? []
      expect(figures.length, p.id).toBeGreaterThan(0)
      expect(p.gallery).toEqual(figures.map(f => `/images/projects/${p.id}/${f.file}`))
      for (const lang of ['en', 'id'] as const) {
        expect(p.portfolio?.interpretation?.[lang]?.trim(), p.id).toBeTruthy()
        expect(figures.every(f => f[lang]?.trim()), p.id).toBe(true)
      }
    }
  })

  it('presents the published Bayes paper before the local draft', () => {
    const project = PROJECTS_DATA.find(p => p.id === 'bayesian-spatial')
    const html = renderToStaticMarkup(
      <CaseStudyView project={project} lang="id" navigate={() => {}} />,
    )
    expect(html).toContain('https://doi.org/10.29244/ijsa.v10i2p169-181')
    expect(html).toContain('Artikel terbit (DOI)')
    expect(html.indexOf('Draf penelitian')).toBeGreaterThan(html.indexOf('Artikel terbit (DOI)'))
  })

  it('marks English fallback when a translation is missing', () => {
    const source = PROJECTS_DATA[0]
    const project = {
      ...source,
      portfolio: { ...source.portfolio!, problem: { en: 'English only' } },
    }
    const html = renderToStaticMarkup(
      <CaseStudyView project={project} lang="id" navigate={() => {}} />,
    )
    expect(html).toContain('translation-note')
    expect(html).toContain('lang="en">English only')
  })

  it('renders 404 state cleanly when project is missing', () => {
    const html = renderToStaticMarkup(
      <CaseStudyView project={undefined} lang="en" navigate={() => {}} />,
    )
    expect(html).toContain('404')
    expect(html).toContain('Project not found')
  })
})
