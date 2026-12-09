import { productById } from '../data/products.js'

export const MAX_LINE_QUANTITY = 10
export const MAX_CART_LINES = 40
export const MAX_WISHLIST_ITEMS = 40

const clampQuantity = (value) => {
  const number = Number(value)
  if (!Number.isFinite(number)) return 1
  return Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.round(number)))
}

export const cartKey = (productId, colorKey, size) => `${productId}|${colorKey}|${size}`

export function validVariant(product, colorKey, size) {
  if (!product) return null
  const color = product.colors.find((entry) => entry.key === colorKey) ?? product.colors[0]
  if (!color) return null
  if (!product.sizes.includes(size)) return null
  return { colorKey: color.key, size }
}

export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Map()
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const product = productById(entry.productId)
    if (!product) continue
    const variants = validVariant(product, entry.color, entry.size)
    if (!variants) continue
    const key = cartKey(product.id, variants.colorKey, variants.size)
    const quantity = clampQuantity(entry.quantity)
    if (seen.has(key)) {
      seen.set(key, {
        ...seen.get(key),
        quantity: Math.min(MAX_LINE_QUANTITY, seen.get(key).quantity + quantity),
      })
    } else if (seen.size < MAX_CART_LINES) {
      seen.set(key, {
        key,
        productId: product.id,
        color: variants.colorKey,
        size: variants.size,
        quantity,
      })
    }
  }
  return Array.from(seen.values())
}

export function addToCart(cart, productId, colorKey, size, quantity = 1) {
  const product = productById(productId)
  const variants = validVariant(product, colorKey, size)
  if (!product || !variants) return cart
  const key = cartKey(productId, variants.colorKey, variants.size)
  const existing = cart.find((item) => item.key === key)
  if (!existing && cart.length >= MAX_CART_LINES) return cart
  if (existing) {
    const nextQuantity = Math.min(
      MAX_LINE_QUANTITY,
      existing.quantity + clampQuantity(quantity),
    )
    // Preserve the original reference when the line is already at its limit.
    // Callers use identity to distinguish a real cart mutation from a no-op.
    if (nextQuantity === existing.quantity) return cart
    return cart.map((item) =>
      item.key === key ? { ...item, quantity: nextQuantity } : item,
    )
  }
  return [
    ...cart,
    {
      key,
      productId,
      color: variants.colorKey,
      size: variants.size,
      quantity: clampQuantity(quantity),
    },
  ]
}

export function updateCartQuantity(cart, key, quantity) {
  const nextQuantity = Number(quantity)
  if (!Number.isFinite(nextQuantity)) return cart
  if (nextQuantity < 1) return cart.filter((item) => item.key !== key)
  return cart.map((item) =>
    item.key === key ? { ...item, quantity: clampQuantity(nextQuantity) } : item,
  )
}

export function removeFromCart(cart, key) {
  return cart.filter((item) => item.key !== key)
}

export function cartSubtotal(cart) {
  return cart.reduce((total, item) => {
    const product = productById(item.productId)
    if (!product) return total
    return total + product.price * item.quantity
  }, 0)
}

export function cartCount(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0)
}

export function sanitizeWishlist(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const items = []
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue
    const product = productById(entry.productId)
    if (!product || seen.has(product.id) || items.length >= MAX_WISHLIST_ITEMS) continue
    seen.add(product.id)
    const color = product.colors.find((option) => option.key === entry.color) ?? product.colors[0]
    const size = product.sizes.includes(entry.size) ? entry.size : null
    items.push({
      productId: product.id,
      color: color.key,
      size,
      addedAt: Number.isFinite(entry.addedAt) ? entry.addedAt : 0,
    })
  }
  return items
}

export function isWishlisted(wishlist, productId) {
  return wishlist.some((item) => item.productId === productId)
}

export function toggleWishlist(wishlist, productId, colorKey, size = null) {
  const existing = wishlist.find((item) => item.productId === productId)
  if (existing) return wishlist.filter((item) => item.productId !== productId)
  const product = productById(productId)
  if (!product) return wishlist
  const color = product.colors.find((option) => option.key === colorKey) ?? product.colors[0]
  return [
    ...wishlist,
    {
      productId,
      color: color.key,
      size: product.sizes.includes(size) ? size : null,
      addedAt: Date.now(),
    },
  ]
}

export function updateWishlistVariant(wishlist, productId, colorKey, size) {
  const product = productById(productId)
  if (!product) return wishlist
  const color = product.colors.find((option) => option.key === colorKey) ?? product.colors[0]
  return wishlist.map((item) =>
    item.productId === productId
      ? {
          ...item,
          color: color.key,
          size: product.sizes.includes(size) ? size : null,
        }
      : item,
  )
}

export function moveWishlistItemToCart(wishlist, cart, productId, colorKey, size) {
  const product = productById(productId)
  const variants = validVariant(product, colorKey, size)
  if (!product || !variants) return { cart, wishlist, moved: false }
  const nextCart = addToCart(cart, product.id, variants.colorKey, variants.size, 1)
  if (nextCart === cart) return { cart, wishlist, moved: false }
  return {
    cart: nextCart,
    wishlist: wishlist.filter((item) => item.productId !== productId),
    moved: true,
  }
}
