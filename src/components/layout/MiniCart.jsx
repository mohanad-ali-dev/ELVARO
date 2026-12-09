import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CloseIcon, ArrowRightIcon } from '../common/Icons.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { productById } from '../../data/products.js'
import { formatPrice } from '../../data/site.js'
import QuantityStepper from '../common/QuantityStepper.jsx'

const focusableSelector =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function MiniCart() {
  const {
    cart,
    subtotal,
    miniCartOpen,
    closeMiniCart,
    updateQuantity,
    removeItem,
    cartCount,
  } = useStore()
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!miniCartOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMiniCart()
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const nodes = Array.from(panelRef.current.querySelectorAll(focusableSelector)).filter(
        (node) => node.offsetParent !== null,
      )
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previous
    }
  }, [miniCartOpen, closeMiniCart])

  if (!miniCartOpen) return null

  return (
    <div className="drawer-layer drawer-layer--right" role="presentation">
      <button className="drawer-backdrop" type="button" aria-label="Close bag" onClick={closeMiniCart} />
      <aside
        className="mini-cart"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mini-cart-title"
        ref={panelRef}
      >
        <div className="mini-cart__head">
          <h2 id="mini-cart-title">
            Your Bag {cartCount ? <span>({cartCount})</span> : null}
          </h2>
          <button
            type="button"
            className="icon-button"
            onClick={closeMiniCart}
            aria-label="Close bag"
            ref={closeRef}
          >
            <CloseIcon />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="mini-cart__empty">
            <p className="eyebrow">YOUR BAG IS EMPTY</p>
            <p>Begin with a considered essential.</p>
            <Link to="/shop" className="button button--dark" onClick={closeMiniCart}>
              Shop all pieces
            </Link>
          </div>
        ) : (
          <>
            <div className="mini-cart__items">
              {cart.map((item) => {
                const product = productById(item.productId)
                if (!product) return null
                const color = product.colors.find((entry) => entry.key === item.color)
                return (
                  <div className="mini-cart__item" key={item.key}>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mini-cart__image"
                      onClick={closeMiniCart}
                    >
                      <img src={product.image} alt={product.imageAlt} width="74" height="92" loading="lazy" />
                    </Link>
                    <div className="mini-cart__info">
                      <div className="mini-cart__row">
                        <Link to={`/product/${product.slug}`} onClick={closeMiniCart}>
                          {product.name}
                        </Link>
                        <span>{formatPrice(product.price * item.quantity)}</span>
                      </div>
                      <p className="mini-cart__variant">
                        {color?.name ?? 'Obsidian'} / {item.size}
                      </p>
                      <div className="mini-cart__controls">
                        <QuantityStepper
                          value={item.quantity}
                          onChange={(value) => updateQuantity(item.key, value)}
                          label={`Quantity for ${product.name}`}
                          compact
                        />
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => removeItem(item.key)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mini-cart__foot">
              <div className="mini-cart__subtotal">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="mini-cart__note">Shipping is not calculated in this demonstration store.</p>
              <Link to="/cart" className="button button--dark button--full" onClick={closeMiniCart}>
                View bag
                <ArrowRightIcon />
              </Link>
              <button type="button" className="button button--ghost button--full" onClick={closeMiniCart}>
                Continue shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
