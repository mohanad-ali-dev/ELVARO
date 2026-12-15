import test from 'node:test'
import assert from 'node:assert/strict'
import { products, productById, colorOptions } from '../src/data/products.js'
import { collections } from '../src/data/collections.js'
import {
  filterProducts,
  selectProducts,
  sortProducts,
  parseFilterParams,
} from '../src/utils/catalog.js'

const names = (list) => list.map((product) => product.name)

test('catalogue has exactly 16 products and four collections', () => {
  assert.equal(products.length, 16)
  assert.equal(collections.length, 4)
  for (const collection of collections) {
    assert.equal(collection.productIds.length, 4)
    assert.equal(
      products.filter((product) => product.collectionId === collection.id).length,
      4,
    )
  }
})

test('all approved prices are exact', () => {
  const expected = {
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
  for (const [name, price] of Object.entries(expected)) {
    assert.equal(products.find((product) => product.name === name)?.price, price, name)
  }
})

test('clothing and accessories use approved size systems', () => {
  for (const product of products) {
    if (product.collectionId === 'the-objects') {
      assert.deepEqual(product.sizes, ['One Size'], product.name)
    } else {
      assert.deepEqual(product.sizes, ['XS', 'S', 'M', 'L', 'XL'], product.name)
    }
  }
})

test('colour variants are approved, limited and accurate to the palette', () => {
  for (const product of products) {
    assert.ok(product.colors.length >= 1 && product.colors.length <= 3)
    for (const color of product.colors) {
      assert.ok(colorOptions.some((entry) => entry.key === color.key), product.name)
      assert.match(color.hex, /^#[0-9A-F]{6}$/i)
    }
  }
})

test('search matches names and descriptions', () => {
  const blazerMatches = filterProducts(products, { query: 'blazer' })
  assert.equal(blazerMatches.length, 4)
  assert.equal(blazerMatches[0].name, 'Structured Blazer')
  assert.equal(filterProducts(products, { query: 'cashmere' }).length, 1)
  assert.equal(filterProducts(products, { query: 'leather' }).length, 3)
  assert.equal(filterProducts(products, { query: 'evening' }).length, 4)
  assert.equal(filterProducts(products, { query: 'not-a-product' }).length, 0)
})

test('collection, price, colour and size filters work independently', () => {
  assert.equal(filterProducts(products, { collections: ['after-hours'] }).length, 4)
  assert.equal(filterProducts(products, { collections: ['everyday-form'] }).length, 4)
  assert.equal(filterProducts(products, { prices: ['under-75'] }).length, 3)
  assert.equal(filterProducts(products, { prices: ['75-125'] }).length, 7)
  assert.equal(filterProducts(products, { prices: ['125-200'] }).length, 3)
  assert.equal(filterProducts(products, { prices: ['over-200'] }).length, 3)
  assert.equal(filterProducts(products, { colors: ['obsidian'] }).length, 9)
  assert.equal(filterProducts(products, { colors: ['espresso'] }).length, 3)
  assert.equal(filterProducts(products, { sizes: ['One Size'] }).length, 4)
  assert.equal(filterProducts(products, { sizes: ['XS'] }).length, 12)
})

test('filters combine with AND semantics and respect variants', () => {
  const combined = filterProducts(products, {
    collections: ['everyday-form'],
    colors: ['indigo'],
  })
  assert.deepEqual(names(combined), ['Straight-Leg Denim'])

  const none = filterProducts(products, {
    collections: ['after-hours'],
    sizes: ['One Size'],
  })
  assert.equal(none.length, 0)

  const layered = filterProducts(products, {
    query: 'shirt',
    prices: ['75-125'],
    sizes: ['M'],
    colors: ['natural'],
  })
  assert.deepEqual(names(layered), ['Relaxed Linen Shirt'])
})

test('sorting produces correct price, newest and featured orders', () => {
  const asc = sortProducts(products, 'price-asc')
  assert.equal(asc[0].price, 39)
  assert.equal(asc.at(-1).price, 249)

  const desc = sortProducts(products, 'price-desc')
  assert.equal(desc[0].price, 249)
  assert.equal(desc.at(-1).price, 39)

  const newest = sortProducts(products, 'newest')
  assert.deepEqual(
    newest.slice(0, 4).map((product) => product.id),
    ['p01', 'p06', 'p07', 'p09'],
  )
  assert.equal(newest.filter((product) => product.isNew).length, 8)

  const featured = sortProducts(products, 'featured')
  assert.ok(featured[0].featured)
  assert.equal(featured.filter((product) => product.featured).length, 8)
})

test('clear filters returns the complete catalogue', () => {
  const empty = { query: '', collections: [], prices: [], colors: [], sizes: [], sort: 'featured' }
  assert.equal(filterProducts(products, empty).length, 16)
  assert.equal(selectProducts(products, empty).length, 16)
})

test('filter URL parameters parse safely', () => {
  const params = new URLSearchParams(
    'q=satin&collection=after-hours&price=125-200&color=champagne&size=M&sort=price-desc',
  )
  const parsed = parseFilterParams(params)
  assert.equal(parsed.query, 'satin')
  assert.deepEqual(parsed.collections, ['after-hours'])
  assert.deepEqual(parsed.prices, ['125-200'])
  assert.deepEqual(parsed.colors, ['champagne'])
  assert.deepEqual(parsed.sizes, ['M'])
  assert.equal(parsed.sort, 'price-desc')

  const invalid = parseFilterParams(new URLSearchParams('sort=nonsense'))
  assert.equal(invalid.sort, 'featured')
})

test('related products are valid and never self-referential', () => {
  for (const product of products) {
    assert.equal(product.relatedProductIds.length, 3)
    for (const id of product.relatedProductIds) {
      assert.ok(productById(id), `${product.name} -> ${id}`)
      assert.notEqual(id, product.id)
    }
  }
})

test('every product has an explicit hover image independent of its gallery', () => {
  const expected = {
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
  assert.equal(Object.keys(expected).length, 16)
  for (const product of products) {
    assert.equal(product.hoverImage, expected[product.slug], product.name)
    assert.notEqual(product.hoverImage, product.image, product.name)
    assert.ok(
      !product.gallery.some((image) => image.src === product.hoverImage),
      `${product.name} hover image must not come from gallery`,
    )
  }
  assert.equal(new Set(products.map((product) => product.hoverImage)).size, 16)
})

test('all product copy and specifications are populated', () => {
  for (const product of products) {
    assert.ok(product.shortDescription.length > 20)
    assert.ok(product.description.length > 100)
    assert.ok(product.details.length >= 4)
    assert.ok(product.composition)
    assert.ok(product.care)
    assert.ok(product.gallery.length === 3)
    assert.ok(product.imageAlt.length > 15)
  }
})
