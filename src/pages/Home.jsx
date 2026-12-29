import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { materials, sectors } from '../data/sections'
import { pad } from '../data/company'
import products from '../data/products.json'
import logo from '../assets/logo-mark.png'
import Page from '../components/Page'
import PipeButton from '../components/PipeButton'
import ProductRack from '../components/ProductRack'
import CrossSection from '../components/CrossSection'
import CtaSection from '../components/CtaSection'

const ValveWheel = () => (
  <svg className="wheel" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="24" cy="24" r="19" /><circle cx="24" cy="24" r="5" /><path d="M24 5v14M24 29v14M5 24h14M29 24h14" />
  </svg>
)

const Home = () => {
  const { t, selectedLanguage } = useLanguage()
  const { home, common } = translations
  const [before, highlight, after] = t(home.statement)
  const [materialsPlain, materialsAccent] = t(home.materialsTitle)
  const [sectorsPlain, sectorsAccent] = t(home.sectorsTitle)

  return (
    <Page>
      <section className="hero dark">
        <div className="wrap hero-g">
          <div className="sbox rv">
            <div className="glow" />
            <img className="s" src={logo} alt="SONOTIC" data-pipe-start />
            <div className="tagS"><span className="mono">FIG. S</span><span className="mono" style={{ color: '#fff' }}>{t(home.figure)}</span></div>
          </div>
          <div className="htxt">
            <div className="kick rv"><span className="mono" style={{ color: 'var(--sky)' }}>SONOTIC SARLAU</span><span className="mono">{t(home.kicker)}</span></div>
            <h1 className="serif words" key={selectedLanguage}>
              {t(home.title).map((word, i) => <span key={word}><span className={`w w${i + 1}${i === 2 ? ' sky' : ''}`}>{word}</span> </span>)}
            </h1>
            <p className="lead rv d1">{t(home.lead)}</p>
            <div className="pbs rv d2">
              <PipeButton to="/products">{t(common.catalogue)}</PipeButton>
              <PipeButton to="/contact" ghost>{t(common.contactUs)}</PipeButton>
            </div>
            <div className="hstats rv d3">
              <div><span className="mono">{t(home.experience)}</span><b dir="ltr">25+</b></div>
              <div><span className="mono">{t(home.origin)}</span><b><i className="flag it" />{t(home.italy)}</b></div>
              <div><span className="mono">{t(home.standards)}</span><b>ISO 9001</b></div>
              <div><span className="mono">{t(home.delivery)}</span><b><i className="flag ma" />{t(home.morocco)}</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="light sp stmt">
        <span className="node" data-node data-label="01 — SONOTIC" style={{ top: 56 }} />
        <div className="wrap">
          <span className="mono rv">— {t(home.welcome)}</span>
          <h2 className="serif rv d1">{before} <span className="k">{highlight}</span> {after}</h2>
          <div className="counters rv d2">
            <div><span className="mono">{t(home.years)}</span><b dir="ltr">25+</b></div>
            <div><span className="mono">{t(home.inCatalogue)}</span><b>{pad(products.length)}</b></div>
            <div><span className="mono">{t(home.materials)}</span><b>{pad(materials.length)}</b></div>
            <div><span className="mono">{t(home.sectorsServed)}</span><b>{pad(sectors.length)}</b></div>
          </div>
        </div>
      </section>

      <section className="dark sp">
        <span className="node r" data-node data-label={`02 — ${t(home.catalogue)}`} style={{ top: 56 }} />
        <ProductRack products={products.slice(0, 8)} />
      </section>

      <section className="light sp">
        <span className="node" data-node data-label={`03 — ${t(home.materials)}`} style={{ top: 56 }} />
        <div className="wrap">
          <div className="mat-h">
            <div>
              <span className="mono rv">— {t(home.materialsLabel)}</span>
              <h2 className="serif rv d1" style={{ marginTop: 12 }}>{materialsPlain} <span className="navy">{materialsAccent}</span></h2>
            </div>
            <p className="rv d2" style={{ margin: 0, color: 'var(--text)' }}>{t(home.materialsText)}</p>
          </div>
          <div className="xs">
            {materials.map((m, i) => (
              <div className="xc" key={m.wall}>
                <CrossSection wall={m.wall} />
                <div className="t"><b>{t(m.name)}</b><span className="mono">{pad(i + 1)}</span></div>
                <p>{t(m.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark sp">
        <span className="node" data-node data-label={`04 — ${t(home.sectors)}`} style={{ top: 56 }} />
        <div className="wrap">
          <span className="mono rv">— {t(home.sectors)}</span>
          <h2 className="serif rv d1" style={{ fontSize: 'clamp(32px,3.2vw,48px)', marginTop: 12 }}>{sectorsPlain} <span className="sky">{sectorsAccent}</span></h2>
          <div className="vlist">
            {sectors.map((s, i) => (
              <Link className="vrow rv" to={s.to} key={s.name.en}><span className="mono">{pad(i + 1)}</span><h3>{t(s.name)}</h3><p>{t(s.desc)}</p><ValveWheel /></Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </Page>
  )
}

export default Home
