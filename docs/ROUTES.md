# Route map

All routes are client-side. The static host must rewrite unknown paths to
`index.html`; `public/_redirects` provides this for Netlify-compatible hosts.

| # | Page type | Route | Component | Notes |
| --- | --- | --- | --- | --- |
| 1 | Home | `/` | `pages/Home/Home.jsx` | 8 sections in approved order |
| 2 | Shop | `/shop` | `pages/Shop/Shop.jsx` | Search, combined filters, sorting via query string |
| 3 | Collections | `/collections` | `pages/Collections/Collections.jsx` | Index of 4 collections |
| 4 | Collection details | `/collections/:slug` | `pages/CollectionDetails/CollectionDetails.jsx` | `the-atelier`, `everyday-form`, `after-hours`, `the-objects` |
| 5 | Product details | `/product/:slug` | `pages/ProductDetails/ProductDetails.jsx` | Gallery, variants, add to bag, wishlist, related pieces |
| 6 | Shopping bag | `/cart` | `pages/Cart/Cart.jsx` | Lines, quantity, subtotal, demo checkout |
| 7 | Wishlist | `/wishlist` | `pages/Wishlist/Wishlist.jsx` | Variant editing, remove, move to bag |
| 8 | About | `/about` | `pages/About/About.jsx` | Story, philosophy, vision, approach |
| 9 | Contact | `/contact` | `pages/Contact/Contact.jsx` | Approved channels + validated demo form |
| 10 | FAQ | `/faq` | `pages/FAQ/FAQ.jsx` | Grouped accordions |
| 11 | Shipping policy | `/shipping-policy` | `pages/Policies/Policies.jsx` | Rendered from `data/policies.js` |
| 12 | Returns & exchanges | `/returns-policy` | `pages/Policies/Policies.jsx` | Rendered from `data/policies.js` |
| 13 | Privacy policy | `/privacy-policy` | `pages/Policies/Policies.jsx` | Rendered from `data/policies.js` |
| 14 | Terms & conditions | `/terms` | `pages/Policies/Policies.jsx` | Rendered from `data/policies.js` |
| — | Not found | any unmatched path | `pages/NotFound/NotFound.jsx` | Styled 404 with links back |

## Product routes

| Slug | Product | Price |
| --- | --- | --- |
| `structured-blazer` | Structured Blazer | $189 |
| `tailored-wide-leg-trousers` | Tailored Wide-Leg Trousers | $119 |
| `double-breasted-vest` | Double-Breasted Vest | $99 |
| `relaxed-tailored-shirt` | Relaxed Tailored Shirt | $89 |
| `premium-cotton-tee` | Premium Cotton Tee | $39 |
| `cashmere-blend-sweater` | Cashmere Blend Sweater | $129 |
| `relaxed-linen-shirt` | Relaxed Linen Shirt | $79 |
| `straight-leg-denim` | Straight-Leg Denim | $89 |
| `satin-evening-dress` | Satin Evening Dress | $179 |
| `sculpted-black-gown` | Sculpted Black Gown | $229 |
| `evening-tailored-suit` | Evening Tailored Suit | $249 |
| `draped-occasion-top` | Draped Occasion Top | $99 |
| `structured-leather-bag` | Structured Leather Bag | $219 |
| `minimal-leather-belt` | Minimal Leather Belt | $69 |
| `sculpted-sunglasses` | Sculpted Sunglasses | $89 |
| `leather-card-holder` | Leather Card Holder | $59 |

## Shop query parameters

| Parameter | Values |
| --- | --- |
| `q` | free-text search |
| `collection` | comma-separated collection slugs |
| `price` | comma-separated bands: `under-75`, `75-125`, `125-200`, `over-200` |
| `color` | comma-separated colour keys |
| `size` | comma-separated sizes (`XS`…`XL`, `One Size`) |
| `sort` | `featured`, `price-asc`, `price-desc`, `newest` |

Filters combine with AND across categories and OR within a category. Example:

```text
/shop?collection=after-hours&price=125-200&sort=price-desc
```

## Hash links

- `/about#story`
- `/about#philosophy`
- `/about#approach`

The router scrolls to the matching element after navigation.
