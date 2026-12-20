import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Navbar from './Navbar.jsx'
import LanguageSelector from './LanguageSelector.jsx'
import MobileMenu from './MobileMenu.jsx'
import { contactSectionPath } from '../data/sections.js'
import { useLanguage } from '../i18n/context.js'

const MOBILE_MENU_ID = 'mobile-menu'

function useCloseOnEscape(isOpen, close) {
  useEffect(() => {
    if (!isOpen) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && close()
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, close])
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t } = useLanguage()
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  useCloseOnEscape(isMenuOpen, closeMenu)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo onClick={closeMenu} />
        <Navbar />
        <div className="site-header__actions">
          <LanguageSelector className="lang--header" />
          <Link to={contactSectionPath} className="btn btn--outline-light site-header__contact">
            {t.common.contact}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? t.common.closeMenu : t.common.openMenu}
            onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
          >
            {isMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <MobileMenu id={MOBILE_MENU_ID} isOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  )
}
