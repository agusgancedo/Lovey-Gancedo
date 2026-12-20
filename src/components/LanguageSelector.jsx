import { languages } from '../i18n/languages.js'
import { useLanguage } from '../i18n/context.js'

export default function LanguageSelector({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className={`lang ${className}`} role="group" aria-label={t.common.languageSelectorLabel}>
      {languages.map(({ code, name, shortName }) => {
        const isActive = lang === code
        return (
          <button
            key={code}
            type="button"
            className={`lang__btn${isActive ? ' is-active' : ''}`}
            aria-pressed={isActive}
            aria-label={name}
            title={name}
            lang={code}
            onClick={() => setLang(code)}
          >
            {shortName}
          </button>
        )
      })}
    </div>
  )
}
