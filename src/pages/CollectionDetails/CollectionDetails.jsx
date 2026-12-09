import { Link, useParams } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import { collectionBySlug, collections } from '../../data/collections.js'
import { productById } from '../../data/products.js'
import NotFound from '../NotFound/NotFound.jsx'
import { formatPrice } from '../../data/site.js'

export default function CollectionDetails() {
  const { slug } = useParams()
  const collection = collectionBySlug(slug)

  if (!collection) {
    return (
      <NotFound
        title="Collection not found."
        copy="This collection does not exist in the ÉLVARO catalogue. Browse the four current collections instead."
      />
    )
  }

  const pieces = collection.productIds.map(productById).filter(Boolean)
  const currentIndex = collections.findIndex((entry) => entry.id === collection.id)
  const next = collections[(currentIndex + 1) % collections.length]
  const fromPrice = Math.min(...pieces.map((product) => product.price))

  return (
    <div className="collection-page">
      <SEO title={collection.name} description={collection.description} image={collection.image} />
      <div className="container-wide">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Collections', to: '/collections' },
            { label: collection.name },
          ]}
        />
      </div>

      <header className="collection-hero">
        <div className="collection-hero__media">
          <picture>
            <source srcSet={collection.image.replace('.jpg', '.webp')} type="image/webp" />
            <img
              src={collection.image}
              alt={collection.imageAlt}
              width="895"
              height="1120"
              fetchPriority="high"
              style={{ objectPosition: collection.position }}
            />
          </picture>
        </div>
        <div className="collection-hero__content">
          <p className="eyebrow">
            COLLECTION {collection.number} — {collection.eyebrow}
          </p>
          <h1>{collection.name}</h1>
          <p className="collection-hero__description">{collection.description}</p>
          <div className="collection-hero__meta">
            <span>{pieces.length} pieces</span>
            <span>From {formatPrice(fromPrice)}</span>
          </div>
          <a className="button button--dark" href="#collection-pieces">
            Shop the collection
            <ArrowRightIcon />
          </a>
        </div>
      </header>

      <section className="section collection-intro" aria-labelledby="collection-intro-title">
        <div className="container collection-intro__grid">
          <div>
            <p className="eyebrow">ABOUT THE COLLECTION</p>
            <h2 id="collection-intro-title" className="display-heading">
              {collection.eyebrow}
            </h2>
          </div>
          <div className="collection-intro__copy">
            {collection.longDescription.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--products section--stone" id="collection-pieces" aria-labelledby="collection-pieces-title">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE PIECES</p>
              <h2 id="collection-pieces-title">{collection.name}</h2>
            </div>
            <Link className="text-link" to="/shop">
              Shop all pieces
              <ArrowRightIcon size={16} />
            </Link>
          </div>
          <ProductGrid products={pieces} priorityFirst />
        </div>
      </section>

      <section className="collection-editorial" aria-label={`${collection.name} editorial`}>
        <div className="collection-editorial__media">
          <picture>
            <source srcSet={collection.editorialImage.replace('.jpg', '.webp')} type="image/webp" />
            <img
              src={collection.editorialImage}
              alt={collection.editorialAlt}
              width="895"
              height="1120"
              loading="lazy"
            />
          </picture>
        </div>
        <div className="collection-editorial__content">
          <p className="eyebrow">IN THE COLLECTION</p>
          <blockquote>
            “{collection.description}”
          </blockquote>
          <p>
            Designed to be worn together or broken apart. The collection is a complete thought, not
            a single statement.
          </p>
        </div>
      </section>

      <nav className="collection-next" aria-label="Next collection">
        <div className="container-wide collection-next__inner">
          <span className="eyebrow">NEXT COLLECTION</span>
          <Link to={`/collections/${next.slug}`}>
            <span>{next.name}</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </nav>
    </div>
  )
}
