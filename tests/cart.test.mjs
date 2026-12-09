import test from 'node:test'
import assert from 'node:assert/strict'
import {
  addToCart,
  cartCount,
  cartKey,
  cartSubtotal,
  isWishlisted,
  moveWishlistItemToCart,
  removeFromCart,
  sanitizeCart,
  sanitizeWishlist,
  toggleWishlist,
  updateCartQuantity,
  updateWishlistVariant,
  validVariant,
  MAX_LINE_QUANTITY,
  MAX_CART_LINES,
} from '../src/services/cart.js'

const blazer = { productId: 'p01', color: 'obsidian', size: 'M', quantity: 1 }
const bag = { productId: 'p13', color: 'obsidian', size: 'One Size', quantity: 1 }

test('adds a clothing item and merges identical variants', () => {
  let cart = addToCart([], 'p01', 'obsidian', 'M', 1)
  assert.equal(cart.length, 1)
  assert.equal(cart[0].quantity, 1)

  cart = addToCart(cart, 'p01', 'obsidian', 'M', 2)
  assert.equal(cart.length, 1)
  assert.equal(cart[0].quantity, 3)
})


test('adding to a line at its maximum quantity is a true no-op', () => {
  const cart = addToCart([], 'p01', 'obsidian', 'M', MAX_LINE_QUANTITY)
  const unchanged = addToCart(cart, 'p01', 'obsidian', 'M', 1)

  assert.equal(cart[0].quantity, MAX_LINE_QUANTITY)
  assert.equal(unchanged, cart)
  assert.equal(unchanged[0].quantity, MAX_LINE_QUANTITY)
})

test('adding a new line at the distinct-line limit is a true no-op', () => {
  const cart = Array.from({ length: MAX_CART_LINES }, (_, index) => ({
    key: `existing-${index}`,
  }))
  const unchanged = addToCart(cart, 'p01', 'obsidian', 'M', 1)

  assert.equal(unchanged, cart)
  assert.equal(unchanged.length, MAX_CART_LINES)
})

test('keeps different variants as separate lines', () => {
  let cart = addToCart([], 'p01', 'obsidian', 'M', 1)
  cart = addToCart(cart, 'p01', 'obsidian', 'L', 1)
  cart = addToCart(cart, 'p13', 'espresso', 'One Size', 1)
  assert.equal(cart.length, 3)
  assert.equal(cartCount(cart), 3)
})

test('rejects missing and invalid sizes for clothing', () => {
  assert.equal(addToCart([], 'p01', 'obsidian', '', 1).length, 0)
  assert.equal(addToCart([], 'p01', 'obsidian', 'XXL', 1).length, 0)
  assert.equal(validVariant(blazerProduct(), 'obsidian', ''), null)
})

function blazerProduct() {
  return {
    id: 'p01',
    colors: [{ key: 'obsidian' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  }
}

test('accessories always use One Size', () => {
  const cart = addToCart([], 'p13', 'obsidian', 'One Size', 1)
  assert.equal(cart.length, 1)
  assert.equal(cart[0].size, 'One Size')
  assert.equal(addToCart([], 'p13', 'obsidian', 'M', 1).length, 0)
})

test('quantity updates clamp, remove at zero and calculate subtotal', () => {
  let cart = addToCart([], 'p01', 'obsidian', 'M', 2)
  const key = cart[0].key
  cart = updateCartQuantity(cart, key, 99)
  assert.equal(cart[0].quantity, MAX_LINE_QUANTITY)

  cart = addToCart(cart, 'p05', 'ivory', 'S', 1)
  assert.equal(cartSubtotal(cart), 189 * 10 + 39)

  cart = updateCartQuantity(cart, key, 0)
  assert.equal(cart.length, 1)
  assert.equal(cartSubtotal(cart), 39)

  cart = removeFromCart(cart, cart[0].key)
  assert.equal(cart.length, 0)
  assert.equal(cartSubtotal(cart), 0)
})

test('cart line keys are stable and variant-specific', () => {
  assert.equal(cartKey('p01', 'obsidian', 'M'), 'p01|obsidian|M')
})

test('malformed stored cart data is sanitized without crashing', () => {
  const sanitized = sanitizeCart([
    null,
    'nope',
    { productId: 'missing', color: 'obsidian', size: 'M', quantity: 1 },
    { productId: 'p01', color: 'obsidian', size: 'XXL', quantity: 1 },
    { productId: 'p01', color: 'obsidian', size: 'M', quantity: 3 },
    { productId: 'p01', color: 'obsidian', size: 'M', quantity: 2 },
    { productId: 'p13', color: 'not-a-colour', size: 'One Size', quantity: -9 },
  ])
  assert.equal(sanitized.length, 2)
  assert.equal(sanitized[0].quantity, 5)
  assert.equal(sanitized[1].quantity, 1)
  assert.equal(sanitized[1].color, 'obsidian')
  assert.equal(sanitizeCart('not-an-array').length, 0)
})

test('wishlist toggles, validates and updates variants', () => {
  let wishlist = toggleWishlist([], 'p01', 'obsidian', null)
  assert.equal(wishlist.length, 1)
  assert.equal(isWishlisted(wishlist, 'p01'), true)
  assert.equal(wishlist[0].size, null)

  wishlist = updateWishlistVariant(wishlist, 'p01', 'obsidian', 'L')
  assert.equal(wishlist[0].size, 'L')

  wishlist = toggleWishlist(wishlist, 'p01', 'obsidian', 'L')
  assert.equal(wishlist.length, 0)

  wishlist = sanitizeWishlist([
    { productId: 'p13', color: 'bogus', size: 'bogus', addedAt: 'no' },
    { productId: 'p13', color: 'espresso', size: 'One Size' },
    { productId: 'p99', color: 'obsidian', size: 'M' },
  ])
  assert.equal(wishlist.length, 1)
  assert.equal(wishlist[0].color, 'obsidian')
  assert.equal(wishlist[0].size, null)
})

test('moving a wishlist item requires a size and removes it on success', () => {
  const wishlist = toggleWishlist([], 'p01', 'obsidian', 'M')
  const failed = moveWishlistItemToCart(wishlist, [], 'p01', 'obsidian', null)
  assert.equal(failed.moved, false)
  assert.equal(failed.cart.length, 0)
  assert.equal(failed.wishlist.length, 1)

  const success = moveWishlistItemToCart(wishlist, [], 'p01', 'obsidian', 'M')
  assert.equal(success.moved, true)
  assert.equal(success.cart.length, 1)
  assert.equal(success.cart[0].size, 'M')
  assert.equal(success.wishlist.length, 0)
})


test('moving a wishlist item at maximum cart quantity fails without removing it', () => {
  const wishlist = toggleWishlist([], 'p01', 'obsidian', 'M')
  const cart = addToCart([], 'p01', 'obsidian', 'M', MAX_LINE_QUANTITY)
  const result = moveWishlistItemToCart(wishlist, cart, 'p01', 'obsidian', 'M')

  assert.equal(result.moved, false)
  assert.equal(result.cart, cart)
  assert.equal(result.cart[0].quantity, MAX_LINE_QUANTITY)
  assert.deepEqual(result.wishlist, wishlist)
})

test('moving a wishlist item at the distinct-line limit keeps it wishlisted', () => {
  const wishlist = toggleWishlist([], 'p01', 'obsidian', 'M')
  const cart = Array.from({ length: MAX_CART_LINES }, (_, index) => ({
    key: `existing-${index}`,
  }))
  const result = moveWishlistItemToCart(wishlist, cart, 'p01', 'obsidian', 'M')

  assert.equal(result.moved, false)
  assert.equal(result.cart, cart)
  assert.deepEqual(result.wishlist, wishlist)
})

test('wishlist and cart sanitizers handle empty values', () => {
  assert.deepEqual(sanitizeCart(null), [])
  assert.deepEqual(sanitizeWishlist(undefined), [])
  assert.deepEqual(sanitizeCart([]), [])
})
