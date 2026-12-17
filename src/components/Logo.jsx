import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/context.js'

export default function Logo({ variant = 'light', onClick }) {
  const { t } = useLanguage()
  return (
    <Link to="/" className={`logo logo--${variant}`} aria-label={t.common.logoLabel} onClick={onClick}>
      <span className="logo__name">Lovey &amp; Gancedo</span>
      <span className="logo__tag">IP Law Office · Since 1936</span>
    </Link>
  )
}
