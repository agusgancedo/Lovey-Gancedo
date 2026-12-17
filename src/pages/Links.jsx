import { ExternalLink } from 'lucide-react'
import InnerPage from '../components/InnerPage.jsx'
import Reveal from '../components/Reveal.jsx'

const organismos = [
  {
    sigla: 'INPI',
    nombre: 'Instituto Nacional de la Propiedad Industrial',
    descripcion: 'Organismo argentino a cargo del registro de marcas y patentes.',
    url: 'https://www.argentina.gob.ar/inpi',
  },
  {
    sigla: 'OMPI',
    nombre: 'Organización Mundial de la Propiedad Intelectual',
    descripcion: 'Organismo internacional de referencia en propiedad intelectual.',
    url: 'https://www.wipo.int',
  },
  {
    sigla: 'EPO',
    nombre: 'European Patent Office',
    descripcion: 'Oficina Europea de Patentes.',
    url: 'https://www.epo.org',
  },
  {
    sigla: 'USPTO',
    nombre: 'United States Patent and Trademark Office',
    descripcion: 'Oficina de Patentes y Marcas de los Estados Unidos.',
    url: 'https://www.uspto.gov',
  },
]

export default function Links() {
  return (
    <InnerPage title="Links" eyebrow="Organismos de referencia">
      <ul className="card-grid">
        {organismos.map(({ sigla, nombre, descripcion, url }, i) => (
          <Reveal as="li" key={sigla} delay={(i % 2) * 90}>
            <a className="info-card info-card--link" href={url} target="_blank" rel="noopener noreferrer">
              <span className="info-card__num" aria-hidden="true">{sigla}</span>
              <span className="info-card__title">{nombre}</span>
              <span className="info-card__text">{descripcion}</span>
              <span className="info-card__cta">
                Visitar sitio <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </InnerPage>
  )
}
