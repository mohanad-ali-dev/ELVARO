# Architecture

## Overview

ÉLVARO is a single-page React application built with Vite. It has no server
component: routing is client-side, catalogue data is bundled, and bag/wishlist
state is persisted in the browser. The production build is static files that can
be hosted on any static host with SPA fallback.

```text
index.html
  └─ src/main.jsx
       └─ BrowserRouter
            └─ StoreProvider
                 └─ App
                      ├─ Header / SearchDialog / MobileMenu
                      ├─ <main> routed pages
                      ├─ Footer
                      └─ ToastRegion / MiniCart
```

## Rendering and routing

- `src/main.jsx` mounts React, wraps the app in `BrowserRouter` and
  `StoreProvider`, and imports the global CSS.
- `src/App.jsx` declares every route, owns the persistent header/footer shell,
  and scrolls to top (or to a hash target) on navigation.
- Product and collection pages resolve `:slug` against bundled data. Unknown
  slugs render a not-found state.
- `public/_redirects` contains `/* /index.html 200` for hosts such as Netlify.
  A host without rewrite support must be configured for SPA fallback.

## Data layer (`src/data`)

| File | Responsibility |
| --- | --- |
| `products.js` | 16 products, prices, variants, galleries, related IDs, flags |
| `collections.js` | 4 collections, editorial copy, cover images, product IDs |
| `site.js` | Brand constants, approved contact/social links, price formatting, demo notice |
| `navigation.js` | Header, footer, policy and mobile navigation |
| `faq.js` | FAQ groups and answers |
| `policies.js` | Shipping, returns, privacy and terms content |

Data is static and synchronous. Components look products up through helpers such
as `productById` and `productBySlug`; there is no fetch layer to fail or race.

## State layer (`src/context`, `src/services`)

`StoreContext` is the single UI-facing state container. It owns:

- cart lines and wishlist items, hydrated from LocalStorage on mount;
- mini-cart and search-dialog visibility;
- toast notifications;
- derived values (`cartCount`, `subtotal`, `wishlisted` helpers);
- mutations: add/update/remove cart line, toggle/remove/update wishlist item,
  move a wishlist item to the bag.

Pure logic lives in `src/services/cart.js` and `src/services/storage.js`, which
makes it unit-testable without a DOM. Storage failures (private mode, quota,
corrupt JSON) are caught and fall back to empty state.

## Catalogue utilities (`src/utils/catalog.js`)

Search/filter/sort are pure functions over the product list:

- accent-insensitive, multi-token search across name, descriptions, category and
  collection;
- combined collection, price band, colour and size filters (OR within a group,
  AND across groups);
- `featured`, price ascending/descending and newest sorting;
- derived lists of available colours, collections, sizes and result counts.

The Shop page maps URL search parameters to these filters, so filter state is
shareable and survives reload/back-forward navigation.

## Component groups (`src/components`)

- `layout/` — Header, MobileMenu, Footer, MiniCart, NewsletterSection,
  SearchDialog/SearchOverlay.
- `product/` — ProductCard, ProductGrid, ProductGallery.
- `collection/` — CollectionCard.
- `cart/` — CartLine, CheckoutDemoModal.
- `forms/` — ContactForm, NewsletterForm.
- `common/` — Modal, Accordion, Breadcrumbs, EmptyState, Icons, Logo,
  QuantityStepper, SEO, ToastRegion.

Components are function components with local state only where it is
presentational (open accordions, gallery index, form fields). Shared commerce
state comes from `useStore()`.

## Styling

`src/styles` is a hand-written design system:

- `variables.css` — palette, typography, spacing, contrast-aware ink tokens.
- `fonts.css` — self-hosted `@font-face` declarations.
- `globals.css` — resets, layout primitives, components and section styles.
- `responsive.css` — breakpoint adjustments at 1100, 900, 720 and 560 px.

There is no CSS framework or runtime styling dependency. Icons are inline SVG.
Images use `<picture>` with WebP sources and JPG fallbacks, explicit dimensions,
`loading="lazy"` below the fold and descriptive alt text.

## Accessibility

- Skip link to `#main-content`; one `<main>` landmark.
- Visible focus styles, labelled icon buttons, labelled form fields and error
  messages tied to inputs.
- Dialogs use the native `<dialog>` element with close controls and Escape.
- The hero heading has an explicit accessible label to avoid word concatenation.
- Decorative images use empty alt text; meaningful images describe the subject.
- Reduced-motion media query disables non-essential animation.
