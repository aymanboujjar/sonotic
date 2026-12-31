import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { trackPage } from '../analytics'
import { headTags } from '../data/seo'

// Keeps the <head> in step with in-app navigation; the first load already has it from the prerender.
const SEOHead = () => {
  const { pathname } = useLocation()
  const { selectedLanguage } = useLanguage()

  useEffect(() => {
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    document.head.insertAdjacentHTML('beforeend', headTags(pathname.replace(/(.)\/$/, '$1'), selectedLanguage))
    trackPage()
  }, [pathname, selectedLanguage])

  return null
}

export default SEOHead
