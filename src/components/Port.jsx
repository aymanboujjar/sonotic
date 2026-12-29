const angles = (count) => Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2 - Math.PI / 2)

// Bolted porthole frame around a product photo.
const Port = ({ product, alt = '', bolts = 8, className = '', eager, children }) => (
  <div className={`port ${className}`}>
    <svg className="bolts" viewBox="0 0 100 100" aria-hidden="true">
      {angles(bolts).map((a) => (
        <g key={a}>
          <circle cx={50 + 44.5 * Math.cos(a)} cy={50 + 44.5 * Math.sin(a)} r="2.3" fill="#D1D5DB" />
          <circle cx={50 + 44.5 * Math.cos(a)} cy={50 + 44.5 * Math.sin(a)} r="1" fill="#0F1F2E" />
        </g>
      ))}
    </svg>
    <div className="glass">
      {product ? <img src={product.image} alt={alt} className={product.cover ? 'cover' : undefined} loading={eager ? undefined : 'lazy'} draggable="false" /> : children}
    </div>
  </div>
)

export default Port
