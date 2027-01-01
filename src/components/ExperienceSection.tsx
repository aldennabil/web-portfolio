import { Building2, Briefcase, Compass } from 'lucide-react'
import { Locale } from '../types'
import { EXPERIENCE_DATA } from '../data/experience'
import { PROFILE_DATA } from '../data/profile'
import { messages } from '../i18n/messages'
import { Navigate } from '../hooks/usePortfolioLocation'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { MediaCarousel } from './MediaCarousel'

function experienceIcon(id: string) {
  switch (id) {
    case 'brin':
      return Building2
    default:
      return Briefcase
  }
}

export function ExperienceSection({
  lang,
  navigate,
}: {
  lang: Locale
  navigate?: Navigate
}) {
  const t = messages(lang)
  const { ref, revealProps } = useRevealOnScroll<HTMLElement>()
  const isSingle = EXPERIENCE_DATA.length === 1
  const contactHref = `?lang=${lang}#contact`

  return (
    <section
      ref={ref}
      id="experience"
      className="page-section band-dark reveal-section"
      aria-labelledby="experience-title"
      tabIndex={-1}
      {...revealProps}
    >
      <div className="container">
        <div className="section-heading">
          <h2 id="experience-title">
            {t.workExperience}
            <span className="heading-dot">.</span>
          </h2>
        </div>
        <div
          className={`experience-grid${isSingle ? ' experience-grid--single' : ''}`}
        >
          {EXPERIENCE_DATA.map(entry => {
            const translation = lang === 'id' ? entry.indonesian : undefined
            const item = translation ? { ...entry, ...translation } : entry
            const Icon = experienceIcon(item.id)
            const period = item.period.replace(/[\u2013\u2014]/g, '-')
            const role = item.role.replace(/[\u2013\u2014]/g, ',')
            const org = item.organization.split('•')[0].trim()
            const slides = item.images?.length
              ? item.images
              : item.image
                ? [{ src: item.image, alt: item.imageAlt ?? org }]
                : []
            return (
              <article
                className={`experience-item${slides.length > 0 ? ' experience-item--with-media' : ''}`}
                key={item.id}
                lang={translation ? 'id' : 'en'}
              >
                <div className="experience-rail-col" aria-hidden="true">
                  <div className="experience-icon-box">
                    {item.logo ? (
                      <img src={item.logo} alt="" width="28" height="28" />
                    ) : (
                      <Icon size={22} />
                    )}
                  </div>
                </div>
                <div className="experience-body">
                  <h3>{org}</h3>
                  <p className="experience-role">{role}</p>
                  <span className="experience-period">{period}</span>
                  <p className="experience-desc">{item.summary}</p>
                  <details className="experience-details" open={isSingle}>
                    <summary lang={lang}>{t.details}</summary>
                    <ul>
                      {item.highlights.map((text, i) => (
                        <li key={i}>{text.replace(/[\u2013\u2014]/g, ',')}</li>
                      ))}
                    </ul>
                  </details>
                </div>
                {slides.length > 0 && (
                  <div className="experience-media">
                    <MediaCarousel slides={slides} label={org} lang={lang} />
                  </div>
                )}
              </article>
            )
          })}
          <article className="experience-item experience-opportunity" lang={lang}>
            <div className="experience-rail-col" aria-hidden="true">
              <div className="experience-icon-box experience-icon-opportunity">
                <Compass size={20} />
              </div>
            </div>
            <div className="experience-body">
              <h3>{t.opportunityTitle}</h3>
              <p className="experience-role">{t.opportunityRole}</p>
              <span className="experience-period experience-period-open">
                {t.opportunityPeriod}
              </span>
              <p className="experience-desc">{t.opportunityNote}</p>
              <div className="experience-opportunity-actions">
                <a
                  className="text-link"
                  href={contactHref}
                  onClick={event => navigate?.(contactHref, event)}
                >
                  {t.opportunityContact} ↗
                </a>
                <a className="text-link" href={PROFILE_DATA.resumePath} download>
                  {t.cv} ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
