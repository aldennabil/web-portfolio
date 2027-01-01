import { useState } from 'react'
import { Locale } from '../types'
import { PROJECT_CARDS } from '../data/project-cards'
import { messages } from '../i18n/messages'
import { ARCHIVE_CATEGORIES, archiveCategory, archiveProjects } from '../lib/project-filters'
import {
  localized,
  projectHref,
  projectSummary,
} from '../lib/portfolio-content'
import { Navigate } from '../hooks/usePortfolioLocation'
import { ProjectImage } from './ProjectImage'

export function ProjectsPage({
  lang,
  navigate,
}: {
  lang: Locale
  navigate: Navigate
}) {
  const t = messages(lang)
  const [category, setCategory] = useState(() => {
    const saved = typeof window !== 'undefined' && window.history.state?.category
    return ARCHIVE_CATEGORIES.find(item => item.id === saved)?.id ?? 'all'
  })
  const filter = (id: string) => {
    window.history.replaceState({ ...window.history.state, category: id }, '')
    setCategory(id)
  }
  const projects = archiveProjects(PROJECT_CARDS, category)

  return (
    <section
      className="band-light subpage-section view-stage"
      aria-labelledby="projects-page-title"
    >
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <h1 id="projects-page-title">
              {t.projectsPageTitle}
              <span className="heading-dot">.</span>
            </h1>
          </div>
          <span className="count meta" role="status">
            {projects.length} / {PROJECT_CARDS.length} {t.results}
          </span>
        </div>

        <select
          className="category-select"
          value={category}
          aria-label={t.category}
          onChange={event => filter(event.target.value)}
        >
          {ARCHIVE_CATEGORIES.map(item => (
            <option key={item.id} value={item.id}>
              {localized(item.label, lang).text} ({archiveProjects(PROJECT_CARDS, item.id).length})
            </option>
          ))}
        </select>
        <div className="archive-categories" role="group" aria-label={t.category}>
          {ARCHIVE_CATEGORIES.map(item => (
            <button
              type="button"
              key={item.id}
              data-category={item.id}
              className="category-card"
              aria-pressed={category === item.id}
              onClick={() => filter(item.id)}
            >
              <span>{localized(item.label, lang).text}</span>
              <span className="category-count">
                {archiveProjects(PROJECT_CARDS, item.id)
                  .length.toString()
                  .padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>

        <div className="projects-catalog-grid">
          {projects.map(project => {
            const href = projectHref(project.id, lang)
            return (
              <article className="archive-card" key={project.id}>
                <a
                  className="archive-image-link"
                  href={href}
                  onClick={event => navigate(href, event)}
                  aria-label={`${t.caseStudy}: ${project.title}`}
                >
                  <ProjectImage src={project.image} alt={project.title} />
                </a>
                <div className="archive-card-content">
                  <span className="meta">
                    {project.hasFigures && <>{localized(archiveCategory(project.id).label, lang).text} / </>}
                    {project.period}
                  </span>
                  <h2>
                    <a href={href} onClick={event => navigate(href, event)}>
                      {project.title}
                    </a>
                  </h2>
                  <p>{projectSummary(project, lang).text}</p>
                  <ul
                    className="project-skill-tags"
                    aria-label={
                      lang === 'en' ? 'Skills used' : 'Kemampuan yang digunakan'
                    }
                  >
                    {project.tags.slice(0, 4).map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href={href}
                    onClick={event => navigate(href, event)}
                  >
                    {t.caseStudy}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
