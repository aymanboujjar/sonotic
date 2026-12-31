import { useLanguage } from '../contexts/LanguageContext'

const Faq = ({ title, items }) => {
  const { t } = useLanguage()
  return (
    <section className="light faq">
      <div className="wrap">
        <h2 className="serif rv">{title}</h2>
        <div>
          {items.map(({ q, a }) => <details key={q.fr}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
        </div>
      </div>
    </section>
  )
}

export default Faq
