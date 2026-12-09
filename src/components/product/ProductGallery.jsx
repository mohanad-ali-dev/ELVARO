import { useEffect, useState } from 'react'

export default function ProductGallery({ product }) {
  const [active, setActive] = useState(0)
  const image = product.gallery[active] ?? product.gallery[0]

  useEffect(() => {
    setActive(0)
  }, [product.id])

  return (
    <div className="product-gallery">
      <div className="product-gallery__thumbs" role="group" aria-label={`${product.name} images`}>
        {product.gallery.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={`product-gallery__thumb ${index === active ? 'is-active' : ''}`.trim()}
            onClick={() => setActive(index)}
            aria-label={`Show image ${index + 1} of ${product.gallery.length}`}
            aria-pressed={index === active}
          >
            <picture>
              <source srcSet={item.src.replace('.jpg', '.webp')} type="image/webp" />
              <img src={item.src} alt="" width="90" height="113" loading="lazy" />
            </picture>
          </button>
        ))}
      </div>
      <div className="product-gallery__main">
        <picture key={image.src}>
          <source srcSet={image.src.replace('.jpg', '.webp')} type="image/webp" />
          <img
            src={image.src}
            alt={image.alt}
            width="895"
            height="1120"
            fetchPriority="high"
          />
        </picture>
        <span className="product-gallery__counter" aria-live="polite">
          {active + 1} / {product.gallery.length}
        </span>
      </div>
    </div>
  )
}
