import { assetUrl } from '../../utils/assets.js'

export default function Logo({ tone = 'dark', className = '' }) {
  return (
    <span className={`brand-logo brand-logo--${tone} ${className}`.trim()}>
      <img
        className="brand-logo__image"
        src={assetUrl('/images/logo/elvaro-primary-gold-black.png')}
        alt=""
        aria-hidden="true"
      />
    </span>
  )
}
