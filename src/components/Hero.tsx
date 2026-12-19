import {
  BookOpen,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react'
import { Locale } from '../types'
import { messages } from '../i18n/messages'
import { PROFILE_DATA } from '../data/profile'
import { Navigate } from '../hooks/usePortfolioLocation'

export function Hero({ lang, navigate }: { lang: Locale; navigate: Navigate }) {
  const t = messages(lang)
  const award = `?lang=${lang}&project=gammafest`
  const socialLinks = [
    { name: 'GitHub', href: PROFILE_DATA.github, Icon: Github },
    { name: 'LinkedIn', href: PROFILE_DATA.linkedin, Icon: Linkedin },
    { name: 'Instagram', href: PROFILE_DATA.instagram, Icon: Instagram },
    { name: 'Medium', href: PROFILE_DATA.medium, Icon: BookOpen },
    { name: 'Email', href: `mailto:${PROFILE_DATA.email}`, Icon: Mail },
  ]

  return (
    <section
      id="about"
      className="hero-section band-light"
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-anim-1">
              Applied Data Scientist,{' '}
              <span className="hero-surname">ML &amp; Analytics</span> Engineer
            </h1>
            <p className="hero-intro hero-anim-2">{t.intro}</p>
            <div className="hero-socials hero-anim-3">
              {socialLinks.map(
                ({ name, href, Icon }) =>
                  href && (
                    <a
                      key={name}
                      className="hero-social-link"
                      href={href}
                      {...(href.startsWith('mailto:')
                        ? {}
                        : { target: '_blank', rel: 'noreferrer' })}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{name}</span>
                    </a>
                  ),
              )}
              <a
                className="hero-social-link hero-cv-link"
                href={PROFILE_DATA.resumePath}
                download
              >
                <Download size={16} aria-hidden="true" />
                <span>{t.cv}</span>
              </a>
            </div>
          </div>
          <aside className="identity hero-anim-4">
            <div className="portrait-wrap">
              <img
                src="/images/portrait.jpg"
                width="480"
                height="520"
                alt="Alden Nabil Wibowo Effendy"
                fetchPriority="high"
              />
            </div>
            <div className="identity-record">
              <span className="meta">{t.educationHeading}</span>
              <div className="education-head">
                <img
                  className="education-logo"
                  src="/images/ipb-logo.png"
                  width="34"
                  height="34"
                  alt="IPB University logo"
                />
                <div className="education-info">
                  <p className="education-program">
                    <strong>{t.program}</strong>
                  </p>
                  <div className="academic-line">
                    <span>IPB University</span>
                    <span className="gpa">
                      3.83<span> / 4.00</span>
                    </span>
                  </div>
                </div>
              </div>
              <p className="education-status">{t.degree}</p>
              <a
                href={award}
                onClick={event => navigate(award, event)}
                className="award-line"
              >
                <span aria-hidden="true">↗</span>
                <span>{t.distinction}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
