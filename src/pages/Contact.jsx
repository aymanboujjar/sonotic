import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { faq } from '../data/faq'
import { DIRECTIONS_URL, EMAIL, whatsappUrl } from '../data/company'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import ContactForm from '../components/ContactForm'
import OpeningHours from '../components/OpeningHours'
import PipeButton from '../components/PipeButton'

const CopyButton = ({ value }) => {
  const { t } = useLanguage()
  const { copy, copied } = translations.contact
  const [done, setDone] = useState(false)
  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch {
      // Clipboard blocked: leave the icon unchanged, the value is still selectable.
    }
  }
  const label = `${t(done ? copied : copy)} : ${value}`
  return (
    <button type="button" className={done ? 'cp ok' : 'cp'} aria-label={label} title={label} onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        {done ? <path d="M3 10.5l4.5 4.5L17 5.5" strokeWidth="2.2" /> : <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M13 7V3H3v10h4" /></>}
      </svg>
    </button>
  )
}

const Channel = ({ label, value, href, external }) => (
  <div className="ch rv">
    <span className="mono">{label}</span>
    <a className="big ltr" href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>{value}</a>
    <CopyButton value={value} />
  </div>
)

const Contact = () => {
  const { t } = useLanguage()
  const { nav, contact } = translations

  return (
    <Page>
      <PageHeader links={[{ to: '/', label: t(nav.home) }]} current={t(nav.contact)} title={t(contact.title)} lead={t(contact.lead)} />

      <section className="light sp">
        <span className="node" data-node data-label={`01 — ${t(contact.reach)}`} style={{ top: 56 }} />
        <div className="wrap">
          <div className="chs">
            <Channel label={t(contact.phone)} value="05 22 24 49 93" href="tel:+212522244993" />
            <Channel label="WhatsApp" value="06 61 74 83 78" href={whatsappUrl()} external />
            <Channel label="Email" value={EMAIL} href={`mailto:${EMAIL}`} />
          </div>
          <div className="lines rv">
            <span className="mono">{t(contact.otherLines)}</span>
            <a href="tel:+212662823351">06 62 82 33 51</a>
            <a href="tel:+212522246623">05 22 24 66 23</a>
            <a href="tel:+212522246620">05 22 24 66 20</a>
            <span>Fax <b dir="ltr">05 22 24 49 94</b></span>
          </div>
        </div>
      </section>

      <section className="dark sp">
        <span className="node" data-node data-end data-label={`02 — ${t(contact.shop)}`} style={{ top: 56 }} />
        <div className="wrap shopg">
          <ContactForm />
          <div>
            <div className="visit">
              <div className="mapc">
                <iframe title="SONOTIC — Casablanca" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.202849478001!2d-7.5838764!3d33.6000409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd7c4d7ba277%3A0xaa7941c611135361!2sSONOTIC!5e0!3m2!1sfr!2sma!4v1766693263517!5m2!1sfr!2sma" />
              </div>
              <div>
              <h2 className="serif rv">{t(contact.shop)}</h2>
              <p className="addr ltr">56, Rue des Gaves (Roches Noires)<br />Casablanca 20290, Maroc</p>
              <PipeButton href={DIRECTIONS_URL} ghost>{t(contact.directions)}</PipeButton>
              </div>
            </div>
            <OpeningHours />
          </div>
        </div>
      </section>

      <section className="light faq">
        <div className="wrap">
          <h2 className="serif rv">{t(contact.faq)}</h2>
          <div>
            {faq.map(({ q, a }) => <details key={q.fr}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
          </div>
        </div>
      </section>
    </Page>
  )
}

export default Contact
