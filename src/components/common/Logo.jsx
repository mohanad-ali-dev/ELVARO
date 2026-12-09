export default function Logo({ tone = 'dark', tagline = true, className = '' }) {
  return (
    <span className={`brand-logo brand-logo--${tone} ${className}`.trim()}>
      <span className="brand-logo__word">ÉLVARO</span>
      {tagline ? <span className="brand-logo__tagline">ELEVATE YOUR EVERYDAY.</span> : null}
    </span>
  )
}
