import { createContext, useContext, useEffect } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// The language comes from the URL (/, /en, /ar) so search engines can index each one.
export const LanguageProvider = ({ language, children }) => {
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const t = (text) => text[language] ?? text.fr

  return (
    <LanguageContext.Provider value={{ selectedLanguage: language, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
