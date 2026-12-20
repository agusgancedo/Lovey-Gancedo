import { NavLink } from 'react-router-dom'
import { sections } from '../data/sections.js'
import { useLanguage } from '../i18n/context.js'

export default function Navbar({ className = 'navbar', onNavigate }) {
  const { t } = useLanguage()
  return (
    <nav className={className} aria-label={t.common.mainNavLabel}>
      <ul className="navbar__list">
        {sections.map(({ path, id }) => (
          <li key={path}>
            <NavLink
              to={path}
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
