import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'

export default function NotFound({
  title = 'Page not found.',
  copy = 'The page you are looking for may have moved, or the address may be incorrect. Return to the collection and begin again.',
}) {
  return (
    <div className="not-found">
      <SEO title="Page Not Found" description="The requested ÉLVARO page could not be found." />
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Not found' }]} />
        <div className="not-found__inner">
          <p className="eyebrow">ERROR 404</p>
          <span className="not-found__code" aria-hidden="true">
            404
          </span>
          <h1>{title}</h1>
          <p className="not-found__copy">{copy}</p>
          <div className="not-found__actions">
            <Link className="button button--dark" to="/">
              Return home
            </Link>
            <Link className="button button--outline" to="/shop">
              Shop all pieces
            </Link>
          </div>
          <div className="not-found__links">
            <Link to="/collections">Collections</Link>
            <Link to="/about">Our story</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
