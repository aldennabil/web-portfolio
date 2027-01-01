import {
  Briefcase,
  Database,
  GraduationCap,
  Leaf,
  Megaphone,
  Users,
} from 'lucide-react'
import { Locale } from '../types'
import { ACTIVITIES_DATA } from '../data/activities'
import { messages } from '../i18n/messages'
import { Navigate } from '../hooks/usePortfolioLocation'
import { MediaCarousel } from './MediaCarousel'

function activityIcon(id: string) {
  switch (id) {
    case 'ta-psd':
      return GraduationCap
    case 'gsb':
      return Database
    case 'sre':
      return Leaf
    case 'stem':
      return Briefcase
    case 'fesma':
      return Megaphone
    case 'pku':
      return Users
    default:
      return Users
  }
}

export function ActivitiesPage({
  lang,
}: {
  lang: Locale
  navigate?: Navigate
}) {
  const t = messages(lang)

  return (
    <section
      className="band-light subpage-section view-stage"
      aria-labelledby="activities-page-title"
    >
      <div className="container">
        <div className="section-heading">
          <h1 id="activities-page-title">
            {t.activitiesTitle}
            <span className="heading-dot">.</span>
          </h1>
        </div>

        <div className="activities-timeline">
          {ACTIVITIES_DATA.map(entry => {
            const translation = lang === 'id' ? entry.indonesian : undefined
            const item = translation ? { ...entry, ...translation } : entry
            const Icon = activityIcon(item.id)
            const period = item.period.replace(/[\u2013\u2014]/g, '-')
            const role = item.role.replace(/[\u2013\u2014]/g, ',')
            const slides = item.images?.length
              ? item.images
              : item.image
                ? [{ src: item.image, alt: item.imageAlt ?? item.organization }]
                : []
            return (
              <article
                className="activity-item"
                key={item.id}
                data-activity-id={item.id}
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

                <div className="activity-content">
                  <div
                    className={`activity-top${slides.length === 0 ? ' activity-top--no-media' : ''}`}
                  >
                    <div className="activity-header">
                      <h2>{item.organization}</h2>
                      <p className="experience-role">{role}</p>
                      <span className="experience-period">{period}</span>
                      <p className="activity-summary">{item.summary}</p>
                    </div>

                    {slides.length > 0 && (
                      <div className="activity-media">
                        <MediaCarousel
                          slides={slides}
                          label={item.organization}
                          lang={lang}
                        />
                      </div>
                    )}
                  </div>

                  <div className="activity-description">
                    <h3 className="activity-desc-label" lang={lang}>
                      {t.activityDescription}
                    </h3>
                    <ul className="activity-highlights">
                      {item.highlights.map((text, i) => (
                        <li key={i}>{text.replace(/[\u2013\u2014]/g, ',')}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
