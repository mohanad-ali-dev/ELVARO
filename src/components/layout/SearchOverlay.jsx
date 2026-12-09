import { Link } from 'react-router-dom'
import { products } from '../../data/products.js'
import { collections } from '../../data/collections.js'
import { SearchIcon } from '../common/Icons.jsx'
import { formatPrice } from '../../data/site.js'

const normalize = (value) => String(value ?? '').toLowerCase().trim()

export function SearchOverlayContent({ query, onNavigate }) {
  const term = normalize(query)
  const matches = term
    ? products
        .filter((product) =>
          normalize(
            `${product.name} ${product.shortDescription} ${product.category}`,
          ).includes(term),
        )
        .slice(0, 4)
    : []

  if (!term) {
    return (
      <div className="search-suggestions">
        <p className="search-suggestions__label">Explore by collection</p>
        <div className="search-suggestions__collections">
          {collections.map((collection) => (
            <Link key={collection.id} to={`/collections/${collection.slug}`} onClick={onNavigate}>
              {collection.name}
            </Link>
          ))}
        </div>
      </div>
    )
  }

  if (!matches.length) {
    return (
      <p className="search-empty">
        No products match “{query}”. Try a different name or browse the full collection.
      </p>
    )
  }

  return (
    <div className="search-results">
      <p className="search-suggestions__label">
        {matches.length} suggestion{matches.length === 1 ? '' : 's'}
      </p>
      <ul>
        {matches.map((product) => {
          const collection = collections.find((entry) => entry.id === product.collectionId)
          return (
            <li key={product.id}>
              <Link to={`/product/${product.slug}`} onClick={onNavigate}>
                <img src={product.image} alt="" width="56" height="70" loading="lazy" />
                <span>
                  <strong>{product.name}</strong>
                  <small>{collection?.name}</small>
                </span>
                <span className="search-results__price">{formatPrice(product.price)}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function SearchQuickLink({ onNavigate }) {
  return (
    <Link to="/shop" onClick={onNavigate} className="search-all-link">
      <SearchIcon size={16} /> View all products
    </Link>
  )
}
