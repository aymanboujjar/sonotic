import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { EMAIL, whatsappUrl } from '../data/company'
import { LANGUAGES, localPath } from '../data/seo'
import Brand from './Brand'

const links = [
  { path: '/', key: 'home' },
  { path: '/products', key: 'products' },
  { path: '/about', key: 'about' },
  { path: '/contact', key: 'contact' },
]

const LanguageSwitch = ({ style }) => {
  const { selectedLanguage, t } = useLanguage()
  const { pathname, search } = useLocation()
  return (
    <div className="lang" role="group" aria-label={t(translations.nav.language)} style={style}>
      {LANGUAGES.map((code) => (
        <a key={code} href={localPath(pathname, code) + search} lang={code} hrefLang={code} className={code === selectedLanguage ? 'on' : undefined}
          aria-current={code === selectedLanguage ? 'true' : undefined}>{code.toUpperCase()}</a>
      ))}
    </div>
  )
}

const Navbar = () => {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`hdr${solid ? ' solid' : ''}`}>
        <div className="in">
          <Brand />
          <nav className="menu" aria-label={t(translations.common.navigation)}>
            {links.map(({ path, key }) => (
              <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `wl${isActive ? ' on' : ''}`}>{t(translations.nav[key])}</NavLink>
            ))}
          </nav>
          <LanguageSwitch />
          <a className="pb" href="tel:+212522244993" aria-label={`${t(translations.common.call)} : 05 22 24 49 93`}><span dir="ltr">05 22 24 49 93</span></a>
          <button type="button" className="burger" aria-label={t(translations.nav.menu)} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" style={{ margin: 'auto' }}><path d="M2 7h16M2 13h16" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
      </header>
      <div className={`mnav${open ? ' open' : ''}`} id="mobile-menu">
        <button type="button" className="x" aria-label={t(translations.nav.close)} onClick={() => setOpen(false)}>
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" style={{ margin: 'auto' }}><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
        {links.map(({ path, key }) => (
          <NavLink key={path} to={path} end={path === '/'} className="big" onClick={() => setOpen(false)}>{t(translations.nav[key])}</NavLink>
        ))}
        <LanguageSwitch style={{ display: 'flex', marginTop: 30 }} />
        <div className="mc">
          <a href="tel:+212522244993">05 22 24 49 93</a>
          <a className="ltr" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp 06 61 74 83 78</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </>
  )
}

export default Navbar
