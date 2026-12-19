import { Locale } from '../types'
import { BLOG_POSTS } from '../data/blog'
import { PROFILE_DATA } from '../data/profile'
import { messages } from '../i18n/messages'
import { localized } from '../lib/portfolio-content'
import { Navigate } from '../hooks/usePortfolioLocation'

export function BlogPage({
  lang,
  postSlug,
  navigate,
}: {
  lang: Locale
  postSlug: string | null
  navigate: Navigate
}) {
  const t = messages(lang)
  const blogHref = `?page=blog&lang=${lang}`
  const projectsHref = `?page=projects&lang=${lang}`

  if (postSlug !== null) {
    const post = BLOG_POSTS.find(item => item.slug === postSlug)
    if (!post) {
      return (
        <section className="band-light subpage-section view-stage">
          <div className="container">
            <div className="not-found">
              <h1>404: {t.blogNotFound}</h1>
              <p>{t.blogNotFoundNote}</p>
              <a
                className="button"
                href={blogHref}
                onClick={e => navigate(blogHref, e)}
              >
                {t.backToBlog}
              </a>
            </div>
          </div>
        </section>
      )
    }

    const title = localized(post.title, lang)
    const body = localized(post.body, lang)

    return (
      <section className="band-light subpage-section view-stage">
        <div className="container">
          <article className="blog-article">
            <a
              className="text-link case-back"
              href={blogHref}
              onClick={e => navigate(blogHref, e)}
            >
              ← {t.backToBlog}
            </a>
            <header className="blog-article-header">
              <h1 lang={title.lang}>{title.text}</h1>
              <div className="meta">
                {post.date} / {post.readingMinutes} {t.readingTime}
              </div>
              <div className="case-tags">
                {post.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </header>
            {body.fallback && (
              <p className="translation-note">{t.fallback}</p>
            )}
            <div className="case-copy" lang={body.lang}>
              {body.text}
            </div>
          </article>
        </div>
      </section>
    )
  }

  return (
    <section
      className="band-light subpage-section view-stage"
      aria-labelledby="blog-page-title"
    >
      <div className="container">
        <div className="section-heading">
          <h1 id="blog-page-title">
            {t.blogTitle}
            <span className="heading-dot">.</span>
          </h1>
          <p>{t.blogNote}</p>
        </div>

        {BLOG_POSTS.length === 0 ? (
          <div className="blog-empty-card">
            <h2>{t.blogEmptyTitle}</h2>
            <p>{t.blogEmptyNote}</p>
            <div className="hero-actions">
              <a
                className="button primary"
                href={projectsHref}
                onClick={e => navigate(projectsHref, e)}
              >
                <span>{t.viewAllProjects}</span>
                <span className="cta-badge" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a
                className="button"
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="blog-list">
            {BLOG_POSTS.map(post => {
              const href = `?page=blog&post=${encodeURIComponent(post.slug)}&lang=${lang}`
              const title = localized(post.title, lang)
              const summary = localized(post.summary, lang)
              return (
                <article className="blog-card" key={post.slug}>
                  <a href={href} onClick={e => navigate(href, e)}>
                    <h2 lang={title.lang}>{title.text}</h2>
                    <div className="meta">
                      {post.date} / {post.readingMinutes} {t.readingTime}
                    </div>
                    <p lang={summary.lang}>{summary.text}</p>
                    <ul className="project-skill-tags">
                      {post.tags.slice(0, 3).map(tag => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </a>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
