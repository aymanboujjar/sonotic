import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../data/translations'
import { pad } from '../data/company'
import products from '../data/products.json'
import ProductPhoto from './ProductPhoto'

const ProductCard = ({ product }) => {
  const { t } = useLanguage()
  return (
    <Link to={`/products/${product.id}`} className="rv">
      <ProductPhoto product={product} />
      <div className="meta">
        <div><span className="mono">N°{pad(products.indexOf(product) + 1)} · {t(translations.products.cats[product.cat])}</span><h3>{t(product.name)}</h3></div>
        <span className="go"><span className="ar" aria-hidden="true">→</span></span>
      </div>
    </Link>
  )
}

export default ProductCard
