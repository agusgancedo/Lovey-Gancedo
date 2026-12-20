import { useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './context.js'
import { languages } from './languages.js'
import es from './es.json'
import en from './en.json'

const textsByLanguage = { es, en }
const STORAGE_KEY = 'lg-lang'
const DEFAULT_LANGUAGE = 'es'

const isSupported = (code) => code in textsByLanguage

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return isSupported(saved) ? saved : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

function saveLanguageIfPossible(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    return
  }
}

function syncDocumentMetadata(code, texts) {
  document.documentElement.lang = languages.find((language) => language.code === code).htmlLang
  document.title = texts.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', texts.meta.description)
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSavedLanguage)
  const t = textsByLanguage[lang]

  useEffect(() => syncDocumentMetadata(lang, t), [lang, t])

  const value = useMemo(
    () => ({
      lang,
      t,
      setLang: (code) => {
        if (!isSupported(code)) return
        setLangState(code)
        saveLanguageIfPossible(code)
      },
    }),
    [lang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
