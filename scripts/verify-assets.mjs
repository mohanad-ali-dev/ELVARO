import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { products, productById, colorOptions } from '../src/data/products.js'
import { collections } from '../src/data/collections.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const failures = []
const warnings = []
let checked = 0

const checkFile = (relativePath, label, required = true) => {
  const file = path.join(publicDir, relativePath)
  if (!fs.existsSync(file)) {
    if (required) failures.push(`MISSING ${label}: public${relativePath}`)
    else warnings.push(`MISSING ${label}: public${relativePath}`)
    return false
  }
  if (fs.statSync(file).size < 500) {
    failures.push(`CORRUPT/SMALL ${label}: public${relativePath}`)
    return false
  }
  checked += 1
  return true
}

// 1. Catalogue integrity
const expectedPrices = {
  'Structured Blazer': 189,
  'Tailored Wide-Leg Trousers': 119,
  'Double-Breasted Vest': 99,
  'Relaxed Tailored Shirt': 89,
  'Premium Cotton Tee': 39,
  'Cashmere Blend Sweater': 129,
  'Relaxed Linen Shirt': 79,
  'Straight-Leg Denim': 89,
  'Satin Evening Dress': 179,
  'Sculpted Black Gown': 229,
  'Evening Tailored Suit': 249,
  'Draped Occasion Top': 99,
  'Structured Leather Bag': 219,
  'Minimal Leather Belt': 69,
  'Sculpted Sunglasses': 89,
  'Leather Card Holder': 59,
}

// Approved visual product-to-hover mapping (verified against actual image contents)
const expectedHoverImages = {
  'structured-blazer': '/images/products/atelier/the-atelier-structured-blazer-hover.jpg',
  'tailored-wide-leg-trousers':
    '/images/products/atelier/the-atelier-tailored-wide-leg-trousers-hover.jpg',
  'double-breasted-vest': '/images/products/atelier/the-atelier-double-breasted-vest-hover.jpg',
  'relaxed-tailored-shirt':
    '/images/products/atelier/the-atelier-relaxed-tailored-shirt-hover.jpg',
  'premium-cotton-tee':
    '/images/products/everyday-form/everyday-form-premium-cotton-tee-hover.jpg',
  'cashmere-blend-sweater':
    '/images/products/everyday-form/everyday-form-cashmere-blend-sweater-hover.jpg',
  'relaxed-linen-shirt':
    '/images/products/everyday-form/everyday-form-relaxed-linen-shirt-hover.jpg',
  'straight-leg-denim':
    '/images/products/everyday-form/everyday-form-straight-leg-denim-hover.jpg',
  'satin-evening-dress': '/images/products/after-hours/after-hours-satin-evening-dress-hover.jpg',
  'sculpted-black-gown': '/images/products/after-hours/after-hours-sculpted-black-gown-hover.jpg',
  'evening-tailored-suit':
    '/images/products/after-hours/after-hours-evening-tailored-suit-hover.jpg',
  'draped-occasion-top':
    '/images/products/after-hours/after-hours-draped-occasion-top-hover.jpg',
  'structured-leather-bag': '/images/products/objects/objects-structured-leather-bag-hover.jpg',
  'minimal-leather-belt': '/images/products/objects/objects-minimal-leather-belt-hover.jpg',
  'sculpted-sunglasses': '/images/products/objects/objects-sculpted-sunglasses-hover.jpg',
  'leather-card-holder': '/images/products/objects/objects-leather-card-holder-hover.jpg',
}

if (products.length !== 16) failures.push(`Expected 16 products, found ${products.length}`)
if (collections.length !== 4) failures.push(`Expected 4 collections, found ${collections.length}`)
if (Object.keys(expectedHoverImages).length !== 16) {
  failures.push(`Expected 16 approved hover mappings, found ${Object.keys(expectedHoverImages).length}`)
}
if (new Set(Object.values(expectedHoverImages)).size !== 16) {
  failures.push('Approved hover image mapping contains duplicates')
}

for (const [name, price] of Object.entries(expectedPrices)) {
  const product = products.find((entry) => entry.name === name)
  if (!product) failures.push(`Missing approved product: ${name}`)
  else if (product.price !== price) failures.push(`Price mismatch for ${name}: ${product.price} !== ${price}`)
}
for (const slug of Object.keys(expectedHoverImages)) {
  if (!products.some((product) => product.slug === slug)) {
    failures.push(`Approved hover mapping references unknown product slug: ${slug}`)
  }
}

const primaryAndGalleryImages = new Set()
for (const product of products) {
  primaryAndGalleryImages.add(product.image)
  for (const image of product.gallery) primaryAndGalleryImages.add(image.src)
}

const ids = new Set()
const slugs = new Set()
const images = new Set()
const hoverImages = new Set()
for (const product of products) {
  if (ids.has(product.id)) failures.push(`Duplicate product id: ${product.id}`)
  if (slugs.has(product.slug)) failures.push(`Duplicate product slug: ${product.slug}`)
  ids.add(product.id)
  slugs.add(product.slug)
  if (!collections.some((collection) => collection.id === product.collectionId)) {
    failures.push(`Invalid collection for ${product.name}: ${product.collectionId}`)
  }
  if (images.has(product.image)) failures.push(`Duplicate product hero image: ${product.image}`)
  images.add(product.image)
  if (!product.hoverImage) {
    failures.push(`Missing explicit hover image on ${product.name}`)
  } else {
    if (hoverImages.has(product.hoverImage)) {
      failures.push(`Duplicate product hover image: ${product.hoverImage}`)
    }
    hoverImages.add(product.hoverImage)
    if (product.hoverImage === product.image) {
      failures.push(`Hover image duplicates primary image on ${product.name}`)
    }
    if (product.gallery.some((image) => image.src === product.hoverImage)) {
      failures.push(`Hover image duplicates a gallery image on ${product.name}`)
    }
    if (primaryAndGalleryImages.has(product.hoverImage)) {
      failures.push(`Hover image reused as a primary/gallery image: ${product.hoverImage}`)
    }
    if (expectedHoverImages[product.slug] !== product.hoverImage) {
      failures.push(
        `Hover image mapping mismatch on ${product.name}: ${product.hoverImage} !== ${expectedHoverImages[product.slug]}`,
      )
    }
    if (!product.hoverImage.startsWith('/images/')) {
      failures.push(`Unexpected hover image path on ${product.name}: ${product.hoverImage}`)
    } else {
      checkFile(product.hoverImage, `${product.name} hover image`)
      checkFile(product.hoverImage.replace('.jpg', '.webp'), `${product.name} hover WebP`)
    }
  }
  if (product.colors.length < 1 || product.colors.length > 3) {
    failures.push(`Invalid colour count for ${product.name}: ${product.colors.length}`)
  }
  for (const color of product.colors) {
    if (!colorOptions.some((entry) => entry.key === color.key)) {
      failures.push(`Unapproved colour ${color.key} on ${product.name}`)
    }
  }
  const accessories = product.collectionId === 'the-objects'
  if (accessories && (product.sizes.length !== 1 || product.sizes[0] !== 'One Size')) {
    failures.push(`${product.name} must use One Size only`)
  }
  if (!accessories && product.sizes.join(',') !== 'XS,S,M,L,XL') {
    failures.push(`${product.name} must use XS–XL`)
  }
  for (const relatedId of product.relatedProductIds) {
    if (!productById(relatedId) || relatedId === product.id) {
      failures.push(`Invalid related product "${relatedId}" on ${product.name}`)
    }
  }
  if (!product.shortDescription || !product.description || !product.details.length) {
    failures.push(`Incomplete copy for ${product.name}`)
  }

  for (const [index, image] of product.gallery.entries()) {
    if (!image.alt || image.alt.length < 8) failures.push(`Weak alt text on ${product.name} image ${index + 1}`)
    const rel = image.src
    if (!rel.startsWith('/images/')) {
      failures.push(`Unexpected image path on ${product.name}: ${rel}`)
      continue
    }
    checkFile(rel, `${product.name} gallery image ${index + 1}`)
    checkFile(rel.replace('.jpg', '.webp'), `${product.name} WebP derivative ${index + 1}`)
  }
}

// 1b. Hover assets on disk
const expectedHoverJpgs = Object.values(expectedHoverImages)
  .map((asset) => asset.replace('/images/products/', ''))
  .sort()
const expectedHoverWebps = expectedHoverJpgs
  .map((asset) => asset.replace(/\.jpg$/, '.webp'))
  .sort()
const productsImageDir = path.join(publicDir, 'images/products')
const discoveredHoverFiles = fs.existsSync(productsImageDir)
  ? fs
      .readdirSync(productsImageDir, { recursive: true })
      .map((file) => String(file).replace(/\\/g, '/'))
      .filter((file) => /-hover\.(jpg|webp)$/.test(file))
  : []
const actualHoverJpgs = discoveredHoverFiles.filter((file) => file.endsWith('.jpg')).sort()
const actualHoverWebps = discoveredHoverFiles.filter((file) => file.endsWith('.webp')).sort()

const compareHoverAssets = (label, actual, expected) => {
  if (actual.length !== expected.length) {
    failures.push(`Expected ${expected.length} hover ${label} files, found ${actual.length}`)
  }
  if (new Set(actual).size !== actual.length) {
    failures.push(`Duplicate hover ${label} paths discovered`)
  }
  const actualSet = new Set(actual)
  const expectedSet = new Set(expected)
  for (const file of actual) {
    if (!expectedSet.has(file)) failures.push(`Unexpected/obsolete hover asset: public/images/products/${file}`)
  }
  for (const file of expected) {
    if (!actualSet.has(file)) failures.push(`Missing hover asset: public/images/products/${file}`)
  }
}
compareHoverAssets('JPG', actualHoverJpgs, expectedHoverJpgs)
compareHoverAssets('WebP', actualHoverWebps, expectedHoverWebps)
if (actualHoverJpgs.length !== 16) failures.push(`Expected 16 hover JPG assets, found ${actualHoverJpgs.length}`)
if (actualHoverWebps.length !== 16) failures.push(`Expected 16 hover WebP assets, found ${actualHoverWebps.length}`)
if (new Set(actualHoverJpgs.map((file) => file.replace(/\.jpg$/, '.webp'))).size !== actualHoverWebps.length) {
  failures.push('Hover JPG/WebP asset pairs are inconsistent')
}
if (hoverImages.size !== 16) failures.push(`Expected 16 unique product hover references, found ${hoverImages.size}`)

// 2. Collections
for (const collection of collections) {
  if (collection.productIds.length !== 4) {
    failures.push(`${collection.name} should reference 4 products, found ${collection.productIds.length}`)
  }
  for (const id of collection.productIds) {
    if (!productById(id)) failures.push(`${collection.name} references unknown product ${id}`)
  }
  checkFile(collection.image, `${collection.name} cover`)
  checkFile(collection.image.replace('.jpg', '.webp'), `${collection.name} cover WebP`)
  checkFile(collection.editorialImage, `${collection.name} editorial`)
  checkFile(collection.editorialImage.replace('.jpg', '.webp'), `${collection.name} editorial WebP`)
}

// 3. Campaign references used in source
const heroImage = '/images/campaigns/hero/banner-homepage-campaign-ivory-tailoring.jpg'
checkFile(heroImage, 'Homepage hero')
checkFile(heroImage.replace('.jpg', '.webp'), 'Homepage hero WebP')

// 4. Logo verification
const logoPath = '/images/logo/elvaro-primary-gold-black.png'
const logoFound = checkFile(logoPath, 'Approved primary logo')

// 5. Archive manifest cross-check
const manifestPath = path.join(root, 'docs/assets/ASSET-MANIFEST.csv')
let manifestRows = 0
let manifestHoverRows = 0
if (fs.existsSync(manifestPath)) {
  const manifestLines = fs
    .readFileSync(manifestPath, 'utf8')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => /^images\//.test(line.trim()))
  manifestRows = manifestLines.length
  const manifestPaths = new Set()
  const manifestHoverPaths = new Set()
  for (const line of manifestLines) {
    const [relPath, width, height] = line.trim().split(',')
    if (!relPath) {
      failures.push('Empty manifest entry found')
      continue
    }
    if (!fs.existsSync(path.join(publicDir, relPath))) {
      failures.push(`Manifest entry missing from disk: public/${relPath}`)
    }
    if (manifestPaths.has(relPath)) failures.push(`Duplicate manifest entry: ${relPath}`)
    manifestPaths.add(relPath)
    if (relPath.includes('-hover.')) {
      manifestHoverPaths.add(relPath)
      if (width !== '1408' || height !== '1760') {
        failures.push(`Unexpected hover manifest dimensions for ${relPath}: ${width}x${height}`)
      }
    }
  }
  const expectedManifestHoverPaths = new Set(
    Object.values(expectedHoverImages).flatMap((asset) => {
      const relPath = asset.replace(/^\//, '')
      return [relPath, relPath.replace(/\.jpg$/, '.webp')]
    }),
  )
  manifestHoverRows = manifestHoverPaths.size
  for (const expected of expectedManifestHoverPaths) {
    if (!manifestHoverPaths.has(expected)) failures.push(`Missing hover manifest entry: ${expected}`)
  }
  for (const actual of manifestHoverPaths) {
    if (!expectedManifestHoverPaths.has(actual)) {
      failures.push(`Unexpected/obsolete hover manifest entry: ${actual}`)
    }
  }
  if (manifestHoverRows !== 32) {
    failures.push(`Expected 32 hover manifest entries, found ${manifestHoverRows}`)
  }
} else {
  warnings.push('ASSET-MANIFEST.csv not copied into docs/assets.')
}

const jpgCount = fs.existsSync(path.join(publicDir, 'images'))
  ? fs
      .readdirSync(path.join(publicDir, 'images'), { recursive: true })
      .filter((file) => file.endsWith('.jpg')).length
  : 0
const webpCount = fs.existsSync(path.join(publicDir, 'images'))
  ? fs
      .readdirSync(path.join(publicDir, 'images'), { recursive: true })
      .filter((file) => file.endsWith('.webp')).length
  : 0

console.log('ÉLVARO asset verification')
console.log(`- Products: ${products.length}`)
console.log(`- Collections: ${collections.length}`)
console.log(`- Product hero images unique: ${images.size}`)
console.log(`- Product hover images unique: ${hoverImages.size}`)
console.log(`- Hover JPG assets on disk: ${actualHoverJpgs.length}`)
console.log(`- Hover WebP assets on disk: ${actualHoverWebps.length}`)
console.log(`- JPG images: ${jpgCount}`)
console.log(`- WebP derivatives: ${webpCount}`)
console.log(`- Manifest image rows: ${manifestRows}`)
console.log(`- Manifest hover rows: ${manifestHoverRows}`)
console.log(`- Files checked present: ${checked}`)
console.log(`- Approved logo: ${logoFound ? 'FOUND' : 'MISSING'}`)

if (warnings.length) {
  console.log('\nWarnings / reported asset issues:')
  warnings.forEach((warning) => console.log(`  ! ${warning}`))
}

if (failures.length) {
  console.error('\nFailures:')
  failures.forEach((failure) => console.error(`  x ${failure}`))
  process.exitCode = 1
} else {
  console.log('\nAll catalogue, product image and mapping checks passed.')
}

