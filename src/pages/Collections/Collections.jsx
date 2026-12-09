import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'
import { collections } from '../../data/collections.js'
import { products } from '../../data/products.js'

export default function Collections() {
  return (
    <div className="collections-page">
      <SEO
        title="Collections"
        description="Explore the four ÉLVARO collections: The Atelier, Everyday Form, After Hours and The Objects. Tailoring, elevated essentials, eveningwear and considered accessories."
      />
      <div className="container-wide">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} />
        <header className="page-header page-header--collections">
          <p className="eyebrow">FOUR STUDIES IN FORM</p>
          <h1>THE COLLECTIONS</h1>
          <p className="page-header__copy">
            Each collection begins with a single idea — structure, ease, occasion or object — and
            removes everything that does not serve it. Explore the four chapters of the ÉLVARO
            wardrobe.
          </p>
        </header>
      </div>

      <div className="collection-features">
        {collections.map((collection, index) => {
          const count = products.filter((product) => product.collectionId === collection.id).length
          return (
            <section
              key={collection.id}
              className={`collection-feature ${index % 2 === 1 ? 'collection-feature--reversed' : ''}`.trim()}
              aria-labelledby={`collection-feature-${collection.id}`}
            >
              <div className="collection-feature__media">
                <picture>
                  <source srcSet={collection.image.replace('.jpg', '.webp')} type="image/webp" />
                  <img
                    src={collection.image}
                    alt={collection.imageAlt}
                    width="895"
                    height="1120"
                    loading={index < 2 ? 'eager' : 'lazy'}
                    style={{ objectPosition: collection.position }}
                  />
                </picture>
                <span className="collection-feature__number">{collection.number}</span>
              </div>
              <div className="collection-feature__content">
                <p className="eyebrow">{collection.eyebrow}</p>
                <h2 id={`collection-feature-${collection.id}`}>{collection.name}</h2>
                <p className="collection-feature__description">{collection.description}</p>
                <p>{collection.longDescription.split('\n\n')[0]}</p>
                <p className="collection-feature__count">{count} pieces</p>
                <Link className="button button--dark" to={`/collections/${collection.slug}`}>
                  Explore the collection
                  <ArrowRightIcon />
                </Link>
              </div>
            </section>
          )
        })}
      </div>

      <section className="collections-outro">
        <div className="container collections-outro__inner">
          <p className="eyebrow eyebrow--gold">THE COMPLETE WARDROBE</p>
          <h2 className="display-heading">SIXTEEN PIECES. ONE POINT OF VIEW.</h2>
          <p>
            See the full catalogue together, or begin with the collection that speaks to the way you
            dress now.
          </p>
          <Link className="button button--ivory" to="/shop">
            Shop all pieces
            <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </div>
  )
}
