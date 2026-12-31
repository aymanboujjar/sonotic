import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { pad } from '../data/company'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import FlowMap from '../components/FlowMap'
import CtaSection from '../components/CtaSection'

const headingStyle = { fontSize: 'clamp(30px,3.2vw,48px)', marginTop: 12 }

const About = () => {
  const { t } = useLanguage()
  const { nav, about } = translations
  const [flowPlain, flowAccent] = t(about.flowTitle)
  const [whyPlain, whyAccent] = t(about.whyTitle)

  return (
    <Page>
      <PageHeader links={[{ to: '/', label: t(nav.home) }]} current={t(nav.about)} title={t(about.title)} lead={t(about.lead)} />

      <section className="light sp">
        <span className="node" data-node data-label={`01 — ${t(about.historyTitle)}`} style={{ top: 56 }} />
        <div className="wrap">
          <div className="story">
            <p className="big rv">{t(about.big)}</p>
            <div className="rv d1"><p>{t(about.history1)}</p><p>{t(about.history2)}</p><p>{t(about.history3)}</p></div>
          </div>
          <figure className="shop rv">
            <img src="/assets/magasin-sonotic-casablanca.jpg" width="1600" height="900" alt={t(about.photo)} loading="lazy" />
            <figcaption className="mono">{t(about.visit)}</figcaption>
          </figure>
          <div className="mv">
            <div className="rv"><h3>{t(about.missionTitle)}</h3><p>{t(about.mission)}</p></div>
            <div className="rv d1"><h3>{t(about.visionTitle)}</h3><p>{t(about.vision)}</p></div>
          </div>
        </div>
      </section>

      <section className="dark sp">
        <span className="node r" data-node data-label={`02 — ${t(about.flowNode)}`} style={{ top: 56 }} />
        <div className="wrap">
          <span className="mono rv">— {t(about.flowLabel)}</span>
          <h2 className="serif rv d1" style={headingStyle}>{flowPlain} <span className="sky">{flowAccent}</span></h2>
          <FlowMap />
          <div className="vals">
            {about.values.map(([title, desc], i) => (
              <div className={`rv d${i}`} key={title.en}><span className="mono">{pad(i + 1)}</span><h3 className={i === 1 ? 'sky' : undefined}>{t(title)}</h3><p>{t(desc)}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="light sp">
        <span className="node" data-node data-label={`03 — ${t(about.whyNode)}`} style={{ top: 56 }} />
        <div className="wrap">
          <span className="mono rv">— {t(about.whyLabel)}</span>
          <h2 className="serif rv d1" style={headingStyle}>{whyPlain} <span className="navy">{whyAccent}</span></h2>
          <div className="whys">
            {about.why.map(([title, desc], i) => (
              <div className="rv" key={title.en}><span className="mono">{pad(i + 1)}</span><h3>{t(title)}</h3><p>{t(desc)}</p></div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </Page>
  )
}

export default About
