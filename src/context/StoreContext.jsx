import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { productById } from '../data/products.js'
import {
  addToCart,
  cartCount,
  cartKey,
  cartSubtotal,
  MAX_CART_LINES,
  MAX_LINE_QUANTITY,
  isWishlisted,
  moveWishlistItemToCart,
  removeFromCart,
  sanitizeCart,
  sanitizeWishlist,
  toggleWishlist,
  updateCartQuantity,
  updateWishlistVariant,
  validVariant,
} from '../services/cart.js'
import { readStorage, STORAGE_KEYS, writeStorage } from '../services/storage.js'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => sanitizeCart(readStorage(STORAGE_KEYS.cart, [])))
  const [wishlist, setWishlist] = useState(() =>
    sanitizeWishlist(readStorage(STORAGE_KEYS.wishlist, [])),
  )
  const [toasts, setToasts] = useState([])
  const [miniCartOpen, setMiniCartOpen] = useState(false)
  const toastId = useRef(0)
  const timers = useRef(new Map())
  const storageWarningShown = useRef(false)

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
    const timer = timers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  const notify = useCallback(
    (message, tone = 'default') => {
      toastId.current += 1
      const id = toastId.current
      setToasts((current) => [...current.slice(-2), { id, message, tone }])
      const timer = window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id))
        timers.current.delete(id)
      }, 3800)
      timers.current.set(id, timer)
    },
    [],
  )

  useEffect(() => {
    const activeTimers = timers.current
    return () => {
      activeTimers.forEach((timer) => window.clearTimeout(timer))
      activeTimers.clear()
    }
  }, [])

  useEffect(() => {
    const ok = writeStorage(STORAGE_KEYS.cart, cart)
    if (!ok && !storageWarningShown.current) {
      storageWarningShown.current = true
      notify('Your browser could not save the bag. It will last for this visit only.', 'error')
    }
  }, [cart, notify])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlist)
  }, [wishlist])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEYS.cart) {
        setCart(sanitizeCart(readStorage(STORAGE_KEYS.cart, [])))
      }
      if (event.key === STORAGE_KEYS.wishlist) {
        setWishlist(sanitizeWishlist(readStorage(STORAGE_KEYS.wishlist, [])))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const openMiniCart = useCallback(() => setMiniCartOpen(true), [])
  const closeMiniCart = useCallback(() => setMiniCartOpen(false), [])

  const addItem = useCallback(
    (productId, colorKey, size, quantity = 1) => {
      const product = productById(productId)
      if (!product) {
        notify('This product is not available.', 'error')
        return false
      }
      if (!size) {
        notify(`Please select a size for the ${product.name}.`, 'error')
        return false
      }
      const variant = validVariant(product, colorKey, size)
      if (!variant) {
        notify('Please choose a valid colour and size.', 'error')
        return false
      }
      const key = cartKey(productId, variant.colorKey, variant.size)
      const existing = cart.find((item) => item.key === key)
      if (existing?.quantity >= MAX_LINE_QUANTITY) {
        notify(`The maximum quantity for this item is ${MAX_LINE_QUANTITY}.`, 'error')
        return false
      }
      if (!existing && cart.length >= MAX_CART_LINES) {
        notify(`Your bag can contain up to ${MAX_CART_LINES} different selections.`, 'error')
        return false
      }
      const next = addToCart(cart, productId, colorKey, size, quantity)
      if (next === cart) {
        notify('This item could not be added to your bag.', 'error')
        return false
      }
      setCart(next)
      notify(`${product.name} added to your bag.`)
      setMiniCartOpen(true)
      return true
    },
    [cart, notify],
  )

  const updateQuantity = useCallback((key, quantity) => {
    setCart((current) => updateCartQuantity(current, key, quantity))
  }, [])

  const removeItem = useCallback(
    (key) => {
      const item = cart.find((entry) => entry.key === key)
      const product = item ? productById(item.productId) : null
      setCart((current) => removeFromCart(current, key))
      notify(`${product?.name ?? 'Item'} removed from your bag.`)
    },
    [cart, notify],
  )

  const clearCart = useCallback(() => {
    setCart([])
    notify('Your bag has been cleared.')
  }, [notify])

  const toggleWish = useCallback(
    (productId, colorKey, size = null) => {
      const product = productById(productId)
      if (!product) return false
      const exists = isWishlisted(wishlist, productId)
      setWishlist((current) => toggleWishlist(current, productId, colorKey, size))
      notify(
        exists
          ? `${product.name} removed from your wishlist.`
          : `${product.name} saved to your wishlist.`,
      )
      return !exists
    },
    [notify, wishlist],
  )

  const setWishVariant = useCallback((productId, colorKey, size) => {
    setWishlist((current) => updateWishlistVariant(current, productId, colorKey, size))
  }, [])

  const moveWishToBag = useCallback(
    (productId, colorKey, size) => {
      const product = productById(productId)
      if (!product) return false
      if (!size) {
        notify(`Please select a size for the ${product.name}.`, 'error')
        return false
      }
      const variant = validVariant(product, colorKey, size)
      if (!variant) {
        notify('Please choose a valid colour and size.', 'error')
        return false
      }
      const key = cartKey(productId, variant.colorKey, variant.size)
      const existing = cart.find((item) => item.key === key)
      if (existing?.quantity >= MAX_LINE_QUANTITY) {
        notify(
          `The maximum quantity for this item is ${MAX_LINE_QUANTITY}. The item remains in your wishlist.`,
          'error',
        )
        return false
      }
      if (!existing && cart.length >= MAX_CART_LINES) {
        notify(
          `Your bag can contain up to ${MAX_CART_LINES} different selections. The item remains in your wishlist.`,
          'error',
        )
        return false
      }
      const result = moveWishlistItemToCart(wishlist, cart, productId, colorKey, size)
      if (!result.moved) {
        notify('This item could not be moved to your bag. It remains in your wishlist.', 'error')
        return false
      }
      setCart(result.cart)
      setWishlist(result.wishlist)
      notify(`${product.name} moved to your bag.`)
      setMiniCartOpen(true)
      return true
    },
    [cart, notify, wishlist],
  )

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount: cartCount(cart),
      subtotal: cartSubtotal(cart),
      isWishlisted: (productId) => isWishlisted(wishlist, productId),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      toggleWish,
      setWishVariant,
      moveWishToBag,
      toasts,
      notify,
      dismissToast,
      miniCartOpen,
      openMiniCart,
      closeMiniCart,
    }),
    [
      cart,
      wishlist,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      toggleWish,
      setWishVariant,
      moveWishToBag,
      toasts,
      notify,
      dismissToast,
      miniCartOpen,
      openMiniCart,
      closeMiniCart,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
