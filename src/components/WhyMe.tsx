import { Locale } from '../types'
import { Navigate } from '../hooks/usePortfolioLocation'
import { messages } from '../i18n/messages'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { SkillToolkit } from './SkillToolkit'
import { CompetencyMatrix } from './CompetencyMatrix'
import { CredentialsSection } from './CredentialsSection'

export function WhyMe({
  lang,
  navigate,
}: {
  lang: Locale
  navigate: Navigate
}) {
  const t = messages(lang)
  const { ref, revealProps } = useRevealOnScroll<HTMLElement>()

  return (
    <section
      ref={ref}
      id="tools"
      className="why-me-section band-light reveal-section"
      aria-labelledby="why-me-title"
      tabIndex={-1}
      {...revealProps}
    >
      <div className="container">
        <div className="section-heading">
          <h2 id="why-me-title">
            {t.toolsTitle}
            <span className="heading-dot">.</span>
          </h2>
        </div>
        <SkillToolkit lang={lang} />
        <CompetencyMatrix lang={lang} navigate={navigate} />
        <CredentialsSection lang={lang} />
      </div>
    </section>
  )
}
