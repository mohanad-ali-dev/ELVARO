import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import CartLine from '../../components/cart/CartLine.jsx'
import CheckoutDemoModal from '../../components/cart/CheckoutDemoModal.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'
import { useStore } from '../../context/StoreContext.jsx'
import { formatPrice } from '../../data/site.js'

export default function Cart() {
  const { cart, cartCount, subtotal, clearCart } = useStore()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  return (
    <div className="cart-page">
      <SEO
        title="Shopping Bag"
        description="Review your ÉLVARO shopping bag. Adjust quantities, remove pieces and view a demonstration total. This demo store stores your bag locally in the browser."
      />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />
        <header className="page-header page-header--cart">
          <p className="eyebrow">YOUR SELECTION</p>
          <h1>SHOPPING BAG</h1>
          <p className="page-header__copy" aria-live="polite">
            {cartCount ? `${cartCount} ${cartCount === 1 ? 'piece' : 'pieces'} in your bag` : 'Your bag is currently empty'}
          </p>
        </header>
      </div>

      <div className="container">
        {cart.length === 0 ? (
          <EmptyState
            eyebrow="NOTHING SELECTED"
            title="Your bag is empty."
            copy="Begin with a considered essential — tailoring, knitwear, evening pieces or an object to complete the line."
            actionLabel="Explore the shop"
            actionTo="/shop"
          >
            <Link className="text-link" to="/collections">
              Or browse the collections
              <ArrowRightIcon size={16} />
            </Link>
          </EmptyState>
        ) : (
          <div className="cart-layout">
            <section className="cart-lines" aria-label="Bag items">
              <div className="cart-lines__head">
                <span>{cart.length} {cart.length === 1 ? 'selection' : 'selections'}</span>
                <button type="button" className="text-button" onClick={clearCart}>
                  Clear bag
                </button>
              </div>
              {cart.map((item) => (
                <CartLine key={item.key} item={item} />
              ))}
              <Link className="text-link cart-lines__continue" to="/shop">
                Continue shopping
                <ArrowRightIcon size={16} />
              </Link>
            </section>

            <aside className="cart-summary" aria-labelledby="cart-summary-title">
              <h2 id="cart-summary-title">ORDER SUMMARY</h2>
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className="cart-summary__muted">Not calculated</span>
              </div>
              <div className="cart-summary__row cart-summary__row--total">
                <span>Estimated total</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="cart-summary__note">
                Shipping and taxes are not calculated because this is a frontend demonstration
                store. No payment will be requested.
              </p>
              <button
                type="button"
                className="button button--dark button--full"
                onClick={() => setCheckoutOpen(true)}
              >
                Checkout — demo
                <ArrowRightIcon />
              </button>
              <p className="cart-summary__local">
                Your bag is saved locally in this browser and restored on refresh.
              </p>
              <ul className="cart-summary__points">
                <li>No real order is placed</li>
                <li>No payment details are collected</li>
                <li>No delivery is arranged</li>
              </ul>
            </aside>
          </div>
        )}
      </div>

      <CheckoutDemoModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  )
}
