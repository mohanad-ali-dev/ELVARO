# Client state and LocalStorage

## Keys

| Key | Value |
| --- | --- |
| `elvaro.cart.v1` | JSON array of cart lines |
| `elvaro.wishlist.v1` | JSON array of wishlist items |

Both are versioned. Reading and writing is wrapped in `try/catch`; unavailable
storage, corrupt JSON, unknown products and invalid variants degrade to an empty
or sanitized list rather than crashing the app.

## Cart line schema

```json
{
  "key": "p01|obsidian|M",
  "productId": "p01",
  "color": "obsidian",
  "size": "M",
  "quantity": 1
}
```

- `key` is `${productId}|${color}|${size}`. Identical variants merge; different
  colours or sizes remain separate lines.
- Quantity is an integer clamped to 1–10.
- A cart may hold at most 40 distinct lines. Adding to an existing line is still
  allowed at the line-count limit, until that line reaches quantity 10. A no-op
  at the quantity limit preserves the cart reference so callers cannot mistake it
  for a successful mutation.
- `subtotal` is always recomputed from current catalogue prices; stored totals
  are not trusted.

## Wishlist item schema

```json
{
  "productId": "p09",
  "color": "champagne",
  "size": "S",
  "addedAt": 1760000000000
}
```

- One entry per product (the wishlist is product-level, not variant-level).
- `color` and `size` record the shopper's last selection so “move to bag” can
  use it.
- Invalid stored sizes become `null`, which prompts a size choice before moving
  to the bag.
- Maximum 40 items.

## Sanitization rules

On hydration, `sanitizeCart` and `sanitizeWishlist`:

1. reject non-arrays and non-object entries;
2. drop products that no longer exist;
3. coerce colour to a valid product colour (first colour if absent/unknown);
4. drop or null invalid sizes;
5. clamp quantities and enforce list limits;
6. de-duplicate cart keys and wishlist product IDs.

The same rules are covered by `tests/cart.test.mjs`.

## UI state

`StoreContext` also owns non-persisted state:

- `miniCartOpen` — controls the mini-cart drawer; it opens after a successful add or move to bag and from the header bag button.
- `toasts` — short-lived success/error notices; their timers are cleaned up on unmount.

The header search dialog state is owned by its search UI component, not by `StoreContext`.

## Store API

| Method | Behaviour |
| --- | --- |
| `addItem(productId, colorKey, size, quantity)` | Validates variant, merges or appends, persists, opens mini-cart, returns success |
| `updateQuantity(key, quantity)` | Clamps; removes line when quantity drops below 1 |
| `removeItem(key)` | Removes a line |
| `toggleWish(productId, colorKey, size)` | Adds or removes a product; returns whether it is now saved |
| `setWishVariant(productId, colorKey, size)` | Updates the saved colour/size selection |
| `moveWishToBag(productId, colorKey, size)` | Adds to bag and removes from wishlist only after a successful cart mutation |
| `clearCart()` | Empties the bag |

## Persistence behaviour

State is written after cart or wishlist state changes through `useEffect`. A full page reload or a new tab hydrates from the same keys. A `storage` event listener also synchronizes cart and wishlist changes made in another same-origin tab. There is no server sync of any kind.
