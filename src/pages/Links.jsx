import { ExternalLink } from 'lucide-react'
import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../i18n/context.js'

// Nombre y descripción de cada organismo están en src/i18n (t.links.organismos[id]).
const organismos = [
  { id: 'inpi', url: 'https://www.argentina.gob.ar/inpi' },
  { id: 'ompi', url: 'https://www.wipo.int' },
  { id: 'epo', url: 'https://www.epo.org' },
  { id: 'uspto', url: 'https://www.uspto.gov' },
]

export default function Links() {
  const { t } = useLanguage()
  const page = t.links

  return (
    <InnerPage title={page.title} eyebrow={page.eyebrow}>
      <ul className="card-grid">
        {organismos.map(({ id, url }, i) => {
          const { sigla, nombre, descripcion } = page.organismos[id]
          return (
            <Reveal as="li" key={id} delay={(i % 2) * 90}>
              <a className="info-card info-card--link" href={url} target="_blank" rel="noopener noreferrer">
                <span className="info-card__num" aria-hidden="true">{sigla}</span>
                <span className="info-card__title">{nombre}</span>
                <span className="info-card__text">{descripcion}</span>
                <span className="info-card__cta">
                  {page.visit} <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">{page.newTab}</span>
                </span>
              </a>
            </Reveal>
          )
        })}
      </ul>
    </InnerPage>
  )
}
