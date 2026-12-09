# Assets

## Source

All imagery was taken from the approved archive:

```text
~/storage/downloads/ELVARO-Assets.zip
```

No other archive, renamed duplicate or external stock library was used. The
archive's folder structure is preserved under `public/images`. Original JPGs are
kept, and a WebP derivative was generated beside each one. Manifest and README
copies are kept in `docs/assets/`.

## Inventory

| Group | Count |
| --- | --- |
| Campaign — editorial | 10 |
| Campaign — hero | 4 |
| Campaign — lifestyle | 16 |
| Product photography | 16 |
| Textures — backgrounds | 4 |
| Textures — details | 5 |
| Textures — fabrics | 5 |
| Textures — leather | 2 |
| **JPG originals** | **62** |
| **WebP derivatives** | **62** |
| **Manifest image rows** | **62** |

There is no video, 3D, model photography beyond the supplied campaigns, or
additional logo artwork in the archive.

## Product image mapping

| Product slug | Primary image |
| --- | --- |
| `structured-blazer` | `products/atelier/the-atelier-structured-blazer.jpg` |
| `tailored-wide-leg-trousers` | `products/atelier/the-atelier-tailored-wide-leg-trousers.jpg` |
| `double-breasted-vest` | `products/atelier/the-atelier-double-breasted-vest.jpg` |
| `relaxed-tailored-shirt` | `products/everyday-form/everyday-form-relaxed-tailored-shirt.jpg` |
| `premium-cotton-tee` | `products/everyday-form/everyday-form-premium-cotton-tee.jpg` |
| `cashmere-blend-sweater` | `products/everyday-form/everyday-form-cashmere-blend-sweater.jpg` |
| `relaxed-linen-shirt` | `products/everyday-form/everyday-form-relaxed-linen-shirt.jpg` |
| `straight-leg-denim` | `products/everyday-form/everyday-form-straight-leg-denim.jpg` |
| `satin-evening-dress` | `products/after-hours/after-hours-satin-evening-dress.jpg` |
| `sculpted-black-gown` | `products/after-hours/after-hours-sculpted-black-gown.jpg` |
| `evening-tailored-suit` | `products/after-hours/after-hours-evening-tailored-suit.jpg` |
| `draped-occasion-top` | `products/after-hours/after-hours-draped-occasion-top.jpg` |
| `structured-leather-bag` | `products/objects/objects-structured-leather-bag.jpg` |
| `minimal-leather-belt` | `products/objects/objects-minimal-leather-belt.jpg` |
| `sculpted-sunglasses` | `products/objects/objects-sculpted-sunglasses.jpg` |
| `leather-card-holder` | `products/objects/objects-leather-card-holder.jpg` |

### Note on the Atelier shirt

The supplied archive places `everyday-form-relaxed-tailored-shirt.jpg` inside
`images/products/everyday-form/`. The filename is the only supplied photograph
for the **Relaxed Tailored Shirt**, so it is used for that product even though
the product belongs to The Atelier collection. It was not renamed, duplicated or
moved. This is a naming/location mismatch in the supplied library, not a missing
image.

## WebP derivatives

Every JPG has a same-name `.webp` sibling, generated from the original with
quality-preserving settings. Components use:

```jsx
<picture>
  <source srcSet="…​.webp" type="image/webp" />
  <img src="…​.jpg" alt="…" width="…" height="…" loading="lazy" />
</picture>
```

Originals remain available as the fallback and as the archival copy.

## Logo — unresolved supplied-asset gap

The approved logo path from Phase 1 is:

```text
images/logo/elvaro-primary-gold-black.png
```

**That file is not in the supplied archive.** The extracted `public/images/logo/`
folder contains only `.gitkeep`. Consequently:

- The header/footer use the typographic wordmark in
  `src/components/common/Logo.jsx`.
- The favicon is an interim `É` letter SVG (`public/favicon.svg`), not approved
  brand artwork.
- No logo was fabricated, traced, renamed from another file or downloaded.

This is reported by `node scripts/verify-assets.mjs` as a warning and is the one
outstanding supplied-asset issue. The rest of the asset checks pass.

## Unused supplied images

Thirteen JPGs are retained but not currently referenced: several alternate hero
banners, three editorial campaign alternates, two lifestyle alternates, four
background textures and one leather texture. They remain in `public/images` and
are available for future sections without re-extracting the archive.

## Build output

`public/images` is about 17 MB including JPG and WebP. The production `dist/`
copies the public directory, so deploy size is similar. Images are lazy-loaded
below the fold; the hero image is the only eager, above-the-fold photograph.
