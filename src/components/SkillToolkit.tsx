import { TECHNICAL_TOOLS } from '../data/skills'
import { Locale } from '../types'
import { messages } from '../i18n/messages'

export function SkillToolkit({ lang }: { lang: Locale }) {
  const t = messages(lang)

  return (
    <div className="skill-toolkit" aria-label={t.toolsTitle}>
      <ul className="tools-grid">
        {TECHNICAL_TOOLS.map(tool => (
          <li className="tool-chip" key={tool.id} data-tool={tool.id}>
            <span className="tool-chip-mark" aria-hidden="true">
              <img
                src={`/images/tools/${tool.logo}.svg`}
                loading="lazy"
                width="20"
                height="20"
                alt=""
              />
            </span>
            <span className="tool-chip-name">{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
