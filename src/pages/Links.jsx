import { ExternalLink } from 'lucide-react'
import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'
import { ipOffices } from '../data/ipOffices.js'
import { useLanguage } from '../i18n/context.js'
import { twoColumnStaggerDelay } from '../utils/cards.js'

export default function Links() {
  const { t } = useLanguage()
  const page = t.links

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <ul className="card-grid">
        {ipOffices.map(({ id, url }, index) => {
          const { acronym, name, description } = page.offices[id]
          return (
            <Reveal as="li" key={id} delay={twoColumnStaggerDelay(index)}>
              <a className="info-card info-card--link" href={url} target="_blank" rel="noopener noreferrer">
                <span className="info-card__num" aria-hidden="true">{acronym}</span>
                <span className="info-card__title">{name}</span>
                <span className="info-card__text">{description}</span>
                <span className="info-card__cta">
                  {page.visitSite} <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">{page.opensInNewTab}</span>
                </span>
              </a>
            </Reveal>
          )
        })}
      </ul>
    </InnerPage>
  )
}
