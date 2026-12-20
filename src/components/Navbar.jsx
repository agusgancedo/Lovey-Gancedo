import { NavLink } from 'react-router-dom'
import { navItems } from '../data/navigation.js'
import { useLanguage } from '../i18n/context.js'

export default function Navbar({ className = 'navbar', onNavigate }) {
  const { t } = useLanguage()
  return (
    <nav className={className} aria-label={t.common.mainNav}>
      <ul className="navbar__list">
        {navItems.map(({ to, id }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}
              onClick={onNavigate}
            >
              {t.nav[id]}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
