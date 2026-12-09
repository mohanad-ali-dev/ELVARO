# ÉLVARO — Phase 2 Frontend Demonstration

ÉLVARO is a premium contemporary fashion storefront built as a **frontend-only
demonstration**. It pairs quiet luxury, editorial imagery and modern minimalism
with a complete browsing experience: catalogue, collections, product pages,
search, filters, wishlist, bag and demonstration checkout.

> **ELEVATE YOUR EVERYDAY.**

- **Stack:** React 19, React Router 7, Vite 8
- **Styling:** hand-written CSS design system (no UI framework)
- **State:** React Context + LocalStorage
- **Backend:** none — no payments, accounts, orders, emails or database
- **Source assets:** supplied `ELVARO-Assets.zip` archive only

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build on port 4173
```

In Termux the npm scripts call Vite through `node ./node_modules/vite/bin/vite.js`
because the generated `vite` shim is not executable there.

### Verification

```bash
npm test          # 26 Node unit tests
npm run build     # production build
npm run verify    # asset/catalogue checks + unit tests + SSR render of all routes
npm run render-check
```

---

## What is implemented

### Pages (14 approved page types)

| Page | Route |
| --- | --- |
| Home | `/` |
| Shop | `/shop` |
| Collections | `/collections` |
| Collection details | `/collections/:slug` |
| Product details | `/product/:slug` |
| Shopping bag | `/cart` |
| Wishlist | `/wishlist` |
| About | `/about` |
| Contact | `/contact` |
| FAQ | `/faq` |
| Shipping policy | `/shipping-policy` |
| Returns & exchanges | `/returns-policy` |
| Privacy policy | `/privacy-policy` |
| Terms & conditions | `/terms` |

A styled `404` page handles unknown routes.

### Homepage order

Hero → Featured Collections → New Arrivals → Editorial → Best Sellers →
Brand Philosophy → Newsletter → Footer.

### Commerce behaviour

- 16 products across 4 collections, with the approved names and prices.
- Clothing in XS–XL; accessories in One Size; no more than three colours per item.
- Variant-aware cart lines keyed by `productId|color|size`.
- Bag and wishlist persist in LocalStorage across reloads.
- Mini-cart after add-to-bag, header counters, quantity steppers, removal.
- Wishlist supports colour/size selection and “move to bag”.
- Demonstration checkout modal — clearly states nothing is charged or shipped.
- Shop search plus combined collection, price, colour and size filters, sorting,
  active filter chips and result counts.
- Header search dialog with live product results and collection suggestions.
- Mobile menu, mobile filter modal and responsive layouts.

### Design system

- Palette: Obsidian `#171717`, Warm Ivory `#F3EFE7`, Champagne Gold `#B99A69`,
  Soft Stone `#CFC7BA`, Deep Espresso `#493B32`, Muted Olive `#777765`.
- Playfair Display for display headings, Manrope for body/UI.
- Fonts are self-hosted in `public/fonts`.
- Darker accessible ink tokens are used for muted text and gold/olive text on
  light surfaces; the decorative palette values are retained for dark sections.
- Inline SVG icon set, focus-visible states, skip link, landmarks, labelled
  controls and reduced-motion support.

---

## Project structure

```text
ELVARO/
├─ public/
│  ├─ images/            # supplied JPG originals + generated WebP siblings
│  ├─ fonts/             # self-hosted Playfair Display + Manrope
│  ├─ favicon.svg        # interim letter mark (not supplied artwork)
│  └─ _redirects         # SPA fallback for static hosts
├─ scripts/
│  ├─ verify-assets.mjs  # catalogue ↔ image ↔ manifest verification
│  └─ render-check.mjs   # SSR render check for every route
├─ src/
│  ├─ components/        # common, layout, product, cart, collection, forms
│  ├─ context/           # StoreContext (cart, wishlist, UI state, toasts)
│  ├─ data/              # products, collections, site, navigation, FAQ, policies
│  ├─ pages/             # the 14 page types + NotFound
│  ├─ services/          # LocalStorage + pure cart/wishlist logic
│  ├─ styles/            # variables, fonts, globals, responsive
│  ├─ utils/             # search, filter, sort helpers
│  ├─ App.jsx
│  └─ main.jsx
├─ tests/                # Node test runner suites
├─ docs/                 # architecture, routes, assets, state, testing, limitations
└─ ELVARO-Phase-1-Approved-Decisions.md
```

More detail: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Catalogue

| Collection | Products |
| --- | --- |
| The Atelier | Structured Blazer $189 · Tailored Wide-Leg Trousers $119 · Double-Breasted Vest $99 · Relaxed Tailored Shirt $89 |
| Everyday Form | Premium Cotton Tee $39 · Cashmere Blend Sweater $129 · Relaxed Linen Shirt $79 · Straight-Leg Denim $89 |
| After Hours | Satin Evening Dress $179 · Sculpted Black Gown $229 · Evening Tailored Suit $249 · Draped Occasion Top $99 |
| The Objects | Structured Leather Bag $219 · Minimal Leather Belt $69 · Sculpted Sunglasses $89 · Leather Card Holder $59 |

Product copy, colour names, compositions and construction notes are
demonstration content, labelled as such in the product interface. They are not
verified manufacturing specifications.

---

## Assets and the logo gap

All photography comes from the approved `~/storage/downloads/ELVARO-Assets.zip`.
The archive contains **62 images** plus a manifest; their folder structure is
preserved under `public/images`, with a generated `.webp` beside every `.jpg`.
The originals and the manifest copy in `docs/assets/` are retained.

**The approved primary logo (`images/logo/elvaro-primary-gold-black.png`) is not
present in the supplied archive.** The `images/logo/` folder contains only a
`.gitkeep`. The interface therefore uses:

- a typographic `ÉLVARO` wordmark component, and
- an interim `É` SVG favicon.

No logo artwork has been invented, renamed or substituted. This is the one
unresolved supplied-asset issue. See [`docs/ASSETS.md`](docs/ASSETS.md).

---

## Demonstration limits

This project intentionally does **not** include a backend. There are no real
orders, payments, deliveries, accounts, newsletter subscriptions, stock checks,
reviews or analytics. Forms validate in the browser and then say so; submitted
values are not sent or stored. Contact details and social profiles are limited
to the approved project channels. No physical address, store location,
service area or business claim is represented.

See [`docs/LIMITATIONS.md`](docs/LIMITATIONS.md) and
[`docs/TESTING.md`](docs/TESTING.md) for verification scope and known gaps.


## GitHub Pages deployment

The repository includes a GitHub Actions workflow for manual deployment to
GitHub Pages. In **Settings → Pages**, select **GitHub Actions** as the build
and deployment source. Then open **Actions → Deploy GitHub Pages → Run workflow**.

The deployment build uses the repository base path `/ELVARO/`, runs the full
asset, unit and SSR verification suite, builds the production bundle, and adds
a `404.html` fallback so client-side routes can load on GitHub Pages.
