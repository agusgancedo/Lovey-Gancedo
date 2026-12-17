import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'
import heroImage from '../assets/images/hero-estudio.jpg'
import Reveal from '../components/Reveal.jsx'
import { navItems, contactInfo } from '../data/navigation.js'
import { useLanguage } from '../i18n/context.js'

const serviceCards = navItems.filter((i) => i.to !== '/empresa')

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
            <Link to="/#contacto" className="btn btn--outline-light">{t.common.contact}</Link>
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
            {page.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="draft-inline">{page.introDraft}</p>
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
            {serviceCards.map(({ to }, i) => (
              <Reveal as="li" key={to} delay={i * 90}>
                <Link to={to} className="card">
                  <span className="card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="card__label">{t.nav[to]}</span>
                  <span className="card__hint">{page.cardHints[to]}</span>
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
            <li><MapPin size={22} aria-hidden="true" /><span>{contactInfo.address}</span></li>
            <li><Phone size={22} aria-hidden="true" /><span>{contactInfo.phone}</span></li>
            <li><Mail size={22} aria-hidden="true" /><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></li>
          </Reveal>
        </div>
      </section>
    </>
  )
}
