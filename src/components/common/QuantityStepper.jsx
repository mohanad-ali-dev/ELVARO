import { MinusIcon, PlusIcon } from './Icons.jsx'

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label = 'Quantity',
  compact = false,
}) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))
  return (
    <div className={`quantity-stepper ${compact ? 'quantity-stepper--compact' : ''}`.trim()}>
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <MinusIcon size={14} />
      </button>
      <span className="quantity-stepper__value" aria-live="polite" aria-label={`${label}: ${value}`}>
        {value}
      </span>
      <button
        type="button"
        onClick={increase}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <PlusIcon size={14} />
      </button>
    </div>
  )
}
