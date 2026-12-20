import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './context.js'
import es from './es.json'
import en from './en.json'
import { languages } from '../data/navigation.js'

const translations = { es, en }
const STORAGE_KEY = 'lg-lang'
const DEFAULT_LANG = 'es'

function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored in translations ? stored : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = languages.find((l) => l.code === lang).htmlLang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [t, lang])

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang: (code) => {
        if (!(code in translations)) return
        setLangState(code)
        try {
          localStorage.setItem(STORAGE_KEY, code)
        } catch {
          // Sin localStorage (modo privado, etc.): el idioma vale solo para esta visita.
        }
      },
    }),
    [lang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
