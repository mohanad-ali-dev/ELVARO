import { ChevronDownIcon } from './Icons.jsx'

export default function Accordion({ items, className = '' }) {
  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item) => (
        <details key={item.title} className="accordion__item">
          <summary className="accordion__summary">
            <span>{item.title}</span>
            <ChevronDownIcon />
          </summary>
          <div className="accordion__body">{item.content}</div>
        </details>
      ))}
    </div>
  )
}
