import { assetUrl } from '../../utils/assets.js'
import { useEffect } from 'react'

const setMeta = (selector, attribute, value) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    if (attribute === 'property') element.setAttribute('property', selector.replace(/^meta\[property="|"\]$/g, ''))
    else element.setAttribute('name', selector.replace(/^meta\[name="|"\]$/g, ''))
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

export default function SEO({ title, description, image = '/images/campaigns/hero/banner-homepage-tailored-portrait.jpg' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ÉLVARO` : 'ÉLVARO — ELEVATE YOUR EVERYDAY.'
    document.title = fullTitle
    setMeta('meta[name="description"]', 'name', description)
    setMeta('meta[property="og:title"]', 'property', fullTitle)
    setMeta('meta[property="og:description"]', 'property', description)
    setMeta('meta[property="og:image"]', 'property', assetUrl(image))
    setMeta('meta[property="og:type"]', 'property', 'website')
    setMeta('meta[name="twitter:card"]', 'name', 'summary_large_image')
  }, [title, description, image])

  return null
}
