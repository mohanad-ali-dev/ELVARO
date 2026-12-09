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

if (products.length !== 16) failures.push(`Expected 16 products, found ${products.length}`)
if (collections.length !== 4) failures.push(`Expected 4 collections, found ${collections.length}`)

for (const [name, price] of Object.entries(expectedPrices)) {
  const product = products.find((entry) => entry.name === name)
  if (!product) failures.push(`Missing approved product: ${name}`)
  else if (product.price !== price) failures.push(`Price mismatch for ${name}: ${product.price} !== ${price}`)
}

const ids = new Set()
const slugs = new Set()
const images = new Set()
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
const heroImage = '/images/campaigns/hero/banner-homepage-tailored-portrait.jpg'
checkFile(heroImage, 'Homepage hero')
checkFile(heroImage.replace('.jpg', '.webp'), 'Homepage hero WebP')

// 4. Logo verification
const logoPath = '/images/logo/elvaro-primary-gold-black.png'
const logoFound = checkFile(logoPath, 'Approved primary logo', false)
if (!logoFound) {
  warnings.push(
    'APPROVED LOGO ABSENT: the supplied archive contains only images/logo/.gitkeep. The interface uses a typographic wordmark fallback and an interim letter-based favicon. No PNG/SVG logo has been fabricated or renamed.',
  )
}

// 5. Archive manifest cross-check
const manifestPath = path.join(root, 'docs/assets/ASSET-MANIFEST.csv')
let manifestRows = 0
if (fs.existsSync(manifestPath)) {
  manifestRows = fs
    .readFileSync(manifestPath, 'utf8')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((line) => /^images\//.test(line.trim())).length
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
console.log(`- JPG originals: ${jpgCount}`)
console.log(`- WebP derivatives: ${webpCount}`)
console.log(`- Manifest image rows: ${manifestRows}`)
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
  if (!logoFound) console.log('One asset issue remains: the approved primary logo was not supplied in the archive.')
}

