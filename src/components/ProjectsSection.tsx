import { Locale } from '../types'
import { PROJECT_CARDS } from '../data/project-cards'
import { messages } from '../i18n/messages'
import { Navigate } from '../hooks/usePortfolioLocation'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { ProjectSpotlight } from './ProjectSpotlight'

const FEATURED_IDS = ['gammafest', 'finsight'] as const

export function ProjectsSection({
  lang,
  navigate,
}: {
  lang: Locale
  navigate: Navigate
}) {
  const t = messages(lang)
  const { ref, revealProps } = useRevealOnScroll<HTMLElement>()
  const featured = FEATURED_IDS.map(id =>
    PROJECT_CARDS.find(project => project.id === id),
  ).filter((project): project is NonNullable<typeof project> => Boolean(project))
  const allProjectsHref = `?page=projects&lang=${lang}`

  return (
    <section
      ref={ref}
      id="projects"
      className="page-section band-dark reveal-section"
      aria-labelledby="projects-title"
      tabIndex={-1}
      {...revealProps}
    >
      <div className="container">
        <div className="section-heading section-heading-row">
          <h2 id="projects-title">
            {t.featuredProjects}
            <span className="heading-dot">.</span>
          </h2>
          <a
            className="text-link section-action-link"
            href={allProjectsHref}
            onClick={event => navigate(allProjectsHref, event)}
          >
            <span>
              {t.viewAllProjects} ({PROJECT_CARDS.length})
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="spotlight-grid">
          {featured.map((project, index) => (
            <ProjectSpotlight
              key={project.id}
              project={project}
              index={index}
              lang={lang}
              navigate={navigate}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
