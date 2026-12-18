import { Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import LanguageSelector from './LanguageSelector.jsx'
import { contactPath } from '../data/navigation.js'
import { useLanguage } from '../i18n/context.js'

export default function MobileMenu({ id, open, onClose }) {
  const { t } = useLanguage()
  return (
    <div id={id} className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
      <Navbar className="navbar navbar--mobile" onNavigate={onClose} />
      <div className="mobile-menu__footer">
        <Link to={contactPath} className="btn btn--accent" onClick={onClose}>
          {t.common.contact}
        </Link>
        <LanguageSelector />
      </div>
    </div>
  )
}
