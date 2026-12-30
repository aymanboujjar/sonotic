// Round porthole frame around a product photo.
const Port = ({ product, alt = '', className = '', eager, children }) => (
  <div className={`port ${className}`}>
    <div className="glass">
      {product ? <img src={product.image} alt={alt} className={product.cover ? 'cover' : undefined} loading={eager ? undefined : 'lazy'} draggable="false" /> : children}
    </div>
  </div>
)

export default Port
