import { Locale } from '../types'
import { CERTIFICATIONS_DATA } from '../data/certifications'
import { messages } from '../i18n/messages'
import { HorizontalRail } from './HorizontalRail'
import { ProjectImage } from './ProjectImage'

export function CredentialsSection({ lang }: { lang: Locale }) {
  const t = messages(lang)
  const credentials = [...CERTIFICATIONS_DATA].sort(
    (a, b) =>
      Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
      b.year - a.year,
  )

  return (
    <div className="credentials">
      <div className="archive-heading">
        <h3>{t.myCredentials}</h3>
        <span className="meta">{credentials.length}</span>
      </div>
      <HorizontalRail
        id="credentials-track"
        label={t.myCredentials}
        lang={lang}
        className="credential-rail"
      >
        {credentials.map(item => (
          <article className="credential-card" key={item.id} lang="en">
            <a
              className="credential-card-link"
              href={item.pdfUrl ?? item.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title} (${item.year})`}
            >
              <ProjectImage src={`/images/certifications/thumbs/${item.id}.webp`} alt={item.title} />
              <div className="credential-content">
                <h4>{item.title}</h4>
                <span className="meta">
                  {item.year} / {item.issuer.split('•')[0].trim()}
                </span>
                {item.tags && item.tags.length > 0 && (
                  <ul className="credential-tags">
                    {item.tags.slice(0, 3).map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </a>
          </article>
        ))}
      </HorizontalRail>
    </div>
  )
}
