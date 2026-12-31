import { useLanguage } from '../contexts/LanguageContext'

// White tile around a product photo; `cover` photos fill it edge to edge.
const ProductPhoto = ({ product, className = '', eager }) => {
  const { t } = useLanguage()
  return (
    <div className={`photo ${className}`}>
      <img src={product.image} alt={t(product.alt)} className={product.cover ? 'cover' : undefined} loading={eager ? undefined : 'lazy'} draggable="false" />
    </div>
  )
}

export default ProductPhoto
