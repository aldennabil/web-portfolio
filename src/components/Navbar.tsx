import { Locale, PageView } from '../types'
import { messages } from '../i18n/messages'
import { Navigate } from '../hooks/usePortfolioLocation'

export function Navbar({
  lang,
  activePage = 'home',
  hasProject = false,
  hasPost = false,
  navigate,
  languageHref,
}: {
  lang: Locale
  activePage?: PageView
  hasProject?: boolean
  hasPost?: boolean
  navigate: Navigate
  languageHref: (lang: Locale) => string
}) {
  const t = messages(lang)
  const home = `?lang=${lang}`
  const navItems: Array<{
    id: string
    label: string
    href: string
    current?: 'page'
  }> = [
    {
      id: 'about',
      label: t.about,
      href: `?lang=${lang}`,
      current:
        activePage === 'home' && !hasProject && !hasPost ? 'page' : undefined,
    },
    {
      id: 'projects',
      label: t.projects,
      href: `?page=projects&lang=${lang}`,
      current: activePage === 'projects' || hasProject ? 'page' : undefined,
    },
    {
      id: 'activities',
      label: t.activities,
      href: `?page=activities&lang=${lang}`,
      current:
        activePage === 'activities' && !hasProject && !hasPost
          ? 'page'
          : undefined,
    },
    {
      id: 'blog',
      label: t.blog,
      href: `?page=blog&lang=${lang}`,
      current: activePage === 'blog' || hasPost ? 'page' : undefined,
    },
    {
      id: 'contact',
      label: t.contact,
      href: `?lang=${lang}#contact`,
    },
  ]

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href={home}
          onClick={event => navigate(home, event)}
          aria-label={t.home}
        >
          <span>
            Alden Nabil Wibowo Effendy
            <span className="brand-sub">{t.navRoles}</span>
          </span>
        </a>
        <nav aria-label={lang === 'en' ? 'Main navigation' : 'Navigasi utama'}>
          {navItems.map(item => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.current}
              onClick={event => navigate(item.href, event)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="language-switch" aria-label="Language / Bahasa">
          {(['en', 'id'] as const).map(code => (
            <a
              key={code}
              href={languageHref(code)}
              lang={code}
              aria-label={code === 'en' ? 'English' : 'Bahasa Indonesia'}
              aria-current={lang === code ? 'true' : undefined}
              onClick={event => navigate(languageHref(code), event)}
            >
              {code.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
