import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../common/Logo.jsx'
import { CloseIcon } from '../common/Icons.jsx'
import { primaryNav, footerCustomerCare } from '../../data/navigation.js'
import { collections } from '../../data/collections.js'
import { site } from '../../data/site.js'
import { useStore } from '../../context/StoreContext.jsx'

const focusableSelector =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function MobileMenu({ onClose, onOpenCart }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const { cartCount, wishlist } = useStore()

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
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
  }, [onClose])

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-backdrop" type="button" aria-label="Close menu" onClick={onClose} />
      <div
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        ref={panelRef}
      >
        <div className="mobile-menu__top">
          <Link to="/" onClick={onClose} aria-label="ÉLVARO home">
            <Logo />
          </Link>
          <button
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={onClose}
            ref={closeRef}
          >
            <CloseIcon />
          </button>
        </div>
        <nav className="mobile-menu__main" aria-label="Mobile navigation">
          {primaryNav.map((item) => (
            <Link key={item.to} to={item.to} onClick={onClose}>
              {item.label}
            </Link>
          ))}
          <Link to="/wishlist" onClick={onClose}>
            Wishlist {wishlist.length ? <span className="mobile-menu__count">{wishlist.length}</span> : null}
          </Link>
          <button
            type="button"
            className="mobile-menu__cart"
            onClick={() => {
              onClose()
              onOpenCart()
            }}
          >
            Bag {cartCount ? <span className="mobile-menu__count">{cartCount}</span> : null}
          </button>
        </nav>
        <div className="mobile-menu__group">
          <p className="eyebrow">COLLECTIONS</p>
          {collections.map((collection) => (
            <Link key={collection.id} to={`/collections/${collection.slug}`} onClick={onClose}>
              {collection.name}
            </Link>
          ))}
        </div>
        <div className="mobile-menu__group">
          <p className="eyebrow">CUSTOMER CARE</p>
          {footerCustomerCare.map((item) => (
            <Link key={item.to} to={item.to} onClick={onClose}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mobile-menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <p>{site.tagline}</p>
        </div>
      </div>
    </div>
  )
}
