import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import Accordion from '../../components/common/Accordion.jsx'
import QuantityStepper from '../../components/common/QuantityStepper.jsx'
import ProductGallery from '../../components/product/ProductGallery.jsx'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import NotFound from '../NotFound/NotFound.jsx'
import { collectionById } from '../../data/collections.js'
import {
  catalogueNote,
  productBySlug,
  relatedProducts as getRelated,
} from '../../data/products.js'
import { formatPrice } from '../../data/site.js'
import { useStore } from '../../context/StoreContext.jsx'
import { HeartIcon, ArrowRightIcon, CheckIcon } from '../../components/common/Icons.jsx'
import { MAX_LINE_QUANTITY } from '../../services/cart.js'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = productBySlug(slug)
  const { addItem, toggleWish, isWishlisted } = useStore()

  const [color, setColor] = useState(product?.colors[0]?.key ?? '')
  const [size, setSize] = useState(product?.sizes.includes('One Size') ? 'One Size' : '')
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState('')

  useEffect(() => {
    setColor(product?.colors[0]?.key ?? '')
    setSize(product?.sizes.includes('One Size') ? 'One Size' : '')
    setQuantity(1)
    setSizeError('')
  }, [product?.id])

  if (!product) {
    return (
      <NotFound
        title="Piece not found."
        copy="This product does not exist in the ÉLVARO catalogue. Browse the shop to discover the current pieces."
      />
    )
  }

  const collection = collectionById(product.collectionId)
  const related = getRelated(product)
  const saved = isWishlisted(product.id)
  const selectedColor = product.colors.find((entry) => entry.key === color) ?? product.colors[0]
  const isOneSize = product.sizes.includes('One Size')

  const handleAdd = () => {
    if (!size) {
      setSizeError('Please select a size before adding this piece to your bag.')
      return
    }
    setSizeError('')
    const added = addItem(product.id, color, size, quantity)
    if (added) setQuantity(1)
  }

  const handleWishlist = () => {
    toggleWish(product.id, color, isOneSize ? 'One Size' : size || null)
  }

  return (
    <div className="product-page">
      <SEO title={product.name} description={product.shortDescription} image={product.image} />
      <div className="container-wide">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            { label: collection.name, to: `/collections/${collection.slug}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container product-detail">
        <div className="product-detail__gallery">
          <ProductGallery product={product} />
        </div>

        <div className="product-detail__info">
          <p className="eyebrow">{collection.name}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">{formatPrice(product.price)} USD</p>
          <p className="product-detail__short">{product.shortDescription}</p>

          <div className="product-detail__availability">
            <span className="availability-dot" aria-hidden="true" />
            Available in this demonstration catalogue
          </div>

          <div className="product-detail__group">
            <div className="product-detail__label-row">
              <span className="product-detail__label">Colour</span>
              <span className="product-detail__selected">{selectedColor?.name}</span>
            </div>
            <div className="swatch-list" role="group" aria-label="Select a colour">
              {product.colors.map((entry) => (
                <button
                  key={entry.key}
                  type="button"
                  className={`swatch ${entry.key === color ? 'is-active' : ''}`.trim()}
                  onClick={() => setColor(entry.key)}
                  aria-label={entry.name}
                  aria-pressed={entry.key === color}
                  title={entry.name}
                >
                  <span style={{ backgroundColor: entry.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-detail__group">
            <div className="product-detail__label-row">
              <span className="product-detail__label">Size</span>
              {isOneSize ? <span className="product-detail__selected">One Size</span> : null}
            </div>
            <div className="size-list" role="group" aria-label="Select a size">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`size-option ${option === size ? 'is-active' : ''}`.trim()}
                  onClick={() => {
                    setSize(option)
                    setSizeError('')
                  }}
                  aria-pressed={option === size}
                >
                  {option}
                </button>
              ))}
            </div>
            {sizeError ? (
              <p className="field-error" role="alert">
                {sizeError}
              </p>
            ) : null}
          </div>

          <div className="product-detail__buy">
            <div>
              <span className="product-detail__label">Quantity</span>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                label={`Quantity for ${product.name}`}
                max={MAX_LINE_QUANTITY}
              />
            </div>
            <button type="button" className="button button--dark product-detail__add" onClick={handleAdd}>
              Add to bag
              <span>{formatPrice(product.price * quantity)}</span>
            </button>
          </div>

          <button
            type="button"
            className={`wishlist-toggle ${saved ? 'is-saved' : ''}`.trim()}
            onClick={handleWishlist}
            aria-pressed={saved}
          >
            <HeartIcon filled={saved} />
            {saved ? 'Saved to wishlist' : 'Add to wishlist'}
          </button>

          <div className="product-detail__assurance">
            <p>
              <CheckIcon size={16} /> Demonstration only — no payment, order or delivery is processed.
            </p>
            <p>
              <CheckIcon size={16} /> Bag and wishlist are saved locally in this browser.
            </p>
          </div>

          <div className="product-detail__description">
            {product.description.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>

          <Accordion
            items={[
              {
                title: 'Details & construction',
                content: (
                  <>
                    <ul className="detail-list">
                      {product.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <p className="catalogue-note">{catalogueNote}</p>
                  </>
                ),
              },
              {
                title: 'Composition & care',
                content: (
                  <>
                    <p>{product.composition}</p>
                    <p>{product.care}</p>
                    <p className="catalogue-note">{catalogueNote}</p>
                  </>
                ),
              },
              {
                title: 'Delivery & returns',
                content: (
                  <p>
                    This is a frontend demonstration store. No shipping, return or exchange service is
                    operated. See the{' '}
                    <Link to="/shipping-policy">Shipping Policy</Link> and{' '}
                    <Link to="/returns-policy">Returns &amp; Exchanges Policy</Link> for the full
                    demonstration notice.
                  </p>
                ),
              },
              {
                title: 'Product reference',
                content: (
                  <p>
                    Reference: ÉLVARO {product.id.toUpperCase()} · {product.category} · Collection:{' '}
                    {collection.name}. Prices are approved demonstration prices in USD.
                  </p>
                ),
              },
            ]}
          />

          <div className="product-detail__back">
            <Link to={`/collections/${collection.slug}`} className="text-link">
              Back to {collection.name}
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </div>

      <section className="section section--products section--stone" aria-labelledby="related-title">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">COMPLETE THE LINE</p>
              <h2 id="related-title">RELATED PIECES</h2>
            </div>
            <Link className="text-link" to="/shop">
              Shop all pieces
              <ArrowRightIcon size={16} />
            </Link>
          </div>
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  )
}
