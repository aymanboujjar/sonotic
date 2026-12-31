import { Link, Navigate, useParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { pad, whatsappUrl } from '../data/company'
import products from '../data/products.json'
import { rangeOf } from '../data/ranges'
import Page from '../components/Page'
import { Crumbs } from '../components/PageHeader'
import PipeButton from '../components/PipeButton'
import ProductPhoto from '../components/ProductPhoto'

const TAG_TILT = [-2, 1.5, -1, 2, -1.5]

const Neighbour = ({ product, next }) => {
  const { t } = useLanguage()
  const { common } = translations
  return (
    <Link className={`nbr${next ? ' next' : ''}`} to={`/products/${product.id}`}>
      <ProductPhoto product={product} />
      <div><span className="mono">{t(next ? common.next : common.prev)}</span><b>{t(product.name)}</b></div>
    </Link>
  )
}

const ProductDetails = () => {
  const { id } = useParams()
  const { t } = useLanguage()
  const { nav, products: text } = translations
  const index = products.findIndex((p) => p.id === id)
  if (index < 0) return <Navigate to="/products" replace />

  const product = products[index]
  const name = t(product.name)
  const family = products.filter((p) => p.cat === product.cat)
  const place = family.indexOf(product)
  // The products that follow in the family, wrapping around, so every sheet shows different ones.
  const related = [...family.slice(place + 1), ...family.slice(0, place)].slice(0, 4)
  const range = rangeOf(product)
  const at = (offset) => products[(index + offset + products.length) % products.length]

  return (
    <Page key={id}>
      <section className="ph dark" style={{ paddingBottom: 72 }}>
        <div className="wrap">
          <Crumbs links={[{ to: '/', label: t(nav.home) }, { to: '/products', label: t(nav.products) }]} current={name} />
          <div className="sh" style={{ marginTop: 28 }}>
            <ProductPhoto product={product} className="rv" eager />
            <div>
              <span className="mono" style={{ color: 'var(--sky)' }}>N°{pad(index + 1)} — {t(text.cats[product.cat])}</span>
              <h1 className="serif rv d1">{name}</h1>
              <p className="desc rv d2">{t(product.desc)}</p>
              <div className="tags rv d2">
                {text.specs.map(([label, value], i) => (
                  <div className="tag" key={label.en} style={{ '--r': `${TAG_TILT[i]}deg` }}><small>{t(label)}</small><b>{t(value)}</b></div>
                ))}
              </div>
              <div className="pbs rv d3">
                <PipeButton to={`/contact?p=${product.id}`}>{t(text.ask)}</PipeButton>
                <PipeButton href={whatsappUrl(`Bonjour SONOTIC, je souhaite des informations sur : ${product.name.fr}`)} ghost>WhatsApp</PipeButton>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="light sp">
        <span className="node" data-node data-end style={{ top: 56 }} />
        <div className="wrap">
          {product.uses && (
            <div className="use rv">
              <div><h2 className="serif">{t(text.uses)}</h2><ul>{t(product.uses).map((use) => <li key={use}>{use}</li>)}</ul></div>
              <div><h2 className="serif">{t(text.choose)}</h2><p>{t(product.tip)}</p></div>
            </div>
          )}
          {related.length > 1 && (
            <div className="fam">
              <div className="fam-h">
                <h2 className="serif rv">{t(text.related)}</h2>
                <Link className="wl" to={range?.path ?? `/products?cat=${product.cat}`}>{t(text.seeRange)} <span className="ar" aria-hidden="true">→</span></Link>
              </div>
              <div className="fam-g">
                {related.map((p) => <Link key={p.id} to={`/products/${p.id}`} className="rv"><ProductPhoto product={p} /><b>{t(p.name)}</b></Link>)}
              </div>
            </div>
          )}
          <span className="mono">— {t(text.neighbours)}</span>
          <div className="nbrs" style={{ marginTop: 18 }}>
            <Neighbour product={at(-1)} />
            <Neighbour product={at(1)} next />
          </div>
        </div>
      </section>
    </Page>
  )
}

export default ProductDetails
