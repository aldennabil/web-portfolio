import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { PROJECT_CARDS } from '../data/project-cards'
import { PROJECTS_DATA } from '../data/projects'
import { CERTIFICATIONS_DATA } from '../data/certifications'
import { EXPERIENCE_DATA } from '../data/experience'
import { ACTIVITIES_DATA } from '../data/activities'
import { TECHNICAL_TOOLS } from '../data/skills'

describe('published evidence', () => {
  it('keeps card metadata in sync without shipping full studies', () => {
    expect(PROJECT_CARDS.map(card => card.id)).toEqual(PROJECTS_DATA.map(p => p.id))
    PROJECT_CARDS.forEach((card, i) => {
      const { hasFigures, ...metadata } = card
      expect(PROJECTS_DATA[i]).toMatchObject(metadata)
      expect(hasFigures).toBe(Boolean(PROJECTS_DATA[i].portfolio?.figures))
      expect(card.portfolio).not.toHaveProperty('methodology')
    })
  })

  it('every referenced local image, certificate and artifact exists', () => {
    const urls = PROJECTS_DATA.flatMap(p => [
      p.image,
      ...(p.gallery ?? []),
      ...(p.artifacts?.extraUrls?.map(a => a.url) ?? []),
    ])
    urls.push(
      ...TECHNICAL_TOOLS.map(tool => `/images/tools/${tool.logo}.svg`),
    )
    urls.push(
      ...CERTIFICATIONS_DATA.flatMap(c => [c.image, c.pdfUrl, `/images/certifications/thumbs/${c.id}.webp`]),
      ...EXPERIENCE_DATA.flatMap(e => [
        e.image,
        ...(e.images?.map(i => i.src) ?? []),
      ]),
      ...ACTIVITIES_DATA.flatMap(a => [
        a.image,
        ...(a.images?.map(i => i.src) ?? []),
      ]),
      ...[...EXPERIENCE_DATA, ...ACTIVITIES_DATA].flatMap(item =>
        (item.images ?? []).flatMap(slide =>
          slide.srcSet?.split(',').map(entry => entry.trim().split(' ')[0]) ?? [],
        ),
      ),
      '/resume.pdf',
      '/images/portrait.jpg',
      '/images/ipb-logo.png',
    )
    const missing = urls
      .filter((url): url is string => Boolean(url?.startsWith('/')))
      .filter(
        url =>
          !existsSync(path.resolve('public', '.' + decodeURIComponent(url))),
      )
    expect(missing).toEqual([])
  })

  it('public text exports contain no Windows user paths and notebooks remain valid JSON', () => {
    for (const project of PROJECTS_DATA) {
      for (const artifact of project.artifacts?.extraUrls ?? []) {
        if (!/\.(html?|ipynb|rmd|md|r|py)$/i.test(artifact.url)) continue
        const text = readFileSync(
          path.resolve('public', '.' + decodeURIComponent(artifact.url)),
          'utf8',
        )
        expect(text, artifact.url).not.toMatch(/[A-Za-z]:[\\/]+Users[\\/]+/)
        if (/\.ipynb$/i.test(artifact.url)) {
          expect(() => JSON.parse(text), artifact.url).not.toThrow()
        }
      }
    }
  })
})
