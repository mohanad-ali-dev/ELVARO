# Testing and verification

## Commands

```bash
npm test           # unit tests (Node test runner)
npm run build      # production build
npm run render-check
npm run verify     # assets + unit tests + SSR render
```

## Automated checks

### Unit tests — 26 passing (verified after the cart-limit fixes)

`tests/cart.test.mjs` (14):

- clothing add and identical-variant merge;
- adding at the per-line quantity limit is a true no-op;
- adding a new line at the distinct-line limit is a true no-op;
- distinct colour/size lines kept separate;
- invalid/missing sizes rejected for clothing;
- accessories always use One Size;
- quantity clamping, removal at zero, subtotal;
- stable variant-specific line keys;
- malformed stored cart sanitized without crashing;
- wishlist toggle, validation and variant update;
- move-to-bag requires a size and removes on success;
- move-to-bag at the per-line quantity limit fails and preserves the wishlist item;
- move-to-bag at the distinct-line limit fails and preserves the wishlist item;
- empty-value sanitizers.

`tests/catalog.test.mjs` (12):

- exactly 16 products and 4 collections;
- every approved price exact;
- approved size systems;
- approved colour variants and ≤ 3 colours per product;
- search over names and descriptions;
- independent collection/price/colour/size filters;
- combined filters with AND semantics;
- price/newest/featured sorting;
- clearing filters restores all 16;
- URL filter parsing safety;
- valid, non-self-referential related products;
- no empty copy or specification fields.

### Asset verification

`scripts/verify-assets.mjs` confirms:

- 16 products and 4 collections;
- 16 unique product hero images;
- 62 JPG originals, 62 WebP derivatives, 62 manifest rows;
- 114 referenced files present;
- product → image mapping;
- approved logo presence (required).

Current result: all catalogue/image checks pass, including the approved primary logo. See `docs/ASSETS.md`.

### SSR render check

`scripts/render-check.mjs` renders every page with React's server renderer
through Vite SSR: 14 page types, 16 product routes, 4 collection routes,
policy pages and the fallback. Result: **33 routes passed, 0 failed**.

### Production build

`npm run build` succeeds: 72 modules, CSS ≈ 65.7 kB (≈ 12.7 kB gzip), JS
≈ 393.8 kB (≈ 116.5 kB gzip).

## Browser verification

Verified with Firefox headless (Marionette) against the production preview at
`http://127.0.0.1:4173/`:

- Desktop home: all 8 sections present in the approved order, hero image fills
  the hero box, no broken images, no horizontal overflow.
- Sections inspected: featured collections, new arrivals, editorial, best
  sellers, philosophy, newsletter, footer.
- All page types loaded: collections, collection detail, about, contact, FAQ,
  shipping, wishlist, 404.
- Shop: text search, collection filter, combined collection + price filter,
  price-descending sort, active chips, clear-all, 16-card restore.
- Search dialog: opens with 4 collection suggestions; “leather” returns the 3
  leather pieces.
- Product: size selection, add to bag, mini-cart, quantity stepper, badge,
  reload persistence.
- Bag: line count, quantity, subtotal `$378` for 2 × $189; demo checkout modal
  grammar (`2 ITEMS`) and total.
- Wishlist: toggle + toast, saved size, move-to-bag, removal.
- Forms: contact rejects empty submission with 4 field errors and accepts valid
  input; newsletter rejects invalid email and confirms the demo state.
- Mobile (390 px inside an iframe, because the Firefox window would not go below
  500 px): no horizontal overflow on home, shop, product, cart, about, FAQ,
  contact, collections, collection detail, shipping or terms; mobile menu opens;
  mobile filter modal has 4 groups, filters to 4 results, and the apply button
  updates to “Show 4 pieces”.

The original 29-check interaction script passed 29/29 during the implementation session. It lives in that session's temporary directory, not the repository. The cart-limit regression cases added during this review are covered by the committed unit suite; the full browser interaction script was not rerun in this review environment.

Fonts loaded: Playfair Display and Manrope from `public/fonts` (confirmed via
`document.fonts.check` and visually in screenshots).

## Not covered by automated tests

- Real devices and browsers other than Firefox on Android.
- Safari/iOS `<dialog>` behaviour, though the native element is widely supported.
- Pixel-perfect visual regression; screenshots were inspected manually.
- Screen-reader journeys; accessibility was reviewed structurally (landmarks,
  labels, focus, contrast tokens) but not audited with assistive technology.
- Load/performance budgets on slow networks.
- Automated cross-tab live-synchronisation coverage (the `storage` event listener is implemented).

These are verification gaps, not known functional defects. The known visual
gap remains the approved supplied logo, which is absent from the project archive.


## GitHub Actions verification

The public repository's CI workflow completed successfully on 09 December 2026.
It ran `npm ci`, asset verification, all 26 unit tests, all 33 SSR route checks,
and the production build. The approved primary logo is now a required asset
rather than a warning.
