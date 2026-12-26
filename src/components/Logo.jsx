import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/context.js'
import { TAGLINE_BY_LANGUAGE } from '../data/brand.js'

export default function Logo({ onClick }) {
  const { t, lang } = useLanguage()
  return (
    <Link to="/" className="logo" aria-label={t.common.logoLabel} onClick={onClick}>
      <span className="logo__name">Lovey &amp; Gancedo</span>
      <span className="logo__tag">{TAGLINE_BY_LANGUAGE[lang]}</span>
    </Link>
  )
}
