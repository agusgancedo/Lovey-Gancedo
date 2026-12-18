import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)

// Devuelve { lang, setLang, t }, donde t son los textos del idioma activo.
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return ctx
}
