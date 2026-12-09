import NewsletterForm from '../forms/NewsletterForm.jsx'

export default function NewsletterSection() {
  return (
    <section className="newsletter-section" id="newsletter" aria-labelledby="newsletter-title">
      <div className="container">
        <div className="newsletter-section__grid">
          <div>
            <p className="eyebrow eyebrow--gold">THE ÉLVARO LETTER</p>
            <h2 id="newsletter-title" className="display-heading">
              A MORE CONSIDERED WARDROBE.
            </h2>
          </div>
          <div>
            <p className="newsletter-section__copy">
              Occasional notes on new pieces, styling and the ideas behind the collection. No noise.
              Just what is worth knowing.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  )
}
