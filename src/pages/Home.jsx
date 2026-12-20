import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import heroImage from '../assets/images/hero-estudio.jpg'
import Reveal from '../components/Reveal.jsx'
import ContactItems from '../components/ContactItems.jsx'
import { sections, contactSectionPath } from '../data/sections.js'
import { useLanguage } from '../i18n/context.js'
import { cardNumber, staggerDelay } from '../utils/cards.js'

const sectionsExceptCompany = sections.filter((section) => section.id !== 'company')

export default function Home() {
  const { t } = useLanguage()
  const page = t.home

  return (
    <>
      <section className="hero">
        <img
          className="hero__image"
          src={heroImage}
          width="2165"
          height="1440"
          alt={page.heroAlt}
        />
        <div className="hero__overlay" />
        <div className="container hero__content">
          <p className="eyebrow eyebrow--light">IP Law Office · Since 1936</p>
          <h1 className="hero__title">Lovey &amp; Gancedo</h1>
          <span className="rule rule--light" aria-hidden="true" />
          <p className="hero__lead">{page.lead}</p>
          <div className="hero__actions">
            <Link to="/servicios" className="btn btn--accent">{page.viewServices} <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to={contactSectionPath} className="btn btn--outline-light">{t.common.contact}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro">
          <Reveal className="intro__head">
            <p className="eyebrow">{page.introEyebrow}</p>
            <h2 className="section__title">{page.introTitle}</h2>
            <span className="rule" aria-hidden="true" />
          </Reveal>
          <Reveal className="prose prose--lead intro__body" delay={120}>
            {page.introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--tan">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{page.exploreEyebrow}</p>
            <h2 className="section__title">{page.exploreTitle}</h2>
            <span className="rule" aria-hidden="true" />
          </Reveal>
          <ul className="cards">
            {sectionsExceptCompany.map(({ path, id }, index) => (
              <Reveal as="li" key={path} delay={staggerDelay(index)}>
                <Link to={path} className="card">
                  <span className="card__num" aria-hidden="true">{cardNumber(index)}</span>
                  <span className="card__label">{t.nav[id]}</span>
                  <span className="card__hint">{page.sectionHints[id]}</span>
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
            <p className="eyebrow eyebrow--light">{page.contactEyebrow}</p>
            <h2 className="section__title section__title--light">{page.contactTitle}</h2>
            <span className="rule rule--light" aria-hidden="true" />
          </Reveal>
          <Reveal as="ul" className="contact__list" delay={120}>
            <ContactItems iconSize={22} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
