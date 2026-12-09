import { Link } from 'react-router-dom'
import Logo from '../common/Logo.jsx'
import { collections } from '../../data/collections.js'
import {
  footerAbout,
  footerCustomerCare,
  footerExplore,
  footerPolicies,
} from '../../data/navigation.js'
import { site } from '../../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" aria-label="ÉLVARO home">
              <Logo />
            </Link>
            <p>
              Premium contemporary fashion shaped by quiet luxury, editorial imagery and modern
              minimalism. Considered pieces for an elevated everyday.
            </p>
            <p className="site-footer__demo">{site.demoNotice}</p>
          </div>

          <nav className="site-footer__column" aria-label="Explore">
            <h2>EXPLORE</h2>
            {footerExplore.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="site-footer__column" aria-label="Collections">
            <h2>COLLECTIONS</h2>
            {collections.map((collection) => (
              <Link key={collection.id} to={`/collections/${collection.slug}`}>
                {collection.name}
              </Link>
            ))}
          </nav>

          <nav className="site-footer__column" aria-label="Customer care">
            <h2>CUSTOMER CARE</h2>
            {footerCustomerCare.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-footer__column site-footer__column--about">
            <h2>ABOUT</h2>
            {footerAbout.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <div className="site-footer__contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
            <div className="site-footer__social">
              <h2>FOLLOW US</h2>
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} ÉLVARO. All rights reserved.</p>
          <nav aria-label="Policies">
            {footerPolicies.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="site-footer__made">A frontend demonstration project.</p>
        </div>
      </div>
    </footer>
  )
}
