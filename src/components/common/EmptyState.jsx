import { Link } from 'react-router-dom'

export default function EmptyState({ eyebrow, title, copy, actionLabel, actionTo, children }) {
  return (
    <div className="empty-state">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="empty-state__title">{title}</h2>
      <p className="empty-state__copy">{copy}</p>
      {actionTo && actionLabel ? (
        <Link className="button button--dark" to={actionTo}>
          {actionLabel}
        </Link>
      ) : null}
      {children}
    </div>
  )
}
