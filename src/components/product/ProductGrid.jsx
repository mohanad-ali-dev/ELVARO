import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, priorityFirst = false, className = '' }) {
  return (
    <div className={`product-grid ${className}`.trim()}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={priorityFirst && index < 4} />
      ))}
    </div>
  )
}
