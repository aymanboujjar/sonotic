import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { whatsappUrl } from '../data/company'
import PipeButton from './PipeButton'

const CtaSection = () => {
  const { t } = useLanguage()
  const { cta, common } = translations
  const label = t(cta.label)
  const [plain, accent] = t(cta.title)

  return (
    <section className="cta sp">
      <span className="node" data-node data-end data-label={label} style={{ top: 56 }} />
      <div className="wrap">
        <span className="mono" style={{ color: 'var(--sky)' }}>— {label}</span>
        <h2 className="serif rv" style={{ marginTop: 12 }}>{plain}<br /><span className="sky">{accent}</span></h2>
        <div className="row">
          <p className="rv d1">{t(cta.text)}</p>
          <div className="pbs rv d2">
            <PipeButton to="/contact">{t(common.contactUs)}</PipeButton>
            <PipeButton href={whatsappUrl()} ghost>WhatsApp</PipeButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaSection
