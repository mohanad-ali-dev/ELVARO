import React from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { createServer } from 'vite'
import { products } from '../src/data/products.js'
import { collections } from '../src/data/collections.js'

const server = await createServer({
  root: process.cwd(),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

let failures = 0
let checked = 0

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const { StoreProvider } = await server.ssrLoadModule('/src/context/StoreContext.jsx')

  const routes = [
    ['/', 'ELEVATE'],
    ['/shop', 'THE SHOP'],
    ['/collections', 'THE COLLECTIONS'],
    ['/cart', 'SHOPPING BAG'],
    ['/wishlist', 'WISHLIST'],
    ['/about', 'A QUIETER'],
    ['/contact', 'CONTACT'],
    ['/faq', 'FREQUENTLY ASKED'],
    ['/shipping-policy', 'Shipping Policy'],
    ['/returns-policy', 'Returns &amp; Exchanges Policy'],
    ['/privacy-policy', 'Privacy Policy'],
    ['/terms', 'Terms &amp; Conditions'],
    ['/this-route-does-not-exist', 'Page not found'],
    ...collections.map((collection) => [
      `/collections/${collection.slug}`,
      collection.name,
    ]),
    ...products.map((product) => [`/product/${product.slug}`, product.name]),
  ]

  for (const [route, expected] of routes) {
    try {
      const html = renderToString(
        React.createElement(
          MemoryRouter,
          { initialEntries: [route] },
          React.createElement(StoreProvider, null, React.createElement(App)),
        ),
      )
      if (!html.includes(expected)) {
        throw new Error(`Rendered output did not contain "${expected}"`)
      }
      if (html.length < 1200) {
        throw new Error(`Rendered output unexpectedly short (${html.length} chars)`)
      }
      checked += 1
      console.log(`PASS ${route}`)
    } catch (error) {
      failures += 1
      console.error(`FAIL ${route}: ${error.message}`)
    }
  }
} finally {
  await server.close()
}

console.log(`\nSSR render check: ${checked} routes passed, ${failures} failed`)
if (failures) process.exitCode = 1
