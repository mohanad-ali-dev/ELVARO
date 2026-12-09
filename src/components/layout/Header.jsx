import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../common/Logo.jsx'
import { BagIcon, HeartIcon, MenuIcon } from '../common/Icons.jsx'
import { primaryNav } from '../../data/navigation.js'
import { site } from '../../data/site.js'
import { useStore } from '../../context/StoreContext.jsx'
import SearchDialogTrigger from './SearchDialog.jsx'
import MobileMenu from './MobileMenu.jsx'
import MiniCart from './MiniCart.jsx'

export default function Header() {
  const { cartCount, wishlist, openMiniCart } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="announcement-bar">
        <div className="container-wide announcement-bar__inner">
          <span className="announcement-bar__demo">FRONTEND DEMO — NO REAL ORDERS OR PAYMENTS</span>
          <span className="announcement-bar__tagline">{site.tagline}</span>
          <Link to="/shop?sort=newest" className="announcement-bar__link">
            New arrivals
          </Link>
        </div>
      </div>
      <header className="site-header">
        <div className="container-wide site-header__inner">
          <button
            type="button"
            className="icon-button site-header__menu-button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>
          <nav className="site-header__nav" aria-label="Main navigation">
            {primaryNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/" className="site-header__logo" aria-label="ÉLVARO home">
            <Logo />
          </Link>
          <div className="site-header__actions">
            <SearchDialogTrigger className="site-header__search" />
            <Link
              to="/wishlist"
              className="icon-button site-header__wishlist"
              aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} saved` : ''}`}
            >
              <HeartIcon />
              {wishlist.length > 0 ? <span className="count-badge">{wishlist.length}</span> : null}
            </Link>
            <MiniCartTrigger />
          </div>
        </div>
      </header>
      {menuOpen ? (
        <MobileMenu
          onClose={() => setMenuOpen(false)}
          onOpenCart={() => {
            setMenuOpen(false)
            openMiniCart()
          }}
        />
      ) : null}
      <MiniCart />
      <div className="mobile-bottom-nav" aria-label="Quick navigation">
        <Link to="/shop">Shop</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/wishlist" className="mobile-bottom-nav__wishlist">
          Wishlist{wishlist.length ? <span>{wishlist.length}</span> : null}
        </Link>
        <button type="button" onClick={openMiniCart}>
          Bag{cartCount ? <span>{cartCount}</span> : null}
        </button>
      </div>
    </>
  )
}

function MiniCartTrigger() {
  const { cartCount, openMiniCart } = useStore()
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={`Shopping bag${cartCount ? `, ${cartCount} item${cartCount === 1 ? '' : 's'}` : ', empty'}`}
      onClick={openMiniCart}
    >
      <BagIcon />
      {cartCount > 0 ? <span className="count-badge">{cartCount}</span> : null}
    </button>
  )
}
