import { Link } from 'react-router-dom'
import { ChevronLeftIcon } from './Icons.jsx'

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`}>
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function BackLink({ to, children }) {
  return (
    <Link className="back-link" to={to}>
      <ChevronLeftIcon />
      <span>{children}</span>
    </Link>
  )
}
