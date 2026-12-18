import { languages } from '../data/navigation.js'
import { useLanguage } from '../i18n/context.js'

export default function LanguageSelector({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className={`lang ${className}`} role="group" aria-label={t.common.language}>
      {languages.map(({ code, label, short }) => (
        <button
          key={code}
          type="button"
          className={`lang__btn${lang === code ? ' is-active' : ''}`}
          aria-pressed={lang === code}
          aria-label={label}
          title={label}
          lang={code}
          onClick={() => setLang(code)}
        >
          {short}
        </button>
      ))}
    </div>
  )
}
