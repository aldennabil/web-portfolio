import { archiveCategory } from '../lib/project-filters'
import { Locale, LocalizedText, Project } from '../types'
import { messages } from '../i18n/messages'
import { localized } from '../lib/portfolio-content'
import { Navigate } from '../hooks/usePortfolioLocation'
import { ProjectImage } from './ProjectImage'

const sourceLabelsId: Record<string, string> = {
  'Research report': 'Laporan penelitian',
  'Analysis report': 'Laporan analisis',
  Presentation: 'Presentasi',
  'Analysis script': 'Skrip analisis',
  'User Guide': 'Panduan pengguna',
  'Third-place certificate': 'Sertifikat juara 3',
  'Most Applicable award': 'Penghargaan Most Applicable',
}

function artifactBadge(label: string, url: string) {
  const lower = url.toLowerCase()
  if (lower.startsWith('https://doi.org/')) return 'DOI'
  if (lower.endsWith('.py')) return 'PY'
  if (lower.includes('github.com')) return 'REPO'
  if (label === 'Application' || label === 'Aplikasi') return 'APP'
  if (lower.endsWith('.ipynb')) return 'IPYNB'
  if (lower.endsWith('.docx')) return 'DOCX'
  if (lower.endsWith('.pdf')) return 'PDF'
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'HTML'
  if (lower.endsWith('.xlsx') || lower.endsWith('.csv')) return 'DATA'
  if (lower.endsWith('.pptx')) return 'SLIDES'
  if (/\.(png|jpe?g|webp|svg)$/i.test(lower)) return 'IMG'
  return 'LINK'
}

export default function CaseStudyView({
  project,
  lang,
  navigate,
}: {
  project?: Project
  lang: Locale
  navigate: Navigate
}) {
  const t = messages(lang)
  const projectsHome = `?page=projects&lang=${lang}`

  if (!project) {
    return (
      <div className="band-light">
        <div className="container">
          <div className="not-found">
            <h1>404: {t.notFound}</h1>
            <p>{t.notFoundNote}</p>
            <a
              className="button"
              href={projectsHome}
              onClick={e => navigate(projectsHome, e)}
            >
              {t.back}
            </a>
          </div>
        </div>
      </div>
    )
  }

  const editorial = project.portfolio!
  const caption = editorial.caption ? localized(editorial.caption, lang) : null
  const contributionText = editorial.contribution
    ? localized(editorial.contribution, lang)
    : null
  const findingsText = localized(
    editorial.results ?? { en: project.results },
    lang,
  )

  const block = (title: string, value?: LocalizedText) => {
    if (!value?.en) return null
    const content = localized(value, lang)
    return (
      <section className="case-block">
        <h2>{title}</h2>
        {content.fallback && (
          <p className="translation-note">{t.fallback}</p>
        )}
        <p className="case-copy" lang={content.lang}>
          {content.text}
        </p>
      </section>
    )
  }

  const artifacts = [...(project.artifacts?.extraUrls ?? [])]
  if (project.githubUrl) {
    artifacts.unshift({ label: 'GitHub', url: project.githubUrl })
  }
  if (project.demoUrl) {
    artifacts.unshift({
      label: lang === 'id' ? 'Aplikasi' : 'Application',
      url: project.demoUrl,
    })
  }
  if (project.paperUrl) {
    const draft = artifacts.findIndex(a => a.label === 'Research report')
    if (draft >= 0) artifacts[draft] = { ...artifacts[draft], label: t.draft }
    artifacts.unshift({ label: t.publication, url: project.paperUrl })
  }

  const gallery = project.gallery ?? []

  return (
    <div className="band-light">
      <div className="container">
        <article className="case-study view-stage">
          <a
            className="text-link case-back"
            href={projectsHome}
            onClick={e => navigate(projectsHome, e)}
          >
            ← {t.back}
          </a>

          <header className="case-header-grid">
            <div className="case-header-copy">
              <h1>{project.title}</h1>
              <div className="meta">
                {editorial.figures && <>{localized(archiveCategory(project.id).label, lang).text} / </>}
                {localized(editorial.status, lang).text} / {project.period}
              </div>
              <p className="case-deck">
                {localized(editorial.summary, lang).text}
              </p>
              <div className="case-tags">
                {project.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <figure className="case-cover-figure">
              <a
                href={project.image}
                target="_blank"
                rel="noreferrer"
                aria-label={t.figure}
              >
                <ProjectImage src={project.image} alt={project.title} eager />
              </a>
              {caption && (
                <figcaption lang={caption.lang}>
                  {caption.fallback && <span>{t.fallback} </span>}
                  {caption.text}
                </figcaption>
              )}
            </figure>
          </header>

          <section className="case-summary-strip" aria-label={t.outcome}>
            {contributionText && (
              <div className="case-summary-item">
                <h2>{t.role}</h2>
                <p lang={contributionText.lang}>{contributionText.text}</p>
              </div>
            )}
            <div className="case-summary-item">
              <h2>{t.outcome}</h2>
              <p lang={findingsText.lang}>{findingsText.text}</p>
            </div>
          </section>

          <div className="case-layout">
            <div className="case-main">
              {block(t.problem, editorial.problem ?? { en: project.problem })}
              {block(
                t.method,
                editorial.methodology ?? { en: project.methodology },
              )}
              {gallery.length > 0 && (
                <section className="case-block">
                  <h2>{t.outputGallery}</h2>
                  <div className="case-gallery-grid">
                    {gallery.map((imgUrl, index) => {
                      const figure = editorial.figures?.[index]
                      const label = figure
                        ? localized(figure, lang).text
                        : `${project.title} ${t.outputGallery} ${index + 1}`
                      return (
                        <a
                          key={imgUrl}
                          className="case-gallery-item"
                          href={imgUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${t.figure}: ${label}`}
                        >
                          <ProjectImage src={imgUrl} alt={label} />
                          {figure && <span className="figure-caption">{label}</span>}
                        </a>
                      )
                    })}
                  </div>
                </section>
              )}
              {block(t.interpretation, editorial.interpretation)}
              {block(t.limitations, editorial.limitations)}
              {block(t.team, editorial.teamContribution)}
            </div>
            <aside className="case-sources">
              <span className="case-sources-title">{t.sources}</span>
              {artifacts.length ? (
                <ul>
                  {artifacts.map((a, i) => (
                    <li key={`${a.url}-${i}`}>
                      <a href={a.url} target="_blank" rel="noreferrer">
                        <span className="artifact-kind-badge">
                          {artifactBadge(a.label, a.url)}
                        </span>
                        <span className="artifact-label">
                          {lang === 'id' ? sourceLabelsId[a.label] ?? a.label : a.label}
                        </span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{t.noSources}</p>
              )}
            </aside>
          </div>
        </article>
      </div>
    </div>
  )
}
