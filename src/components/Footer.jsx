import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import LanguageSelector from './LanguageSelector.jsx'
import ContactItems from './ContactItems.jsx'
import { sections } from '../data/sections.js'
import { useLanguage } from '../i18n/context.js'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p className="site-footer__note">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footer.navLabel}>
          <h2 className="site-footer__title">{t.footer.sectionsTitle}</h2>
          <ul className="site-footer__list">
            {sections.map(({ path, id }) => (
              <li key={path}>
                <Link to={path}>{t.nav[id]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__title">{t.footer.contactTitle}</h2>
          <ul className="site-footer__list site-footer__contact">
            <ContactItems iconSize={18} />
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">{t.footer.languageTitle}</h2>
          <LanguageSelector className="lang--footer" />
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container">
          <small>© {currentYear} Lovey &amp; Gancedo. {t.footer.rights}</small>
        </div>
      </div>
    </footer>
  )
}
