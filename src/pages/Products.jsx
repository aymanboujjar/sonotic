import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { pad } from '../data/company'
import products from '../data/products.json'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import ProductPhoto from '../components/ProductPhoto'
import CtaSection from '../components/CtaSection'

// Ignores case, accents, Arabic hamza/shadda, apostrophe style and dots (S.B.R = sbr).
const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’'`]/g, ' ').replace(/\./g, '').toLowerCase()
const haystack = (p) => fold([p.name, p.desc].flatMap(Object.values).join(' '))

const filters = ['all', 'ind', 'acc', 'rub']

const FilterTabs = ({ value, onChange }) => {
  const { t } = useLanguage()
  const tabsRef = useRef(null)
  const [pill, setPill] = useState({})

  useLayoutEffect(() => {
    const tabs = tabsRef.current
    const place = () => {
      const { offsetLeft: left, offsetTop: top, offsetWidth: width } = tabs.querySelector('.on')
      setPill({ left, top, width })
    }
    place()
    // Fires on font load, resize and language change, all of which move the buttons.
    const observer = new ResizeObserver(place)
    tabs.querySelectorAll('button').forEach((b) => observer.observe(b))
    observer.observe(tabs)
    return () => observer.disconnect()
  }, [value])

  return (
    <div className="tabs" ref={tabsRef} role="group" aria-label={t(translations.products.filters)}>
      <span className="pill" style={pill} />
      {filters.map((f) => (
        <button key={f} type="button" className={f === value ? 'on' : undefined} aria-pressed={f === value} onClick={() => onChange(f)}>
          {t(translations.products.cats[f])}
        </button>
      ))}
    </div>
  )
}

const Card = ({ to, photo, label, name }) => (
  <Link to={to} className="rv">
    {photo}
    <div className="meta">
      <div><span className="mono">{label}</span><h3>{name}</h3></div>
      <span className="go"><span className="ar" aria-hidden="true">→</span></span>
    </div>
  </Link>
)

const Products = () => {
  const { t } = useLanguage()
  const { nav, products: text } = translations
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const filter = filters.includes(params.get('cat')) ? params.get('cat') : 'all'
  // The input stays on local state; the URL only mirrors it, so Back restores the search.
  const update = (cat, q) => {
    setQuery(q)
    setParams({ ...(cat !== 'all' && { cat }), ...(q && { q }) }, { replace: true, state: { own: true } })
  }
  useEffect(() => {
    if (!location.state?.own) setQuery(params.get('q') ?? '')
    // The key, not the object: <Routes location> builds a new object on every render.
  }, [location.key])
  const words = fold(query).split(/\s+/).filter(Boolean)
  const visible = products.filter((p) => (filter === 'all' || p.cat === filter) && words.every((w) => haystack(p).includes(w)))

  return (
    <Page contentKey={`${filter}|${query}`}>
      <PageHeader links={[{ to: '/', label: t(nav.home) }]} current={t(nav.products)} title={t(text.title)} lead={t(text.lead)} />
      <section className="light sp" style={{ paddingTop: 80 }}>
        <span className="node" data-node style={{ top: 103 }} />
        <div className="wrap">
          <div className="fbar">
            <FilterTabs value={filter} onChange={(cat) => update(cat, query)} />
            <div className="find">
              <input type="text" inputMode="search" enterKeyHint="search" value={query} onChange={(e) => update(filter, e.target.value)} placeholder={t(text.search)} aria-label={t(text.search)} />
              {query && <button type="button" aria-label={t(text.clear)} onClick={() => update(filter, '')}>×</button>}
            </div>
            <span className="mono" dir="ltr" aria-live="polite">{pad(visible.length)} / {pad(products.length)}</span>
          </div>
          {!visible.length && <p className="none" role="status">{t(text.none)}</p>}
          <div className="pgrid">
            {visible.map((p) => (
              <Card key={p.id} to={`/products/${p.id}`} photo={<ProductPhoto product={p} />}
                label={`N°${pad(products.indexOf(p) + 1)} · ${t(text.cats[p.cat])}`} name={t(p.name)} />
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </Page>
  )
}

export default Products
