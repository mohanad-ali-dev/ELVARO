import { Link } from 'react-router-dom'
import { assetUrl } from '../../utils/assets.js'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'

export default function About() {
  return (
    <div className="about-page">
      <SEO
        title="Our Story"
        description="ÉLVARO is a premium contemporary fashion project shaped by quiet luxury, editorial sensibility and modern minimalism. Read our story, philosophy, vision and design approach."
      />
      <div className="container-wide">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Story' }]} />
      </div>

      <header className="about-hero">
        <div className="container about-hero__grid">
          <div className="about-hero__content">
            <p className="eyebrow">THE ÉLVARO STORY</p>
            <h1>
              A QUIETER
              <br />
              IDEA OF LUXURY.
            </h1>
            <p>
              ÉLVARO is a contemporary fashion project built on a simple proposition: the everyday
              deserves the same consideration as the occasion. We design a compact wardrobe of
              tailored pieces, elevated essentials and objects — each reduced to its essential line.
            </p>
            <a className="button button--dark" href="#story">
              Read our philosophy
              <ArrowRightIcon />
            </a>
          </div>
          <div className="about-hero__media">
            <picture>
              <source srcSet={assetUrl('/images/campaigns/lifestyle/brand-boutique-interior.webp')} type="image/webp" />
              <img
                src={assetUrl('/images/campaigns/lifestyle/brand-boutique-interior.jpg')}
                alt="A minimal boutique interior with tailored clothing on a rail"
                width="895"
                height="1120"
                fetchPriority="high"
              />
            </picture>
          </div>
        </div>
      </header>

      <section className="section about-story" id="story" aria-labelledby="story-title">
        <div className="container about-story__grid">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h2 id="story-title" className="display-heading">
              DESIGNED
              <br />
              TO REMAIN.
            </h2>
          </div>
          <div className="about-story__copy">
            <p className="about-story__lead">
              ÉLVARO began with a reaction against noise: collections that change too quickly,
              details that exist to be noticed, wardrobes that never quite resolve.
            </p>
            <p>
              We chose a different discipline. Four collections, sixteen pieces, one point of view.
              Tailoring that holds its shape. Essentials that feel considered in the hand. Evening
              pieces with presence but without excess. Objects that finish the line rather than
              compete with it.
            </p>
            <p>
              This website is a frontend demonstration of that idea. It presents the identity, the
              catalogue and the intended shopping experience — not a live commercial operation.
            </p>
          </div>
        </div>
      </section>

      <section className="about-image-band" aria-label="ÉLVARO editorial">
        <picture>
          <source srcSet={assetUrl('/images/campaigns/lifestyle/campaign-quiet-moment.webp')} type="image/webp" />
          <img
            src={assetUrl('/images/campaigns/lifestyle/campaign-quiet-moment.jpg')}
            alt="A calm editorial portrait in a warm, minimal interior"
            width="895"
            height="1120"
            loading="lazy"
          />
        </picture>
        <p>“The everyday is not a lesser occasion.”</p>
      </section>

      <section className="section about-philosophy" id="philosophy" aria-labelledby="about-philosophy-title">
        <div className="container">
          <div className="about-philosophy__head">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2 id="about-philosophy-title" className="display-heading">
              FORM. CLOTH. RESTRAINT.
            </h2>
          </div>
          <div className="about-principles">
            <article>
              <span>01</span>
              <h3>Proportion first</h3>
              <p>
                A garment should work from the shoulder down. We begin with line and balance, then
                remove whatever does not serve the silhouette.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Cloth and touch</h3>
              <p>
                Texture matters as much as shape. Wool with structure, linen with ease, satin with
                movement, leather with weight — materials chosen for how they behave.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Restraint in detail</h3>
              <p>
                A closure, a seam, a single line of gold. Detail is used sparingly so that when it
                appears, it carries intention.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-vision section--stone" aria-labelledby="vision-title">
        <div className="container about-vision__grid">
          <div className="about-vision__copy">
            <p className="eyebrow">OUR VISION</p>
            <h2 id="vision-title" className="display-heading">
              A WARDROBE
              <br />
              THAT RESOLVES.
            </h2>
            <p>
              We imagine a wardrobe that works as a system: pieces that speak to one another across
              collections, seasons and occasions. A blazer that meets denim. A satin top that meets
              tailoring. An object that finishes both.
            </p>
            <p>
              The aim is not abundance. It is a smaller, clearer wardrobe in which everything has a
              reason to be there — and is worn often enough to justify it.
            </p>
          </div>
          <div className="about-vision__media">
            <picture>
              <source srcSet={assetUrl('/images/campaigns/lifestyle/brand-private-fitting-space.webp')} type="image/webp" />
              <img
                src={assetUrl('/images/campaigns/lifestyle/brand-private-fitting-space.jpg')}
                alt="A quiet fitting room with a mirror, tailored garments and a bench"
                width="895"
                height="1120"
                loading="lazy"
              />
            </picture>
          </div>
        </div>
      </section>

      <section className="section about-approach" id="approach" aria-labelledby="approach-title">
        <div className="container about-approach__grid">
          <div>
            <p className="eyebrow">THE DESIGN APPROACH</p>
            <h2 id="approach-title" className="display-heading">
              LESS, BUT
              <br />
              CONSIDERED.
            </h2>
          </div>
          <div>
            <p>
              Each ÉLVARO piece is developed as part of a collection rather than in isolation. The
              palette is held to warm neutrals, obsidian and champagne. Silhouettes are deliberately
              long, clean and easy to layer. Decoration is rare.
            </p>
            <p>
              This is a frontend demonstration catalogue, so the specifications shown are editorial
              descriptions rather than verified production records. The design language, however, is
              consistent: modern minimalism with an editorial eye and a quiet-luxury temperament.
            </p>
            <div className="about-approach__quote">
              <p>“ELEVATE YOUR EVERYDAY.”</p>
              <span>Not a promise of a different life. A standard for the one you have.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-elevated">
        <div className="container about-elevated__inner">
          <p className="eyebrow eyebrow--gold">WHAT ELEVATED EVERYDAY MEANS</p>
          <h2 className="display-heading">THE ORDINARY, GIVEN ITS DUE.</h2>
          <p>
            It means a better tee, not a louder one. A trouser that falls correctly. A bag that feels
            right in the hand. It means choosing fewer things and letting them work harder — on a
            Tuesday morning as much as a Saturday night. That is the ÉLVARO idea of luxury: not
            escalation, but consideration.
          </p>
          <div className="about-elevated__actions">
            <Link className="button button--ivory" to="/collections">
              Explore the collections
              <ArrowRightIcon />
            </Link>
            <Link className="button button--outline-light" to="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
