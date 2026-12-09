import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import ContactForm from '../../components/forms/ContactForm.jsx'
import { site } from '../../data/site.js'
import { ArrowUpRightIcon } from '../../components/common/Icons.jsx'

export default function Contact() {
  return (
    <div className="contact-page">
      <SEO
        title="Contact"
        description="Contact ÉLVARO by email, phone or WhatsApp, or use the demonstration contact form. Approved social profiles are listed here."
      />
      <div className="container-wide">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <header className="page-header page-header--contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h1>CONTACT</h1>
          <p className="page-header__copy">
            For questions about the project, the collection or this demonstration store, use the
            contact details below. We have kept the channels few and direct.
          </p>
        </header>
      </div>

      <div className="container contact-layout">
        <aside className="contact-details" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title">DIRECT</h2>
          <div className="contact-details__group">
            <p className="eyebrow">EMAIL</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="contact-details__group">
            <p className="eyebrow">PHONE</p>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </div>
          <div className="contact-details__group">
            <p className="eyebrow">SOCIAL</p>
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label}
                <ArrowUpRightIcon size={13} />
              </a>
            ))}
          </div>
          <div className="contact-details__note">
            <p className="eyebrow">PLEASE NOTE</p>
            <p>
              No physical address, store location or service area is represented by this
              demonstration project. Contact details are the approved project channels.
            </p>
            <Link className="text-link" to="/faq">
              Read the FAQ
            </Link>
          </div>
        </aside>

        <section className="contact-form-wrap" aria-labelledby="contact-form-title">
          <p className="eyebrow">CONTACT FORM</p>
          <h2 id="contact-form-title">SEND A NOTE</h2>
          <p className="contact-form-wrap__intro">
            All fields are required. The form checks your input in the browser and then clearly
            confirms the demonstration state.
          </p>
          <ContactForm />
        </section>
      </div>

      <section className="contact-help">
        <div className="container contact-help__inner">
          <div>
            <p className="eyebrow">BEFORE YOU WRITE</p>
            <h2>THE ANSWER MAY ALREADY BE HERE.</h2>
          </div>
          <p>
            Sizing, colours, the bag, wishlist behaviour, demo checkout and policy scope are covered
            in the FAQ. For anything else, the channels on this page are the approved route.
          </p>
          <Link className="button button--dark" to="/faq">
            Visit the FAQ
          </Link>
        </div>
      </section>
    </div>
  )
}
