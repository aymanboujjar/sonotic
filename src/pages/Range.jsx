import { Navigate, useParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { ranges } from '../data/ranges'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import ProductCard from '../components/ProductCard'
import RangeLinks from '../components/RangeLinks'
import Faq from '../components/Faq'
import CtaSection from '../components/CtaSection'

const Range = () => {
  const { slug } = useParams()
  const { t } = useLanguage()
  const { nav, products: text } = translations
  const range = ranges.find((r) => r.slug === slug)
  if (!range) return <Navigate to="/products" replace />

  return (
    <Page key={slug}>
      <PageHeader links={[{ to: '/', label: t(nav.home) }, { to: '/products', label: t(nav.products) }]} current={t(range.name)} title={t(range.title)} lead={t(range.desc)} />
      <section className="light sp" style={{ paddingTop: 80 }}>
        <span className="node" data-node style={{ top: 103 }} />
        <div className="wrap">
          <div className="pgrid" style={{ marginTop: 0 }}>
            {range.products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <RangeLinks except={range} />
        </div>
      </section>
      <Faq title={t(text.choose)} items={range.faq} />
      <CtaSection />
    </Page>
  )
}

export default Range
