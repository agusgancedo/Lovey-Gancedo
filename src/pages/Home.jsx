import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import heroImage from '../assets/images/hero-estudio.jpg'
import Reveal from '../components/Reveal.jsx'
import { navItems, contactInfo } from '../data/navigation.js'

const cardHints = {
  '/servicios': 'Marcas, patentes, modelos, diseños y derechos de autor.',
  '/informacion-util': 'Legislación, clasificaciones y boletines.',
  '/requisitos': 'Documentación necesaria para cada trámite.',
  '/links': 'Organismos nacionales e internacionales.',
}

const serviceCards = navItems
  .filter((i) => i.to !== '/empresa')
  .map((item) => ({ ...item, hint: cardHints[item.to] }))

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero__image"
          src={heroImage}
          width="2165"
          height="1440"
          alt="Mazo de juez y balanza sobre un escritorio, con una biblioteca al fondo"
        />
        <div className="hero__overlay" />
        <div className="container hero__content">
          <p className="eyebrow eyebrow--light">IP Law Office · Since 1936</p>
          <h1 className="hero__title">Lovey &amp; Gancedo</h1>
          <span className="rule rule--light" aria-hidden="true" />
          <p className="hero__lead">Marcas y patentes.</p>
          <div className="hero__actions">
            <Link to="/servicios" className="btn btn--accent">Ver servicios <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/#contacto" className="btn btn--outline-light">Contacto</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro">
          <Reveal className="intro__head">
            <p className="eyebrow">El estudio</p>
            <h2 className="section__title">Introducción</h2>
            <span className="rule" aria-hidden="true" />
          </Reveal>
          <Reveal className="prose prose--lead intro__body" delay={120}>
            <p>
              Somos un estudio dedicado a la propiedad intelectual. Asesoramos a empresas e inventores en la
              protección de sus marcas, patentes, modelos y diseños industriales.
            </p>
            <p>
              Cuidar el patrimonio industrial e intelectual de nuestros clientes es el centro de nuestro trabajo, con
              atención personalizada y seguimiento de cada trámite.
            </p>
            <p className="draft-inline">Borrador: texto de ejemplo, pendiente del contenido oficial.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--tan">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Explorar</p>
            <h2 className="section__title">Nuestras secciones</h2>
            <span className="rule" aria-hidden="true" />
          </Reveal>
          <ul className="cards">
            {serviceCards.map(({ to, label, hint }, i) => (
              <Reveal as="li" key={to} delay={i * 90}>
                <Link to={to} className="card">
                  <span className="card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="card__label">{label}</span>
                  <span className="card__hint">{hint}</span>
                  <ArrowRight className="card__arrow" size={22} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--dark" id="contacto" tabIndex={-1}>
        <div className="container contact">
          <Reveal>
            <p className="eyebrow eyebrow--light">Contacto</p>
            <h2 className="section__title section__title--light">Comuníquese con el estudio</h2>
            <span className="rule rule--light" aria-hidden="true" />
          </Reveal>
          <Reveal as="ul" className="contact__list" delay={120}>
            <li><MapPin size={22} aria-hidden="true" /><span>{contactInfo.address}</span></li>
            <li><Phone size={22} aria-hidden="true" /><span>{contactInfo.phone}</span></li>
            <li><Mail size={22} aria-hidden="true" /><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></li>
          </Reveal>
        </div>
      </section>
    </>
  )
}
