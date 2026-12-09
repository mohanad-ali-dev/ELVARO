import { Link } from 'react-router-dom'
import SEO from '../../components/common/SEO.jsx'
import Breadcrumbs from '../../components/common/Breadcrumbs.jsx'
import { policies, policyList } from '../../data/policies.js'
import { site } from '../../data/site.js'
import { policyNav } from '../../data/navigation.js'

export default function PolicyPage({ policyKey }) {
  const policy = policies[policyKey]
  if (!policy) return null

  return (
    <div className="policy-page">
      <SEO
        title={policy.title}
        description={`${policy.title} for the ÉLVARO frontend demonstration store. ${policy.intro}`}
      />
      <div className="container-wide">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Customer Information' },
            { label: policy.title },
          ]}
        />
      </div>

      <header className="policy-header">
        <div className="container policy-header__inner">
          <p className="eyebrow eyebrow--gold">{policy.eyebrow}</p>
          <h1>{policy.title}</h1>
          <p className="policy-header__intro">{policy.intro}</p>
          <p className="policy-header__updated">Last updated: {policy.updated}</p>
        </div>
      </header>

      <div className="container policy-layout">
        <aside className="policy-sidebar" aria-label="Policy navigation">
          <p className="eyebrow">CUSTOMER INFORMATION</p>
          <nav>
            {policyNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={item.to === `/${policy.slug}` ? 'is-active' : ''}
                aria-current={item.to === `/${policy.slug}` ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div className="policy-sidebar__contact">
            <p className="eyebrow">DIRECT CONTACT</p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          </div>
        </aside>

        <article className="policy-content">
          <div className="demo-banner">
            <strong>Demonstration content.</strong> This policy describes a frontend demo, not an
            operating commercial store. It is not legal advice and must be replaced before any real
            launch.
          </div>
          {policy.sections.map((section) => (
            <section key={section.heading} aria-labelledby={`policy-${section.heading.replace(/\W+/g, '-').toLowerCase()}`}>
              <h2 id={`policy-${section.heading.replace(/\W+/g, '-').toLowerCase()}`}>
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <footer className="policy-content__foot">
            <p>
              Questions about this demonstration can be sent to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a> or discussed via the approved
              channels on the <Link to="/contact">Contact page</Link>.
            </p>
            <div className="policy-content__other">
              {policyList
                .filter((entry) => entry.slug !== policy.slug)
                .map((entry) => (
                  <Link key={entry.slug} to={`/${entry.slug === 'terms' ? 'terms' : entry.slug}`}>
                    {entry.title}
                  </Link>
                ))}
            </div>
          </footer>
        </article>
      </div>
    </div>
  )
}
