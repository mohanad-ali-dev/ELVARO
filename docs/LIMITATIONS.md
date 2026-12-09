# Limitations and open items

## 1. Approved logo is missing from the supplied archive

Phase 1 specifies `images/logo/elvaro-primary-gold-black.png`. The supplied
archive contains only `images/logo/.gitkeep` — no PNG or SVG logo. The project
uses a typographic wordmark and an interim `É` favicon. No artwork was invented
or substituted. **This is the main unresolved item for Phase 2 sign-off.**

## 2. No backend or commerce operations

By design, the project does not include:

- real checkout, payment processing or order creation;
- inventory, tax, shipping-rate or delivery logic;
- customer accounts, authentication or order history;
- server-side form handling, email delivery or newsletter storage;
- reviews, ratings, analytics or tracking.

Forms validate locally and explicitly state that nothing was sent. The checkout
modal is a demonstration only.

## 3. Policy and product copy is demonstration content

Shipping, returns, privacy and terms pages describe the demonstration scope.
Product compositions, colour names and construction details are illustrative and
labelled as unverified in the interface. They must not be treated as
manufacturing or legal specifications.

## 4. Asset library gaps beyond the logo

- The supplied product folder for Atelier contains three images; the fourth
  product photo (Relaxed Tailored Shirt) is filed under `everyday-form/`. The
  photograph exists and is used; only its folder/name placement is inconsistent.
- Collection folders in the archive were empty, so collection pages use the
  supplied campaign imagery.
- Thirteen supplied images are retained but unused (alternate hero banners,
  editorial/lifestyle alternates and textures).

## 5. Verification environment

- Browser checks ran in Firefox headless on Android. The Firefox window would not
  shrink below 500 px, so the 390 px layout was verified inside a 390 px iframe
  rather than in a true 390 px browser window.
- No iOS/Safari or real-device test was performed.
- Accessibility was reviewed structurally and visually, not with a screen reader
  or a formal WCAG audit.
- No continuous integration is configured; checks are local npm scripts.

## 6. Hosting

Client-side routes require SPA fallback. `public/_redirects` supports
Netlify-style hosts. Other hosts need an equivalent rewrite to `index.html`.
Without it, deep links will 404 at the server even though the app routes
correctly.

## 7. Scope boundaries intentionally respected

- Only the approved contact details and social profiles are used.
- Pinterest is not used.
- No physical address, store location, service area, award, sustainability
  certification or other unapproved business claim is made.
- Phase 2 is not declared officially closed by this work; final acceptance
  remains with the project owner.
