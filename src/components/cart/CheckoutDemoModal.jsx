import { Link } from 'react-router-dom'
import Modal from '../common/Modal.jsx'
import { formatPrice, demoCheckoutMessage } from '../../data/site.js'
import { productById } from '../../data/products.js'
import { useStore } from '../../context/StoreContext.jsx'

export default function CheckoutDemoModal({ open, onClose }) {
  const { cart, subtotal, cartCount } = useStore()

  return (
    <Modal open={open} onClose={onClose} labelledBy="checkout-demo-title" className="checkout-modal">
      <p className="eyebrow">DEMONSTRATION CHECKOUT</p>
      <h2 id="checkout-demo-title">Checkout is not available.</h2>
      <p>
        {demoCheckoutMessage} This screen exists to show how the store would hand off to a secure
        checkout in a production build.
      </p>
      {cart.length ? (
        <div className="checkout-modal__summary">
          <p className="eyebrow">YOUR BAG — {cartCount} {cartCount === 1 ? 'ITEM' : 'ITEMS'}</p>
          <ul>
            {cart.map((item) => {
              const product = productById(item.productId)
              if (!product) return null
              return (
                <li key={item.key}>
                  <span>
                    {product.name}
                    <small>
                      {item.size} · Qty {item.quantity}
                    </small>
                  </span>
                  <span>{formatPrice(product.price * item.quantity)}</span>
                </li>
              )
            })}
          </ul>
          <div className="checkout-modal__total">
            <span>Demo total</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <p className="checkout-modal__note">
            Shipping is not calculated. No payment information is requested or accepted.
          </p>
        </div>
      ) : null}
      <div className="checkout-modal__actions">
        <Link to="/shop" className="button button--dark" onClick={onClose}>
          Continue browsing
        </Link>
        <button type="button" className="button button--ghost" onClick={onClose}>
          Return to bag
        </button>
      </div>
    </Modal>
  )
}
