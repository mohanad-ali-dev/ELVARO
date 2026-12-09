import { Link } from 'react-router-dom'

export default function CollectionCard({ collection, variant = 'default' }) {
  return (
    <article className={`collection-card collection-card--${variant}`}>
      <Link to={`/collections/${collection.slug}`} className="collection-card__link">
        <div className="collection-card__media">
          <picture>
            <source srcSet={collection.image.replace('.jpg', '.webp')} type="image/webp" />
            <img
              src={collection.image}
              alt={collection.imageAlt}
              width="895"
              height="1120"
              loading="lazy"
              style={{ objectPosition: collection.position }}
            />
          </picture>
          <span className="collection-card__number">{collection.number}</span>
        </div>
        <div className="collection-card__body">
          <h3>{collection.name}</h3>
          <p>{collection.description}</p>
          <span className="text-link">Explore the collection</span>
        </div>
      </Link>
    </article>
  )
}
