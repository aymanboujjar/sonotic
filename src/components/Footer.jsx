import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { EMAIL, whatsappUrl } from '../data/company'
import products from '../data/products.json'
import Brand from './Brand'

const casablancaTime = () =>
  new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Casablanca' }).format(new Date())

const Clock = () => {
  const [time, setTime] = useState('')
  useEffect(() => {
    setTime(casablancaTime())
    const timer = setInterval(() => setTime(casablancaTime()), 20000)
    return () => clearInterval(timer)
  }, [])
  return time
}

const Footer = () => {
  const { t } = useLanguage()
  const { nav, common } = translations

  return (
    <footer className="dark">
      <div className="wrap" style={{ paddingInline: 'var(--pad)' }}>
        <div className="fg">
          <div><Brand /><p>{t(common.footer)}</p></div>
          <div>
            <h4 className="mono">{t(common.navigation)}</h4>
            <Link to="/">{t(nav.home)}</Link>
            <Link to="/products">{t(nav.products)}</Link>
            <Link to="/about">{t(nav.about)}</Link>
            <Link to="/contact">{t(nav.contact)}</Link>
          </div>
          <div>
            <h4 className="mono">{t(nav.products)}</h4>
            {products.slice(0, 5).map((p) => <Link key={p.id} to={`/products/${p.id}`}>{t(p.name)}</Link>)}
          </div>
          <div>
            <h4 className="mono">{t(nav.contact)}</h4>
            <a href="tel:+212522244993">05 22 24 49 93</a>
            <a href="tel:+212662823351">06 62 82 33 51</a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="ltr">WhatsApp 06 61 74 83 78</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span className="mono" style={{ display: 'block', marginTop: 14 }}>Casablanca <Clock /></span>
          </div>
        </div>
        <div className="fbot">
          <span className="mono">© {new Date().getFullYear()} SONOTIC SARLAU — {t(common.rights)}</span>
          <span className="mono made">{t(common.madeBy)} <a className="credit" href="https://aymanboujjar.com" target="_blank" rel="noopener">Ayman Boujjar</a></span>
          <button type="button" className="drain mono" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t(common.drain)} ↑</button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
