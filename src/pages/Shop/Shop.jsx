import { useEffect, useId, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import Modal from '../../components/common/Modal.jsx'
import { CloseIcon, FilterIcon } from '../../components/common/Icons.jsx'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import EmptyState from '../../components/common/EmptyState.jsx'
import { products } from '../../data/products.js'
import { collections } from '../../data/collections.js'
import {
  availableColors,
  availableCollections,
  parseFilterParams,
  PRICE_RANGES,
  selectProducts,
  SIZE_OPTIONS,
  SORT_OPTIONS,
} from '../../utils/catalog.js'

const FILTER_KEYS = ['q', 'collection', 'price', 'color', 'size', 'sort']

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => parseFilterParams(searchParams), [searchParams])
  const results = useMemo(() => selectProducts(products, filters), [filters])
  const [searchInput, setSearchInput] = useState(filters.query)
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setSearchInput(filters.query)
  }, [filters.query])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (Array.isArray(value)) {
      if (value.length) next.set(key, value.join(','))
      else next.delete(key)
    } else if (value === '' || value == null || (key === 'sort' && value === 'featured')) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const toggleValue = (key, value) => {
    const current = Array.isArray(filters[`${key}s`])
      ? filters[`${key}s`]
      : key === 'collection'
        ? filters.collections
        : key === 'price'
          ? filters.prices
          : key === 'color'
            ? filters.colors
            : filters.sizes
    const next = current.includes(value)
      ? current.filter((entry) => entry !== value)
      : [...current, value]
    updateParam(key, next)
  }

  const clearAll = () => {
    setSearchInput('')
    setSearchParams({}, { replace: true })
  }

  const submitSearch = (event) => {
    event.preventDefault()
    updateParam('q', searchInput.trim())
  }

  const activeChips = []
  if (filters.query) {
    activeChips.push({ key: 'q', value: filters.query, label: `“${filters.query}”`, param: '' })
  }
  filters.collections.forEach((slug) => {
    const collection = collections.find((entry) => entry.slug === slug)
    if (collection) activeChips.push({ key: 'collection', value: slug, label: collection.name })
  })
  filters.prices.forEach((price) => {
    const range = PRICE_RANGES.find((entry) => entry.key === price)
    if (range) activeChips.push({ key: 'price', value: price, label: range.label })
  })
  filters.colors.forEach((colorKey) => {
    const color = availableColors.find((entry) => entry.key === colorKey)
    if (color) activeChips.push({ key: 'color', value: colorKey, label: color.name })
  })
  filters.sizes.forEach((size) => {
    activeChips.push({ key: 'size', value: size, label: size })
  })

  const activeFilterCount =
    filters.collections.length +
    filters.prices.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.query ? 1 : 0)

  const removeChip = (chip) => {
    if (chip.key === 'q') {
      setSearchInput('')
      updateParam('q', '')
      return
    }
    const paramKey = `${chip.key}s`
    const current = filters[paramKey]
    updateParam(chip.key, current.filter((entry) => entry !== chip.value))
  }

  return (
    <div className="shop-page">
      <SEO
        title="Shop"
        description="Browse all sixteen ÉLVARO pieces across The Atelier, Everyday Form, After Hours and The Objects. Search, filter by collection, price, colour and size, and sort the collection."
      />
      <div className="container-wide">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />
        <header className="page-header page-header--shop">
          <p className="eyebrow">THE COMPLETE COLLECTION</p>
          <h1>THE SHOP</h1>
          <p className="page-header__copy">
            Tailoring, elevated essentials, evening pieces and considered objects. Sixteen pieces,
            designed to be worn together and lived in.
          </p>
        </header>

        <div className="shop-layout">
          <aside className="shop-filters" aria-label="Product filters">
            <div className="shop-filters__head">
              <h2>FILTER</h2>
              {activeFilterCount ? (
                <button type="button" className="text-button" onClick={clearAll}>
                  Clear all ({activeFilterCount})
                </button>
              ) : null}
            </div>
            <FilterPanel
              filters={filters}
              onToggle={toggleValue}
              onClear={clearAll}
              activeCount={activeFilterCount}
            />
          </aside>

          <div className="shop-results">
            <div className="shop-toolbar">
              <form className="shop-search" role="search" onSubmit={submitSearch}>
                <label htmlFor="shop-search-input" className="visually-hidden">
                  Search products by name or description
                </label>
                <input
                  id="shop-search-input"
                  type="search"
                  value={searchInput}
                  placeholder="Search the collection"
                  onChange={(event) => setSearchInput(event.target.value)}
                />
                <button className="button button--dark" type="submit">
                  Search
                </button>
              </form>
              <div className="shop-toolbar__actions">
                <button
                  type="button"
                  className="button button--outline shop-toolbar__filter"
                  onClick={() => setFiltersOpen(true)}
                  aria-haspopup="dialog"
                >
                  <FilterIcon />
                  Filters{activeFilterCount ? ` (${activeFilterCount})` : ''}
                </button>
                <div className="shop-sort">
                  <label htmlFor="shop-sort">Sort</label>
                  <select
                    id="shop-sort"
                    value={filters.sort}
                    onChange={(event) => updateParam('sort', event.target.value)}
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="shop-results__meta">
              <p aria-live="polite">
                <strong>{results.length}</strong> {results.length === 1 ? 'piece' : 'pieces'}
                {filters.query ? ` for “${filters.query}”` : ''}
              </p>
              <p className="shop-results__demo">Demonstration catalogue · USD</p>
            </div>

            {activeChips.length ? (
              <div className="filter-chips" aria-label="Active filters">
                {activeChips.map((chip) => (
                  <button
                    key={`${chip.key}-${chip.value}`}
                    type="button"
                    className="filter-chip"
                    onClick={() => removeChip(chip)}
                    aria-label={`Remove filter ${chip.label}`}
                  >
                    {chip.label}
                    <CloseIcon size={13} />
                  </button>
                ))}
                <button type="button" className="filter-chips__clear" onClick={clearAll}>
                  Clear all
                </button>
              </div>
            ) : null}

            {results.length ? (
              <ProductGrid products={results} priorityFirst className="product-grid--shop" />
            ) : (
              <EmptyState
                eyebrow="NO MATCHES"
                title="Nothing fits those filters."
                copy="Try removing a filter or searching for a different piece. The complete collection is always a click away."
              >
                <div className="empty-state__actions">
                  <button type="button" className="button button--dark" onClick={clearAll}>
                    Clear all filters
                  </button>
                  <Link className="button button--ghost" to="/collections">
                    Browse collections
                  </Link>
                </div>
              </EmptyState>
            )}
          </div>
        </div>
      </div>

      <Modal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        labelledBy="mobile-filter-title"
        className="filters-modal"
      >
        <div className="filters-modal__head">
          <p className="eyebrow">REFINE</p>
          <h2 id="mobile-filter-title">Filters</h2>
        </div>
        <FilterPanel
          filters={filters}
          onToggle={toggleValue}
          onClear={clearAll}
          activeCount={activeFilterCount}
        />
        <div className="filters-modal__foot">
          <button type="button" className="button button--dark button--full" onClick={() => setFiltersOpen(false)}>
            Show {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </button>
          {activeFilterCount ? (
            <button type="button" className="text-button" onClick={clearAll}>
              Clear all filters
            </button>
          ) : null}
        </div>
      </Modal>
    </div>
  )
}

function FilterPanel({ filters, onToggle, onClear, activeCount }) {
  const id = useId()
  return (
    <div className="filter-panel">
      <fieldset className="filter-group">
        <legend>Collection</legend>
        {availableCollections.map((collection) => (
          <label key={collection.slug} className="filter-check" htmlFor={`${id}-collection-${collection.slug}`}>
            <input
              id={`${id}-collection-${collection.slug}`}
              type="checkbox"
              checked={filters.collections.includes(collection.slug)}
              onChange={() => onToggle('collection', collection.slug)}
            />
            <span>{collection.name}</span>
            <em>{collection.count}</em>
          </label>
        ))}
      </fieldset>

      <fieldset className="filter-group">
        <legend>Price</legend>
        {PRICE_RANGES.map((range) => (
          <label key={range.key} className="filter-check" htmlFor={`${id}-price-${range.key}`}>
            <input
              id={`${id}-price-${range.key}`}
              type="checkbox"
              checked={filters.prices.includes(range.key)}
              onChange={() => onToggle('price', range.key)}
            />
            <span>{range.label}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="filter-group">
        <legend>Colour</legend>
        <div className="filter-swatches">
          {availableColors.map((color) => (
            <label key={color.key} className="filter-swatch" htmlFor={`${id}-color-${color.key}`}>
              <input
                id={`${id}-color-${color.key}`}
                type="checkbox"
                checked={filters.colors.includes(color.key)}
                onChange={() => onToggle('color', color.key)}
              />
              <span className="filter-swatch__dot" style={{ backgroundColor: color.hex }} />
              <span>{color.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="filter-group">
        <legend>Size</legend>
        <div className="filter-sizes">
          {SIZE_OPTIONS.map((size) => (
            <label key={size} className={`filter-size ${filters.sizes.includes(size) ? 'is-active' : ''}`.trim()}>
              <input
                type="checkbox"
                checked={filters.sizes.includes(size)}
                onChange={() => onToggle('size', size)}
              />
              <span>{size}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="button" className="button button--outline button--full filter-panel__clear" onClick={onClear}>
        Clear filters{activeCount ? ` (${activeCount})` : ''}
      </button>
    </div>
  )
}
