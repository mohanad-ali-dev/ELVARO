import { Link } from 'react-router-dom'
import { HeartIcon } from '../common/Icons.jsx'
import { formatPrice } from '../../data/site.js'
import { collectionById } from '../../data/collections.js'
import { useStore } from '../../context/StoreContext.jsx'

export default function ProductCard({ product, priority = false, compact = false }) {
  const { toggleWish, isWishlisted } = useStore()
  const collection = collectionById(product.collectionId)
  const saved = isWishlisted(product.id)
  const hoverImage = product.hoverImage ?? null
  const wishlistSize = product.sizes.includes('One Size') ? 'One Size' : null

  return (
    <article className={`product-card ${compact ? 'product-card--compact' : ''}`.trim()}>
      <div className="product-card__media">
        <Link to={`/product/${product.slug}`} className="product-card__image-link" aria-label={`View ${product.name}`}>
          <picture>
            <source srcSet={product.image.replace('.jpg', '.webp')} type="image/webp" />
            <img
              className="product-card__image product-card__image--primary"
              src={product.image}
              alt={product.imageAlt}
              width="895"
              height="1120"
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
            />
          </picture>
          {hoverImage ? (
            <picture>
              <source srcSet={hoverImage.replace('.jpg', '.webp')} type="image/webp" />
              <img
                className="product-card__image product-card__image--alt"
                src={hoverImage}
                alt=""
                width="1408"
                height="1760"
                loading="lazy"
                aria-hidden="true"
              />
            </picture>
          ) : null}
        </Link>
        {product.isNew ? <span className="product-card__badge">NEW</span> : null}
        <button
          type="button"
          className={`product-card__wish ${saved ? 'is-saved' : ''}`.trim()}
          onClick={() => toggleWish(product.id, product.colors[0].key, wishlistSize)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
        >
          <HeartIcon size={19} filled={saved} />
        </button>
      </div>
      <div className="product-card__body">
        <p className="product-card__eyebrow">{collection?.name}</p>
        <div className="product-card__title-row">
          <h3>
            <Link to={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span className="product-card__colors" aria-label={`${product.colors.length} colour option${product.colors.length === 1 ? '' : 's'}`}>
            {product.colors.map((color) => (
              <span
                key={color.key}
                className="swatch-dot"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </span>
        </div>
      </div>
    </article>
  )
}
