import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import LanguageSelector from './LanguageSelector.jsx'
import { contactSectionPath } from '../data/sections.js'
import { useLanguage } from '../i18n/context.js'

export default function MobileMenu({ id, isOpen, onClose }) {
  const { t } = useLanguage()
  return (
    <div id={id} className={`mobile-menu${isOpen ? ' is-open' : ''}`} hidden={!isOpen}>
      <Navbar className="navbar navbar--mobile" onNavigate={onClose} />
      <div className="mobile-menu__footer">
        <Link to={contactSectionPath} className="btn btn--accent" onClick={onClose}>
          {t.common.contact}
        </Link>
        <LanguageSelector />
      </div>
    </div>
  )
}
