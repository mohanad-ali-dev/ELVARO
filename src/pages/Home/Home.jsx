import { Link } from 'react-router-dom'
import { assetUrl } from '../../utils/assets.js'
import SEO from '../../components/common/SEO.jsx'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'
import CollectionCard from '../../components/collection/CollectionCard.jsx'
import ProductGrid from '../../components/product/ProductGrid.jsx'
import NewsletterSection from '../../components/layout/NewsletterSection.jsx'
import { collections } from '../../data/collections.js'
import { bestSellerIds, newArrivalIds, productById } from '../../data/products.js'

const newArrivals = newArrivalIds.map(productById).filter(Boolean)
const bestSellers = bestSellerIds.map(productById).filter(Boolean)

export default function Home() {
  return (
    <div className="home">
      <SEO
        title="Elevate Your Everyday"
        description="ÉLVARO is a premium contemporary fashion house shaped by quiet luxury, editorial imagery and modern minimalism. Explore tailoring, elevated essentials, evening pieces and considered objects."
      />

      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__media">
          <picture>
            <source
              srcSet={assetUrl(
                '/images/campaigns/hero/banner-homepage-campaign-ivory-tailoring.webp',
              )}
              type="image/webp"
            />
            <img
              src={assetUrl('/images/campaigns/hero/banner-homepage-campaign-ivory-tailoring.jpg')}
              alt="A model in ivory tailoring with a black leather bag on sunlit stone steps"
              width="1672"
              height="941"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className="home-hero__overlay" />
        <div className="container home-hero__content">
          <p className="eyebrow eyebrow--gold">THE ÉLVARO COLLECTION</p>
          <h1 id="home-hero-title" className="home-hero__title" aria-label="Elevate your everyday.">
            ELEVATE
            <br />
            YOUR EVERYDAY.
          </h1>
          <p className="home-hero__copy">
            Quiet luxury, considered form. A wardrobe of tailored essentials, elevated everyday
            pieces and objects made to complete the line.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--ivory" to="/shop">
              Shop the collection
              <ArrowRightIcon />
            </Link>
            <Link className="button button--outline-light" to="/collections">
              Explore collections
            </Link>
          </div>
        </div>
        <div className="home-hero__foot container">
          <span>VOLUME 01</span>
          <span>QUIET LUXURY · EDITORIAL · MODERN MINIMALISM</span>
          <a href="#featured-collections">Scroll</a>
        </div>
      </section>

      <section
        className="section section--collections"
        id="featured-collections"
        aria-labelledby="featured-collections-title"
      >
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COLLECTIONS</p>
              <h2 id="featured-collections-title">FOUR WAYS TO DRESS</h2>
            </div>
            <Link className="text-link" to="/collections">
              View all collections
              <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="collection-grid collection-grid--home">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} variant="home" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--products" id="new-arrivals" aria-labelledby="new-arrivals-title">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">JUST IN</p>
              <h2 id="new-arrivals-title">NEW ARRIVALS</h2>
            </div>
            <Link className="text-link" to="/shop?sort=newest">
              View new arrivals
              <ArrowRightIcon size={16} />
            </Link>
          </div>
          <ProductGrid products={newArrivals} priorityFirst />
        </div>
      </section>

      <section className="editorial-campaign" aria-labelledby="editorial-title">
        <div className="editorial-campaign__media">
          <picture>
            <source
              srcSet={assetUrl('/images/campaigns/editorial/campaign-editorial-two-models-neutral-tailoring.webp')}
              type="image/webp"
            />
            <img
              src={assetUrl('/images/campaigns/editorial/campaign-editorial-two-models-neutral-tailoring.jpg')}
              alt="Two models in neutral tailored looks standing in a sunlit stone colonnade"
              width="895"
              height="1120"
              loading="lazy"
            />
          </picture>
        </div>
        <div className="editorial-campaign__content">
          <p className="eyebrow">EDITORIAL — THE ART OF DRESSING</p>
          <h2 id="editorial-title" className="display-heading">
            THE ART
            <br />
            OF RESTRAINT.
          </h2>
          <p>
            A considered wardrobe does not ask for attention. It holds its line, keeps its
            composure and lets proportion do the talking. This is tailoring without ceremony — worn
            with ease, repeated without apology.
          </p>
          <p className="editorial-campaign__quote">“Elegance is the space between what is added and what is left.”</p>
          <Link className="button button--dark" to="/collections/the-atelier">
            Discover The Atelier
            <ArrowRightIcon />
          </Link>
        </div>
      </section>

      <section className="section section--products section--stone" id="best-sellers" aria-labelledby="best-sellers-title">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE ÉLVARO EDIT</p>
              <h2 id="best-sellers-title">BEST SELLERS</h2>
            </div>
            <Link className="text-link" to="/shop">
              Shop all pieces
              <ArrowRightIcon size={16} />
            </Link>
          </div>
          <ProductGrid products={bestSellers} />
          <p className="section-footnote">
            A demonstration merchandising edit — not a claim about real sales performance.
          </p>
        </div>
      </section>

      <section className="philosophy section" id="philosophy" aria-labelledby="philosophy-title">
        <div className="container philosophy__grid">
          <div className="philosophy__media">
            <picture>
              <source srcSet={assetUrl('/images/campaigns/lifestyle/brand-atelier-studio.webp')} type="image/webp" />
              <img
                src={assetUrl('/images/campaigns/lifestyle/brand-atelier-studio.jpg')}
                alt="A minimal atelier interior with a rail of tailored clothing"
                width="895"
                height="1120"
                loading="lazy"
              />
            </picture>
            <p className="philosophy__caption">The ÉLVARO atelier — where the line begins.</p>
          </div>
          <div className="philosophy__content">
            <p className="eyebrow">THE ÉLVARO PHILOSOPHY</p>
            <h2 id="philosophy-title" className="display-heading">
              LUXURY IS
              <br />
              NOT LOUD.
            </h2>
            <p className="philosophy__lead">
              ÉLVARO is a study in reduced dressing: precise tailoring, tactile essentials and
              objects with nothing spare. We believe the everyday deserves the same consideration
              as the occasion.
            </p>
            <div className="philosophy__principles">
              <div>
                <h3>Considered design</h3>
                <p>
                  Every seam, proportion and closure has a reason to exist. What remains is line,
                  balance and ease.
                </p>
              </div>
              <div>
                <h3>Enduring style</h3>
                <p>
                  Pieces conceived beyond a single season — quiet enough to wear often, strong
                  enough to remain.
                </p>
              </div>
              <div>
                <h3>Quiet confidence</h3>
                <p>
                  Dressing that feels like you, not the trend. Presence through restraint, not
                  volume.
                </p>
              </div>
            </div>
            <Link className="text-link" to="/about">
              Read our story
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  )
}
