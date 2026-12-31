// White tile around a product photo; `cover` photos fill it edge to edge.
const ProductPhoto = ({ product, alt = '', className = '', eager }) => (
  <div className={`photo ${className}`}>
    <img src={product.image} alt={alt} className={product.cover ? 'cover' : undefined} loading={eager ? undefined : 'lazy'} draggable="false" />
  </div>
)

export default ProductPhoto
