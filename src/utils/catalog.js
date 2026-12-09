import { products } from '../data/products.js'
import { collections } from '../data/collections.js'

export const PRICE_RANGES = [
  { key: 'under-75', label: 'Under $75', min: 0, max: 74.99 },
  { key: '75-125', label: '$75 – $125', min: 75, max: 125 },
  { key: '125-200', label: '$125 – $200', min: 125.01, max: 200 },
  { key: 'over-200', label: 'Over $200', min: 200.01, max: Infinity },
]

export const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'newest', label: 'Newest' },
]

export const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'One Size']

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const collectionName = (collectionId) =>
  collections.find((collection) => collection.id === collectionId)?.name ?? ''

export function productSearchText(product) {
  return normalize(
    [
      product.name,
      product.shortDescription,
      product.description,
      product.category,
      collectionName(product.collectionId),
    ].join(' '),
  )
}

const matchesPrice = (price, selectedRanges) => {
  if (!selectedRanges.length) return true
  return selectedRanges.some((key) => {
    const range = PRICE_RANGES.find((entry) => entry.key === key)
    if (!range) return false
    return price >= range.min && price <= range.max
  })
}

export function filterProducts(catalog, filters = {}) {
  const query = normalize(filters.query)
  const tokens = query ? query.split(' ') : []
  const selectedCollections = filters.collections ?? []
  const selectedPrices = filters.prices ?? []
  const selectedColors = filters.colors ?? []
  const selectedSizes = filters.sizes ?? []

  const collectionIds = selectedCollections
    .map((slug) => collections.find((collection) => collection.slug === slug)?.id)
    .filter(Boolean)

  return catalog.filter((product) => {
    if (tokens.length) {
      const haystack = productSearchText(product)
      if (!tokens.every((token) => haystack.includes(token))) return false
    }
    if (collectionIds.length && !collectionIds.includes(product.collectionId)) return false
    if (!matchesPrice(product.price, selectedPrices)) return false
    if (selectedColors.length && !product.colors.some((color) => selectedColors.includes(color.key))) {
      return false
    }
    if (selectedSizes.length && !product.sizes.some((size) => selectedSizes.includes(size))) {
      return false
    }
    return true
  })
}

export function sortProducts(list, sort = 'featured') {
  const next = [...list]
  switch (sort) {
    case 'price-asc':
      return next.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name))
    case 'price-desc':
      return next.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name))
    case 'newest':
      return next.sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || a.order - b.order,
      )
    case 'featured':
    default:
      return next.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order,
      )
  }
}

export function selectProducts(catalog, filters = {}) {
  return sortProducts(filterProducts(catalog, filters), filters.sort)
}

export const availableColors = (() => {
  const map = new Map()
  products.forEach((product) => {
    product.colors.forEach((color) => {
      if (!map.has(color.key)) {
        map.set(color.key, { ...color, count: 0 })
      }
      map.get(color.key).count += 1
    })
  })
  return Array.from(map.values())
})()

export const availableCollections = collections.map((collection) => ({
  slug: collection.slug,
  name: collection.name,
  count: products.filter((product) => product.collectionId === collection.id).length,
}))

export const parseFilterParams = (params) => ({
  query: params.get('q') ?? '',
  collections: (params.get('collection') ?? '').split(',').filter(Boolean),
  prices: (params.get('price') ?? '').split(',').filter(Boolean),
  colors: (params.get('color') ?? '').split(',').filter(Boolean),
  sizes: (params.get('size') ?? '').split(',').filter(Boolean),
  sort: SORT_OPTIONS.some((option) => option.key === params.get('sort'))
    ? params.get('sort')
    : 'featured',
})
