import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageSelector from './LanguageSelector.jsx'
import { navItems, contactInfo } from '../data/navigation.js'
import { useLanguage } from '../i18n/context.js'

const year = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p className="site-footer__note">{t.footer.note}</p>
        </div>

        <nav aria-label={t.footer.navLabel}>
          <h2 className="site-footer__title">{t.footer.sections}</h2>
          <ul className="site-footer__list">
            {navItems.map(({ to, id }) => (
              <li key={to}>
                <Link to={to}>{t.nav[id]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__title">{t.footer.contact}</h2>
          <ul className="site-footer__list site-footer__contact">
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>{contactInfo.address}</span>
            </li>
            <li>
              <Phone size={18} aria-hidden="true" />
              <span>{contactInfo.phone}</span>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">{t.footer.language}</h2>
          <LanguageSelector className="lang--footer" />
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container">
          <small>© {year} Lovey &amp; Gancedo. {t.footer.rights}</small>
        </div>
      </div>
    </footer>
  )
}
