import { Component, lazy, ReactNode, Suspense, useEffect } from 'react'
import { PROJECTS_DATA } from './data/projects'
import { BLOG_POSTS } from './data/blog'
import { Locale } from './types'
import { messages } from './i18n/messages'
import { usePortfolioLocation } from './hooks/usePortfolioLocation'
import { Navbar } from './components/Navbar'
import { PortfolioHome } from './components/PortfolioHome'
import { ProjectsPage } from './components/ProjectsPage'
import { ActivitiesPage } from './components/ActivitiesPage'
import { BlogPage } from './components/BlogPage'

const CaseStudyView = lazy(() => import('./components/CaseStudyView'))

class CaseBoundary extends Component<
  { children: ReactNode; lang: Locale },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    const t = messages(this.props.lang)
    return this.state.failed ? (
      <div className="band-light">
        <div className="container">
          <div className="empty-state">
            <p>{t.failed}</p>
            <button className="button" onClick={() => window.location.reload()}>
              {t.retry}
            </button>
          </div>
        </div>
      </div>
    ) : (
      this.props.children
    )
  }
}

export function App() {
  const location = usePortfolioLocation()
  const { lang, page, projectId, postSlug, navigate, languageHref } = location
  const t = messages(lang)
  const project = PROJECTS_DATA.find(p => p.id === projectId)
  const post = BLOG_POSTS.find(p => p.slug === postSlug)

  useEffect(() => {
    if (projectId !== null) {
      document.title = `${project?.title ?? t.notFound} | Alden Nabil`
    } else if (postSlug !== null) {
      document.title = `${post?.title[lang] ?? post?.title.en ?? t.blogTitle} | Alden Nabil`
    } else if (page === 'projects') {
      document.title = `${t.projects} | Alden Nabil`
    } else if (page === 'activities') {
      document.title = `${t.activitiesTitle} | Alden Nabil`
    } else if (page === 'blog') {
      document.title = `${t.blogTitle} | Alden Nabil`
    } else {
      document.title = 'Applied Data Science | Alden Nabil'
    }
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute(
      'content',
      project?.portfolio?.summary[lang] ??
        project?.summary ??
        post?.summary[lang] ??
        post?.summary.en ??
        (page === 'activities' ? t.activitiesNote : t.intro),
    )
  }, [
    project,
    projectId,
    post,
    postSlug,
    page,
    lang,
    t.intro,
    t.notFound,
    t.projects,
    t.activitiesTitle,
    t.activitiesNote,
    t.blogTitle,
  ])

  const showingHome =
    projectId === null && postSlug === null && page === 'home'

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.skip}
      </a>
      <Navbar
        lang={lang}
        activePage={page}
        hasProject={projectId !== null}
        hasPost={postSlug !== null}
        navigate={navigate}
        languageHref={languageHref}
      />
      <main id="main-content" tabIndex={-1}>
        <div hidden={!showingHome}>
          <PortfolioHome lang={lang} navigate={navigate} />
        </div>
        {projectId !== null ? (
          <CaseBoundary key={projectId} lang={lang}>
            <Suspense
              fallback={
                <div className="band-light">
                  <div className="container">
                    <p className="loading-state" role="status">
                      {t.loading}
                    </p>
                  </div>
                </div>
              }
            >
              <CaseStudyView project={project} lang={lang} navigate={navigate} />
            </Suspense>
          </CaseBoundary>
        ) : page === 'blog' || postSlug !== null ? (
          <BlogPage lang={lang} postSlug={postSlug} navigate={navigate} />
        ) : page === 'activities' ? (
          <ActivitiesPage lang={lang} navigate={navigate} />
        ) : page === 'projects' ? (
          <ProjectsPage lang={lang} navigate={navigate} />
        ) : null}
      </main>
      <footer className="site-footer-band band-light">
        <div className="site-footer container">
          <span>
            © {new Date().getFullYear()} {t.authored}
          </span>
          <span>{t.based}</span>
        </div>
      </footer>
    </>
  )
}

export default App
