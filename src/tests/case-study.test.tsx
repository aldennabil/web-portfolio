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
    expect(html).toContain('Finding / deliverable')
    expect(html).toContain('<figcaption')
    expect(html).toContain('Output &amp; chart gallery')
    expect(html).toContain('case-gallery-grid')
    expect(html).toContain('artifact-kind-badge')
    expect(html).toContain('REPO')
  })

  it('renders 404 state cleanly when project is missing', () => {
    const html = renderToStaticMarkup(
      <CaseStudyView project={undefined} lang="en" navigate={() => {}} />,
    )
    expect(html).toContain('404')
    expect(html).toContain('Project not found')
  })
})
