import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { ArrowRightIcon, HeartIcon } from '../../components/common/Icons.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { productById } from '../../data/products.js'
import { collectionById } from '../../data/collections.js'
import { formatPrice } from '../../data/site.js'

export default function Wishlist() {
  const { wishlist } = useStore()

  return (
    <div className="wishlist-page">
      <SEO
        title="Wishlist"
        description="Your saved ÉLVARO pieces. Choose a colour and size, then move a wishlist item into your shopping bag. Saved locally in your browser."
      />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
        <header className="page-header page-header--wishlist">
          <p className="eyebrow">SAVED FOR LATER</p>
          <h1>WISHLIST</h1>
          <p className="page-header__copy">
            {wishlist.length
              ? `${wishlist.length} ${wishlist.length === 1 ? 'piece' : 'pieces'} saved to this browser`
              : 'Your wishlist is empty'}
          </p>
        </header>
      </div>

      <div className="container">
        {wishlist.length === 0 ? (
          <EmptyState
            eyebrow="NOTHING SAVED"
            title="Your wishlist is empty."
            copy="Save the pieces you want to return to. Wishlist items are stored locally and remain available after a refresh."
            actionLabel="Discover the collection"
            actionTo="/shop"
          >
            <p className="empty-state__hint">
              Use the heart icon on any product card or product page.
            </p>
          </EmptyState>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((item) => (
              <WishlistItem key={item.productId} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function WishlistItem({ item }) {
  const { setWishVariant, moveWishToBag, toggleWish } = useStore()
  const [error, setError] = useState('')
  const product = productById(item.productId)
  if (!product) return null
  const collection = collectionById(product.collectionId)
  const isOneSize = product.sizes.includes('One Size')
  const effectiveSize = isOneSize ? 'One Size' : item.size
  const selectedColor = product.colors.find((entry) => entry.key === item.color) ?? product.colors[0]

  const move = () => {
    if (!isOneSize && !effectiveSize) {
      setError('Select a size before moving this piece to your bag.')
      return
    }
    setError('')
    moveWishToBag(product.id, item.color, effectiveSize)
  }

  return (
    <article className="wishlist-item">
      <Link to={`/product/${product.slug}`} className="wishlist-item__media">
        <picture>
          <source srcSet={product.image.replace('.jpg', '.webp')} type="image/webp" />
          <img src={product.image} alt={product.imageAlt} width="895" height="1120" loading="lazy" />
        </picture>
      </Link>
      <div className="wishlist-item__body">
        <p className="eyebrow">{collection?.name}</p>
        <div className="wishlist-item__head">
          <h2>
            <Link to={`/product/${product.slug}`}>{product.name}</Link>
          </h2>
          <span>{formatPrice(product.price)}</span>
        </div>
        <p className="wishlist-item__short">{product.shortDescription}</p>

        <div className="wishlist-item__option">
          <span className="wishlist-item__label">Colour</span>
          <div className="swatch-list swatch-list--small" role="group" aria-label="Wishlist colour">
            {product.colors.map((color) => (
              <button
                key={color.key}
                type="button"
                className={`swatch ${color.key === item.color ? 'is-active' : ''}`.trim()}
                onClick={() => setWishVariant(product.id, color.key, effectiveSize)}
                aria-label={color.name}
                aria-pressed={color.key === item.color}
                title={color.name}
              >
                <span style={{ backgroundColor: color.hex }} />
              </button>
            ))}
          </div>
          <span className="wishlist-item__selected">{selectedColor?.name}</span>
        </div>

        <div className="wishlist-item__option">
          <span className="wishlist-item__label">Size</span>
          <div className="size-list size-list--small" role="group" aria-label="Wishlist size">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-option ${size === effectiveSize ? 'is-active' : ''}`.trim()}
                onClick={() => {
                  setWishVariant(product.id, item.color, size)
                  setError('')
                }}
                aria-pressed={size === effectiveSize}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}

        <div className="wishlist-item__actions">
          <button type="button" className="button button--dark" onClick={move}>
            Move to bag
            <ArrowRightIcon />
          </button>
          <button
            type="button"
            className="wishlist-item__remove"
            onClick={() => toggleWish(product.id, item.color, item.size)}
            aria-label={`Remove ${product.name} from wishlist`}
          >
            <HeartIcon size={16} filled />
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}
