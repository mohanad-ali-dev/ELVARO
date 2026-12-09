import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import Accordion from '../../components/common/Accordion.jsx'
import { faqs } from '../../data/faq.js'
import { ArrowRightIcon } from '../../components/common/Icons.jsx'

export default function FAQ() {
  return (
    <div className="faq-page">
      <SEO
        title="FAQ"
        description="Answers about ÉLVARO sizing, colours, the shopping bag, wishlist, demonstration checkout, shipping, returns and contact. This is a frontend demo store."
      />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
        <header className="page-header page-header--faq">
          <p className="eyebrow">CUSTOMER INFORMATION</p>
          <h1>FREQUENTLY ASKED QUESTIONS</h1>
          <p className="page-header__copy">
            Clear answers about how this demonstration store works — and what it deliberately does
            not do.
          </p>
        </header>
      </div>

      <div className="container faq-layout">
        <div className="faq-main">
          <Accordion
            items={faqs.map((faq) => ({
              title: faq.question,
              content: <p>{faq.answer}</p>,
            }))}
          />
        </div>
        <aside className="faq-aside">
          <p className="eyebrow">STILL UNSURE?</p>
          <h2>ASK DIRECTLY.</h2>
          <p>
            The approved contact channels are listed on the Contact page. The contact form there is
            a demonstration and does not deliver messages.
          </p>
          <Link className="button button--dark" to="/contact">
            Contact ÉLVARO
            <ArrowRightIcon />
          </Link>
          <div className="faq-aside__links">
            <p className="eyebrow">POLICIES</p>
            <Link to="/shipping-policy">Shipping Policy</Link>
            <Link to="/returns-policy">Returns &amp; Exchanges</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
