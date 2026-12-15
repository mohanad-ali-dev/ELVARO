# Assets

## Source

Product, campaign and texture photography was taken from the approved archive:

```text
~/storage/downloads/ELVARO-Assets.zip
```

The approved gold-and-black primary logo was supplied separately by the project
owner and is integrated as a display-optimized PNG. No external stock library
was used. The archive's photography folder structure is preserved under
`public/images`. Original JPGs are kept, and a WebP derivative was generated
beside each one. Manifest and README copies are kept in `docs/assets/`.

## Homepage hero

The approved homepage campaign image was supplied separately at
`~/storage/downloads/new_hero.png` (1672×941 PNG, 2.6 MB). The original file
remains untouched outside the repository. High-quality JPG and WebP derivatives
were added to `public/images/campaigns/hero/`:

- `banner-homepage-campaign-ivory-tailoring.jpg` (1672×941, 444 KB)
- `banner-homepage-campaign-ivory-tailoring.webp` (1672×941, 284 KB)

The homepage Hero uses the WebP source with the JPG fallback and preserves the
image's 1672:941 aspect ratio. The previous homepage Hero assets remain in the
asset library and are still used for social-preview metadata.

## Inventory

| Group | Count |
| --- | --- |
| Campaign — editorial | 10 |
| Campaign — hero | 5 |
| Campaign — lifestyle | 16 |
| Product photography | 16 |
| Product hover JPG images | 16 |
| Product hover WebP derivatives | 16 |
| Textures — backgrounds | 4 |
| Textures — details | 5 |
| Textures — fabrics | 5 |
| Textures — leather | 2 |
| **JPG images (originals / derived fallbacks)** | **79** |
| **WebP derivatives** | **79** |
| Approved primary logo (PNG) | 1 |
| **Manifest image rows** | **96** |

The original photography archive contains no logo artwork; the separately
supplied approved primary logo is now integrated into the project.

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

## Product hover images

Sixteen secondary hover images were supplied separately in
`~/storage/shared/Download/ELVARO-hover-assets.zip`. They are used only on
product-card hover (via the explicit `hoverImage` field on each product) and
do not replace the primary product photography.

The filenames inside the supplied archive did not match the actual visual
content of the images, so the existing files were renamed (without
recompressing or regenerating their contents) so each filename matches the
product it actually depicts. They follow the existing collection directory and
filename conventions:

- The Atelier: `atelier/the-atelier-<product-slug>-hover.jpg`
- Everyday Form: `everyday-form/everyday-form-<product-slug>-hover.jpg`
- After Hours: `after-hours/after-hours-<product-slug>-hover.jpg`
- The Objects: `objects/objects-<product-slug>-hover.jpg`

Each image is `1408x1760` with a same-name `.webp` sibling. All 16 hover JPGs
and 16 hover WebP derivatives are listed in the asset manifest.

| Product slug | Hover image |
| --- | --- |
| `structured-blazer` | `products/atelier/the-atelier-structured-blazer-hover.jpg` |
| `tailored-wide-leg-trousers` | `products/atelier/the-atelier-tailored-wide-leg-trousers-hover.jpg` |
| `double-breasted-vest` | `products/atelier/the-atelier-double-breasted-vest-hover.jpg` |
| `relaxed-tailored-shirt` | `products/atelier/the-atelier-relaxed-tailored-shirt-hover.jpg` |
| `premium-cotton-tee` | `products/everyday-form/everyday-form-premium-cotton-tee-hover.jpg` |
| `cashmere-blend-sweater` | `products/everyday-form/everyday-form-cashmere-blend-sweater-hover.jpg` |
| `relaxed-linen-shirt` | `products/everyday-form/everyday-form-relaxed-linen-shirt-hover.jpg` |
| `straight-leg-denim` | `products/everyday-form/everyday-form-straight-leg-denim-hover.jpg` |
| `satin-evening-dress` | `products/after-hours/after-hours-satin-evening-dress-hover.jpg` |
| `sculpted-black-gown` | `products/after-hours/after-hours-sculpted-black-gown-hover.jpg` |
| `evening-tailored-suit` | `products/after-hours/after-hours-evening-tailored-suit-hover.jpg` |
| `draped-occasion-top` | `products/after-hours/after-hours-draped-occasion-top-hover.jpg` |
| `structured-leather-bag` | `products/objects/objects-structured-leather-bag-hover.jpg` |
| `minimal-leather-belt` | `products/objects/objects-minimal-leather-belt-hover.jpg` |
| `sculpted-sunglasses` | `products/objects/objects-sculpted-sunglasses-hover.jpg` |
| `leather-card-holder` | `products/objects/objects-leather-card-holder-hover.jpg` |

The Relaxed Tailored Shirt belongs to The Atelier, so its hover image is stored
under `atelier/` with the `the-atelier-` prefix; its primary image remains at
the supplied archive path `everyday-form/everyday-form-relaxed-tailored-shirt.jpg`
as noted above.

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

## Logo — approved asset integrated

The project owner's supplied gold-and-black ÉLVARO logo is now integrated
into the header and footer.

- Repository asset: `public/images/logo/elvaro-primary-gold-black.png`
- The repository copy is a display-optimized PNG based on the supplied artwork.
- The supplied design, gold É monogram, ÉLVARO wordmark, black textured
  background and tagline `ELEVATE YOUR EVERYDAY.` are retained.
- The interim `public/favicon.svg` remains a compact letter mark; it is
  separate from the primary logo artwork.

The automated asset verifier now treats the approved primary logo as required.

## Unused supplied images

Thirteen JPGs are retained but not currently referenced: several alternate hero
banners, three editorial campaign alternates, two lifestyle alternates, four
background textures and one leather texture. They remain in `public/images` and
are available for future sections without re-extracting the archive.

## Build output

`public/images` is about 17 MB including JPG and WebP. The production `dist/`
copies the public directory, so deploy size is similar. Images are lazy-loaded
below the fold; the hero image is the only eager, above-the-fold photograph.
